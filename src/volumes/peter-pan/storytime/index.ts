import type { burrow } from '../burrow'
import type { Direction } from '../direction'
import { clang, signal } from './alarm'
import { arrangements } from './arrangements'
import { company } from './company'
import { counterpane } from './counterpane'
import { courier } from './courier'
import { defender } from './defender'
import { descendants } from './descendants'
import { groan } from './groan'
import { hurray } from './hurray'
import { invitation } from './invitation'
import { medicine } from './medicine'
import { parting } from './parting'

// The two changes of scene in Wendy's story have directors of their own.
// These visits never perform the illustration and the telling at once.
export function play(d: Direction, set: ReturnType<typeof burrow>) {
  const cast = company(d, set)
  counterpane(d)
  switch (d.v.beat) {
    case 'descendants': return descendants(cast)
    case 'hurray': return hurray(cast)
    case 'groan': return groan(cast)
    case 'arrangements': return arrangements(cast)
    case 'defender': return defender(cast)
    case 'courier': return courier(cast)
    case 'invitation': return invitation(cast)
    case 'medicine': return medicine(cast)
    case 'parting': return parting(cast)
    case 'clang': return clang(cast)
    case 'signal': return signal(cast)
    default: throw new Error(`No story under the trees at ${d.v.id}`)
  }
}
