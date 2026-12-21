import type { Direction } from '../direction'
import type { lagoon } from '../lagoon'
import { skirmish } from './ambush'
import { sail } from './barque'
import { paper, quack } from './bird'
import { eggs } from './eggs'
import { fairness } from './fairness'
import { kite } from './kite'
import { leaf } from './leaf'
import { alone } from './song'
import { tide } from './tide'

export function play(d: Direction, set: ReturnType<typeof lagoon>) {
  switch (d.v.beat) {
    case 'leaf': return leaf(d,set)
    case 'skirmish': return skirmish(d,set)
    case 'fairness': return fairness(d,set)
    case 'tide': return tide(d,set)
    case 'kite': return kite(d)
    case 'alone': return alone(d,set)
    case 'paper': return paper(d,set)
    case 'quack': return quack(d,set)
    case 'eggs': return eggs(d,set)
    case 'sail': return sail(d,set)
    default: throw new Error(`No tidal action for ${d.v.id}`)
  }
}
