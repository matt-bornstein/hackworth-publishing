import type { Stage } from '../../world/stage'
import { trading } from './masque/market'
import { musicians } from './masque/music'
import { dance, procession, promenade } from './masque/procession'
import type { Visit } from './story'

/** 1:4–23 only. Queue behind the two principals; the company has no guide
 * marks, private clock, lights or obstacles of its own. */
export function crowd(s: Stage, v: Visit): void {
  if (v.beat !== 'carnival') return
  for (const cast of [musicians, dance, procession, trading, promenade]) {
    s.company.push(() => cast(s))
  }
}
