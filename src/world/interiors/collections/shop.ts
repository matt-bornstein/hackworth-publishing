import type { Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, satinwood, walnut, type Paint } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { group, sign } from '../../workshop'
import { place } from '../curios'
import { craft, darkWood, fabric, flat, iron, velvet } from '../studio'

type Drawing = (m: Workshop) => void
export const half = pi / 2
export const cream = fabric(0xffedcb)
export const claret = velvet(0x972f40)
export const hide = flat(0x6d3424)

// The set dresser records the full footprint, including projecting handles,
// before the static batches are made. Wall fixtures stay inside the rails.
export function floor(s: Stage, name: string, x: number, z: number, w: number, d: number, yaw: number, draw: Drawing) {
  const g = place(s, x, z, w, d, yaw)
  g.name = name
  craft(g, name, draw)
  return g
}

export function mounted(s: Stage, name: string, pos: P, yaw: number, draw: Drawing) {
  const g = group(s.fixed, ...pos, yaw)
  g.name = name
  craft(g, name, draw)
  return g
}

export function plaque(g: Group, label: string, width: number, pos: P, paper = '#251e1a') {
  sign(g, label, width, width * .225, ...pos, paper, '#f2d69e')
}

/** Spoked flywheel in the XY plane. The same tool makes the smaller castors. */
export function wheel(m: Workshop, p: P, r: number, trim = brass, count = 12) {
  m.at(p, front, () => {
    m.hoop(trim, [0, 0, 0], r * .94, r * .06, 36, 7)
    m.hoop(iron, [0, 0, 0], r, .025 * r, 36)
    m.disc(trim, [0, 0, 0], r * .172, r * .21, 16)
    screw(m, [0, .112 * r, 0], .108 * r, bronze)
    radial(count, a => m.rod(trim, [0, 0, 0], [.94 * r * Math.sin(a), 0, .94 * r * Math.cos(a)], .033 * r, .021 * r, 6))
  })
}

/** Open, turned-leg display stand; h always means the top of the polished wood. */
export function consoleTable(m: Workshop, width: number, depth: number, h: number, wood = walnut) {
  const x = width / 2 - .071, z = depth / 2 - .074
  for (const s of signs) {
    for (const k of signs) {
      const c: P = [s * x, 0, k * z]
      m.turn(wood, c, [
        [0, .024], [.033, .032], [.054, .023], [.092, .033], [.126, .034],
        [.163, .042], [.185, .025], [h - .187, .03], [h - .174, .042],
        [h - .129, .032], [h - .117, .041], [h - .032, .04],
      ], 16)
      m.flutes(wood, c, 8, [[.185, .025, 0], [.22, .031, .005], [h - .213, .035, .004], [h - .187, .03, 0]])
      m.hoop(brass, [s * x, h - .14, k * z], .037, .004, 16)
    }
    m.block(wood, [0, h - .08, s * z], [2 * x, .084, .048], .005)
    m.block(wood, [s * x, h - .08, 0], [.048, .084, 2 * z], .005)
  }
  m.block(wood, [0, .135, 0], [2 * x + .051, .03, 2 * z + .044], .006, .026)
  m.block(wood, [0, h - .025, 0], [width, .05, depth], .008, .037)
  m.outline(brass, [0, h - .023, 0], oval(width, depth, .037), .003)
  m.outline(satinwood, [0, h - .002, 0], oval(width - .083, depth - .076, .025), .0026)
}

export function pedestal(m: Workshop, h: number, radius: number, wood = rosewood) {
  m.turn(wood, [0, 0, 0], [
    [0, .182], [.019, .221], [.038, .218], [.049, .184], [.057, .136],
    [.097, .079], [.125, .084], [.178, .058], [.208, .04], [h - .185, .046],
    [h - .16, .069], [h - .091, .058], [h - .054, .16],
  ], 24)
  m.flutes(wood, [0, 0, 0], 10, [
    [.205, .041, 0], [.226, .049, .007], [h - .215, .055, .008], [h - .18, .048, 0],
  ], .2)
  for (const [y, r] of [[.045, .195], [.124, .083], [h - .156, .069]]) m.hoop(brass, [0, y, 0], r, .005)
  m.turn(wood, [0, h, 0], [[-.061, radius - .048], [-.044, radius], [-.012, radius], [0, radius - .009]], 48)
  m.hoop(gilt, [0, h - .03, 0], radius, .0028, 48)
}

export function tripod(m: Workshop, height: number, spread: number, wood = walnut) {
  radial(3, a => m.at([0, 0, 0], [0, a + .35, 0], () => {
    m.rod(wood, [0, .018, spread], [0, height - .024, .041], .017, .029, 10)
    m.turn(brass, [0, 0, spread], [[0, .023], [.015, .021], [.037, .016]], 12)
    m.rod(brass, [0, height * .31, spread * .70], [0, height * .36, 0], .006)
    m.bead(bronze, [0, height * .31, spread * .70], .022)
  }))
  m.turn(brass, [0, height, 0], [[-.085, .041], [-.053, .078], [-.009, .084], [0, .069]], 20)
}

export function bow(m: Workshop, pos: P, size: number, ribbon = claret) {
  m.at(pos, [0, 0, 0], () => {
    for (const s of signs) {
      m.patch(ribbon, 18, 5, (u, v) => {
        const a = tau * u, w = .21 + .09 * Math.sin(a)
        return [s * size * (.5 - .5 * Math.cos(a)), size * (Math.sin(a) * .29 + w * (v - .5) + .28 * u),
          size * (.21 * Math.sin(a * .5) + .12 * Math.sin(a)), 1 - .24 * Math.cos(a), u, v]
      }, false, s < 0)
      m.patch(ribbon, 4, 14, (u, v) => {
        const d = 1 - v
        return [size * (s * (.27 * d + .21 * Math.sin(3 * d)) + .24 * (u - .5)),
          -size * d * (1.21 - .13 * Math.abs(2 * u - 1)), size * (.09 + .059 * Math.sin(9 * d + s) + .08 * u), 1, u, v]
      })
    }
    m.bead(ribbon, [0, .03 * size, .12 * size], [.19 * size, .23 * size, .18 * size], 14, 6)
  })
}

export function parcel(m: Workshop, p: P, w: number, h: number, d: number, wrap = flat(0xba8b52), yaw = 0) {
  m.at(p, [0, yaw, 0], () => {
    m.block(wrap, [0, h / 2, 0], [w, h, d], .008, .014)
    for (const k of signs) {
      m.at([w * .284 * k, h / 2, 0], [0, 0, half], () =>
        m.outline(cream, [0, 0, 0], oval(h + .003, d + .003, .011), .0032))
      m.rod(cream, [-w / 2, h * .58, d * .5 * k], [w / 2, h * .58, d * .5 * k], .0029)
      m.rod(cream, [w / 2 * k, h * .58, -d / 2], [w / 2 * k, h * .58, d / 2], .0029)
    }
    m.at([w * .209, h * .517, d / 2 + .005], [0, 0, -.21], () => {
      m.block(ivory, [0, 0, 0], [.134, .071, .002])
      for (let i = 0; i < 4; i++) m.block(iron, [-.014, .015 - .011 * i, .0014], [.069 - .008 * (i % 2), .002, .001])
      m.block(claret, [.046, .013, .002], [.019, .024, .001])
    })
  })
}

export function hatbox(m: Workshop, p: P, r: number, body: Paint, ribbon = claret) {
  const h = .84 * r
  m.at(p, [0, 0, 0], () => {
    m.turn(body, [0, 0, 0], [[0, r * .96], [.011, r], [.83 * h, r], [.86 * h, r + .009], [h, r + .009]], 40)
    for (const y of [.009, .8 * h, h - .01]) m.hoop(gilt, [0, y, 0], r + (y > .82 * h ? .009 : 0), .0023, 40)
    m.turn(ribbon, [0, 0, 0], [[.55 * h, r + .001], [.73 * h, r + .001]], 40, 1, false)
    m.tube(hide, [[-.54 * r, h, 0], [-.46 * r, h + .03, 0], [0, h + .057, 0],
      [.46 * r, h + .03, 0], [.54 * r, h, 0]], .007, 7, 16)
    bow(m, [0, .63 * h, r + .002], .42 * r, ribbon)
  })
}

export function bentwoodRack(m: Workshop, coat = claret) {
  m.turn(mahogany, [0, 0, 0], [
    [.093, .062], [.159, .053], [.28, .044], [.355, .033], [1.531, .032], [1.63, .057],
    [1.669, .041], [1.814, .03], [1.862, .046], [1.914, 0],
  ], 20)
  radial(4, a => m.at([0, 0, 0], [0, a, 0], () => {
    m.tube(walnut, [[0, .308, 0], [0, .113, .123], [0, .078, .293], [0, .018, .312]],
      [.028, .019, .027, .018], 10, 14)
    m.bead(brass, [0, .018, .312], [.026, .018, .026])
    m.tube(mahogany, [[0, 1.593, 0], [0, 1.463, .081], [0, 1.512, .181],
      [0, 1.764, .208], [0, 1.829, .273]], [.024, .016, .015, .019, .014], 10, 17)
    m.bead(brass, [0, 1.831, .273], .021)
  }))
  m.hoop(brass, [0, .183, 0], .183, .012, 24)
  // Two folded ends of a scarf hanging from the near crook.
  for (const k of signs) {
    m.patch(coat, 16, 26, (u, v) => {
      const z = .266 + .039 * k + .017 * Math.sin(17 * u + 4 * v) + .016 * Math.cos(v * 16)
      return [(.13 + .109 * (1 - v)) * (u - .5), 1.842 - (1 - v) * (1.124 + .125 * k), z,
        .81 + .18 * Math.cos(17 * u + 4 * v), u * .6, v * 2]
    }, false, k < 0)
    for (let j = 0; j < 14; j++) {
      const x = (j - 6.5) * .017, y = .718 - .125 * k, z = .282 + .039 * k + .017 * Math.sin(17 * j / 13)
      m.rod(cream, [x, y, z], [x + .005, y - .079, z], .002, .003, 5)
    }
  }
  m.tube(ebony, sequence(14, i => [.096, .045 + .069 * i, .067]), .012)
  m.tube(darkWood, [[.096, .915, .067], [.095, 1.011, .067], [.027, 1.056, .067], [-.011, 1.014, .067]], .014, 9, 14)
}
