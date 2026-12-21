import {
  brass, bronze, gilt, mahogany, marble, paint, rosewood, satinwood, tone, walnut, type Paint,
} from './finishes.ts'
import { cabriole, leaf, rosette, screw, shell } from './ornament.ts'
import { frieze, inlay, ogee } from './joinery.ts'
import { seat } from './seamwork.ts'
import { model, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop, type XY } from './workshop.ts'

const { cos, sin } = Math
const iron = paint('metal', 0x372f2a)

// Narrow mouldings, contrasting cross-band veneer and a hand-set fillet.
function crossband(m: Workshop, w: number, d: number, h: number, r: number) {
  const inset = (s: number) => oval(w - s * 2, d - s * 2, r - s, 12)
  ogee(m, rosewood, [0, h - .029, 0], [w, .055, d], r)
  m.outline(brass, [0, h - .021, 0], inset(.002), .003)
  m.outline(mahogany, [0, h - .047, 0], inset(.004), .008, 7)
  m.face(mahogany, [0, h - .001, 0], inset(.013), false, (x, z) => [z, x * 1.4])
  // Four book-matched leaves. Changing the grain direction either side of
  // the centerline gives a feathered figure without a second texture.
  const field = inset(.078)
  for (let i = 0; i < 4; i++) {
    const leaf = field.slice(i * 13, (i + 1) * 13)
    const [x0, z0] = leaf[0], [x1, z1] = leaf[12]
    const before: XY = i % 2 ? [x0, 0] : [0, z0]
    const after: XY = i % 2 ? [0, z1] : [x1, 0]
    m.face(walnut, [0, h, 0], [[0, 0], before, ...leaf, after], false, (x, z) =>
      [.72 * Math.abs(x) - .34 * Math.abs(z), .44 * Math.abs(x) + .94 * Math.abs(z)])
  }
  // A continuous lozenge band with alternating light and dark woods.
  const path = inset(.044)
  for (let j = 0; j < path.length; j++) {
    const [x, z] = path[j], next = path[(j + 1) % path.length]
    const dx = next[0] - x, dz = next[1] - z, len = Math.hypot(dx, dz)
    const cells = Math.max(1, Math.round(len / .049))
    for (let i = 0; i < cells; i++) {
      const point = (t: number, a: number): XY =>
        [x + (i + t) * dx / cells - a * dz / len, z + (i + t) * dz / cells + a * dx / len]
      inlay(m, (i + j) % 2 ? rosewood : satinwood, h - .0011, .00115,
        [point(.04, 0), point(.5, .014), point(.96, 0), point(.5, -.014)])
    }
  }
  for (const s of [.021, .066, .078]) {
    m.outline(s === .066 ? satinwood : gilt, [0, h - .0008, 0], inset(s), s === .066 ? .0034 : .0019)
  }
  m.mould(rosewood, [0, h - .073, 0], [
    [-.0205, inset(.067), .67], [-.017, inset(.059), .86], [-.012, inset(.055)],
    [-.010, inset(.056)], [.012, inset(.056)], [.015, inset(.053)], [.0205, inset(.055)],
  ])
  frieze(m, mahogany, [0, h - .072, 0], [w - .113, .023, d - .113], r - .0565, .071, .0058)
  m.outline(brass, [0, h - .085, 0], inset(.056), .0025)
}

/** Marquetry star: adjacent wedges are cut in opposing grain directions. */
function compass(m: Workshop, y: number, r: number) {
  m.face(rosewood, [0, y, 0], ring(r, 64))
  radial(12, (a, i) => {
    const ray = (a: number, scale: number): XY => [r * scale * sin(a), r * scale * cos(a)]
    const tip = ray(a, i % 2 ? .64 : .89)
    for (const s of signs) {
      inlay(m, s < 0 ? satinwood : mahogany, y - .0001, .0007, [[0, 0], tip, ray(a + s * pi / 12, .23)])
    }
  })
  for (const radius of [.94 * r, r * 1.08]) m.hoop(gilt, [0, y, 0], radius, .0018, 56)
  radial(36, (a, i) => {
    const point = (angle: number, k: number): XY => [r * k * sin(angle), r * k * cos(angle)]
    inlay(m, i % 2 ? satinwood : mahogany, y - .0001, .0009,
      [point(a - .082, .96), point(a, 1.042), point(a + .082, .96)])
  })
}

/** Swept spider legs meet a fluted, urn-shaped central standard. */
function pedestal(m: Workshop, cafe: boolean) {
  const p = cafe ? iron : rosewood, accent = cafe ? bronze : brass
  const reach = cafe ? .371 : .475
  m.turn(p, [0, 0, 0], [
    [.064, .045], [.081, .072], [.101, .087], [.149, .087], [.175, .073],
    [.191, .091], [.211, .087], [.227, .054], [.27, .051], [.292, .063],
    [.323, .079], [.37, .072], [.405, .049], [.432, .044], [.546, .052],
    [.583, .073], [.598, .075], [.611, .062], [.628, .077], [.664, .132], [.701, .139],
  ], 40)
  m.flutes(p, [0, 0, 0], 12, [
    [.427, .045, 0], [.441, .05, .005], [.5, .054, .005],
    [.55, .059, .004], [.569, .065, 0],
  ])
  for (const [height, radius] of [[.105, .086], [.196, .091], [.285, .061], [.582, .073], [.626, .077]]) {
    m.hoop(accent, [0, height, 0], radius, .005, 32, 6)
  }
  radial(12, a => {
    m.at([0, 0, 0], [0, a, 0], () => {
      m.tube(tone(p, 1.36), [[0, .302, .069], [0, .325, .079], [0, .368, .072], [0, .395, .056]],
        [.0014, .009, .0065, .0018], 7, 7)
      m.at([0, .611, .059], [pi / 4, 0, 0], () => leaf(m, accent, [0, 0, .005], .094, .015))
    })
  })
  radial(4, a => {
    m.at([0, 0, 0], [0, a + pi / 4, 0], () => {
      const path: P[] = [[0, .152, .047], [0, .157, reach * .32], [0, .134, reach * .57],
        [0, .073, reach * .86], [0, .053, reach]]
      m.tube(p, path, [.044, .042, .029, .022, .028], 14, 20)
      for (const s of signs) {
        m.tube(accent, path.map(([x, y, z], i) =>
          [x + s * .009, y + [.041, .042, .028, .019, .024][i], z]), .0027, 5, 12)
      }
      m.bead(accent, [0, .046, reach], [.034, .027, .047], 16, 6)
      for (let i = -1; i <= 1; i++) {
        m.bead(accent, [i * .015, .034, reach + .023], [.012, .017, .029], 9)
        m.tube(accent, [[i * .012, .057, reach + .021], [i * .017, .046, reach + .04],
          [i * .018, .032, reach + .051], [i * .02, .018, reach + .053]], [.003, .005, .006, .002], 6)
      }
      screw(m, [0, .072, reach], .005, accent)
      m.turn(cafe ? iron : brass, [0, 0, reach], [[0, .025], [.012, .029], [.03, .017]], 12)
      if (cafe) {
        m.tube(iron, [[0, .156, .16], [0, .22, .113], [0, .289, .153], [0, .265, .2],
          [0, .233, .183], [0, .236, .165]], [.016, .014, .009, .009, .006, .012], 7, 18)
        m.tube(iron, [[0, .571, .05], [0, .596, .149], [0, .677, .205], [0, .691, .258]], .016, 7, 9)
      }
    })
  })
}

function dining(m: Workshop) {
  crossband(m, 3.1, 1.2, .77, .47)
  for (const s of signs) {
    m.at([s * .861, 0, 0], [0, 0, 0], () => pedestal(m, false))
    // Fine leaf joints in the extending top.
    m.block(rosewood, [s * .543, .7704, 0], [.002, .001, 1.17])
    m.block(rosewood, [0, .666, s * .166], [2.67, .06, .073], .011)
    for (const end of signs) {
      m.at([s * .543, .691, end * .539], [0, end === 1 ? 0 : pi, 0], () => {
        // The opening leaf catches sit recessed under the tabletop lip.
        m.block(brass, [0, 0, .005], [.103, .026, .009], .002)
        m.rod(bronze, [-.029, 0, .011], [.029, 0, .011], .005)
        m.at([0, 0, .01], [pi / 2, 0, 0], () => {
          for (const dir of signs) screw(m, [dir * .04, 0, 0], .005, gilt)
        })
      })
    }
  }
}

function tea(m: Workshop) {
  crossband(m, 1.5, .78, .48, .132)
  compass(m, .4806, .122)
  for (const x of signs) {
    for (const z of signs) {
      cabriole(m, mahogany, [x * .577, .415, z * .225], Math.atan2(x, z), .105, .046)
      m.tube(rosewood, [[0, .156, 0], [x * .311, .127, z * .084], [x * .48, .11, z * .168],
        [x * .613, .128, z * .264]], [.031, .019, .017, .018], 7, 9)
    }
    m.at([0, .378, .329 * x], [0, x < 0 ? pi : 0, 0], () => {
      // Pierced, serpentine valance hung from the apron.
      const points = sequence<P>(19, i => {
        const u = (i - 9) / 9
        return [.595 * u, .024 * sin(1.6 * pi * Math.abs(u)) - .019, .009 * cos(pi * u)]
      })
      m.tube(mahogany, points, .013, 7)
      m.tube(brass, points.map(([x, y, z]) => [x, y, z + .013]), .0026, 5)
      shell(m, [0, -.031, .015], .049)
      for (const s of signs) {
        m.tube(mahogany, [[s * .284, .013, 0], [s * .393, -.022, 0], [s * .522, .007, 0],
          [s * .579, -.018, 0], [s * .55, -.042, 0], [s * .531, -.025, 0]],
        [.011, .009, .008, .006, .005, .007], 8, 22)
      }
    })
  }
  m.turn(brass, [0, .125, 0], [[0, .012], [.014, .034], [.04, .036], [.056, .024], [.083, .011], [.087, 0]], 12)
}

function side(m: Workshop) {
  m.turn(rosewood, [0, 0, 0], [
    [.618, .26], [.624, .268], [.631, .267], [.637, .271], [.668, .277],
    [.672, .286], [.676, .298], [.68, .308], [.687, .316], [.693, .317],
    [.695, .314], [.699, .314], [.701, .32], [.706, .323], [.711, .322], [.717, .316],
  ], 96)
  // Leaf-shaped coves rising behind the satinwood chevrons. This band
  // follows the conical fascia; its lobes meet the shoulder above it.
  m.patch(mahogany, 360, 8, (u, v) => {
    const cell = Math.abs(30 * u - Math.round(30 * u))
    const midrib = (.5 + .5 * cos(tau * cell)) ** 2
    const lobe = Math.max(0, 1 - Math.abs(v - 2 * cell) * 2)
    const relief = sin(pi * v) * (.43 * midrib + .57 * lobe)
    const r = .2707 + .006 * v + .007 * relief
    return [r * sin(tau * u), .637 + .031 * v, r * cos(tau * u), .71 + .38 * relief, u * 2.6, v * .07]
  }, true)
  m.disc(mahogany, [0, .718, 0], .296, .004, 64)
  for (const [y, r] of [[.627, .267], [.671, .29], [.706, .322], [.718, .289], [.719, .282]]) {
    m.hoop(gilt, [0, y, 0], r, .003, 64)
  }
  compass(m, .7204, .149)
  m.turn(mahogany, [0, .12, 0], [[0, .225], [.014, .249], [.028, .25], [.033, .242]], 32)
  m.hoop(brass, [0, .14, 0], .248, .004, 32)
  radial(30, a => {
    m.at([0, 0, 0], [0, a, 0], () => {
      m.tube(satinwood, [[-.025, .662, .277], [-.013, .65, .279], [0, .637, .272],
        [.013, .65, .279], [.025, .662, .277]], .002, 6, 12)
    })
  })
  radial(3, a => {
    m.at([0, 0, 0], [0, a, 0], () => {
      m.turn(walnut, [0, 0, .235], [
        [.014, .018], [.032, .024], [.064, .015], [.087, .022], [.119, .028], [.144, .027],
        [.169, .023], [.185, .032], [.204, .018], [.516, .029], [.542, .031], [.566, .025],
        [.58, .036], [.605, .031], [.622, .038], [.65, .032],
      ], 12)
      m.flutes(walnut, [0, 0, .235], 9, [
        [.206, .019, 0], [.228, .022, .003], [.372, .027, .003], [.49, .032, .003], [.515, .03, 0],
      ], .153)
      m.turn(brass, [0, 0, .235], [[0, .018], [.013, .025], [.025, .021]], 10)
      for (const [y, r] of [[.16, .024], [.208, .018], [.518, .03], [.589, .034]]) {
        m.hoop(gilt, [0, y, .235], r, .003, 12)
      }
      m.tube(brass, [[0, .079, .237], [0, .123, .273], [0, .218, .266], [0, .264, .235]],
        [.005, .007, .006, .003], 5, 10)
      rosette(m, [0, .642, .269], .022)
    })
  })
}

function cafe(m: Workshop) {
  pedestal(m, true)
  m.turn(iron, [0, 0, 0], [[.673, .207], [.693, .251], [.709, .404], [.727, .458]], 40)
  m.turn(brass, [0, 0, 0], [
    [.703, .434], [.718, .469], [.724, .472], [.728, .475], [.731, .473],
    [.744, .473], [.747, .475], [.749, .474], [.753, .461],
  ], 120)
  m.turn(marble, [0, 0, 0], [[.747, .468], [.755, .465], [.76, .457]], 80)
  m.hoop(gilt, [0, .757, 0], .459, .003, 80)
  m.hoop(bronze, [0, .726, 0], .474, .002, 80)
  // Opposed guilloche wires cross between the forty cast studs.
  for (const side of signs) {
    m.tube(brass, sequence<P>(400, i => {
      const a = tau * i / 400
      const r = .4739 + .0008 * side * sin(20 * a)
      return [r * sin(a), .7375 + side * .0054 * cos(20 * a), r * cos(a)]
    }), .001, 5, 0, true)
  }
  radial(40, a => m.bead(bronze, [.473 * sin(a), .737, .473 * cos(a)], .004, 8, 3))
}

export function table(kind: 'dining' | 'tea' | 'side' | 'cafe') {
  return model(`${kind} table`, { dining, tea, side, cafe }[kind])
}

function foreleg(m: Workshop, p: Paint, x: number, z: number) {
  m.turn(p, [x, 0, z], [
    [.019, .015], [.044, .019], [.056, .014], [.258, .023], [.269, .021],
    [.283, .025], [.295, .022], [.307, .026], [.344, .026],
  ], 10)
  m.flutes(p, [x, 0, z], 7, [
    [.056, .0145, 0], [.073, .017, .002], [.237, .024, .002], [.259, .023, 0],
  ])
  m.turn(brass, [x, 0, z], [[0, .014], [.011, .017], [.027, .016]], 9)
  m.hoop(gilt, [x, .275, z], .024, .003, 10)
}

/** Hepplewhite lyre back, with bowed stiles continuing into the rear sabre legs. */
export function chair() {
  return model('Lyre-back dining chair', m => {
    ogee(m, rosewood, [0, .348, .015], [.476, .069, .444], .051)
    m.outline(brass, [0, .331, .015], oval(.456, .424, .041, 5), .0027)
    seat(m, paint('damask', 0xebc287), [0, .409, .019], [.496, .082, .459])
    for (const s of signs) {
      foreleg(m, mahogany, s * .19, .194)
      m.tube(rosewood, [[s * .196, .016, -.228], [s * .188, .179, -.178], [s * .185, .372, -.17],
        [s * .163, .575, -.187], [s * .191, .81, -.21], [s * .202, .886, -.22]],
      [.015, .018, .024, .019, .018, .023], 9, 14)
      m.turn(brass, [s * .196, 0, -.228], [[0, .015], [.013, .017], [.025, .014]], 10)
      m.bead(mahogany, [s * .203, .888, -.22], [.028, .032, .026], 10)
      m.bead(gilt, [s * .203, .912, -.22], [.016, .014, .016], 8)
    }
    m.at([0, .485, -.174], [-.063, 0, 0], () => {
      for (const s of signs) {
        const scroll: P[] = [
          [s * .041, .023, 0], [s * .116, .067, 0], [s * .119, .117, 0],
          [s * .076, .226, 0], [s * .091, .292, 0], [s * .125, .306, 0],
          [s * .147, .282, 0], [s * .132, .259, 0], [s * .111, .269, 0],
        ]
        m.tube(mahogany, scroll, [.015, .016, .015, .01, .013, .01, .009, .008, .009], 10, 27)
        m.tube(satinwood, scroll.map(([x, y, z], i) => [x, y, z + (i < 5 ? .012 : .009)]), .0024, 5, 24)
        m.bead(brass, [s * .111, .269, 0], .012, 7)
      }
      m.block(mahogany, [0, .012, 0], [.346, .033, .032], .005)
      m.block(rosewood, [0, .042, 0], [.153, .027, .032], .006)
      m.block(mahogany, [0, .302, 0], [.2, .018, .021], .003)
      for (let i = -3; i <= 3; i++) {
        m.rod(brass, [i * .013, .044, 0], [i * .018, .301, 0], .002, .002, 5)
        m.at([i * .018, .302, .01], [pi / 2, 0, 0], () => screw(m, [0, 0, 0], .005))
        m.bead(gilt, [i * .013, .06, 0], [.004, .009, .004], 7, 3)
      }
      // Bowed crest rail: a flared tablet in the middle, scalloped shoulders
      // under the finials and a pair of moulded reeds on the reverse.
      const rail = (u: number, t: number): P => {
        const a = tau * u
        const bell = Math.exp(-4.46 * t * t)
        const reed = Math.exp(-16 * (cos(a) + .79) ** 2)
        const r = .023 + .019 * bell + .0022 * reed
        const wave = .004 * sin(14 * t) ** 2 * (1 - bell)
        return [.2 * t, .378 - .017 * cos(t * 4.6) - (r + wave) * sin(a), .018 * t * t - .011 + r * cos(a)]
      }
      m.patch(mahogany, 22, 48, (u, v) => [...rail(u, 2 * v - 1), .93 + .07 * cos(tau * u), .4 * v, .27 * u], true)
      m.tube(brass, sequence(49, i => rail(.105, i / 24 - 1)), .0032, 6)
      for (const s of signs) {
        m.at([.032 * s, .36, .025], [0, 0, -s * 1.3], () =>
          leaf(m, satinwood, [0, 0, 0], .099, .014, s * .004))
      }
      shell(m, [0, .346, .031], .067)
    })
  })
}
