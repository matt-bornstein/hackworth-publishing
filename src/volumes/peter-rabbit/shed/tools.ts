import { paint, tone } from '../../../furniture/finishes'
import { front, pi, radial, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { ball, group, lit, random, spark } from '../../../world/workshop'
import {
  arrangement, ash, brass, draw, dye, endgrain, floor, frame, iron, leaf, oak, paper, sage, straw,
  timber, twine, zero, zinc,
} from './paint'

const { sin, cos } = Math
const burnish = paint('metal', 0xc1b595)

function shaft(m: Workshop, low: number, high: number, grip: boolean) {
  m.turn(ash, zero, [[low, .043], [low + .103, .046], [high - .188, .036],
    [high - .065, .042], [high - .018, .047], [high, .039]], 22)
  m.turn(iron, zero, [[low - .08, .063], [low + .077, .047], [low + .081, .054],
    [low + .097, .054], [low + .109, .045]], 24)
  for (const k of signs) m.bead(burnish, [0, low + .054, k * .05], [.016, .017, .009], 13)
  if (!grip) return
  for (const k of signs) {
    m.tube(ash, [[0, high - .063, 0], [.083 * k, high + .032, 0],
      [.179 * k, high + .179, 0], [.184 * k, high + .288, 0]], [.04, .034, .043], 14, 21)
    m.bead(iron, [k * .194, high + .266, .031], [.018, .021, .012], 11)
  }
  m.at([0, high + .279, 0], [0, 0, pi / 2], () => m.turn(oak, zero,
    [[-.22, .034], [-.206, .046], [-.145, .048], [-.115, .042],
      [.115, .042], [.145, .048], [.206, .046], [.22, .034]], 28))
}

function spade(m: Workshop, fork: boolean) {
  shaft(m, .649, 2.017, true)
  if (fork) {
    m.block(iron, [0, .61, 0], [.517, .066, .067], .015)
    for (let j = 0; j < 4; j++) {
      const x = .149 * (j - 1.5)
      m.tube(iron, [[x, .603, 0], [x, .487, .001], [x, .188, .019], [x, .004, .061]],
        [.029, .022, .015, .005], 11, 19)
      m.bead(burnish, [x, .645, 0], [.028, .014, .024], 13)
    }
    return
  }
  const blade = (x: number, t: number, k: number): P =>
    [x * (.214 + .042 * t), .607 * t + .116 * (1 - t) * x * x, .051 * x * x + .062 * (1 - t) ** 3 + .008 * k]
  for (const k of signs) {
    m.patch(iron, 24, 17, (u, v) => [...blade(2 * u - 1, v, k), .64 + .43 * u + .73 * (1 - v) ** 5],
      false, k < 0)
    m.patch(iron, 1, 14, (u, v) => blade(k, v, k * (1 - 2 * u)))
    m.rod(burnish, [0, .615, .004], blade(k, 1, 1), .018, .021, 10)
  }
  m.tube(burnish, sequence(29, i => blade(i / 14 - 1, 0, 0)), .0082, 8)
  m.bead(iron, [0, .567, -.011], [.059, .17, .04], 15, 9)
  for (let j = 0; j < 24; j++) {
    const x = .78 * sin(j * 4), y = .087 + .53 * cos(3 * j) ** 2
    m.rod(j % 3 ? tone(iron, .78) : burnish, blade(x, y, 1), blade(.96 * x, y + .129, 1), .0024, .0004, 5)
  }
}

/** Each bent twig goes through the two willow bindings. The bristles
 * splay out in a fan, sitting flat even though the stick is on the slant. */
function broom(m: Workshop) {
  m.at([0, .813, 0], [-.074, 0, .32], () => {
    m.turn(oak, zero, [[-.43, .056], [.362, .043], [2.126, .045], [2.164, .038], [2.182, .016]], 24)
    m.hoop(iron, [0, 1.966, 0], .046, .009)
    m.at([0, 2.092, 0], front, () => m.disc(endgrain, zero, .015, .096))
  })
  const rand = random(39)
  for (let i = 0; i < 163; i++) {
    const x = rand() - .5, z = (rand() - .5) * .33, droop = rand() * .036
    const color = [0xdaab5e, 0xeabc60, 0xc08240, 0x9d652e, 0xf4cd82][i % 5]
    m.tube(dye(color), [[.368 + x * .94, droop, z], [.242 + x * .688, .162, .8 * z],
      [.112 + x * .334, .489, .695 * z], [.047 + x * .266, .664, .66 * z],
      [-.074 + .237 * x, 1.024 + .116 * rand(), z * .51 - .014]],
    [.004, .009, .011, .009, .005], 6, 12)
  }
  for (let i = 0; i < 12; i++) {
    const h = (i < 6 ? .591 : .764) + i * .016
    m.at([.32 * (.813 - h), h, 0], [-.058, 0, .32], () => {
      m.hoop(i === 5 ? iron : twine, zero, .174 - (h - .57) * .044, .011, 37, 8)
    })
  }
}

function rake(m: Workshop) {
  m.turn(ash, zero, [[.004, .039], [.021, .044], [.071, .04], [2.968, .031]], 20)
  m.turn(iron, zero, [[2.717, .041], [2.741, .047], [2.932, .043], [2.976, .067]], 22)
  for (const k of signs) {
    m.rod(iron, [0, 2.609, 0], [.375 * k, 2.946, 0], .014)
    m.bead(brass, [.375 * k, 2.946, .046], .021, 12)
  }
  m.block(oak, [0, 2.95, 0], [1.096, .089, .107], .014)
  for (let i = -6; i <= 6; i++) {
    m.tube(iron, [[.081 * i, 2.95, -.061], [.081 * i, 2.954, .092],
      [.081 * i, 2.94, .158], [.081 * i, 2.904, .232]], [.018, .018, .012, .004], 9, 13)
    m.bead(burnish, [.081 * i, 2.95, -.058], [.025, .026, .009])
  }
}

function coils(m: Workshop) {
  for (let j = 0; j < 8; j++) {
    const r = .201 + .012 * cos(2 * j)
    m.tube(twine, sequence(88, i => {
      const a = pi * i / 44
      return [r * sin(a) * (1 - .46 * cos(a)), .39 * cos(a), .021 * j + .035 * sin(a + j)]
    }), .014, 9, 0, true, .086)
  }
  for (let i = 0; i < 8; i++) m.hoop(endgrain, [0, .187 + .013 * i, .066], .208 - .008 * i, .007, 29)
  m.tube(twine, [[0, .224, .254], [.032, .167, .194], [.125, .067, .21],
    [.196, -.296, .24], [.308, -.523, .214]], .014, 9, 36, false, .074)
}

function litter(s: Stage) {
  const rand = random(1866), wisps = []
  for (const [x, z, a, b, count] of [
    [-6.09, 11.886, 1.38, .531, 172], [-12.596, 11.49, 1.04, .873, 88],
    [-11.947, 17.85, 1.16, .733, 151], [-8.47, 10.182, .956, .592, 36],
    [-4.9, 16.735, .48, 2.21, 84],
  ]) {
    for (let j = 0; j < count; j++) {
      const angle = j * 2.4, f = rand()
      wisps.push(frame([x + a * f * cos(angle), floor + .003 + .006 * rand(), z + b * f * sin(angle)],
        rand() * pi, .4 + .74 * rand()))
    }
  }
  draw(s.fixed, 'Broken wisps on the flags', m => {
    m.tube(straw, [[-.126, 0, 0], [-.037, .007, .006], [.063, .002, -.005], [.129, .001, 0]],
      [.002, .0044, .003, .0007], 5)
    m.rod(paper, [-.037, .007, .006], [.036, .019, .018], .0023, .0006, 4)
  }, wisps)
}

// Bundles of cut lavender hung to dry. Only the hemp and crooks are
// unique to each bunch; all the branching spikes share one little print.
function lavender(s: Stage) {
  const rail = arrangement(s, 'Lavender drying over the apple baskets', -12.648, 9.813, 0, 0)
  const stalks: ReturnType<typeof frame>[] = []
  draw(rail, 'Willow pegs, loop knots and twists of cord', m => {
    m.block(oak, [0, 3.173, -.352], [3.06, .117, .173], .014)
    for (let j = 0; j < 5; j++) {
      const x = (j - 2) * .61, y = 2.873 + .118 * cos(j * 3.82)
      m.rod(ash, [x, 3.175, -.351], [x, 3.244, .089], .024, .028, 11)
      m.bead(endgrain, [x, 3.244, .093], .032, 13)
      m.tube(twine, [[x - .068, y, 0], [x - .033, 3.239, .021], [x, 3.26, .017],
        [x + .033, 3.239, .021], [x + .068, y, 0]], .006, 7, 21)
      for (let i = 0; i < 6; i++) m.hoop(twine, [x, y + .009 * i, 0], .068, .006, 18)
      for (let i = 0; i < 17; i++) {
        const a = i * 2.399 + j, r = .014 * Math.sqrt(i)
        stalks.push(frame([x + r * sin(a), y, r * cos(a)], a, .783 + .245 * cos(i + j) ** 2, -.032 - r * 3.4))
      }
    }
  })
  draw(rail, 'Lavender spikes · silver leaves and paired florets', m => {
    const olive = leaf(0x8d9a6f)
    m.tube(olive, [[0, .126, 0], zero, [0, -.252, .016], [.001, -.713, .039]], [.006, .005, .003], 6, 11)
    for (let j = 0; j < 6; j++) {
      m.at([0, -.083 - .053 * j, .011 + j * .003], [0, j * 2.4, 0], () => {
        m.patch(olive, 4, 11, (u, v) => [(u - .5) * (.002 + .021 * sin(pi * v)),
          -.163 * v, .096 * v - .046 * v * v + .009 * Math.abs(u - .5), .81 + .49 * v, u, v])
      })
    }
    for (let j = 0; j < 21; j++) {
      const y = -.433 - .013 * j, angle = j * 2.4
      m.at([0, y, .026 + .00061 * j], [0, angle, 0], () => {
        m.bead(leaf(0x696489), [0, 0, .01], [.013, .027, .012], 7, 4)
        m.bead(leaf(j % 3 ? 0xa899c5 : 0xb7aaca), [0, -.017, .017], [.014, .016, .012], 6, 3)
      })
    }
  }, stalks)
}

export function tools(s: Stage) {
  const post = arrangement(s, 'The hiding post, spade and besom', -6.03, 11.42, 2.124, 1.22)
  draw(post, 'A pegged upright behind the can', m => {
    m.block(timber(0x829697), [0, 1.936, -.197], [.391, 3.872, .394], .017)
    for (const k of signs) {
      m.at([k * .467, 3.55, -.193], [0, 0, k * .808], () => {
        m.block(sage, zero, [.972, .167, .176], .013)
        for (const i of signs) m.bead(endgrain, [i * .386, 0, .094], [.028, .028, .019])
      })
      m.bead(iron, [.093 * k, 2.56, 0], [.022, .023, .011])
    }
    m.block(oak, [0, .243, -.197], [.442, .488, .434], .022)
    m.at([-.692, 0, .381], [-.111, -.271, -.192], () => spade(m, false))
    m.at([.262, 0, .357], zero, () => broom(m))
  })
  const rack = arrangement(s, 'Garden forks, iron hooks and two coils of line', -14.024, 16.538, 3.31, .974, pi / 2)
  draw(rack, 'Tools hung by the drying window', m => {
    for (const y of [.196, 2.003]) m.block(oak, [0, y, -.378], [3.274, .174, .159], .012)
    for (const x of [-1.51, -.854, -.397, .324, .651, 1.044, 1.501]) {
      m.tube(iron, [[x, 1.982, -.326], [x, 1.931, -.25], [x, 1.927, -.072], [x, 2.021, -.044]],
        .017, 9, 10)
      m.bead(brass, [x, 2.021, -.044], .022)
      m.bead(burnish, [x, 2.043, -.298], [.021, .019, .013])
    }
    m.at([-1.31, .046, .266], [-.207, 0, -.068], () => spade(m, true))
    m.at([-.419, .034, .254], [-.194, 0, 0], () => rake(m))
    m.at([.482, .048, .292], [-.223, .177, -.007], () => spade(m, false))
    for (const k of signs) m.at([1.14 + .178 * k, 1.503 + .032 * k, -.214 + k * .088],
      [.14, .11 * k, -.082 * k], () => coils(m))
  })
  litter(s)
  lavender(s)
}

/** A kerosene pendant on the nearest collar tie. It stays unlit when
 * another part of the garden owns the shadow-casting fixture. */
export function pendant(s: Stage, on: boolean) {
  const p: P = [-7.927, 3.548, 11.22], g = group(s.fixed, ...p)
  const green = zinc(0x587263)
  draw(g, 'Green enamel reflector and the fluted reservoir', m => {
    m.turn(green, zero, [[-.169, .092], [-.163, .118], [-.138, .127], [-.119, .119],
      [-.106, .094], [-.095, .073], [-.088, .034]], 42)
    m.flutes(brass, zero, 29, [[-.154, .119, .005], [-.145, .13, .016], [-.128, .125, .009],
      [-.12, .12, .004]])
    m.turn(iron, zero, [[-.098, .037], [-.079, .039], [-.064, .023]], 28)
    m.turn(paint('glass', 0xffe2ae), zero, [[-.109, .066], [-.044, .107], [.01, .116],
      [.097, .089], [.149, .069]], 42, 1, false)
    m.turn(green, zero, [[.124, .292], [.136, .299], [.158, .238], [.185, .163],
      [.23, .109], [.234, .118], [.247, .102], [.259, .066]], 54)
    m.turn(brass, zero, [[.142, .088], [.177, .154], [.144, .22], [.123, .294]], 48, 1, false)
    m.hoop(brass, [0, .122, 0], .294, .007, 56, 9)
    radial(9, a => m.at(zero, [0, a, 0], () => {
      m.tube(iron, [[0, -.103, .089], [0, -.018, .134], [.034, .091, .104],
        [.04, .16, .093]], .004, 7, 13)
      m.bead(brass, [0, -.098, .091], .01)
      m.rod(iron, [0, .251, .055], [0, .297, .055], .007, .007, 9)
    }))
    m.turn(brass, zero, [[.291, .071], [.307, .08], [.319, .03]], 27)
    m.at([0, .346, 0], front, () => m.hoop(iron, zero, .039, .009, 29))
    m.turn(iron, zero, [[.351, .008], [.377, .011], [.387, .051], [.4, .062]], 23)
  })
  if (!on) return
  ball(g, lit(0xffcf60, 4), .023, .059, .023, 0, -.008, 0)
  ball(g, lit(0xfff0cc, 5), .014, .036, .015, .005, -.021, .015)
  spark(g, 0, 0, .06, 0xffd68d, .739, .52)
  s.practical('The potting-shed oil lamp', {
    at: p, aim: [-7.36, .73, 12.23], angle: 1.248, near: .326,
    color: 0xffe4ba, intensity: 29, range: 10.64,
  })
}
