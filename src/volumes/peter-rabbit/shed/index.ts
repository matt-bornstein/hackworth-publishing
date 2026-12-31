import { gardener } from '../../../cast/peter-rabbit/gardener'
import { rabbit } from '../../../cast/peter-rabbit/rabbits'
import type { Stage } from '../../../world/stage'
import type { Play } from '../play'
import type { Visit } from '../story'
import { benches } from './bench'
import { fling, wateringCan } from './can'
import { windowGarden } from './geraniums'
import { house } from './house'
import { cues } from './marks'
import { crocks, mcgregor } from './mcgregor'
import { floor } from './paint'
import { peter } from './peter'
import { pendant, tools } from './tools'

/** From the garden the whole room can still be entered. After the cut
 * it is the same room Peter left: the pots are right side up, the water
 * is lower, and three separate geraniums lie outside the east wall. */
export function shed(s: Stage, v: Visit): Play | undefined {
  const active = v.beat === 'can'
  const garden = s.heightAt
  s.heightAt = (x, z) => x > -14.68 && x < -3.32 && z > 9.32 && z < 19.68 ? floor : garden(x, z)
  house(s)
  benches(s)
  tools(s)
  pendant(s, active)
  const splash = wateringCan(s, active), tumble = windowGarden(s), pots = crocks(s)
  function properties(p: number) {
    splash(p)
    tumble(p)
    return pots(p)
  }
  if (!active) {
    properties(v.start)
    return
  }
  const bunny = rabbit(s, 'Peter'), mr = gardener(s)
  s.inside = true
  s.view(-10.05, 16.7, -8.075, 12.23, 1.176)
  s.follow(v.line, 'Peter and the water-can', bunny.head, .322)
  s.follow(v.turn!, 'Peter’s wet escape', bunny.head, .384)
  return {
    cues,
    sample(p, t) {
      const grips = properties(p)
      peter(bunny, p, t)
      mcgregor(mr, p, grips)
    },
    finish: fling(s, bunny.tail),
  }
}
