import { paint, tone, type Paint } from '../../../furniture/finishes'
import { front, pi, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import {
  ash, blue, brass, clay, draw, endgrain, floor, frame, iron, milk, oak, sage, timber, zero,
} from './paint'

const { cos, sin } = Math
const half = pi / 2, eaves = 4.08, rise = 2.04, slope = Math.atan(rise / 5.68)
export const sill = .78, windowZ = 12

// A bright nail on a dark dished washer, its axis along +Z.
function nail(m: Workshop, p: P, r: number) {
  m.at(p, front, () => {
    m.turn(iron, zero, [[0, r * 1.49, .45], [.21 * r, r * 1.35], [.27 * r, r * .97, .55]], 12, 1, false)
    m.turn(iron, zero, [[.23 * r, r], [.49 * r, .96 * r], [.68 * r, .66 * r, 1.42]], 7)
  })
}

/** Board template, including the two faces. The shoulders meet at a dark
 * tongue; picks of lighter wood and little cracks run out from the knots. */
function plank(m: Workshop, stain: Paint, seed: number) {
  const rand = random(seed), w = .304, h = 3.35
  m.block(stain, zero, [w - .004, h, .102], .009)
  m.block(endgrain, [w / 2, 0, 0], [.024, h, .063], .004)
  for (const k of signs) {
    m.at(zero, [0, k > 0 ? 0 : pi, 0], () => {
      const cx = (rand() - .5) * .14, cy = (rand() - .5) * 2.31
      for (const r of [.011, .018, .029, .037]) {
        m.patch(r < .02 ? tone(stain, .52) : tone(stain, .79), 18, 1, (u, v) => {
          const a = tau * u, t = r + .003 * v
          return [cx + t * sin(a) * (.7 + .18 * cos(a)), cy + 1.62 * t * cos(a), .0515 + .0004 * v]
        }, true)
      }
      for (let j = 0; j < 16; j++) {
        const x = (rand() - .5) * .25, length = .19 + rand() ** 2 * 2.64, y = (h - length) * (rand() - .5)
        const wisp = .002 + .009 * rand()
        m.patch(tone(stain, j % 3 ? .79 : 1.19), 1, 11, (u, v) => {
          const b = y + (v - .5) * length, t = (x - cx) / .05
          const bend = .025 * Math.sign(t) * Math.exp(-t * t - 28 * (b - cy) ** 2)
          return [x + bend + .004 * sin(7 * b + j) + wisp * u * sin(.04 + 3.05 * v), b, .0513 + .0005 * u]
        })
      }
      for (const y of [-1.53, 1.53]) nail(m, [k * .084, y, .05], .012)
    })
  }
}

/** A plinth of straw-coloured stock bricks like the one below the
 * little window in plate 40. Stepped back pointing leaves real reveals. */
function plinth(s: Stage, wall: Wall) {
  const { x, z, yaw, length, door } = wall
  const foot = group(s.fixed, x, 0, z, yaw)
  const courses: ReturnType<typeof frame>[] = [], w = .474, h = .146
  draw(foot, 'Lime pointing in the footings', m => {
    for (const [l, r] of door ? [[-length / 2, -1.86], [1.86, length / 2]] : [[-length / 2, length / 2]]) {
      m.block(clay(0xe0c5a1), [(l + r) / 2, .358, 0], [r - l, .716, .225])
      for (let j = 0; j < 5; j++) {
        let a = l
        while (r - a > .02) {
          const b = r - a < 1.36 * w ? r : a + w * (j % 2 && a === l ? .5 : 1)
          courses.push(frame([(a + b) / 2, h * (j + .5), 0], j % 2 * pi, [(b - a) / w, 1, 1]))
          a = b
        }
      }
    }
  })
  draw(foot, 'Five courses of honey brick', m => {
    const sand = clay(0xe4b678)
    m.block(sand, zero, [w - .01, h - .01, .26], .009, .025)
    for (const side of signs) {
      for (const [a, b, r] of [[.13, .039, .011], [-.18, -.022, .005], [-.056, .013, .007]]) {
        m.bead(tone(sand, a > 0 ? 1.26 : .68), [a, b, side * .129], [r, r * .6, .0023], 6, 3)
      }
    }
  }, courses)
}

type Wall = {
  x: number; z: number; yaw: number; length: number
  opening: number; width: number; bottom: number; top: number
  door?: boolean; escape?: boolean; gable?: boolean
}

/** Narrow shutters folded flat back against the boards. Both leaves
 * are clear of the brick sill, even with all three pots standing on it. */
function shutters(m: Workshop, plan: Wall) {
  const { opening, width, bottom, top } = plan
  const h = top - bottom, w = (width - .245) / 2
  for (const k of signs) {
    const x = opening + k * (width / 2 + .121 + w / 2)
    m.at([x, (top + bottom) / 2, .147], zero, () => {
      for (const side of signs) {
        m.block(blue, [side * (w / 2 - .054), 0, 0], [.108, h, .112], .009)
        m.block(sage, [0, side * (h / 2 - .063), 0], [w - .216, .126, .107], .008)
        const y = side * (h / 2 - .132)
        m.turn(iron, [-k * w * .504, y, .049], [[-.105, .031], [-.091, .038],
          [-.083, .032], [.096, .032], [.107, .04]], 17)
        m.block(iron, [k * (.144 - w / 2), y, .063], [.341, .033, .026], .006)
        for (const off of [.043, .219]) nail(m, [k * (off - w / 2), y, .078], .011)
      }
      for (let j = 0; j < 14; j++) {
        const y = (h - .26) * ((j + .5) / 14 - .5)
        m.at([0, y, 0], [-.654, 0, 0], () => {
          m.block(tone(blue, 1.07 + .153 * sin(j)), zero, [w - .212, .086, .031], .007)
          m.block(sage, [0, -.031, .015], [w - .221, .012, .012], .003)
        })
      }
      const hook = k * (w / 2 - .062)
      m.tube(iron, [[hook, -.153, .05], [hook, -.021, .094], [hook + k * .085, .05, .097],
        [hook + k * .14, .05, -.036]], .016, 9, 18)
      m.bead(iron, [hook + k * .14, .05, -.044], [.038, .038, .065], 13)
    })
  }
}

function wall(s: Stage, plan: Wall) {
  const { x, z, yaw, length, opening, width, bottom, top, door, escape, gable } = plan
  plinth(s, plan)
  // Work from the outside in. The four intervals are solid; nothing,
  // including the framing, can span the doorway or the open sash.
  const g = group(s.fixed, x, 0, z, yaw), l = -length / 2, r = length / 2
  const a = opening - width / 2, b = opening + width / 2
  const boards = [[], [], []] as ReturnType<typeof frame>[][]
  const rows = [[l, a, .73, eaves], [b, r, .73, eaves], [a, b, top, eaves]]
  if (!door && !escape) rows.push([a, b, .73, bottom])
  for (const [x0, x1, y0, y1] of rows) {
    const n = Math.round((x1 - x0) / .304), w = (x1 - x0) / n
    for (let i = 0; i < n; i++) {
      boards[i % 3].push(frame([x0 + (i + .5) * w, (y0 + y1) / 2, 0], 0, [w / .304, (y1 - y0) / 3.35, 1]))
    }
  }
  boards.forEach((copies, i) => draw(g, 'Salt-grey tongue and groove',
    m => plank(m, [sage, timber(0xb7bebc), timber(0xc7c9b9)][i], 778 + i), copies))

  draw(g, 'Rebated posts, braces and a pegged wall plate', m => {
    for (const [u, v] of [[l, a], [b, r]]) {
      const n = Math.ceil((v - u) / 2.18)
      for (let i = 1; i < n; i++) {
        const x = u + (v - u) * i / n
        m.block(oak, [x, 2.33, -.117], [.111, 3.23, .132], .012)
        for (const h of [.87, 3.78]) nail(m, [x, h, .0515], .025)
      }
      for (const y of [.81, 3.91]) m.block(oak, [(u + v) / 2, y, -.098], [v - u, .171, .171], .012)
      if (v - u > 1.4) {
        const side = u === l ? 1 : -1, p = side > 0 ? u : v
        m.at([p + side * .676, 3.31, -.116], [0, 0, side * .73], () => {
          m.block(ash, zero, [1.47, .128, .126], .013)
          for (const k of signs) m.bead(endgrain, [k * .631, 0, -.066], [.027, .027, .017], 13)
        })
      }
    }
    for (const x of [l + .118, r - .118]) m.block(oak, [x, 2.045, -.012], [.236, 4.09, .369], .021)
    for (const x of [a, b]) {
      m.block(door ? blue : milk, [x, 2.391, 0], [.187, 3.344, .381], .019)
      if (door) m.block(blue, [x, .375, 0], [.187, .75, .381], .019)
      for (const k of signs) {
        m.block(door ? sage : blue, [x + .062 * k, (top + bottom) / 2, k * .193],
          [.032, top - bottom, .03], .006)
        for (const y of [top - .24, Math.max(.61, bottom + .17)]) {
          m.at([x, y, k * .191], [0, k < 0 ? pi : 0, 0], () => nail(m, zero, .018))
        }
      }
    }
    m.block(blue, [opening, top + .09, 0], [width + .374, .207, .431], .02)
    m.block(sage, [opening, top + .208, .021], [width + .489, .071, .462], .01)
    if (!door) {
      m.block(blue, [opening, bottom - .063, 0], [width + .24, .126, .636], .019)
      m.block(milk, [opening, bottom - .11, .267], [width + .31, .036, .094], .006)
    }
    if (gable) {
      const boards = 35
      for (let i = 0; i < boards; i++) {
        const x = 11.36 * ((i + .5) / boards - .5), h = rise - Math.abs(x) * Math.tan(slope)
        m.block(i % 2 ? sage : tone(sage, .92), [x, eaves + h / 2 - .036, 0], [11.36 / boards - .004, h, .127], .011)
      }
      m.block(blue, [0, eaves - .037, .037], [11.9, .225, .267], .021)
      m.block(milk, [0, eaves + .064, .139], [11.79, .054, .12], .006)
      // A little slatted gable hood.
      m.at([0, 4.934, .105], front, () => {
        m.disc(timber(0x524c3c), zero, .451, .164, 56)
        for (const [r, d] of [[.456, .037], [.479, .023], [.51, .012]]) m.hoop(milk, [0, .084, 0], r, d, 64, 8)
        for (let i = -3; i <= 3; i++) {
          const z = i * .115
          m.at([0, .123, z], [.52, 0, 0], () => m.block(blue, zero,
            [2 * Math.sqrt(.456 ** 2 - z * z), .046, .109], .008))
        }
      })
    }
  })
  if (!door) draw(g, 'Open shutters · pegged louvres and iron stays', m => shutters(m, plan))
  if (!door && !escape) {
    draw(g, 'Old glass, putty and window catches', m => {
      const h = top - bottom, cols = 6
      for (let i = 1; i < cols; i++) m.block(milk, [a + i * width / cols, bottom + h / 2, 0], [.056, h, .102], .007)
      m.block(milk, [opening, bottom + h / 2, 0], [width, .066, .109], .005)
      for (let i = 0; i < cols; i++) for (const y of [.25, .75]) {
        const p: P = [a + (i + .5) * width / cols, bottom + h * y, 0]
        const pane = paint('glass', i % 2 ? 0xb8dbd8 : 0xfff1da)
        m.block(pane, p, [width / cols - .033, h * .5 - .047, .01])
        for (const k of signs) m.block(milk, [p[0] + k * (width / cols / 2 - .032), p[1], -.02],
          [.022, h * .5, .031], .004)
      }
      for (const k of signs) {
        const p: P = [opening + k * .092, bottom + h / 2, -.074]
        m.block(brass, p, [.092, .052, .054], .01)
        m.rod(iron, p, [p[0] - k * .12, p[1] + .072, -.14], .015)
      }
    })
  }
}

function doubleDoors(s: Stage) {
  for (const side of signs) {
    const g = group(s.fixed, -9 + side * 2.828, 0, 9.178, pi)
    draw(g, 'Folded-back leaf · strap hinges and thumb latch', m => {
      for (let j = 0; j < 7; j++) {
        const x = .249 * (j - 3)
        m.block(tone(blue, .91 + .14 * sin(j * 4)), [x, 1.832, 0], [.246, 3.514, .085], .008)
        for (const y of [.48, 1.79, 3.11]) nail(m, [x, y, .0426], .015)
      }
      for (const y of [.49, 3.106]) {
        m.block(oak, [0, y, -.063], [1.754, .22, .061], .012)
        m.block(iron, [.209 * side, y, .069], [1.497, .094, .046], .011)
        m.turn(iron, [.949 * side, y, .065], [[-.165, .044], [-.142, .051], [-.131, .044],
          [.127, .044], [.136, .058], [.159, .052]], 18)
        for (const x of [-.464, .134, .61]) nail(m, [x * side, y, .092], .028)
        for (const k of signs) {
          m.tube(iron, [[-.363 * side, y, .069], [-.542 * side, y + k * .084, .068],
            [-.657 * side, y + k * .058, .07], [-.629 * side, y + k * .014, .069]], .021, 9, 18)
        }
      }
      m.at([0, 1.8, -.067], [0, 0, -side * 1.024], () => m.block(oak, zero, [2.73, .172, .063], .007))
      const x = -.681 * side
      m.block(iron, [x, 1.815, .064], [.136, .432, .033], .01)
      m.tube(brass, [[x, 1.972, .075], [x, 1.942, .134], [x, 1.692, .134], [x, 1.676, .071]], .024, 11, 18)
      for (const y of [1.634, 1.996]) nail(m, [x, y, .081], .014)
      m.bead(brass, [x, 1.907, .121], [.044, .036, .016], 18, 8)
    })
  }
}

function roof(s: Stage) {
  const g = group(s.fixed, -9, eaves, 14.5)
  const pitchLength = 5.916 / cos(slope)
  for (const k of signs) {
    const flank = group(g, 0, rise, 0, k > 0 ? 0 : pi)
    flank.rotation.order = 'YXZ'
    flank.rotation.z = -slope
    draw(flank, 'Purlins, laths and rafter tails', m => {
      for (let i = 0; i < 18; i++) {
        const z = (i - 8.5) * .625
        m.block(tone(ash, .76 + .15 * sin(i)), [pitchLength / 2, -.107, z], [pitchLength, .217, .119], .016)
        m.block(endgrain, [pitchLength, -.104, z], [.009, .204, .103], .004)
        m.bead(oak, [pitchLength + .011, -.098, z], [.011, .031, .03])
      }
      for (let i = 0; i < 21; i++) {
        const w = pitchLength / 21
        m.block(tone(oak, .87 + .21 * cos(i * 3)), [w * (i + .5), .028, 0], [w, .061, 10.75], .008)
      }
      for (const z of [-5.406, 5.406]) {
        m.block(blue, [pitchLength / 2, -.027, z], [pitchLength - .041, .369, .114], .018)
        m.block(milk, [pitchLength / 2, .044, z * 1.012], [pitchLength - .041, .073, .036], .008)
        for (let i = 0; i < 14; i++) {
          const a = i * .44 + .241
          m.bead(endgrain, [a, -.082, z * 1.011], [.026, .024, .013], 12)
        }
      }
    })
    const slates = []
    const w = 10.812 / 28, h = pitchLength / 20, rand = random(446)
    for (let j = 0; j < 20; j++) {
      const shift = (j % 2) * w / 2
      for (let i = 0; i < (shift ? 29 : 28); i++) {
        const end = shift && (i === 0 || i === 28)
        const z = end ? Math.sign(i - 14) * (5.406 - w / 4) : (i - 13.5) * w - shift
        slates.push(frame([(j + .397) * h, .109 + .007 * rand(), z], 0,
          [1, 1, end ? .493 : 1], 0, .082 + .024 * rand()))
      }
    }
    draw(flank, 'Lapped and cambered blue slates', m => {
      const slate = clay(0x718795)
      m.block(slate, zero, [h * 1.18, .036, w - .004], .007, .038)
      // The exposed lower edge of each slate bows slightly above its neighbour.
      m.patch(tone(slate, 1.21), 12, 5, (u, v) => {
        const bow = sin(pi * v) * sin(pi * u)
        return [(v - .49) * h, .0181 + .014 * bow, (u - .5) * (w - .016),
          .89 + .12 * bow, u * w, v * h]
      })
      m.bead(iron, [-.029, .034, 0], [.014, .005, .013], 8)
    }, slates)
  }
  draw(g, 'King posts, collar ties and chamfered struts', m => {
    m.block(oak, [0, rise - .143, 0], [.253, .341, 10.866], .017)
    for (const z of [-3.28, -.72, 1.78, 4.22]) {
      m.block(oak, [0, -.063, z], [11.345, .247, .234], .016)
      m.block(endgrain, [0, .901, z], [.206, 1.764, .194], .014)
      for (const k of signs) {
        m.at([k * 1.562, .526, z], [0, 0, k * 1.011], () => {
          m.block(ash, zero, [1.33, .168, .136], .01)
          for (const a of signs) nail(m, [.521 * a, 0, .069], .025)
        })
      }
    }
    for (const z of [-5.18, 5.18]) {
      m.turn(blue, [0, rise, z], [[-.082, .143], [.148, .137], [.172, .175], [.207, .164],
        [.226, .109], [.279, .092], [.31, .106], [.349, .07]], 26)
      m.bead(milk, [0, rise + .433, z], [.114, .142, .114], 23, 13)
    }
  })
  draw(g, 'Roll of ridge tiles', m => {
    for (const k of signs) m.patch(clay(0x57636b), 18, 3, (u, v) => {
      const a = .12 + (pi - .24) * u, r = .16 + .013 * k + .009 * v
      return [r * cos(a), r * sin(a) + .052, (v - .5) * .464, .91 + .11 * v]
    }, false, k < 0)
    for (const k of signs) m.patch(clay(0x7c8488), 18, 1, (u, v) => {
      const a = .12 + (pi - .24) * u, r = .1515 + .0045 * k + .026 * v
      return [r * cos(a), r * sin(a) + .052, k * .232]
    }, false, k > 0)
  }, sequence(25, i => frame([0, rise, (i - 12) * .435])))
}

export function house(s: Stage) {
  // The house is part of the garden even during the chase and the return.
  for (const k of signs) {
    s.block(-9 + k * 5.68, 14.5, .47, 10.82)
    s.block(-9 + k * 3.861, 9.278, 4.202, .564)
  }
  s.block(-9, 19.68, 11.74, .469)
  s.block(-3.32, windowZ, .65, 2.66)
  wall(s, { x: -9, z: 9.32, length: 11.62, yaw: pi, door: true, gable: true,
    opening: 0, width: 3.74, bottom: 0, top: 3.642 })
  wall(s, { x: -9, z: 19.68, length: 11.62, yaw: 0, gable: true,
    opening: 0, width: 3.46, bottom: 1.867, top: 3.373 })
  wall(s, { x: -14.68, z: 14.5, length: 10.36, yaw: -half,
    opening: -1.2, width: 2.91, bottom: 1.742, top: 3.461 })
  wall(s, { x: -3.32, z: 14.5, length: 10.36, yaw: half, escape: true,
    opening: 14.5 - windowZ, width: 2.4, bottom: sill, top: 2.415 })
  doubleDoors(s)
  roof(s)
  const g = group(s.fixed, -9, 0, 14.5)
  draw(g, 'Packed sand under the flags', m => {
    m.block(clay(0x927963), [0, -.012, 0], [11.36, .034, 10.36])
    m.block(clay(0xc6ad8c), [0, -.019, -5.338], [3.56, .065, .31], .009)
  })
  const flags = []
  for (let j = 0; j < 27; j++) {
    const shift = j % 2
    for (let i = 0; i < 18 + shift; i++) {
      const end = shift && (i === 0 || i === 18)
      flags.push(frame([end ? (i - 9) * .6125 : (i - 8.5 - .5 * shift) * .63, floor - .03, (j - 13) * .383],
        (i + j) % 2 * pi, [end ? .496 : 1, 1, 1]))
    }
  }
  draw(g, 'Warm grey floor · rubbed stone flags', m => {
    m.block(clay(0xc7b9a2), zero, [.624, .06, .378], .006, .022)
  }, flags)
}
