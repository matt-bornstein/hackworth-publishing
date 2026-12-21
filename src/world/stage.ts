import * as T from 'three'
import type { Role } from '../cast'
import type { Setting } from '../story/settings'
import { batch, disposeScenery, group, put, resetWorkshop, surfacesReady, type XYZ } from './workshop'

export type Point = [x: number, z: number]
export type Rect = [left: number, right: number, back: number, front: number]
export type Direction = { line: number; label: string; anchor: T.Object3D; y: number }
export type Tick = (seconds: number, line: number, dt: number) => void

type Practical = {
  at: XYZ
  aim?: XYZ
  parent?: T.Object3D
  angle?: number
  color: number
  intensity: number
  range: number
  near?: number
}

export class Stage {
  readonly setting: Setting
  readonly scene = new T.Scene()
  readonly sun = new T.Vector3()
  focusShadows?: (position: T.Vector3) => void
  readonly fixed = group(this.scene)
  readonly live = group(this.scene)
  readonly ticks: Tick[] = []
  // Scripted productions sample an absolute position in the reading, after
  // ambient motion. The fractional line is progress through that paragraph.
  script?: {
    cues: readonly [paragraph: number, direction: string][]
    // A score with sparse source IDs can interpolate in chapter characters.
    progress?(line: number, from: number, to: number): number
    // Directors replacing an actor's opening pose can run those defaults
    // first, solve their own blocking, then apply rig and costume details.
    actors?: ((articulation: number, line: number) => void)[]
    details: ((articulation: number, line: number) => void)[]
    sample(line: number, characters?: number): void
  }
  readonly cleanup: (() => void)[] = []
  readonly directions: Direction[] = []
  readonly cast: Promise<void>[] = []
  portrait?: (role: Role, name?: string) => Role
  // Set builders place the supporting company after the principals have
  // taken their marks. The outlying curiosity is deliberately not a guide.
  readonly company: (() => void)[] = []
  secret?: { x: number; y: number; z: number; yaw: number; footprint: Rect }
  discovery?: { title: string; joke: string; model: T.Group }
  readonly walls: Rect[] = []
  readonly reflections = new Set<T.Texture>()
  bounds: Rect = [-10, 10, -8, 9]
  start: Point = [0, 4.2]
  look: Point = [0, 0]
  lookHeight = 1.2
  inside = false
  shelter = false
  heightAt: (x: number, z: number) => number = () => 0
  music = false
  exposure = 1
  // Optional HDR response: vec3 expose(vec3 radiance, vec2 uv) after
  // contact shading, before the lens applies tone mapping and sRGB.
  film?: {
    fragment: string
    uniforms: Record<string, T.IUniform>
    update(camera: T.PerspectiveCamera): void
  }
  elapsed = 0
  private readingLine: number

  constructor(setting: Setting) {
    this.setting = setting
    this.readingLine = setting.line
    resetWorkshop(setting.light === 'rain' && setting.id !== 'ashes')
  }

  get id() { return this.setting.id }
  get light() { return this.setting.light }
  get late() { return this.light === 'night' || this.light === 'blue' }

  view(x: number, z: number, lookX = 0, lookZ = 0, height = 1.2) {
    this.start = [x, z]
    this.look = [lookX, lookZ]
    this.lookHeight = height
  }

  block(x: number, z: number, w: number, d: number) {
    this.walls.push([x - w / 2, x + w / 2, z - d / 2, z + d / 2])
  }

  // Reserve a clear 0.9 × 0.8 m footprint for a discovery facing local +Z.
  hideaway(x: number, z: number, yaw = 0, y = this.heightAt(x,z)) {
    if (this.secret) throw new Error(`Duplicate discovery in ${this.id}`)
    const c = Math.abs(Math.cos(yaw)), s = Math.abs(Math.sin(yaw))
    this.block(x,z,.9*c+.8*s,.9*s+.8*c)
    this.secret = { x, y, z, yaw, footprint:this.walls.at(-1)! }
  }

  lightAt(x: number, y: number, z: number, color: number, power: number, range = 8) {
    return put(this.scene, new T.PointLight(color, power, range), x, y, z)
  }

  // One principal fixture per lit set casts moving shadows. A broad cone
  // needs a single depth pass; reserve the six-face map for an exposed lamp
  // that really has to throw light in every direction.
  practical(name: string, { at, aim, color, intensity, range, near = .24, angle = 1.21, parent = this.scene }: Practical) {
    const light = aim
      ? new T.SpotLight(color, intensity, range, angle, .48)
      : new T.PointLight(color, intensity, range)
    light.name = name
    light.position.set(...at)
    if (light instanceof T.SpotLight && aim) {
      light.target.position.set(...aim)
      parent.add(light.target)
    }
    light.castShadow = true
    const { shadow } = light
    // Start beyond the bulb and its own cap, not inside the fixture.
    shadow.camera.near = near
    shadow.camera.far = range
    shadow.camera.updateProjectionMatrix()
    shadow.mapSize.setScalar(aim ? 2048 : 768)
    shadow.bias = -.00012
    shadow.normalBias = .006
    shadow.radius = 2.6
    parent.add(light)
    return light
  }

  point(line: number, label: string, x: number, z: number, y = 1.45) {
    this.follow(line, label, group(this.live, x, 0, z), y)
  }

  follow(line: number, label: string, anchor: T.Object3D, y = 1.87) {
    this.directions.push({ line, label, anchor, y })
  }

  // Loading at a passage or resetting the camera must not send the guide
  // back to the opening mark while the actors are already on a later cue.
  get focus() {
    return this.directions.findLast(d => d.line <= this.readingLine) ?? this.directions[0]
  }

  async prepare(line = this.setting.line, characters?: number) {
    batch(this.fixed)
    await Promise.all([...this.cast, surfacesReady()])
    this.directions.sort((a, b) => a.line - b.line)
    if (!this.directions.length) this.point(0, this.setting.title, ...this.look)
    // Enter at the requested cue, including on a direct seek across a cut.
    // Do not run an opening pose before the selected costume and grips.
    this.tick(0, line, characters)
  }

  tick(dt: number, line: number, characters?: number) {
    this.elapsed += dt
    this.readingLine = line
    for (const tick of this.ticks) tick(this.elapsed, line, dt)
    this.script?.sample(line, characters)
  }

  dispose() {
    this.cleanup.forEach(fn => fn())
    this.reflections.forEach(texture => texture.renderTarget?.dispose())
    disposeScenery(this.scene)
    this.scene.environment?.dispose()
    this.scene.clear()
  }
}
