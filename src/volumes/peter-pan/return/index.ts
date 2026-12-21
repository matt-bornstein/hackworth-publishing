import type { Direction } from '../direction'
import type { nursery } from '../nursery'
import { adopt } from './adopt'
import { familiar, surprisePlan, embrace } from './children'
import { forgotten, missed } from './years'
import { dream, punishment } from './homecoming'
import { kennel, waiting } from './penance'
import { offer, promiseSpring } from './promise'
import { unbar } from './unbar'

export function play(d: Direction, set: ReturnType<typeof nursery>) {
  // Mary has never gone out, or done the one thing George asks of her.
  // Only when the children are safely home may the catch be fastened.
  set.window(d.chapter === 16 || d.start >= 35 ? 1 : 0, 0, Number(d.v.beat === 'offer'))
  set.door(1)
  set.nights(0, 0, 0)
  set.gas(d.v.light === 'morning' ? .12 : .59)
  set.fire(d.v.light === 'morning' ? .32 : .89)
  switch (d.v.beat) {
    case 'waiting': return waiting(d, set)
    case 'kennel': return kennel(d, set)
    case 'dream': return dream(d, set)
    case 'punishment': return punishment(d, set)
    case 'unbar': return unbar(d, set)
    case 'familiar': return familiar(d, set)
    case 'surprisePlan': return surprisePlan(d, set)
    case 'embrace': return embrace(d, set)
    case 'adopt': return adopt(d, set)
    case 'offer': return offer(d, set)
    case 'promiseSpring': return promiseSpring(d, set)
    case 'forgotten': return forgotten(d, set)
    case 'missed': return missed(d, set)
    default: throw new Error(`Not a visit to No. 14 on the return: ${d.v.id}`)
  }
}
