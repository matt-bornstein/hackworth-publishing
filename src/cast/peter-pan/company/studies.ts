import type { Portrait, Study } from '../../portrait'
import type { Legs, Top } from '../../fitting/wardrobe'

export const boys = ['tootles', 'nibs', 'slightly', 'curly', 'twin1', 'twin2'] as const
export type Boy = typeof boys[number]
export type Islander = 'lily' | 'panther' | 'leanWolf' | 'scout' | 'sentinel'
export type Pirate = 'cecco' | 'giant' | 'bill' | 'cookson' | 'starkey' | 'skylights' |
  'noodler' | 'mullins' | 'alf' | 'scourie' | 'turley' | 'foggerty' | 'teynte'
export type Person = Boy | Pirate | Islander | 'liza'
export type Look = 'bear' | 'night' | 'sailor' | 'school' | 'grown' | 'deck' | 'bare' | 'watch' | 'house' | 'pudding'

// Stature in the world; the dimensions that follow are the pattern maker's
// millimetres BEFORE the stage scale. A much higher vault, shorter shins and
// rounded hands must survive a comparison of unscaled children and adults.
type Frame = [
  height: number, crown: number, hip: number, knee: number, halfShoulder: number,
  humerus: number, forearm: number, hand: number, headScale: number,
]
type Comb = [
  cut: 'part' | 'wave' | 'crop' | 'ringlets' | 'curl' | 'braid' | 'knot' | 'queue' | 'wig',
  root: number, tips: number, crown: number, side: number, sweep: number,
  temples: number, peak: number, nape: number, grey: number,
]
export type Sitter = Pick<Portrait, 'name' | 'donor' | 'study' | 'motion' | 'stubble' | 'young'> & {
  frame: Frame
  body: Top['frame']
  arm: Top['arm']
  leg: Legs['width']
  comb: Comb
  beard?: [whisker: number, tip: number, beard: number, breadth: number]
  freckles: number
}
export type Fitting = { who: Person; look: Look; sitter: Sitter }

// First readings. Eye spacing, lip bias, nose and iris recur in the later
// sittings; there is no single adult-to-child deformation shared by the six.
export const lost: Record<Boy, Sitter> = {
  tootles: {
    name: 'Tootles', donor: 'nick', young: true, motion: [.053, .937, .096, .029, .688],
    frame: [1.34, 1610, 828, 451, 163, 235, 229, .837, 1.053],
    body: [[156, 119, 108], [147, 125, 94], [155, 120, 96], [167, 103, 87]],
    arm: [61, 53, 39, 43, 32], leg: [32, 46, 47, 69],
    study: {
      skull: [2.4, 5.4, 4.9, 3.1, 1.8], planes: [2.1, 3.2, -4.8, -3.8, -2.3, -2],
      orbit: [1.35, .79, -1.37, -.4, 2.9, -.7], nose: [3, -2.4, .4, -2.7, -.79],
      mouth: [-6, .7, .43, -1.5, -.67], pigment: [0xdfac8b, 0x626e68, 8],
    },
    comb: ['wave', 0x633b28, 0xc98756, 12, 8, 14, 48, 57, 122, 0], freckles: .69,
  },
  nibs: {
    name: 'Nibs', donor: 'gatsby', young: true, motion: [-.027, 1.196, .112, .238, .69],
    frame: [1.41, 1670, 873, 474, 174, 251, 237, .864, 1.08],
    body: [[150, 111, 101], [138, 105, 93], [164, 131, 101], [173, 114, 96]],
    arm: [59, 48, 41, 40, 32], leg: [33, 44, 49, 72],
    study: {
      skull: [-3.9, 1, 7.4, 1.9, -1.8], planes: [3.4, 6, .21, -7.9, 1.6, 2.84],
      orbit: [-.33, -.48, 1.27, 1.1, -.66, 3.8], nose: [14, .8, 1.6, -1.1, .94],
      mouth: [5.2, 10.4, 2.15, 1.6, 1.46], pigment: [0x925c41, 0x4b2c1c, 10],
    },
    comb: ['curl', 0x241915, 0x654131, 14, 9, -7, 53, 56, 116, 0], freckles: .18,
  },
  slightly: {
    name: 'Slightly', donor: 'guest', young: true, motion: [-.052, 1.09, .144, .127, .739],
    frame: [1.38, 1640, 854, 457, 177, 235, 248, .918, 1.067],
    body: [[177, 133, 121], [181, 157, 119], [180, 143, 112], [182, 124, 104]],
    arm: [73, 63, 47, 51, 36], leg: [39, 57, 54, 84],
    study: {
      skull: [5.9, -1.4, -2.8, 4.1, 3.2], planes: [5.3, 1.8, -6.7, 4.6, -1, -3.9],
      orbit: [2.16, 1.45, -.09, -1.8, -.72, 2.11], nose: [-7.9, 2.46, 7.5, -1.8, -.5],
      mouth: [-2.1, -5.8, -1, 1.4, -2.23], pigment: [0xe7b993, 0x53657b, 9],
    },
    comb: ['part', 0x7e5636, 0xe2b772, 8, 6, -23, 46, 55, 109, 0], freckles: .39,
  },
  curly: {
    name: 'Curly', donor: 'george', young: true, motion: [.016, 1.308, .121, .193, .684],
    frame: [1.32, 1590, 812, 442, 151, 225, 232, .84, 1.086],
    body: [[144, 115, 97], [152, 119, 106], [146, 113, 96], [158, 105, 82]],
    arm: [55, 49, 36, 37, 29], leg: [30, 41, 44, 66],
    study: {
      skull: [-1.3, 2.1, -3.4, 5.2, 1.2], planes: [4.4, 2, -2.8, 1.2, -2.87, -5],
      orbit: [-.81, 1.8, .82, -.5, 2.4, 1.4], nose: [6.6, -4.1, 3.48, -4.1, 1.1],
      mouth: [4.2, 5.5, -.7, .61, 1.88], pigment: [0xe1ad89, 0x697f4c, 7],
    },
    comb: ['ringlets', 0x6d3021, 0xd27742, 15, 12, 9, 55, 60, 123, 0], freckles: 1,
  },
  twin1: {
    name: 'First Twin', donor: 'nick', young: true, motion: [-.013, 1.049, .087, .141, .672],
    frame: [1.31, 1566, 794, 432, 149, 230, 218, .796, 1.074],
    body: [[149, 103, 96], [136, 114, 87], [148, 107, 89], [154, 97, 80]],
    arm: [53, 46, 37, 36, 28], leg: [29, 42, 43, 64],
    study: {
      skull: [.9, .1, 1.12, -1, 4.4], planes: [-1.4, 1.6, -1.8, -5.3, 2.87, -2.2],
      orbit: [-1.4, .91, 1, -.67, -.9, .8], nose: [-6, 1, 1.27, .9, -.9],
      mouth: [-3.9, 1.52, .82, -.6, .74], pigment: [0xbd8260, 0x64442d, 6],
    },
    comb: ['crop', 0x392923, 0x8b6446, 9, 6, 16, 52, 58, 117, 0], freckles: .21,
  },
  twin2: {
    name: 'Second Twin', donor: 'nick', young: true, motion: [.035, .991, .092, .084, .679],
    frame: [1.30, 1563, 788, 426, 146, 228, 215, .789, 1.068],
    body: [[147, 111, 102], [142, 108, 95], [145, 118, 91], [155, 106, 86]],
    arm: [52, 47, 35, 38, 29], leg: [30, 44, 42, 65],
    study: {
      skull: [3.05, 1.87, -2.16, -.55, 2.38], planes: [-.28, 1.49, -4.1, -4.7, .74, -4.2],
      orbit: [-.85, -.11, .54, -.21, .6, .3], nose: [-6.4, .74, .88, .3, .37],
      mouth: [-4.9, 1.01, .59, -.86, -.73], pigment: [0xbd8260, 0x64442d, 6],
    },
    comb: ['crop', 0x392923, 0x8b6446, 10, 7, -17, 50, 59, 121, 0], freckles: .26,
  },
}

// 17:72. Preserve the upper-face study (notably the slant of the lids),
// but allow chin, nose, hairline, build, shoulders and gait to mature.
function later(id: Boy, age: number, skin: number, skull: Study['skull'], planes: Study['planes'],
  nose: Study['nose'], mouth: Study['mouth']): Study {
  const { orbit, pigment } = lost[id].study
  return { skull, planes, orbit: [...orbit], nose, mouth, pigment: [skin, pigment[1], age] }
}

export const grown: Record<Boy, Sitter> = {
  tootles: {
    name: 'Tootles', donor: 'nick', motion: [.026, .84, .117, .037, .693], stubble: .14,
    frame: [1.74, 1750, 932, 511, 188, 258, 279, .981, 1.013],
    body: [[197, 138, 135], [181, 139, 114], [199, 154, 119], [206, 139, 123]],
    arm: [80, 71, 62, 81, 68], leg: [55, 65, 64, 81],
    study: later('tootles', 42, 0xd1a380, [1.43, 3, 5.2, .81, 2], [2.1, 3, 1.4, -2.45, .38, 3],
      [4.2, 2.5, -.84, -1.3, -.9], [-4, -3.6, -.2, -1.3, -.8]),
    comb: ['wig', 0x887768, 0xf6ebd6, 14, 11, 11, 46, 53, 119, .41], freckles: .51,
  },
  nibs: {
    name: 'Nibs', donor: 'gatsby', motion: [-.022, 1.069, .123, .172, .683], stubble: .18,
    frame: [1.82, 1832, 975, 547, 194, 270, 298, .988, 1],
    body: [[172, 129, 114], [148, 112, 104], [177, 141, 109], [192, 122, 107]],
    arm: [67, 53, 47, 46, 38], leg: [55, 64, 62, 79],
    study: later('nibs', 36, 0x89563d, [-5.1, 0, 6.5, .71, -1.6], [4.1, 5.6, 3.3, -6.8, 4.63, 4.7],
      [15, 1.8, -.9, 1.34, 1.19], [6.2, 9.1, 1.86, 1, 1.29]),
    comb: ['curl', 0x1e1613, 0x523727, 7, 4, -6, 43, 50, 107, .01], freckles: .2,
  },
  slightly: {
    name: 'Slightly', donor: 'guest', motion: [-.048, .984, .154, .113, .731], stubble: .094,
    frame: [1.76, 1787, 946, 503, 197, 255, 287, 1.018, 1.017],
    body: [[195, 151, 134], [198, 168, 127], [201, 152, 127], [200, 126, 124]],
    arm: [77, 65, 51, 56, 42], leg: [62, 76, 68, 91],
    study: later('slightly', 37, 0xdcaa85, [5.4, -1.1, -1.78, 3.87, 3.4], [5.14, 2, -4, 5.7, 1.6, -.85],
      [-4.9, 5.16, 5.1, 1.2, -.9], [-1.1, -7.2, -1.06, 1.01, -1.97]),
    comb: ['part', 0x704a31, 0xc8996c, 9, 5, -25, 32, 47, 110, .03],
    beard: [38, 5.4, 0, 0], freckles: .25,
  },
  curly: {
    name: 'Curly', donor: 'george', motion: [.031, 1.135, .126, .106, .684], stubble: .237,
    frame: [1.69, 1720, 904, 491, 184, 241, 283, .967, .995],
    body: [[173, 131, 115], [164, 128, 113], [174, 129, 116], [181, 116, 106]],
    arm: [64, 58, 48, 47, 35], leg: [54, 69, 65, 85],
    study: later('curly', 34, 0xd59c72, [-1.4, .18, -4.1, 4.6, 1.76], [4.9, 2, 1.38, 3.01, -.41, .5],
      [7, -.71, 1.6, -1.34, 1.17], [3.2, 3.8, -.81, .38, 1.94]),
    comb: ['ringlets', 0x5e2919, 0xb35f3a, 11, 9, 14, 44, 51, 118, .015], freckles: .87,
  },
  twin1: {
    name: 'First Twin', donor: 'nick', motion: [-.009, .993, .102, .089, .681], stubble: .103,
    frame: [1.73, 1759, 943, 516, 177, 255, 263, .953, .979],
    body: [[161, 123, 108], [146, 119, 92], [168, 129, 98], [177, 104, 93]],
    arm: [67, 51, 46, 43, 34], leg: [53, 61, 58, 74],
    study: later('twin1', 32, 0xb87956, [.3, -1, 2.5, -2, 4.6], [-1.2, 1.87, 2, -3.8, 4.9, 2.74],
      [-5.84, 4.08, .04, 2.7, -1.48], [-2, .2, .21, -.3, 1.18]),
    comb: ['part', 0x2c1c17, 0x7b593d, 11, 6, 17, 43, 52, 109, .012], freckles: .16,
  },
  twin2: {
    name: 'Second Twin', donor: 'nick', motion: [.023, .927, .111, .062, .702], stubble: .19,
    frame: [1.72, 1740, 927, 502, 182, 251, 268, .965, .986],
    body: [[166, 128, 113], [155, 121, 95], [174, 138, 105], [186, 113, 98]],
    arm: [64, 55, 45, 48, 36], leg: [56, 64, 59, 77],
    study: later('twin2', 32, 0xb87956, [2.8, 2, -.6, -.56, 3], [.51, .95, -.48, -3.3, 1.04, -.7],
      [-5, 3.1, .3, 1.6, .7], [-3, .41, .27, -.73, -.89]),
    comb: ['wave', 0x2c1c17, 0x7b593d, 8, 6, -14, 47, 55, 115, .014], freckles: .21,
  },
}

export const households: Record<'liza' | Islander, Sitter> = {
  liza: {
    name: 'Liza', donor: 'daisy', young: true, motion: [-.038, 1.209, .086, -.026, .666],
    frame: [1.32, 1604, 823, 445, 154, 232, 225, .91, 1.069],
    body: [[153, 120, 106], [135, 101, 88], [154, 124, 92], [162, 97, 87]],
    arm: [64, 51, 41, 46, 34], leg: [31, 43, 43, 66],
    study: {
      skull: [-2.4, 3.5, 1.4, -1.9, 3.4], planes: [2.8, 4.2, -2.1, -4, 2.3, 1.5],
      orbit: [-1.15, .57, 1.02, -.4, -1.4, 3.1], nose: [1.7, -.7, 2.4, .6, 1.24],
      mouth: [-4, -3.7, 1.52, -1.9, -1.19], pigment: [0xe2b597, 0x647471, 11],
    },
    comb: ['knot', 0x6d442b, 0xc9884f, 7, 7, 5, 49, 56, 123, 0], freckles: .79,
  },
  lily: {
    name: 'Tiger Lily', donor: 'jordan', young: true, motion: [-.034, .932, .103, .017, .699],
    frame: [1.56, 1677, 869, 468, 163, 243, 246, .932, 1.014],
    body: [[163, 118, 118], [142, 99, 101], [159, 133, 102], [171, 108, 101]],
    arm: [59, 49, 38, 41, 32], leg: [33, 47, 48, 76],
    study: {
      skull: [2.6, -.3, 6.2, 2.06, -1.8], planes: [4.4, 5.5, -.4, -2.6, 2.3, 1.77],
      orbit: [1.28, -.3, 1.39, -2.2, -.68, 1.27], nose: [4, 2.71, -.61, 1.38, -.6],
      mouth: [3.25, 3.7, .89, -.59, .57], pigment: [0xac7656, 0x402419, 15],
    },
    comb: ['braid', 0x191315, 0x553529, 6, 5, -3, 49, 55, 127, 0], freckles: .25,
  },
  panther: {
    name: 'Great Big Little Panther', donor: 'tom', motion: [.014, .873, .153, .035, .744],
    frame: [1.80, 1835, 969, 529, 214, 283, 294, 1.025, .974],
    body: [[197, 147, 128], [181, 152, 129], [214, 172, 128], [220, 134, 115]],
    arm: [76, 68, 57, 62, 41], leg: [43, 65, 67, 93],
    study: {
      skull: [4.4, 1.1, 6.8, -2.7, 2.9], planes: [6.7, 3.98, 1.7, 5, 2.6, -2.7],
      orbit: [-.73, -1.44, .63, -1.4, -.91, -.71], nose: [6.2, 4.12, -3.6, 4.4, -2.1],
      mouth: [4.7, -4, 1.2, -.79, .87], pigment: [0x9a6042, 0x4a2d20, 47],
    },
    comb: ['queue', 0x261b18, 0x685746, 8, 7, 24, 37, 54, 121, .185], freckles: .36,
  },
  leanWolf: {
    name: 'Lean Wolf', donor: 'nick', motion: [.008, 1.145, .123, .054, .679], stubble: .12,
    frame: [1.83, 1842, 1001, 559, 190, 277, 299, 1.021, 1.028],
    body: [[162, 118, 112], [139, 107, 93], [177, 130, 116], [188, 112, 98]],
    arm: [62, 57, 42, 48, 35], leg: [38, 52, 56, 76],
    study: {
      skull: [-5.4, 3.1, -.87, 1.3, 1.1], planes: [2.7, 6.1, 4.1, -3.6, 5.1, 5.6],
      orbit: [.6, 1.19, 1.13, 1.1, .54, 2.52], nose: [4.7, 3.6, -2.7, 1.1, .69],
      mouth: [-1.7, 4.7, 1.36, .53, -1.29], pigment: [0xb27755, 0x593427, 27],
    },
    comb: ['braid', 0x1d1615, 0x61432f, 6, 4, 13, 45, 55, 131, 0], freckles: .18,
  },
  scout: {
    name: 'Island scout', donor: 'guest', motion: [.044, 1.172, .102, .114, .658],
    frame: [1.65, 1713, 887, 473, 177, 247, 266, .928, .978],
    body: [[159, 121, 107], [151, 113, 108], [171, 126, 97], [179, 119, 88]],
    arm: [63, 51, 47, 46, 35], leg: [34, 51, 51, 72],
    study: {
      skull: [2.4, -1.8, 4.9, 4.01, -.7], planes: [5.07, 2.7, -1.4, -4.9, -.8, -4.4],
      orbit: [1.73, .67, .72, 2.3, .7, 2.21], nose: [11.4, -.9, 1.25, -2.13, .33],
      mouth: [2.1, 7.3, 1.7, 1.9, -1.33], pigment: [0xb67b56, 0x634128, 22],
    },
    comb: ['knot', 0x241b19, 0x5a4033, 9, 6, 18, 54, 57, 114, 0], freckles: .49,
  },
  sentinel: {
    name: 'Island sentinel', donor: 'george', motion: [-.017, .816, .136, .028, .691],
    frame: [1.73, 1756, 938, 525, 189, 254, 272, .956, .984],
    body: [[179, 138, 112], [171, 145, 105], [184, 132, 122], [192, 110, 113]],
    arm: [67, 57, 50, 48, 39], leg: [39, 55, 59, 87],
    study: {
      skull: [-1.4, 4.7, 6.2, -2, 2.2], planes: [.54, 3.8, 2.75, 4.4, -1.99, -.4],
      orbit: [-1.39, -1.28, -.82, -.6, 2.13, .83], nose: [5, 3.31, -.8, 2.41, -.85],
      mouth: [6.31, .7, .03, -.1, -.71], pigment: [0x895a41, 0x342421, 52],
    },
    comb: ['wave', 0x302624, 0x938273, 8, 6, -16, 39, 55, 123, .34], freckles: .45,
  },
}
