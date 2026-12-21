import type { burrow } from '../burrow'
import type { Direction } from '../direction'
import { bandages } from './bandages'
import { answering, fireside } from './fireside'
import { furniture } from './furniture'
import { weapons } from './house'
import { mending } from './mending'
import { ordinary } from './ordinary'
import { pillows } from './pillows'
import { returning } from './returning'
import { saturday } from './saturday'
import { slates } from './slates'
import { complaints, tea } from './tea'

/** Seven, nine and ten share the floor, but never a performance. */
export function play(d: Direction, set: ReturnType<typeof burrow>) {
  weapons(d)
  switch (d.v.beat) {
    case 'furniture': return furniture(d,set)
    case 'mending': return mending(d,set)
    case 'slates': return slates(d,set)
    case 'ordinary': return ordinary(d,set)
    case 'bandages': return bandages(d,set)
    case 'tea': return tea(d,set)
    case 'complaints': return complaints(d,set)
    case 'returning': return returning(d,set)
    case 'saturday': return saturday(d,set)
    case 'fireside': return fireside(d,set)
    case 'answering': return answering(d,set)
    case 'pillows': return pillows(d,set)
    default: throw new Error(`No hearth script for ${d.v.id}`)
  }
}
