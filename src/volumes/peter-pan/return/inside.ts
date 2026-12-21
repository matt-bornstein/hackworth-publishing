import { Quaternion } from 'three'
import { ease, mix, point, vec, type Direction, type Performer } from '../direction'
import { down, half, type Room } from './room'

// The arched opening is only 1.23 high. Neither the stock chair pose
// (both shoes in mid-air) nor a standing actor sunk through the floor
// will fit it. George gets down on BOTH knees and sits back on his heels.
export function folded(a: Performer, w: number, height = .251, stride = 0) {
  if (!w) return
  const hips = a.part('hips')
  hips.position.y = mix(hips.position.y, height, w)
  for (const [k, side] of [[1, 'L'], [-1, 'R']] as const) {
    const thigh = a.part('thigh' + side), calf = a.part('calf' + side), foot = a.part('foot' + side)
    const knee = .068 + .043 * Math.max(0, k * stride), toe = .211
    // Aim the shins back and out under the seat. Keep the real segment
    // lengths, including on a direct visit to the sleeping pose.
    const fall = height - knee, lift = toe - knee
    const upper = vec(k * .049, -fall, Math.sqrt(Math.max(.001, calf.position.lengthSq() - fall ** 2 - .049 ** 2)))
    const lower = vec(k * .042, lift, -Math.sqrt(foot.position.lengthSq() - lift ** 2 - .042 ** 2))
    const align = (from: typeof upper, to: typeof upper) =>
      new Quaternion().setFromUnitVectors(from.clone().normalize(), to.normalize())
    const q = align(calf.position, upper), r = align(foot.position, lower)
    const sole = new Quaternion().setFromAxisAngle(vec(1, 0, 0), half)
    thigh.quaternion.slerp(hips.quaternion.clone().invert().multiply(q), w)
    calf.quaternion.slerp(q.invert().multiply(r), w)
    foot.quaternion.slerp(r.invert().multiply(sole), w)
  }
}

export function husband(d: Direction) {
  return d.actor('georgeWaiting', -2.23, 4.23, half)
}

/** Put him inside *this sample's* moving box. The direction of his knees
 * stays with the door; the head is the last part of him to draw back in. */
export function inside(n: Room, g: Performer, curl: number, withdraw = 0, sleep = curl) {
  const origin = point(n.kennel, .052 * curl, .105, .548 - .455 * curl - .178 * withdraw)
  g.place(origin.x, origin.z, n.kennel.rotation.y - .12 * curl, origin.y)
  g.pose('kneel')
  g.watch(g.local(.31, 1.05, 1.96), 1 - curl)
  g.mood.bend = .264 + 1.25 * curl
  g.mood.lean = -.08 * curl
  g.mood.tilt = .58 * curl
  g.mood.nod = -.35 * (1 - curl) + .14 * curl
  g.mood.lids = sleep
  g.mood.smile = .056 * (1 - sleep)
}

export function restHands(g: Performer, curl: number, w = 1) {
  if (!w) return
  const rest = ease(curl, .2, 1)
  folded(g, w, .251 - .033 * rest)
  // Kneeling always supplies the trouser folds, but the shared one-knee
  // pose bends the head towards an object held in front. Asleep his cheek
  // is on his cuff, turned sideways to the opening.
  const neck = g.part('neck'), head = g.part('head')
  neck.rotation.x = mix(neck.rotation.x, -.08, rest * w)
  neck.rotation.y = mix(neck.rotation.y, .38, rest * w)
  head.rotation.x = mix(head.rotation.x, -.05, rest * w)
  head.rotation.y = mix(head.rotation.y, .64, rest * w)
  g.hand('right', g.local(-.148, .221, .334).lerp(g.local(.041, .101, .682), rest), w, .34, .23, down())
  g.hand('left', g.local(.154, .211, .316).lerp(g.local(.236, .065, .607), rest), w, .25, .1, down())
}

export function sleeping(d: Direction, n: Room) {
  const george = husband(d)
  d.block(() => inside(n, george, 1))
  d.contact(() => restHands(george, 1))
  return george
}
