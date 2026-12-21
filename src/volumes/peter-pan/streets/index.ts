import type { Direction } from '../direction'
import type { london } from '../london'
import { alarm } from './alarm'
import { cheers } from './cheers'
import { stars } from './dinner'
import { escort } from './escort'
import { flower } from './flower'
import { future } from './future'
import { grown } from './grown'
import { practice } from './practice'
import { proposal } from './proposal'
import { shadows } from './shadows'

export function play(d: Direction, set: ReturnType<typeof london>) {
  switch (d.v.beat) {
    case 'flower': return flower(d)
    case 'cab': return proposal(d,set)
    case 'escort': return escort(d,set)
    case 'stars': return stars(d,set)
    case 'alarm': return alarm(d,set)
    case 'shadows': return shadows(d,set)
    case 'future': return future(d,set)
    case 'cheers': return cheers(d,set)
    case 'practice': return practice(d,set)
    case 'grown': return grown(d)
    default: throw new Error(`No London action for ${d.v.id}`)
  }
}
