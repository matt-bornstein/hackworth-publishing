import { stitches, sunburst } from './fittings.ts'
import { letters } from './lettering.ts'
import { rig } from './rigging.ts'
import {
  cleat, coil, copper, cord, deck, fir, hull, mahogany, navy, offset, pennant, side, topside, white,
  type Frame, type Station,
} from './shipyard.ts'
import {
  brass, ivory, lacquer, matte, nickel, satin, shade, sides, tau, walnut, type V, type Workshop,
} from './workshop.ts'

const lines: Station[] = [
  [-10.32, 1.019, 1.476, -7.811, .042, -7.603, .053],
  [-9.42, 1.411, 1.383, -7.12, .804, -6.921, .376],
  [-8.05, 1.704, 1.271, -6.28, 1.356, -6.02, .769],
  [-6.11, 1.956, 1.206, -4.94, 1.765, -4.756, 1.016],
  [-3.83, 2.117, 1.163, -3.04, 2.008, -2.867, 1.209],
  [-1.28, 2.183, 1.162, -.94, 2.061, -.928, 1.303],
  [1.22, 2.147, 1.214, 1.23, 1.975, 1.14, 1.247],
  [3.45, 1.946, 1.326, 3.31, 1.755, 2.99, 1.158],
  [5.563, 1.519, 1.481, 5.232, 1.246, 4.94, .917],
  [7.011, 1.078, 1.621, 6.571, .792, 6.24, .621],
  [8.59, .421, 1.743, 7.812, .302, 7.59, .268],
  [9.515, .012, 1.852, 8.553, .014, 8.337, .062],
]
const pane = lacquer(0x163246)
const vermilion = matte(0xb5492e)

function rail(m: Workshop, frames: Frame[], s: number) {
  for (const dy of [.329, .632]) {
    const points = frames.map(f => offset(side(f.rail, s), 0, dy))
    const trim = dy > .6 ? walnut : nickel
    const r = dy > .6 ? .036 : .011
    m.pipe(trim, points, r, 62, dy > .6 ? 9 : 6)
    if (s === 1) m.rod(trim, points[0], side(points[0], -1), r)
  }
  for (let i = 0; i < frames.length; i += 2) {
    const p = side(frames[i].rail, s)
    m.rod(brass, p, offset(p, 0, .633), .021, 9, .017)
    m.rod(brass, p, offset(p, 0, .083), .048, 7)
    m.rod(brass, offset(p, 0, .299), offset(p, 0, .357), .032, 9)
    m.rod(brass, offset(p, 0, .573), offset(p, 0, .619), .024, 9, .039)
  }
  for (const i of [4, 9, 26]) cleat(m, offset(side(frames[i].rail, s), -s * .207), 1.49)
  // Align each porthole to the local run of the hull.
  for (const i of [9, 11, 13, 16, 18, 20, 23, 25]) {
    const p = topside(frames[i], .634, s)
    const prev = topside(frames[i - 1], .634)
    const next = topside(frames[i + 1], .634)
    const slope = (next[0] - prev[0]) / (next[2] - prev[2])
    const axis: V = [s, -.035, -slope]
    const face = (t: number): V => offset(p, s * t, -.035 * t, -slope * t)
    m.rod(brass, face(-.045), face(.032), .139, 32)
    m.rod(pane, face(.032), face(.038), .093, 32)
    m.ring(brass, face(.036), axis, .106, .014, 16, 5)
    for (let j = 0; j < 8; j++) {
      const dy = .128 * Math.cos(j * tau / 8), dz = .128 * Math.sin(j * tau / 8)
      const dx = s * (slope * dz + .035 * dy)
      m.rod(nickel, offset(face(.029), dx, dy, dz), offset(face(.039), dx, dy, dz), .008, 6)
    }
  }
  const ring: V = [s * 1.97, 1.59, -6.558]
  m.ring(ivory, ring, [1, 0, 0], .333, .068, 40, 10)
  for (let i = 0; i < 4; i++) {
    const a = tau * (i + .5) / 4
    const pt = (t: number) => offset(ring, 0, .333 * Math.cos(t), .333 * Math.sin(t))
    m.pipe(vermilion, [pt(a - .211), pt(a), pt(a + .211)], .073, 3, 8)
    const grip = Array.from({ length: 7 }, (_, j): V => {
      const t = j / 6, r = .381 + .077 * Math.sin(t * Math.PI)
      return offset(ring, s * .024, r * Math.cos(a + t * tau / 4), r * Math.sin(a + t * tau / 4))
    })
    m.pipe(cord, grip, .015, 13, 6)
  }
  for (const t of sides) m.rod(walnut, offset(ring, -s * .1, .259, t * .179),
    offset(ring, 0, .269, t * .179), .033)
}

function deckhouse(m: Workshop, z: number, w: number, length: number, top: number, count: number) {
  m.box(mahogany, [0, (1.142 + top) / 2, z], [2 * w, top - 1.142, length], .079)
  m.box(white, [0, top + .038, z], [2 * w + .164, .143, length + .198], .065)
  m.box(walnut, [0, top - .046, z], [2 * w + .134, .052, length + .157], .024)
  m.box(walnut, [0, top + .117, z], [1.238, .145, length * .643], .043)
  for (const s of sides) {
    for (let i = 0; i < count; i++) {
      const dz = (i - (count - 1) / 2) * (length - .531) / count
      m.box(brass, [s * w, top - .303, z + dz], [.05, .291, .517], .023)
      m.box(pane, [s * (w + .021), top - .303, z + dz], [.034, .239, .459], .015)
      m.box(walnut, [s * (w + .037), top - .303, z + dz], [.029, .234, .024])
      for (const t of sides) {
        m.rod(brass, [s * (w + .028), top - .167, z + dz + t * .213],
          [s * (w + .028), top - .167, z + dz + t * .122], .017)
      }
    }
    // Hinged skylights under sloping brass guards.
    m.box(pane, [s * .291, top + .238, z], [.565, .049, length * .579], .021, [0, 0, -s * .207])
    for (let j = -3; j <= 3; j++) {
      const dz = j * length * .089
      m.rod(brass, [0, top + .338, z + dz], [s * .596, top + .216, z + dz], .014, 6)
    }
    m.rod(fir, [s * (w - .132), top + .246, z - length * .439],
      [s * (w - .132), top + .246, z + length * .439], .033)
    m.rod(brass, [s * (w + .011), top - .529, z - length * .476],
      [s * (w + .011), top - .529, z + length * .476], .019)
    for (let j = -1; j <= 1; j++) {
      const at: V = [s * (w - .132), top + .095, z + j * length * .378]
      m.rod(brass, at, offset(at, 0, .159), .029)
    }
  }
  m.rod(mahogany, [0, top + .302, z - length * .31], [0, top + .302, z + length * .31], .041)
  m.box(walnut, [0, top - .331, z - length / 2], [.926, .608, .113], .04)
  for (let i = 0; i < 6; i++) {
    m.box(mahogany, [0, top - .144 - i * .08, z - length / 2 - .076],
      [.791, .062, .064], 0, [-.33, 0, 0])
  }
  sunburst(m, [0, top + .026, z - length / 2 - .104], .206, navy, -1)
}

function binnacle(m: Workshop) {
  const at: V = [0, 2.234, -7.296]
  m.rod(brass, offset(at, 0, 0, .096), at, .154, 32, .127)
  m.rod(ivory, at, offset(at, 0, 0, -.005), .111, 28)
  m.ring(brass, at, [0, 0, 1], .118, .009, 28)
  for (let j = 0; j < 32; j++) {
    const a = j * tau / 32
    const rose = (r: number): V => offset(at, r * Math.sin(a), r * Math.cos(a), -.008)
    m.rod(j === 0 ? vermilion : navy, rose(j % 4 ? .088 : .024), rose(.101), j % 4 ? .002 : .008, 5, .001)
  }
  m.rod(brass, at, offset(at, 0, 0, -.013), .015, 10)
  for (const s of sides) {
    m.rod(brass, [.121 * s, 2.219, -7.113], [.295 * s, 2.219, -7.113], .029)
    m.oval(s < 0 ? lacquer(0x205b4a) : lacquer(0xa43926), [.284 * s, 2.219, -7.113], [.081, .081, .081], 16)
  }
}

function helm(m: Workshop) {
  const centre: V = [0, 2.033, -7.32]
  m.rod(brass, [0, 1.286, -7.117], [0, 2.187, -7.117], .124, 12, .088)
  m.rod(walnut, [0, 1.251, -7.117], [0, 1.434, -7.117], .228, 12)
  m.oval(brass, [0, 2.21, -7.117], [.184, .156, .171], 20)
  binnacle(m)
  m.ring(walnut, centre, [0, 0, 1], .446, .041, 48, 10)
  m.ring(brass, offset(centre, 0, 0, -.038), [0, 0, 1], .442, .009, 48, 6)
  m.rod(brass, offset(centre, 0, 0, -.078), offset(centre, 0, 0, .204), .106, 12)
  for (let i = 0; i < 10; i++) {
    const a = tau * i / 10
    const tip = offset(centre, .594 * Math.cos(a), .594 * Math.sin(a))
    const radial = (r: number) => offset(centre, r * Math.cos(a), r * Math.sin(a))
    m.rod(fir, centre, tip, .024, 6, .019, false)
    m.rod(brass, radial(.477), radial(.505), .029, 9, .026)
    m.rod(walnut, radial(.502), tip, .021, 10, .033)
    m.oval(walnut, tip, [.034, .034, .034], 12)
  }
  for (const s of sides) {
    m.box(walnut, [s * 1.053, 1.471, -7.496], [.521, .378, 2.121], .062)
    m.box(satin(0x2a4853), [s * 1.053, 1.691, -7.496], [.538, .137, 2.12], .058)
    m.rod(ivory, [s * .789, 1.716, -8.49], [s * .789, 1.716, -6.502], .008)
    stitches(m, 77, u => [s * .782, 1.712, -8.49 + u * 1.988], ivory, .002)
  }
}

function deckFittings(m: Workshop, s: number) {
  // Paired raised boarding gratings by the forward trunk. The tops are
  // level even though the adjacent planking follows the sheer and camber.
  m.box(walnut, [s * 1.459, 1.329, .49], [.72, .236, 1.115], .024)
  m.box(shade, [s * 1.459, 1.449, .49], [.676, .009, 1.084])
  for (let j = -5; j <= 5; j++) {
    m.box(fir, [s * 1.459, 1.462, .49 + .096 * j], [.688, .018, .069])
  }
  for (let j = -2; j <= 5; j++) {
    const x = s * (1.33 + j * .088)
    m.box(mahogany, [x, 1.479, .49], [.07, .022, 1.089], .005)
    for (const t of sides) m.rod(brass, [x, 1.486, .49 + t * .5], [x, 1.492, .49 + t * .5], .009, 8)
  }

  // Warping drums, their flared bronze cheeks and belayed lines.
  const drum: V = [s * .439, 1.644, 6.874]
  m.turn(brass, drum, [0, 1, 0], [[.179, 0], [.179, .077], [.127, .094],
    [.116, .123], [.106, .179], [.116, .248], [.142, .266], [.161, .281],
    [.167, .312], [.143, .348], [.067, .364]], 28)
  m.rod(walnut, offset(drum, 0, .349), offset(drum, 0, .381), .072, 8)
  for (let i = 0; i < 4; i++) m.ring(cord, offset(drum, 0, .135 + i * .032), [0, 1, 0], .129, .017, 20, 6)
  m.pipe(cord, [offset(drum, s * .126, .226), [s * .577, 1.839, 7.463], [s * .447, 1.76, 8.163],
    [s * .422, 1.621, 8.613]], .017, 15)
  cleat(m, [s * .431, 1.477, 4.698], 1.2)
  m.pipe(cord, [[s * .431, 1.546, 4.698], [s * .681, 1.51, 5.137],
    [s * .65, 1.609, 5.786], offset(drum, -s * .128, .135)], .017, 14)

  const end = coil(m, [s * 1.09, 1.385, 3.228], .226, .019)
  m.pipe(cord, [end, offset(end, 0, .016, .104), [s * 1.512, 1.346, 3.677], [s * 1.841, 1.329, 3.453]], .018, 16)
  // Brass lanterns with red/green bull's-eye glass by the forward skylight.
  const lamp: V = [s * .961, 2.074, 2.475]
  m.rod(brass, lamp, offset(lamp, 0, .082), .113, 16)
  m.rod(lacquer(s < 0 ? 0x156457 : 0xa21614), offset(lamp, 0, .082), offset(lamp, 0, .26), .089, 20)
  m.rod(brass, offset(lamp, 0, .26), offset(lamp, 0, .337), .111, 16, .042)
  for (let j = 0; j < 6; j++) {
    const dx = Math.cos(j * tau / 6) * .094, dz = Math.sin(j * tau / 6) * .094
    m.rod(brass, offset(lamp, dx, .069, dz), offset(lamp, dx, .277, dz), .008)
  }
}

export function yacht(m: Workshop) {
  const frames = hull(m, 'yacht', lines)
  deck(m, frames, 29, .077)
  const fin = [[-6.25, -.604], [-4.91, -1.944], [-3.59, -2.338], [.31, -2.291], [2.892, -1.735], [5.14, -.681]]
  m.panel(copper, fin.map(([z, y]) => [[-.107, y, z], [.107, y, z]]))
  for (const s of sides) {
    rail(m, frames, s)
    deckFittings(m, s)
    m.panel(copper, fin.map(([z, y]) => [[s * .107, y, z], [s * .138, -.402, z]]), s < 0)
    m.pipe(brass, [[s * .849, 1.501, 5.198], [s * .849, 1.944, 5.198],
      [s * .849, 2.063, 5.323], [s * .849, 2.076, 5.414]], .108, 15, 16)
    m.rod(brass, [s * .849, 2.08, 5.399], [s * .849, 2.08, 5.551], .114, 16, .184)
    m.rod(shade, [s * .849, 2.08, 5.551], [s * .849, 2.08, 5.557], .149, 16)
    m.ring(brass, [s * .849, 2.08, 5.557], [0, 0, 1], .168, .019, 24, 7)
    m.rod(brass, [-.718, 1.101 + .135 * s, -10.384], [.718, 1.101 + .135 * s, -10.384], .007)
    m.rod(brass, [.717 * s, .963, -10.384], [.717 * s, 1.235, -10.384], .007)
    sunburst(m, [s * .855, 1.102, -10.324], .085, navy, -1)
  }
  deckhouse(m, -3.88, 1.232, 3.751, 2.092, 4)
  deckhouse(m, 1.156, 1.115, 3.211, 1.973, 3)
  helm(m)
  m.box(mahogany, [0, 1.574, 5.314], [1.141, .204, .945], .047)
  m.box(white, [0, 1.687, 5.314], [1.086, .076, .897], .027)
  m.box(navy, [0, 1.101, -10.343], [1.532, .32, .076], .03)
  letters(m, brass, 'TUOLOMEE', [0, 1.098, -10.385], .151, -1)
  m.rod(fir, [0, 1.471, -9.908], [0, 3.076, -10.167], .031)
  pennant(m, [0, 2.749, -10.114], 1.231, .517, vermilion)
  rig(m, frames)
}
