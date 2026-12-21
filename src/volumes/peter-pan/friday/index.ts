import type { Direction } from '../direction'
import type { nursery } from '../nursery'
import { banished } from './banished'
import { bottle } from './bottle'
import { bowl } from './bowl'
import { address, bows } from './courtesy'
import { crow } from './crow'
import { danger } from './danger'
import { first } from './first'
import { jug } from './jug'
import { soap } from './soap'
import { stitch } from './stitch'

export function play(d: Direction, set: ReturnType<typeof nursery>) {
  switch (d.v.beat) {
    case 'bottle': return bottle(d, set)
    case 'first': return first(d, set)
    case 'bowl': return bowl(d, set)
    case 'banished': return banished(d, set)
    case 'danger': return danger(d, set)
    case 'jug': return jug(d, set)
    case 'soap': return soap(d, set)
    case 'bows': return bows(d, set)
    case 'address': return address(d, set)
    case 'stitch': return stitch(d, set)
    case 'crow': return crow(d, set)
    default: throw new Error(`${d.v.id}: not a Friday nursery cut`)
  }
}
