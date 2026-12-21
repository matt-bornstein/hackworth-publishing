import { Euler, Group, Quaternion, type Bone, type Vector3 } from 'three'
import { Joint, Leg, type Side } from '../../../cast/rig'
import { clamp, ease, mix, ramp, turn, vec, type Direction, type Performer, type XYZ } from '../direction'
import type { forest } from '../forest'

export type Wood = ReturnType<typeof forest>
export const boys = ['tootles', 'nibs', 'slightly', 'curly', 'twin1', 'twin2'] as const
export type Boy = typeof boys[number]
export type Mark = [x: number, z: number, yaw: number]
export type Marks = Record<Boy, Mark>
export const east = Math.PI / 2
const { atan2, sin, cos, hypot, PI } = Math

export function six(d: Direction) {
  return Object.fromEntries(boys.map(name => [name, d.actor(name, 0, 0)])) as Record<Boy, Performer>
}

// Moving guides follow the last visible member of a file, the glint at a
// tree entrance, etc. Don't leave a guide following a man into the wings.
export function watch(d: Direction, label: string, second = false) {
  const focus = new Group()
  d.s.live.add(focus)
  d.guide(focus, label, second, 0)
  return (target: Performer | Vector3) => {
    // World vertical, even above a head looking back through two boots.
    if ('pivot' in target) focus.position.copy(target.at('eyeL')).y += Math.max(.13, .24 * target.scale)
    else focus.position.copy(target)
  }
}

// A run of text can be much longer than the bend in the cane. Distribute
// the distance over *listening* and *stealing forward*, not a slow foot
// sliding across the ground. Equal positions ask for a hold. A very long
// speech also permits the foot to settle before the next tentative step.
export type Steps = [at: number, distance: number][]
const crossing = (metres: number) => .52 + Math.abs(metres) / .39
export function along(d: Direction, t: number, marks: Steps) {
  for (let i = 1; i < marks.length; ++i) {
    const [p, a] = marks[i - 1], [q, b] = marks[i]
    const end = d.phase(q)
    if (t > end) continue
    const begin = d.phase(p)
    const start = Math.max(begin, end - crossing(b - a))
    const u = ramp(t, start, end)
    if (a === b || u === 0) return { x: a, walk: 0 }
    const soft = Math.min(.28, .34 / (end - start))
    const enter = start > begin || i === 1 || marks[i - 2][1] === a
    const next = marks[i + 1]
    const exit = !next || next[1] === b || d.phase(next[0]) - end > crossing(next[1] - b)
    const on = enter ? soft : 0, off = exit ? soft : 0
    // Integral of a trapezoidal speed profile. Preserve stride through
    // each intermediate mark; ease to rest only at actual pauses.
    const v = on && u < on ? u * u / (2 * on)
      : off && u > 1 - off ? 1 - .5 * (on + off) - (1 - u) ** 2 / (2 * off)
        : u - .5 * on
    return {
      x: mix(a, b, v / (1 - .5 * (on + off))),
      walk: (enter ? ease(u, 0, on) : 1) * (exit ? ease(1 - u, 0, off) : 1),
    }
  }
  return { x: marks.at(-1)![1], walk: 0 }
}

export const trail = (x: number) => .85 * sin(.34 * x)
export const bearing = (x: number) => atan2(1, .289 * cos(.34 * x))
// Integral of the path's arc-length factor to the second harmonic.
export const travelled = (x: number) => 1.02056 * x + .03008 * sin(.68 * x) - .000075 * sin(1.36 * x)

type Door = Wood['trees'][Boy]
type XZ = [number, number]

// u is the distance *into* the refuge. At the sill the feet first travel
// horizontally onto the shaft axis. Only then do they drop through it.
export function shaft(a: Performer, door: Door, [x, z, yaw]: Mark, u: number, comingOut = false, via?: XZ) {
  const angle = door.yaw + (comingOut ? 0 : PI)
  const lip: XZ = [door.x + 1.43 * sin(door.yaw), door.z + 1.43 * cos(door.yaw)]
  const path: XZ[] = via ? [[x, z], via, lip, [door.x, door.z]] : [[x, z], lip, [door.x, door.z]]
  const distances = path.slice(1).map(([xx, zz], i) => hypot(xx - path[i][0], zz - path[i][1]))
  const total = distances.reduce((n, v) => n + v)
  const reach = clamp(u / .77) * total
  let at = reach, facing = yaw
  for (let i = 0; i < distances.length; ++i) {
    const length = distances[i]
    const [x0, z0] = path[i], [x1, z1] = path[i + 1]
    const next = atan2(x1 - x0, z1 - z0) + (comingOut ? PI : 0)
    if (at <= length && u < .77) {
      const f = at / length
      a.place(mix(x0, x1, f), mix(z0, z1, f), turn(facing, next, ease(at, 0, .56)))
      a.stride(comingOut ? total - reach : reach, ease(reach, 0, .32) * ease(total - reach, 0, .27), true)
      a.pose('brace', .37 * ease(reach, total - .66, total))
      return
    }
    at -= length
    facing = next
  }
  const below = ramp(u, .77, 1)
  const depth = 2.1 * below ** 1.63
  a.place(door.x, door.z, angle, -depth)
  a.visible = depth < 1.77
  a.pose('brace', .37 * (1 - ease(below, 0, .31)))
  a.mood.bend = -.1 * sin(PI * below)
  a.mood.nod = (comingOut ? -.38 : .32) * (1 - below)
}

/** Pose corrections in the skeleton's native metres. Use the same plant
 * solver as ordinary stepping so the toes and the knee follow the heel.
 * The posed hips are already rotated; never infer bind height from them. */
export function foot(a: Performer, side: Side, ankle: XYZ, weight: number, pitch = 0, yaw = 0,
  pole: XYZ = [side * .105, 0, 1]) {
  if (weight <= 0) return
  const hips = new Joint(a.part('hips') as Bone)
  hips.rotation.copy(hips.bone.quaternion)
  const suffix = side > 0 ? 'L' : 'R'
  const names = ['thigh', 'calf', 'foot'].map(name => name + suffix)
  const bones = Object.fromEntries(names.map(name => [name, a.part(name) as Bone]))
  const original = names.map(name => bones[name].quaternion.clone())
  const leg = new Leg(bones, hips, side)
  leg.pole.set(...pole)
  leg.plant(0, 0, 0, pitch, yaw)
  leg.target.set(...ankle)
  leg.solve()
  names.forEach((name, i) => bones[name].quaternion.slerp(original[i], 1 - weight))
}

export function bend(a: Performer, part: string, amount: number, x: number, y = 0, z = 0) {
  a.part(part).quaternion.slerp(new Quaternion().setFromEuler(new Euler(x, y, z, 'YXZ')), amount)
}

// Solve the *iron*, not the unused palm socket inside it. The ferrule is
// rigid on the wrist; choose the plane of the curve first and subtract the
// vector from grip to point in that frame. No corrective frame or stretch.
export function clasp(hook: Performer, target: Vector3, weight: number, under = false) {
  if (weight <= 0) return
  const iron = hook.part('Iron right hand')
  const toGrip = iron.worldToLocal(hook.grip('right')).sub(iron.worldToLocal(hook.at('Hook point')))
  const axis = target.clone().sub(hook.at('armR')).normalize()
  const up = Math.abs(axis.y) < .96 ? vec(0, under ? 1 : -1, 0) : vec(0, 0, 1)
  const across = up.cross(axis).normalize(), palm = axis.clone().cross(across)
  const centre = target.clone().addScaledVector(across, toGrip.x * hook.scale)
    .addScaledVector(palm, toGrip.y * hook.scale).addScaledVector(axis, toGrip.z * hook.scale)
  hook.hand('right', centre, weight, 1, 1, palm, axis)
}
