import type * as THREE from 'three'
import type { GatsbySetting } from '../../../story/settings'
import type { Stage } from '../../stage'
import { hinge, O, phase, type Chapter } from './clockwork'
import { eggs } from './eggs'
import { manhattan } from './manhattan'
import { party } from './party'
import { memories } from './memories'
import { reunion } from './reunion'
import { past } from './past'
import { summer } from './summer'
import { twilight } from './twilight'
import { autumn } from './autumn'
import { westward } from './westward'

// Every return gets a new model, even if the enclosing set is shared.
const visits = {
  ...eggs, ...manhattan, ...party, ...memories, ...reunion, ...past,
  ...summer, ...twilight, ...autumn, ...westward,
} satisfies Required<Chapter>

/** The caller owns the illuminated stand, ground contact and discovery UI.
 * Only this child's coordinates use centimetres. Its front is local +Z. */
export function jazz(s: Stage, root: THREE.Group, id: GatsbySetting['id']): { title: string; joke: string } {
  const { title, joke, period, build } = visits[id]
  const miniature = hinge(root, O, 0, .01)
  miniature.name = title
  const play = build(miniature)
  const tick = (seconds: number) => play(phase(seconds, period))
  tick(s.elapsed)
  s.ticks.push(tick)
  return { title, joke }
}
