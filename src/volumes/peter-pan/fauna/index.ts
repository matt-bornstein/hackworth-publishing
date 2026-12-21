import type { Group, Object3D } from 'three'
import type { Stage } from '../../../world/stage'
import { bird } from './birds'
import { crocodile } from './crocodile'
import { mammal } from './mammals'
import { transport } from './transport'

export type Species =
  | 'nana' | 'wolf' | 'whelp' | 'lion' | 'tiger' | 'bear'
  | 'never' | 'flamingo' | 'gull' | 'eagle' | 'swallow'
  | 'crocodile' | 'horse' | 'shark' | 'turtle'

/** The performance supplies both clocks. Phase is seconds at the text cursor,
 * stride is *cycles* travelled. Positive X pitch lowers a +Z muzzle. */
export interface Pose {
  phase: number
  stride?: number
  walk?: number
  crouch?: number
  pitch?: number
  turn?: number
  bite?: number
  tail?: number
  swim?: number
  wings?: number
  shake?: number
  sleep?: number
  paw?: number       // comfort Mrs Darling with the left forepaw
  rear?: number      // both forepaws aloft at No. 27
  lap?: number       // lower the muzzle and lap at the bowl
  tear?: number
  tick?: number      // 0 once the swallowed clock runs down
  cover?: number     // hide the Never bird's face behind her primaries
  broken?: number    // John's flamingo
}

export interface Animal {
  root: Group
  jaw: Object3D
  sample(pose: Pose): void
}

/** The stage director places the feet and owns the cargo. No reader-relative
 * tracking, ambient clock or state carried from a previous sample. */
export function animal(s: Stage, kind: Species): Animal {
  switch (kind) {
    case 'horse': case 'shark': case 'turtle': return transport(s, kind)
    case 'never': case 'flamingo': case 'gull': case 'eagle': case 'swallow': return bird(s, kind)
    case 'crocodile': return crocodile(s)
    default: return mammal(s, kind)
  }
}
