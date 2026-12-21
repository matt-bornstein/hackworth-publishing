import type { Direction } from '../direction'
import type { forest } from '../forest'
import { allies } from './allies'
import { cake } from './cake'
import { fitting } from './fitting'
import { sides } from './gulch'
import { hillock } from './hillock'
import { secret } from './packing'
import { clock, snow } from './pursuit'
import { relay } from './relay'
import { shaft } from './shaft'
import { falseSignal, silence } from './signal'
import { surprise } from './surprise'

export function play(d: Direction, set: ReturnType<typeof forest>) {
  switch (d.v.beat) {
    case 'fitting': return fitting(d,set)
    case 'sides': return sides(d,set)
    case 'cake': return cake(d)
    case 'allies': return allies(d)
    case 'hillock': return hillock(d)
    case 'surprise': return surprise(d,set)
    case 'silence': return silence(d,set)
    case 'drum': return falseSignal(d,set)
    case 'relay': return relay(d,set)
    case 'secret': return secret(d,set)
    case 'shaft': return shaft(d,set)
    case 'snow': return snow(d,set)
    case 'clock': return clock(d)
    default: throw new Error(`No island watch for ${d.v.id}`)
  }
}
