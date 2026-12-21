import { blend, fade } from '../fitting/pattern'
import { band, button, buttons, cuffs, inset, piping } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, finishFace, jet, millinery, moustache, pearl, silver, spectacles, whiskers } from './details'
import { frock, rosette } from './frocks'
import { build, sit, study } from './sitting'
import { chalk, check, jacket, linen, molars, navy, patent, tan, watch, watchChain, white } from './tailoring'

const { cos, sin } = Math

// 2349, 2423, 2471–78, 2492, 6075, 6092. Low bridge, small watchful
// eyes, a broad case for the expressive face, the startling cuff links.
const meyer = sit('meyer', 'Meyer Wolfshiem', {
  donor: 'wolfshiem',
  study: study([8, 8, 8, 4, 1], [6, 5, -3, 5, 4, 3], [2, -3, -.8, -8, 2, 4],
    [13, -9, 1, -6, 0], [12, 2, 1, 0, 2], [0xc9926c, 0x452c21, 50]),
  motion: [.046, .913, .133, .076, .696],
  hair: brilliantine([0x282322, 0x8a8078], [31, 42, 29, 103, 116], 16, 6, 6, 29, .38),
  build: build([[191, 166, 133], [188, 199, 141], [192, 181, 149], [188, 139, 119]],
    [82, 71, 66, 66, 49], [67, 68, 61, 93]),
  finish: f => { whiskers(f); finishFace(f, { hand: 'round' }) },
})
export const Wolf = {
  lunch: meyer('cellar', jacket('Broadway · pearl grey double breasted', 'reefer', [0x544c50, 0x46414a, white, 0x844333],
    { dye: chalk(0x544c50, 0xc6b598, 21, .139), lapel: 1.04, width: .168, shoe: { last: 'spat', upper: patent, edge: linen } },
    s => { watchChain(s); molars(s) })),
  office: meyer('office', jacket('Holding company · midnight windowpane', 'sack', [navy, navy, white, 0x49252a],
    { dye: check(0x283345, 0x343744, 0x514956, 12), lapel: .944, length: 113, clasp: jet }, s => {
      molars(s)
      button(s.metal, s.body, .017, .568, pearl, 6, 21)
    }), { motion: [.024, .859, .131, -.013, .693] }),
}

export const stella = sit('stella', 'Stella', {
  donor: 'lady', study: study([2, 9, -1, -2, 1], [4, -1, 1, -5, 5, 3], [-1, 0, 2.18, 6, -3, 3],
    [6, 3, -1, 2, -1], [9, 17, 4, -1, -1], [0xdba583, 0x251718, 27]),
  hair: bob([0x221820, 0x513636], 16, 9, 83, 3, 3.81, 'blunt'),
  motion: [-.006, 1.179, .087, -.116, .681],
  build: build([[182, 149, 123], [146, 129, 109], [168, 154, 99], [169, 118, 91]],
    [67, 55, 49, 48, 37], [37, 49, 54, 71]),
  finish: f => finishFace(f, { lipstick: .683 }),
})('broadway', frock('The inner office · coffee suit', 'suit', [0x886951, 0xcfac7d, 0x694632],
  [364, 238, 151, 9, 5], { blouse: linen, detail: s => rosette(s, .611, .674, 0x824443, pearl, .178) }))

// Three independent fittings around one recognisable stout reader.
const owlish = sit('owl', 'Owl Eyes', {
  donor: 'wolfshiem', study: study([6, -4, 2, -2, 4], [8, 9, -6, 10, -3, -1], [3, 3, -.47, 9, 5, 4],
    [9, 8, -4, 5, 2], [-4, -3, -2, 3, 1], [0xe0a788, 0x787144, 48]),
  motion: [.072, .879, .147, .128, .728],
  hair: brushBack([0x604735, 0xbaaf93], [37, 42, 33, 101, 121], 8, -19, .868, 3, .262),
  build: build([[207, 186, 147], [222, 249, 155], [204, 193, 137], [198, 137, 108]],
    [86, 74, 69, 64, 52], [74, 71, 69, 102]),
  finish: f => spectacles(f, true),
})
export const Owl = {
  library: owlish('library', jacket('Stoddard · burgundy waistcoat', 'vest', [0x61343b, 0x32262e, linen, 0x472d31],
    { bow: true, dye: chalk(0x552d36, 0x805240, 13, .74), split: .526 }, s => watchChain(s, silver))),
  ditch: owlish('ditch', jacket('Motor duster · long cotton drill', 'duster', [0xb99b72, 0x32262e, linen, 0x472d31],
    { bow: true, length: 243, lapel: .86, rumple: 1.457, shoe: { mud: .59 } },
    s => {
      inset(s.coat, s.body, 0xac9067, [[1.691, .556], [1.3, .927]], [[4.59, .556], [4.98, .927]], 6, 33, 9)
      cuffs(s, 0x9a7851)
    })),
  rain: owlish('funeral', jacket('Graveside · rain-darkened serge', 'ulster', [0x293046, 0x32262e, white, jet],
    { wet: true, length: 412, clasp: jet, shoe: { mud: .86 } }),
  { motion: [.046, .815, .145, -.043, .741] }),
}

// 3151 and 3268. His shoes in the music room are the ones he wants back.
const ewing = sit('ewing', 'Klipspringer', {
  donor: 'guest', study: study([-4, 7, 2, 6, 4], [-3, 3, 6, -8, -4, 4], [-2, -2, -1.51, -2, 1, 2],
    [-8, 3, -2, 4, 2], [-11, -12, 0, -3, -1], [0xdcad92, 0x81918c, 32]),
  motion: [.057, 1.112, .109, -.051, .674],
  hair: brilliantine([0xa5814f, 0xe7c581], [24, 36, 21, 91, 109], 8, 2.6, 3, 11, 0, .35),
  build: build([[161, 128, 107], [146, 119, 108], [173, 151, 118], [178, 122, 124]],
    [68, 56, 51, 58, 43], [78, 64, 57, 81]), finish: f => spectacles(f, false),
})
export const K = {
  guest: ewing('boarder', jacket('The boarder · beach blazer', 'sport', [0x9f906e, linen, white, navy],
    { dye: chalk(0x988360, 0xdccaa3, 12, .5), shoe: { last: 'plimsoll', upper: white } })),
  // 5996–6004. He can hardly be wearing the shoes he is asking for.
  phone: ewing('greenwich', jacket('Greenwich · indifferent houseguest', 'vest',
    [0x726545, 0x665041, linen, 0x5f3a37], { bow:true, shoe:{last:'carpet',upper:0x674c37} }),
  { motion:[.079,1.216,.108,-.107,.679] }),
  floor: ewing('exercises', jacket('Liver exercises · rumpled pyjamas', 'shirt', [0xddd8c5, 0xdad5bc, linen, white],
    { dye: chalk(0xddd8c5, 0x86899a, 16), leg: chalk(0xddd8c5, 0x86899a, 9), rumple: 1.59,
      length: 115, shoe: { last: 'carpet', upper: tan } }, s => {
      piping(s, navy, s.hem + .06)
      cuffs(s, linen, navy)
    }), { hair: brushBack([0xa5814f, 0xe7c581], [24, 36, 21, 91, 109], 5, 11, 2.3, 6) }),
  keys: ewing('keys', jacket('Open sports shirt · duck trousers and tennis shoes', 'shirt',
    [0xd8cba8, 0xaeaa96, 0xe5d8b2, 0xded1a8], {
      sleeve: 0xd8cba8, length: 13, clasp: pearl, rumple: 1.04,
      shoe: { last: 'plimsoll', upper: 0xf5edda, edge: 0xe6dccd, sole: 0x907361 },
    }, s => {
      band(s.coat, s.body, .064, .129, 0x6d563e)
      for (const { at } of s.arms) band(s.coat, at, .589, .668, linen, 4, 32)
    })),
}

export const cody = sit('cody', 'Dan Cody', {
  donor: 'henry', study: study([3, -6, 5, -6, 2], [5, 7, -5, 11, 8, 4], [1, -4, -.96, -4, -3, 1],
    [21, 5, -2, 5, 3], [8, -14, 1, -3, -2], [0xcd7658, 0x557188, 54]),
  motion: [.014, .842, .155, -.042, .723],
  hair: brushBack([0x81786f, 0xe6d8c6], [35, 44, 34, 113, 116], 9, -17, .516, 3, .44),
  build: build([[203, 177, 136], [192, 213, 141], [226, 207, 152], [221, 151, 137]],
    [95, 78, 69, 74, 53], [78, 75, 77, 102]),
  finish: f => {
    finishFace(f, { nose: 0xd46f58, rouge: .475 })
    moustache(f, 0x91877c, 0xd5cbbf, -7)
    millinery(f, 'yacht', linen, navy)
  },
})('captain', jacket('Tuolomee · double-breasted officer blue', 'navy', [navy, linen, white, 0x7d302f],
  { lapel: 1.12, clasp: brass, welt: 0x151926, shoe: { last: 'deck', upper: 0xf5e6cf, edge: tan } }, s => {
    watchChain(s)
    for (const { at } of s.arms) for (let i = 0; i < 3; i++) band(s.coat, at, .694 + .038 * i, .714 + .038 * i, brass, 3.3, 32)
  }))

export const sloane = sit('sloane', 'Mr. Sloane', {
  donor: 'gatsby', study: study([-4, 9, -1, 0, 4], [-2, 7, 3, -8, 5, 9], [-1, -3, 1.42, -4, 1, 5],
    [-12, 9, -4, 6, -1], [-5, -14, -1, -1, 3], [0xd7a083, 0x58694c, 40]),
  motion: [-.061, .789, .124, -.066, .705],
  hair: brilliantine([0x3d261c, 0x856653], [32, 47, 27, 89, 108], -19, 5, -6, 21, .159),
  build: build([[171, 146, 118], [157, 146, 108], [189, 161, 117], [195, 127, 109]],
    [75, 60, 57, 59, 44], [46, 62, 58, 94]),
  finish: f => moustache(f, 0x42312b, 0x827165, 3),
})('hunt', jacket('The hunt · bottle green hacking coat', 'riding', [0x344b3d, 0xdecfa7, linen, 0x69302d],
  { boot: 0x281e1b, lapel: .795, clasp: brass, length: 168 }, s => watch(s, true, brass)))

export const horsewoman = sit('horsewoman', 'Mrs. Sloane', {
  donor: 'jordan', study: study([4, 4, 8, -2, 1], [1, 4, -1, -2, -2, -6], [2, 1, -.71, 5, 3, 2],
    [7, -4, 2, 2, 1], [-4, 12, 3, 2, 1], [0xe2a079, 0x6b8b7e, 28]),
  motion: [-.018, 1.114, .097, .163, .69],
  hair: bob([0x4b3024, 0x94663e], -4, 8, 79, 8, 3.138, 'roll'),
  build: build([[175, 131, 126], [136, 123, 96], [168, 154, 112], [179, 119, 94]],
    [69, 55, 53, 49, 39], [42, 58, 54, 74]),
  finish: f => { finishFace(f, { hand: 'gloves', rouge: .48 }); millinery(f, 'felt', 0x56342c, 0x33251d) },
})('habit', frock('Brown riding habit · asymmetric apron skirt', 'habit', [0x6d4132, 0xbd9569, 0x543426],
  [224, 268, 176, 8, 6], { blouse: linen, boot: 0x38221c, hem: a => 61 * sin(a), detail: s => {
    for (const { at, side } of s.arms) button(s.metal, at, -side * 1.43, .953, brass, 6.4, 7)
  } }))

export const michaelis = sit('michaelis', 'Michaelis', {
  donor: 'guest', study: study([-5, 5, 9, 3, 3], [5, 6, 4, 3, 8, 7], [-2, 2, -.87, 4, -1, 3],
    [3, 7, -4, 4, 3], [19, -5, 1, -2, -3], [0xc28a5d, 0x4b2f1e, 27]),
  motion: [.034, 1.011, .127, .026, .684], hair: crop([0x211814, 0x60412d], [45, 55, 43, 111, 123], 12, 2.67, -.231, 8),
  stubble: .449,
  build: build([[178, 147, 126], [163, 135, 119], [195, 181, 128], [203, 134, 119]],
    [81, 66, 54, 68, 44], [67, 63, 65, 91]),
})('coffee', jacket('All-night coffee counter · brown vest and sleeve bands', 'vest',
  [0x835f4b, 0x443834, 0xe3d4b6, 0x542f20],
  { dye: (a, h) => blend(0x785039, 0x91694f, .47 + .246 * cos(23 * a + 5 * h)),
    sleeve: (a, t) => fade(0xdccaae, .94 + .071 * cos(12 * a) - .157 * t),
    clasp: 0xb18658, rumple: 1.284, shoe: { upper: 0x49352b, mud: .319 },
  }, s => {
    for (const { at } of s.arms) band(s.coat, at, .363, .425, 0x6c4431, 4, 32)
    buttons(s, -.374, .298, .529, 3, 0x77533b, 5)
  }))
