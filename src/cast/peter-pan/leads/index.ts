import { portrait, type PortraitRole } from '../../portrait'
import { grow, trimSkin } from './anatomy'
import { cloak } from './cloak'
import { expression } from './expression'
import { family } from './family'
import { footwear } from './footwear'
import { assemble, cut } from './garments'
import { groom, style } from './groom'
import { iron } from './iron'
import { leaves } from './leaves'
import { light } from './light'
import { articulate } from './motion'
import { notions } from './notions'
import { needlework } from './sewing'
import { cast, child, scale, studies, type Look, type Sitting } from './studies'
import { coats } from './tailcoats'

export { animateLead } from './motion'
export type { LeadState } from './studies'

function register(key: Look) {
  const s: Sitting = studies[cast[key]]
  const role = portrait(`peter-pan:${s.person}:${key}`, {
    name: s.name, donor: s.donor, study: s.study, young: child(s),
    motion: s.motion, hair: style(s, key), stubble: s.stubble,
    wardrobe(f) {
      grow(f, s)
      const outfit = cut(f, s, key)
      footwear(outfit)
      needlework(outfit)
      family(outfit)
      coats(outfit)
      if (outfit.forest) leaves(outfit)
      if (key === 'hook' || key === 'peterCloak' || key === 'wendyCloak') cloak(outfit)
      assemble(outfit)
      trimSkin(f, s)
      articulate(f)
    },
    finish(f) {
      const hair = groom(f, s, key)
      expression(f, s, hair)
      if (s.person === 'hook') iron(f)
      notions(f, s.person, key)
      light(f, s)
    },
  })
  return { role, scale: scale(s) }
}

export const leads = Object.fromEntries((Object.keys(cast) as Look[]).map(key => [key, register(key)])) as
  Record<Look, { role: PortraitRole; scale: number }>
