import { finish } from '../../amontillado/loom'
import { bell, blend, ease, fade } from '../../fitting/pattern'
import { tailor, finish as join, type Top } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { child, type Look, type Sitting } from './studies'

const { sin, cos, abs, max } = Math
export type Last = 'felt' | 'lace' | 'court' | 'buckle' | 'bark' | 'button' | 'deck'
type Palette = [
  cloth: string, face: number, border: number, braid: number,
  leg: number, stocking: number, last: Last,
  skirt?: [floor: number, width: number, depth: number, pleats: number, flute: number],
]

// The nursery, the household at work and the piratical dressing-up box
// have separate colour scores. Keep white distinct in firelight: flax,
// pearl, snowy lawn, creamy knit and the colder blue of starched cotton.
const leaves: Palette = ['Alder bast and amber', 0x626f3c, 0x435431, 0xcf9b49, 0x42553b, 0x68573c, 'bark']
const berries: Palette = ['Myrtle and blackberries', 0x496956, 0x263f37, 0xae5547, 0x364838, 0x928766, 'button', [337, 241, 184, 16, 8.4]]
const doublet: Palette = ['Inky damask', 0x292536, 0x522d42, 0xc89756, 0x312735, 0x494152, 'buckle']
const patterns: Record<Look, Palette> = {
  peter: leaves, peterCloak: leaves,
  peterCaptain: ['Cut-down damask', 0x332a40, 0x643348, 0xd2a562, 0x423344, 0x696249, 'buckle'],
  wendy: ['Snowdrop lawn', 0xfff6df, 0xe8dabe, 0xab7350, 0xede5d2, 0xe3d7b9, 'felt', [197, 234, 187, 17, 9.7]],
  wendyIsland: berries, wendyCloak: berries,
  wendySchool: ['Madder wool', 0x92463b, 0x593234, 0xcda679, 0x423339, 0x3a3540, 'button', [324, 251, 197, 12, 9]],
  toddler: ['Jonquil smocking', 0xeeb968, 0xf9edcf, 0x994834, 0xeae1c5, 0xf0dabc, 'button', [390, 256, 214, 15, 8.1]],
  wendySpring: ['Last year’s myrtle', 0x617359, 0x344938, 0xab514a, 0x404e44, 0xa48f68, 'button', [411, 232, 177, 16, 7.8]],
  wendyLater: ['Apricot dimity', 0xe0ab7b, 0xffe6bd, 0x8e4733, 0xf2e6c4, 0xffedce, 'button', [283, 243, 196, 18, 8.5]],
  wendyBride: ['Wedding faille', 0xfff7eb, 0xf6ecd1, 0xe092a0, 0xf7e5d1, 0xf6ede1, 'court', [135, 287, 219, 16, 11.2]],
  wendyGrown: ['White China silk', 0xfcf0dd, 0xe8d5b9, 0x9d7053, 0xf1dfc4, 0xddc5a4, 'court', [186, 243, 201, 14, 8.1]],
  wendyOld: ['Wisteria grey', 0x8f8390, 0x504653, 0xc9b89d, 0x5a505a, 0x54484a, 'felt', [214, 254, 189, 11, 8.4]],
  john: ['Hairline ticking', 0xd8e2e1, 0x688190, 0x435064, 0x9eaeb3, 0xacbbb9, 'felt', [367, 184, 137, 11, 4.2]],
  johnSchool: ['Football jersey', 0x254356, 0x142638, 0xc08d43, 0x403733, 0x4d4744, 'lace'],
  johnIsland: ['Fawn drill', 0x9c7047, 0x5a3e32, 0xcaab74, 0x615644, 0x917d55, 'lace'],
  johnSailor: ['Cut-off nankeen', 0x31445b, 0xe8d2a7, 0xb67a4a, 0x574035, 0x8e7a64, 'deck'],
  johnGrown: ['Bottle-green serge', 0x2e4342, 0x202727, 0x917554, 0x454541, 0x35343a, 'lace'],
  michael: ['Toasted oat flannel', 0xf2d7ae, 0xd59061, 0x84452b, 0xecd1ab, 0xead8bd, 'felt'],
  michaelSchool: ['Blue-braided pinafore', 0xede7d7, 0x2f5a80, 0x487e99, 0x506271, 0x334856, 'button', [441, 220, 171, 11, 6.7]],
  michaelIsland: ['Rust homespun', 0xb36338, 0x664032, 0xe0b976, 0x576552, 0x73714f, 'deck'],
  michaelSailor: ['Salvaged canvas', 0xcbbb99, 0x933e31, 0x334657, 0x744533, 0x495155, 'deck'],
  michaelGrown: ['Oil blue dungaree', 0x364856, 0x212f39, 0xa88359, 0x324450, 0x292b2f, 'lace'],
  mary: ['Mulberry silk', 0x754350, 0x4b2837, 0xcd9e66, 0x5c3b32, 0x594344, 'court', [139, 267, 215, 13, 11.5]],
  maryEvening: ['Ivory peau de soie', 0xfff3de, 0xdccfb9, 0xe4bb7d, 0xfde4be, 0xf2e7d8, 'court', [123, 286, 241, 17, 13.2]],
  maryWaiting: ['Dove worsted', 0x667077, 0x39404a, 0x9f9692, 0x3c4142, 0x464444, 'court', [159, 261, 195, 12, 8.7]],
  george: ['City worsted', 0x48434a, 0x2c2a32, 0xb8905b, 0x4c464a, 0x30313d, 'lace'],
  georgeEvening: ['First evening suit', 0x232435, 0x171824, 0x6e6262, 0x262535, 0x181929, 'lace'],
  georgeWaiting: ['Worn Cheviot', 0x675549, 0x433736, 0x96734b, 0x4d4743, 0x333437, 'lace'],
  jane: ['Sea-glass batiste', 0xe1e7d2, 0x8aa9a5, 0x487976, 0xede3cf, 0xe8dac3, 'felt', [226, 225, 176, 15, 8.2]],
  janeGrown: ['Malachite crêpe', 0x36605d, 0x214140, 0xc2a785, 0x3c4e4a, 0x494e4a, 'court', [271, 218, 165, 11, 6.4]],
  margaret: ['Dog-rose seersucker', 0xf2ccb3, 0xac6462, 0x814541, 0xf0dfcd, 0xf8e6d9, 'felt', [261, 246, 193, 19, 9.1]],
  hook: doublet, hookBare: doublet,
  smee: ['Gorse and weathered sailcloth', 0x85683e, 0x4d3427, 0xb2935b, 0x4f5350, 0x6b5342, 'deck'],
}

export function cut(f: PortraitFit, s: Sitting, key: Look) {
  const [name, face, border, braid, leg, stocking, last, skirt] = patterns[key]
  const captain = s.person === 'hook' || key === 'peterCaptain'
  const sail = key.endsWith('Sailor'), city = s.person === 'george' || key === 'johnGrown'
  const boy = s.person === 'michael' || s.person === 'john'
  const frill = !!skirt && !boy
  const evening = key === 'maryEvening' || key === 'wendyBride'
  const forest = key === 'peter' || key === 'peterCloak' || key === 'wendyIsland' ||
    key === 'wendyCloak' || key === 'wendySpring'
  const flannel = last === 'felt'
  const pirate = captain || sail || s.person === 'smee'
  const childLeg = child(s) && !skirt && key !== 'michael'
  const [seat, waist, chest, front, back, calf] = s.frame
  const full = evening ? 21 : frill ? 16 : flannel ? 11 : sail ? 10 : 0
  const pad = city ? 9 : pirate ? 6 : key.endsWith('School') ? 5 : 0
  const arm = (child(s) ? 6 : 1) + calf
  const body: Top = {
    name: `${s.name} · ${name}`,
    frame: [
      [seat + pad + full, .88 * front + full + pad, back + 2 * pad + full],
      [waist + pad + .44 * full, front + pad, back - 6 + pad],
      [chest + pad + full * .39, (frill && !child(s) ? 1.124 : 1.02) * front + pad, back + pad],
      [s.body[1] + pad + 6, .78 * front + pad, .87 * back + pad],
    ],
    arm: [arm + 15 + full, arm + 6 + full * .66 + pad, arm - 5 + full * .44,
      arm + .5 * full + pad * .38, captain ? 49 : flannel ? 44 : child(s) ? 39 : 38],
    neck: [child(s) ? 79 : 74, child(s) ? 74 : 70, captain ? 16 : 11],
    fall: skirt, length: captain ? 71 : city ? 81 : forest ? 103 : sail ? 16 : 48,
    hemline(a) {
      if (skirt) return (evening ? 8 : 4) * cos(5 * a + .3) + (frill ? 3 : 1) * sin(13 * a)
      if (forest) return 21 * cos(12 * a) - 16 * sin(3 * a)
      return city ? 32 * bell(a, 0, .21) - 9 * cos(3 * a) : 6 * cos(5 * a + .45)
    },
    crumple: flannel ? 1.25 : evening ? .67 : pirate ? 1.1 : .84,
    relief(a, t) {
      const dart = sin(a * 11 + 9 * t) * bell(t, .682, .117)
      const pintuck = cos(137 * t + 11 * sin(2 * a)) * bell(t, .255, .15)
      const shoulder = bell(t, .77, .14) * bell(abs(a), 1.5, .47)
      const pleat = (frill ? 4.7 : 2.89) * sin(15 * a + .64 * sin(11 * t)) * bell(t, .5, .34)
      return pleat + 1.84 * dart + (sail ? 5.2 : 1.84) * pintuck - 5.8 * shoulder
    },
    armRelief(a, t, side) {
      const shoulder = (frill ? 5.36 : 2.03) * cos(12 * a + sin(6 * t)) * bell(t, .245, .13)
      const cuff = sin(13 * a - 2 * t) * bell(t, .863, .071)
      return shoulder + cuff * (sail ? 4.5 : 2.7) + 3.63 * bell(t, .57, .089) * sin(t * 93 + 3 * sin(a * 3 + side))
    },
    dye(a, t) {
      const edge = t > .976 ? (forest ? border : 0xede0c3) : face
      const light = .93 + .059 * cos(5 * a + 24 * t) + .052 * sin(13 * a + 6 * t)
      if (key === 'john') return blend(fade(edge, light), border, .16 * max(0, cos(36 * a)) ** 8)
      if (key === 'michaelGrown' || s.person === 'smee') {
        const spot = sin(17 * a + 5 * t) * cos(t * 27 - 4 * a)
        return blend(fade(edge, light), 0x31291e, .29 * max(0, spot) ** 3)
      }
      return fade(edge, light)
    },
    sleeve(a, t) {
      const base = s.person === 'smee' || key === 'michaelSchool' ? 0xdfcfaf : face
      const stripe = sail && abs(t - .39) < .12 ? .64 * ease(.06, .01, abs(t - .39)) : 0
      return blend(fade(base, .93 + .046 * sin(a * 7 + 2 * t)), border, stripe)
    },
  }
  const breeches = captain || childLeg || s.person === 'smee'
  const width = skirt ? calf * .96 : breeches ? calf : calf * 1.16
  const suit = tailor(f, body, {
    width: [skirt || breeches ? 36 : 56, width, calf + (breeches ? 1 : 6), calf + (breeches ? 24 : 21)],
    crease: city ? 3.14 : .21, ripple: skirt ? .5 : .93,
    relief(a, t) {
      const gathering = breeches ? (8.34 + 3.47 * sin(12 * a)) * bell(t, .496, .071) : 0
      return gathering + 2.41 * sin(t * 139 + cos(a * 3) * 3) * bell(t, .44, .078)
    },
    dye(a, t) {
      const ink = skirt ? stocking : breeches ? blend(stocking, leg, ease(.396, .411, t)) : leg
      return fade(ink, .914 + .076 * sin(13 * a - t) + .042 * cos(44 * t + 3 * a))
    },
  }, { last: flannel ? 'carpet' : 'deck', upper: border, sole: 0x352927, edge: braid })
  return {
    ...suit, sitter: s, key, face, border, braid, leg, stocking, shoeStyle: last,
    captain, sail, city, forest, evening, frill, breeches,
  }
}

export type Outfit = ReturnType<typeof cut>

export function assemble(outfit: Outfit) {
  const { f, captain, evening, shoeStyle, forest } = outfit
  join(outfit)
  const cloth = evening || captain ? 'damask' : forest ? 'satin' : 'cloth'
  f.fabric.material.setValues(finish(f, cloth, forest ? .33 : .67))
  f.trim.material.setValues(finish(f, 'cloth', .72))
  f.jewels.material.setValues(finish(f, shoeStyle === 'felt' ? 'cloth' : 'calf', .71))
}
