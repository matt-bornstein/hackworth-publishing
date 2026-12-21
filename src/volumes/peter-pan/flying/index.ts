import type { Direction } from '../direction'
import type { flight } from '../flight'
import { arrows } from './arrival'
import { plunge, spires } from './crossing'
import { halo } from './halo'
import { fins } from './leader'
import { maps } from './maps'
import { remember } from './memory'
import { watch } from './powder'
import { promise } from './promise'
import { longTom, lure } from './report'
import { resistance } from './resistance'

export function play(d:Direction,set:ReturnType<typeof flight>) {
  switch (d.v.beat) {
    case 'maps': return maps(d)
    case 'spires': return spires(d,set)
    case 'plunge': return plunge(d,set)
    case 'fins': return fins(d,set)
    case 'remember': return remember(d,set)
    case 'arrows': return arrows(d,set)
    case 'resistance': return resistance(d,set)
    case 'promise': return promise(d,set)
    case 'halo': halo(d,set); return watch(d,set)
    case 'longTom': longTom(d,set); return watch(d,set)
    case 'lure': return lure(d,set)
    default: throw new Error(`${d.v.id}: no direction for this flight`)
  }
}
