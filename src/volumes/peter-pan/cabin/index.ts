import type { Direction } from '../direction'
import type { ship } from '../ship'
import { battle } from './battle'
import { cat, cecco } from './chorus'
import { deck } from './company'
import { afterwards, wardKey } from './irons'
import { jonah } from './jonah'
import { lanternVisit, mutiny } from './mutiny'
import { one } from './one'
import { rack } from './rack'
import { rescue } from './rescue'

/** From the last tick at the rail to Peter's arrival in the ring.
 * Each cut owns its company; remaining property is laid in from the
 * same marks whether one comes straight here or follows the reading. */
export function play(d: Direction, set: ReturnType<typeof ship>) {
  const c=deck(d,set), arms=rack(c)
  if (d.start<54) wardKey(d.s)
  if (d.start>54) afterwards(c)
  switch (d.start) {
    case 4: return one(c)
    case 9: return cat(c)
    case 22: return cecco(c)
    case 33: return mutiny(c)
    case 44: return lanternVisit(c)
    case 54: return rescue(c,arms)
    case 58: return jonah(c,arms)
    case 68: return battle(c,arms)
    default: throw new Error(`Unexpected cabin cut ${d.v.id}`)
  }
}
