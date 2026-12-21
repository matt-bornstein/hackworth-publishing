import { lineAt } from '../../contract'
import { at, phase } from '../time'
import type { Effect, Part } from './render'

// Pan is from the entrance, level in thousandths of full scale, before
// reflections. A word is always in the local, one-based chapter text.
type Mark = [paragraph: number, phrase: string, occurrence?: number]
type Stroke = [paragraph: number, phrase: string, sound: Effect, pan: number, peak: number,
  contact?: { occurrence?: number; after?: number }]
type Passage = [start: Mark, end: Mark | number, part: Part, pan: number, peak: number, enter?: number, leave?: number]

export function page(chapter: number, strikes: Stroke[], passages: Passage[] = []) {
  function position(mark: Mark | number, after = 0) {
    let p = typeof mark === 'number' ? mark : at(chapter,...mark)
    // An intra-paragraph contact may be displaced from its phrase by a
    // measured amount of *stage phase*, never by a wall-clock timeout.
    const n = Math.floor(p)
    if (after) p += after / (phase(chapter,n+1) - phase(chapter,n))
    return { p, line: lineAt(chapter,p), time: phase(chapter,p) }
  }
  const cues = strikes.map(([paragraph, word, sound, pan, peak, contact]) =>
    ({ ...position([paragraph,word,contact?.occurrence], contact?.after), sound, pan, peak }))
  const music = passages.map(([start, end, part, pan, peak, enter = 1, leave = 1]) =>
    ({ ...position(start), end: position(end), part, pan, peak, enter, leave }))
  return { chapter, cues, music }
}
export type PassageCue = ReturnType<typeof page>['music'][number]
