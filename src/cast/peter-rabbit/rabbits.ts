import type { Group, Object3D } from 'three'
import type { Stage } from '../../world/stage'
import { makeRabbit } from './rabbits/puppet'
import { hungJacket, slipper } from './rabbits/tailor'

export type Bunny = 'Peter' | 'Flopsy' | 'Mopsy' | 'Cotton-tail' | 'Mrs. Rabbit'
/** Peter has blue, the sisters red, Mother apron or outing. All have bare fur. */
export type Coat = 'blue' | 'red' | 'apron' | 'outing' | 'bare'
export interface RabbitPose {
  /** Absolute story seconds. Optional weights range from zero to one. */
  phase: number
  coat: Coat
  /** Distance travelled divided by this rabbit's stride in metres. */
  steps?: number
  /** Gait weight. Crouching changes alternating steps to four-legged bounds. */
  hop?: number
  crouch?: number
  /** Belly slide. Automatically folds the ears; Peter clears a .38 m gap. */
  flat?: number
  lean?: number
  /** Head yaw and pitch in radians, positive towards +X and down. */
  turn?: number
  pitch?: number
  ears?: number
  /** Omit for individual involuntary blinks; one holds the eyes shut. */
  blink?: number
  cry?: number
  chew?: number
  wet?: number
  /** Bit 1: left shoe, bit 2: right shoe. Bare paws by default. */
  shoes?: number
  /** Reach offers a paw forward; lift brings it towards the mouth. */
  reachL?: number
  reachR?: number
  liftL?: number
  liftR?: number
  /** One = buttoned (default), zero = jacket open. */
  fasten?: number
  /** Optional exact prop contacts in root-local metres, overriding reach/lift. */
  gripL?: readonly [number, number, number]
  gripR?: readonly [number, number, number]
  /** Blend from the current stride into the grip; full contact by default. */
  gripWeight?: number
}

/** Move root, then pose to update every world socket. +Z faces forward;
 * anatomical left is +X. Peter at rest: eye Y .88, nose Y .83, mouth
 * (0,.787,.214), paws (±.145,.364,.166), soles (±.093,0,.026), top stud
 * (−.030,.636,.175). His stride is .88 m and Mother's is 1.089 m. */
export function rabbit(s: Stage, id: Bunny) {
  return makeRabbit(s, id)
}
export type Rabbit = ReturnType<typeof rabbit>

/** The scarecrow's sleeves spread out along X, collar at the origin, front +Z. */
export function looseJacket(parent: Object3D): Group {
  return hungJacket(parent)
}

/** An empty shoe in exactly the coordinate system of footL (+1) / footR (-1). */
export function looseShoe(parent: Object3D, side: 1 | -1): Group {
  return slipper(parent, side)
}
