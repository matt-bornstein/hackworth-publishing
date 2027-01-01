import type { Stage } from '../../../world/stage'
import type { Play } from '../play'
import type { Visit } from '../story'
import { excavate } from './bank'
import { carve, Home } from './bench'
import { family } from './company'
import { kitchen } from './kitchen'
import { lamps } from './light'
import { hanging, linen } from './linen'
import { sand } from './sand'
import { kettle } from './service'
import { supper } from './supper'
import { night } from './tea'

/** The same continuous home from three different thresholds. Keep the
 * kitchen and sleeping quarters accessible even during the final meal. */
export function warren(s: Stage, v: Visit): Play {
  const home=new Home(s)
  excavate(home)
  lamps(home,v)
  kitchen(home,v)
  const cover=linen(home)
  const company=family(s)
  let play:Play
  switch(v.beat) {
    case 'sand':
      carve(home.place('The night kettle, waiting',hanging),kettle)
      play=sand(home,v,company)
      break
    case 'tea':
      play=night(home,v,company,cover)
      break
    case 'supper':
      play=supper(home,v,company,cover)
      break
    default:
      throw new Error(`No burrow scene for ${v.id}`)
  }
  home.cast()
  return play
}
