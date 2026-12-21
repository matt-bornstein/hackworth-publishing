import type { Stage } from '../../world/stage'
import { score } from './blocking'
import { home } from './house'
import { departure, laboratory, passage } from './laboratory'
import { dinnerParty, guests, later } from './richmond'
import { salon } from './salon'
import type { Visit } from './story'

export function frameStory(s:Stage,v:Visit) {
  const house=home(s,v), r=score(s)
  switch(v.venue){
    case 'smoking':
      if(v.beat==='promise')return departure(r)
      return salon(r,house.demonstration)
    case 'passage':return passage(r)
    case 'laboratory':return laboratory(r,house.device!,house.shade)
    case 'dining':return dinnerParty(r)
    case 'drawing':return guests(r)
    case 'gate':case 'study':return later(r)
  }
}
