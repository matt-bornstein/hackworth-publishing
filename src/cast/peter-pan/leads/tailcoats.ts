import { bell, ease, fade, mix, Piece, sides, tau, v, type Field } from '../../fitting/pattern'
import { belt, button, inset, pocket, revers, tie, welt, type Edge } from '../../fitting/seams'
import type { Outfit } from './garments'
import { layer } from './motion'
import { placket, stitchLine } from './sewing'

const { sin, cos, PI } = Math
const brass = 0xb28b59

// The city coats, and Hook's much earlier coat, open fore and aft.
// The individual tails ride separate thighs on a lunge or a deep bow.
function tails(s: Outfit) {
  const { f, body, face, border, captain, braid } = s
  const wool = new Piece(), edging = new Piece(), lining = new Piece()
  const dress = s.key === 'georgeEvening'
  for (const k of sides) {
    const at = (u: number, t: number, d = 0) => {
      const l = captain ? .714 : dress ? .681 : .441
      const opening = captain ? .49 + .56 * t : dress ? .93 + .81 * t : .29 + .29 * t
      const a = k * mix(opening, PI - .047 * t, u)
      const spread = 21 + 7.51 * cos(7 * a + 3 * t)
      const basting = bell(u, .58, .19) * (16 * sin(19 * a + 4 * t) + 4 * cos(31 * a))
      const pin = body(a, .188 - t * l * (.66 + .34 * ease(0, .31, u)),
        3.71 + d + t * (spread + basting))
      pin.p.z -= (dress ? .043 : .021) * t * t
      pin.p.x += k * .019 * t
      return pin
    }
    for (const back of [false, true]) {
      const cut = back ? lining : wool
      cut.patch(44, 33, (u, t) => {
        const slub = .91 + .078 * sin(31 * u + t * 6) + .071 * cos(18 * u + t * 11)
        return [at(u, t, back ? -3.72 : 0), fade(back ? border : face, slub)]
      })
    }
    for (const i of [0, 1]) {
      wool.patch(3, 33, (u, t) => [at(i, t, -3.72 * u), border])
      edging.cord(captain ? braid : border, 2.14, t => at(i, t, -1.19), 33, 7)
      stitchLine(edging, fade(face, 1.75), (t, d) => at(mix(.036, .964, i), t, 1.06 + d), 55)
    }
    wool.patch(44, 3, (u, t) => [at(u, 1, -3.72 * t), border])
    edging.cord(captain ? braid : border, 1.94, u => at(u, .989, 1.36), 44)
    for (const j of [.33, .39, .621]) wool.cord(fade(face, .68), 1.47, t => at(j, t, 1.31), 33)
    for (const j of [0, 1]) button(edging, body, k * (2.41 + j * .23), .147, braid, 8.7, 12.32)
  }
  layer(f, 'Coat skirts', wool, captain ? 'damask' : 'cloth', 'coat')
  layer(f, 'Pleated coat lining', lining, 'satin', 'coat')
  layer(f, 'Vents, returns and back buttons', edging, captain ? 'filigree' : 'satin', 'coat')
}

function waistcoat(s: Outfit) {
  const { f, key, body, face, border, braid, captain } = s
  const opening = (h: number) => .331 + .142 * bell(h, .091, .171) + .284 * ease(.61, .95, h)
  const field: Field = (a, h, lift = 0) =>
    body(a, h, 8.36 + lift + 1.94 * cos(47 * h + 3 * a) * bell(h, .241, .187))
  const damask = new Piece(), silk = new Piece(), cord = new Piece()
  const evening = key === 'georgeEvening'
  const vest = evening ? 0xe2d6be : captain ? 0x69423f : key === 'johnGrown' ? 0x5b5044 : 0x695646
  for (const k of sides) {
    const height = (u: number, t: number) => mix(.012 - .061 * sin(u * PI), captain ? .861 : .689, t)
    const front = (u: number, t: number, d: number) => {
      const h = height(u, t)
      return field(k * (opening(h) * u - .039), h, d + .82 * k + 1.3 * sin(u * PI))
    }
    damask.patch(17, 39, (u, t) => [front(u, t, 0), fade(vest, .931 + .084 * sin(2 * u + 21 * t))])
    for (const j of [0, 1]) {
      damask.patch(1, 39, (u, t) => [front(j, t, -9.72 * u), fade(vest, .64)])
      damask.cord(fade(vest, 1.29), 1.36, t => front(j, t, 1.07), 43)
    }
    damask.patch(17, 1, (u, t) => [front(u, 0, -9.71 * t), fade(vest, .52)])
    cord.cord(captain ? braid : face, 1.71, u => front(u, 0, 1.41), 22)
    const facing = (u: number, t: number, lift = 0) => {
      const h = mix(.031, .957, t), a = opening(h) + u * (.316 + .091 * t)
      return body(k * a, h, 15 - 12 * u ** 2 + lift + 4 * sin(t * PI))
    }
    silk.patch(13, 44, (u, t) => [facing(u, t), fade(border, .811 + .19 * sin(PI * u))])
    for (const j of [0, 1]) silk.patch(2, 44, (u, t) => [facing(j, t, -16 * u), fade(border, .62)])
    cord.cord(captain ? braid : face, 1.6, t => facing(0, t, .53), 44)
    stitchLine(silk, fade(border, 1.75), (t, d) => facing(.136, t, 1.08 + d), 73)
    if (captain) {
      // Hook's fondness for flowers: a stem worked in two tones of gilt
      // purl on the velvet, with small lifted petals rather than a print.
      cord.cord(brass, 1.21, t => facing(.47 + .109 * sin(10 * tau * t), t, 1.47), 163, 5)
      for (let j = 0; j < 10; j++) {
        const h = (j + .57) / 10
        for (let l = 0; l < 5; l++) cord.patch(4, 6, (u, t) => {
          const a = (l + .11 + u * .78) * tau / 5
          const r = .08 + .91 * t
          return [facing(.467 + .19 * r * sin(a), h + .019 * r * cos(a), 2.13 + 1.86 * sin(PI * u)),
            fade(braid, .84 + .27 * sin(PI * t))]
        })
      }
    }
    const pocket = (j: number): Edge => [
      [k * .833 + .31 * j, .173 + j * k * .021], [k * .833 + .34 * j, .29 + j * k * .023],
    ]
    inset(damask, body, face, pocket(-1), pocket(1), 7, 14, 11, 5, 'mouth')
    welt(damask, body, border, [pocket(-1)[1], pocket(1)[1]], 2.13, 8, 22)
    for (const j of [.822, 2.161]) {
      const line: Edge = [[k * (j + .043), .13], [k * (j + .169), .42], [k * j, .799]]
      welt(silk, body, fade(face, .79), line, 1.83, 2, 39)
    }
  }
  if (!captain) {
    revers(s, 0xe4decd, border, .513, .914)
    if (key === 'johnGrown') tie(s, 0x724a3d, .618)
    // The watch is in the pocket. Only a chain with alternating rings
    // and its T-bar can be seen. Hook's watch is a cabin prop instead.
    for (let j = 0; j < 35; j++) {
      const h = j / 34, a = .67 * h, y = .326 - .043 * h - .092 * sin(h * PI)
      cord.cord(brass, .76, t => {
        const q = body(a, y, 16.4 + 9 * sin(PI * h))
        const x = tau * t, slope = -.087 - .66 * cos(h * PI)
        q.p.add(v(.0047 * cos(x), .0047 * slope * cos(x) + (j % 2 ? .00287 * sin(x) : 0),
          j % 2 ? 0 : .00287 * sin(x)))
        return q
      }, 14, 5)
    }
    cord.cord(brass, 1.45, t => field(.673, .272 + .042 * t, 8.52), 6)
  }
  placket(s, field, .009, captain ? .812 : .566, captain ? 11 : 7, vest, evening ? 0xe1dccf : braid, 0, !evening)
  layer(f, 'Figured waistcoat', damask, 'damask', 'coat')
  layer(f, 'Turned facings', silk, 'satin', 'coat')
  layer(f, captain ? 'Gilt flower purl' : 'Watch chain and T-bar', cord, 'filigree', 'coat')
}

function jabot(s: Outfit) {
  const { f, body, braid, key } = s
  const ruffle = new Piece(), edge = new Piece()
  const lace = key === 'peterCaptain' ? 0xd9cfaf : 0xe7ddc5
  for (let j = 0; j < 3; j++) {
    const at = (u: number, t: number, d = 0) => {
      const fan = sin(9 * tau * u + .47 * sin(t * 7 + j))
      const w = 2 * u - 1
      const height = .918 - .078 * j - t * (.136 - .039 * w ** 2)
      const angle = w * (.308 + .054 * j) * (.61 + .38 * t)
      const lift = 46 - 8 * j + t * 18 + (4 + 3.41 * t) * fan
      const pin = body(angle, height, lift)
      pin.p.y -= d * .001
      pin.p.z += d * .0005
      return pin
    }
    ruffle.patch(63, 13, (u, t) => [at(u, t), fade(lace, .914 + .11 * sin(9 * tau * u + .56 * t))])
    for (const k of [0, 1]) edge.cord(lace, 1.17, t => at(k, t), 16)
    for (let i = 0; i < 23; i++) for (const k of sides) {
      edge.cord(k > 0 ? lace : fade(lace, .82), .56, t =>
        at((i + .5 + k * (.366 * sin(tau * t) + .173)) / 23, 1, 9 * t), 13, 5)
    }
  }
  button(s.metal, body, 0, .932, braid, 8.13, 43)
  layer(f, 'Knife-pleated jabot', ruffle, 'satin', 'coat', .87)
  layer(f, 'Double net edging', edge, 'satin', 'coat', .84)
  belt(s, .118, .081, 0x332729, braid, -.13)
}

/** Machine work leaves its traces: a patched double front, a tape at
 * the welt and a tin of bright-headed pins sewn under the pocket flap. */
function sailmaker(s: Outfit) {
  const { f, body, border, braid } = s
  const apron = new Piece(), stars = new Piece(), tape = new Piece()
  for (const k of sides) {
    const path = (d: number): Edge => [
      [k * .61 + d * .108, .026], [k * .714 + d * .116, .34],
      [k * .823 + d * .096, .669], [k * 1.16 + d * .127, .918],
    ]
    inset(apron, body, border, path(-1), path(1), 6, 9, 37)
    for (const d of sides) welt(apron, body, braid, path(d), 1.69, 8.1, 48)
    pocket(s, k * .963, .33, .78, .21, 0x8e724c, 0xa58257, brass, k * .034)
  }
  placket(s, body, -.016, .841, 7, border, 0xb28b5c, -.082, true)
  const fold = (u: number, t: number, d = 0) => {
    const a = 1.13 - .24 * u - .15 * t + .17 * sin(PI * t)
    return body(a, .363 - .347 * t, d + 16 + 13 * sin(PI * t))
  }
  tape.patch(9, 53, (u, t) => [fold(u, t), 0xd3bd8b])
  for (let i = 0; i < 49; i++) tape.cord(0x604335, .56,
    t => fold(.071 + (i % 5 ? .26 : .77) * t, (i + .51) / 49, .86), 5, 4)
  for (let i = 0; i < 8; i++) {
    const a = -.79 + i * .067
    const h = .243 + .017 * cos(i * 5.6)
    stars.cord(0xbcb8a6, .49, t => body(a + .063 * t, .14 + t * (h - .14), 13.83 + t * 8), 9, 5)
    button(stars, body, a + .063, h, i % 2 ? 0xc05c43 : 0x6b8793, 2.93, 20.64)
  }
  layer(f, 'Sailmaker’s leather tabs', apron, 'calf', 'coat')
  layer(f, 'Tailor’s tape', tape, 'cloth', 'coat')
  layer(f, 'Eight glass-headed pins', stars, 'filigree', 'coat')
}

function bib(s: Outfit) {
  const { body, f, face, border, braid } = s
  const drill = new Piece(), buckles = new Piece()
  for (const k of sides) {
    const cut = (x: number): Edge => [[.51 * k + x * .122, .522], [.72 * k + x * .135, .816], [1.17 * k + x * .124, .952]]
    inset(drill, body, 0x2d3a42, cut(-1), cut(1), 7, 9, 34)
    for (const side of sides) welt(drill, body, fade(face, 1.39), cut(side), 1.61, 7.2, 31)
    for (let n = 0; n < 2; n++) buckles.cord(braid, 1.75, t =>
      body(k * .626 + .17 * sin(tau * t), .708 - .019 * n + .029 * cos(tau * t), 15), 38)
    button(buckles, body, k * .51, .616, braid, 7.3, 14.86)
  }
  inset(drill, body, border, [[-.87, .089], [-.63, .644]], [[.87, .089], [.63, .644]], 8.1, 29, 28)
  for (const j of [0, 1]) stitchLine(drill, 0xba9466, (t, d) => body(1.18 * (t - .5), .612 - j * .014, 10 + d), 49)
  pocket(s, .06, .556, .67, .198, 0x485765, 0x3a4853, brass)
  belt(s, .067, .084, 0x4a352a, brass, -.16)
  layer(f, 'Engine driver’s bib and braces', drill, 'cloth', 'coat')
  layer(f, 'Bib slides and studs', buckles, 'filigree', 'coat')

  // A red neckerchief against the grit of the footplate. The tucked
  // ends cross at the throat. Repaired edges are whipstitched by hand.
  const red = new Piece(), thread = new Piece(), madder = 0x863f2f
  const folded = (a: number, t: number, lift = 0) => {
    const ripple = sin(4 * tau * t + 1.73 * sin(3 * a))
    return body(a, .91 + .064 * t - .078 * bell(a, 0, .71),
      18 + 8.41 * sin(PI * t) + 2.47 * ripple + lift)
  }
  red.patch(96, 21, (u, t) => {
    const a = (u - .5) * tau
    return [folded(a, t), fade(madder, .91 + .104 * sin(17 * t + a))]
  })
  for (const h of [0, 1]) {
    red.patch(96, 3, (u, t) => [folded((u - .5) * tau, h, -19 * t), fade(madder, .61)])
    thread.cord(0xe1b781, .83, t => folded((t - .5) * tau, h, .7), 99)
    stitchLine(thread, 0xb98563, (u, d) => folded((u - .5) * tau, h ? .913 : .087, 1.2 + d), 125)
  }
  for (const k of sides) {
    const end = (t: number, w: number, d = 0) => {
      const h = .876 - (.192 + .037 * k) * t + .029 * w * t
      const a = .119 * w + k * (t * .331 - .071)
      return body(a, h, 29 + 6 * k - 19 * t * t + 3.76 * cos(6 * w + t * 4) + d)
    }
    red.patch(18, 26, (u, t) => [end(t, 2 * u - 1), fade(madder, .82 + .11 * cos(9 * u + t))])
    for (const side of sides) {
      thread.cord(0xc69977, .91, t => end(t, side, 1.17), 32)
      stitchLine(thread, 0xcfa379, (t, d) => end(t, side * .77, .68 + d), 43)
    }
  }
  red.patch(21, 19, (u, t) => [body(.28 * (u - .5), .803 + .077 * t,
    32 + 17 * sin(PI * t) * sin(PI * u) + 2.61 * cos(8 * u + 11 * t)), madder])
  layer(f, 'Footplate kerchief', red, 'cloth', 'coat')
  layer(f, 'Whipstitched kerchief ends', thread, 'satin', 'coat')
}

export function coats(s: Outfit) {
  if (s.captain || s.city) {
    tails(s)
    waistcoat(s)
    if (s.captain) jabot(s)
  } else if (s.key === 'smee') sailmaker(s)
  else if (s.key === 'michaelGrown') bib(s)
}
