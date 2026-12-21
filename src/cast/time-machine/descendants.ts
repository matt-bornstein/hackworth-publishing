import { tailor, type Suit, type Top } from '../fitting/wardrobe'
import { bell, blend, ease, fade, mix, Piece, sides, tau } from '../fitting/pattern'
import { band, belt, button, inset, piping, roll, welt } from '../fitting/seams'
import type { PortraitFit } from '../portrait'
import { foot } from './lasts'
import { studies, type Eloi, type Morlock } from './studies'

const { abs, sin, cos, PI } = Math
const cream = 0xfff6dc, gilt = 0xe4b456, aqua = 0x6ba9a1, plum = 0x693780

// From the same looms (5:11; 6:6), with differences in the drape, neck,
// arm and the length and fluting of the skirt. Widths/depths are in mm.
type DaySilk = [
  dye: number, braid: number, frame: Top['frame'], arm: Top['arm'],
  skirt: NonNullable<Top['fall']>, calf: number, foot: number,
]
const silks: Record<Eloi, DaySilk> = {
  weena: [0xfff0c9, gilt, [[163, 121, 102], [141, 112, 94], [161, 137, 107], [171, 107, 96]],
    [68, 56, 39, 38, 28], [426, 236, 153, 17, 9], 48, 174],
  purple: [0x915aae, 0xe2c3e8, [[154, 117, 101], [132, 102, 85], [150, 125, 106], [175, 113, 91]],
    [61, 53, 38, 36, 26], [491, 217, 141, 12, 6], 45, 181],
  check: [0x864da5, cream, [[168, 133, 121], [151, 119, 106], [165, 142, 117], [182, 118, 99]],
    [73, 62, 43, 42, 31], [451, 248, 163, 8, 5], 56, 186],
  teacher: [0xe69355, 0xfbecb4, [[175, 127, 111], [155, 108, 94], [172, 129, 107], [169, 104, 96]],
    [58, 52, 42, 37, 29], [431, 262, 159, 20, 9], 53, 178],
  blossom: [0x8bc6bc, 0xf1d58d, [[160, 120, 114], [149, 131, 111], [158, 133, 99], [166, 101, 93]],
    [63, 61, 42, 41, 31], [412, 247, 161, 14, 8], 51, 179],
  saffron: [0xea873a, 0xffe0ad, [[168, 125, 101], [154, 109, 97], [159, 126, 115], [185, 138, 118]],
    [68, 53, 38, 36, 28], [463, 239, 153, 12, 8], 47, 183],
  apricot: [0xf49749, 0xf6ebbc, [[181, 136, 135], [143, 129, 113], [175, 150, 124], [181, 124, 101]],
    [71, 58, 46, 44, 32], [467, 233, 154, 19, 6], 58, 192],
  porcelain: [0xfffbea, 0xc5cfcc, [[156, 121, 108], [130, 93, 83], [156, 117, 102], [168, 102, 83]],
    [67, 49, 34, 32, 24], [423, 231, 141, 11, 11], 43, 171],
  borage: [0x8c9acd, 0xdfb6db, [[178, 130, 103], [159, 126, 94], [179, 133, 102], [192, 102, 97]],
    [70, 59, 45, 39, 31], [443, 261, 171, 16, 9], 53, 195],
  fern: [0xa7b578, 0xe3d2a8, [[162, 128, 109], [131, 117, 90], [154, 136, 102], [167, 98, 92]],
    [57, 48, 37, 36, 26], [437, 242, 151, 9, 11], 47, 170],
  coral: [0xd98281, 0xfce2c9, [[157, 113, 104], [135, 102, 102], [166, 127, 102], [185, 116, 112]],
    [72, 52, 39, 43, 29], [445, 252, 145, 18, 10], 50, 182],
  iris: [0x97729c, 0xecd5eb, [[167, 123, 96], [151, 120, 83], [165, 118, 109], [173, 109, 112]],
    [64, 55, 42, 39, 26], [467, 227, 151, 14, 7], 49, 176],
  rose: [0xd98596, 0xfad0b7, [[149, 132, 114], [132, 107, 98], [141, 131, 120], [169, 121, 104]],
    [69, 59, 41, 37, 31], [473, 239, 165, 13, 9], 46, 173],
  citron: [0xffdb7c, 0xfdf2d4, [[179, 142, 131], [158, 138, 116], [170, 151, 127], [174, 129, 123]],
    [69, 64, 47, 45, 33], [442, 259, 165, 15, 10], 59, 190],
  hazel: [0xcc8662, 0xffd5af, [[165, 126, 118], [143, 105, 93], [170, 119, 94], [183, 111, 84]],
    [71, 49, 37, 38, 27], [416, 221, 139, 19, 7], 48, 184],
  lagoon: [0x77b6ba, 0xf2ebbe, [[167, 113, 96], [145, 95, 87], [166, 111, 122], [184, 97, 101]],
    [62, 54, 38, 38, 26], [477, 234, 163, 12, 8], 45, 187],
  small: [0xf6d990, 0xfff7e6, [[148, 109, 96], [133, 102, 76], [140, 98, 91], [159, 91, 74]],
    [52, 46, 34, 32, 23], [389, 221, 142, 12, 7], 42, 162],
}

/** The first tunic is violet with a leather girdle. The thunder mimic's
 * checks must bend with him: lay individual white squares on the moving
 * chart with a narrow space between, not solid blocks on the chest. */
function checks(s: Suit) {
  const pitch = (1 - s.hem) / 14
  for (let i = 0; i < 20; i++) for (let j = i % 2; j < 14; j += 2) {
    s.coat.patch(4, 4, (u, t) => {
      const a = tau * (i + u * .981) / 20, h = s.hem + (j + t * .991) * pitch
      return [s.body(a, h, 2.8), fade(0xfffcf1, .893 + .073 * cos(4 * a) + .031 * sin(49 * h))]
    })
  }
}

export function silk(f: PortraitFit, id: Eloi, override?: number) {
  const [base, braid, frame, arm, fall, calf, length] = silks[id]
  const dye = override ?? base, skin = studies[id].study.pigment[0]
  const violet = id === 'purple', white = id === 'porcelain', weena = id === 'weena'
  const shape = fall[3]
  const cuff = violet ? .344 : white ? .511 : .41 + .035 * sin(shape)
  const s = tailor(f, {
    name: `Silk · ${id}`, frame, arm, fall,
    dye: (a, h) => fade(dye, .997 + .083 * cos(15 * a - 6 * h) + .052 * cos(35 * h + 11 * a)),
    sleeve: (a, t) => t > cuff ? fade(skin, .974 + .048 * cos(a) - .06 * bell(t, .59, .063))
      : id === 'check' && cos(7 * a) * cos(37 * t) > 0 ? cream : dye,
    neck: white ? [91, 86, 5] : [72, 69, 14], crumple: white ? 1.35 : .68,
    armRelief: (a, t) => bell(t, cuff - .082, .067) * (9 + 3.3 * cos(9 * a)),
    relief: (a, t) => (white ? 14 : 6) * cos(a * 8 + t * 3) * bell(t, .83, .122),
    hemline: a => 8 * sin(shape * a * 2) + (weena ? 14 * cos(5 * a) : -6 * sin(3 * a)),
    finish: [.42, .732, .29],
  }, {
    dye: (a, t) => fade(skin, 1 + .048 * cos(a) - .082 * bell(t, .454, .039)),
    width: [calf * .643, calf, calf * .907, calf * 1.47], ripple: .114, crease: 0,
    relief: (a, t) => 4.3 * cos(a) * bell(t, .427, .063) - 7 * cos(a) * bell(t, .278, .109),
  }, { last: 'court', upper: skin, sole: 0xafa28c, edge: 0x998f7f })
  s.shoes = foot(f, 'sandal', skin, length, length * .264, s.metal)
  if (id === 'check') checks(s)
  const girdle = violet ? 0x724532 : weena ? 0xb37d36 : blend(0x845332, dye, .23)
  belt(s, .188, .092, girdle, weena ? cream : braid, violet ? -.19 : .08)
  for (const { at } of s.arms) {
    band(s.coat, at, cuff - .038, cuff + .011, braid, 2.8, 32)
    s.coat.cord(fade(dye, .69), 1.34, u => at(tau * u, cuff, 5), 32)
  }
  const border = weena ? 5 : id === 'teacher' ? 7 : 4
  for (const h of [s.hem + .013, s.hem + .052]) piping(s, braid, h, 2.36)
  const arc = (a: number) => .812 - .056 * cos(a) + .023 * sin(a * border)
  s.coat.cord(braid, 2, u => s.body(tau * u, arc(tau * u), 4), 72)
  // Scalloped edge, engraved bezel and an inset glass boss. Transfer
  // light from the garden into the ribbing of the brooch.
  const count = 6 * border
  for (let j = 0; j < count; j++) {
    const a = tau * j / count
    button(s.metal, s.body, a, arc(a) - .019, braid, 4.7, 4)
  }
  const at = violet ? -.223 : 0
  button(s.metal, s.body, at, .655, gilt, weena ? 25 : 19, 6)
  button(s.metal, s.body, at, .655, weena || white ? aqua : id === 'check' ? plum : braid, weena ? 17 : 12, 15)
  if (white) {
    // The loose neck gathered in the Traveller's fist at 7:12.
    roll(s, cream, 22, 18, 3)
  } else if (weena) {
    for (const k of sides) for (let j = 0; j < 3; j++) {
      const a = k * (.29 + j * .21)
      s.coat.cord(gilt, 1.29, t => s.body(a + k * .11 * sin(PI * t),
        mix(s.hem + .063, .157, t), 3), 23)
    }
  } else if (id === 'teacher') {
    for (const k of sides) inset(s.coat, s.body, braid, [[k * .226, .335], [k * .661, .731]],
      [[k * .298, .339], [k * .694, .745]], 5)
  }
  return s
}

type Under = [cloth: number, edge: number, frame: Top['frame'], arm: Top['arm'],
  width: [number, number, number, number], drop: number, length: number, back: number]
const below: Record<Morlock, Under> = {
  fugitive: [0xd6d9cf, 0x879390, [[143, 128, 109], [119, 105, 96], [169, 144, 144], [199, 119, 157]],
    [68, 57, 46, 52, 31], [32, 51, 49, 74], 87, 201, 12],
  scout: [0xcdd4d5, 0x638083, [[154, 114, 117], [132, 114, 101], [152, 132, 129], [179, 118, 132]],
    [64, 52, 44, 47, 28], [34, 49, 46, 69], 59, 196, 19],
  runner: [0xe0e6db, 0x8a968d, [[141, 123, 95], [123, 94, 88], [160, 121, 125], [187, 117, 143]],
    [63, 49, 41, 53, 29], [29, 54, 48, 78], 41, 208, 15],
  carrier: [0xcacbc3, 0x767c75, [[178, 139, 127], [162, 127, 111], [195, 172, 157], [212, 153, 163]],
    [82, 69, 53, 64, 37], [41, 64, 56, 88], 129, 199, 11],
  fingers: [0xdce3dd, 0x778989, [[135, 103, 91], [111, 96, 79], [156, 124, 133], [186, 109, 152]],
    [61, 48, 42, 45, 27], [30, 46, 43, 66], 106, 194, 22],
  climber: [0xd6dfd5, 0x709190, [[155, 127, 108], [143, 108, 96], [177, 139, 151], [203, 132, 149]],
    [74, 63, 51, 59, 34], [33, 58, 51, 81], 38, 212, 16],
  sentinel: [0xc6cdc5, 0x727f7b, [[164, 136, 127], [148, 136, 120], [197, 143, 137], [218, 148, 176]],
    [78, 65, 52, 56, 35], [39, 56, 52, 86], 97, 207, 18],
  groper: [0xdedfd9, 0x848c80, [[167, 118, 123], [136, 107, 118], [162, 143, 128], [194, 126, 134]],
    [66, 53, 43, 49, 31], [36, 53, 51, 73], 134, 193, 14],
}

/** The long flax hair in 8:17 grows down the back as well as on the
 * head. Grow separate tapered strips from the ridge of the back, carrying
 * the weights from the same shoulder, rib and waist fields as the cloth. */
function dorsal(s: Suit, strands: number) {
  const mane = new Piece()
  for (let layer = 0; layer < 3; layer++) for (let j = -strands; j <= strands; j++) {
    const x = j / strands, phase = j * 13.76 + layer * 4.1
    const top = .985 - .176 * layer - .137 * abs(x)
    const length = .443 + .272 * (1 - x * x) + .063 * cos(phase)
    const shade = blend(0xafa181, 0xf6edcc, .57 + .22 * sin(phase * 3))
    mane.patch(4, 11, (u, t) => {
      const w = 2 * u - 1, flare = 1 - .941 * t ** 2
      const a = PI + x * (1.02 - .216 * t) + w * .091 * flare + .065 * sin(7 * t + phase)
      const height = top - t * length
      const depth = -3 + ease(0, .19, t) * (14 + 17 * (2 - layer) + 9 * (1 - w * w) + 7 * sin(t * 9 + phase))
      return [s.body(a, height, depth), fade(shade, .83 - .18 * w * w + .27 * t)]
    })
  }
  s.f.stitch('Flax down the back', mane, { normalMap: s.f.hair.material.normalMap, roughness: .69,
    sheen: .36, sheenColor: 0xe7e0c7 })
}

export function workskin(f: PortraitFit, id: Morlock) {
  const [cloth, edge, frame, arm, width, drop, length, back] = below[id]
  const right = id === 'sentinel' || id === 'fingers' || id === 'scout'
  const shoulder = right ? 1 : -1
  const skin = studies[id].study.pigment[0]
  const s = tailor(f, {
    name: `Subterranean twill · ${id}`, frame, arm, length: drop, neck: [81, 76, 19],
    dye: (a, h) => blend(cloth, edge, .11 * sin(7 * a - 35 * h) + .06 + .38 * bell(h, .07, .148) * cos(a) ** 2),
    sleeve: (a, t) => blend(cloth, skin, ease(.638, .711, t + .021 * sin(5 * a))),
    hemline: a => 18 * sin(7 * a) + 9 * cos(17 * a) - 32 * cos(a - shoulder),
    relief: (a, h) => 8 * sin(47 * h + 3 * abs(sin(a))) * bell(h, .493, .163)
      + 24 * ease(.3, -.83, cos(a)) * bell(h, .806, .112),
    armRelief: (a, t) => 3.7 * cos(a * 3 + t) * bell(t, .346, .187),
    crumple: .87, finish: [.87, .093, .61],
  }, {
    dye: (a, t) => blend(cloth, edge, .25 + .132 * cos(5 * a - t) + .427 * bell(t, .454, .051)),
    width, ripple: .82, crease: 0,
  }, { last: 'carpet', upper: edge, sole: cloth, edge })
  s.shoes = foot(f, 'split', 0xb4b9b1, length, .187 * length)
  belt(s, .134, .085, edge, 0xbcad84, -.26 * shoulder)
  const a = shoulder * (.39 + .021 * back)
  inset(s.coat, s.body, fade(cloth, .83), [[.159, .224], [a, .651], [1.23 * shoulder, .957]],
    [[.287, .22], [a + .166, .651], [1.416 * shoulder, .957]], 5, 6, 27, 6)
  for (const k of sides) {
    welt(s.coat, s.body, edge, [[k * .43, .267], [k * .714, .592], [k * 1.32, .899]], 1.74)
  }
  for (const { at } of s.arms) band(s.coat, at, .609, .656, edge, 3, 32)
  for (const { at } of s.legs) {
    band(s.trousers, at, .036, .087, edge, 2.1, 36)
    if (id === 'climber' || id === 'carrier') {
      inset(s.trousers, at, edge, [[-.33, .391], [-.84, .446], [-.45, .489]],
        [[.33, .391], [.84, .446], [.45, .489]], 5, 11, 9, 8)
    }
  }
  dorsal(s, back)
  return s
}
