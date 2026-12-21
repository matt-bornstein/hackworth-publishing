import type { Group, Vector3 } from 'three'
import { group } from '../../../world/workshop'
import { type Direction, type Performer, type Hand, vec, mix, ease } from '../direction'
import type { lagoon } from '../lagoon'

export type Lagoon = ReturnType<typeof lagoon>
export const { PI, sin, cos, atan2 } = Math
export const east = PI/2, west = -east, tau = 2*PI
export const hands: Hand[] = ['right','left']
export const side = (hand: Hand) => hand === 'left' ? 1 : -1

/** A change of place without a new score mark (e.g. the eyewitness
 * becomes the subject, or a vessel leaves the island). */
export function focus(d: Direction, name: string, second: boolean, aim: (p: number) => Vector3) {
  const target = group(d.s.live)
  d.guide(target,name,second)
  d.after(p => target.position.copy(aim(p)))
}

// Mean buoyancy follows the set. Match its two principal waves but average
// out the finer surface texture over the submerged part of a hull.
export function bob(x: number, z: number, t: number) {
  return .017*sin(1.87*x+.64*z-2.13*t)+.009*sin(1.12*x-3.38*z-2.87*t)
}

export function afloat(g: Group, x: number, y: number, z: number, yaw: number, t: number, lift = 1) {
  g.position.set(x,y+lift*bob(x,z,t),z)
  g.rotation.set(.025*lift*cos(2.13*t-x),yaw,.036*lift*sin(2.87*t+z),'YXZ')
}

/** In a swim, marks refer to the head, not the submerged heels. Roll
 * about the long axis of the swimmer, preserving the mark in the swell. */
export function surface(a: Performer, x: number, y: number, z: number, yaw: number,
  t: number, pitch = .68, roll = 0, eye = .13, kick = .5) {
  const h = 1.53*a.scale, reach = h*sin(pitch)*cos(roll), lean = -h*sin(roll)
  a.place(x-reach*sin(yaw)-lean*cos(yaw),z-reach*cos(yaw)+lean*sin(yaw),yaw,
    y + eye + bob(x,z,t) - h*cos(pitch)*cos(roll), pitch, roll)
  a.fly(.33*kick,.35+.54*kick)
  a.mood.nod = -.71*pitch
  a.mood.damp = 1
  a.mood.swing = roll
}

/** Alternating recovery, catch and push; aim from the current shoulders so
 * a child, a pirate and a mermaid keep different reaches in the same sea. */
export function stroke(a: Performer, hand: Hand, t: number, power: number, yaw = a.yaw) {
  if (power <= 0) return
  const k = side(hand), cycle = t + k*PI/2
  const catchAt = cos(cycle), recovery = Math.max(0,sin(cycle))
  const away = k*(.105+.16*(1-catchAt*catchAt))
  const reach = .463*catchAt, rise = .43*recovery - .18
  const mark = a.at(k>0 ? 'armL' : 'armR').addScaledVector(
    vec(away*cos(yaw)+reach*sin(yaw),rise,reach*cos(yaw)-away*sin(yaw)),a.scale)
  a.hand(hand,mark,power,.14,.03,vec(0,-1,0))
}

/** Coordinates in the facing frame, in actual metres rather than rig
 * units. Useful for sight lines and for positions over a moving vessel. */
export function ahead(a: Performer, rightToLeft: number, forward: number, y: number) {
  const c = cos(a.yaw), s = sin(a.yaw)
  return vec(a.x + rightToLeft*c + forward*s,y,a.z - rightToLeft*s + forward*c)
}

export function between(p: number, marks: [at: number, value: number][]) {
  for (let i = 1; i < marks.length; i++) {
    const [q,x] = marks[i-1], [r,y] = marks[i]
    if (p <= r) return mix(x,y,ease(p,q,r))
  }
  return marks.at(-1)![1]
}
