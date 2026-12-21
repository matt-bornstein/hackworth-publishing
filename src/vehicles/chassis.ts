import type { Car } from './design.ts'
import { letters } from './lettering.ts'
import {
  black, brass, lacquer, matte, nickel, shade, sides, spline, steel, tau,
  type Skin, type V, type Workshop,
} from './workshop.ts'

const rubber = matte(0x242426)
const whitewall = matte(0xe8dbc0)
const yellow = lacquer(0xf6bc55)

// Radius and axial depth as fractions of the tyre radius. The gap inside
// the rolled rim is real; the two banks of spokes lace to opposite flanges.
function wheel(m: Workshop, p: Car, at: V, side: number) {
  const [x, y, z] = at
  const r = p.radius
  const wood = p.kind === 'ford' || p.kind === 'taxi'
  const segments = wood ? 52 : 64
  const axis: V = side ? [side, 0, 0] : [0, 0, -1] // zero = rear-mounted spare
  function polar(depth: number, radius = 0, angle = 0): V {
    const a = r * radius * Math.cos(angle)
    const b = r * radius * Math.sin(angle)
    return side ? [x + side * depth * r, y + a, z + b] : [x + b, y + a, z - depth * r]
  }
  function turn(skin: Skin, profile: [number, number][], n = segments) {
    m.turn(skin, at, axis, profile.map(([a, b]) => [a * r, b * r]), n)
  }

  // Each chevron has a recessed groove and a full-height contact patch.
  // Match the angular spacing of the shoulders at the edges of the tread.
  const blocks = wood ? 28 : 36
  const tread = [
    [-.134, .962, 0], [-.092, .994, -.053], [-.067, 1, -.083],
    [-.029, 1, -.256], [-.017, .985, -.312], [.017, .985, .312],
    [.029, 1, .256], [.067, 1, .083], [.092, .994, .053], [.134, .962, 0],
  ]
  m.panel(rubber, tread.map(([d, a, shift]) => Array.from({ length: blocks * 3 + 1 }, (_, i) => {
    const offset = shift ? [0, .083, .917][i % 3] : i % 3 / 3
    const groove = shift && i % 3 === 0 ? .013 : 0
    return polar(d, a - groove, (Math.floor(i / 3) + offset + shift) * tau / blocks)
  })), side < 0, (i, j) => j === 4 || j === 5 || i % 3 === 0 ? .53 : 1)
  turn(rubber, [
    [.669, -.124], [.755, -.171], [.822, -.181], [.878, -.176], [.923, -.158], [.962, -.134],
  ], blocks * 3)
  turn(rubber, [[.962, .134], [.941, .153], [.923, .159]], blocks * 3)
  turn(wood ? rubber : whitewall, [[.923, .159], [.897, .173], [.85, .182], [.788, .18], [.757, .172]], blocks * 3)
  turn(rubber, [[.757, .172], [.741, .175], [.729, .166], [.713, .159], [.68, .131]], blocks * 3)
  turn(wood ? steel : nickel, [[.681, .13], [.70, .153], [.694, .166], [.677, .175], [.657, .17]])
  turn(p.rim, [[.657, .17], [.624, .15], [.614, .129], [.618, .085], [.61, .048],
    [.61, -.10], [.642, -.147], [.702, -.146]])

  m.rod(shade, polar(-.15), polar(-.058), .345 * r, 32)
  m.rod(p.rim, polar(-.09), polar(.132), .198 * r, 24)
  if (wood) {
    for (let i = 0; i < 12; i++) {
      const a = i * tau / 12
      m.rod(p.rim, polar(.03, .161, a), polar(.016, .454, a), .031, 10, .017, false)
      m.rod(p.rim, polar(.016, .454, a), polar(.006, .62, a), .017, 10, .023, false)
      m.rod(steel, polar(.018, .578, a), polar(.01, .617, a), .024, 8, .025, false)
    }
  } else {
    const count = p.kind === 'gatsby' ? 72 : 60
    for (let i = 0; i < count; i++) {
      const a = i * tau / count
      const bank = i % 2 ? -1 : 1
      const lead = (i % 4 < 2 ? 1 : -1) * .56
      m.rod(bank > 0 ? nickel : steel, polar(bank * .097, .17, a + lead),
        polar(bank * .044, .618, a), .0035, 5, .0028, false)
      m.rod(nickel, polar(bank * .049, .573, a + lead * .026), polar(bank * .044, .616, a),
        .005, 5, .007, false)
    }
    turn(p.stripe, [[.648, .167], [.635, .16]])
  }
  m.rod(steel, polar(.102, .637, 3.84), polar(.138, .539, 3.84), .006, 7)
  m.rod(brass, polar(.138, .54, 3.84), polar(.145, .52, 3.84), .009, 7)

  turn(nickel, [[.196, .078], [.21, .09], [.214, .128], [.205, .146], [.189, .16], [.135, .165]], 32)
  m.rod(wood ? black : p.rim, polar(.161), polar(.184), .155 * r, 28)
  for (let j = 0; j < 8; j++) {
    const a = j * tau / 8 + .17
    m.rod(wood ? steel : brass, polar(.155, .176, a), polar(.176, .176, a), .008, 6)
  }
  m.rod(wood ? brass : nickel, polar(.18), polar(.23), .114 * r, 8, .098 * r)
  m.rod(black, polar(.226), polar(.234), .076 * r, 20)
  m.rod(brass, polar(.234), polar(.241), .051 * r, 8, .04 * r)
  if (!wood) {
    for (const s of sides) {
      m.pipe(nickel, [polar(.213, .084 * s, 1.04), polar(.224, .179 * s, .893),
        polar(.194, .279 * s, .756)], .014, 6, 8)
      m.oval(nickel, polar(.194, .279 * s, .756), [.014, .014, .014], 8)
    }
  }
}

/** Pressed wings with a crowned top, rolled lips and a long sweep to the step. */
function fender(m: Workshop, p: Car, s: number, front: boolean) {
  const r = p.radius
  const ground = p.step / r
  const points = front ? [
    [-2.55, ground], [-2.09, ground + .02], [-1.69, 1.13], [-1.28, 1.59],
    [-.99, 1.91], [-.61, 2.15], [-.15, 2.25], [.32, 2.22], [.71, 2.08],
    [1.06, 1.8], [1.27, 1.45], [1.39, 1.17],
  ] : [
    [-1.51, .98], [-1.32, 1.34], [-1.1, 1.75], [-.86, 1.99], [-.53, 2.17],
    [-.11, 2.25], [.34, 2.22], [.72, 2.07], [1.03, 1.8], [1.27, 1.43],
    [1.55, 1.08], [1.86, ground + .02], [2.12, ground],
  ]
  const axle = front ? p.front : p.rear
  const line = spline(points.map(([z, y]) => [0, r * y, axle + z * r]), 44)
  const inner = p.track - .174
  const outer = p.width / 2 - .009
  const section = [
    [inner, -.061], [inner, -.025], [inner + .009, -.012], [inner + .023, -.006],
    [p.track - .063, .011], [p.track, .014], [p.track + .047, .012],
    [outer - .067, .006], [outer - .048, .002], [outer - .039, .004],
    [outer - .031, 0], [outer - .014, -.008], [outer - .004, -.018],
    [outer, -.035], [outer, -.055], [outer - .007, -.065],
    [outer - .018, -.067], [p.track, -.045], [inner, -.061],
  ]
  const rows = line.map(([, y, z], j) => {
    const taper = .136 * (2 * j / (line.length - 1) - 1) ** 6
    return section.map(([x, dy]): V => [s * (x - (x - p.track) * taper), y + dy, z])
  })
  m.panel(p.wings, rows, s > 0, i => i > 15 || i < 2 ? .42 : 1)
  const [a, b] = [line[0], line.at(-1)!]
  for (const [, y, z] of [a, b]) {
    m.box(p.wings, [s * (inner + outer) / 2, y - .03, z], [(outer - inner) * .867, .069, .021], .009)
  }
  m.pipe(p.kind === 'ford' ? black : nickel, rows.map(row => row[14]), .008, 47, 7)
  m.pipe(p.stripe, rows.map(row => row[9]), .004, 47, 5)
}

function bumpers(m: Workshop, p: Car, end: number) {
  const z = end * (p.length / 2 - .074)
  const y = p.step + .018
  const half = p.width * .423
  const early = p.kind === 'ford'
  const finish = early ? steel : nickel
  for (const s of sides) {
    m.rod(black, [s * p.body * .67, y, z - end * .022],
      [s * p.body * .67, y, z - end * .69], .024, 7)
    m.box(finish, [s * half * .59, y, z + end * .044], [.062, .237, .06], .019)
    m.box(black, [s * half * .59, y, z + end * .064], [.032, .161, .019])
    for (const t of sides) {
      m.rod(finish, [s * half * .864, y + t * .042, z + end * .022],
        [s * half * .864, y + t * .042, z + end * .035], .013, 6)
    }
  }
  for (const h of early ? [y] : [y - .042, y + .042]) {
    m.box(finish, [0, h, z], [2 * half, early ? .074 : .05, .048], .014)
    for (const s of sides) {
      m.pipe(finish, [[s * (half - .016), h, z], [s * (half + .058), h, z - end * .026],
        [s * (half + .056), h, z - end * .087], [s * (half - .19), h, z - end * .175]], .022, 7)
    }
  }
  const digits = { gatsby: '33-477', ford: '6-8411', taxi: '17-236', coupe: '52-487', roadster: '1-9172' }
  m.box(black, [0, y + .136, z], [.339, .116, .018], .007)
  m.box(yellow, [0, y + .136, z + end * .009], [.319, .092, .009])
  m.box(black, [0, y + .136, z + end * .014], [.309, .082, .006])
  letters(m, yellow, digits[p.kind], [0, y + .145, z + end * .018], .047, end)
  letters(m, yellow, 'NY 1922', [0, y + .108, z + end * .018], .014, end)
  for (const s of sides) m.rod(nickel, [s * .142, y + .137, z], [s * .142, y + .137, z + end * .023], .006, 8)
}

export function chassis(m: Workshop, p: Car) {
  const r = p.radius
  m.box(shade, [0, p.floor - .063, .05], [p.body * 1.42, .158, p.length - .98], .038)
  m.oval(black, [0, r - .019, p.rear], [.16, .134, .14])
  m.rod(black, [0, r - .019, p.rear], [0, r, p.front], .056)
  for (const axle of [p.front, p.rear]) {
    m.rod(black, [-p.track, r, axle], [p.track, r, axle], .044)
    for (const s of sides) {
      wheel(m, p, [s * p.track, r, axle], s)
      fender(m, p, s, axle === p.front)
      const x = s * p.body * .74
      m.pipe(steel, [[x, r + .052, axle - .56], [x, r - .068, axle], [x, r + .052, axle + .56]], .018, 8, 5)
      m.rod(black, [x, r - .046, axle], [s * p.track, r, axle], .027, 6)
    }
  }
  for (const s of sides) {
    const x = s * p.track
    const mid = (p.rear + p.front) / 2
    const length = p.front - p.rear - 3.5 * r
    m.box(p.wings, [x, p.step - .042, mid], [.38 * p.width / 2, .088, length], .021)
    m.box(rubber, [x, p.step + .001, mid], [.307, .014, length - .12])
    m.box(nickel, [s * (p.width / 2 - .017), p.step - .024, mid], [.034, .028, length], .007)
    for (let j = -1; j <= 1; j++) {
      m.box(steel, [x + j * .092, p.step + .01, mid], [.013, .009, length - .132])
    }
    for (let j = -9; j <= 9; j++) {
      if (j % 6) m.rod(rubber, [x + j * .0153, p.step + .008, mid - length * .423],
        [x + j * .0153, p.step + .008, mid + length * .423], .004, 6)
    }
    m.box(black, [s * p.body, p.step + .051, mid], [.053, .175, length], .015)
    bumpers(m, p, s)
  }
  if (p.kind === 'gatsby') {
    for (const s of sides) {
      const x = s * (p.track + .013)
      const y = p.step + r + .02
      const z = p.screen + .35
      m.rod(nickel, [s * .45, y, z], [x, y, z], .048)
      wheel(m, p, [x, y, z], s)
      for (const d of sides) {
        m.rod(steel, [x, p.step, z + d * .26], [x, y - .32, z + d * .26], .022)
      }
      m.rod(nickel, [x, y + r - .018, z], [x, y + r + .085, z], .011)
      m.rod(nickel, [x, y + r + .12, z + .018], [x, y + r + .12, z - .013], .066, 16)
      m.rod(steel, [x, y + r + .12, z - .013], [x, y + r + .12, z - .016], .059, 16)
    }
  } else if (p.kind === 'coupe' || p.kind === 'ford') {
    const z = -p.length / 2 + .269
    m.rod(black, [0, p.seat, z], [0, p.seat, z + .35], .083)
    wheel(m, p, [0, p.seat, z], 0)
  }
}
