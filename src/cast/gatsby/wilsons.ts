import { bell, blend, ease, fade, sides, type Print } from '../fitting/pattern'
import { band, button, cuffs, piping, pocket, welt } from '../fitting/seams'
import { bob, brilliantine, brushBack, tendril } from './barber'
import { dust, finishFace, jet, lather, pearl, pencilBrows, silver } from './details'
import { bracelets, frock, rosette, strand, tier } from './frocks'
import { build, sit, study } from './sitting'
import { chalk, jacket, linen, white } from './tailoring'

const { cos, sin } = Math

const wilson = study([-6, 11, 1, 1, 3], [-4, 2, 7, -7, -2, 4], [1, -4, -1.61, 1, 4, -1],
  [-11, 6, -3, 5, 1], [-7, -9, -1, -3, 0], [0xe2c0a4, 0x89b8d0, 37])
const fair: [number, number] = [0xaf8853, 0xe9d3a2]
const george = sit('george', 'George Wilson', {
  donor: 'george', study: wilson, motion: [.081, .807, .119, -.033, .679],
  hair: brilliantine(fair, [38, 47, 34, 93, 118], -10, 6, 1, 14, .127, 1.36),
  stubble: .276, finish: dust,
  build: build([[164, 129, 108], [145, 121, 103], [169, 142, 128], [183, 120, 115]],
    [72, 58, 53, 55, 41], [61, 62, 56, 76]),
})

// 873. White ash settles most thickly on the shoulder blades and shoe
// leather; darker greasy patches collect on the elbows and trouser knees.
export function flyAsh(ink: number, amount: number, face: 'top' | 'arm' | 'leg'): Print {
  return (a, h) => {
    const soot = .16 * sin(43 * a + 29 * h) + .13 * cos(73 * h + a * 17)
    const patch = face === 'leg' ? bell(h, .386, .061) * cos(a) ** 2 :
      face === 'arm' ? bell(h, .56, .094) * ease(.12, -1, cos(a)) : bell(h, .162, .091) * bell(a, .84, .41)
    const surface = face === 'leg' ? ease(.29, .024, h) : face === 'arm' ? .67 * sin(a) ** 2 : bell(h, .821, .091)
    return blend(fade(ink, 1 - .5 * patch), 0xc9c5b8, amount * (.21 + soot + .37 * surface) * (1 - patch))
  }
}

function ashen(sick: boolean) {
  const charcoal = 0x3c3b39
  return jacket('Ash heaps · dusty Sunday suit', 'sack', [charcoal, charcoal, 0xbfb3a4, 0x625249], {
    dye: flyAsh(charcoal, .69, 'top'), sleeve: flyAsh(charcoal, .81, 'arm'), leg: flyAsh(charcoal, .77, 'leg'),
    clasp: 0x3c3631, facing: 0x625e5b, lapel: .738, width: .109, length: 132, rumple: sick ? 1.617 : 1.14,
    shoe: { last: 'derby', upper: 0x493c2e, edge: 0x776958, mud: .88 },
  }, s => {
    pocket(s, -.894, .626, .427, .184, 0x5a5650, 0x51463c)
    for (let i = 0; i < 8; i++) {
      const h = .516 + .0098 * i
      welt(s.coat, s.arms[0].at, 0x897e6f, [[2.501, h], [2.762, h + .014]], 1.13, 2.21, 4)
    }
  })
}
export const W = {
  shop: george('garage', ashen(false)),
  sick: george('sick', ashen(true), {
    study: { ...wilson, pigment: [0xc6bd91, 0x97bec9, 42] }, stubble: .642,
    finish: f => { dust(f); finishFace(f, { eyes: .533 }) },
    motion: [.111, .743, .109, -.119, .699],
  }),
  night: george('vigil', ashen(true), {
    study: { ...wilson, pigment: [0xdec9b4, 0x9db8c3, 43] }, stubble: .775,
    hair: brushBack(fair, [38, 47, 34, 93, 118], 8, -23, 1.679, 6, .127),
    finish: f => { dust(f); finishFace(f, { eyes: .585 }) },
    motion: [.126, .704, .096, -.131, .688],
  }),
}

const myrtle = sit('myrtle', 'Myrtle Wilson', {
  donor: 'myrtle',
  study: study([5, -4, 5, 1, -2], [7, 6, -6, 8, 0, 4], [-1, 1, 1.43, 4, -1, 4],
    [18, 2, -1, -3, -2], [15, 18, 3, 1, 3], [0xd6936e, 0x593929, 35]),
  motion: [.014, 1.143, .098, .136, .696], hair: bob([0x391e1a, 0x7f4632], 4, 13, 109, 4, 6.29, 'roll'),
  build: build([[209, 166, 142], [172, 156, 117], [184, 185, 119], [188, 128, 105]],
    [72, 62, 55, 54, 42], [39, 54, 59, 79]),
  finish: f => finishFace(f, { lipstick: .654, rouge: .48 }),
})
const blue = 0x273c62
const spots: Print = (a, h) => {
  const u = sin(a * 9 + .78 * cos(18 * h)), y = sin(18 * h)
  return blend(blue, 0xd5c9a9, ease(.246, .068, u * u + y * y))
}
const figures: Print = (a, h) => {
  const x = cos(11 * a + .537 * sin(21 * h)), y = cos(17 * h)
  return blend(0x845337, 0xe1b180, .68 * (x * y) ** 4)
}

export const M = {
  garage: myrtle('crepe', frock('Garage · spotted midnight crepe de chine', 'house', [blue, 0x364764, 0xe3d5b7],
    [316, 246, 179, 13, 6], {
      dye: spots, waist: .226, shine: .381, detail: s => rosette(s, .513, .769, 0x8f3131, linen, .187),
    })),
  muslin: myrtle('taxi', frock('Fifth Avenue · close brown figured muslin', 'walking',
    [0x845337, 0xdda77a, 0x694134], [313, 229, 173, 11, 5],
    { dye: figures, sleeve: figures, waist: .133, detail: s => {
      tier(s, s.hem + .114, .213, 0x98633e, 0xc89a68, 16)
      bracelets(s, [0xb97d46], 1, -1)
    } })),
  chiffon: myrtle('flat', frock('158th Street · rustling cream chiffon', 'tiered', [0xffedcc, 0xd2a373, 0xf0d5b0],
    [296, 296, 209, 16, 14], { waist: .174, shine: .631, fold: 1.183, hem: a => 19 * cos(6 * a + .18),
      detail: s => {
        tier(s, -.41, .31, 0xffeccb, 0xe8bc8a, 12, .117)
        rosette(s, -.832, .205, 0xfce8ce, 0xb58565, .393)
        strand(s, .285, 0xe4be88, 4.5)
      } }), {
    hair: tendril(bob([0x391e1a, 0x7f4632], 4, 15, 114, 4, 8.36, 'roll'), -1, false),
    motion: [-.036, 1.259, .107, .198, .715],
  }),
  waist: myrtle('shirtwaist', frock('Above the garage · rumpled shirtwaist', 'blouse',
    [0x70281f, 0xa8784d, 0x53302a], [293, 249, 181, 11, 8], {
      blouse: 0xead1af, waist: .268, fold: 1.397, dye: (a, h) => h < .263 ? 0x70281f :
        blend(0xead1af, 0xae8367, bell(h, .674, .213) * (.24 + .39 * sin(a) ** 6)),
      detail: s => {
        for (const k of sides) for (let j = 0; j < 3; j++) {
          const a = (.274 + j * .074) * k
          welt(s.coat, s.body, 0xd4b493, [[a, .36], [a + k * .11, .797]], 1.74)
        }
      },
    }), { motion: [.042, 1.28, .119, -.093, .694], finish: f => finishFace(f, { eyes: .259, rouge: .65 }) }),
}

// Catherine's corrected brows and red shell of hair return at the inquest.
const catherine = sit('catherine', 'Catherine', {
  donor: 'jordan',
  study: study([-5, -2, 1, 2, -1], [2, 7, 5, 3, -5, 3], [1, 1, 2.23, 3, -4, 5],
    [-7, 2, 3, -3, 1], [17, 4, 3, 1, -2], [0xf9dace, 0x746947, 30]),
  motion: [-.011, 1.257, .081, .214, .681],
  hair: bob([0x732811, 0xf16424], 8, 7, 84, -1, .89, 'blunt'),
  build: build([[153, 121, 107], [128, 121, 89], [157, 147, 98], [171, 99, 90]],
    [58, 50, 43, 45, 32], [36, 46, 51, 72]),
  finish: f => { pencilBrows(f); finishFace(f, { lipstick: .91 }) },
})
const pottery = [0x8a391d, 0x2c7568, 0xeee0c1, 0x4452a1]
export const C = {
  party: catherine('pottery', frock('Monte Carlo · apricot satin and pottery', 'tunic',
    [0xce8c57, 0x925134, 0xad5c44], [407, 216, 143, 13, 8],
    { waist: .061, skin: 0xe9bfab, shine: .49, detail: s => {
      bracelets(s, pottery, 7)
      piping(s, 0x74341e, s.hem + .106, 5)
    } })),
  night: catherine('flushing', frock('Called to the garage · rumpled blue satin', 'tea',
    [0x39415e, 0xb8997a, 0x322e41], [359, 231, 153, 14, 9],
    { waist: .092, fold: 1.37, detail: s => bracelets(s, pottery, 4, 1) }), {
    motion: [.073, .754, .111, -.092, .693],
    finish: f => { pencilBrows(f); finishFace(f, { rouge: .411, eyes: .438, lipstick: .58 }) },
  }),
  mourning: catherine('inquest', frock('Inquest · sombre black twill', 'church',
    [0x372d37, 0x625360, jet], [312, 227, 159, 13, 6], { detail: s => bracelets(s, [jet, 0x614638], 3, -1) }),
  { motion: [.035, .917, .088, -.093, .68] }),
}

const chester = sit('chester', 'Mr. McKee', {
  donor: 'nick',
  study: study([-2, -4, 6, 3, -3], [3, 5, -2, -7, -4, -3], [3, 1, -.82, 4, 2, 3],
    [-12, -4, 4, -2, -1], [5, 14, 2, 1, -1], [0xf3cfbc, 0x6b7a72, 31]),
  hair: brilliantine([0x463533, 0x936446], [47, 52, 46, 96, 116], 3, 11, 16, 11, .03, 1.81),
  motion: [.015, 1.049, .091, .067, .666],
  build: build([[167, 138, 103], [143, 135, 104], [174, 153, 112], [191, 132, 103]],
    [69, 61, 52, 55, 41], [73, 68, 61, 85]),
})
const photographer = jacket('The photographic game · dove silk and a bow', 'vest', [0x756776, 0x463c3a, white, 0x523842],
  { dye: chalk(0x766a70, 0xa59589, 12, .383), bow: true, clasp: pearl }, s => {
    for (const { at } of s.arms) band(s.coat, at, .3, .357, 0x644339, 4, 32)
  })
export const McKee = {
  soap: chester('lather', photographer, { finish: lather }),
  lift: chester('lift', photographer),
  portfolio: chester('portfolio', jacket('Photographer’s night clothes · cotton union suit', 'shirt',
    [0xe5d6bf, 0xe2cfb4, linen, 0xfff4d6], { length: 9, rumple: 1.22, shoe: { last: 'carpet', upper: 0x795c4e } },
    s => { cuffs(s, 0xdbc2a1); piping(s, 0xd4b998, .03) })),
  wife: sit('lucille-mckee', 'Mrs. McKee', {
    donor: 'daisy',
    study: study([4, -2, -3, 4, 1], [-1, -2, 3, 7, 6, 4], [-2, -2, 1.57, 5, -1, 4],
      [6, 6, -2, 5, 1], [-7, 4, 1, 3, -2], [0xe5a787, 0x675336, 32]),
    motion: [-.042, 1.31, .102, .207, .701], hair: bob([0x311c17, 0xab764c], -6, 14, 98, -8, 7),
    build: build([[186, 152, 116], [153, 131, 108], [176, 171, 113], [184, 109, 89]],
      [67, 54, 48, 52, 37], [36, 51, 54, 74]),
  })('portrait', frock('127 portraits · violet silk', 'tea', [0x594c88, 0xd29f6c, 0x443362],
    [321, 256, 183, 13, 7], { waist: .206, detail: s => {
      rosette(s, .546, .765, 0x8c6c9c, pearl)
      button(s.metal, s.body, -.382, .681, silver, 7)
    } })),
}
