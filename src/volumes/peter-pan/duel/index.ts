import type { Direction } from '../direction'
import type { ship } from '../ship'
import { duel } from './bout'
import { bunks } from './bunks'
import { aboard, audience, captain } from './company'
import { farewell } from './farewell'
import { mercy } from './mercy'
import { shell } from './shell'

/** The same ship and acting company across the five changes of focus.
 * James is gone by Slightly's count, including on direct entry. */
export function play(d: Direction, set: ReturnType<typeof ship>) {
  const company = aboard(d,set)
  if (d.v.beat==='bunks') return bunks(company)
  const cast = captain(company)
  switch (d.v.beat) {
    case 'duel': duel(cast); return audience(cast)
    case 'mercy': mercy(cast); return audience(cast)
    case 'shell': return shell(cast)
    case 'farewell': return farewell(cast)
    default: throw new Error(`Not a duel visit: ${d.v.id}`)
  }
}
