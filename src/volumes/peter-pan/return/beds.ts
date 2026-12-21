import { ease, hold, mix, peak, point, turn, vec, type Performer } from '../direction'
import { seat } from '../firsts/room'
import { down, half, pi, type Room } from './room'

type Child = 'wendy' | 'john' | 'michael'

// [hinge at the near edge, clear side of the bed, heel, hip in the
// unscaled rig, direction of escape, rise at the pillow]. John looks
// back over his shoulder; he needs more lift under the neck.
const places = {
  wendy: [-2.93, -.356, -2.609, .853, 1, .049],
  john: [2.943, 1.265, 2.697, .841, -1, .128],
  michael: [-3.059, 1.545, -2.872, .792, 1, .021],
}
export function edge(name: Child): [number, number, number] {
  const [x, z, , , side] = places[name]
  return [x, z, side > 0 ? 0 : pi]
}

/** Climb backwards onto the mattress, turn on the seated pelvis, then
 * lie back. Angle and translation are coupled about the seat; simply
 * pitching a standing body about its heels would take it through the bed.
 * The same partition is used in reverse in the rush to the chair. */
export function bed(n: Room, name: Child, a: Performer, u: number, lift = 0) {
  const [edgeX, edgeZ, heel, high, side, rise] = places[name]
  const b = n[name], centre = point(b.pillow)
  const sit = ease(u, 0, .26), turnIn = ease(u, .29, .69), recline = ease(u, .44, .916)
  const body = ease(u, .32, .86), pitch = -half * recline + .126 * lift
  const yaw = turn(side > 0 ? 0 : pi, side * half, turnIn)
  const height = mix(high, .54, sit * (1 - recline)) * a.scale
  const seated = seat(a, .55) + .54 * a.scale
  const hipY = mix(high * a.scale, mix(seated, name === 'michael' ? .655 : .661, recline), sit)
  const hipX = mix(edgeX, heel - side * high * a.scale, turnIn)
  const hipZ = mix(edgeZ, mix(centre.z + .404 * side, centre.z, turnIn), sit)
  const offset = height * Math.sin(pitch)
  a.place(hipX - Math.sin(yaw) * offset, hipZ - Math.cos(yaw) * offset,
    yaw, hipY - height * Math.cos(pitch), pitch)
  a.pose('sit', sit * (1 - recline))
  a.rest(recline)
  a.mood.bend += .182 * peak(u, 0, .23, .72) + rise * recline
  a.mood.tilt += .085 * side * recline
  a.mood.nod += .126 * lift
  counterpane(n, name, u, lift, body)
}

/** The foot stays tucked under the rail while the head bunches up.
 * The pleated shape carries the embroidery and the tassels with it. */
export function counterpane(n: Room, name: Child, u: number, lift = 0, body = ease(u, .32, .86)) {
  const b = n[name], cloth = b.cover
  const toss = hold(u, .079, .34, .617, .98)
  const scrunch = .372 * toss + .062 * lift
  cloth.scale.z = 1 - scrunch
  cloth.position.set(b.body.position.x + .862 * scrunch * places[name][4],
    .55 + .103 * toss + .024 * lift, b.body.position.z)
  b.tuck(body + .096 * toss)
}

/** In the lying pose hold the raised hem between the thumb and first
 * finger. Lift and tumble are separate so a child can call out without
 * leaving either the pillow or the quilt until Mary responds. */
export function quiltHands(n: Room, name: Child, a: Performer, u: number, lift = 0) {
  if (!u) return
  const grip = ease(u, .53, .89)
  const b = n[name]
  for (const k of [-1, 1]) {
    const hand = k < 0 ? 'right' : 'left'
    const mark = point(b.cover, k * .132, .221 - .013 * lift, -.409)
    a.hand(hand, mark, grip, .49 + .25 * lift, .26, down())
  }
  const spring = hold(u, .02, .256, .34, .63)
  const arm = a.local(-.21, .397, .042)
  arm.y = .586
  a.hand('right', arm, spring, .26, .17, vec(0, -1, 0))
}
