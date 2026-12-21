import { Quaternion, type Vector3 } from 'three'
import { vec, type Performer } from '../direction'

// Fit a *seated* body to this sample's carrier, including the wearer's
// bend, footfalls and turn. A world-height offset would lose the rider
// on the crouch. Never retain the joint of a previous set of nightclothes.
export function ride(child: Performer, saddle: Vector3, weight: number, spread: number) {
  if (!weight) return
  child.pivot.position.addScaledVector(saddle.clone().sub(child.at('hips')), weight)
  const out = new Quaternion()
  for (const side of ['L', 'R']) {
    const k = side === 'L' ? 1 : -1
    child.part('thigh' + side).quaternion.premultiply(out.setFromAxisAngle(vec(0, 1, 0), spread * weight * k))
    child.part('calf' + side).rotateX(.19 * weight)
  }
}

export function inArms(mary: Performer, michael: Performer, lift: number, hold: number) {
  ride(michael, mary.at('chest', -.13, -.128, .294), lift, .89)
  mary.hand('left', michael.at('thighR', .028, -.035, .054), hold, .43, .27, vec(0, 1, 0))
  mary.hand('right', michael.at('waist', .075, .008, -.118), hold, .31)
  michael.hand('right', mary.at('armL', -.032, .023, .042), lift, .42)
  michael.hand('left', mary.at('armR', -.043, .051, -.031), lift, .32)
}

export function astride(george: Performer, michael: Performer, weight: number) {
  ride(michael, george.at('chest', 0, -.117, -.236), weight, .746)
  for (const k of ['L', 'R']) {
    const hand = k === 'L' ? 'left' : 'right'
    const sign = k === 'L' ? 1 : -1
    // Supporting the shin rotates the upper arm and collar. Only then
    // is its near shoulder in the right place for the passenger's hand.
    george.hand(hand, michael.at('calf' + k, .023 * sign, -.061, -.057), weight, .51, .44, vec(0, 1, 0))
    michael.hand(hand, george.at('arm' + k, -.018 * sign, .035, -.026), weight, .54, .47)
  }
}
