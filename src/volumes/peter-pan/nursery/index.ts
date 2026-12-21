import type { Stage } from '../../../world/stage'
import type { Visit } from '../story'
import { bathroom, washstand } from './bath'
import { bay, entrance } from './bay'
import { bed } from './beds'
import { cabinet } from './cabinet'
import { fireside, nightLights, wingChair } from './hearth'
import { house } from './house'
import { household } from './household'
import { doghouse } from './kennel'
import { outlook } from './outlook'
import { piano } from './piano'
import { playroom } from './playroom'
import { House } from './workroom'

export type Nursery = ReturnType<typeof nursery>

/** Apertures and furniture are shared between the visits. Only the
 * directors decide when a catch turns, a quilt lifts or a light goes out.
 * See PLAN.md for the world marks and each live joint's local axes. */
export function nursery(s: Stage, v: Visit) {
  s.inside = s.shelter = true
  s.bounds = [-10.5, 10.5, -4.55, 8.6]
  const accounts = v.beat === 'accounts', memory = v.beat === 'barred'
  if (accounts) s.view(-5.75, .44, -6.94, -1.95)
  else s.view(0, 4.7)
  const p = new House(s)
  const paper = house(p, memory)
  const sash = bay(p), door = entrance(p)
  const wendy = bed(p, 'wendy', !accounts)
  const john = bed(p, 'john', !accounts && !memory)
  const michael = bed(p, 'michael', !accounts && !memory)
  const parents = bed(p, 'parents', true)
  const { kennel, moveKennel, retire } = doghouse(p, !accounts && !memory)
  const { nights, showJohn } = nightLights(p, !accounts, memory)
  const chair = wingChair(p), hearth = fireside(p, v)
  const fittings = cabinet(p, v), instrument = piano(p)
  const bath = bathroom(p), wash = washstand(p), bench = household(p, v)
  const heightMarks = playroom(p, !accounts && !memory)
  outlook(p, v)
  p.cast()
  s.hideaway(9.78, 7, -Math.PI / 2)

  function janeEra(on: boolean) {
    paper(on)
    if (heightMarks) heightMarks.visible = on
    // Jane inherits Michael's bed. Peter notices John's absence before
    // looking closely enough to recognise the child who is now in it.
    john.show(!on)
    showJohn(!on)
    retire(on)
    wendy.dress(on)
    michael.dress(on)
  }
  janeEra(v.chapter === 17 && v.start >= 74)
  sash.window(v.chapter === 16 ? 1 : 0, memory ? 1 : 0, memory ? 1 : 0)
  if (memory) {
    wendy.tuck(1)
    wendy.dress(true)
    hearth.gas(0)
    hearth.fire(.26)
    nights(.48, 0, 0)
  }
  return {
    ...sash, ...door, ...fittings, ...hearth, ...bath,
    wendy, john, michael, parents, janeEra, nights, kennel, moveKennel,
    piano: instrument, bench, chair, washstand: wash,
  }
}
