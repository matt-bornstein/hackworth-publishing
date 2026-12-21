import type { Direction } from '../direction'
import type { nursery } from '../nursery'
import { afterLight, newBows, truth } from './courtesy'
import { lamp, spring } from './fireside'
import { again, receding } from './sky'
import { call, jane, tellAgain } from './stories'

export function play(d: Direction, set: ReturnType<typeof nursery>) {
  set.janeEra(true)
  set.door(1)
  set.nights(0, 0, 0)
  set.window(d.start >= 128 ? 1 : 0)
  set.curtains(0)
  if (d.start >= 139 && d.start < 168) afterLight(d, set)
  switch (d.v.beat) {
    case 'jane': return jane(d, set)
    case 'tellAgain': return tellAgain(d, set)
    case 'call': return call(d, set)
    case 'spring': return spring(d, set)
    case 'lamp': return lamp(d, set)
    case 'truth': return truth(d, set)
    case 'newBows': return newBows(d, set)
    case 'receding': return receding(d, set)
    case 'again': return again(d, set)
    default: throw new Error(`Not a spring visit to Jane’s nursery: ${d.v.id}`)
  }
}
