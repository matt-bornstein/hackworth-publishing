import * as T from 'three'
import { updateCastDetail } from '../cast'
import type { Setting } from '../story/settings'
import { get } from '../ui'
import { Observer } from './observer'
import { buildStage } from './production'
import { showCurio } from './discovery'
import type { SceneCursor } from './scene-cursor'
import type { Stage } from './stage'
import { Lens } from './lens'

export class Engine {
  readonly observer: Observer
  private discovery = get('discovery')
  private renderer: T.WebGLRenderer
  private lens?: Lens
  private stage?: Stage

  constructor(ctx: WebGL2RenderingContext, cursor: SceneCursor) {
    const canvas = ctx.canvas as HTMLCanvasElement
    this.renderer = new T.WebGLRenderer({ canvas, context: ctx, antialias: true, alpha: false })
    this.renderer.toneMapping = T.ACESFilmicToneMapping
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = T.PCFShadowMap
    if (this.renderer.extensions.has('EXT_color_buffer_float')) this.lens = new Lens()
    this.observer = new Observer(canvas, get('marker'), get('joystick'), cursor)
    this.resize()
    window.addEventListener('resize', () => this.resize())
  }

  private resize() {
    const w = innerWidth, h = innerHeight
    const camera = this.observer.camera
    camera.aspect = w / h
    camera.fov = Math.min(81, 59 + Math.max(0, h / w - 1) * 20)
    camera.updateProjectionMatrix()
    // Preserve full quality even if the scene takes longer to render.
    // Only viewport size and GPU limits constrain the supersampling buffer.
    const density = Math.min(
      Math.max(1.35, devicePixelRatio), 2.25,
      Math.max(1, Math.sqrt(5_242_880 / (w * h))),
      this.renderer.capabilities.maxTextureSize / Math.max(w, h),
    )
    this.renderer.setPixelRatio(density)
    this.renderer.setSize(w, h, false)
    const size = this.renderer.getDrawingBufferSize(new T.Vector2())
    this.lens?.resize(size.x, size.y)
  }

  // One local reflection probe at the cut. Windows, brass, silk and wet
  // paving reflect the actual set instead of an unrelated patch of sky.
  private capture(stage: Stage) {
    if (!this.lens) return
    const { scene, live, start, look } = stage
    const map = new T.WebGLCubeRenderTarget(256, { type: T.HalfFloatType })
    const probe = new T.CubeCamera(.13, 340, map)
    probe.position.set((start[0]+look[0])*.5, 1.747, (start[1]+look[1])*.5)
    try {
      // Avoid feeding a mirror render back into itself, or baking a moving
      // actor into a reflection. The sky and the stationary set remain.
      live.visible = false
      this.renderer.shadowMap.autoUpdate = false
      probe.update(this.renderer, scene)
      scene.environment?.dispose()
      scene.environment = map.texture
      scene.environmentIntensity = stage.inside ? .648 : stage.late ? .485 : .748
      stage.cleanup.push(() => { scene.environment = null; map.dispose() })
    } finally {
      live.visible = true
      this.renderer.shadowMap.autoUpdate = true
    }
  }

  private render(stage: Stage) {
    const camera = this.observer.camera
    // The eclipse, dawn and similar changes follow the current passage.
    // Apply the sampled exposure to both render paths, including on rewind.
    this.renderer.toneMappingExposure = stage.exposure
    stage.focusShadows?.(camera.position)
    showCurio(this.discovery,stage,camera)
    updateCastDetail(camera, stage.scene)
    if (this.lens) this.lens.render(this.renderer, stage, camera)
    else this.renderer.render(stage.scene, camera)
  }

  async set(setting: Setting, signal: AbortSignal, line: number = setting.line, characters?: number) {
    this.clear(true)
    const stage = await buildStage(setting, line, characters)
    if (signal.aborted) {
      stage.dispose()
      return
    }
    this.stage = stage
    // Water defaults to half-float reflection targets, even on
    // devices where the WebGL context cannot render to those textures.
    if (!this.lens) stage.reflections.forEach(texture => { texture.type = T.UnsignedByteType })
    this.observer.load(stage)
    this.renderer.shadowMap.autoUpdate = true
    this.render(stage)
    this.capture(stage)
    return stage
  }

  draw(dt: number, line: number, characters?: number) {
    const stage = this.stage
    if (!stage) return
    stage.tick(dt, line, characters)
    this.observer.update(dt)
    this.render(stage)
  }

  clear(changingSetting = false) {
    showCurio(this.discovery)
    this.observer.active = false
    this.observer.load()
    this.stage?.dispose()
    this.stage = undefined
    this.renderer.setRenderTarget(null)
    if (!changingSetting) this.lens?.release()
    this.renderer.renderLists.dispose()
  }
}
