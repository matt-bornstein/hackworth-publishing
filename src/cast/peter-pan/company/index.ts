import { portrait, type PortraitFit, type PortraitRole } from '../../portrait'
import { bearskin, night, sailor, school } from './boys'
import { crew } from './crew'
import { deck } from './deck'
import { fitBones } from './frame'
import { barber, cut } from './groom'
import { hands } from './hands'
import { island } from './island'
import { enamel } from './optics'
import { boys, grown, households, lost, type Boy, type Fitting, type Islander, type Look,
  type Person, type Pirate, type Sitter } from './studies'
import { liza, town } from './town'

export { animateCompany } from './motion'

type Costume = (f: PortraitFit, fitting: Fitting) => void
type Entry = { role: PortraitRole; scale: number }
export type CompanyRole = Person | `${Boy}${'Night' | 'Sailor' | 'School' | 'Grown'}` | 'lizaPudding' | 'starkeyBare'

function register(who: Person, look: Look, sitter: Sitter, costume: Costume): Entry {
  const fitting: Fitting = { who, look, sitter }
  const { name, donor, study, young, stubble, motion, frame } = sitter
  const role = portrait(`peter-pan:${who}:${look}`, {
    name, donor, study, young, stubble, motion, hair: cut(fitting),
    wardrobe(f) {
      fitBones(f, fitting)
      costume(f, fitting)
    },
    finish(f) {
      hands(f, fitting)
      barber(f, fitting)
      enamel(f, fitting)
    },
  })
  return { role, scale: frame[0] * 1000 / frame[1] }
}

// Lazy: only the score's requested looks are built. Never use the names
// of the coats or of the donors to resolve a speaking part.
function roster() {
  const cast = {} as Record<CompanyRole, Entry>
  for (const boy of boys) {
    cast[boy] = register(boy, 'bear', lost[boy], (f, fit) => bearskin(f, fit, boy))
    cast[`${boy}Night`] = register(boy, 'night', lost[boy], (f, fit) => night(f, fit, boy))
    cast[`${boy}Sailor`] = register(boy, 'sailor', lost[boy], (f, fit) => sailor(f, fit, boy))
    cast[`${boy}School`] = register(boy, 'school', lost[boy], (f, fit) => school(f, fit, boy))
    cast[`${boy}Grown`] = register(boy, 'grown', grown[boy], (f, fit) => town(f, fit, boy))
  }
  for (const id of ['lily', 'panther', 'leanWolf', 'scout', 'sentinel'] satisfies Islander[]) {
    cast[id] = register(id, 'watch', households[id], (f, fit) => island(f, fit, id))
  }
  for (const id of Object.keys(crew) as Pirate[]) {
    cast[id] = register(id, 'deck', crew[id], (f, fit) => deck(f, fit, id))
  }
  cast.starkeyBare = register('starkey', 'bare', crew.starkey, (f, fit) => deck(f, fit, 'starkey'))
  cast.liza = register('liza', 'house', households.liza, liza)
  cast.lizaPudding = register('liza', 'pudding', households.liza, liza)
  return cast
}

export const company = roster()
