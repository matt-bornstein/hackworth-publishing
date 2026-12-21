import type { Suit } from '../fitting/wardrobe'
import { band, button } from '../fitting/seams'
import { bell, blend, ease, fade, mix, Piece, sides, tau, v, type Field, type Pin } from '../fitting/pattern'
import { bone, claret, finish, gilt, latten, linen, stitch } from './loom'

const { PI, cos, sin } = Math

// Each pair of lobes actually passes through its neighbour. The ground
// between the threads is open, including at the scallops on both wrists.
function picots(piece: Piece, edge: (t: number, drop: number) => Pin, n: number, length: number) {
  piece.cord(bone, .83, t => edge(t, 0), n * 6, 5)
  for (let j = 0; j < n; j++) {
    for (const side of sides) piece.cord(side < 0 ? bone : linen, .48, t => {
      const u = 2 * t - 1
      const x = .5 + side * (.18 + .46 * sin(PI * u)) * (.84 - .16 * u)
      return edge((j + x) / n, length * (1 - u * u))
    }, 13, 4)
    piece.cord(linen, .66, u => edge((j + u) / n, length * (1 + .33 * sin(PI * u))), 8, 5)
  }
}

/** Thread on the same cylinder as the cloth, including the tiny return at
 * the tip of each leaf. This is relief, not a motif in the colour atlas. */
export function leaf(piece: Piece, at: Field, a: number, h: number, width: number, height: number,
  depth: number, dye: number) {
  piece.patch(4, 8, (u, t) => {
    const w = u * 2 - 1, spread = .025 + .42 * sin(PI * t)
    const ridge = (1 - w * w) * sin(PI * t)
    const pin = at(a + width * (t + w * spread), h + height * (t - .47 * w * spread), depth + 1.67 * ridge)
    return [pin, fade(dye, .75 + .18 * w + .26 * ridge)]
  })
}

// Repeated fern and bud embroidery in gold wrap over silk core. In the
// turnbacks the buds sit above the cord; the leaves only meet it at base.
export function bough(piece: Piece, field: Field, start: number, end: number, n: number,
  depth: number, turn: number, scale = 1) {
  const span = (end - start) / n
  const stem = (h: number) => .023 * scale * sin(tau * (h - start) / span)
  piece.cord(latten, 1.08, t => {
    const h = mix(start, end, t)
    return field(stem(h), h, depth)
  }, n * 12)
  for (let j = 0; j < n; j++) for (const k of sides) {
    const h = start + span * (j + (k === 1 ? .115 : .526)), a = stem(h)
    const reach = k * scale * .061, length = .296 * span
    leaf(piece, field, a, h, reach, length, depth, k === turn ? 0xe5bb78 : 0xc48a49)
    piece.cord(gilt, .43, t => field(a + reach * t, h + length * t, depth + 1.6 * sin(PI * t)), 7, 4)
    if (k === turn) {
      piece.cord(gilt, .8, t => field(a - reach * .62 * sin(PI * t), h + length * t, depth),
        6, 5)
    }
  }
}

function fallingBands(s: Suit, lace: Piece, full: boolean, civil: boolean) {
  const tiers = civil ? full ? 3 : 2 : 1
  for (let j = 0; j < tiers; j++) {
    const start = .934 - .079 * j
    const length = civil ? .128 : .095
    const width = (full ? .38 : .29) * (1 - j * .106)
    const jabot = (u: number, t: number, overhang = 0) => {
      const x = 2 * u - 1, fullness = .49 + .53 * t
      const fan = cos(tau * (u * 8 + .036 * sin(4 * t + j)))
      const a = x * width * fullness + .021 * sin(5 * t + j * 3)
      const h = start - length * t * (1 - .31 * x * x) - .006 * t * cos(6 * PI * u)
      const depth = 12 + 3.6 * (tiers - j) + 12 * t + 6.2 * fan * (.38 + .62 * t)
      const at = s.body(a, h, depth)
      at.p.y -= .001 * overhang
      at.p.z += .00055 * overhang
      return at
    }
    lace.patch(72, 14, (u, t) => {
      const fold = cos(tau * (u * 8 + .036 * sin(4 * t + j)))
      return [jabot(u, t), fade(linen, .82 + .147 * fold + .091 * t)]
    })
    picots(lace, (u, h) => jabot(u, 1, h), 17, 6)
    for (const k of [0, 1]) lace.cord(bone, .81, t => jabot(k, t), 15)
  }
}

function wheel(s: Suit, lace: Piece) {
  // A soft gathered collar, not a rigid disc: twenty-four figure-eight
  // folds descend off the shoulder in pairs. The chin is left clear.
  const at = (u: number, t: number, lift = 0) => {
    const a = u * tau, rise = .011 * cos(24 * a + .43 * t) * t
    const trough = .004 * sin(48 * a - t) * t + .0027 * cos(7 * a)
    const pin = s.body(a + .016 * sin(24 * a) * t, .949 - .046 * t, 9 + 34 * t + lift)
    pin.p.y += rise + trough - .006 * t * cos(a) - .00047 * lift
    return pin
  }
  lace.patch(192, 11, (u, t) => [at(u, t), fade(linen, .81 + .14 * cos(24 * tau * u + .43 * t) + .08 * t)])
  picots(lace, (u, lift) => at(u, 1, lift), 48, 8)
  lace.cord(gilt, 1.41, u => at(u, .921), 192)
}

function cuffs(s: Suit, lace: Piece, piping: Piece, full: boolean, motley: boolean, facing: number) {
  for (const { side, at } of s.arms) {
    const lip = (u: number) => .847 + .018 * sin(u * tau + side) - .008 * cos(u * 2 * tau)
    const cuff = (u: number, t: number, lift = 0) => {
      const a = u * tau, h = mix(lip(u), .951, t)
      const flare = 4.5 + 4.3 * sin(PI * t) + 5.5 * (1 - t) + 1.3 * cos(6 * a)
      return at(a, h, lift + flare)
    }
    s.coat.patch(48, 8, (u, t) => [cuff(u, t), fade(facing, .81 + .13 * sin(PI * t) + .081 * sin(9 * tau * u))])
    for (const t of [0, 1]) {
      s.coat.patch(48, 2, (u, w) => [cuff(u, t, -12 * w), fade(facing, .81 - .22 * w)])
      piping.cord(gilt, 1.64, u => cuff(u, t), 48)
      piping.cord(latten, .84, u => cuff(u, mix(t, .5, .18), .43), 48, 5)
    }
    // Seed heads on a couched wave circle the wrist under the turnback.
    for (const k of sides) piping.cord(k > 0 ? gilt : latten, .74, u =>
      cuff(u, .51 + k * .235 * sin(9 * tau * u), 1.17), 99, 5)
    for (let i = 0; i < 3; i++) {
      const a = -side * (1.26 + .277 * i)
      button(s.metal, at, a, .9, gilt, 4.67, 13)
    }
    const flounce = (u: number, t: number, lift = 0) => {
      const a = tau * u, pleat = cos(16 * a + .55 * t)
      const depth = 3.3 + (full ? 11 : 8) * t * t + pleat * (1 + 3.37 * t)
      return at(a, .934 + .064 * t + .006 * t * cos(8 * a), depth + lift)
    }
    lace.patch(96, 8, (u, t) => [flounce(u, t), fade(linen, .834 + .14 * cos(16 * tau * u + .55 * t))])
    picots(lace, (u, lift) => flounce(u, 1, lift), 24, motley ? 3.45 : 5.5)
  }
}

export function linenWork(s: Suit, full: boolean, civil: boolean, facing: number) {
  const motley = full && !civil
  const lace = new Piece(), piping = new Piece()
  band(s.coat, s.body, .91, .997, linen, 5, 72)
  for (const n of [0, 1, 2]) {
    // Cloth bias crosses the throat; the second turn hides the first end.
    lace.patch(72, 6, (u, t) => {
      const a = (u - .5) * tau
      const h = .918 + n * .021 + .034 * t + .009 * sin(a + n)
      const depth = 8 + n * 1.86 + 2.63 * sin(PI * t) + .88 * cos(7 * a)
      return [s.body(a, h, depth), blend(bone, linen, .59 + .33 * sin(PI * t))]
    })
  }
  // Return the top fold over the edge of the coat and down inside the
  // throat, so the coloured shell cannot appear as a ring under his chin.
  const { neck } = s.f.p
  lace.patch(96, 14, (u, t) => {
    const a = u * tau, turn = ease(.18, 1, t), ripple = .0014 * sin(9 * a + 8 * t)
    const pin = s.body(a, .981 + .019 * ease(0, .38, t), 13 + 2.3 * sin(PI * 2 * t))
    pin.p.lerp(v(.026 * sin(a), neck.y + .033, neck.z + .021 + .023 * cos(a)), turn)
    pin.p.y += .0093 * sin(PI * t) + ripple
    return [pin, fade(linen, .88 + .084 * sin(3 * PI * t) + ripple * 26)]
  })
  if (motley) wheel(s, lace)
  else fallingBands(s, lace, full, civil)
  cuffs(s, lace, piping, full, motley, motley ? claret : facing)
  stitch(s.f, motley ? 'Scalloped wheel and cuffs' : 'Tatted jabot and cuffs',
    lace, { ...finish(s.f, 'cloth', .38), roughness: .73, sheen: .34 })
  stitch(s.f, 'Bullion at the wrist', piping, { ...finish(s.f, 'satin', .19), metalness: .39 })
  button(s.metal, s.body, 0, motley ? .958 : .931, gilt, full ? 9.2 : 7.3, motley ? 23 : 27)
}

export function hose(s: Suit, full: boolean, motley: boolean, cuff: number) {
  const thread = new Piece()
  for (const { side, at } of s.legs) {
    const h = full ? .411 : .424
    band(s.trousers, at, h - .022, h + .026, cuff, 4, 36)
    for (const k of sides) thread.cord(fade(gilt, .78), 1.08, t => at(tau * t, h + k * .015, 6.3), 36)
    for (let i = 0; i < 4; i++) button(s.metal, at, PI / 2, h + .034 + .022 * i, gilt, 4.1, 5.4)
    // Clocked stockings: slender branching stalk on the outside calf.
    const embroidery = motley ? (side > 0 ? claret : 0xd6a863) : 0xa58c70
    const stem = (t: number) => PI / 2 + .19 * sin(t * 13) * bell(t, .31, .19)
    thread.cord(embroidery, .81, t => {
      const level = .076 + .298 * t
      return at(stem(level), level, 1.15)
    }, 25, 5)
    for (let i = 0; i < 11; i++) {
      const y = .096 + i * .022
      leaf(thread, at, stem(y), y, i % 2 ? -.196 : .196, .015, 1.07, embroidery)
    }
  }
  stitch(s.f, 'Stocking clocks and garters', thread, finish(s.f, 'satin', .37))
}
