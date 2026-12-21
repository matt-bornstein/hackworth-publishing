import type { Group } from 'three'
import { colourStudy } from './fitting/colour'
import { fitTemplate, type Fitting } from './fitting/cut'
import { fitHair } from './fitting/hair'
import type { Comb, Pattern } from './fitting/scalp'
import { sculptStudy } from './fitting/sculpt'

export type { Comb }
export { parting, brush, whirl } from './fitting/hair'
export type PortraitFit = Fitting

// GLB calibration, not individual portraits. Sample the midtone on each
// atlas's cheek and centre low eyelid openings over the optical axis.
const donors = {
  nick: [0xd4a78b], guest: [0xc79979], gatsby: [0xdeb08d], jordan: [0xe6b291], henry: [0xdfa982, 3.2],
  wolfshiem: [0xca9771], daisy: [0xedc3ab], george: [0xce9d7b], lady: [0x774836], tom: [0xd69c76], myrtle: [0xe1ac8d],
} satisfies Record<string, [midtone: number, lidLiftMm?: number]>
export type Body = keyof typeof donors

// Offsets in millimetres in the donor's socket frame. Percentages are
// changes to the feature's own dimensions, not to the whole actor.
export type Study = {
  skull: [temple: number, crown: number, occiput: number, forehead: number, ear: number]
  planes: [cheek: number, prominence: number, hollow: number, jaw: number, chin: number, length: number]
  orbit: [spread: number, depth: number, slant: number, sizePct: number, innerBrow: number, arch: number]
  nose: [flarePct: number, projection: number, lift: number, bridge: number, crooked: number]
  mouth: [widthPct: number, heightPct: number, fullness: number, corner: number, bias: number]
  pigment: [skin: number, iris: number, apparentAge: number]
}

export type PortraitHair = Pattern & {
  sweep: number
  kink?: number
  silver?: number
  crown: (g: Comb) => void
}
export type Portrait = {
  name: string
  donor: Body
  study: Study
  motion: [pitch: number, tempo: number, stance: number, smile: number, lap: number]
  hair: PortraitHair | null
  wardrobe: (fit: PortraitFit) => void
  young?: boolean
  stubble?: number
  finish?: (fit: PortraitFit) => void
}

// Only portrait() can produce a registered key. The key (not the display
// name or donor) selects the template, motion and refinement buffers.
export type PortraitRole = `${string}:${string}` & { readonly portrait: unique symbol }
const registry = new Map<string, Portrait>()

/** Register once per book:person:look. No geometry or texture work here. */
export function portrait(key: string, spec: Portrait): PortraitRole {
  if (!/^[\w-]+:.+/.test(key)) throw new Error(`Expected a book-qualified portrait key: ${key}`)
  const existing = registry.get(key)
  if (existing && existing !== spec) throw new Error(`Duplicate portrait: ${key}`)
  registry.set(key, spec)
  return key as PortraitRole
}

export function isPortrait(key: string): key is PortraitRole {
  return registry.has(key)
}

export function portraitFor(key: PortraitRole): Portrait {
  return registry.get(key)!
}

/** Fit a registered appearance without changing the decoded donor. */
export function dress(body: Group, key: PortraitRole) {
  const spec = portraitFor(key)
  const [midtone, lidLift] = donors[spec.donor]
  const { root, fit } = fitTemplate(body, key)
  root.userData.appearance = key
  colourStudy(fit, spec, midtone)
  sculptStudy(fit, spec, lidLift)
  fitHair(fit, spec.hair)
  spec.wardrobe(fit)
  spec.finish?.(fit)
  return root
}
