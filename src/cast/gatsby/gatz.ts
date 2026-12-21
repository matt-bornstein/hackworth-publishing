import { finish, tailor } from '../fitting/wardrobe'
import { bell, blend, ease, fade } from '../fitting/pattern'
import { band, button, buttons, cuffs, inset, piping, roll, welt } from '../fitting/seams'
import { brilliantine, pompadour } from './barber'
import { beard, brass, finishFace, jet, millinery, pearl, silver } from './details'
import { before, build, sit, study, type Outfit } from './sitting'
import { chalk, jacket, linen, navy, patent, ribbon, tan, watch, watchChain, white } from './tailoring'

const { cos, sin } = Math

// 1651, 1720, 2150. Youthful roughness under the exact hairline and
// ceremony: drawn cheeks, straight bridge, the wide, reassuring smile.
const jay = study(
  [-2, 7, 2, -3, -1], [6, 7, 6, 5, 7, 2], [2, -1, .82, 3, -1, 2],
  [8, 5, -2, 3, 1], [23, 11, 2, 2, -2], [0xcf915f, 0x507d76, 32],
)
const chestnut: [number, number] = [0x37231b, 0x9f6841]
const cropped = brilliantine(chestnut, [45, 54, 41, 93, 107], -17, 7, 12, 22)
const gatsby = sit('jay', 'Jay Gatsby', {
  donor: 'gatsby', study: jay, hair: cropped, motion: [-.024, .983, .117, .205, .712],
  build: build([[178, 146, 122], [154, 129, 109], [201, 172, 139], [215, 139, 117]],
    [81, 69, 57, 59, 46], [75, 71, 63, 91]),
})

const youth = {
  study: before(jay, 17, 0xc38252),
  build: build([[159, 129, 105], [139, 119, 97], [177, 148, 125], [193, 124, 107]],
    [71, 57, 53, 51, 41], [68, 68, 61, 78]),
}
const officer = {
  study: before(jay, 27), hair: brilliantine(chestnut, [46, 54, 47, 89, 106], -9, 6, 2, 12),
  build: build([[173, 141, 121], [148, 121, 106], [197, 165, 133], [204, 137, 114]],
    [79, 68, 54, 58, 44], [49, 59, 57, 87]),
}

// 3360, 3380. The tear starts in the ribbed welt of the sweater: the
// pulled edge and broken stitches show the canvas underneath.
const jersey: Outfit = (f, { frame, arm, leg }) => {
  const green = 0x496246, rib = 0x2f4936, cotton = 0xddcbac
  const s = tailor(f, {
    name: 'Little Girl Bay · torn green jersey', frame, arm,
    dye: (a, h) => fade(green, .851 + .12 * cos(35 * a + h) + .084 * sin(38 * h)),
    length: 43, crumple: 1.38, hemline: a => 9 * sin(a * 3) + 51 * bell(a, -.74, .19),
    relief: (a, h) => 2 * cos(32 * a) - 4 * bell(a, -.74, .27) * bell(h, .172, .111),
  }, {
    dye: (a, t) => blend(cotton, 0x776c4b, .49 * ease(.29, 0, t) + .231 * bell(t, .38, .096) * cos(a) ** 4),
    width: leg, ripple: 1.62, crease: .6,
  }, { last: 'deck', upper: 0x654730, sole: 0x31291c, edge: 0xbb916f, mud: .68 })
  roll(s, rib, 14, 9, 3)
  band(s.coat, s.body, s.hem + .01, s.hem + .08, rib)
  cuffs(s, rib, undefined, .114)
  inset(s.coat, s.body, 0x22302c, [[-.91, s.hem + .052], [-.782, .088], [-.71, .166]],
    [[-.605, s.hem + .055], [-.692, .082], [-.684, .16]], 5)
  for (let i = 0; i < 13; i++) {
    const h = s.hem + .05 + .013 * i, x = -.898 + .015 * i
    s.coat.cord(i % 3 ? 0x70805b : cotton, 1.52, t =>
      s.body(x + (.18 - .008 * i) * t, h - .018 * sin(3.1 * t) + .009 * cos(i + 6 * t), 11), 7, 4)
  }
  finish(s)
}

// A wool swimming costume of the early twenties, high neck, integral
// shorts, belted skirt, canvas bathing shoes. Both legs can bend freely.
const pool: Outfit = (f, { frame }) => {
  const ocean = 0x244f60, pipingInk = 0xe5d7b2, brown = 0xc68d61
  const s = tailor(f, {
    name: 'Marble pool · wool bathing suit', frame, arm: [69, 59, 43, 46, 32],
    neck: [74, 67, 3], length: 102, crumple: .26, finish: [.69, .16, .3],
    dye: (a, h) => fade(ocean, .92 + .137 * cos(32 * a + h)),
    sleeve: (_, t) => t > .323 ? brown : ocean,
  }, { dye: (_, t) => t > .552 ? ocean : brown, width: [33, 51, 56, 83], ripple: .15, crease: 0 },
  { last: 'deck', upper: 0x304b54, edge: 0xf8deb9, sole: 0x67513b })
  for (const h of [.81, .85, .964]) band(s.coat, s.body, h, h + .024, pipingInk, 1)
  band(s.coat, s.body, .146, .205, 0x33404b)
  button(s.coat, s.body, 0, .172, brass, 11.7, 7)
  for (const { at } of s.arms) band(s.coat, at, .287, .328, pipingInk, 2, 32)
  for (const { at } of s.legs) band(s.trousers, at, .538, .573, pipingInk, 2, 32)
  piping(s, pipingInk, s.hem + .018)
  finish(s)
}

const pink = 0xefad9d, gold = 0xe7b43b, caramel = 0xba7537
const teaSuit = jacket('Tea · white flannel, silver shirt and gold tie', 'lounge',
  [white, white, 0xbcc6cf, gold], { width: .168, split: .329, clasp: pearl, welt: 0xc9baa6, rumple: .481,
    shoe: { upper: 0xf0dfbd, edge: 0x864e31 } }, s => {
    watch(s, true, silver)
    button(s.metal, s.body, -.017, .716, pearl, 4.37, 21)
  })

function summer(after: boolean) {
  return jacket(after ? 'Vigil · crumpled rose linen' : 'Plaza · rose linen', 'reefer',
    [pink, pink, 0xfff9ea, 0x803448], {
      width: .113, lapel: 1.043, split: .374, clasp: pearl, welt: 0xbe7c6b, rumple: after ? 1.27 : .381,
      dye: (a, h) => fade(pink, 1 + .089 * cos(29 * a) - (after ? .219 * bell(h, .773, .13) * sin(a) ** 6 : 0)),
      shoe: { upper: 0xf1d7b6, edge: 0x9f6547, mud: after ? .24 : 0 },
    }, s => {
      watch(s)
      for (const { at, side } of s.arms) button(s.metal, at, -1.62 * side, .968, brass, 6.87, 9)
    })
}

export const G = {
  moon: gatsby('sound', jacket('Midnight blue · the light across the bay', 'reefer',
    [navy, 0x313950, linen, 0x4b6e6d], { rumple: .63, clasp: brass, lapel: 1.21 })),
  black: gatsby('host', jacket('Black barathea · ballroom', 'dinner', [0x23202a, 0x24212b, white, jet],
    { facing: 0x15151e, split: .279, clasp: pearl }, s => {
      watch(s)
      ribbon(s, .501, .752, 0xebe1cb, silver)
    }), { motion: [-.013, .914, .115, .24, .708] }),
  lawn: gatsby('sunday', jacket('Sunday lawn · oyster silk blazer', 'sport', [0xede2ca, white, 0xefd2a5, 0x375359],
    { welt: 0xd3ae68, clasp: brass, shoe: { last: 'deck', upper: tan, edge: white } }, s => watch(s))),
  caramel: gatsby('caramel', jacket('Queensboro · caramel worsted', 'sack',
    [caramel, caramel, linen, 0x405574], { dye: chalk(caramel, 0xd89b54, 17, .25),
      width: .164, length: 118, lapel: .972, clasp: 0x7c4b2f, shoe: { upper: 0x804e32 } },
    s => { watch(s); watchChain(s, brass) })),
  tea: gatsby('waiting', teaSuit, {
    study: { ...jay, pigment: [0xebbd98, 0x507d76, 34] },
    finish: f => finishFace(f, { eyes: .447 }), motion: [.038, 1.206, .103, -.117, .704],
  }),
  reunion: gatsby('reunion', teaSuit, {
    study: { ...jay, pigment: [0xe7af7a, 0x507d76, 32] }, motion: [-.035, 1.09, .114, .347, .71],
  }),
  boy: gatsby('gatz', jersey, { ...youth, hair: pompadour(chestnut, false), motion: [.032, 1.19, .11, .273, .666] }),
  yacht: gatsby('tuolomee', jacket('Tuolomee · yacht blue and white duck', 'navy',
    [0x254566, white, white, 0x365579], { facing: 0x213653, clasp: brass, shoe: { last: 'deck', upper: linen } }),
  { ...youth, hair: pompadour(chestnut, true), finish: f => millinery(f, 'yacht', white, navy) }),
  taylor: gatsby('lieutenant', jacket('Camp Taylor · lieutenant’s service coat', 'army',
    [0x726d43, 0x7f754a, 0x9f9460, tan], { boot: 0x67391e, clasp: brass, welt: 0x4b4b32 },
    s => {
      for (const k of [-1, 1]) welt(s.metal, s.body, silver,
        [[k * 1.357, .896], [k * 1.64, .86]], 3.8, 10, 5)
    }), { ...officer, motion: [-.033, .949, .136, .149, .685] }),
  major: gatsby('major', jacket('Last army pay · creased major’s uniform', 'army',
    [0x787054, 0x726848, linen, tan], { boot: 0x653628, rumple: 1.359, shoe: { mud: .611 } },
    s => {
      ribbon(s, .355, .719, 0x963028, brass)
      ribbon(s, .587, .725, 0x536d7d, silver)
      ribbon(s, .807, .731, 0x7e514e, brass)
    }), { ...officer, motion: [.065, .833, .104, -.13, .695], stubble: .61 }),
  plaza: gatsby('plaza', summer(false), { motion: [-.004, 1.082, .121, .081, .708] }),
  vigil: gatsby('vigil', summer(true), {
    hair: brilliantine(chestnut, [45, 54, 41, 93, 107], -17, 9, 11, 18, 0, 2.39),
    motion: [.046, .922, .114, -.068, .71], stubble: .33, finish: f => finishFace(f, { eyes: .354 }),
  }),
  pool: gatsby('pool', pool, {
    motion: [.02, .829, .112, -.022, .675], stubble: .492,
    build: build([[167, 136, 116], [143, 119, 102], [189, 158, 126], [199, 127, 110]],
      [69, 59, 43, 46, 32], [33, 51, 56, 83]),
  }),
}

// 5903, 5934. His son's mouth and light eyes, under hollow temples.
const henry = sit('henry', 'Henry Gatz', {
  donor: 'henry',
  study: study([-4, 11, 7, 3, 5], [2, 5, 7, -5, 3, 7], [2, -3, -.77, -2, 5, 2],
    [11, 6, -5, 4, 1], [14, -9, -2, 0, -2], [0xd29d78, 0x59847a, 72]),
  motion: [.107, .771, .109, -.036, .686],
  hair: brilliantine([0x70675b, 0xe0ded3], [22, 33, 25, 101, 119], 9, 3, 3, 8, .45, 1.9),
  build: build([[173, 143, 117], [176, 181, 127], [181, 164, 142], [178, 122, 133]],
    [74, 62, 56, 62, 46], [68, 65, 66, 83]),
  finish: f => { beard(f, 0x716961, 0xc5c1bb, 41); finishFace(f, { eyes: .223, rouge: .36 }) },
})
const ulster = jacket('Minnesota · cheap wool ulster', 'ulster', [0x62584b, 0x4f4942, 0xdbceb0, 0x4a3533],
  { lapel: 1.184, length: 311, dye: checkTwill, facing: 0x493f38, rumple: 1.5, shoe: { upper: 0x3a271e, mud: .5 } },
  s => {
    inset(s.coat, s.body, 0x53483b, [[1.618, .56], [1.231, .904]], [[4.665, .56], [5.042, .904]], 7, 32, 11)
    band(s.coat, s.body, .169, .259, 0x524437)
    buttons(s, -.294, .137, .354, 2, 0x332a24, 12)
  })
function checkTwill(a: number, h: number) {
  return fade(0x62584b, .9 + .139 * sin(34 * a - 32 * h) + .1 * sin(47 * h))
}
export const H = {
  ulster: henry('ulster', ulster),
  suit: henry('suit', jacket('Frayed Sunday suit', 'sack', [0x545049, 0x4f4942, 0xdbceb0, 0x4a3533],
    { rumple: 1.438, length: 132, lapel: .786, shoe: { upper: 0x3a271e } }, s => watchChain(s))),
  shirt: henry('bedroom', jacket('After the journey · unbuttoned collar', 'shirt',
    [0xdbceb0, 0x4f4942, 0xdbceb0, 0x4a3533], { rumple: 1.74, length: 39, shoe: { upper: 0x3a271e } },
    s => { cuffs(s, 0xb2a991, pearl, .106) })),
  mourning: henry('mourning', jacket('Rain on the dark topcoat', 'ulster', [0x33343e, 0x4f4942, 0xe7ded5, jet],
    { length: 354, wet: true, shoe: { upper: patent, mud: .38 } }),
  { finish: f => { beard(f, 0x716961, 0xc5c1bb, 41); millinery(f, 'felt', 0x473d3b, jet) } }),
}
