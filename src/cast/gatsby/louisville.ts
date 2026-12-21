import { blend, ease, fade, sides, v } from '../fitting/pattern'
import { button, buttons, cuffs, inset, piping, welt } from '../fitting/seams'
import type { Suit } from '../fitting/wardrobe'
import { bob, tendril } from './barber'
import { brass, finishFace, jet, mascara, millinery, pearl, silver } from './details'
import { bracelets, frock, rosette, strand, tier } from './frocks'
import { before, build, sit, study, type Outfit } from './sitting'
import { check, fur, linen, navy, row, white } from './tailoring'

const { sin, cos, PI } = Math

// A light cape has been folded lengthwise and slipped over the left arm.
// Sample the sleeve's own elbow frame; never cross a wrist or grip.
function cape(s: Suit, silk: number, edge: number) {
  const { at } = s.arms[1]
  const point = (u: number, t: number) => {
    const a = -1.54 + t * 2.44 + .13 * sin(3 * PI * u)
    const pin = at(a, .597 + .242 * u, 8 + 16 * sin(5 * PI * u) ** 2 + 7 * t)
    pin.p.y -= .085 * t * t * (1 + .153 * cos(7 * PI * u))
    pin.p.x += .072 * t ** 1.3
    return pin
  }
  s.coat.patch(30, 12, (u, t) => [point(u, t), fade(silk, .846 + .129 * cos(10 * PI * u + t))])
  s.coat.cord(edge, 2.76, t => point(t, 1), 30)
}

// 325, 3855, 5319. A sad line against the animation of her mouth.
// The girl's hair is expressly dark in the parting, bluish when wet at
// Nick's. A warm strand reappears in Pammy's much lighter childhood curls.
const fay = study([1, 5, 4, 3, -2], [4, 5, 1, -6, -2, -3], [2, 3, -.86, 8, 4, 1],
  [-9, -4, 4, -2, 0], [11, 25, 3, -2, 1], [0xf2c5ad, 0x39685f, 23])
const sheen: [number, number] = [0x25171a, 0x875238]
const marcel = bob(sheen, -16, 9, 85, 9, 5.22)
const daisy = sit('daisy', 'Daisy Buchanan', {
  donor: 'daisy', study: fay, motion: [-.018, 1.134, .072, .158, .675], hair: marcel,
  build: build([[171, 132, 111], [129, 116, 92], [162, 149, 105], [169, 104, 88]],
    [62, 51, 41, 45, 33], [35, 47, 49, 66]),
  finish: f => { finishFace(f, { lipstick: .7, rouge: .33 }); mascara(f) },
})
const young = {
  study: before(fay, 18), hair: bob(sheen, 3, 10, 89, 4, 5, 'roll'),
  motion: [-.008, 1.232, .069, .237, .668] as [number, number, number, number, number],
  build: build([[167, 130, 109], [124, 108, 94], [156, 142, 99], [165, 103, 88]],
    [59, 49, 41, 42, 34], [34, 46, 47, 62]),
}

const fayWhite = frock('Louisville · white voile and pintucks', 'tea', [white, 0xeecda8, 0xf6e7d4],
  [228, 294, 205, 18, 10], { waist: .34, detail: s => {
    for (const k of sides) {
      for (let i = 0; i < 4; i++) {
        const d = k * (.29 + .074 * i)
        welt(s.coat, s.body, linen, [[d, .442], [d + .214 * k, .812]], 1.7)
      }
    }
    buttons(s, 0, .481, .766, 4, pearl, 4)
    rosette(s, .893, .379, 0xf6d9c6, pearl)
  } })

// 2919, 2926, 3123. Brass in parallel rows down the same dress seen
// through the rain. The hat is off before she uses the brush upstairs.
const visit = frock('Lilac trees · brass double rows', 'sailor', [0xffeed7, 0xae99b2, 0xe3d7d6],
  [321, 248, 173, 14, 7], {
    waist: .044, hem: a => 9 * sin(4 * a), shine: .314,
    detail: s => {
      for (const k of sides) {
        buttons(s, .356 * k, .215, .67, 5, brass, 9.75, 12)
        buttons(s, .356 * k, -.39, -.038, 4, brass, 9.75, 12)
      }
      bracelets(s, [brass, pearl], 2, 1)
    },
  })

function secondParty(cold: boolean): Outfit {
  return frock(cold ? 'Grey fur collar over silk' : 'Foxtrot · pearl lamé and bright gauze',
    'opera', [0xf2d7bb, 0xd29f64, 0xf3d9c6], [354, 241, 158, 16, 8],
    { skin: cold ? undefined : 0xefbfaa, waist: .061, shine: .581, fold: .78, hem: a => 17 * cos(5 * a),
      detail: s => {
        strand(s, .353, 0xe8c281, 3.46, 33)
        tier(s, s.hem + .159, .337, linen, brass, 13, .105)
        if (cold) fur(s, 0x928d93, .596)
        bracelets(s, [0xd6984a], 1, -1)
      } })
}

function lastLunch(travel = false): Outfit {
  return frock('Late summer · white crepe', 'tunic', [0xfff8ee, 0xe7d5b7, 0xf0e3d3],
    [347, 249, 151, 17, 7], { waist: .067, hem: a => 19 * sin(3 * a + .8), shine: .293, skin: 0xf1c2ac,
      detail: s => {
        rosette(s, .722, .672, 0xfdf7e7, brass, .29)
        for (let j = 0; j < 3; j++) piping(s, 0xe5c695, s.hem + .041 * (j + 2))
        if (travel) cape(s, 0xd8c3be, brass)
      } })
}

export const D = {
  june: daisy('june', frock('Porch · white handkerchief lawn', 'sun', [white, 0xbfc8d0, 0xf5e7d8],
    [308, 267, 183, 21, 11], { hem: a => 34 * sin(4 * a), skin: 0xf0c5a9, waist: .167, detail: s => {
      tier(s, s.hem + .133, .178, 0xfff4e4, pearl, 12, .039)
      strand(s, .247, pearl, 3.6, 33)
    } }), { finish: f => { finishFace(f, { hand: 'bruise', lipstick: .75 }); mascara(f) } }),
  fay: daisy('roadster', fayWhite, young),
  farewell: daisy('farewell', frock('By the fire · white cashmere and silver thread', 'knit',
    [0xf2e7cf, 0x9e9397, 0xebe3d3], [226, 287, 198, 15, 8],
    { waist: .291, boot: 0x724833, detail: s => rosette(s, -.874, .703, 0xd39c84, silver) }),
  { ...young, finish: f => finishFace(f, { rouge: .87, lipstick: .37 }) }),
  bridal: daisy('sauterne', frock('June supper · hand-painted flowers', 'tea',
    [0xf2e5c8, 0xb76b6b, 0xe3ab90], [209, 303, 199, 17, 13],
    { waist: .241, dye: (a, t) => {
      const x = sin(8 * a + 1.4 * sin(13 * t)), y = sin(16 * t + .54 * cos(8 * a))
      const r = x * x + y * y
      const blossom = ease(.56 + .163 * cos(5 * Math.atan2(y, x)), .07, r)
      return blend(0xf2e5c8, r < .11 ? 0xb77f38 : 0xcd8581, blossom)
    }, detail: s => {
      for (const a of [-.53, -.23, .143, .507]) rosette(s, a, .347 + .067 * cos(8 * a), 0xe3a69b, brass, .213)
      for (let i = 0; i < 3; i++) rosette(s, -.838 + .291 * i, -.271 - .149 * i, 0xca7e79, linen)
    } }), { ...young, study: before(fay, 20), hair: bob(sheen, 9, 14, 72, -8, 7, 'roll') }),
  coast: daisy('barbara', frock('On the sand · nautical whites', 'middy', [white, 0x386373, 0x9dbec5],
    [254, 271, 189, 12, 9], { waist: .167, sole: { last: 'deck', upper: linen } }),
  { ...young, study: before(fay, 20, 0xe3b097), hair: bob(sheen, 5, 11, 78, -9, 6, 'roll') }),
  rain: daisy('lavender', visit, {
    hair: tendril(bob([0x201b25, 0x545b76], -16, 7, 83, 7, 3.49), 1, true),
    motion: [-.011, 1.18, .068, .056, .684],
    finish: f => { millinery(f, 'lavender', 0xb99ac4, 0x79548e); finishFace(f, { lipstick: .68 }) },
  }),
  tour: daisy('tour', visit, { finish: f => finishFace(f, { eyes: .21, lipstick: .36, rouge: .417 }) }),
  party: daisy('foxtrot', secondParty(false)),
  collar: daisy('fur', secondParty(true)),
  lunch: daisy('lunch', lastLunch()),
  car: daisy('drive', lastLunch(true), {
    hair: bob(sheen, -16, 7, 81, 6, 3),
    finish: f => { millinery(f, 'gold', 0xceab68, 0x956525); finishFace(f, { lipstick: .62 }) },
  }),
  plaza: daisy('mirror', lastLunch(), { hair: tendril(marcel, -1, false), motion: [.041, 1.071, .067, -.096, .677],
    finish: f => finishFace(f, { eyes: .367, rouge: .442, lipstick: .43 }) }),
}

// 395, 650, 1746, 4764 and 6295 all need to be readable at once:
// wan, disdainful grey eyes, autumn hair, hard brown arms, shoulders back.
const baker = study([-3, 9, 7, -4, 1], [6, 6, 5, -6, 4, 6], [-2, -2, 2.17, -3, -2, 3],
  [-13, 6, -1, 2, 1], [-3, -11, -1, -3, -2], [0xbe895e, 0x79848a, 21])
const gold: [number, number] = [0x966121, 0xffd271]
const jordan = sit('jordan', 'Jordan Baker', {
  donor: 'jordan', study: baker, hair: bob(gold, 21, 7, 76, -12, 2.373, 'blunt'),
  motion: [-.052, .904, .089, -.014, .674],
  build: build([[161, 124, 98], [126, 109, 91], [158, 131, 108], [182, 111, 99]],
    [64, 51, 42, 44, 32], [37, 52, 49, 68]),
})

function golf(overseas: boolean, onKnee = false): Outfit {
  const skirt = overseas ? check(0x3f4546, 0x6e8568, 0xa14833, 9) : check(0x72563c, 0x467269, 0xcda661, 11)
  return frock(overseas ? 'English cleats · Louisville plaid' : 'Links · cocoa leather and cashmere', 'knit',
    [0x5f6746, 0x50361e, 0x805736], [overseas ? 268 : 377, overseas ? 264 : 235, 171, 17, 5],
    { dye: (a, h) => h > .225 ? fade(linen, .94 + .075 * cos(a * 34)) :
      typeof skirt === 'function' ? skirt(a, h, 0) : skirt, sleeve: linen, waist: .233, silk: 0x76573c,
    sole: { last: 'plimsoll', upper: 0x80503a, edge: linen, sole: 0x282028 },
    detail: s => {
      for (const k of sides) {
        const joint = k > 0 ? 'footL' : 'footR'
        for (const x of [-.024, 0, .024]) for (const z of [.017, .083, .119]) {
          const p = s.f.p[joint].clone().add(v(x, 0, z))
          p.y = .001
          s.shoes.stud({ bind: joint, p }, v(0, -1, 0), 5.1, jet, 3)
        }
      }
      if (!onKnee) return
      // Fingerless glove laid over the knee. It follows the seated folds,
      // leaving the right hand free for the last handshake.
      const glove = 0x986545
      const h = s.hem + .239
      inset(s.coat, s.body, glove, [[.205, h], [.256, h + .196]], [[.57, h], [.611, h + .195]], 9, 12, 10)
      for (let i = 0; i < 4; i++) {
        const a = .206 + i * .093
        inset(s.coat, s.body, glove, [[a, h - .062], [a + .012, h + .019]],
          [[a + .068, h - .066], [a + .091, h + .021]], 10, 3, 4)
      }
      button(s.coat, s.body, .424, h + .161, brass, 5, 14)
    } })
}

const sportingWhite = (travel: boolean) => frock('Sleeveless lines · white linen', 'chemise',
  [0xf6f5ed, 0x879ca9, 0xe2e7e5], [379, 212, 149, 13, 6],
  { skin: 0xc08d5c, waist: .037, pleat: 1.87, shine: .139, detail: s => {
    row(s, .058, silver, 2.41, 8)
    for (const h of [.042, .099]) piping(s, 0xa4b6c2, s.hem + h)
    if (travel) cape(s, 0xa8bbbf, navy)
  } })

export const J = {
  june: jordan('june', frock('Divan · fine white tennis pique', 'sailor', [0xfdfbf1, 0xc4cdca, 0xf2eddd],
    [319, 232, 167, 14, 8], { waist: .089, pleat: 2.33, hem: a => 13 * cos(3 * a), skin: 0xc28b59,
      sole: { upper: 0xc4c0a9 }, detail: s => bracelets(s, [silver], 1, 1) })),
  night: jordan('garden', frock('Evening · straight ivory with a gold drop', 'chemise',
    [0xefdfbb, 0xc1944c, 0xd7aa5a], [363, 222, 151, 12, 6],
    { skin: 0xc28b59, waist: .019, shine: .548, detail: s => { strand(s, .494, brass); bracelets(s, [brass, jet], 2, 1) } })),
  roadster: jordan('school', golf(true), { study: before(baker, 16, 0xd6a976),
    hair: bob(gold, 8, 10, 93, 4, 3, 'roll'), motion: [-.011, 1.136, .098, .208, .68] }),
  bridal: jordan('bridesmaid', frock('Bridesmaid · peach ribbon and shell pink', 'tea',
    [0xe1a992, 0xf8d6be, 0xb56e65], [243, 269, 177, 18, 9],
    { waist: .267, detail: s => { rosette(s, -.768, .718, linen, pearl); cuffs(s, 0xffdfc7) } }),
  { study: before(baker, 18), hair: bob(gold, 5, 12, 77, 6, 6, 'roll') }),
  coast: jordan('barbara', frock('Santa Barbara · striped middy and deck shoes', 'middy',
    [0xe6d7c4, 0xbb9262, navy], [264, 245, 148, 14, 6],
    { waist: .219, sole: { last: 'deck', upper: white }, detail: s => bracelets(s, [brass], 1, 1) }),
  { study: before(baker, 18), hair: bob(gold, 12, 10, 88, 6, 5.2, 'roll') }),
  plaza: jordan('tea', frock('Palm Court · almond and deep green crepe', 'walking',
    [0x3e6156, 0x304237, 0xab6934], [324, 235, 136, 10, 7], { blouse: linen, waist: .124, pleat: 1.7,
      detail: s => { buttons(s, -.728, -.47, -.016, 4, brass, 6); bracelets(s, [brass], 1) } })),
  white: jordan('lunch', sportingWhite(false), { finish: f => finishFace(f, { hand: 'powder' }) }),
  silver: jordan('road', sportingWhite(true), { hair: bob(gold, 21, 5, 72, -12, 1.84, 'blunt'),
    finish: f => { finishFace(f, { hand: 'powder' }); millinery(f, 'silver', 0xc4cfce, 0x777988) } }),
  warwick: jordan('warwick', golf(false)),
  links: jordan('links', golf(false, true), { motion: [-.061, .846, .097, -.053, .688] }),
}
