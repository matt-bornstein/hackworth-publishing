import type { Direction } from '../direction'
import type { nursery } from '../nursery'
import { accounts } from './accounts'
import { barred } from './barred'
import { bath } from './bath'
import { braid } from './braid'
import { through } from './breach'
import { leaves } from './leaves'
import { nightlights } from './lullaby'
import { lastRomp, regrets } from './regrets'
import { romp } from './romp'
import { scrawl } from './scrawl'
import { severed } from './severed'
import { tape } from './tape'
import { tidying } from './tidying'
import { tie } from './tie'
import { washing } from './washing'

export function play(d: Direction, set: ReturnType<typeof nursery>) {
  switch (d.v.beat) {
    case 'accounts': return accounts(d, set)
    case 'romp': return romp(d, set)
    case 'tidying': return tidying(d, set)
    case 'scrawl': return scrawl(d, set)
    case 'leaves': return leaves(d, set)
    case 'tape': return tape(d, set)
    case 'nightlights': return nightlights(d, set)
    case 'through': return through(d, set)
    case 'severed': return severed(d, set)
    case 'washing': return washing(d, set)
    case 'regrets': return regrets(d, set)
    case 'bath': return bath(d, set)
    case 'tie': return tie(d, set)
    case 'lastRomp': return lastRomp(d, set)
    case 'braid': return braid(d, set)
    case 'barred': return barred(d, set)
    default: throw new Error(`No first nursery direction for ${d.v.id}`)
  }
}
