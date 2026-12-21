import type { Direction } from '../direction'
import type { forest } from '../forest'
import { bird } from './bird'
import { cane } from './cane'
import { chariot } from './chariot'
import { chimney } from './chimney'
import { circle } from './circle'
import { confession } from './confession'
import { pistol } from './pistol'
import { plot } from './plot'
import { seven } from './seven'
import { wolves } from './wolves'

export function play(d: Direction, set: ReturnType<typeof forest>) {
  switch (d.v.beat) {
    case 'cane': return cane(d)
    case 'chariot': return chariot(d)
    case 'circle': return circle(d)
    case 'seven': return seven(d, set)
    case 'pistol': return pistol(d)
    case 'confession': return confession(d)
    case 'chimney': return chimney(d, set)
    case 'plot': return plot(d, set)
    case 'wolves': return wolves(d, set)
    case 'bird': return bird(d, set)
    default: throw new Error(`No fifth-chapter staging for ${d.v.id}`)
  }
}
