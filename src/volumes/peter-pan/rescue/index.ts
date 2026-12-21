import type { burrow } from '../burrow'
import type { Direction } from '../direction'
import { belief } from './belief'
import { knocking, warning } from './door'
import { draught } from './draught'
import { fading } from './fading'
import { poison } from './poison'
import { room } from './room'
import { sleeper } from './sleeper'

export function play(d:Direction,set:ReturnType<typeof burrow>) {
  const stage=room(d,set)
  switch(d.v.beat) {
    case 'sleeper': return sleeper(stage)
    case 'poison': return poison(stage)
    case 'knocking': return knocking(stage)
    case 'warning': return warning(stage)
    case 'draught': return draught(stage)
    case 'fading': return fading(stage)
    case 'belief': return belief(stage)
    default: throw new Error(`Unexpected underground rescue: ${d.v.id}`)
  }
}
