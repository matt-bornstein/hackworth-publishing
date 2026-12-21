import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, tone, walnut } from '../../../furniture/finishes'
import { rosette, screw } from '../../../furniture/ornament'
import { front, oval, pi, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { carve, cut, honey, origin, scan, type House } from './workroom'

const { abs, sin, cos, exp } = Math
const grey = paint('lacquer', 0xc0bbb0), mane = paint('batiste', 0x52423a)
const hide = paint('lacquer', 0x64301d), pad = paint('damask', 0x8c3331)

function rocker(m: Workshop) {
  for (const k of signs) {
    const point = (u: number, h: number, d: number): P => {
      const x = (u - .5) * 1.784
      return [x, .003 + .231 * x * x + h, k * .231 + d]
    }
    // A pair of bent ash rails. The contact is at the tangent to the floor.
    const section = oval(.071, .071, .008)
    m.patch(cut(), section.length, 56, (_u, v, i) => {
      const [z, y] = section[i % section.length]
      return [...point(v, .036 + y, z), .94 + y, v * 1.784, i / section.length * .19]
    }, true)
    for (const s of signs) {
      m.tube(walnut, sequence(57, i => point(i / 56, .053, s * .035)), .004, 7)
      m.bead(rosewood, point(s < 0 ? 0 : 1, .036, 0), [.049, .038, .039], 16, 8)
      m.at([.489 * k, .073, .228 * s], [0, 0, k * .225], () => {
        m.block(walnut, origin, [.141, .071, .1], .008)
        for (const j of signs) screw(m, [j * .042, .035, 0], .008)
      })
    }
    m.block(cut(), [k * .489, .093, 0], [.126, .06, .471], .009)
    m.rod(satinwood, [k * .489, .109, -.237], [k * .489, .109, .237], .005)
    for (const j of signs) {
      const path: P[] = [[k * .499, .187, j * .189], [k * .438, .228, j * .184],
        [k * .34, .339, j * .141], [k * .336, .405, j * .137],
        [k * .309, .491, j * .113], [k * .298, .589, j * .091]]
      m.tube(grey, path, [.039, .037, .049, .039, .069, .09], 16, 24)
      m.at([k * .499, .124, j * .189], [0, k * .206, 0], () => {
        m.turn(ebony, origin, [[0, .053], [.014, .054], [.027, .053], [.061, .041], [.088, .037]], 21, .821)
        m.outline(bronze, [0, .009, 0], oval(.101, .084, .044, 9), .004)
        for (const sign of signs) screw(m, [sign * .041, .018, 0], .004)
      })
    }
  }
}

/** Dapples follow the volume of the cast, including its hocks and girth.
 * The rest of the paint has gone chalky where a rider's knees would rub. */
function horse(m: Workshop) {
  const torso = (x: number, a: number, offset = 0): P => {
    const haunch = exp(-51 * (x - .263) ** 2), shoulder = exp(-84 * (x + .269) ** 2)
    const width = .126 + .028 * haunch + .019 * shoulder
    const radius = .156 + .014 * haunch + .021 * shoulder
    const round = Math.sqrt(Math.max(0, 1 - (x / .431) ** 6))
    return [x, .611 + .028 * haunch + .031 * shoulder + (round * radius + offset) * sin(a),
      (round * width + offset) * cos(a)]
  }
  m.patch(grey, 56, 51, (u, v) => {
    const x = (v * 2 - 1) * .431, a = tau * u
    return [...torso(x, a), .817 + .172 * sin(a), u, x]
  }, true, true)
  const rng = random(386)
  for (let i = 0; i < 158; i++) {
    const x = (rng() - .5) * .803, a = rng() * tau
    const r = .004 + rng() * .014
    m.bead(tone(grey, .271 + .471 * rng()), torso(x, a, -.0034), [r, r * .914, r * .951], 8, 4)
  }
  const neck = [[-.274, .571, .107, .11], [-.31, .638, .172, .13], [-.304, .749, .137, .122],
    [-.334, .857, .101, .087], [-.365, .938, .093, .072], [-.428, 1.032, .077, .073]]
  m.patch(grey, 39, neck.length - 1, (u, _v, _i, j) => {
    const [x, y, w, d] = neck[j], a = u * tau
    return [x + w * sin(a), y, d * cos(a), .889 + .102 * sin(a)]
  }, true)
  // Long face, tapering nose and two drilled nostrils; no flat cutout.
  m.at([-.461, .997, 0], [0, 0, .524], () => {
    const heads = [[-.237, -.019, 0], [-.217, -.016, .054], [-.194, -.017, .069],
      [-.151, -.009, .064], [-.059, 0, .078], [.012, 0, .096], [.063, .011, .077], [.091, .012, 0]]
    m.patch(grey, 34, heads.length - 1, (u, _v, _i, j) => {
      const [x, y, r] = heads[j]
      return [x, y + r * 1.13 * sin(u * tau), r * cos(u * tau), j < 3 ? .52 : .983]
    }, true, true)
    for (const k of signs) {
      m.bead(ebony, [-.211, -.003, k * .052], [.014, .009, .006])
      m.bead(ivory, [-.053, .043, k * .064], [.026, .021, .012], 15, 7)
      m.bead(ebony, [-.062, .043, k * .074], [.014, .016, .009], 14, 7)
      m.bead(ivory, [-.065, .05, k * .082], .004)
      m.tube(grey, [[-.008, .065, k * .042], [.016, .121, k * .06],
        [.006, .167, k * .086]], [.026, .034, .0014], 11, 13)
      m.tube(tone(grey, .467), [[-.015, .083, k * .061], [-.007, .125, k * .07],
        [.002, .146, k * .08]], [.013, .018, .003], 7, 7)
      m.tube(hide, [[.029, .099, 0], [.03, .08, k * .055], [.014, -.005, k * .098],
        [-.176, -.027, k * .068]], .009, 7)
      m.at([-.175, -.026, k * .069], front, () => m.hoop(brass, origin, .021, .004))
      m.tube(ebony, [[-.228, -.042, k * .018], [-.214, -.043, k * .05], [-.176, -.033, k * .064]], .003)
    }
    m.at([-.156, -.009, 0], [0, 0, pi / 2], () => m.hoop(hide, origin, .071, .011, 31, 7))
  })
  for (let i = 0; i < 76; i++) {
    const f = rng(), d = rng() - .5, x = -.396 + .226 * f, y = 1.092 - .313 * f
    m.tube(tone(mane, .695 + .631 * rng()), [[x, y - .04, .106 * d],
      [x + .042, y + .016, .146 * d], [x + .071, y - .036, .159 * d],
      [x + .058 + .04 * rng(), y - .093 - .058 * rng(), .206 * d]],
    [.007, .008, .005, .001], 6, 13)
  }
  for (let i = 0; i < 53; ++i) {
    const d = .093 * (rng() - .5)
    m.tube(tone(mane, .643 + .721 * rng()), [[.371, .686, d * .4], [.509, .689 + .04 * rng(), d],
      [.556, .62, d], [.56, .493, 1.16 * d], [.644 + .064 * rng(), .349 + .067 * rng(), d]],
    [.009, .009, .007, .004, .001], 6, 17)
  }
  const saddle = (u: number, v: number, lift: number) => {
    const a = pi * (1.52 * u - .26)
    return torso(v * .387 - .181, a, lift + .026 * abs(2 * v - 1) ** 3)
  }
  m.patch(pad, 54, 25, (u, v) => saddle(u, v, .023), false, true)
  m.patch(hide, 41, 23, (u, v) => saddle(.161 + .678 * u, .047 + .889 * v, .042), false, true)
  for (const k of signs) {
    m.tube(honey, sequence(31, i => saddle(k > 0 ? 0 : 1, i / 30, .024)), .005)
    m.tube(brass, sequence(48, i => saddle(i / 47, k > 0 ? 0 : 1, .026)), .0041)
    m.tube(hide, [[-.069, .678, k * .162], [-.063, .58, k * .159], [-.071, .393, k * .168]], .009, 10)
    m.at([-.071, .333, k * .169], front, () => {
      m.outline(brass, origin, oval(.088, .099, .038), .009, 9)
      m.block(rosewood, [0, 0, .047], [.107, .046, .019], .006)
    })
    m.tube(hide, [[-.601, .884, .082 * k], [-.401, .776, .169 * k], [-.211, .659, .161 * k],
      [-.098, .786, .094 * k]], .005, 6, 23)
    m.at([-.344, .857, 0], [k * pi / 2, 0, 0], () => {
      m.turn(rosewood, origin, [[0, .012], [.108, .013], [.119, .021], [.132, .017], [.221, .018], [.229, .024], [.242, 0]], 17)
      m.hoop(gilt, [0, .114, 0], .02, .003)
    })
    rosette(m, [-.192, .738, .139 * k], .018)
  }
}

export function dapple(p: House) {
  const g = p.place('Dapple grey · ash rockers, webbing and horsehair', [9.018, 0, -2.263], .438, 1.923, .632)
  carve(g, rocker, scan('timber', 0xfcc990, .717))
  carve(g, horse)
}
