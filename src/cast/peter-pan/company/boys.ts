import { seed } from '../../amontillado/dermis/plate'
import { stitch } from '../../amontillado/loom'
import { bell, blend, ease, fade, mix, Piece, sides, tau, v, type Field } from '../../fitting/pattern'
import { band, button, piping, placket, pocket, revers, roll, tie, welt } from '../../fitting/seams'
import type { Suit, Top } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { bead, bow, braid, brass, eyelets, fasten, filaments, finishSuit, flax, garment,
  mark, milk, pewter, yarn } from './atelier'
import { shoes } from './cobbler'
import { headwear } from './millinery'
import { cinch, collar, cuff, hose, patches, pattern, seams } from './sewing'
import { boys, type Boy, type Fitting } from './studies'

const { abs, cos, PI, sin } = Math

// The twins' cap bindings and the little repair run in opposite directions.
// No animal masks, no imitation of Peter's leaves and (3:141) no pockets.
type Chest = [
  underfur: number, guard: number, binding: number, wool: number, cuff: number,
  allowance: number, closure: number, hem: number, flannel: number, slops: number, coat: number,
]
const box: Record<Boy, Chest> = {
  tootles:  [0x503827, 0xaa7951, 0x58706d, 0x735440, 0x544139, 24, -.33, 132, 0xe7e2cb, 0x374d57, 0x464348],
  nibs:     [0x402c26, 0x825f48, 0x905031, 0x453c36, 0x715238, 21, .37, 83, 0xeee6d2, 0x8b3d26, 0x304456],
  slightly: [0x815636, 0xbd956a, 0x46586c, 0x504132, 0x5e4132, 24, .04, 74, 0xd7e3e0, 0x456054, 0x363945],
  curly:    [0x3d3129, 0x9d7a59, 0xb36d34, 0x71553e, 0x594339, 29, -.48, 108, 0xf2e7d2, 0x835335, 0x48493d],
  twin1:    [0x654531, 0xae855a, 0x435448, 0x554433, 0x513c32, 23, -.21, 121, 0xe9dcc9, 0x395064, 0x35403d],
  twin2:    [0x654531, 0xae855a, 0x804e3c, 0x4f3d31, 0x513c32, 26, .21, 124, 0xe9dcc9, 0x395064, 0x474042],
}

// Direct a coat of guard hairs in shingled rows down each pelt. The
// denser fibres behind them are a mip-filtered 64 × 20 mm hair tile.
// Every tip keeps the *new* arm/hip weights from its own end of the lock.
function nap(s: Suit, fitting: Fitting, chest: Chest) {
  const random = seed(mark(fitting) ^ 57621), hair = filaments(s.f)
  const [root, tip, , , , , opening] = chest
  hair.userData = { uptake: .87 }
  hair.roughness = .83
  const stroke = (cut: Piece, at: Field, a: number, h: number, sleeve: boolean, fine: boolean) => {
    const side = random() - .5
    const width = (.59 + .77 * random()) * (sleeve ? .092 : .054) * (fine ? .093 : 1)
    const turn = (.11 * side + .024 * cos(7 * a + h * 3)) * (sleeve ? 2.1 : 1)
    const length = (.042 + .062 * random()) * (fine ? .83 : 1)
    const height = 6.4 + 10.1 * random() + (fine ? 4.81 : 0)
    const phase = tau * random()
    const ink = blend(root, tip, (.16 + .42 * random() ** 2) * (.69 + .22 * sin(a * 7 - h)))
    cut.patch(6, fine ? 1 : 2, (t, u) => {
      const w = u * 2 - 1, curl = .0098 * sin(t * 7 + phase)
      const angle = a + t * turn + curl + width * w * (1 - .92 * t * t)
      const over = height * (.83 + .24 * sin(t * PI) + .13 * sin(phase + 8 * t))
      const lift = mix(-.85, over - (fine ? 0 : 3.81 * w * w), ease(0, .31, t))
      return [at(angle, h + t * length * (sleeve ? 1 : -1), lift), fade(ink, .5 + .53 * t + .27 * (1 - w * w))]
    })
  }
  for (const fine of [false, true]) {
    const cut = new Piece()
    for (let j = 0; j < (fine ? 2831 : 1897); j++) {
      const a = ((j * 2.399963 + .083 * random()) % tau) - PI
      const h = mix(s.hem + .037, .966, ((j + .61 * random()) * .0371) % 1)
      if ((h > .14 && h < .264) || (abs(a - opening) < .166 && h > .29)) continue
      stroke(cut, s.body, a, h, false, fine)
    }
    garment(s, fine ? 'Pelt · individual guard hairs' : 'Pelt · overlapping tufts', cut, hair)
  }
  const sleeves = new Piece()
  for (const { at } of s.arms) for (let j = 0; j < 878; j++) {
    stroke(sleeves, at, tau * random(), .149 + .69 * random(), true, j % 3 === 0)
  }
  stitch(s.f, 'Pelt · brushed sleeves', sleeves, hair)
}

// Each boy's fastening doubles as a personal mark without making him a
// miniature adult. The brasswork, seeds, split cord and antler toggle sit
// on the moving cloth, never at one guessed chest coordinate in world space.
function token(s: Suit, id: Boy, line: number, dye: number) {
  const work = new Piece(), ties = new Piece(), at: Field = (a, h, d = 0) => s.body(line + a, h, 18 + d)
  const loop = (h: number, l: number) => {
    for (const k of sides) ties.cord(k > 0 ? 0x8e7254 : flax, 1.17, t =>
      at(k * (.172 + .017 * sin(17 * t)) * t, h + l * t ** 2, 1.3 * k * cos(17 * t)), 23, 5)
  }
  if (id === 'tootles') {
    // Rawhide toggle, one end polished down to where the thumb rests.
    loop(.562, .17)
    work.patch(16, 22, (u, t) => {
      const a = tau * u, r = 7.4 - 3.37 * t + .7 * sin(19 * t)
      return [at(.288 * (t - .5), .569 + .021 * sin(3 * t) + r * .0016 * sin(a), r * cos(a) + 2),
        fade(0xb69968, .89 + .12 * cos(13 * a + t * 9))]
    })
    for (let j = 0; j < 4; j++) ties.cord(dye, 1.26, t =>
      at(.067 * (t - .5) + .064 * (j - 1.5), .584 + .017 * cos(PI * t), 9.1 * sin(PI * t)), 13)
    // Tootles alone carries a bow at 5:85. His bracer stays when it moves.
    const wrist = s.arms[1].at
    braid(work, wrist, .648, .204, 0x714527, 0xb68a58, 51, 17)
    for (let i = 0; i < 4; i++) {
      const h = .691 + i * .04
      for (const k of sides) button(work, wrist, .866 + k * .21, h, brass, 3.74, 19)
      ties.cord(flax, 1.36, u => wrist(.661 + .41 * u, h - .03 * u, 21 + 2.31 * sin(PI * u)), 10)
    }
  } else if (id === 'nibs') {
    loop(.61, .23)
    // A jaunty lashing and a little split shell point in the shape of a wing.
    for (let j = 0; j < 5; j++) work.patch(11, 5, (t, u) => {
      const w = 2 * u - 1, reach = (.143 + .031 * j) * t
      return [at(-reach + .026 * w, .611 + t * (.017 - .026 * j), 6 + 3.21 * (1 - w * w) + 2 * sin(PI * t)),
        fade(0xe1bf8f, .8 + .17 * cos(u * 7))]
    })
    bead(work, at(0, .611, 3), v(6.71, 7.21, 4), 0xb6966a)
  } else if (id === 'slightly') {
    // Carved wooden stops on the otherwise empty thong (the playable
    // whistle itself is a hand prop).
    for (let j = 0; j < 6; j++) {
      const a = -.19 + .076 * j
      bead(work, at(a, .695 + .063 * abs(j - 2.5), 2), v(5.46, 9.1, 4.8), j % 2 ? 0xb98148 : 0x714330)
    }
    ties.cord(flax, 1.12, t => at(.45 * (2 * t - 1), .69 + .37 * abs(2 * t - 1), 2), 52, 5)
    for (const k of sides) for (let i = 0; i < 4; i++) {
      const a = k * (.065 + i * .021)
      welt(ties, at, dye, [[a, .695], [a + .047 * k, .619], [a + .084 * k, .61]], 1.51, 4)
    }
  } else if (id === 'curly') {
    // A little woven net of brown seeds for the trail (13:67).
    loop(.616, .191)
    for (let j = 0; j < 13; j++) {
      const a = 2.4 * j, r = .024 * Math.sqrt(j)
      bead(work, at(r * sin(a), .597 + .36 * r * cos(a), 4 + .45 * j),
        v(4.7, 6.2, 4.31), j % 2 ? 0x96562d : 0xa9763f)
    }
    for (const k of sides) for (let j = -2; j <= 2; j++) ties.cord(flax, .86, t =>
      at((.19 * (t - .5) + .051 * j) * sin(.53 + 2.17 * t),
        .596 + k * .098 * (t - .5), 11.91 + .76 * k * cos(17 * t)), 17, 4)
  } else {
    const side = id === 'twin1' ? -1 : 1
    loop(.611, .205)
    for (let j = 0; j < 12; j++) work.patch(6, 9, (u, t) => {
      const a = -.89 + (j + u) * .146, r = .11 + .89 * t
      return [at(side * .171 * sin(a) * r, .619 - .061 * cos(a) * r,
        1.49 + 4.1 * sin(PI * t) + 1.8 * sin(PI * u)), fade(0xf4ddad, .77 + .28 * sin(PI * u))]
    })
    button(work, at, 0, .62, dye, 5.83, 4.42)
  }
  const name = {
    tootles: 'Antler toggle and bracer', nibs: 'Split shell wing', slightly: 'Whittled stops',
    curly: 'Trail seeds', twin1: 'Left scallop', twin2: 'Right scallop',
  }[id]
  stitch(s.f, name, work, yarn(s.f, 'calf', .21))
  stitch(s.f, name + ' · cords', ties, yarn(s.f, 'cloth', .72))
}

export function bearskin(f: PortraitFit, fitting: Fitting, id: Boy) {
  const chest = box[id]
  const [ground, tip, trim, leg, leather, pad, opening, drop] = chest
  const { arm } = fitting.sitter
  const s = pattern(f, fitting, {
    name: fitting.sitter.name + ' · winter pelt', allowance: pad, length: drop, crumple: .83,
    arm: [arm[0] + 12, arm[1] + 14, arm[2] + 9, arm[3] + 8, arm[4] + 2],
    neck: [78, 73, 9],
    dye: (a, h) => blend(ground, tip, .093 + .075 * cos(6 * a + 8 * h) - .03 * sin(17 * h - a * 3)),
    hemline: a => 13 * sin(9 * a + opening) + 7 * cos(a * 5) + 24 * bell(a, opening, .19),
    relief: (a, h) => 6.3 * sin(14 * a + 2 * sin(9 * h)) + 6 * cos(48 * h - 4 * sin(a)) * bell(h, .25, .144),
    pants: (a, h) => h < .42 ? fade(leg, 1.14 + .151 * sin(16 * a)) : leather,
    knee: (a, h) => 8.54 * cos(a) ** 4 * bell(h, .489, .077),
  })
  placket(s, leather, opening, .228, .948, .117)
  roll(s, ground, 17, 18, 3)
  cinch(s, .15, .089, leather, brass, opening * .57, 15.4)
  for (let j = 0; j < 4; j++) {
    const h = .321 + j * .158
    button(s.metal, s.body, opening + .078, h, j % 2 ? flax : tip, 6.6, 12)
    s.coat.cord(fade(trim, 1.38), 1.83, t =>
      s.body(opening - .17 + t * .24, h + .014 * sin(PI * t), 11 + sin(PI * t) * 3), 12)
  }
  for (const { at } of s.arms) band(s.coat, at, .88, .986, trim, 5, 34)
  nap(s, fitting, chest)
  token(s, id, opening, trim)
  patches(s, leg, flax)
  seams(s, fade(trim, 1.32), leather)
  shoes(s, fitting, 'hide', leather, fade(trim, 1.3).getHex())
  finishSuit(s, 'cloth', .86)
  headwear(f, fitting, 'bear', ground, trim, opening * 2.16)
}

// 10:68,97. Long, fully lined flannel nightshirts. The channel thread
// passes through the pintucks; Wendy has signed each with a different mark.
export function night(f: PortraitFit, fitting: Fitting, id: Boy) {
  const [, , trim, , , , bias, , linen] = box[id], index = boys.indexOf(id)
  const { sitter } = fitting
  const fall: Top['fall'] = [243 + 19 * index, 231 + sitter.leg[1] * .47, 166, 12 + index, 9.4]
  const s = pattern(f, fitting, {
    name: sitter.name + ' · night flannel', allowance: 11, fall, crumple: .87,
    dye: (a, h) => blend(linen, trim, .024 + .051 * cos(22 * a) ** 12 + .011 * sin(33 * h + a * 2)),
    armRelief: (a, h) => 3.74 * cos(7 * a + 34 * h) * bell(h, .84, .121),
    pants: (a, h) => fade(linen, .85 + .061 * cos(18 * a) + .031 * sin(71 * h)),
    width: [33, sitter.leg[1], sitter.leg[2], sitter.leg[3]],
  })
  const trimmings = new Piece()
  const line = (a: number) => .68 + .063 * sin(a * 2 + bias)
  for (const k of sides) {
    for (let j = 0; j < 5; j++) {
      const angle = k * (.132 + .048 * j)
      const fold = (u: number, t: number) => {
        const a = angle + (.037 + .013 * t) * (u - .5)
        return s.body(a, mix(line(a) - .162 + .02 * j, .94, t), 2.46 + sin(PI * u) * 2.32)
      }
      trimmings.patch(5, 23, (u, t) => [fold(u, t), fade(linen, .84 + .18 * sin(PI * u))])
      trimmings.cord(milk, .79, t => fold(.64, t), 23, 5)
    }
    trimmings.cord(trim, 1.16, u => s.body(k * u * .779, line(k * u * .779) - .181, 4.3), 32)
  }
  // Six embroidered signs: the same thread colour as the old cap binding.
  const lobes = index + 3
  for (let i = 0; i < lobes; i++) {
    const a = tau * i / lobes
    for (let j = 0; j < 5; j++) trimmings.cord(j % 2 ? trim : fade(trim, 1.34), .68, u => {
      const r = sin(PI * u) * (.107 + .007 * j)
      const q = a + .76 * (u - .5)
      return s.body(.67 + r * sin(q), .691 + r * .32 * cos(q), 3.2)
    }, 13, 4)
  }
  garment(s, 'Pintucks and a keeper’s mark', trimmings, yarn(f, 'satin', .33), 'Fabric')
  placket(s, milk, .031 * bias, .524, .928, .086)
  fasten(s, .031 * bias, .564, .892, 5, 0xdcd0b7, 5.26)
  for (const h of [.035, .052, .128]) piping(s, h === .035 ? trim : milk, s.hem + h, 1.42)
  seams(s, milk, fade(linen, .79))
  cuff(s, linen, trim, 0xe6d6b9, .096, 5.8)
  collar(s, milk, trim, .066 + .007 * index, 18)
  bow(s, 'Nightshirt drawstring', .02, .899, .18, .114 + .01 * index, trim, flax, 17)
  shoes(s, fitting, 'slipper', fade(linen, .71).getHex(), trim)
  finishSuit(s, 'cloth', .76, 'cloth', true)
}

// 16:1. Each pair of slops is gathered *just below* the knees and
// secured above stockings. Salty, previously adult garments; oversized
// sleeves are turned back, and the two officers have unlike fastenings.
export function sailor(f: PortraitFit, fitting: Fitting, id: Boy) {
  const [, , trim, wool, leather, , bias, , linen, coat] = box[id], i = boys.indexOf(id)
  const mate = id === 'nibs', boatswain = id === 'tootles'
  const hem = mate ? 116 : 39 + 5 * i
  const s = pattern(f, fitting, {
    name: fitting.sitter.name + ' · borrowed slops', length: hem, allowance: 14,
    dye: (a, h) => mate || boatswain ? fade(coat, .96 + .07 * sin(5 * a + h * 11)) :
      blend(linen, coat, .061 + (i % 2 ? .21 * cos(31 * h + .76 * cos(2 * a)) ** 6 : .13 * cos(17 * a) ** 4)),
    sleeve: mate ? coat : linen, crumple: 1.24,
    arm: [69, 66, 52, 62, 37], neck: [76, 67, 8],
    armRelief: (a, t) => 8.26 * bell(t, .816, .067) * sin(11 * a + 4 * t),
    pants: (a, t) => t < .411 ? fade(linen, .86 + .071 * cos(13 * a)) : fade(coat, .92 + .09 * sin(8 * a + t * 11)),
    knee: (a, t) => (13 + 5.41 * cos(8 * a + 31 * t)) * bell(t, .51, .097),
  })
  const folds = new Piece()
  for (const { at } of s.legs) {
    for (let j = 0; j < 26; j++) folds.cord(flax, .67, t =>
      at((j + .32 * sin(t * PI)) * tau / 26, .432 + .026 * t, 1.14 + .9 * sin(t * PI)), 8, 4)
    for (const h of [.455, .472]) folds.cord(fade(coat, 1.53), 1.1, u => at(tau * u, h, 1.43), 54)
  }
  stitch(f, 'Reef points on the slops', folds, yarn(f, 'cloth', .62))
  if (mate || boatswain) {
    revers(s, linen, fade(coat, 1.34), mate ? .44 : .55, mate ? .89 : .71, mate ? brass : flax)
    for (const k of sides) fasten(s, k * .385, .327, .711, 6, mate ? brass : pewter, 6.86, 13.6)
    if (boatswain) {
      // Marlinespike hitch on the bo'sun's shoulder; the working end
      // remains a hand prop owned by the deck action.
      const turns = new Piece()
      for (let j = 0; j < 7; j++) for (const k of sides) turns.cord(k > 0 ? flax : 0x9a7655, 1.46, u => {
        const a = -1.44 - .85 * cos(tau * u) + .014 * sin(52 * u + PI * k * .5)
        return s.body(a, .864 + .083 * sin(tau * u) - .013 * j, 8.1 + .83 * k * cos(52 * u))
      }, 86, 5)
      stitch(f, 'Bo’sun’s shoulder hitch', turns, yarn(f, 'cloth', .61))
    }
  } else {
    placket(s, linen, .22 * bias, .462, .934)
    eyelets(s, .101, .628, .906, i === 2 ? 6 : 4, trim, pewter)
    collar(s, linen, trim, .073 + .009 * i, 11 + i)
  }
  cinch(s, .12, .109, leather, mate ? brass : pewter, bias * .73)
  hose(s, trim, flax)
  seams(s, flax, wool)
  cuff(s, mate ? trim : linen, wool, brass, .146, 9.84)
  bow(s, 'Sea stock', .074 * bias, .868, .34, .21 + .02 * i, trim, flax, 19.8)
  shoes(s, fitting, mate ? 'buckle' : 'sea', leather, wool)
  finishSuit(s, 'cloth', .73)
  headwear(f, fitting, 'sailor', coat, trim, bias > 0 ? .94 : -.74)
}

export function school(f: PortraitFit, fitting: Fitting, id: Boy) {
  const [, , trim, , leather, , bias, , , , coat] = box[id], i = boys.indexOf(id)
  const s = pattern(f, fitting, {
    name: fitting.sitter.name + ' · school serge', length: 56 + 7 * i, allowance: 6,
    dye: (a, h) => fade(coat, .97 + .054 * cos(25 * a - 4 * h)), crumple: .67,
    pants: (a, h) => h < .417 ? fade(0x696157, .83 + .16 * cos(14 * a)) : coat,
    knee: (a, h) => bell(h, .53, .12) * (11.17 + 4.17 * sin(8 * a + h * 12)),
  })
  revers(s, milk, fade(coat, 1.27), .537, .79, fade(trim, 1.09))
  tie(s, trim, .552, .117, .12 * bias)
  for (const k of sides) pocket(s, k * .911, .274, .644, .24, coat, fade(coat, 1.19), pewter, bias * .081)
  pocket(s, .641, .713, .38, .178, fade(coat, 1.03), coat)
  fasten(s, i === 1 ? .131 : .013, .026, .53, 5, 0x715f49, 6.8)
  const piping = new Piece()
  for (const k of sides) for (const d of [0, .022]) piping.cord(trim, 1.17, t =>
    s.body(k * (1.73 + .44 * t + d), mix(.001, .86, t), 1.3), 42, 5)
  for (let j = 0; j < 6; j++) {
    const a = .615 + .011 * j
    piping.cord(j % 2 ? flax : trim, .61, t =>
      s.body(a + .087 * sin(tau * t), .651 + .03 * cos(tau * t), 22), 23, 4)
  }
  garment(s, 'Blazer braid and badge', piping, yarn(f, 'satin', .43))
  seams(s, fade(coat, 1.71), fade(coat, .58))
  cuff(s, coat, trim, 0x8a7255, .083, 3.71)
  hose(s, trim, flax)
  shoes(s, fitting, 'oxford', leather, 0x392b20)
  finishSuit(s, 'cloth', .61)
  headwear(f, fitting, 'school', coat, trim, bias)
}
