import type { Stage } from '../../world/stage'
import { atmosphere } from './air'
import { carnival } from './carnival'
import { catacombs } from './catacombs'
import { crowd } from './crowd'
import { descent } from './descent'
import { Duet } from './direction'
import { fireGuard, torches } from './light'
import { meeting } from './meeting'
import { palazzo } from './palazzo'
import { trap } from './recess'
import type { Visit } from './story'
import { tasting } from './tasting'
import { midnight, wall } from './the-wall'
import { brotherhood, heraldry, nitre } from './vintages'

export { curio } from './curios'

export function build(s:Stage, v:Visit) {
  const scene = new Duet(s,v)
  switch (v.venue) {
    case 'salon': case 'palazzo': palazzo(s,v); break
    case 'campo': carnival(s,v); crowd(s,v); break
    case 'vaults': case 'crypt': catacombs(s,v); break
  }
  if (v.beat==='vow' || v.beat==='carnival') {
    if (v.beat==='vow') tasting(scene)
    else meeting(scene)
    scene.after(atmosphere(s,v,[]))
  } else {
    const pair = torches(scene)
    const direct = { descent, nitre, arms:heraldry, sign:brotherhood, trap, wall, midnight }
    direct[v.beat](scene,pair)
    fireGuard(scene,pair)
    scene.after(atmosphere(s,v,[pair.m.object.light,pair.f.object.light]))
  }
}
