import {
  Piece, bell, blend, ease, fade, mix, sides, tau, v, type Field, type Pin,
} from '../../../cast/fitting/pattern'
import { band, button, inset, knotted, roll, welt, type Edge } from '../../../cast/fitting/seams'
import { finish, tailor, type Suit, type Top } from '../../../cast/fitting/wardrobe'
import type { PortraitFit } from '../../../cast/portrait'
import { gold, ink, ivory, pattern, stitch, type Weave } from './loom'

const { cos, sin, PI, abs, max } = Math
type Coat = [cut: 'frock' | 'short' | 'livery' | 'tabarro' | 'workshop' | 'rider', drop: number]
type Gown = [cut: 'sack' | 'polonaise' | 'caraco' | 'pannier' | 'apron', clearance: number,
  halfBreadth: number, depth: number, pleats: number]

export type Dress = {
  name: string
  frame: Top['frame']
  arm: Top['arm']
  colours: [outer: number, inset: number, binding: number]
  weave: Exclude<Weave, 'lace'>
  cut: Coat | Gown
}

// Sewn-in bands of scrolling leaves. The strands follow the same pins as
// the pleat underneath, even as a sidestep puts weight on the other hip.
function braid(cloth: Piece, ink: number, at: Field, a: number, b: number, count: number) {
  const steps = count * 8
  for (const k of sides) cloth.cord(ink, 1.35,
    t => at(mix(a, b, t), k * (.013 + .012 * cos(tau * count * t)), 1.8), steps, 5)
}

/** Open fronts, centre vent, pocket flaps, buttonholes and grouped back
 * pleats. The coat ends near the knee; only the waistcoat runs across
 * the abdomen. Both halves of the coat can follow the moving thighs. */
function coatSkirts(s: Suit, coat: Coat, d: Dress, silk: Piece) {
  const { body, metal } = s, [outer, vest, facing] = d.colours
  const [shape, drop] = coat, short = shape === 'short', full = shape === 'tabarro'
  const formal = shape === 'frock' || shape === 'livery'
  const face = formal ? facing : fade(outer, 1.48)
  for (const k of sides) {
    const panel: Field = (a, h, lift = 0) => {
      const flow = ease(.26, -drop, h)
      const pleat = bell(a, 2.47, .31)
      const flutes = 12 * sin(14 * a + .42 * h) + 21 * pleat * cos(34 * a - h)
      const easeBack = 1 + .36 * sin(5 * a) + .17 * sin(11 * a)
      const pin = body(a * k, h, 5 + lift + flow * (20 + flutes))
      pin.p.x += k * flow * (full ? .121 : .034) * sin(a)
      pin.p.z -= flow * (full ? .148 : .039) * easeBack
      return pin
    }
    const hem = short ? .753 : shape === 'rider' ? 1.282 : full ? .934 : .871
    const side = (t: number, u: number) => {
      const back = ease(.41, -.06, t)
      const split = mix(.018, .115, back)
      const breadth = .33 + .36 * ease(.72, 1, t) + (hem - .33) * back
      const angle = mix(breadth, PI - split, u)
      const round = ease(.3, 0, u) * (short ? .06 : .25)
      const y = mix(-drop + round + .014 * cos(angle * 11), .205, t)
      return [angle, y]
    }
    const flare: Field = (u, t, lift) => {
      const [a, h] = side(t, u)
      return panel(a, h, lift)
    }
    s.coat.patch(48, 32, (u, t) => {
      const [a, h] = side(t, u)
      return [panel(a, h), fade(outer, .85 + .14 * sin(14 * a + h) + .063 * cos(22 * h + a * 6))]
    })
    for (const u of [0, 1]) {
      s.coat.patch(4, 32, (v, t) => [flare(u, t, -9 * v), fade(outer, .81 - .49 * v)])
      s.coat.cord(face, 2.24, t => flare(u, t, 1), 32)
    }
    s.coat.patch(48, 4, (u, t) => [flare(u, 0, -11 * t), fade(vest, .71 - .36 * t)])
    s.coat.cord(face, 2.1, u => flare(u, 0, 1), 48)
    for (let j = 0; j < 3; ++j) {
      const a = 2.43 + j * .142
      silk.cord(fade(outer, 1.32), 2.61, t => panel(a + .096 * t ** 2,
        .187 - t * (drop + .153), 1.9), 32)
    }
    button(metal, body, 2.51 * k, .184, facing, 9, 11)
    if (!full) {
      const flap = (u: number): Edge => [[.902, .047 + u * .112], [1.134, .017 + u * .121],
        [1.352, .036 + u * .115], [1.671, .049 + u * .079]]
      inset(silk, panel, outer, flap(0), flap(1), 7, 4, 24, 3, 'flap')
      welt(silk, panel, face, flap(0), 1.93, 8.6, 27)
      button(metal, panel, 1.237, .065, facing, 6.5, 13)
    }
    const edge: Edge = [[.693, .209], [.432, .316], [.362, .581], [.416, .81], [.801, .995]]
    const outerEdge = edge.map(([a, h]) => [a + .09 + .122 * h, h] as [number, number])
    inset(silk, panel, shape === 'livery' ? vest : outer, edge, outerEdge, 5, 8, 33, 1)
    welt(silk, panel, face, edge, 2.41, 6.4, 34)
    for (let j = 0; j < (formal ? 8 : 6); ++j) {
      const h = .332 + j * (formal ? .063 : .082)
      const a = .405 + .08 * ((h - .56) * 4) ** 2
      if (k === -1) button(metal, panel, a, h, facing, formal ? 7 : 5.2, 11)
      else {
        silk.cord(facing, 1.32, u => panel(a + .069 + .101 * cos(tau * u),
          h + .0076 * sin(tau * u), 9.2), 16)
      }
    }
  }
}

/** The tabarro has a separate shoulder cape. Its open fronts part above
 * the arms, meeting only at the throat, and the back falls over the vent. */
function cape(s: Suit, dye: number, edge: number, lining: number, cloth: Piece) {
  const shell: Field = (u, t, lift = 0) => {
    const split = mix(.114, 1.473, t ** .791)
    const a = mix(split, tau - split, u)
    const h = mix(.968, .416 + .427 * cos(a), t)
    const gather = sin(PI * .791 * t)
    const folds = 21 * cos(13 * a + 1.37 * t) + 8 * sin(24 * a)
    const pin = s.body(a, h, lift + 11 + gather * (38 + folds))
    pin.p.x += .104 * sin(a) * ease(0, .44, t)
    pin.p.z -= .087 * t ** 1.491
    return pin
  }
  cloth.patch(112, 29, (u, t) => [shell(u, t), fade(dye, .83 + .137 * sin(22 * tau * u + t))])
  for (const k of [0, 1]) {
    cloth.patch(7, 29, (u, t) => [shell(mix(k, .5, .073 * u), t, .7 + 4 * sin(PI * u)), lining])
    cloth.cord(edge, 3.1, t => shell(k, t, 1), 32)
    button(s.metal, s.body, (2 * k - 1) * .163, .955, edge, 8.5, 17)
  }
  s.metal.cord(edge, 2.33, t => s.body(.326 * (t - .5), .955 - .042 * sin(PI * t), 17), 13)
  cloth.cord(lining, 4.3, u => shell(u, 1, 2), 112)
}

function gentlemen(s: Suit, cut: Coat, d: Dress, silk: Piece, lace: Piece) {
  const { coat, body, metal, hide } = s
  const [outer, vest, piping] = d.colours
  const [style] = cut, maker = style === 'workshop', simple = style === 'short'
  const opening = maker ? .51 : simple ? .64 : .687
  const waist = (k: number): Edge => [[k * .261, s.hem + .017], [k * .66, .129], [k * .527, .28],
    [k * .468, .612], [k * .72, .931]]
  inset(silk, body, vest, waist(-1), waist(1), 3.3, 21, 39, 2)
  const slope = (k: number): Edge => [[k * .029, opening], [k * .21, .792], [k * .598, 1]]
  inset(coat, body, ivory, slope(-1), slope(1), 6.1, 12, 18, 2)
  for (const k of sides) {
    welt(silk, body, piping, slope(k), 1.93, 9.6, 16)
    welt(silk, body, fade(vest, 1.6), [[k * .031, s.hem], [k * .031, opening]], 1.85, 8.6, 31)
  }
  if (!maker) {
    coatSkirts(s, cut, d, silk)
    for (let i = 0; i < 10; ++i) button(metal, body, -.042, -.088 + .078 * i, piping, 4.6, 10)
    if (style === 'tabarro') cape(s, outer, piping, vest, silk)
    if (style === 'livery') for (const k of sides) for (let j = 0; j < 6; j++) {
      const h = .348 + .071 * j
      silk.cord(piping, 2.46, t => body(k * (.563 + .43 * t), h + .02 * sin(t * PI) - .03 * t, 8), 19)
      button(metal, body, k * .997, h - .03, piping, 4.6, 9)
    }
  } else {
    // A buckskin bib, two cross-back braces and the stitched mouth of
    // a tool pocket. Lower edge is articulated independently of the coat.
    for (const k of sides) {
      const edge: Edge = [[k * .344, .681], [k * .789, .884], [k * 1.391, .963],
        [k * 2.45, .836], [k * 3.74, .213]]
      const strap = (n: number) => edge.map(([a, h]) => [a + n * .108, h] as [number, number])
      inset(hide, body, vest, strap(-1), strap(1), 6, 5, 44)
      welt(hide, body, piping, strap(-1), 1.21, 7.4, 46)
      button(metal, body, k * .36, .667, piping, 6, 17)
    }
    const line = (k: number): Edge => [[k * 1.197, -.549], [k * 1.294, .141],
      [k * .669, .301], [k * .514, .711]]
    inset(hide, body, vest, line(-1), line(1), 9, 30, 38, 4)
    for (const k of sides) welt(hide, body, piping, line(k), 1.8, 10.4, 41)
    inset(hide, body, fade(vest, .74), [[-.439, -.183], [-.491, .056]], [[.43, -.181], [.501, .08]],
      14, 13, 12, 8, 'mouth')
    welt(hide, body, piping, [[-.491, .056], [.501, .08]], 1.64, 19.1, 12)
  }
  roll(s, simple ? vest : ivory, 13, 6, 3)
  // Falls of starched linen stand proud of the waistcoat but stop below
  // the throat on the violinist, leaving the left collar available.
  if (!maker) {
    for (let row = 0; row < (simple ? 2 : 3); row++) {
      const edge: Field = (u, t, lift = 0) => {
        const r = cos(6 * tau * u + .61 * sin(t * 6 + row))
        const h = .693 + row * .082 + .131 * t - .034 * sin(PI * u) + r * .009
        return body((u - .5) * (.444 + .224 * (1 - t)), h, 13 + lift + 5 * r + 25 * (1 - t) ** 2)
      }
      lace.patch(44, 9, (u, t) => [edge(u, t), fade(ivory, .82 + .14 * cos(u * 6 * tau))])
      lace.cord(ivory, 1.37, u => edge(u, 0), 44)
    }
    button(metal, body, .011, .96, piping, 5.9, 17)
  }
  for (const { at } of s.legs) {
    band(s.trousers, at, .38, .435, outer, 4, 36)
    for (const h of [.399, .454, .482, .51]) button(metal, at, 1.562, h, piping, 4.54, 7)
    s.trousers.cord(piping, 1.16, t => at(t * tau, .392, 6), 36)
  }
  for (const { at, side } of s.arms) {
    band(coat, at, maker ? .733 : .752, .919, maker ? vest : outer, 5, 40)
    if (!maker) {
      for (const t of [.758, .78, .898]) silk.cord(piping, 1.74, u => at(u * tau, t, 6.6), 40)
      for (const h of [.793, .842, .884]) button(metal, at, -side * 1.39, h, piping, 6.1, 11)
    }
    band(coat, at, .92, .983, ivory, 3, 32)
  }
}

function ladies(s: Suit, cut: Gown, d: Dress, silk: Piece, lace: Piece) {
  const { coat, body, metal, hem } = s
  const [style] = cut, [outer, under, piping] = d.colours
  const lifted = style === 'polonaise' || style === 'caraco'
  const aproned = style === 'apron'
  // Stay seams converge into the point below the laced stomacher.
  const opening = (k: number): Edge => [[k * .03, .041], [k * .338, .339], [k * .492, .731],
    [k * .546, .84]]
  inset(silk, body, aproned ? outer : under, opening(-1), opening(1), 4, 13, 28)
  for (const k of sides) {
    welt(silk, body, piping, opening(k), 2.9, 7, 23)
    for (const a of [.876, 2.411, 2.939]) welt(silk, body, fade(outer, 1.3),
      [[k * (a + .13), .064], [k * a, .286], [k * (a - .17), .729]], 1.87, 1.42, 21)
    for (let j = 0; j < 6; ++j) {
      const h = .203 + .075 * j, span = .186 + j * .049
      silk.cord(piping, 2.16, u => body(k * span * (1 - 2 * u), h + u * .081, k + 10), 14)
      button(metal, body, k * span, h, piping, 3.17, 9.3)
    }
    // A linen fichu, folded across the shoulders. The inner edge appears
    // under the other half at the breast instead of meeting in a V.
    const right = (i: number): Edge => [[.014 * i - k * .19, .538], [k * .492 + i * .189, .771],
      [k * 1.197 + i * .321, .882], [k * 2.589 + i * .48, .859]]
    inset(silk, body, ivory, right(-1), right(1), 12 + k * 3, 11, 36, 8)
    welt(silk, body, ivory, right(k), 2.67, 13 + k * 3, 39)
  }
  band(coat, body, .925, .999, ivory, 3, 56)
  button(metal, body, .027, .649, piping, 12, 22)
  button(metal, body, .027, .649, aproned ? 0xad7456 : 0xffeace, 8.1, 25)
  if (aproned) {
    const side = (k: number): Edge => [[k * .951, hem + .217], [k * 1.073, -.48],
      [k * 1.629, .112]]
    inset(silk, body, ivory, side(-1), side(1), 7, 45, 44, 6)
    for (const k of sides) welt(silk, body, under, side(k), 2.34, 9.5, 41)
    knotted(s, .129, under, piping, 2.698, .47)
  } else {
    // A robe ouverte. Lift alternate swags to the hip for the polonaise;
    // the sack keeps two long, uninterrupted falls from the shoulders.
    const skirt: Field = (u, t, lift = 0) => {
      const slit = .372 + .317 * (1 - t) + (lifted ? .173 : 0)
      const a = slit + (tau - 2 * slit) * u
      const tuck = lifted ? .39 + .131 * cos(6 * PI * u) : .109
      const swag = .065 * sin(PI * u) - .032 * cos(18 * PI * u)
      const h = mix(hem * (1 - tuck) - swag, .156, t)
      const arch = sin(PI * t) * (lifted ? 46 : 13)
      const dart = cos(a * 23 - 4 * h)
      const bustle = max(0, -cos(a)) * sin(t * PI)
      return body(a, h, 8 + lift + arch + 3 * dart + bustle * 24)
    }
    silk.patch(96, 33, (u, t) => [skirt(u, t),
      fade(outer, .83 + .142 * cos(23 * tau * u + 3 * t) + .081 * sin(6 * tau * u))])
    for (const u of [0, 1]) {
      silk.cord(piping, 4, t => skirt(u, t, 2), 42)
      silk.cord(fade(outer, 1.76), 2.8, t => skirt(mix(u, .5, .034), t, 1.7), 42)
    }
    silk.cord(piping, 4.22, u => skirt(u, 0, 1.6), 112)
    if (style === 'sack') for (const k of sides) {
      const fall: Field = (u, t) => {
        const a = PI + k * (.048 + (.276 + .268 * (1 - t)) * u)
        const h = mix(hem + .026, .927, t)
        const pleat = 3.3 * cos(u * tau * 3)
        const pin = body(a, h, 5 + pleat)
        pin.p.z -= .108 * ease(1, .41, t)
        return pin
      }
      silk.patch(24, 48, (u, t) => [fall(u, t), fade(outer, .83 + .149 * cos(u * tau * 3))])
      silk.cord(piping, 1.59, t => fall(1, t), 48)
    }
    knotted(s, .154, under, piping, lifted ? .61 : 2.115, .34)
  }
  for (let row = 0; row < (aproned ? 1 : 2); row++) {
    const low = hem + .019 + .115 * row
    const flute: Field = (a, t, lift = 0) => {
      const r = cos(31 * a + t)
      const h = low + .1 * t - .011 * r + .017 * cos(8 * a)
      return body(a, h, 4 + lift + (1 - t) * (13 + 6 * r))
    }
    coat.patch(128, 5, (u, t) => [flute(tau * u, t), fade(under, .84 + .133 * cos(tau * 31 * u + t))])
    coat.cord(piping, 2.8, t => flute(t * tau, 0, 1), 128)
    braid(silk, piping, (a, h, l) => flute(a, .61 + h * 10, l), -1.14, 1.14, 15)
  }
  for (const { at, side } of s.arms) {
    band(coat, at, .556, .653, under, 4, 32)
    const ruffle: Field = (a, t) => {
      const r = cos(14 * a + .9 * t)
      return at(a, .631 + .139 * t + .014 * r, 3 + t * (21 + 8 * r))
    }
    lace.patch(64, 8, (u, t) => [ruffle(u * tau, t), fade(ivory, .84 + .112 * cos(14 * u * tau))])
    lace.cord(ivory, 1.6, u => ruffle(u * tau, 1), 64)
    button(metal, at, -side * 1.453, .591, piping, 6.6, 9)
    band(coat, at, .926, .985, under, 2, 32)
  }
}

function clasps(s: Suit, dye: number) {
  for (const k of sides) {
    const bind = k > 0 ? 'footL' : 'footR', ankle = s.f.p[bind]
    const pin = (x: number, z: number): Pin => ({
      p: v(ankle.x + x, ankle.y * .59 + .044 - .45 * z - 3.4 * x * x - .021 * (x / .042) ** 8,
        ankle.z + .095 + z), bind,
    })
    s.shoes.patch(14, 6, (u, t) => [pin(.084 * (u - .5), .033 * (t - .5)), fade(ink, 1.15)])
    s.metal.cord(dye, 2.85, t => {
      const a = t * tau
      return pin(.029 * cos(a), .013 * sin(a))
    }, 24)
    s.metal.cord(dye, 1.8, t => pin(0, .025 * (t - .5)), 4)
  }
}

export function dress(f: PortraitFit, d: Dress) {
  const [outer, inset, piping] = d.colours, gown = d.cut.length === 5
  const work = d.cut[0] === 'apron' || d.cut[0] === 'workshop'
  const silk = new Piece(), lace = new Piece()
  const arms = d.arm
  const s = tailor(f, {
    name: d.name, arm: arms, frame: d.frame, length: 96, neck: [79, 72, 12],
    fall: d.cut.length === 5 ? [d.cut[1], d.cut[2], d.cut[3], d.cut[4], 8] : undefined,
    dye: (a, h) => gown && h < .148 ? inset : h > .86 && abs(a) < 1.78 ? ivory : outer,
    relief: (a, h) => gown ? (d.cut[0] === 'pannier' ? 64 : 29) * sin(a) ** 4 *
      bell(h, -.28, .34) + 5.7 * sin(19 * a) * bell(h, .082, .18) :
      1.9 * cos(14 * a - 3 * h) + 2.4 * sin(54 * h + a) * bell(h, .292, .19),
    sleeve: (_a, t) => gown && t > .67 || work && t > .61 ? ivory : outer,
    armRelief: (a, t) => gown ? 5 * sin(11 * a + t) * bell(t, .233, .15) :
      4 * bell(t, .797, .089) + 2.6 * cos(7 * a) * bell(t, .893, .081),
    crumple: work ? 1.42 : .81, finish: work ? [.856, .107, .64] : [.563, .41, .39],
  }, {
    dye: (_a, t) => t > .411 ? fade(outer, .78) : work ? 0xb8a78b : ivory,
    width: [36, 53, 54, .446 * d.frame[0][0] + 8],
    crease: 0, ripple: .51, relief: (a, t) => 5.8 * bell(t, .471, .048) * (1 + .69 * cos(9 * a)),
  }, {
    last: gown ? 'rosette' : 'wrap', upper: work ? 0x563328 : gown ? outer : ink, sole: 0x322120,
    size: gown ? .889 : 1, edge: work ? 0x6f4a2c : gown ? piping : 0x714326, mud: work ? .42 : .069,
  })
  if (d.cut.length === 5) ladies(s, d.cut, d, silk, lace)
  else {
    gentlemen(s, d.cut, d, silk, lace)
    clasps(s, blend(piping, gold, .28).getHex())
  }
  finish(s)
  f.fabric.material.map = pattern(d.weave)
  stitch(f, `${d.name} · applied silk`, silk, gown ? 'vine' : 'pomegranate', work ? .15 : .39)
  if (lace.count) stitch(f, `${d.name} · bobbin lace`, lace, 'lace')
}
