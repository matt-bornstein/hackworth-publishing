import { Matrix4, Vector4, type PerspectiveCamera, type Texture } from 'three'
import type { Surface } from './book-mesh'

type Pixels = { width: number; height: number; data: Uint8Array | Uint8ClampedArray }
type Vertex = { x: number; y: number; q: number; u: number; v: number; light: number }

// Software path for readers without WebGL 2. Decode each print once, not
// once per face or frame. Box-filtered levels keep small type from aliasing.
function decode(texture: Texture): Pixels {
  const image = texture.image as HTMLImageElement
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(image, 0, 0)
  return ctx.getImageData(0, 0, canvas.width, canvas.height)
}

function mipmaps(source: Pixels) {
  const levels = [source]
  while (source.width > 1 || source.height > 1) {
    const width = Math.ceil(source.width / 2), height = Math.ceil(source.height / 2)
    const data = new Uint8ClampedArray(width * height * 4)
    const src = source.data
    for (let y = 0; y < height; y++) {
      const down = 2*y + 1 < source.height ? source.width * 4 : 0
      for (let x = 0; x < width; x++) {
        const right = 2*x + 1 < source.width ? 4 : 0
        const a = (y * source.width + x) * 8, b = (y * width + x) * 4
        for (let i = a; i < a + 3; i++) {
          data[b+i-a] = (src[i] + src[i+right] + src[i+down] + src[i+down+right]) * .25
        }
        data[b+3] = 255
      }
    }
    source = { width, height, data }
    levels.push(source)
  }
  return levels
}

// Return packed RGB so the inner loop doesn't allocate objects per texel.
function sample({ width, height, data }: Pixels, u: number, v: number) {
  const x = Math.max(0, Math.min(width-1, u * width - .5))
  const y = Math.max(0, Math.min(height-1, v * height - .5))
  const i = Math.floor(x), j = Math.floor(y), fx = x-i, fy = y-j
  const a = (j*width+i)*4, b = i < width-1 ? a+4 : a
  const down = j < height-1 ? width*4 : 0
  let color = 0
  for (let k = 0; k < 3; k++) {
    const top = data[a+k] * (1-fx) + data[b+k] * fx
    const bottom = data[a+k+down] * (1-fx) + data[b+k+down] * fx
    color = (color << 8) | Math.round(top * (1-fy) + bottom * fy)
  }
  return color
}

export class PrintRaster {
  private depth = new Float32Array()
  private levels = new WeakMap<Texture, Pixels[]>()
  private read: typeof decode

  constructor(read = decode) { this.read = read }

  paint(parts: Surface[], camera: PerspectiveCamera, target: Pixels) {
    target.data.fill(0)
    if (this.depth.length !== target.width * target.height) this.depth = new Float32Array(target.width * target.height)
    else this.depth.fill(0)
    const view = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    const local = new Matrix4(), point = new Vector4()
    // Write woodwork depth first, then draw the nearer bindings first.
    for (const mesh of parts.slice().sort((a,b) => a.renderOrder - b.renderOrder || b.matrixWorld.elements[14] - a.matrixWorld.elements[14])) {
      if (!mesh.visible) continue
      local.multiplyMatrices(view, mesh.matrixWorld)
      const { geometry, material } = mesh
      const { position, uv, color } = geometry.attributes
      const vertices: Vertex[] = []
      for (let i=0; i<position.count; i++) {
        point.set(position.getX(i), position.getY(i), position.getZ(i), 1).applyMatrix4(local)
        const q = 1 / point.w
        vertices.push({
          x: (1 + point.x*q) * target.width/2, y: (1 - point.y*q) * target.height/2,
          q, u: uv.getX(i), v: 1 - uv.getY(i), light: color?.getX(i) ?? 1,
        })
      }
      const index = geometry.index!.array
      const cloth = material.colorWrite ? material.color.getHex() : undefined
      for (let i=0; i<index.length; i+=3) {
        this.triangle(vertices[index[i]], vertices[index[i+1]], vertices[index[i+2]], material.map, cloth, target)
      }
    }
  }

  private triangle(a: Vertex, b: Vertex, c: Vertex, map: Texture | null, cloth: number | undefined, target: Pixels) {
    const { width, height, data } = target
    const area = (b.x-a.x)*(c.y-a.y) - (b.y-a.y)*(c.x-a.x)
    if (area >= -1e-8 || a.q <= 0 || b.q <= 0 || c.q <= 0) return
    const left = Math.max(0, Math.floor(Math.min(a.x,b.x,c.x)))
    const right = Math.min(width, Math.ceil(Math.max(a.x,b.x,c.x)))
    const top = Math.max(0, Math.floor(Math.min(a.y,b.y,c.y)))
    const bottom = Math.min(height, Math.ceil(Math.max(a.y,b.y,c.y)))
    if (left >= right || top >= bottom) return

    const bx = (c.y-a.y)/area, by = (a.x-c.x)/area, cx = (a.y-b.y)/area, cy = (b.x-a.x)/area
    let lo: Pixels | undefined, hi: Pixels | undefined, blend = 0
    if (map) {
      let levels = this.levels.get(map)
      if (!levels) {
        levels = mipmaps(this.read(map))
        this.levels.set(map, levels)
      }
      const footprint = (x: number, y: number) => Math.hypot(
        ((b.u-a.u)*x + (c.u-a.u)*y) * levels[0].width,
        ((b.v-a.v)*x + (c.v-a.v)*y) * levels[0].height)
      const level = Math.min(levels.length-1, Math.log2(Math.max(1, footprint(bx,cx), footprint(by,cy))))
      lo = levels[Math.floor(level)]
      hi = levels[Math.ceil(level)]
      blend = level - Math.floor(level)
    }
    for (let y=top; y<bottom; y++) {
      let wb = (left+.5-a.x)*bx + (y+.5-a.y)*by
      let wc = (left+.5-a.x)*cx + (y+.5-a.y)*cy
      for (let x=left; x<right; x++, wb+=bx, wc+=cx) {
        const wa = 1-wb-wc
        if (wa < -1e-7 || wb < -1e-7 || wc < -1e-7) continue
        // Perspective-correct interpolation: reciprocal distance increases
        // toward the reader and doubles as the depth buffer.
        const u = wa*a.q, v = wb*b.q, w = wc*c.q, q = u+v+w
        const pixel = y*width+x
        if (q <= this.depth[pixel]) continue
        this.depth[pixel] = q
        if (cloth === undefined) continue
        let first = cloth, second = cloth
        if (lo && hi) {
          const s = (a.u*u + b.u*v + c.u*w) / q, t = (a.v*u + b.v*v + c.v*w) / q
          first = sample(lo, s, t)
          second = lo === hi ? first : sample(hi, s, t)
        }
        const light = Math.sqrt((a.light*u + b.light*v + c.light*w) / q)
        for (let k=0; k<3; k++) {
          const shift = 16 - 8*k
          data[pixel*4+k] = light * (((first>>shift)&255)*(1-blend) + ((second>>shift)&255)*blend)
        }
        data[pixel*4+3] = 255
      }
    }
  }
}
