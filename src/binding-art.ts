import {
  LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace, Texture, WebGLRenderer,
  type MeshBasicMaterial, type PerspectiveCamera, type Scene,
} from 'three'
import type { Binding } from './binding'
import { dress, solid, type Surface } from './book-mesh'
import { PrintRaster } from './print-raster'

function surface() {
  const canvas = document.createElement('canvas')
  canvas.className = 'binding-art'
  canvas.setAttribute('aria-hidden', 'true')
  return canvas
}

// One canvas, one depth buffer. No element containing a closed book's
// artwork is transformed, composited or swapped by the DOM on a drag.
export class BindingArt {
  readonly cases: ReturnType<typeof dress>[]
  readonly parts: Surface[]
  private masks: Surface[]
  private canvas = surface()
  private gpu?: WebGLRenderer
  private cpu?: { context: CanvasRenderingContext2D; raster: PrintRaster; frame?: ImageData }
  private materials = new Map<string, MeshBasicMaterial>()
  private scene: Scene
  private camera?: PerspectiveCamera
  private pending = false
  private width = 0
  private height = 0

  constructor(view: HTMLElement, scene: Scene, books: Binding[], masks: Surface[]) {
    this.scene = scene
    this.masks = masks
    view.append(this.canvas)
    try {
      const options: WebGLContextAttributes = { antialias: true, alpha: true, depth: true }
      const context = this.canvas.getContext('webgl2', options)
      if (context) this.gpu = new WebGLRenderer({ canvas: this.canvas, context, antialias: true, alpha: true })
    } catch {
      // A context may be advertised but unavailable on this device.
    }
    if (this.gpu) {
      this.canvas.addEventListener('webglcontextlost', event => {
        event.preventDefault()
        this.software()
        this.setSize(this.width, this.height)
        this.paint()
      }, { once: true })
    } else this.software()
    this.cases = books.map((book,i) => dress(book, i, (url, color) => this.print(url, color)))
    this.parts = this.cases.flatMap(c => c.surfaces)
  }

  private software() {
    this.gpu?.dispose()
    this.gpu = undefined
    // A canvas that acquired a GL context cannot also acquire a 2D one.
    const next = surface()
    this.canvas.replaceWith(next)
    this.canvas = next
    const context = next.getContext('2d')
    if (context) this.cpu = { context, raster: new PrintRaster() }
    else next.parentElement?.classList.add('no-canvas')
  }

  private print(url: string, cloth: string) {
    const cached = this.materials.get(url)
    if (cached) return cached
    const material = solid(cloth)
    this.materials.set(url, material)
    const image = document.createElement('img')
    image.onload = () => {
      const map = new Texture(image)
      map.name = url
      map.colorSpace = SRGBColorSpace
      map.generateMipmaps = true
      map.minFilter = LinearMipmapLinearFilter
      map.magFilter = LinearFilter
      map.anisotropy = Math.min(16, this.gpu?.capabilities.getMaxAnisotropy() || 1)
      map.needsUpdate = true
      material.color.set(0xffffff)
      material.map = map
      material.needsUpdate = true
      if (this.pending) return
      this.pending = true
      requestAnimationFrame(() => {
        this.pending = false
        this.paint()
      })
    }
    image.src = url
    return material
  }

  setSize(w: number, h: number) {
    this.width = w
    this.height = h
    const pixels = this.gpu ? 5_242_880 : 2_097_152
    const limit = this.gpu?.capabilities.maxTextureSize ?? 8192
    const density = Math.min(2.5, Math.max(1.5, window.devicePixelRatio || 1),
      Math.sqrt(pixels / (w*h)), limit / Math.max(w,h))
    if (this.gpu) this.gpu.setDrawingBufferSize(w, h, density)
    else if (this.cpu) {
      this.canvas.width = Math.floor(w * density)
      this.canvas.height = Math.floor(h * density)
      this.cpu.frame = this.cpu.context.createImageData(this.canvas.width, this.canvas.height)
    }
  }

  render(camera: PerspectiveCamera) {
    this.camera = camera
    for (const { book, surfaces } of this.cases) {
      const visible = book.volume.visible && !book.spread
      for (const mesh of surfaces) mesh.visible = visible
    }
    this.paint()
  }

  private paint() {
    if (!this.camera) return
    if (this.gpu) this.gpu.render(this.scene, this.camera)
    else if (this.cpu?.frame) {
      const { context, raster, frame } = this.cpu
      raster.paint([...this.masks, ...this.parts], this.camera, frame)
      context.putImageData(frame, 0, 0)
    }
  }
}
