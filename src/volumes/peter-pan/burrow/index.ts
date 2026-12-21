import type { Stage } from '../../../world/stage'
import type { Visit } from '../story'
import { Lodge } from './atelier'
import { cradle, greatBed } from './bed'
import { boudoir } from './boudoir'
import { gallery } from './gallery'
import { grove } from './grove'
import { hearth } from './hearth'
import { hollows } from './hollows'
import { lighting } from './light'
import { pantry } from './pantry'
import { passages } from './passages'
import { fishing } from './pool'
import { shell } from './shell'
import { table } from './tea'
import { chores } from './work'

/** Barrie VII:4–5. The household, the playroom and the dormitory occupy
 * the same floor. The directors supply a pose for each piece of machinery
 * at the current word, including on the first sample of a direct seek. */
export function burrow(s: Stage, v: Visit) {
  const lodge = new Lodge(s)
  shell(lodge)
  grove(lodge)
  chores(lodge)
  pantry(lodge)
  fishing(lodge)
  hollows(lodge)
  gallery(lodge,v)
  const house = {
    ...passages(lodge),
    ...table(lodge),
    ...greatBed(lodge),
    cradle:cradle(lodge),
    ...boudoir(lodge,v.chapter),
    ...hearth(lodge),
    ...lighting(lodge,v),
  }
  lodge.finish()
  return house
}

export type Burrow = ReturnType<typeof burrow>
