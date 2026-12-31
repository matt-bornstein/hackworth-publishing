import type { Stage } from '../../../world/stage'
import type { Play } from '../play'
import type { Visit } from '../story'
import { shop } from './baker'
import { berries } from './berries'
import { commons } from './commons'
import { pastures } from './edges'
import { family } from './family'
import { fir } from './fir'
import { underwood } from './flowers'
import { woodland, woodlandFloor } from './forest'
import { ground } from './ground'
import { home } from './home'
import { prospect } from './prospect'
import { warning } from './warning'

function page(s: Stage, v: Visit): Play {
  switch (v.beat) {
    case 'family': return family(s, v)
    case 'warning': return warning(s, v)
    case 'baker': return shop(s, v)
    case 'berries': return berries(s, v)
    case 'home': return home(s, v)
    default: throw new Error(`No woodland page for ${v.id}`)
  }
}

/** The same forks, gate and landmarks survive the return at dusk. Plant
 * the verges last: their edges follow the paths AND the working props. */
export function wood(s: Stage, v: Visit): Play {
  const trail = ground(s, v)
  if (v.venue === 'fir') fir(s)
  woodland(s, v)
  pastures(s)
  commons(s)
  prospect(s)
  const play = page(s, v)
  underwood(s, v, trail)
  woodlandFloor(s, v, trail)
  return play
}
