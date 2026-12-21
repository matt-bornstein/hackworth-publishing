import type { Direction } from '../direction'
import type { forest } from '../forest'
import { answer } from './answer'
import { acorn, arrow } from './arrow'
import { doctor } from './doctor'
import { furniture } from './furniture'
import { knocker } from './knocker'
import { measure } from './measure'
import { sentence } from './sentence'
import { song } from './song'
import { spring } from './spring'
import { salute, victory } from './victory'
import { watch } from './watch'

export function play(d:Direction, set:ReturnType<typeof forest>) {
  switch (d.v.beat) {
    case 'victory': return victory(d, set)
    case 'salute': return salute(d)
    case 'arrow': return arrow(d)
    case 'acorn': return acorn(d)
    case 'sentence': return sentence(d, set)
    case 'measure': return measure(d, set)
    case 'builders': return furniture(d)
    case 'doctor': return doctor(d, set)
    case 'roses': return song(d)
    case 'knocker': return knocker(d)
    case 'answer': return answer(d, set)
    case 'watch': return watch(d, set)
    case 'treetops': return spring(d)
    default: throw new Error(`No little house directions for ${d.v.id}`)
  }
}
