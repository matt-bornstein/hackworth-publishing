import type { Body, Portrait, Study } from '../../portrait'
import type { Extra } from '../ensemble/studies'

export type LeadState = {
  phase: number
  damp: number
  flight: number
  smile: number
  grief: number
  flush: number
  pupil: number
  swing: number
  wind: number
  tears: number
}

type Principal = 'peter' | 'wendy' | 'john' | 'michael' | 'mary' | 'george' | 'hook' | 'smee' | 'jane' | 'margaret'

// The body is drafted at 1720 mm, then scaled ONCE by the stage. Head
// measures, by contrast, are final, in-world values. A two-year-old gains
// much less cranial breadth than leg length on the way to adulthood.
export type Sitting = {
  person: Principal | Extra
  name: string
  donor: Body
  height: number
  head: [breadth: number, eyeToCrown: number, eyeToChin: number]
  body: [hip: number, shoulder: number, upperArm: number, forearm: number, hand: number, ankle: number]
  frame: [seat: number, belly: number, ribs: number, depth: number, back: number, calf: number]
  motion: Portrait['motion']
  study: Study
  hair: [root: number, sun: number]
  brow: [rise: number, arch: number, width: number, cant: number]
  freckles: number
  seed: number
  stubble?: number
}

// The high outer left brow, short nose with a small rightward bias and a
// broken smile return in the four generations, without cloning a skull.
const wendy = {
  person: 'wendy', name: 'Wendy Darling', donor: 'daisy', height: 1.27,
  head: [.906, 113, 91], body: [853, 157, 263, 247, .966, 83],
  frame: [151, 142, 157, 105, 99, 49], motion: [-.017, 1.123, .087, .156, .738],
  study: {
    skull: [2.4, 2.1, 3.2, 1.4, -1], planes: [1, 2.1, -2, -1, .8, 1.4],
    orbit: [1.46, .98, .86, 2.1, 1.5, 2.1], nose: [-6, -1.4, 1.9, -.8, -.56],
    mouth: [-1.5, 1.4, .71, 1.2, -.86], pigment: [0xeebc97, 0x676546, 8],
  },
  hair: [0x512d22, 0xc68047], brow: [14, 4.8, 2.68, 1.16], freckles: .45, seed: 214,
} satisfies Sitting

const grown = {
  ...wendy, height: 1.73, head: [.972, 116, 108], body: [895, 166, 274, 257, 1.01, 76],
  frame: [184, 149, 176, 132, 110, 56], motion: [.014, .96, .091, .123, .73],
  study: {
    skull: [2.1, 1, 1.7, 1.1, -1], planes: [1.6, 3.4, 2, .1, 2, 2.2],
    orbit: [1.63, .47, .79, .84, 1.2, 2], nose: [-4.7, 1.44, .52, 1.75, -.71],
    mouth: [2, 1.3, .8, .81, -.94], pigment: [0xe6b595, 0x676546, 32],
  },
  hair: [0x39241c, 0x9c6035], brow: [13.7, 5.76, 2.69, 1.12], freckles: .26,
} satisfies Sitting

const mary = {
  person: 'mary', name: 'Mrs. Darling', donor: 'jordan', height: 1.64,
  head: [.937, 113, 110], body: [887, 174, 268, 251, .964, 78],
  frame: [189, 158, 186, 148, 114, 54], motion: [-.006, .997, .085, .194, .731],
  study: {
    skull: [-3, .75, 4, 1.4, -.6], planes: [1.1, 3.7, -1.6, -3.1, .3, 1.2],
    orbit: [.55, .73, 1.11, 1.4, 1.1, 2.5], nose: [-5, .2, 1.44, 2.8, -.64],
    mouth: [3.1, 3.4, .7, 1.71, -2.25], pigment: [0xe5b190, 0x584026, 35],
  },
  hair: [0x362122, 0x965833], brow: [14.2, 6.5, 3.1, .47], freckles: .13, seed: 544,
} satisfies Sitting

const george = {
  person: 'george', name: 'Mr. Darling', donor: 'guest', height: 1.76,
  head: [.978, 118, 117], body: [909, 182, 264, 257, .916, 85],
  frame: [179, 177, 183, 146, 126, 53], motion: [.013, 1.134, .131, .014, .728],
  study: {
    skull: [5.1, 6.2, 2.1, 3, 2.4], planes: [3, 1.9, -.8, 3.6, -2, -.71],
    orbit: [-1.34, -.45, -.9, -.84, 2.12, -1.2], nose: [7.7, 2.91, -2, 2.64, 1],
    mouth: [-2.8, -4.86, -1, -.64, 1.31], pigment: [0xd7a181, 0x577278, 42],
  },
  hair: [0x4d3023, 0xa27e57], brow: [14.6, 2.9, 4.16, -.85], freckles: .24, seed: 831, stubble: .19,
} satisfies Sitting

const hook = {
  person: 'hook', name: 'Captain Hook', donor: 'nick', height: 1.91,
  head: [.934, 112, 132], body: [935, 185, 286, 264, .953, 87],
  frame: [165, 137, 174, 118, 103, 48], motion: [.049, .787, .107, -.036, .738],
  study: {
    skull: [-4.3, -2.1, 6.4, -3.9, 1], planes: [3.6, 4.7, 7.1, -6.1, 4.4, 6.7],
    orbit: [.92, -2.03, -1.16, -.98, 2.3, 2.1], nose: [-8.9, 7.1, -5.2, 4.85, -1.2],
    mouth: [.62, -2.7, .14, -.65, 1.31], pigment: [0x996044, 0x629bc7, 46],
  },
  hair: [0x18161b, 0x403945], brow: [15.8, 4.8, 3.92, -1.07], freckles: .31, seed: 787, stubble: .28,
} satisfies Sitting

export const studies = {
  peter: {
    person: 'peter', name: 'Peter Pan', donor: 'nick', height: 1.27,
    head: [.881, 116, 88], body: [865, 160, 249, 243, .86, 79],
    frame: [137, 136, 150, 99, 85, 44], motion: [-.041, 1.259, .109, .232, .698],
    study: {
      skull: [3.7, 4, 2.2, 1.91, 3.7], planes: [2.1, 3.13, -.15, -4, -.6, -4.5],
      orbit: [1.24, 1.31, 1.43, 1.41, 2.42, -.47], nose: [-9.2, -3.2, 4.4, -2.14, .63],
      mouth: [4.3, 2.12, .44, 2.1, -1.73], pigment: [0xd89b6f, 0x647246, 7],
    },
    hair: [0x3d291c, 0xbd914b], brow: [14.3, 2.49, 3.26, -1.25], freckles: .96, seed: 117,
  },
  wendy,
  toddler: {
    ...wendy, height: .87, head: [.814, 108, 76], body: [755, 181, 236, 219, .962, 94],
    frame: [181, 186, 177, 146, 112, 60], motion: [.032, 1.323, .135, .184, .751],
    study: {
      skull: [5.8, 5.4, 5.2, 3.8, .71], planes: [4.2, 2.93, -4.4, -.9, -2, -2.6],
      orbit: [1, 1.6, .48, 4.3, 1.2, 2.4], nose: [-8.3, -3.6, 3.9, -2.1, -.4],
      mouth: [-8, 5.5, 1.13, 1.31, -.71], pigment: [0xf0bf9f, 0x676546, 2],
    },
    hair: [0x95643e, 0xd7a758], brow: [14.3, 3.18, 2.13, .96], freckles: .062,
  },
  wendySpring: {
    ...wendy, height: 1.34, head: [.914, 114, 94], body: [869, 159, 268, 249, .979, 82],
    frame: [154, 143, 159, 108, 102, 50], motion: [-.009, 1.098, .089, .138, .729],
    study: { ...wendy.study, planes: [1.3, 2.7, -1.26, -.3, 1.12, 2.5], pigment: [0xedb796, 0x676546, 9] },
  },
  wendyLater: {
    ...wendy, height: 1.44, head: [.936, 115, 98], body: [881, 158, 272, 251, .992, 79],
    frame: [162, 144, 160, 115, 104, 50], motion: [.011, 1.013, .082, .107, .726],
    study: {
      ...wendy.study, planes: [1.61, 2.91, -.21, .1, 1.26, 3.2],
      nose: [-5.8, 1.1, 1.31, .25, -.69], pigment: [0xedbb99, 0x676546, 11],
    },
    hair: [0x472b1e, 0xaf7135],
  },
  wendyBride: {
    ...grown, motion: [-.013, .948, .082, .211, .723],
    study: { ...grown.study, planes: [1.72, 3.3, .4, -.63, 1.72, 2], pigment: [0xe9ba9a, 0x676546, 23] },
  },
  wendyGrown: grown,
  wendyOld: {
    ...grown, height: 1.61, head: [.97, 116, 109], body: [896, 172, 282, 263, 1.06, 76],
    frame: [188, 169, 182, 139, 127, 51], motion: [.105, .76, .097, .105, .747],
    study: {
      skull: [2.2, .62, 2.1, 1, 2.7], planes: [3.1, 3.6, 4.2, 2.61, 1.3, .7],
      orbit: [1.63, -.57, .42, -1.3, 1, .9], nose: [2.1, 3.41, -1.7, 2.2, -.96],
      mouth: [1.82, -8.3, .1, .2, -.87], pigment: [0xd7a68c, 0x787454, 76],
    },
    hair: [0xa09a91, 0xfff1d6], brow: [12.9, 4.27, 2.73, 1.08], freckles: .73,
  },
  john: {
    person: 'john', name: 'John Darling', donor: 'guest', height: 1.17,
    head: [.868, 112, 87], body: [841, 161, 254, 234, .869, 87],
    frame: [159, 158, 163, 117, 104, 50], motion: [-.026, 1.103, .113, .065, .715],
    study: {
      skull: [.7, 3.12, 4.45, 1.93, 2.83], planes: [2.28, 1, -1.52, .32, -.17, -3.72],
      orbit: [-.64, .72, -.84, .6, 2.3, -.31], nose: [-1, .45, 1.6, .27, .7],
      mouth: [-4.4, -1.66, -.47, .12, .82], pigment: [0xe1af88, 0x517075, 6],
    },
    hair: [0x2c1d1a, 0x925e33], brow: [15.4, 2.81, 3.41, -.64], freckles: .32, seed: 96,
  },
  johnGrown: {
    person: 'john', name: 'John Darling', donor: 'guest', height: 1.79,
    head: [.999, 116, 119], body: [916, 194, 270, 260, .94, 86],
    frame: [195, 192, 202, 156, 138, 58], motion: [.034, .918, .146, .012, .761],
    study: {
      skull: [1.1, 2, 4.21, 1.3, 2.13], planes: [3.2, 2.6, -.13, 2, 1.43, 1.22],
      orbit: [-.4, -.12, -.94, -.97, 2.1, -.42], nose: [4.04, 3.74, -.47, 2.05, 1.33],
      mouth: [-2.51, -1.41, .57, -.72, 1.15], pigment: [0xd4a17d, 0x517075, 34],
    },
    hair: [0x2a1e1a, 0x7b4c29], brow: [14.4, 2.64, 4.5, -.67], freckles: .28, seed: 96, stubble: .82,
  },
  michael: {
    person: 'michael', name: 'Michael Darling', donor: 'myrtle', height: 1,
    head: [.852, 109, 80], body: [792, 169, 246, 226, .95, 90],
    frame: [174, 173, 168, 134, 111, 57], motion: [.026, 1.293, .127, .135, .746],
    study: {
      skull: [4.2, 6.12, 4, 3.4, 1], planes: [3.26, 4.75, -4.15, 1.43, -.8, -1.3],
      orbit: [.87, 1.38, .43, 3.55, 1.86, 2.14], nose: [-4.7, -2.88, 3.6, -.43, -.4],
      mouth: [-3.48, 4.36, .89, 1.22, -1.43], pigment: [0xf1c49e, 0x7d754d, 4],
    },
    hair: [0x91623e, 0xf2ca7b], brow: [14.81, 3.2, 2.57, .95], freckles: .16, seed: 264,
  },
  michaelGrown: {
    person: 'michael', name: 'Michael Darling', donor: 'tom', height: 1.74,
    head: [.967, 111, 118], body: [891, 199, 271, 257, .915, 88],
    frame: [188, 181, 211, 154, 128, 62], motion: [-.023, 1.055, .148, .137, .746],
    study: {
      skull: [1.5, 4, -.81, 1.24, .56], planes: [2.24, 4.42, -.57, 2.4, .86, -1.81],
      orbit: [.72, .45, .46, .77, 1.6, 2.63], nose: [1.8, 1, 1.74, 1.34, -.6],
      mouth: [1.45, 3.22, .28, 1.11, -1.6], pigment: [0xcc8963, 0x7d754d, 29],
    },
    hair: [0x654528, 0xc49a61], brow: [14.8, 4.1, 4.71, .92], freckles: .47, seed: 264, stubble: .36,
  },
  mary,
  maryWaiting: {
    ...mary, motion: [.064, .818, .079, .006, .716],
    study: { ...mary.study, planes: [.91, 3.4, 1.4, -3.8, .3, 1.2],
      mouth: [1.6, -1.1, .4, -.58, -.82], pigment: [0xdeae94, 0x584026, 37] },
  },
  george,
  georgeWaiting: {
    ...george, motion: [.061, .91, .123, .076, .715], stubble: .36,
    study: { ...george.study, planes: [2.9, 2.1, 1.38, 2.4, -2, -.71],
      mouth: [-2.8, -5, -.8, .26, .88], pigment: [0xd4a28a, 0x577278, 44] },
  },
  hook,
  smee: {
    person: 'smee', name: 'Smee', donor: 'wolfshiem', height: 1.66,
    head: [1.035, 110, 112], body: [865, 191, 251, 251, 1.028, 92],
    frame: [202, 216, 199, 187, 132, 66], motion: [.069, 1.037, .141, .146, .748],
    study: {
      skull: [4.46, 2.5, 3.17, 1.58, 4.4], planes: [5.51, 3.12, -4.6, 3.1, -3.4, -3],
      orbit: [1.65, .86, -.57, 1.57, 1.33, .98], nose: [12, 4.9, 2.57, -.4, -2],
      mouth: [4.11, 3.71, .8, 1.82, -.75], pigment: [0xd6976f, 0x568481, 54],
    },
    hair: [0x613821, 0xc6936b], brow: [14.4, 5.4, 4.43, .53], freckles: .81, seed: 732, stubble: .48,
  },
  jane: {
    person: 'jane', name: 'Jane', donor: 'daisy', height: 1.16,
    head: [.874, 115, 84], body: [831, 152, 251, 239, .952, 84],
    frame: [151, 147, 149, 112, 96, 46], motion: [.008, 1.157, .088, .094, .728],
    study: {
      skull: [-.76, 3.73, 3.38, .6, 2.8], planes: [3.6, 1.3, -2.92, 1.38, 1.11, -.7],
      orbit: [.24, .93, 1.24, 3.78, 2.9, 3.71], nose: [-1.4, -2.7, 1.98, -1.44, -.6],
      mouth: [-4.83, 3.1, .52, .8, -.65], pigment: [0xe8ac80, 0x57402a, 6],
    },
    hair: [0x37231c, 0x976337], brow: [15.6, 6.16, 2.87, 1.87], freckles: .72, seed: 419,
  },
  janeGrown: {
    person: 'jane', name: 'Jane', donor: 'daisy', height: 1.69,
    head: [.949, 118, 106], body: [902, 163, 269, 258, 1.018, 73],
    frame: [173, 151, 164, 126, 103, 53], motion: [-.012, 1.005, .082, .11, .721],
    study: {
      skull: [-.6, 2.4, 3, .6, 1.74], planes: [2.2, 1.79, .62, .3, 1.9, 1.1],
      orbit: [.19, .52, 1.15, 2.6, 2.8, 3.3], nose: [.3, 1.13, .58, .8, -.9],
      mouth: [-1.72, 2.46, .46, .96, -.76], pigment: [0xdda27d, 0x57402a, 31],
    },
    hair: [0x261e19, 0x7e5128], brow: [15.3, 6.55, 3.24, 1.76], freckles: .52, seed: 419,
  },
  margaret: {
    person: 'margaret', name: 'Margaret', donor: 'jordan', height: 1.21,
    head: [.897, 112, 92], body: [842, 165, 253, 251, .923, 82],
    frame: [158, 143, 162, 101, 108, 53], motion: [-.029, 1.174, .102, .19, .739],
    study: {
      skull: [3, 1, -1.56, 2.2, .52], planes: [.17, 3.92, -2.2, -.5, 1.93, .24],
      orbit: [-.52, 1.17, .36, 1.4, .88, 1.97], nose: [2, -.3, 1.9, -1.46, -.44],
      mouth: [3.88, .93, .54, 1.4, -.64], pigment: [0xd3986f, 0x8b6f43, 7],
    },
    hair: [0x331c1e, 0x824a33], brow: [14, 5.37, 3.14, 1.26], freckles: .47, seed: 552,
  },
} satisfies Record<string, Sitting & { person: Principal }>

// Each costume refers to a sitting (not the previous costume). A visit
// entered mid-scene fits the same skeleton as one played from the start.
export const cast = {
  peter: 'peter', peterCaptain: 'peter', peterCloak: 'peter',
  wendy: 'wendy', wendySchool: 'wendy', wendyIsland: 'wendy', wendyCloak: 'wendy', toddler: 'toddler',
  wendySpring: 'wendySpring', wendyLater: 'wendyLater', wendyBride: 'wendyBride',
  wendyGrown: 'wendyGrown', wendyOld: 'wendyOld',
  john: 'john', johnSchool: 'john', johnIsland: 'john', johnSailor: 'john', johnGrown: 'johnGrown',
  michael: 'michael', michaelSchool: 'michael', michaelIsland: 'michael',
  michaelSailor: 'michael', michaelGrown: 'michaelGrown',
  mary: 'mary', maryEvening: 'mary', maryWaiting: 'maryWaiting',
  george: 'george', georgeEvening: 'george', georgeWaiting: 'georgeWaiting',
  hook: 'hook', hookBare: 'hook', smee: 'smee', jane: 'jane', janeGrown: 'janeGrown', margaret: 'margaret',
} as const satisfies Record<string, keyof typeof studies>

export type Look = keyof typeof cast
export const child = (s: Pick<Sitting, 'study'>) => s.study.pigment[2] < 18
export const scale = (s: Pick<Sitting, 'height'>) => s.height / 1.72
