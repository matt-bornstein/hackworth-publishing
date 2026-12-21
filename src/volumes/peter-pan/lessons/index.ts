import type { Direction } from '../direction'
import type { nursery } from '../nursery'
import { firstFlight } from './airborne'
import { articles } from './articles'
import { away } from './away'
import { chair } from './captain'
import { curtains } from './curtains'
import { released } from './drawer'
import { exchange, laugh } from './exchange'
import { lesson } from './lesson'
import { room } from './room'
import { topper } from './round'
import { pinchScene, slipper } from './slipper'
import { dust } from './sparks'
import { temptation } from './temptation'

/** The action at Nos. 14 and 27 between these cuts belongs to London. */
export function play(d: Direction, set: ReturnType<typeof nursery>) {
  const cast = room(d, set)
  articles(cast)
  dust(cast)
  switch (d.v.beat) {
    case 'thimble': return exchange(cast)
    case 'laugh': return laugh(cast)
    case 'released': return released(cast)
    case 'chair': return chair(cast)
    case 'pinch': return pinchScene(cast)
    case 'slipper': return slipper(cast)
    case 'temptation': return temptation(cast)
    case 'curtains': return curtains(cast)
    case 'lesson': return lesson(cast)
    case 'dust': return firstFlight(cast)
    case 'topper': return topper(cast)
    case 'away': return away(cast)
    default: throw new Error(`Not a flying lesson: ${d.v.id}`)
  }
}
