import { DataTexture, LinearFilter, LinearMipmapLinearFilter } from 'three'
import { clamp, mix } from '../../fitting/cut'

const { floor, ceil, cos, sin, min, max, sqrt } = Math

export const byte = (x: number) => Math.round(255 * clamp(x))
export const seed = (n: number) => () => ((n = Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296

export function plate(name: string, data: Uint8Array<ArrayBuffer>, width: number, height = width) {
  const map = new DataTexture(data, width, height)
  map.name = name
  map.magFilter = LinearFilter
  map.minFilter = LinearMipmapLinearFilter
  map.anisotropy = 8
  map.generateMipmaps = map.needsUpdate = true
  return map
}

// Continuous over a turn of the iris or a repeat of the pore tile.
export function field(random: () => number) {
  const values = Float32Array.from({ length: 256 * 256 }, () => random() - .5)
  return (u: number, v: number, nx: number, ny = nx) => {
    const x = u * nx, y = v * ny, i = floor(x), j = floor(y)
    const a = x - i, b = y - j, s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b)
    const l = ((i % nx) + nx) % nx, r = (l + 1) % nx
    const row = ((j % ny) + ny) % ny
    const lo = row * 256, next = ((row + 1) % ny) * 256
    return mix(mix(values[l + lo], values[r + lo], s), mix(values[l + next], values[r + next], s), t)
  }
}

// One channel of a stamp plate. All brush positions, widths and lengths in
// millimetres. Broaden sub-texel strokes but conserve their optical density.
export class Wash {
  readonly values: Float32Array
  private size: number
  private scale: number
  private origin: number

  constructor(size: number, span: number, centreY = 0) {
    this.size = size
    this.scale = size / span
    this.origin = (size - 1) / 2 - centreY * this.scale
    this.values = new Float32Array(size * size)
  }

  spot(x: number, y: number, radius: number, strength: number, stretch = 1) {
    const n = this.size, r = radius * this.scale
    const rx = sqrt(r * r + 1), ry = rx * stretch
    const cx = x * this.scale + (n - 1) / 2, cy = y * this.scale + this.origin
    const x1 = min(n - 1, floor(cx + rx)), y1 = min(n - 1, floor(cy + ry))
    for (let j = max(0, ceil(cy - ry)); j <= y1; j++) {
      const weight = 1 - ((j - cy) / ry) ** 2
      for (let i = max(0, ceil(cx - rx)); i <= x1; i++) {
        const t = weight - ((i - cx) / rx) ** 2
        if (t <= 0) continue
        const k = i + j * n, value = strength * (r / rx) * t * t
        this.values[k] = strength < 0 ? min(this.values[k], value) : max(this.values[k], value)
      }
    }
  }

  // Separate daughter vessels. Each tapers, changes direction on two
  // different scales, and loses contrast as it returns below the surface.
  vessel(random: () => number, x: number, y: number, angle: number, length: number,
    radius: number, stain: number, depth: number) {
    const count = ceil(length * this.scale * 2), step = length / count
    const phase = random() * 6.28, fork = floor(count * (.23 + .42 * random()))
    for (let i = 0; i < count; i++) {
      const t = i / count
      const a = angle + .42 * sin(phase + t * 11) + .37 * sin(t * 36 + 3 * phase) + .44 * (random() - .5)
      x += step * cos(a)
      y += step * sin(a)
      this.spot(x, y, radius * (1 - .64 * t), stain * (1 - t ** 3))
      if (depth && i === fork) this.vessel(random, x, y, a + (random() < .5 ? -.68 : .78),
        length * (.36 + .29 * random()), radius * .63, stain * .74, depth - 1)
    }
  }
}
