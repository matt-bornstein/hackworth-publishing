import type { Group } from 'three'
import type { Stage } from '../../../world/stage'
import { arrow, bow } from './archery'
import { joint, mark } from './bench'
import { book, pen, pencil, slate } from './desk'
import { acorn, coin, comb, needle, thimble } from './keepsakes'
import { candle, lantern } from './lights'
import { ball, handkerchief, pillow, sewing } from './linen'
import { bottle, cup, glass, spoon } from './medicine'
import { hat, hookHat, topper } from './millinery'
import { flute, leaf, pipes } from './reeds'
import { pistol } from './starkey'
import { cutlass, dagger, rapier, sword } from './steel'
import { rope, satchel, umbrella } from './travelling'

const makers = {
  sword, dagger, cutlass, rapier, pistol, bow, arrow, rope, satchel, pipes, flute,
  hat, hookHat, topper, acorn, thimble, needle, sewing, handkerchief, pillow, umbrella,
  comb, ball, bottle, cup, glass, spoon, lantern, candle, book, slate, pen, pencil, coin, leaf,
}

export type Prop = keyof typeof makers

/** Mounted once per hand property. All motion belongs to the director;
 * see PLAN.md for the local grip frames and optional absolute controls. */
export function prop(s: Stage, kind: Prop): Group {
  const root = joint(s.live,kind)
  mark(root,'grip',0,0,0)
  makers[kind](root,s)
  return root
}
