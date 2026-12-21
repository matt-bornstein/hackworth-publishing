import type { Group } from 'three'
import type { Stage } from '../../world/stage'
import type { Beat, Visit } from './story'
import { Bench, cycle, type Card } from './curios/bench'
import { chapter1 } from './curios/chapter1'
import { chapter2 } from './curios/chapter2'
import { chapter3 } from './curios/chapter3'
import { chapter4 } from './curios/chapter4'
import { chapter5 } from './curios/chapter5'
import { chapter6 } from './curios/chapter6'
import { chapter7 } from './curios/chapter7'
import { chapter8 } from './curios/chapter8'
import { chapter9 } from './curios/chapter9'
import { chapter10 } from './curios/chapter10'
import { chapter11 } from './curios/chapter11'
import { chapter12 } from './curios/chapter12'
import { chapter13 } from './curios/chapter13'
import { chapter14 } from './curios/chapter14'
import { chapter15 } from './curios/chapter15'
import { chapter16 } from './curios/chapter16'
import { chapter17 } from './curios/chapter17'

// The first two fields of each card are the workshop's source reference.
// Only the title and note ever reach the stand. The barrel keeps turning
// when the reader pauses the actors to inspect it.
export const cabinet={
  ...chapter1, ...chapter2, ...chapter3, ...chapter4, ...chapter5, ...chapter6,
  ...chapter7, ...chapter8, ...chapter9, ...chapter10, ...chapter11, ...chapter12,
  ...chapter13, ...chapter14, ...chapter15, ...chapter16, ...chapter17,
} satisfies Record<Beat,Card>

export function curio(s:Stage,root:Group,v:Visit):{title:string,joke:string} {
  const [,,title,joke,period,fit]=cabinet[v.beat]
  root.name=title
  const b=new Bench(root)
  const play=b.finish(fit(b))
  const tick=(seconds:number)=>play(cycle(seconds/period))
  tick(s.elapsed)
  s.ticks.push(tick)
  return {title,joke}
}
