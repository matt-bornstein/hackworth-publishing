import type { Group } from 'three'
import type { Stage } from '../../../world/stage'
import type { Beat, Visit } from '../story'
import { Press, cycle, type Card } from './press'
import { lane } from './lane'
import { garden } from './garden'
import { pond } from './pond'
import { race } from './race'
import { home } from './home'
import { supper } from './supper'

// The first two entries on each card are the passage that prompted the
// toy. Only its title and joke go on display, never in the reading.
export const cabinet = {
  ...lane, ...garden, ...pond, ...race, ...home, ...supper,
} satisfies Record<Beat, Card>

export function curio(s: Stage, root: Group, v: Visit) {
  const [,,title,joke,period,draw] = cabinet[v.beat]
  root.name = title
  const press = new Press(root)
  const play = draw(press)
  press.finish()
  const tick = (seconds: number) => play(cycle(seconds/period))
  tick(s.elapsed)
  s.ticks.push(tick)
  return {title,joke}
}
