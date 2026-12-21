import { tailor, type Suit } from '../fitting/wardrobe'
import { bell, blend, ease, fade, Piece, sides } from '../fitting/pattern'
import { band, button, buttons, cuffs, pocket, revers, welt } from '../fitting/seams'
import type { PortraitFit } from '../portrait'
import { bow, braid, chain, collars, fronts, gold, ivory, linenCuffs, onyx, tails } from './dress'
import { bindings, foot } from './lasts'

const { sin, cos } = Math
export type Trip = 'host' | 'laboratory' | 'rain' | 'garden' | 'brambles' | 'sleeves' | 'loose' |
  'stockings' | 'smoke' | 'bound' | 'home' | 'tale' | 'camera'

function residue(s: Suit, soot: boolean) {
  const bark = new Piece()
  for (const { at, side } of s.arms) {
    for (let j = 0; j < 24; j++) {
      const a = side * (1.46 + .949 * sin(j * 2.6))
      const h = .684 + .217 * cos(j * 11.41)
      bark.patch(4, 6, (u, t) => {
        const r = sin(t * 3.14) * sin(u * 3.14)
        return [at(a + .237 * u + .182 * t, h - .054 * t - .008 * u, 1.8 + 2.3 * r),
          fade(j % 3 ? 0x64733d : soot ? 0x453d2a : 0x838059, .78 + .366 * r)]
      })
    }
  }
  s.f.stitch('Thickets on the sleeve', bark, { normalMap: s.f.fabric.material.normalMap, roughness: .84 })
}

// Deep side openings: the pink hands can add flowers without displacing
// the pair of small levers in the opposite pocket (5:2, 10:5, 13:9).
function pockets(s: Suit, dye: number) {
  for (const k of sides) {
    pocket(s, k * .948, .323, .705, .242, dye, fade(dye, .81), 0xa58b60, k * .023)
    welt(s.coat, s.body, fade(dye, 1.573), [[k * .606, .324], [k * 1.318, .364]], 1.9, 15)
  }
}

function indoor(f: PortraitFit, trip: 'host' | 'tale' | 'camera') {
  const dressing = trip === 'host', departure = trip === 'camera'
  const navy = 0x2c3440
  const s = tailor(f, {
    name: dressing ? 'Smoking jacket and carpet slippers' : departure ? 'Second expedition · whipcord' : 'Fresh evening dress',
    frame: dressing ? [[186, 141, 113], [157, 139, 106], [185, 162, 123], [202, 137, 106]]
      : [[178, 135, 114], [151, 127, 104], [187, 157, 121], [204, 132, 107]],
    arm: dressing ? [76, 68, 59, 61, 47] : [74, 63, 57, 56, 42],
    dye: (a, h) => fade(departure ? 0x54594e : navy, .978 + .091 * cos(32 * a + 11 * h)),
    neck: [78, 73, 16], length: dressing ? 134 : departure ? 218 : 24,
    crumple: dressing ? 1.07 : .52, finish: dressing ? [.774, .572, .569] : [.702, .281, .495],
  }, { dye: 0x303645, width: dressing ? [74, 66, 64, 88] : [73, 69, 63, 85], crease: departure ? 2 : 4 },
  { last: dressing ? 'carpet' : departure ? 'chelsea' : 'oxford', size: dressing ? 1.04 : departure ? 1 : .987,
    upper: dressing ? 0x673741 : 0x37271d, sole: onyx, edge: dressing ? 0xb48a5a : 0x5b3d2c })
  if (dressing || departure) {
    revers(s, ivory, dressing ? 0x172437 : 0x383930, .431, 1.129, dressing ? gold : onyx)
    collars(s, 0x733746, departure ? 'scarf' : 'bow', .417, .024)
    buttons(s, -.14, .194, .416, 3, gold, 8.3)
    cuffs(s, dressing ? 0x1c2936 : 0x373b33, dressing ? gold : ivory, .124)
    pockets(s, dressing ? navy : 0x55564a)
    if (departure) for (const { at } of s.legs) band(s.trousers, at, .063, .233, 0x5f4e37)
  } else {
    fronts(s, 0x192337, 0xada383, ivory, .446, .94)
    bow(s, 0x733746, .378, .039, .016)
    linenCuffs(s, ivory, gold)
    tails(s, navy, .674, 1.104)
    braid(s, 0x191c27)
  }
  button(s.metal, s.body, 0, .819, 0x7ab2b2, 6.1, 17)
  chain(s, -.953, .093, .377, .117)
  return s
}

/** One old tail-coat in progressively worse condition (3:7, 5:8,
 * 11:10, 12:5–16). The sleeves, knees and tails take different wear. */
export function traveller(f: PortraitFit, trip: Trip) {
  if (trip === 'host' || trip === 'tale' || trip === 'camera') return indoor(f, trip)
  const shirt = trip === 'sleeves'
  const ash = trip === 'smoke' || trip === 'bound' || trip === 'home'
  const socks = trip === 'stockings' || ash
  const wet = trip === 'rain'
  const leaves = trip === 'brambles' || trip === 'loose' || socks
  const cloth = ash ? 0x5c5a50 : 0x424849
  const exposure = (a: number, t: number) => .152 * sin(17 * a - 27 * t) + .103 * cos(51 * t + 6 * a)
  const pants = (a: number, t: number, k: number) => {
    const mud = .746 * ease(.33, .013, t) + .48 * bell(t, .42 + .023 * k, .056) + exposure(a, t)
    return blend(0x42403e, ash ? 0x766749 : 0x695337, (leaves ? .92 : .41) * mud)
  }
  const s = tailor(f, {
    name: shirt ? 'Unbuttoned linen sleeves' : `Old tail-coat · ${trip}`,
    frame: shirt ? [[163, 128, 108], [142, 122, 101], [174, 149, 115], [184, 117, 103]]
      : [[184, 138, 119], [156, 135, 111], [193, 157, 127], [205, 142, 112]],
    arm: shirt ? [68, 55, 48, 51, 36] : [76, 67, 63, 61, 43], length: shirt ? 11 : 36,
    dye: (a, h) => {
      const dirt = exposure(a, h) + .429 * bell(h, .079, .193) + .524 * ease(0, -.96, cos(a))
      if (shirt) return fade(0x5e5044, .928 + .06 * cos(22 * a))
      if (wet) return fade(cloth, .54 + .26 * sin(13 * a + h * 27) ** 2)
      return blend(cloth, ash ? 0x8c7c5f : 0x6d7253, dirt * (ash ? .86 : leaves ? .56 : .219))
    },
    sleeve: (a, t, k) => shirt ? fade(0xdad1b9, .97 + .081 * sin(17 * a - 6 * t))
      : blend(wet ? 0x2c3539 : cloth, 0x708049, leaves ? .819 * bell(t, .68, .215) *
        (.72 + .51 * sin(4 * a + k) + exposure(a, t)) : 0),
    crumple: ash ? 1.58 : leaves ? 1.218 : .816,
    hemline: a => 13 * cos(a * 3) + (leaves ? 22 * sin(2 * a - .735) : 0),
    armRelief: (a, t) => (shirt ? 4 : 2) * cos(39 * t - 3 * a) * bell(t, .557, .217),
    finish: wet ? [.367, .179, .455] : [.83, .212, .593],
  }, {
    width: [socks ? 62 : 71, 69, 68, 91], crease: ash ? .38 : 1.93, ripple: leaves ? 1.42 : .71,
    relief: (a, t) => (leaves ? 4 : 2) * sin(31 * t + 2 * cos(3 * a)) * bell(t, .43, .131),
    dye: pants,
  }, { last: socks ? 'carpet' : 'derby', size: .973, upper: 0x513724, edge: 0x815e39, sole: 0x37271e, mud: leaves ? .78 : .36 })
  // Keep the shoes and their eyelets together. In two visits he takes
  // off only his coat; later the shoes go, but not the coat hardware.
  if (!socks) {
    if (!shirt) f.stitch('Shoe eyelets', s.metal, { metalness: .68, roughness: .39 })
    s.metal = new Piece()
  }
  if (socks) s.shoes = foot(f, ash ? 'worn' : 'sock', 0x8c7e69, 193, 49)
  if (trip === 'bound') bindings(f)
  if (shirt) {
    revers(s, 0xdbd1bb, 0x59443b, .527, .791)
    for (const { at } of s.arms) band(s.coat, at, .316, .36, onyx, 3, 32)
    buttons(s, -.041, .148, .523, 5, gold, 5.4)
    cuffs(s, ivory, undefined, .101)
  } else {
    fronts(s, ash ? 0x424038 : 0x2f393c, 0x675342, wet ? 0xb5b9b0 : 0xd7d1b9, .546, .841)
    tails(s, cloth, .774, 1.026, leaves ? 14 : 0)
    linenCuffs(s, ash ? 0x999175 : 0xd5cfb9, gold)
    pockets(s, cloth)
    if (leaves) residue(s, ash)
  }
  bow(s, ash ? 0x63443b : 0x733746, .36, .034, leaves ? .101 : .011)
  chain(s, -.963, .063, .394, .118)
  return s
}
