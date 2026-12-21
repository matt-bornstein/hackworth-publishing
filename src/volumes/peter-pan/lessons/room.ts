import { Group, Quaternion, type Bone, type Object3D, type Vector3 } from 'three'
import { Joint, Leg } from '../../../cast/rig'
import {
  ease, hold, mix, peak, point, turn, vec, type Direction, type Performer,
} from '../direction'
import { dish } from '../friday/draught'
import { scatter } from '../friday/drawers'
import type { nursery } from '../nursery'
import { footprint } from '../nursery/workroom'
import { prop } from '../props'

export type Nursery = ReturnType<typeof nursery>
export type Room = ReturnType<typeof room>
export const half = Math.PI / 2

// The hips of a seated rig are .54 above its datum. Allow for the depth
// of the child’s seat as well as the height of the upholstered surface.
export const seat = (a: Performer, y: number) => y - .43 * a.scale

/** A mark may pass between hands, wait on a latch, or remain just inside
 * the sill as the children leave. Read the socket *after* all the contacts. */
export function mark(d: Direction, label: string, target: (p: number) => Vector3, second = true) {
  const root = new Group()
  d.s.live.add(root)
  d.guide(root, label, second, 0)
  d.after(p => root.position.copy(target(p)))
}

export function between(p: number, ...keys: [number, Vector3][]) {
  let i = 0
  while (i + 1 < keys.length && p > keys[i+1][0]) i++
  const [from, a] = keys[i], next = keys[i + 1]
  return next ? a.clone().lerp(next[1], ease(p, from, next[0])) : a.clone()
}

export const eyes = (a: Performer) => a.at('eyeL').lerp(a.at('eyeR'), .5)
export const palmUp = () => vec(0, 1, 0)

type Target = Performer | Object3D | Vector3
export function glance(a: Performer, partner: Target, ...looks: [Target, number][]) {
  let total = 0
  for (const [target, amount] of looks) {
    if (amount > 0) a.watch(target, amount)
    total += amount
  }
  a.watch(partner, 1 - total)
}

/** Place the ankle independently of its partner. Supply the actual joint
 * location, not a sole height. The solver caps extension at the lengths
 * of the fitted child's thigh and shin; all rotations are blended back. */
export function ankle(a: Performer, side: 'L' | 'R', target: Vector3, weight: number, pitch = 0, yaw = 0) {
  if (!weight) return
  const bones: Record<string, Bone> = {}
  for (const joint of ['thigh', 'calf', 'foot']) bones[joint + side] = a.part(joint + side) as Bone
  const hips = new Joint(a.part('hips') as Bone)
  hips.rotation.copy(hips.bone.quaternion)
  const leg = new Leg(bones, hips, side === 'L' ? 1 : -1)
  const before = Object.values(bones).map(b => b.quaternion.clone())
  leg.plant(.1, 0, 0, pitch, yaw)
  leg.target.copy(a.root.worldToLocal(target.clone()))
  leg.solve()
  Object.values(bones).forEach((b, i) => b.quaternion.slerp(before[i], 1 - weight))
}

export function onRug(a: Performer, weight: number) {
  for (const s of [-1, 1]) {
    const target = a.at('hips', s * .207, -.043, .682 - .102 * s)
    ankle(a, s < 0 ? 'R' : 'L', target, weight, -1.05, s * .27)
  }
}

/** A light child's peck on a friend's proffered cheek. Bend from the
 * waist and keep the feet planted. The contact point turns with the face. */
export function cheek(giver: Performer, friend: Performer, side: number, weight: number) {
  if (!weight) return
  const spot = eyes(friend).add(vec(side * .049, -.035, -.003)
    .applyQuaternion(friend.part('head').getWorldQuaternion(new Quaternion())))
  const waist = giver.part('waist')
  const current = waist.worldToLocal(giver.at('lips'))
  const desired = waist.worldToLocal(spot.clone())
  const tilt = new Quaternion().setFromUnitVectors(current.normalize(), desired.normalize())
  waist.quaternion.multiply(new Quaternion().rotateTowards(tilt, Math.min(.42, tilt.angleTo(new Quaternion())) * weight))
  // Close the last shortfall by rising onto the balls of the feet. Keep
  // the ankle over the same mark, with no stretch in the spine or neck.
  const feet = [giver.at('footL'), giver.at('footR')]
  const shift = spot.sub(giver.at('lips')).clampLength(0, .054).multiplyScalar(weight * weight)
  giver.pivot.position.add(shift)
  const up = Math.max(0, shift.y), pitch = Math.asin(up / (.171 * giver.scale))
  feet.forEach((foot, i) => ankle(giver, i ? 'R' : 'L', foot.add(vec(0, up, 0)), weight, pitch))
}

// Peter's toe moves the BEDDING, not the sleeping boy's body. Drop the
// quilt only once the shoulder has cleared the edge. Both come to rest on
// the same section of carpet, all the way through 143.
export function sleeper(john: Performer, n: Nursery, slide: number, drop: number, bounce = 0) {
  const y = .55 * (1 - drop) + bounce * .049
  const z = 2.10 + 1.14 * slide
  john.place(2.61, z, -half, y + .115, -half, .08 + .21 * Math.sin(slide * Math.PI))
  john.rest()
  john.mood.lids = 1
  john.mood.tilt = -.11 + .12 * bounce
  n.john.tuck(1)
  n.john.cover.position.set(3.1, y, z)
  n.john.cover.rotation.x = -.078 * Math.sin(slide * Math.PI)
}

export function room(d: Direction, n: Nursery) {
  const peter = d.actor('peter', -2.45, -.78)
  const wendy = d.actor('wendy', -2.92, -.78)
  const john = d.actor('john', 2.61, 2.10)
  const michael = d.actor('michael', -2.79, .72)
  const tink = d.actor('tink', -2.97, -3.17)
  const acorn = prop(d.s, 'acorn'), thimble = prop(d.s, 'thimble'), hat = prop(d.s, 'topper')
  const pad = prop(d.s, 'sewing'), needle = prop(d.s, 'needle')
  const company = { d, n, peter, wendy, john, michael, tink, acorn, thimble, hat, pad, needle }

  // The tools have been put away at 47. The needle stays in the folds;
  // only the silver cap will be missing from the sewing case next morning.
  pad.position.set(-3.22, .604, -.81)
  pad.rotation.set(-half, 0, -.15)
  needle.position.copy(point(pad, -.003, .026, .014))
  needle.rotation.set(-half - .146, .97, 0, 'YXZ')
  hat.position.set(-3.49, 1.074, -3.24)
  hat.rotation.y = .29

  // No one has tidied up since 3:7. The stockings and pearl buttons
  // remain where they fell; there is still medicine in Nana's bowl.
  scatter(d, n, peter)
  const basin = dish(d.s)
  basin.root.rotation.y = -half
  basin.fill(.657, 0)
  const taper = prop(d.s, 'candle')
  taper.name = 'Spent taper'
  taper.position.set(-2.98, 1.132, -3.128)
  taper.userData.burn(0, 0)
  n.door(0)
  n.bath(.853)
  n.nights(0, 0, 0)
  n.window(d.start < 153 ? 1 : 0)
  n.curtains(d.start >= 153 ? 1 : 0)
  n.gas(d.start >= 165 ? 1 : 0)
  n.fire(d.start >= 165 ? .88 : .32)
  n.wendy.tuck(0)
  n.michael.tuck(d.start < 153 ? 1 : 0)
  if (d.start >= 153) {
    n.john.tuck(0)
    n.john.cover.position.set(3.1, 0, 3.24)
  }
  if (d.start >= 81 && d.start <= 143) {
    // The folded cloth is walkable once John gets up; the sleeper is not.
    const guard = footprint(d.s)
    d.after(p => {
      const { y, z } = n.john.cover.position
      guard(3.18, z, 1.28, .46, 0, y < .31 && p < 144.371)
    })
  }
  if (d.start < 143) {
    d.s.exposure = 1.034
    const floor = Number(d.start >= 94)
    d.block((_p, t) => {
      n.curtains(0, .096 * Math.sin(1.84 * t))
      if (d.start !== 81) sleeper(john, n, floor, floor)
      michael.place(-2.79, .72, half, .653, -half, -.09)
      michael.rest()
      michael.mood.lids = 1
      michael.mood.tilt = .10
    })
  }
  if (d.start < 65) d.block((p, t) => {
    const knock = peak(p, 58, 58.37, 58.5) + peak(p, 64.6, 64.68, 64.9)
    tink.place(-2.97, -3.17, .24, .836 + .01 * knock)
    tink.pose('crouch')
    tink.mood.glow = .04 + .11 * knock
    tink.mood.brow = -.56
    tink.mood.shake = .12 * Math.sin(4 * t)
  })
  return company
}

/** Smooth flight marks. Distances are metres; time is supplied by the
 * printed line, not by a render tick. A monotone tangent at each knot
 * carries speed through the mark without overshooting a sill or ceiling. */
export type Air = [at: number, x: number, y: number, z: number, yaw: number, pitch: number, roll: number]
export function glide(d: Direction, a: Performer, p: number, ...path: Air[]) {
  let i = 0
  while (i < path.length - 2 && p > path[i + 1][0]) i++
  const l = path[i - 1], b = path[i], c = path[i + 1], r = path[i + 2]
  const start = d.phase(b[0]), end = d.phase(c[0]), span = end - start
  const u = Math.min(1, Math.max(0, (d.phase(p) - start) / span)), v = 1 - u
  const tangent = (x: number, y: number) => x * y > 0 ? 2 * x * y / (x + y) : 0
  function axis(k: 1 | 2 | 3 | 5 | 6) {
    const delta = c[k] - b[k]
    const m = l ? tangent(delta, (b[k] - l[k]) * span / (start - d.phase(l[0]))) : 0
    const n = r ? tangent(delta, (r[k] - c[k]) * span / (d.phase(r[0]) - end)) : 0
    return mix(b[k], c[k], u * u * (3 - 2 * u)) + u * v * (v * m - u * n)
  }
  a.place(axis(1), axis(3), turn(b[4], c[4], ease(u, 0, 1)), axis(2), axis(5), axis(6))
}

export function bathroom(tink: Performer, t: number) {
  // A repairer of pots and kettles, studying the thread of a brass tap.
  tink.place(-5.97, 2.02, 2.92, .79 + .025 * Math.sin(t * 1.84), .30, -.14)
  tink.fly(.85, .17)
  tink.watch(vec(-6.1, .80, 1.9))
  tink.mood.glow = .72
  tink.mood.brow = -.46
}

// Match the +Z gap between left and right collars rather than aiming
// both fists through each other. The giver closes last and lets go first.
export function link(a: Performer, b: Performer, weight: number, strength = 1, lift = 0) {
  if (!weight) return
  const join = a.at('armL').lerp(b.at('armR'), .5)
  join.y -= .176 - lift
  const held = b.hand('right', join, weight, .47 * strength, .27 * strength, palmUp())
  a.hand('left', held.add(vec(0, .024, 0)), weight, .81 * strength, .6 * strength, vec(0, -1, 0))
}

/** A crouch and recovery, with the step out of it timed independently
 * of the take-off arc. Used by all three children, never by Peter. */
export function stumble(a: Performer, p: number, land: number, low: number, rise: number) {
  const shock = peak(p, land, low, rise)
  a.pose('crouch', .9 * shock)
  a.mood.bend += .18 * shock
  a.mood.lids = hold(p, land, low, mix(low, rise, .25), rise)
  a.mood.grief += .36 * shock
}
