import type { Direction } from '../direction'
import { articles } from './articles'
import { approach, boarding } from './boarding'
import { game, pack } from './cards'
import { prisoners, watch, type Ship } from './company'
import { beforeMuster, creek } from './creek'
import { discipline } from './discipline'
import { envy, form } from './form'
import type { machine } from './machine'
import { lastWords } from './mast'
import { perspire } from './perspiration'
import { plank } from './plank'
import { refusal } from './refusal'
import { tick } from './tick'

export function night(d:Direction,set:Ship,drive:ReturnType<typeof machine>) {
  const company=watch(d)
  if(d.start>=4) perspire(d,company.hook)
  if(d.start<=25) {
    const teynte=beforeMuster(d,company,drive)
    switch(d.v.beat) {
      case 'creek': return creek(d,company,drive)
      case 'form': return form(d,company)
      case 'envy': return envy(d,company)
      case 'discipline': return discipline(d,company,teynte)
    }
  }
  game(d)
  pack(d,company.hook)
  const lads=prisoners(d)
  const wendy=d.actor('wendyCloak',-3.82,-7.336)
  switch (d.v.beat) {
    case 'cabinBoys': return articles(d,company,lads,wendy)
    case 'refusal': return refusal(d,company,lads,wendy)
    case 'plank': return plank(d,set,company,lads,wendy)
    case 'lastWords': return lastWords(d,company,lads,wendy)
    case 'tick':
      approach(d,lads)
      return tick(d,company,lads,wendy)
    case 'boarding': return boarding(d,company,lads,wendy,approach(d,lads))
    default: throw new Error(`Unknown watch in XIV: ${d.v.id}`)
  }
}
