import { instrument, stitches, sunburst } from './fittings.ts'
import {
  black, brass, glass, ivory, lacquer, lens, library, matte, nickel, satin, sides, steel, tau,
  walnut, Workshop, type V,
} from './workshop.ts'
import {
  cleat, coil, cord, deck, fir, hull, mahogany, navy, offset, pennant, side, teak, topside,
  type BoatKind, type Frame, type Station,
} from './shipyard.ts'
import { yacht } from './yacht.ts'

const launchLines: Station[] = [
  [-2.746, .648, .502, -2.711, .527, -2.656, .186],
  [-2.212, .731, .471, -2.202, .627, -2.187, .237],
  [-1.455, .805, .451, -1.45, .704, -1.45, .31],
  [-.563, .852, .466, -.564, .748, -.562, .353],
  [.236, .846, .503, .22, .733, .205, .367],
  [1.045, .742, .558, 1.021, .621, .975, .334],
  [1.79, .532, .634, 1.726, .418, 1.649, .253],
  [2.39, .226, .716, 2.267, .161, 2.19, .143],
  [2.746, .014, .759, 2.536, .009, 2.476, .022],
]

const skiffLines: Station[] = [
  [-1.774, .405, .387, -1.682, .291, -1.652, .076],
  [-1.45, .518, .352, -1.412, .389, -1.401, .119],
  [-.98, .609, .325, -.964, .466, -.951, .157],
  [-.431, .659, .316, -.431, .505, -.431, .178],
  [.087, .662, .325, .087, .499, .087, .189],
  [.655, .571, .356, .62, .42, .593, .176],
  [1.162, .39, .404, 1.095, .286, 1.046, .123],
  [1.567, .157, .446, 1.461, .112, 1.415, .076],
  [1.774, .012, .474, 1.639, .009, 1.601, .018],
]

// Worn crown on each footboard and thwart. The grain bends around a small
// depression in the timber and runs off the rounded ends of the board.
function board(m: Workshop, at: V, length: number, width: number, across: boolean) {
  const phase = at[0] * 13.7 + at[2] * 6.17
  const centre = .623 * Math.sin(phase)
  const rows = Array.from({ length: 43 }, (_, j) => {
    const t = j / 21 - 1, along = length * t / 2
    return Array.from({ length: 17 }, (_, i): V => {
      const u = i / 8 - 1
      const eye = Math.exp(-((t - centre) ** 2 * 91 + u * u * 11))
      const cross = u * (width * .5 + .024 * eye)
      const grain = .00056 * Math.cos(147 * cross + phase + Math.sin(t * 8))
      const y = .0013 + grain - .0024 * (eye + t ** 12 + u ** 8)
      return across ? offset(at, along, y, cross) : offset(at, cross, y, along)
    })
  })
  m.panel(fir, rows, !across, (i, j) =>
    .964 + .089 * Math.sin(i * 2.163 + j * .065 + phase) - .28 * Math.exp(-((j / 21 - 1 - centre) ** 2 * 91 + (i - 8) ** 2 * .172)))
}

function well(m: Workshop, frames: Frame[], launch: boolean) {
  const inside = launch ? walnut : teak
  const inset = launch ? .116 : .029
  const floor = .076 // keep the sole just clear of the water surface
  const inner = (f: Frame, t: number, s: number): V =>
    offset(topside(f, t + (1 - t) * floor / f.rail[1], s), -inset * s)
  for (const s of sides) {
    if (launch) {
      m.panel(inside, frames.map(f => [0, .25, .51, .74, .95, 1].map(t => inner(f, t, s))), s > 0,
        i => [.38, .66, .81, .95, 1, .93][i])
    } else {
      for (let k = 0; k < 4; k++) {
        const lap = [[0, 0], [.02, .003], [.08, .0026], [.56, .004], [.965, .002], [1, 0]]
        m.panel(teak, frames.map(f => lap.map(([t, d]) => offset(inner(f, (k + t) * .25, s), -s * d))),
          s > 0, (i, j) => [.43, .82, 1, .93, .78, .39][i] * (.65 + .117 * k + .053 * Math.sin(j + 2 * k)))
      }
    }
    m.panel(launch ? mahogany : walnut, frames.map(f => [inner(f, 1, s), side(f.rail, s)]), s > 0)
    const end = s < 0 ? frames[0] : frames.at(-1)!
    m.panel(inside, [0, .23, .58, 1].map(t => [inner(end, t, -1), inner(end, t, 1)]), s > 0)
    if (launch) {
      m.pipe(mahogany, frames.map(f => inner(f, 1, s)), .029, 28, 9)
      m.pipe(nickel, frames.map(f => offset(inner(f, 1, s), -s * .023, .014)), .008, 24)
    }
    m.pipe(fir, frames.map(f => inner(f, .717, s)), .019, frames.length * 2, 8)
    m.pipe(walnut, frames.map(f => inner(f, .173, s)), .013, frames.length * 2, 8)
  }
  m.panel(inside, frames.map(f => [inner(f, 0, -1), inner(f, 0, 1)]), true)
  const aft = inner(frames[0], 0, 1)[2]
  const bow = inner(frames.at(-1)!, 0, 1)[2]
  for (let j = -2; j <= 2; j++) {
    const mid = (aft + bow) / 2
    m.box(launch ? teak : fir, [j * .116, floor + .012, mid], [.108, .026, (bow - aft) * .79], .006)
    if (!launch) board(m, [j * .116, floor + .025, mid], (bow - aft) * .79 - .014, .095, false)
    for (const s of sides) {
      const z = mid + (bow - aft) * s * .346
      m.rod(brass, [j * .116, floor + .022, z], [j * .116, floor + .027, z], .006, 8)
    }
  }
}

function settee(m: Workshop, z: number, w: number, y: number) {
  const hide = satin(0x2c544f)
  m.box(walnut, [0, y / 2 - .033, z], [2 * w, y - .047, .436], .03)
  m.box(hide, [0, y, z], [2 * w, .128, .485], .056)
  m.box(hide, [0, y + .176, z - .243], [2 * w, .387, .132], .053, [-.127, 0, 0])
  const pleats = Array.from({ length: 81 }, (_, i) => (w - .032) * (i / 40 - 1))
  const crease = (i: number) => [1, .387, .175, .033, 0, .033, .175, .387][i % 8]
  const back = [[.042, -.163], [.096, -.146], [.171, -.158], [.246, -.166],
    [.323, -.178], [.346, -.196], [.364, -.227], [.367, -.255]]
  const seat = [[-.179, .069], [-.13, .082], [.027, .077], [.149, .078],
    [.184, .074], [.219, .054], [.236, .028], [.24, .005]]
  m.panel(hide, back.map(([dy, dz]) => pleats.map((x, i): V => [x, y + dy, z + dz - .014 * crease(i)])),
    false, i => 1 - .379 * crease(i))
  m.panel(hide, seat.map(([dz, dy]) => pleats.map((x, i): V => [x, y + dy - .012 * crease(i), z + dz])),
    true, i => 1 - .379 * crease(i))
  m.rod(ivory, [-w + .031, y + .353, z - .204], [w - .031, y + .353, z - .204], .006)
  m.rod(ivory, [-w + .031, y + .046, z + .227], [w - .031, y + .046, z + .227], .006)
  stitches(m, 74, t => [(2 * t - 1) * (w - .043), y + .353, z - .198], walnut)
  for (const s of sides) {
    m.pipe(ivory, back.map(([dy, dz]) => [s * (w - .032), y + dy, z + dz - .012]), .006, 19)
    m.pipe(ivory, seat.map(([dz, dy]) => [s * (w - .032), y + dy - .012, z + dz]), .006, 18)
    m.rod(brass, [s * (w - .085), y - .111, z + .194], [s * (w - .085), y - .111, z + .245], .026, 12)
  }
}

function engineHatch(m: Workshop, frames: Frame[]) {
  const foredeck = frames.slice(15, 20)
  const at = (f: Frame, u: number): V => [u * f.rail[0], f.rail[1] + .035 * (1 - u * u) + .004, f.rail[2]]
  m.pipe(nickel, foredeck.map(f => at(f, 0)), .008, 20, 8)
  for (const s of sides) {
    const edge = foredeck.map(f => at(f, s * .434))
    m.pipe(walnut, edge, .006, 20, 7)
    for (const f of [foredeck[0], foredeck.at(-1)!]) {
      m.pipe(walnut, [at(f, 0), at(f, s * .217), at(f, s * .434)], .006, 8)
      m.rod(nickel, offset(at(f, s * .31), 0, .002), offset(at(f, s * .31), 0, .011), .013, 10)
    }
    for (let j = 0; j < 9; j++) {
      const z = 1.278 + j * .063
      const y = .612 + .104 * (z - 1.278)
      const a: V = [s * .071, y + .004, z], b: V = [s * .205, y, z]
      m.rod(black, a, b, .011, 8)
      m.rod(nickel, offset(a, 0, .005, .009), offset(b, 0, .005, .009), .009, 8)
    }
    m.pipe(nickel, [[s * .168, .672, 1.833], [s * .153, .705, 1.848],
      [s * .083, .708, 1.848], [s * .07, .673, 1.833]], .007, 12)
  }
}

function launch(m: Workshop) {
  const frames = hull(m, 'launch', launchLines)
  deck(m, frames.slice(0, 4), 13, .018, mahogany)
  well(m, frames.slice(3, 9), true)
  deck(m, frames.slice(8, 11), 15, .023, mahogany)
  well(m, frames.slice(10, 16), true)
  deck(m, frames.slice(15), 15, .035, mahogany)
  engineHatch(m, frames)
  settee(m, -1.721, .564, .261)
  settee(m, .013, .606, .292)
  m.box(mahogany, [0, .452, .997], [1.268, .249, .092], .035)
  m.box(black, [0, .462, .951], [.479, .161, .024], .011)
  for (const [i, kind] of (['fuel', 'speed', 'oil'] as const).entries()) {
    instrument(m, [(i - 1) * .131, .463, .938], i === 1 ? .065 : .053, kind)
  }
  sunburst(m, [-.409, .466, .951], .124, navy, -1)
  sunburst(m, [0, .316, -2.747], .132, navy, -1)
  const helm: V = [.327, .598, .54]
  m.rod(nickel, [.327, .389, 1.023], helm, .026)
  m.ring(walnut, helm, [0, .65, -1], .172, .013, 40, 10)
  m.rod(brass, offset(helm, 0, -.01, .02), offset(helm, 0, .018, -.028), .034, 16)
  m.rod(navy, offset(helm, 0, .016, -.027), offset(helm, 0, .021, -.033), .024, 16)
  for (let i = 0; i < 3; i++) {
    const a = tau * i / 3
    m.rod(brass, helm, offset(helm, .172 * Math.sin(a), .144 * Math.cos(a), .094 * Math.cos(a)), .01)
  }
  m.rod(nickel, [0, .588, 1.067], [0, .933, .911], .014)
  const lead = coil(m, [.219, .512, -2.487], .119, .011)
  m.pipe(cord, [lead, [.379, .508, -2.409], [.469, .512, -2.373],
    [.503, .514, -2.427], [.443, .497, -2.531], [.337, .507, -2.639]], .011, 24, 8)
  for (const s of sides) {
    const a: V = [0, .588, 1.067]
    const b: V = [s * .664, .559, .972]
    const c: V = [s * .641, .883, .812]
    const d: V = [0, .933, .911]
    m.quad(glass, a, b, c, d)
    m.rod(nickel, a, b, .016, 12)
    m.rod(nickel, b, c, .016, 12)
    m.rod(nickel, c, d, .016, 12)
    m.rod(black, offset(b, -s * .017, .015), offset(c, -s * .017, -.014), .005)
    m.rod(brass, b, offset(b, s * .036), .023, 16)
    m.rod(nickel, c, [s * .685, .514, .452], .012)
    // Polished ventilator cowls and a pair of spring cleats.
    const x = s * .346
    m.pipe(nickel, [[x, .582, 1.317], [x, .702, 1.317], [x, .731, 1.414]], .056, 14, 16)
    m.rod(black, [x, .731, 1.409], [x, .731, 1.421], .047, 20)
    m.ring(brass, [x, .731, 1.417], [0, 0, 1], .051, .006)
    m.ring(nickel, [x, .613, 1.317], [0, 1, 0], .064, .011)
    cleat(m, [s * .479, .481, -2.407], .79)
    m.rod(nickel, [s * .502, .324, -2.724], [s * .502, .324, -2.78], .056, 12)
    m.rod(black, [s * .502, .324, -2.777], [s * .502, .324, -2.783], .044, 12)
    m.pipe(nickel, [[s * .746, .46, -.901], [s * .746, .519, -.859],
      [s * .752, .526, -.371], [s * .752, .485, -.32]], .013, 21, 8)
    for (const f of frames.slice(1, 22)) {
      const rivet = topside(f, .816, s)
      m.rod(brass, offset(rivet, -s * .005), offset(rivet, s * .006), .008, 7)
    }
  }
  cleat(m, [0, .741, 2.392], .766)
  m.rod(brass, [0, .693, 2.123], [0, .793, 2.123], .067, 12)
  m.oval(lens, [0, .805, 2.123], [.059, .043, .059], 20)
  m.ring(nickel, [0, .794, 2.123], [0, 1, 0], .06, .007)
  m.rod(brass, [0, .48, -2.253], [0, 1.184, -2.382], .014)
  pennant(m, [0, 1.055, -2.357], .418, .215, matte(0x93291d))
}

function oar(m: Workshop, s: number) {
  // A little diagonal across the thwarts; the blades rest on the aft one
  // and the handles on the forward one. The shaft and collars share the rake.
  const axis: V = [.029, .032, 1]
  const at = (z: number): V => [s * .125 + (z + 1.29) * axis[0], .319 + (z + 1.29) * axis[1], z]
  m.rod(fir, at(-.946), at(1.129), .024, 16, .019)
  m.turn(fir, at(1.114), axis, [[.019, 0], [.023, .018], [.023, .031],
    [.017, .048], [.016, .163], [.021, .179], [.019, .201], [.005, .21]], 18)
  m.rod(walnut, at(1.32), at(1.325), .009, 12)
  m.turn(satin(0x75442a), at(.189), axis, [[.022, 0], [.026, .008], [.027, .225],
    [.033, .238], [.034, .253], [.02, .257]], 18)
  // A continuous seizing and crossed stitches in the stitched leather sleeve.
  const whipping = Array.from({length: 121}, (_, i) => {
    const x = .024 * Math.cos(i * tau / 20), y = .024 * Math.sin(i * tau / 20)
    return offset(at(-.934 + .048 * i / 120), x, y, -x * axis[0] - y * axis[1])
  })
  m.pipe(cord, whipping, .004, 153, 7)
  for (let j = 0; j < 11; j++) {
    const p = at(.219 + j * .017)
    for (const k of sides) m.rod(cord, offset(p, k * .006, .026),
      offset(p, -k * .006, .0266, .013), .0015, 5)
  }
  m.ring(brass, at(.204), axis, .026, .003, 18)
  m.ring(brass, at(.432), axis, .033, .004, 18)
  const blade = [
    [-1.446, .048, .004], [-1.441, .071, .006], [-1.42, .081, .008],
    [-1.377, .084, .011], [-1.353, .084, .012], [-1.268, .083, .014],
    [-1.147, .074, .016], [-1.074, .055, .018], [-1.005, .034, .022], [-.926, .023, .023],
  ]
  for (const d of sides) {
    const face = blade.map(([z, width, depth]) => Array.from({length: 23}, (_, i) => {
      const u = Math.sin((i / 22 - .5) * Math.PI)
      const ridge = .792 + .208 * Math.exp(-23 * u * u)
      return offset(at(z), width * u, depth * d * ridge * Math.sqrt(1 - u * u))
    }))
    m.panel(navy, face.slice(0, 4), d > 0)
    m.panel(ivory, face.slice(3, 5), d > 0)
    m.panel(fir, face.slice(4), d > 0, i => .893 + .135 * Math.sin(i * 2.812))
    m.pipe(walnut, blade.slice(4).map(([z, width, depth]) => offset(at(z), width * d * .57,
      depth * .658)), .0015, 17, 5)
  }
  m.rod(navy, offset(at(-1.446), -.048), offset(at(-1.446), .048), .004, 8)
}

function bailer(m: Workshop) {
  const at: V = [-.286, .101, -.86]
  m.turn(steel, at, [0, 1, 0], [[.006, 0], [.08, 0], [.088, .012], [.089, .029],
    [.085, .032], [.088, .054], [.093, .059], [.09, .066], [.099, .122],
    [.104, .128], [.101, .135], [.106, .171], [.11, .181], [.104, .187],
    [.098, .179], [.093, .13], [.082, .065], [.078, .017]], 44)
  m.rod(black, at, offset(at, 0, .022), .081, 24)
  m.ring(nickel, offset(at, 0, .183), [0, 1, 0], .106, .005, 28)
  for (const s of sides) {
    m.rod(brass, offset(at, s * .091, .134), offset(at, s * .116, .134), .014, 12)
    m.ring(brass, offset(at, s * .112, .147), [1, 0, 0], .018, .003, 18)
    m.ring(brass, offset(at, s * .043, .27), [1, 0, 0], .014, .003, 16)
  }
  for (let i = 0; i < 5; i++) m.oval(nickel, offset(at, 0, .046 + i * .028, .089 + i * .0042), [.005, .005, .004], 8)
  m.pipe(steel, [offset(at, -.115, .134), offset(at, -.098, .232), offset(at, 0, .273),
    offset(at, .098, .232), offset(at, .115, .134)], .005, 26)
  m.rod(walnut, offset(at, -.046, .27), offset(at, .046, .27), .013, 12)
}

function bentRib(m: Workshop, f: Frame, s: number) {
  // Steam-bent oak with a broad foot and a radiused face. The profile
  // follows the turn of the bilge all the way to the underside of the rail.
  const floor = .076 / f.rail[1]
  const point = (t: number) => offset(topside(f, floor + t * (1 - floor)), -.026)
  const start = point(0), finish = point(.248)
  const path: V[] = [[.035, .077, start[2]]]
  // A generous bend radius keeps the inner arris from folding over itself.
  for (let j = 0; j <= 6; j++) {
    const t = j / 6
    path.push([start[0] - .062 * (1 - t) ** 2 + (finish[0] - start[0]) * t * t,
      start[1] + (finish[1] - start[1]) * t * t, start[2] + (finish[2] - start[2]) * t * t])
  }
  for (const t of [.34, .455, .591, .675, .783, .912, .997]) path.push(point(t))
  const land = [[-.023, 0], [-.023, .009], [-.021, .016], [-.017, .02], [-.012, .021],
    [0, .022], [.012, .021], [.017, .02], [.021, .016], [.023, .009], [.023, 0]]
  m.panel(fir, path.map(([x, y, z], j) => {
    const a = path[Math.max(0, j - 1)], b = path[Math.min(path.length - 1, j + 1)]
    const dx = b[0] - a[0], dy = b[1] - a[1], distance = Math.hypot(dx, dy)
    return land.map(([dz, depth]): V => [
      s * (x - dy / distance * depth), y + dx / distance * depth, z + dz,
    ])
  }), s < 0, (i, j) => (.75 + .25 * Math.sin(Math.PI * i / 10)) * (j < 4 ? .68 : 1))
  for (let j = 0; j < 5; j++) {
    // A domed external clench nail and the hammered end over its inside rove.
    const t = .129 + j * .1536
    const at = topside(f, t, s)
    m.rod(walnut, offset(at, s * .006), offset(at, s * .012), .009, 10)
    m.rod(brass, offset(at, s * .012), offset(at, s * .016), .0075, 10, .004)
    if (t > floor + .077) {
      m.rod(brass, offset(at, -s * .039), offset(at, -s * .052), .01, 8)
      m.rod(steel, offset(at, -s * .052), offset(at, -s * .055), .006, 7, .003)
    }
  }
}

function inwale(m: Workshop, frames: Frame[], s: number) {
  // Leave open scuppers between the spacers on the inner gunwale.
  const rim = frames.slice(2, 21)
  const inner = rim.map(f => offset(side(f.rail, s), -s * .062, -.009))
  m.pipe(walnut, inner, .017, 57, 11)
  m.pipe(fir, inner.map(p => offset(p, 0, .016)), .004, 57, 6)
  for (let i = 3; i < 20; i += 2) {
    const f = frames[i]
    bentRib(m, f, s)
    const [x, y, z] = side(f.rail, s)
    const fore = frames[i + 1].rail, aft = frames[i - 1].rail
    const yaw = s * Math.atan2(fore[0] - aft[0], fore[2] - aft[2])
    m.box(fir, [x - s * .038, y - .009, z], [.047, .035, .067], .006, [0, yaw, 0])
    m.rod(brass, [x - s * .04, y, z], [x - s * .04, y + .01, z], .0056, 8)
  }
  const lock = offset(side(frames[12].rail, s), 0, .058)
  m.box(walnut, offset(lock, -s * .013, -.056), [.079, .061, .165], .014)
  m.box(brass, offset(lock, -s * .012, -.027), [.052, .009, .139], .003)
  for (const d of sides) {
    m.rod(steel, offset(lock, -s * .012, -.031, d * .054), offset(lock, -s * .012, -.02, d * .054), .006)
  }
  m.turn(brass, lock, [0, 1, 0], [[.014, -.102], [.022, -.087], [.021, -.064],
    [.017, -.061], [.017, -.035], [.023, -.031], [.022, -.018], [.012, -.015]], 20)
  m.ring(brass, lock, [0, 0, 1], .037, .008, 28, 8)
  m.ring(satin(0x75442a), lock, [0, 0, 1], .031, .005, 30, 7)
}

function bowLine(m: Workshop) {
  // An elliptical flake tucked on the raked foredeck, clear of the open well.
  const rows = Array.from({ length: 263 }, (_, i) => {
    const u = i / 262
    const angle = (u - 1) * 2.6 * tau
    const r = .022 + .062 * u
    const x = .031 + r * Math.cos(angle), z = 1.511 + .73 * r * Math.sin(angle)
    const y = .455 + (z - 1.511) * .108 - .227 * x * x
    return Array.from({length: 19}, (_, j): V => {
      const twist = j * tau / 18
      const theta = twist + tau * 11 * (.417 * u + .583 * u * u)
      const thick = .0079 * (.908 - .092 * Math.cos(3 * twist))
      const along = Math.cos(theta) * thick
      return [x + along * Math.cos(angle), y + thick * Math.sin(theta), z + along * Math.sin(angle)]
    })
  })
  m.panel(cord, rows, false, i => .853 - .147 * Math.cos(i * tau / 6))
  m.pipe(cord, [[.115, .452, 1.511], [.089, .46, 1.57], [.04, .467, 1.632],
    [-.028, .47, 1.654], [-.043, .463, 1.605], [-.105, .457, 1.574]], .008, 36, 9)
  cleat(m, [0, .452, 1.594], .48)
  // The pier's painter passes between these horns to the foredeck cleat.
  m.rod(brass, [-.22, .449, 1.441], [-.184, .454, 1.516], .009, 12)
  m.pipe(brass, [[-.22, .442, 1.442], [-.221, .476, 1.442], [-.218, .483, 1.451]], .007, 13, 10)
  m.pipe(brass, [[-.183, .446, 1.513], [-.186, .479, 1.512], [-.191, .485, 1.503]], .007, 13, 10)
}

function skiff(m: Workshop) {
  const frames = hull(m, 'rowboat', skiffLines)
  deck(m, frames.slice(0, 3), 7, .009)
  well(m, frames.slice(2, 21), false)
  deck(m, frames.slice(20), 6, .009)
  for (const i of [4, 9, 15, 19]) {
    const [w, h, z] = frames[i].rail
    m.box(fir, [0, h - .059, z], [2 * w - .063, .046, .216], .012)
    board(m, [0, h - .036, z], 2 * w - .087, .19, true)
    for (const s of sides) {
      m.box(walnut, [s * (w - .086), h - .109, z], [.083, .075, .19], .013)
      m.rod(walnut, [w - .067, h - .036, z + s * .077], [-w + .067, h - .036, z + s * .077], .003)
      m.pipe(fir, [[s * (w - .196), h - .079, z], [s * (w - .145), h - .104, z],
        [s * (w - .122), h - .158, z]], .024, 15, 9)
      for (const t of sides) {
        const at: V = [s * (w - .086), h - .04, z + t * .05]
        m.rod(brass, at, offset(at, 0, .006), .009, 9)
        m.rod(steel, offset(at, 0, .006), offset(at, 0, .008), .006, 6)
        m.rod(brass, offset(at, -.061 * s, -.027, .055 * t), offset(at, -.061 * s, -.027, .064 * t), .006, 8)
      }
    }
  }
  for (const s of sides) {
    inwale(m, frames, s)
    oar(m, s)
  }
  bailer(m)
  bowLine(m)
  m.rod(lacquer(0x184638), [0, .321, -1.769], [0, .321, -1.787], .039, 16)
}

export const boat = library((kind: BoatKind) => {
  const m = new Workshop()
  if (kind === 'yacht') yacht(m)
  else if (kind === 'launch') launch(m)
  else skiff(m)
  return m.build(kind)
})
