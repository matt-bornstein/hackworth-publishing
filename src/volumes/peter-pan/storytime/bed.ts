import { Euler, Quaternion, type SkinnedMesh } from 'three'
import { Joint, Leg } from '../../../cast/rig'
import { ease, mix, vec, type Performer } from '../direction'
import { row, seat, type Company, type Mark } from './company'

export const teller: Mark = [-.975, -.81, 2.71]
export const foot: Mark = [-.52, -1.13, -.98]
export const stool: Mark = [1.59, 0, -2.19]

// The normal seated pose lets the feet hang past a chair. On the wide bed
// the heels have to come up to the SAME plane as the seat. Pull them in
// under the knees as the boys gather themselves to jump. Michael has one
// tucked under the other and the same support constraint on the earth.
const joints = new WeakMap<SkinnedMesh, { hips: Joint, legs: Leg[] }>()
export function heels(a: Performer, y: number, left: number, right: number, rise = 0) {
  const face = a.part('Face') as SkinnedMesh
  let legs = joints.get(face)
  if (!legs) {
    const bones = Object.fromEntries(face.skeleton.bones.map(b => [b.name, b]))
    const hips = new Joint(bones.hips)
    legs = { hips, legs: [new Leg(bones, hips, 1), new Leg(bones, hips, -1)] }
    joints.set(face, legs)
  }
  legs.hips.rotation.copy(legs.hips.bone.quaternion)
  legs.hips.locate()
  const q = new Quaternion()
  for (const leg of legs.legs) {
    const s = leg.side, fold = s > 0 ? left : right
    const tip = (1 - rise) * (.32 + .96 * fold)
    leg.target.set(s * (.124 + .047 * (1 - rise)), (y - a.y) / a.scale + .071,
      mix(leg.length * fold, s * .038, rise))
    leg.pole.set(s * (.17 + .24 * (1 - fold)), 1 - rise, .58 + .42 * rise)
    leg.solve()
    leg.end.orient(q.setFromEuler(new Euler(-tip, .116 * s, -.12 * s * (1 - rise), 'YXZ')))
  }
}

export const folds = [
  [.901, .827], [.871, .894], [.876, .834], [.901, .873],
  [.912, .883], [.878, .9], [.871, .809],
] satisfies [number, number][]

export function perch(a: Performer, i: number) {
  a.place(-2.28 + .55 * i, -3.03, .067 - .025 * i, seat(a, .48))
  a.pose('sit')
}

/** The two listening visits. The third starts with the very same arrangement
 * but the children will have to get off the bed in it. */
export function storyCircle(c: Company) {
  const { d, wendy, michael, peter } = c
  d.block(() => {
    wendy.place(...teller, seat(wendy, .36))
    wendy.pose('sit')
    michael.place(...foot, seat(michael, 0))
    michael.pose('sit')
    peter.place(...stool, seat(peter, .36))
    peter.pose('sit')
    row.forEach((name, i) => perch(c[name], i))
  })
  d.contact(() => {
    heels(michael, 0, .69, .57)
    row.forEach((name, i) => heels(c[name], .48, ...folds[i]))
  })
}

// One of the twins is never quite in step. At the start the boys hold
// their blankets just behind the knees, so the toes make seven little
// gables. The folded lip slides ahead of them as the bed empties.
export function castOff(p: number, i: number) {
  return ease(p, 59.27 + [0, .04, .08, .17, .21, .28, .36][i], 60.077 + .012 * i)
}

/** The right edge of the folded shirt or the nearest ear, for gestures
 * that have to follow the current bend and turn of a seated figure. */
export const ear = (a: Performer, sign: number) => a.at('head', sign * .101, .069, -.003)
export const breast = (a: Performer) => a.at('chest', 0, .065, .151)
export const knee = (a: Performer, sign: number) => a.at(sign > 0 ? 'calfL' : 'calfR').add(vec(0, .05, 0))

// The index is extended by the grip solver. Free only the middle and
// ring fingers, leaving the little finger tucked under the thumb.
const straight = new Quaternion()
export function countThree(w: Performer, weight: number) {
  if (!weight) return
  for (const finger of [3, 4]) for (let bone = 1; bone <= 3; bone++)
    w.part(`f${finger}${bone}R`).quaternion.slerp(straight, .96 * weight)
}
