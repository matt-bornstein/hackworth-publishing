import type { P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import type { Visit } from '../story'
import { church } from './church'
import { civic } from './civic'
import { fixtures } from './fixtures'
import { garden } from './garden'
import { paving } from './paving'
import { trees } from './planes'
import { prospect } from './prospect'
import { houses } from './rooms'
import { school } from './school'
import { railway } from './station'
import { terrace } from './terrace'
import { weather } from './weather'

/** The same square, seen from both sides, across three generations.
 * The director takes the doors, window, shadow screen and tether from
 * this actual set; see PLAN.md for clear paths and all the working marks. */
export function london(s:Stage,v:Visit) {
  switch (v.beat) {
    case 'flower': s.view(-14.54,15.82,-13.57,12.07,.9); break
    case 'cab': s.view(-4,2.62,-6.07,-4.58,1.374); break
    case 'escort': s.view(7.9,-.3,6.5,-5,1.05); break
    case 'stars': s.view(-3.9,-.25,0,-4,1.45); break
    case 'alarm': s.view(1.65,-18.3,-.95,-15,1); break
    case 'shadows': s.view(1.671,6.12,-1.032,-1.475,3.82); break
    case 'future': s.view(26.25,2.4,31,0,1.45); break
    case 'cheers': s.view(-2.34,3.523,.183,-3.807,1.31); break
    case 'practice': s.view(10,.1,11.6,-4.9,1.26); break
    case 'grown': s.view(11,-.3,10,4.85,1.45); break
    default: throw new Error(`No London view for ${v.beat}`)
  }
  const smoke:P[]=[]
  paving(s,v)
  const controls=terrace(s,v,smoke)
  houses(s,v)
  school(s,v,smoke)
  civic(s,v,smoke)
  church(s,v,smoke)
  railway(s,v)
  garden(s,v)
  trees(s,v)
  fixtures(s,v)
  prospect(s,smoke)
  weather(s,v,smoke)
  return controls
}

export type London = ReturnType<typeof london>
