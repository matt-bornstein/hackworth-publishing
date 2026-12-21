import { bell, blend, fade, sides } from '../fitting/pattern'
import { band, button, cuffs, inset, pocket, welt } from '../fitting/seams'
import { brilliantine, brushBack } from './barber'
import { brass, finishFace, jet, pearl, silver } from './details'
import { before, build, sit, study } from './sitting'
import { chalk, check, fur, jacket, linen, navy, patent, tan, watch, watchChain, white } from './tailoring'

// 122, 534, 4813. Resemblance to a rather stern oil portrait, not a rose.
const carraway = study([3, 8, -4, 4, 2], [-3, 3, 2, -4, 3, 8], [-1, -3, -.83, -3, 3, 1],
  [-5, 7, -3, 4, -2], [-6, -12, 0, -1, 2], [0xe1af8c, 0x66704c, 30])
const auburn: [number, number] = [0x38201c, 0x8c5840]
const nick = sit('nick', 'Nick Carraway', {
  donor: 'nick', study: carraway, hair: brilliantine(auburn, [37, 49, 44, 97, 114], 14, 8, 6, 16, 0, .83),
  motion: [.031, .971, .116, .032, .682],
  build: build([[175, 147, 119], [158, 141, 122], [184, 163, 132], [198, 131, 114]],
    [75, 65, 58, 56, 43], [73, 68, 66, 89]),
})

const office = jacket('Probity Trust · grey chalkstripe', 'sack', [0x455063, 0x455063, linen, 0x86393b],
  { dye: chalk(0x455063, 0xb9b4a3, 18, .171), leg: chalk(0x455063, 0xb9b4a3, 9, .116), length: 103 },
  s => { watch(s, true, silver); button(s.metal, s.body, -.009, .617, silver, 3.7, 22) })
const sleepless = jacket('Hasty dressing · tarnished pin and frayed cuffs', 'vest',
  [0x55535a, 0x494751, 0xeee3c8, 0x916055],
  { split: .552, rumple: 1.49, dye: chalk(0x55535a, 0xaca797, 17), shoe: { upper: 0x543829 } },
  s => {
    watch(s, true, silver)
    for (const { at } of s.arms) band(s.coat, at, .423, .454, 0x9e6341, 3, 32)
  })

export const N = {
  west: nick('summer', jacket('The bungalow · unbleached linen', 'sport', [linen, 0x9c927e, white, 0x496045],
    { length: 97, clasp: 0x6a4629, lapel: .79, shoe: { upper: 0x734330 } }, s => watch(s, true, silver))),
  supper: nick('east', jacket('Dinner across the bay · soft blue serge', 'lounge',
    [0x2c3c53, 0xb2a996, linen, 0x754042], { length: 89, width: .119, clasp: 0x534434, bow: true },
    s => watch(s, true, silver))),
  sunday: nick('sunday', jacket('Summer Sunday · herringbone and straw linen', 'sack',
    [0x977856, 0x675241, white, 0x593643],
    { dye: check(0x967858, 0xaa926c, 0x65543f, 12), width: .128, length: 132, lapel: 1.01 },
    s => watch(s, true, silver))),
  station: nick('station', jacket('The lower level · loosened waistcoat', 'vest',
    [0x977856, 0x675241, white, 0x593643], { width: .147, rumple: 1.84 }, s => watch(s, true, silver)),
  { motion: [.078, .74, .136, -.025, .696], stubble: .39,
    hair: brilliantine(auburn, [37, 49, 44, 97, 114], 14, 11, 9, 14, 0, 3.73) }),
  flannel: nick('first-party', jacket('First invitation · white flannels', 'sack', [white, white, linen, 0x603449],
    { lapel: .878, width: .118, length: 93, clasp: 0x975836, shoe: { upper: 0xdaaf78, edge: 0x8a583c } },
    s => { watch(s, true, silver); welt(s.coat, s.body, 0x975836, [[-.083, .652], [.073, .668]], 2, 22) })),
  bonds: nick('bonds', office),
  driving: nick('warwick', jacket('Warwick · belted golfing Norfolk', 'sport', [0x7d684d, 0xc9af8b, linen, navy],
    { dye: check(0x604d40, 0xc1ab82, 0x453928, 11), gusset: 8, length: 129, shoe: { last: 'deck', upper: tan } },
    s => { band(s.coat, s.body, .261, .338, 0x866249, 7); watch(s, true, silver) })),
  tea: nick('at-home', jacket('A small tea · loden waistcoat', 'vest', [0x657166, 0x615950, linen, navy],
    { split: .51, rumple: .939, bow: true }, s => watch(s, true, silver))),
  second: nick('second-party', jacket('Second invitation · silk-faced dinner coat', 'dinner',
    [navy, navy, white, jet], { length: 84, clasp: silver, facing: 0x1c2431, lapel: .848 }, s => watch(s, true, silver))),
  hot: nick('train', jacket('The last hot day · pale tropical worsted', 'sack', [0xd6caae, 0xcdbea8, white, 0x4a6972],
    { dye: (a, h) => blend(0xd6caae, 0x997662, .319 * bell(h, .779, .136) * Math.sin(a) ** 6),
      rumple: 1.24, shoe: { upper: 0x77513b }, length: 72, lapel: .68 }, s => watch(s, true, silver))),
  dawn: nick('dawn', sleepless, { stubble: .38, finish: f => finishFace(f, { eyes: .347 }),
    hair: brilliantine(auburn, [37, 49, 44, 97, 114], 14, 11, 9, 14, 0, 2.58), motion: [.057, .819, .109, -.066, .693] }),
  calls: nick('letters', office, { finish: f => finishFace(f, { eyes: .259 }), motion: [.043, .966, .114, -.068, .686] }),
  black: nick('funeral', jacket('Changed for the funeral · plain black wool', 'lounge', [0x292834, 0x25242c, white, jet],
    { lapel: .867, clasp: jet, welt: 0x1b1b20, wet: true, shoe: { upper: patent, mud: .314 } },
    s => { watch(s, true, silver); band(s.coat, s.arms[1].at, .29, .381, jet) }),
  { motion: [.046, .872, .127, -.093, .688] }),
  winter: nick('college', jacket('Home for Christmas · university overcoat', 'ulster',
    [0x434b5a, 0x413f37, linen, 0x283456], { dye: check(0x383b47, 0x5d6973, navy, 9), length: 373,
      facing: 0x353c44, shoe: { last: 'chelsea' } },
    s => fur(s, 0x523d2d, .761)), {
    study: before(carraway, 19, 0xe9b99e), hair: brilliantine(auburn, [49, 55, 53, 98, 119], 11, 14, 15, 19),
    motion: [.013, 1.178, .098, .197, .709], finish: f => finishFace(f, { hand: 'gloves', rouge: .487 }),
  }),
  october: nick('leaving', jacket('October · brown tweed travelling coat', 'reefer', [0x604a41, 0x483f3c, linen, navy],
    { dye: check(0x634c3d, 0x493938, 0x997c55, 13), length: 132, rumple: .851,
      facing: 0x564031, shoe: { last: 'chelsea', upper: 0x39241e } }, s => watch(s, true, silver)),
  { motion: [.048, .936, .124, -.054, .694] }),
}

// Nick has his father's slanted nose and restrained smile, not the Gatz
// patriarch's angular beard or his son's over-eager eyes.
export const senior = sit('carraway', 'Nick’s father', {
  donor: 'henry',
  study: study([6, 3, -2, 5, 3], [1, 1, -2, 4, 4, 9], [-1, -4, -.59, -3, 4, -1],
    [-2, 7, -4, 6, -2], [-9, -11, 0, -2, 2], [0xdaaa86, 0x516344, 56]),
  motion: [.021, .829, .136, .004, .681],
  hair: brilliantine([0x58463a, 0xb4ab9d], [28, 44, 34, 102, 112], 16, 6, 2, 21, .64),
  build: build([[185, 165, 129], [182, 187, 136], [197, 184, 145], [197, 143, 118]],
    [82, 70, 64, 66, 48], [78, 72, 71, 98]),
})('hardware', jacket('Hardware wholesaler · worsted and watch chain', 'vest',
  [0x6c5e52, 0x413934, 0xd4c1a1, 0x452e2a], { dye: chalk(0x5a4b45, 0x988368), split: .527, clasp: brass },
  s => watchChain(s)))

const straw: [number, number] = [0x976733, 0xf6d584]
const buchanan = study([5, -5, 8, -5, 4], [7, 6, -1, 12, 8, -4], [3, 2, 1.86, 6, -4, 3],
  [17, -4, 1, -2, 3], [11, -22, -2, -4, 3], [0xd69c74, 0x4a7790, 30])
const tom = sit('tom', 'Tom Buchanan', {
  donor: 'tom', study: buchanan, hair: brushBack(straw, [41, 47, 39, 97, 111], 10, 19, .347, 3),
  motion: [.053, 1.115, .169, -.017, .734], finish: f => finishFace(f, { hand: 'broad' }),
  build: build([[195, 164, 133], [176, 165, 129], [232, 206, 157], [235, 158, 138]],
    [95, 85, 69, 74, 54], [83, 84, 74, 108]),
})

export const T = {
  wedding: tom('wedding', jacket('Louisville · formal black tails', 'tails', [jet, jet, white, white],
    { split: .282, lapel: 1.147, clasp: pearl, welt: 0x484244, shoe: { upper: patent, size: 1.041 } },
    s => watchChain(s)), { study: before(buchanan, 27), hair: brilliantine(straw, [47, 54, 44, 99, 113], 18, 10, 8, 13) }),
  riding: tom('polo', jacket('Polo · hacking coat, breeches and laced tops', 'riding',
    [0xc4ae87, 0xe7d6b4, linen, 0x722e2b], { clasp: 0x61401e, lapel: .988, boot: 0x402217, rumple: .55 },
    s => {
      for (const { at } of s.legs) {
        inset(s.trousers, at, 0xa0693b, [[-2.115, .405], [-2.071, .587]], [[-1.142, .399], [-1.044, .57]], 2, 8, 12)
      }
      cuffs(s, 0x825d37, 0xb19361, .064)
    }), { build: build([[196, 155, 131], [174, 159, 126], [231, 202, 156], [235, 151, 133]],
    [92, 82, 65, 72, 55], [51, 66, 62, 107]) }),
  city: tom('city', jacket('The city · patent shoes and bright shirtfront', 'reefer',
    [0x383640, 0x3c3b49, white, 0x8a3735], { shoe: { upper: patent }, clasp: jet, lapel: 1.09, length: 111 },
    s => { watch(s, false); s.f.face.material.roughness = .486 })),
  coast: tom('ventura', jacket('Santa Barbara · beach flannel blazer', 'sport', [linen, 0xdbcdac, white, 0x6c4e36],
    { length: 76, shoe: { last: 'deck', upper: 0xe6d4ab, edge: tan } },
    s => pocket(s, -.91, .651, .463, .141, linen, linen, brass)), {
    study: before(buchanan, 27, 0xe3a274), hair: brilliantine(straw, [47, 54, 44, 99, 113], 18, 10, 8, 13),
  }),
  dress: tom('evening', jacket('The polo player · dinner jacket', 'dinner', [0x222430, 0x1e202b, white, jet],
    { split: .28, lapel: 1.112, length: 82, facing: jet, double: true, clasp: silver, shoe: { size: 1.056 } },
    s => { for (const { at, side } of s.arms) button(s.metal, at, -side * 1.53, .967, silver, 8, 9) })),
  heat: tom('lunch', jacket('The hot drive · thin summer suit', 'sack', [0xbda580, 0xa69275, white, 0x84322c],
    { clasp: 0x69412d, length: 99, width: .131, lapel: 1.122, dye: (a, h) =>
      fade(0xbda580, .97 - .138 * Math.sin(a) ** 4 * bell(h, .68, .186)),
    }, s => watch(s, false)), { finish: f => finishFace(f, { hand: 'broad', rouge: .35 }) }),
  october: tom('october', jacket('Fifth Avenue · camel hair and dark piping', 'ulster', [0x986942, 0x574d44, linen, 0x593a37],
    { clasp: 0x4f2e1c, length: 514, lapel: 1.231, facing: 0x865638, shoe: { upper: 0x49251a } },
    s => {
      for (const k of sides) welt(s.coat, s.body, 0x6c422a, [[k * .658, .09], [k * 1.242, .141]], 3.04)
    }), { motion: [.074, 1.079, .17, -.033, .755] }),
}
