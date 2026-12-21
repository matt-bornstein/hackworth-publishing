import type { MeshStandardMaterial } from 'three'
import { tone } from '../../../furniture/finishes'
import { oval, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { material } from '../../../world/workshop'
import { piece } from '../../amontillado/objects/bench'
import { point, type Direction } from '../direction'
import { stock } from '../materials'
import { brass, bronze, centre, flax, gold, ink, iron, joint, mark, silver, stitches, work } from '../props/bench'

const { abs, cos, exp, PI, sin } = Math
const scorched = ink(0x885633), sap = ink(0xe4aa65), red = ink(0x973c32)
const sling = ink(0x6a3825), ticking = ink(0x5e4059), tar = ink(0x302821)
const half = PI / 2

// A broken boat's forward thwart, sawn cabin door, spare oars and a single
// pillow of good silk. Four men can lift it without getting under the load.
// Drawings are in mm. Origin between the staves at the level of the hands.
function timber(m: Workshop) {
  for (const side of signs) {
    // The oars pass under the bench; stepped necks where the sweeps broke.
    m.at([side * 353, 0, 0], [half, 0, 0], () => {
      m.turn(sap, centre, [[-1398, 23], [-1396, 30], [-1377, 33], [-1231, 31],
        [-1196, 27], [-1011, 37], [-354, 39], [436, 38], [923, 34], [1184, 27],
        [1211, 31], [1398, 30], [1401, 21]], 26)
      for (const i of signs) {
        m.turn(scorched, [0, i * 1236, 0], [[-15, 31], [-12, 36], [8, 36], [13, 31]], 28)
      }
    })
    for (const end of signs) m.at([side * 584, 0, end * 1330], [0, 0, half], () => {
      m.turn(scorched, centre, [[-283, 13], [-279, 21], [-256, 19], [-241, 15],
        [-172, 15], [-53, 21], [-35, 27], [35, 27], [53, 21], [172, 15],
        [241, 15], [256, 19], [279, 21], [283, 13]], 26)
    })
    for (const z of [-286, 337]) {
      m.block(scorched, [0, -43, z], [1088, 54, 72], 5)
      m.block(sap, [side * 345, 116, z], [54, 244, 58], 6)
      for (const y of [52, 143, 192]) m.block(scorched, [side * 345, y, z], [58, 9, 62], 2.3)
    }
    // Knees project outside the apron. The tread hangs below the litter.
    m.block(scorched, [side * 348, -197, 546], [38, 366, 86], 5)
    m.rod(sap, [side * 348, -333, 536], [side * 348, -46, 202], 19, 26, 12)
    m.block(sap, [side * 314, -411, 521], [53, 44, 352], 7)
    m.at([side * 345, 255, 25], [half, 0, 0], () => {
      m.turn(scorched, centre, [[-361, 12], [-352, 24], [-327, 26], [-293, 23],
        [-251, 15], [193, 18], [255, 24], [340, 26], [366, 16]], 24)
    })
  }
  for (let j = 0; j < 6; ++j) {
    m.block(tone(sap, .68 + .13 * cos(j * 9)), [0, 9, -242 + j * 108], [636, 49, 105], 5)
  }
  for (let i = 0; i < 4; i++) {
    m.block(tone(sap, .79 + .14 * sin(i * 2)), [0, -380, 394 + i * 87], [671, 30, 83], 4)
  }
  back(m, () => {
    for (const side of signs) {
      m.block(scorched, [side * 306, 305, 0], [47, 924, 55], 6)
      m.turn(sap, [side * 306, 772, 0], [[-24, 21], [-14, 26], [-8, 25], [0, 21], [6, 10], [14, 8]], 20)
      m.bead(sap, [side * 306, 804, 0], [24, 27, 24], 20, 12)
    }
    for (let i = -3; i <= 3; i++) {
      const height = 711 - 5.4 * i * i
      const c = tone(sap, .67 + .13 * sin(i * 4))
      m.block(c, [i * 82, height / 2 - 18, 0], [78, height, 32], 4.4)
      m.block(c, [i * 82, height - 14, 0], [74, 38, 35], 6)
      m.rod(scorched, [i * 82 - 21, 58, -16], [i * 82 - 21, height - 41, -16], 1.3, 2.4)
    }
    for (const y of [87, 584]) m.block(scorched, [0, y, -35], [648, 61, 37], 5)
  })
}

function back(m: Workshop, draw: () => void) {
  m.at([0, 116, -218], [-.196, 0, 0], draw)
}

function lash(m: Workshop) {
  for (const side of signs) {
    for (const end of signs) {
      const z = end * 1330
      // A strop put around both timbers and tightened with frapping turns.
      // The hands rest on either side of each central socket.
      m.at([side * 353, 0, z], [0, 0, 0], () => {
        for (let i = -2; i <= 2; i++) {
          const f = 8 * i
          m.tube(flax, [[f, 28, -25], [f, 0, -37], [f, -32, -26], [f, -38, 0],
            [f, -32, 26], [f, 0, 37], [f, 28, 25], [f, 38, 0]], 4.3, 9, 32, true, 22)
        }
        for (const y of [-7, 0, 7]) m.outline(tar, [0, y, 0], oval(51, 89, 16), 4, 9)
      })
      // Four wrist-width served grips, identifiable by the dark stop knots.
      for (const hand of signs) {
        const x = 627 * side + 159 * hand
        m.at([x, 0, z], [0, 0, half], () => {
          m.tube(tone(flax, .66), sequence(177, j => {
            const angle = tau * j / 11
            return [16.7 * sin(angle), j * .679 - 60, 16.7 * cos(angle)]
          }), 3.73, 8, 0, false, 17)
          for (const i of signs) m.hoop(tar, [0, i * 60, 0], 18, 4, 26, 8)
        })
      }
    }
    for (const z of [-286, 337]) {
      for (const y of [0, 240]) {
        for (let j = 0; j < 4; j++) {
          const r = 37 + j * 2
          m.tube(flax, sequence(28, k => {
            const a = tau * k / 28
            return [345 * side + r * sin(a), y + (31 + 2 * j) * cos(a + j * .12), z + (45 + j) * cos(a)]
          }), 4, 9, 0, true, 18)
        }
      }
    }
  }
}

function fittings(m: Workshop) {
  // Every nail has a peened boss and a worn slot; a bent dowel braces the
  // back on both sides where the old door's lock plate used to be.
  const boss = (at: P, side: number) => m.at(at, [side * half, 0, 0], () => {
    m.turn(bronze, centre, [[-5, 6], [1, 8], [3, 7], [5, 5]], 12)
    m.block(tar, [0, 5.05, 0], [8.4, .3, 1.4], .13)
  })
  back(m, () => {
    for (const y of [87, 584]) {
      for (let i = -3; i <= 3; i++) boss([82 * i, y, -54], -1)
    }
    for (const side of signs) {
      m.block(iron, [side * 299, 87, -57], [43, 106, 7], 2)
      for (const y of [53, 87, 121]) boss([side * 299, y, -60], -1)
      m.tube(iron, [[305 * side, 420, -25], [305 * side, 330, -61],
        [306 * side, 25, -187], [318 * side, -119, -234]], [8, 10, 12], 14, 25)
      m.hoop(gold, [306 * side, 772, 0], 22, 2.1, 31, 7)
    }
    // A brass compass rose salvaged from the binnacle on the back.
    m.at([0, 335, -18], [-half, 0, 0], () => {
      m.disc(iron, centre, 122, 8, 69)
      for (const r of [45, 101, 108, 119]) m.hoop(brass, [0, 5, 0], r, 2.7, 64, 8)
      radial(32, (ang, i) => m.at(centre, [0, ang, 0], () => {
        if (!(i % 2)) {
          const reach = i % 4 ? 63 : i % 8 ? 86 : 99
          for (const side of signs) m.patch(side > 0 ? gold : brass, 1, 2, (u, v) =>
            [side * u * 12 * (1 - v), 6 + (1 - u) * 5 * (1 - v), 28 + v * (reach - 28)], false, side > 0)
        }
        m.bead(i % 2 ? brass : silver, [0, 5, 114], 2.7)
      }))
      m.bead(brass, [0, 6, 0], [32, 9, 32], 27, 8)
    })
  })
  for (const side of signs) {
    for (const end of signs) {
      m.at([side * 353, 0, end * 1392], [half, 0, 0], () => {
        m.turn(iron, centre, [[-11, 31], [-8, 34], [8, 34], [11, 31]], 26, 1, false)
        m.hoop(bronze, centre, 34, 2, 23)
      })
      for (const y of [-111, -214, -329]) boss([side * 350, y, 546 + end * 43], end)
    }
    m.block(iron, [side * 349, -323, 550], [48, 95, 97], 3)
    for (const z of [394, 481, 568, 655]) m.disc(iron, [side * 307, -364, z], 7, 3)
    for (const z of [-286, 337]) {
      m.at([side * 345, 103, z], [0, 0, 0], () => {
        m.outline(iron, centre, oval(61, 65, 8), 4)
        m.outline(brass, [0, 9, 0], oval(61, 65, 8), 2)
      })
    }
  }
}

function upholstery(m: Workshop) {
  m.mould(sling, [0, 0, 56], [[32, oval(599, 526, 62)], [47, oval(618, 551, 69)],
    [72, oval(622, 556, 70)], [91, oval(615, 539, 65)], [99, oval(570, 510, 57)]])
  m.outline(tar, [0, 79, 56], oval(620, 552, 70), 3, 9)
  for (const i of signs) stitches(m, flax, 29, 1.35,
    (t, lift) => [i * (310 + lift), 66 + 3 * sin(tau * t), -148 + 404 * t])
  m.patch(ticking, 42, 36, (u, v) => {
    const x = 2 * u - 1, z = 1 - v * 2
    return [x * 279, 99 + 13 * (1 - x ** 6) * (1 - z ** 4) + 1.2 * sin(31 * u + 21 * v),
      61 + z * 247, .92 + .08 * cos(tau * u * 12)]
  })
  back(m, () => {
    // Tuft the front with two staggered lines of recessed buttons.
    const contour = (u: number, v: number): P => {
      const x = 263 * (2 * u - 1), h = 594 * v
      const recess = exp(-5 * ((cos(PI * 3 * u) ** 2) + (cos(PI * 2 * v) ** 2)))
      return [x, h, 19 + 48 * (1 - (abs(x) / 263) ** 14) * (1 - (2 * v - 1) ** 12)
        - 21 * recess + 1.16 * sin(81 * u + h * .1)]
    }
    m.patch(ticking, 84, 72, (u, v) => {
      const p = contour(u, v)
      return [...p, .73 + p[2] / 210]
    })
    for (let i = 0; i < 3; ++i) for (let j = 0; j < 2; ++j) {
      const [x, y, z] = contour((i + .5) / 3, (j + .5) / 2)
      m.bead(red, [x, y, z], [11, 11, 5], 18, 9)
      m.at([x, y, z], [half, 0, 0], () => m.outline(flax, centre, ring(12.8, 29), 1.6))
    }
    for (const side of signs) {
      for (const offset of [0, 9]) {
        m.tube(red, sequence(47, i => {
          const v = .014 + .972 * i / 46
          return contour(.5 + side * (.48 - offset / 526), v)
        }), 4, 7)
      }
    }
  })
}

export function litter(d: Direction) {
  const root = joint(d.s.live, 'Jas. Hook’s travelling chair')
  const plank = material('The captain’s rough oars', () => {
    const finish = stock('plank', 0xffffff, .75, .19).clone()
    finish.vertexColors = true
    return finish
  }) as MeshStandardMaterial
  piece(root, 'Carriage · cut thwart, broken oars and portlight boards', plank, timber)
  work(root, 'Carriage · strops, frapping and served handles', 'cloth', lash)
  work(root, 'Carriage · lock plate and salvaged binnacle', 'brass', fittings)
  work(root, 'Carriage · ticking, welt and buttoned bolster', 'satin', upholstery)
  mark(root, 'Seat', 0, .11, 0)
  mark(root, 'Footboard', 0, -.365, .521)
  mark(root, 'Bolster', 0, .42, -.214)
  const corners = ([-1, 1] as const).flatMap(end => signs.map(side => {
    const x = side * .627, z = end * 1.33
    const hand = (dx: number) => mark(root, `Grip ${side}/${end}/${dx}`, x + dx * .159, 0, z)
    return { end, side, x, z, left: hand(1), right: hand(-1) }
  }))
  // The two yokes are considerably wider than the chair. Three moving
  // rectangles, rather than closing the whole lane with a large envelope.
  const blocks = [[0, .38, 1.29], [-1.33, .868, .073], [1.33, .868, .073]].map(([z, w, h]) => {
    d.s.block(-100, -100, 0, 0)
    const r = d.s.walls.at(-1)!
    return () => {
      const { x, z: depth } = point(root, 0, 0, z)
      const c = abs(cos(root.rotation.y)), s = abs(sin(root.rotation.y))
      const dx = c * w + s * h, dz = c * h + s * w
      r[0] = x - dx; r[1] = x + dx
      r[2] = depth - dz; r[3] = depth + dz
    }
  })
  d.after(() => blocks.forEach(move => move()))
  return { root, corners }
}
