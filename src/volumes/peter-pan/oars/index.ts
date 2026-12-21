import type { Direction } from '../direction'
import type { lagoon } from '../lagoon'
import { stave } from '../tides/stave'
import { climb } from './aboard'
import { codfish } from './codfish'
import { leavings } from './cords'
import { bubbles } from './game'
import { imitation, landing } from './landing'
import { mother } from './nest'
import { oath } from './oath'
import { questions } from './questions'
import { dive, siesta } from './rock'

export function play(d: Direction,set: ReturnType<typeof lagoon>) {
  stave(d.s)
  if (d.start>=36) leavings(d)
  switch (d.v.beat) {
    case 'bubbles': return bubbles(d,set)
    case 'siesta': return siesta(d)
    case 'dive': return dive(d,set)
    case 'dinghy': return landing(d,set)
    case 'imitation': return imitation(d,set)
    case 'aboard': return climb(d,set)
    case 'mother': return mother(d,set)
    case 'oath': return oath(d,set)
    case 'codfish': return codfish(d,set)
    case 'questions': return questions(d,set)
    default: throw new Error(`No oars direction for ${d.v.id}`)
  }
}
