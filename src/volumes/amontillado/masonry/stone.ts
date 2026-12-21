import { Vector3 } from 'three'
import { sequence, Workshop, type Sample } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { clamp, mix } from '../phrasing'
import { cast } from '../relics/carving'
import { dye, plain } from './finishes'

export const jamb = .4572, opening = .329, rise = .19
const { abs, ceil, cos, max, min, sign, sin, sqrt } = Math

// Bed joints stay level but no two perpend joints line up. Small closers
// either side of the last opening belong to the eleventh course.
export const joints = [-.076, .083, -.095, .061, -.052, .093, -.079, .068, -.09, .059]
export function cut(index: number) {
  const row = min(10, Math.floor(index / 2)), right = index % 2 === 1
  const leftEdge = index === 22 ? -opening : !right ? -jamb : row < 10 ? joints[row] : opening
  const rightEdge = index === 22 ? opening : right ? jamb : row < 10 ? joints[row] : -opening
  return {
    row, right, leftEdge, rightEdge, span: rightEdge - leftEdge,
    centre: new Vector3((leftEdge + rightEdge) / 2, rise * (row + .5), .04),
  }
}
export type Cut = ReturnType<typeof cut>

// More sampling across the round-over and the spalled outer arris. All
// six patches meet at the same stations, even round the missing corners.
function stations(half: number) {
  const n = 5 + ceil(half / .009)
  const edge = [0, .0021, .0049, .009, .0143, .021]
  return sequence(2 * n + 1, i => {
    const k = min(i, 2 * n - i)
    return sign(i - n) * (half - (edge[k] ?? mix(.021, half, (k - 5) / (n - 5))))
  })
}

export function hew(index: number, span: number) {
  const rng = random(317 + index * 16453), m = new Workshop()
  const a = (span - .018) / 2, b = .086, c = .119 + rng() * .007
  const xs = stations(a), ys = stations(b), zs = stations(c)
  const nx = xs.length - 1, ny = ys.length - 1, nz = zs.length - 1
  const flake = sequence(9, i => {
    const narrow = i % 3 === 2, side = rng() > .5 ? 1 : -1
    return {
      x: a * (narrow ? side : 2 * rng() - 1), y: b * (narrow ? 2 * rng() - 1 : side),
      z: i < 7 ? c : -c, w: narrow ? 43 : 13 + rng() * 21, h: narrow ? 24 : 32 + rng() * 23,
      loss: .006 + rng() * .011,
    }
  })
  const ox = 23 * rng(), oy = 19 * rng(), fault = (rng() - .5) * a * 1.47
  const tint = dye([0xf9eee0, 0xd4c9b9, 0xeae2d4, 0xded6bf, 0xfff3dc][index % 5])
  const hand = new Vector3()

  // Work in the undressed block's frame. A fracture runs across both
  // faces of an edge; lifting a stone exposes the scars on its bed too.
  function vertex(x: number, y: number, z: number, u: number, v: number): Sample {
    let bruise = 0
    for (const f of flake) {
      const r = 1 - ((x - f.x) * f.w) ** 2 - ((y - f.y) * f.h) ** 2 - ((z - f.z) * 24) ** 2
      if (r > 0) bruise = max(bruise, f.loss * r)
    }
    const grit = sin(x * 281 + y * 137 - z * 231 + ox) * cos(z * 193 + x * 179 - y * 284 + oy)
    const lens = sin(x * 34 - y * 19 + z * 32 + oy) * cos(y * 62 + x * 17 + ox - z * 14)
    const vein = abs(x - fault - .43 * y - .012 * sin(89 * y + oy) - .003 * grit)
    const split = max(0, 1 - vein * 113) * clamp(y / b + .3) * clamp(z / c)
    const draft = clamp((min(a - abs(x), b - abs(y)) - .006) / .025)
    const scutch = draft * sin(242 * y - 92 * x + 1.6 * lens + ox)
    const weather = .0016 * lens + .00089 * grit - .0029 * split + .00071 * scutch
    const radius = .013 + .0023 * lens + .7 * bruise
    const dx = sign(x) * max(0, abs(x) - a + radius)
    const dy = sign(y) * max(0, abs(y) - b + radius)
    const dz = sign(z) * max(0, abs(z) - c + radius)
    const length = sqrt(dx * dx + dy * dy + dz * dz)
    const cut = (radius + weather - bruise * (.89 + .12 * grit)) / length - 1
    const relief = .93 + .059 * lens + .039 * grit - .39 * split - bruise * 12
    return [x + dx * cut, y + dy * cut, z + dz * cut, relief * (1 + .48 * cut), ox + u, oy + v]
  }

  for (const side of [1, -1]) {
    m.patch(tint, nx, ny, (_u, _v, i, j) => {
      const p = vertex(xs[i], ys[j], c * side, xs[i] * side, ys[j])
      if (side > 0 && i * 2 === nx && j * 2 === ny) hand.set(p[0], p[1], p[2])
      return p
    }, false, side < 0)
    m.patch(tint, nx, nz, (_u, _v, i, j) =>
      vertex(xs[i], b * side, zs[j], xs[i], -zs[j] * side), false, side > 0)
    m.patch(tint, nz, ny, (_u, _v, i, j) =>
      vertex(a * side, ys[j], zs[i], -zs[i] * side, ys[j]), false, side > 0)
  }
  return { geometry: cast(m, plain, `Hand-hewn limestone · ${index + 1}`), hand }
}
