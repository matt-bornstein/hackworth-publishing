import {
  BufferAttribute, BufferGeometry, Color, InterleavedBuffer, InterleavedBufferAttribute,
  type Vector3,
} from 'three'
import { clamp, Cut, ease, tau, v, type Bind } from './cut'

export { clamp, ease, mix, sides, tau, v } from './cut'
export const mm = .001
export const bell = (x: number, center: number, width: number) => Math.exp(-(((x - center) / width) ** 2))

export type Dye = number | Color
export type Print = Dye | ((angle: number, height: number, side: number) => Dye)
export const colour = (ink: Print, a: number, t: number, side = 0) =>
  typeof ink === 'function' ? ink(a, t, side) : ink
export const fade = (dye: Dye, amount: number) => new Color(dye).multiplyScalar(amount)
export const blend = (a: Dye, b: Dye, t: number) => new Color(a).lerp(new Color(b), clamp(t))

// Two pairs of influences let a single continuous skirt bridge both legs.
// All the panels, piping and applied trimmings use the very same surface
// samplers as the garment. Distances above that surface are in millimetres.
type Across = { left: Bind; right: Bind; fraction: number }
export type Pin = { p: Vector3; bind: Bind | Across }
export type Field = (angle: number, height: number, lift?: number) => Pin
type Path = (t: number) => Pin
type Stitch = (u: number, t: number) => [Pin, Dye]

/** Map a square chart to a disk. No collapsed rows of UVs or coincident
 * vertices at a pole. The boundary visits equally spaced angles. */
export function disk(u: number, t: number) {
  const x = u * 2 - 1, z = t * 2 - 1
  const r = Math.max(Math.abs(x), Math.abs(z))
  if (!r) return { a: 0, r }
  const a = Math.abs(z) >= Math.abs(x)
    ? (z < 0 ? Math.PI : 0) + Math.PI * .25 * x / z
    : (x < 0 ? -1 : 1) * Math.PI * .5 - Math.PI * .25 * z / x
  return { a, r }
}

/** A batch of related, fully skinned pieces. Cut owns the packed GLB
 * representation; here we give each panel a physically scaled grain. */
export class Piece extends Cut {
  private charts: [number, number, number][] = []
  private across = new Map<number, Across>()
  count = 0

  patch(width: number, height: number, stitch: Stitch) {
    this.charts.push([this.count, width, height])
    super.grid(width, height, (u, t) => {
      const [{ p, bind }, dye] = stitch(u, t)
      const index = this.count++
      if (typeof bind === 'object' && 'left' in bind) {
        this.across.set(index, bind)
        return [p, dye, bind.left]
      }
      return [p, dye, bind]
    })
  }

  // Parallel-transport the section of the cord. Sampling at the stitch
  // locations (not at arc lengths) keeps the weights with the right panel.
  cord(dye: Dye, radius: number, path: Path, steps = 18, strands = 6) {
    const line = Array.from({ length: steps + 1 }, (_, i) => path(i / steps))
    const loop = steps > 2 && line[0].p.distanceToSquared(line[steps].p) < 1e-15
    let axis = v()
    const frames = line.map((_, j) => {
      const before = j ? j - 1 : loop ? steps - 1 : 0
      const after = j === steps ? (loop ? 1 : steps) : j + 1
      const tangent = line[after].p.clone().sub(line[before].p).normalize()
      if (!j || Math.abs(axis.dot(tangent)) > .999) axis = Math.abs(tangent.y) < .88 ? v(0, 1) : v(1)
      const z = tangent.clone().cross(axis).normalize()
      axis = z.clone().cross(tangent)
      return { x: axis, z }
    })
    // Distribute the residual twist around a closed loop instead of
    // leaving mismatched polygonal rims at the centre of a turned hem.
    const start = frames[0].x, end = frames[steps]
    const twist = loop ? Math.atan2(start.dot(end.z), start.dot(end.x)) : 0
    this.patch(strands, steps, (u, t) => {
      const j = Math.round(steps * t), { x, z } = frames[j]
      const a = u * tau + t * twist, { p, bind } = line[j]
      return [{ p: p.clone().addScaledVector(x, mm * radius * Math.cos(a))
        .addScaledVector(z, mm * radius * Math.sin(a)), bind }, dye]
    })
  }

  // Dished buttons, domed rivets and crimped eyelets, with an inset rim.
  stud(at: Pin, normal: Vector3, radius: number, dye: Dye, depth = 3, hollow = false) {
    const y = normal.clone().normalize()
    const x = (Math.abs(y.z) > .88 ? v(0, 1) : v(0, 0, 1)).cross(y).normalize()
    const z = x.clone().cross(y)
    const point = (a: number, r: number, h: number) => ({
      p: at.p.clone().addScaledVector(y, mm * h).addScaledVector(x, mm * radius * r * Math.sin(a))
        .addScaledVector(z, mm * radius * r * Math.cos(a)), bind: at.bind,
    })
    const shade = fade(dye, .55)
    this.patch(12, 3, (u, t) => {
      const i = Math.round(3 * t)
      return [point(tau * u, [.91, 1, .87, .63][i], [-.7, .68, 1, .8][i] * depth), i ? dye : shade]
    })
    this.patch(3, 3, (u, t) => {
      const { a, r } = disk(u, t)
      return [point(a, r * .91, -.7 * depth), shade]
    })
    this.patch(3, 3, (u, t) => {
      const { a, r } = disk(u, 1 - t)
      return [point(a, r * .63, (.8 - (hollow ? .85 : .12) * (1 - r)) * depth),
        hollow && r < .9 ? 0x201720 : shade]
    })
  }

  override geometry(ids: Record<string, number>) {
    const g = super.geometry(ids)
    const { position, skinIndex, skinWeight, uv } = g.attributes
    for (const [i, { right, fraction }] of this.across) {
      const [a, b, t] = typeof right === 'string' ? [right, right, 0] : right
      const left = Math.round(255 * clamp(fraction)), other = 255 - left
      const w = skinWeight.array, j = i * 4
      w[j + 1] = Math.round(w[j + 1] * left / 255)
      w[j] = left - w[j + 1]
      w[j + 3] = Math.round(clamp(t) * other)
      w[j + 2] = other - w[j + 3]
      skinIndex.setZ(i, ids[a])
      skinIndex.setW(i, ids[b])
    }
    const p = v(), q = v()
    for (const [start, nx, ny] of this.charts) {
      // Average two warp and two weft measurements partway in from each
      // edge. Leave enough UV precision for the worker's edge splits.
      const stride = nx + 1
      const measure = (n: number, step: number, span: number) => {
        let length = 0
        for (const fraction of [.28, .72]) {
          const begin = start + Math.round(span * fraction) * (step === 1 ? stride : 1)
          p.fromBufferAttribute(position, begin)
          for (let j = 1; j <= n; j++) {
            q.fromBufferAttribute(position, begin + j * step)
            length += p.distanceTo(q)
            p.copy(q)
          }
        }
        return Math.min(1, Math.max(n / 8192, length / 2.4))
      }
      const du = measure(nx, 1, ny) / nx, dv = measure(ny, stride, nx) / ny
      for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) {
        uv.setXY(start + y * stride + x, x * du, y * dv)
      }
    }
    return g
  }
}

/** Lift the front tails onto the lap, relieve the seat, and gather the
 * back over bent knees. A vertical shortening alone sinks long hems into
 * the calves. Bake the new tangent planes for the two relative targets. */
export function folds(g: BufferGeometry, hip: number, knee: number) {
  const { position, normal } = g.attributes
  const scratch = new BufferGeometry().setIndex(g.index)
  const n = position.count
  g.morphTargetsRelative = true
  g.morphAttributes.position = []
  g.morphAttributes.normal = []
  for (const name of ['sit', 'kneel']) {
    const sit = name === 'sit'
    const offset = new BufferAttribute(new Float32Array(3 * n), 3)
    offset.name = name
    const shape = new BufferAttribute(new Float32Array(3 * n), 3)
    for (let i = 0; i < n; i++) {
      const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
      const dy = y - hip, dk = y - knee
      const lap = (sit ? 1 : ease(-.086, .115, x)) * ease(.36, .269, Math.abs(x))
      const front = ease(-.02, .108, z), back = ease(-.011, -.105, z)
      const waist = bell(dy, .08, .091) * ease(.34, .225, Math.abs(x))
      const pucker = Math.sin(88 * dy + 4 * Math.sin(x * 13)) * .008 * waist
      const seat = bell(dy, -.145, .133) * back * lap
      const bend = bell(dk, 0, .126)
      const scoop = lap * front * bell(dy, -.023, .124)
      // In a kneel the right shin faces DOWN. Gather this side outward
      // and around the calf, not forward through the ground.
      const tuck = sit ? 0 : ease(.076, -.094, x) * front * bell(dk, -.068, .165)
      const lift = (lap * .022 + .009) * waist + pucker - .034 * seat - .042 * scoop +
        .026 * bend * (front + .38 * back) + (sit ? .016 : .049) * ease(.01, -.23, dy)
      const push = .071 * scoop + .065 * seat + (.054 * front + .036 * back) * bend +
        (lap * .008 - pucker * .76) * waist * front - tuck * (.051 + .462 * z)
      const flare = x * (waist * .032 + bend * .054 + .154 * tuck)
      offset.setXYZ(i, flare, lift, push)
      shape.setXYZ(i, x + flare, y + lift, z + push)
    }
    scratch.setAttribute('position', shape)
    scratch.computeVertexNormals()
    const posed = scratch.attributes.normal
    const delta = new Int8Array(4 * n)
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      const d = Math.round(127 * posed.array[3 * i + j]) - normal.array[4 * i + j]
      delta[4 * i + j] = Math.max(-127, Math.min(127, d))
    }
    g.morphAttributes.position.push(offset)
    g.morphAttributes.normal.push(new InterleavedBufferAttribute(new InterleavedBuffer(delta, 4), 3, 0, true))
  }
}
