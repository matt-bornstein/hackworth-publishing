import type { Group, Object3D } from 'three'
import type { Stage } from '../../world/stage'
import { bird } from './neighbours/birds'
import { cat } from './neighbours/cat'
import { goldfish } from './neighbours/goldfish'
import { mouse } from './neighbours/mouse'

export type Neighbour = 'sparrow' | 'robin' | 'blackbird' | 'mouse' | 'cat' | 'goldfish'

export interface NeighbourPose {
  /** Absolute seconds on the story cursor. Steps are cycles by distance. */
  phase: number
  steps?: number
  walk?: number
  /** Open and beat the wings; perch curls the toes around a handle. */
  wings?: number
  perch?: number
  /** Radians: +Y yaw towards +X, +X pitch down. */
  turn?: number
  pitch?: number
  /** In the white cat this is the actual deflection of the tip, not a speed. */
  tail?: number
  pea?: number
  blink?: number
  call?: number
}

export interface NeighbourModel {
  root: Group
  head: Object3D
  mouth: Object3D
  tailTip: Object3D
  pose(p: NeighbourPose): void
}

/** Ground (or bottom of the fish) at Y=0; forward +Z. The director owns root.
 * Variants 0, 1, 2 are the cock, hen and second cock in the two bird trios. */
export function neighbour(s: Stage, id: Neighbour, variant = 0): NeighbourModel {
  switch (id) {
    case 'cat': return cat(s)
    case 'mouse': return mouse(s)
    case 'goldfish': return goldfish(s, variant)
    default: return bird(s, id, variant)
  }
}
