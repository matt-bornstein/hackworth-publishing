import { stitch } from '../../amontillado/loom'
import { bell, blend, ease, fade, mix, Piece, sides, tau, type Dye, type Field } from '../../fitting/pattern'
import { band, button, inset, placket, pocket, revers, roll, welt } from '../../fitting/seams'
import type { Suit } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { bow, brass, braid, breeze, eyelets, fasten, finishSuit, flax, garment, milk, needle, pewter, yarn } from './atelier'
import { shoes, type Last } from './cobbler'
import { rolled } from './hands'
import { eight, headwear } from './millinery'
import { bandolier, coil, dial, gauntlets, patches, tally } from './rigging'
import { apron, cinch, collar, cuff, hose, pattern, seams } from './sewing'
import type { Fitting, Pirate } from './studies'

const { abs, cos, sin, PI } = Math

type Order = [
  cloth: number, lining: number, facing: number, legs: number, leather: number,
  edge: number, length: number, turn: number, last: Last,
]
const rollCall: Record<Pirate, Order> = {
  cecco:     [0x723434, 0xc8b895, 0x244e67, 0x4b3831, 0x553324, 0xcd9956, 64, -.44, 'sea'],
  giant:     [0xdcceb1, 0xbd8655, 0x354e58, 0x303847, 0x47291e, 0x81614a, 72, .71, 'sea'],
  bill:      [0x37455a, 0xbc8151, 0x792d24, 0x6b503b, 0x322620, 0x997147, 82, .59, 'sea'],
  cookson:   [0x9c8161, 0x776552, 0x6a3b2a, 0x553e33, 0x502f20, 0x885433, 144, -.63, 'buckle'],
  starkey:   [0x263d3a, 0x856049, 0x51413b, 0x3c3935, 0x292126, 0xb28852, 172, -.31, 'buckle'],
  skylights: [0x48453f, 0x736451, 0x9b6638, 0x72614e, 0x372821, 0x805535, 119, .41, 'sea'],
  noodler:   [0x5c443e, 0x887056, 0x344856, 0x443c32, 0x653923, 0xa47948, 96, -.29, 'sea'],
  mullins:   [0x2c3347, 0x523535, 0x5e3039, 0x47372e, 0x36221d, 0x946035, 183, -.56, 'sea'],
  alf:       [0x3f5349, 0xc8a876, 0x703f2e, 0x564337, 0x48332d, 0xad744a, 37, .64, 'hide'],
  scourie:   [0x732d2a, 0x3e4d4b, 0x746048, 0x473d3d, 0x452822, 0x865135, 88, .34, 'sea'],
  turley:    [0xb9a180, 0x6f4633, 0x475249, 0x614436, 0x4d3026, 0x875d3c, 41, -.31, 'hide'],
  foggerty:  [0x555763, 0x944c39, 0x332f32, 0x443e41, 0x3b2826, 0xa98151, 137, .54, 'buckle'],
  teynte:    [0x443541, 0x686052, 0x803525, 0x534c41, 0x35241b, 0xa68055, 104, -.17, 'sea'],
}

// Cut the skirts as two lined, working pieces. A back vent parts on
// every step. At the side a box pleat falls from the stay button. Left
// and right share fold targets with the upper coat during a seated cue.
function tails(s: Suit, cloth: Dye, inner: Dye, edge: Dye, length: number) {
  const skirts = new Piece(), stitches = new Piece()
  for (const side of sides) {
    const at = (u: number, t: number, rise = 0) => {
      const a = side * mix(.69 + t * .946, PI - .043 * t, u)
      const pleat = bell(u, .407, .197) * sin(a * 13 + t)
      const drape = (32 + 12 * pleat + 3.7 * sin(19 * u - 5 * t)) * t
      const h = mix(.169, -length + .13 * (u - .81) ** 2, t)
      const p = s.body(a, h, 5.3 + drape + rise)
      p.p.z -= .018 * t ** 2
      return p
    }
    for (const depth of [0, -3.6]) skirts.patch(32, 41, (u, t) =>
      [at(u, t, depth), fade(depth ? inner : cloth, .87 + .081 * cos(28 * u + 4 * t))])
    for (const u of [0, 1]) {
      skirts.patch(2, 41, (v, t) => [at(u, t, -3.6 * v), inner])
      stitches.cord(edge, 1.86, t => at(u, t), 45)
      needle(stitches, edge, 52, (t, d) => at(u ? .989 : .011, t, d))
    }
    skirts.patch(32, 2, (u, v) => [at(u, 1, -3.6 * v), inner])
    stitches.cord(edge, 1.84, u => at(u, 1), 37)
    for (const u of [.367, .449]) stitches.cord(fade(cloth, 1.51), 1.45, t => at(u, t), 46, 5)
    button(stitches, s.body, side * 2.448, .141, brass, 9.39, 7.3)
  }
  const wool = garment(s, 'Box-pleated coat skirts', skirts, yarn(s.f, 'cloth', .59), 'Fabric')
  const thread = garment(s, 'Side stays and vent braid', stitches, yarn(s.f, 'satin', .3), 'Fabric')
  for (const piece of [wool, thread]) breeze(piece, (p, forward) => {
    const low = ease(s.f.p.hips.y + .059, s.f.p.hips.y - .42, p.y)
    if (forward) {
      p.z -= .092 * low
      p.y += .041 * low
    } else p.x += low * .063
  })
}

function frock(s: Suit, id: Pirate, cloth: Dye, facing: Dye, edge: Dye) {
  const braids = new Piece(), fastenings = new Piece()
  const officer = id === 'starkey', open = id === 'teynte'
  for (const side of sides) {
    const turned: Field = (x, t, lift = 0) => {
      const h = .012 + t * .874
      const slope = .307 + .173 * bell(h, .051, .219) + .214 * ease(.641, .85, h)
      return s.body(side * (slope + x * (.319 - h * .16)), h, 8 + lift + 3.61 * sin(PI * x))
    }
    braids.patch(12, 46, (u, t) => [turned(u, t), fade(facing, .78 + .184 * sin(PI * u))])
    for (const u of [0, 1]) {
      braids.patch(2, 46, (v, t) => [turned(u, t, -11 * v), fade(cloth, .71)])
      braids.cord(edge, 1.89, t => turned(u, t), 51)
      needle(braids, fade(edge, .73), 72, (t, d) => turned(u ? .87 : .13, t, d))
    }
    for (let i = 0; i < (officer ? 11 : 8); i++) {
      const h = .031 + i * (officer ? .073 : .097)
      button(fastenings, turned, .488, h, officer ? brass : pewter, open ? 4.7 : 6.86, 3.61)
      for (const k of sides) braids.cord(edge, .8, t =>
        turned(.21 + .6 * t, h + k * .012 * sin(PI * t), 1.5), 8, 5)
    }
    if (!open) pocket(s, side * .97, .269, .694, .173, fade(cloth, .89), facing, brass, .034 * side)
  }
  garment(s, 'Sea coat · turned foreparts', braids, yarn(s.f, officer ? 'damask' : 'cloth', .51), 'Fabric')
  garment(s, 'Sea coat · cast button rows', fastenings, yarn(s.f, 'filigree'), 'Jewels')
  revers(s, milk, cloth, officer ? .467 : .527, open ? .727 : .849, edge)
  tails(s, cloth, facing, fade(edge, .66), officer ? .792 : open ? .53 : .647)
}

function smock(s: Suit, cloth: Dye, lining: Dye, stroke: Dye) {
  const face = new Piece(), stitch = new Piece()
  for (const k of sides) {
    const run = (a: number, h: number) => k * (.89 - .56 * sin(h * 2.8)) + a
    const front: Field = (u, t, lift = 0) => {
      const a = run(0, t) + k * (.414 * u - .33 * t)
      return s.body(a, .119 + .851 * t, lift + 5.1 + 3.31 * sin(PI * u))
    }
    face.patch(12, 44, (u, t) => [front(u, t), blend(cloth, lining, .31 + .21 * cos(7 * u))])
    for (const u of [0, 1]) {
      face.patch(2, 44, (x, t) => [front(u, t, -8 * x), fade(cloth, .73)])
      stitch.cord(stroke, 1.62, t => front(u, t), 47)
      needle(stitch, flax, 37, (t, lift) => front(u ? .947 : .053, t, lift))
    }
  }
  garment(s, 'Sloping smock facings', face, yarn(s.f, 'cloth', .77), 'Fabric')
  garment(s, 'Doubled smock thread', stitch, yarn(s.f, 'satin', .58), 'Fabric')
}

function sash(s: Suit, facing: Dye, lining: Dye, side: number) {
  const belt = new Piece()
  braid(belt, s.body, .086, .138, lining, facing, 72, 10)
  for (let j = 0; j < 3; j++) belt.patch(72, 7, (u, t) => {
    const a = u * tau, h = .093 + .035 * j + t * .066 + .015 * sin(3 * a + j)
    return [s.body(a, h, 13 + 2.69 * j + 4.3 * sin(PI * t)), fade(facing, .79 + .21 * sin(PI * t))]
  })
  garment(s, 'Double-wound sash', belt, yarn(s.f, 'satin', .61), 'Fabric')
  bow(s, 'Loose sash ends', .92 * side, .184, .26, .361, facing, lining, 18)
}

function sailmaker(s: Suit, facing: Dye, edge: Dye) {
  const palm = new Piece(), brasswork = new Piece()
  const wrist = s.arms[0].at
  braid(palm, wrist, .772, .183, facing, edge, 51, 14)
  for (let i = 0; i < 4; i++) {
    const a = .691 + i * .185
    welt(palm, wrist, edge, [[a, .781], [a, .944]], 1.34, 19)
    const tip = wrist(a, .751, 17)
    brasswork.cord(pewter, .83, t => wrist(a, .671 + .15 * t, 18.34), 14, 5)
    brasswork.stud(tip, wrist(a, .751, 21).p.sub(tip.p), 3.17, brass, 1.39, true)
  }
  inset(palm, wrist, facing, [[.549, .754], [.61, .96]], [[1.471, .754], [1.416, .96]], 21, 13, 11, 2.48)
  stitch(s.f, 'Sailmaker’s palm', palm, yarn(s.f, 'calf', .45))
  stitch(s.f, 'Sail needles', brasswork, yarn(s.f, 'filigree'))
}

export function deck(f: PortraitFit, fitting: Fitting, id: Pirate) {
  const [cloth, lining, facing, legs, leather, edge, length, turn, last] = rollCall[id]
  const short = id === 'cecco' || id === 'bill'
  const dress = id === 'starkey' || id === 'mullins' || id === 'teynte' || id === 'foggerty'
  const boot = last === 'sea', cook = id === 'cookson', plaid = id === 'scourie'
  const s = pattern(f, fitting, {
    name: fitting.sitter.name + (dress ? ' · sea coat' : ' · work slops'),
    length, crumple: short ? .56 : dress ? .78 : 1.147,
    fall: cook ? [429, 241, 173, 9, 6.18] : undefined,
    neck: [short ? 82 : 79, 73, dress ? 17 : 8],
    hemline: a => 24 * cos(a + turn) - (dress ? 42 : 7) * sin(3 * a) - 12.4 * sin(a * 6 + turn),
    dye(a, h) {
      const rub = .174 * bell(abs(a), 1.21, .28) * bell(h, .214, .158)
      const sun = .047 * sin(8 * a + 33 * h) + .063 * cos(11 * a - 7 * h)
      const fold = plaid ? .482 * cos(12 * a) ** 8 + .38 * sin(26 * h + .17 * sin(5 * a)) ** 4 :
        id === 'turley' ? .43 * cos(34 * h) ** 8 : 0
      return blend(fade(cloth, .913 + sun), lining, .027 + fold + rub)
    },
    sleeve: (a, h) => {
      if (short || cook) return blend(milk, lining, .24)
      if (id === 'alf' || id === 'turley') return blend(cloth, lining, .51 * sin(43 * h + .31 * cos(5 * a)) ** 6)
      return blend(cloth, lining, .21 * bell(h, .59, .11) * (.6 + .36 * sin(13 * a)))
    },
    pants: (a, h) => {
      if (h < (boot ? .36 : .41)) return fade(boot ? leather : lining, .92 + .074 * sin(11 * a + h * 4))
      return fade(legs, .87 + .044 * cos(a * 11) + .067 * sin(7 * a - h * 31))
    },
    knee: (a, h) => (7.46 + 3.46 * cos(11 * a + h * 4)) * bell(h, boot ? .45 : .49, .079),
  })
  if (dress) {
    frock(s, id, cloth, lining, edge)
    if (id === 'starkey') {
      collar(s, milk, 0xe3cfab, .092, 21)
      bow(s, 'Usher’s stock', 0, .907, .241, .241, milk, flax, 23)
      tally(s, false)
      if (fitting.look !== 'bare') headwear(f, fitting, 'tar', 0x27292a, 0x44332a, 0)
    } else if (id === 'teynte') {
      tally(s, true)
      band(s.coat, s.body, .898, .991, facing, 8.73)
      headwear(f, fitting, 'watch', cloth, lining, .23)
    } else if (id === 'mullins') {
      roll(s, facing, 21, 13, 5)
      bandolier(s, leather, edge, 1, .179)
    } else {
      dial(s, true)
      bow(s, 'Silk neckcloth', -.044, .887, .42, .147, facing, lining, 18)
      headwear(f, fitting, 'storm', cloth, facing, turn)
    }
  } else {
    if (!cook) smock(s, cloth, lining, edge)
    if (id === 'cecco') {
      eyelets(s, .138, .359, .779, 6, flax, brass)
      sash(s, facing, edge, -1)
      eight(f)
    } else if (id === 'bill') {
      placket(s, lining, .121, .21, .837)
      fasten(s, .121, .293, .801, 6, brass)
      cinch(s, .134, .137, leather, brass, -.146)
      headwear(f, fitting, 'kerchief', facing, lining, turn)
    } else if (id === 'giant') {
      eyelets(s, .102, .586, .923, 5, leather, brass)
      coil(s, true)
      cinch(s, .17, .122, leather, brass, -.339)
      bow(s, 'Cobalt neckerchief', -.297, .907, .281, .226, facing, lining, 19)
    } else if (cook) {
      placket(s, lining, 0, .25, .93)
      fasten(s, 0, .453, .886, 6, 0x70402a)
      apron(s, 0xd5b992, 0xa78761, false)
      bow(s, 'Canvas apron strings', PI, .292, .38, .452, lining, flax, 21)
      headwear(f, fitting, 'kerchief', 0xa98e69, 0x77513a, turn)
    } else if (id === 'skylights') {
      roll(s, lining, 19, 15, 5)
      fasten(s, -.083, .268, .781, 8, 0x68503e, 7.86)
      dial(s, false)
      cinch(s, .156, .096, leather, pewter, .217)
      headwear(f, fitting, 'storm', 0x3f3b34, facing, -.9)
    } else if (id === 'noodler') {
      gauntlets(s, leather, edge)
      eyelets(s, .094, .342, .866, 9, flax, pewter)
      bow(s, 'Twisted neck cloth', .271, .893, .339, .319, facing, edge, 16)
      sash(s, facing, lining, 1)
    } else if (id === 'alf') {
      sailmaker(s, leather, edge)
      coil(s, false)
      placket(s, lining, .028, .16, .931)
      fasten(s, .028, .239, .882, 7, pewter)
      headwear(f, fitting, 'watch', facing, 0x704437, turn)
      cinch(s, .096, .081, leather, brass, -.133)
    } else if (id === 'scourie') {
      bandolier(s, leather, edge, -1, .242)
      roll(s, lining, 12, 13, 4)
      fasten(s, .111, .253, .841, 7, brass)
      sash(s, facing, lining, 1)
    } else {
      patches(s, lining, facing, true)
      collar(s, lining, edge, .086, 14)
      eyelets(s, .115, .535, .831, 7, flax, brass)
      cinch(s, .157, .101, leather, pewter, -.21)
      headwear(f, fitting, 'sailor', facing, leather, turn)
    }
  }
  if (!short && id !== 'noodler') cuff(s, dress ? facing : lining, edge, dress ? brass : pewter, dress ? .166 : .097, 8.8)
  if (!cook) hose(s, boot ? leather : facing, edge, boot)
  seams(s, fade(lining, 1.17), fade(cloth, .71), short)
  shoes(s, fitting, last, leather, edge)
  finishSuit(s, short ? 'calf' : 'cloth', short ? .43 : .71, 'calf', cook)
  if (short) rolled(s, fitting)
}
