import type { Actor } from '../../index'
import { portrait, type PortraitFit, type PortraitRole } from '../../portrait'
import { grow, trimSkin } from '../leads/anatomy'
import { light } from '../leads/light'
import { animateLead, articulate } from '../leads/motion'
import { child, scale, type LeadState } from '../leads/studies'
import { coats } from './coats'
import { frock } from './frocks'
import { coiffure, groom } from './groom'
import { hands } from './hands'
import { millinery } from './millinery'
import { studies, type Extra, type Sitter } from './studies'
import { deck, watch } from './watch'

function costume(f: PortraitFit, s: Sitter) {
  switch (s.person) {
    case 'sailor': case 'sailor2': return deck(f, s)
    case 'guard': case 'guard2': case 'guard3': case 'guard4': return watch(f, s)
    case 'hostess': case 'nurse': case 'maid': case 'lady': case 'pupil': case 'girl': return frock(f, s)
    default: return coats(f, s)
  }
}

// No mesh or texture is built on registration. Like the principals,
// every member of the ensemble gets an isolated 54-joint fitting and
// the same skin, eyelid and flexion solvers, with their own measurements.
function register(person: Extra) {
  const s: Sitter = { ...studies[person], person }
  const role = portrait(`peter-pan:ensemble:${person}`, {
    name: s.name, donor: s.donor, study: s.study, young: child(s),
    motion: s.motion, hair: coiffure(s), stubble: s.stubble,
    wardrobe(f) {
      grow(f, s)
      costume(f, s)
      trimSkin(f, s)
      articulate(f)
    },
    finish(f) {
      groom(f, s)
      millinery(f, s)
      hands(f, s)
      light(f, s)
    },
  })
  return { role, scale: scale(s) }
}

export const ensemble = Object.fromEntries((Object.keys(studies) as Extra[]).map(id => [id, register(id)])) as
  Record<Extra, { role: PortraitRole; scale: number }>

/** The three visitors leave their street hats off at the dinner table.
 * Work caps, including both seated drivers' hats, stay with the wearer. */
export function animateEnsemble(actor: Actor, state: LeadState) {
  animateLead(actor, state)
  const hat = actor.root.getObjectByName('Visiting hat')
  if (hat) {
    const coat = actor.root.getObjectByName('Fabric') as PortraitFit['fabric']
    hat.visible = coat.morphTargetInfluences![coat.morphTargetDictionary!.sit] < .5
  }
}
