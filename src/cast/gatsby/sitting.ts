import { portrait, type Portrait, type PortraitFit, type Study } from '../portrait'
import type { tailor } from '../fitting/wardrobe'

type Jacket = Parameters<typeof tailor>[1]
type Trousers = Parameters<typeof tailor>[2]
export type Build = {
  frame: Jacket['frame']
  arm: Jacket['arm']
  leg: Trousers['width']
}
export type Outfit = (fit: PortraitFit, build: Build) => void
export type Features = (fit: PortraitFit) => void
export type Appearance = ReturnType<typeof portrait>
type Sitting = Omit<Portrait, 'name' | 'wardrobe'> & { build: Build }
type Change = Partial<Omit<Sitting, 'donor'>>

/** Each row measures the hip, waist, chest and shoulder: half-width and
 * the distance to the front and back in millimetres, NOT a root scale. */
export function build(frame: Build['frame'], arm: Build['arm'], leg: Build['leg']): Build {
  return { frame, arm, leg }
}

export function study(skull: Study['skull'], planes: Study['planes'], orbit: Study['orbit'],
  nose: Study['nose'], mouth: Study['mouth'], pigment: Study['pigment']): Study {
  return { skull, planes, orbit, nose, mouth, pigment }
}

// The book keeps the casting list, the shared registry keeps the templates.
// An entry is a *costume*, not a visit; the same keys work in reverse.
export const book: { id: string; look: string; role: Appearance; name: string }[] = []

export function sit(id: string, name: string, person: Sitting) {
  return (look: string, make: Outfit, change?: Change): Appearance => {
    const { build, ...sitting } = { ...person, ...change }
    const role = portrait(`gatsby:${id}:${look}`, {
      name, ...sitting, wardrobe: f => make(f, build),
    })
    book.push({ id, name, look, role })
    return role
  }
}

// A programme name can cover several separate roles (the Mumbles), and
// the same role can have different programme names in different scenes.
export const names = new Map<string, Appearance[]>()

export function walk(id: string, label: string | string[], donor: Portrait['donor'], study: Study,
  motion: Portrait['motion'], hair: Portrait['hair'], build: Build, costume: Outfit,
  finish?: Features, stubble = 0, young = false) {
  const aliases = typeof label === 'string' ? [label] : label
  const role = sit(id, aliases[0], { donor, study, motion, hair, build, finish, stubble, young })('ordinary', costume)
  for (const name of aliases) {
    const list = names.get(name) ?? []
    list.push(role)
    names.set(name, list)
  }
  return role
}

// A slight age change should leave the shape of the eyes and the line
// of the mouth alone. Before the war the cheeks were still a little full.
export function before(s: Study, age: number, tone = s.pigment[0]): Study {
  const [temple, crown, occiput, forehead, ear] = s.skull
  const [cheek, prominence, hollow, jaw, chin, length] = s.planes
  return {
    ...s, pigment: [tone, s.pigment[1], age],
    skull: [temple, crown + 2, occiput, forehead + 1, ear],
    planes: [cheek + 1, prominence, hollow - 2, jaw - 1, chin - 1, length - 2],
  }
}
