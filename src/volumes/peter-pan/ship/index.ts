import type { Stage } from '../../../world/stage'
import type { Visit } from '../story'
import { bulkheads } from './bulkheads'
import { bunks, captain, magazine, watchOnNail } from './cabins'
import { deck } from './deck'
import { foredeck } from './foredeck'
import { hull } from './hull'
import { island } from './island'
import { lamps } from './lamps'
import { bell, navigation, steering } from './navigation'
import { barrels, gangway, longTom } from './ordnance'
import { rig } from './rig'
import { sails } from './sails'
import { seaway } from './sea'

/** One continuous deck plan, from the river anchorage to the open sea.
 * The directors operate the same physical joints across cuts (see PLAN.md). */
export function ship(s: Stage, v: Visit) {
  s.inside = s.shelter = false
  s.view(0,4.7,0,0,1.2)
  const rudder=hull(s)
  deck(s)
  const entrance=bulkheads(s)
  bunks(s)
  captain(s)
  magazine(s)
  const watch=watchOnNail(s)
  barrels(s)
  longTom(s)
  const plank=gangway(s)
  navigation(s)
  const wheel=steering(s,rudder)
  bell(s)
  foredeck(s)
  rig(s)
  sails(s)
  const cabin=lamps(s)
  cabin(v.chapter===16 ? 1 : 0)
  island(s,v)
  seaway(s)
  s.hideaway(0,15.95,Math.PI)
  return {...entrance,...plank,...wheel,watch,cabin}
}
