import type { Group } from 'three'
import { radial, sequence, tau, type P } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { bronze, flax, ink, iron, joint, mark, oak, silver, work } from '../props/bench'

const { cos, sin, PI } = Math
const cut = ink(0xe5b46f), core = ink(0xb1703f), bark = ink(0x693424), fibre = ink(0xcc9655)

/** Broken ends, exposed rings, buds, and a few beads of the red sap that
 * will colour the walls. +X along a bundle; grip 11 cm either side. */
export function brushwood(parent:Group, long:boolean) {
  const kind = long ? 'Saplings' : 'Kindling'
  const root = joint(parent, kind)
  const length = long ? 902 : 528
  const dye = [bark, ink(0x96482e), ink(0x8e3428), ink(0x80412c), ink(0x942f23)]
  const dice = random(long ? 1452 : 1433)
  const stems = sequence(5, i => {
    const a = i * tau / 5
    const left = -length / 2 + 81 * (dice() - .5), right = left + length - 70 * dice()
    const y = sin(a) * 21, z = cos(a) * 21, base = 10 + 2 * dice()
    const line = (x:number):P => {
      const f = Math.max(0, Math.abs(x) - 119) / length
      return [x, y + f * (y + 37 * sin(.022 * x - a)), z + f * (z + 14 * sin(.016 * x + a))]
    }
    return { a, left, right, base, line }
  })
  work(root, `${kind} · cuttings`, 'oak', m => {
    stems.forEach(({ a, left, right, base, line }, i) => {
      const path = sequence(33, j => line(left + (right - left) * j / 32))
      m.tube(dye[i], path, [base, 11.3, long ? 6 : 9], 15)
      m.at(path[0], [0, 0, PI / 2], () => {
        m.disc(cut, [0, .12, 0], base - .75, 1.6, 15)
        for (let j = 1; j <= 3; j++) m.hoop(core, [j / 3, .98, 0], 2.5 * j, .19, 15)
      })
      m.at(path[32], [0, 0, -PI / 2], () => m.disc(core, [0, 0, 0], long ? 6 : 9, 1, 14))
      for (let j = 0; j < 13; j++) {
        const p = line(left + (right - left) * dice())
        const r = 9.8 + dice(), span = 18 + 34 * dice()
        m.tube(j % 2 ? core : bark, sequence(6, k =>
          [p[0] + k * span / 5, p[1] + r * sin(a + .07 * k), p[2] + r * cos(a + .07 * k)]), [.2, .79, .28])
      }
      if (long) {
        const p = line(right * .58), [x, y, z] = p
        const end:P = [x + 165, y + 114 * sin(a), z + 126 * cos(a)]
        m.tube(dye[i], [p, [x + 53, y + 53 * sin(a), z + 47 * cos(a)], end], [6.7, 5, 2.1], 9, 11)
        for (const s of [-1, 1]) {
          const bud:P = [end[0] + 38, end[1] + s * 23, end[2] + 11]
          m.rod(core, end, bud, 2.1, 1.2)
          m.bead(fibre, bud, [5, 2.2, 2.7], 9, 5)
        }
      }
    })
  })
  work(root, `${kind} · sap`, 'wax', m => {
    stems.forEach(({ left, line }, i) => {
      const [x, y, z] = line(left)
      m.bead(ink(0xbd271a), [x - 1, y - 5, z + 2], [2.1, 5, 2.9], 10, 8)
      m.bead(ink(0x8e160a), [x, y - 9 - i / 2, z + 2], [3.5, 4.1, 3.7], 14, 7)
    })
  })
  work(root, `${kind} · withes`, 'cloth', m => {
    for (const side of [-1, 1]) {
      const x = side * 113
      m.tube(flax, sequence(113, j => [x - 10 + j / 5.6, 33 * sin(j * tau / 28), 33 * cos(j * tau / 28)]),
        2.65, 9, 0, false, 24)
      m.tube(fibre, [[x + 9, 0, 34], [x, 7, 38], [x - 5, -3, 36], [x - 31, -44, 25]],
        [3, 3, 2], 9, 22, false, 18)
    }
  })
  mark(root, 'right', -.113, -.023, 0)
  mark(root, 'left', .113, -.023, 0)
  return root
}

/** A low cutting horse. Drive the edge socket to the bright notch, not to
 * the middle of the timber. Light shavings can fly clear of the blade. */
export function blockAndAxe(parent:Group) {
  const stool = joint(parent, 'The cutting horse')
  work(stool, 'Oak trestles and a sappy pole', 'oak', m => {
    for (const side of [-1, 1]) {
      for (const k of [-1, 1]) {
        m.at([side * 219, 221, k * 51], [-k * .41, 0, 0], () => {
          m.turn(bark, [0, 0, 0], [[-260, 29], [-208, 29], [-14, 27], [239, 19], [241, 16]], 16)
          m.disc(cut, [0, 241, 0], 15, .85)
        })
      }
      radial(3, (_, j) => m.outline(core, [side * 219, 251 + j * 11, 0],
        sequence(18, i => [29 * sin(tau * i / 18), 72 * cos(tau * i / 18)]), 5))
      m.at([side * 236, 409, 0], [0, 0, PI / 2], () => {
        m.turn(core, [0, 0, 0], [[-232, 43], [-92, 42], [213, 43], [231, 41]], 24)
        m.disc(cut, [0, side * 232, 0], 38, 3)
        for (let i = 1; i <= 6; i++) m.hoop(bark, [i / 3, side * 233.5, -1], 5.4 * i, .63, 36)
      })
    }
    m.block(cut, [0, 404, 0], [18, 43, 53], 3)
    radial(29, (a, i) => m.at([476 * sin(7 * a), 2, 180 * cos(9 * a)], [0, a, .03],
      () => m.block(i % 2 ? fibre : cut, [0, 1, 0], [25 + 13 * cos(3 * a), 3, 8], 1.25)))
  })
  const notch = mark(stool, 'notch', 0, .444, 0)
  const axe = joint(parent, 'Hewing axe')
  work(axe, 'Ash haft · worn palm', 'oak', m => {
    m.tube(oak, [[0, -92, -8], [0, -66, -9], [0, 12, 0], [0, 204, 9], [0, 327, 0], [0, 344, 0]],
      [16, 13.5, 14, 12, 12.7, 11.8], 21, 29)
    m.disc(cut, [0, -92, -8], 15, 1.7)
    m.block(core, [0, 344, 0], [4, 4, 21], 1.4)
  })
  work(axe, 'Honed cheek and peened eye', 'steel', m => {
    m.block(iron, [0, 306, -7], [38, 68, 80], 5)
    m.at([0, 306, 20], [PI / 2, 0, 0], () => {
      m.patch(iron, 36, 16, (u, v) => {
        const x = (16 - 15 * v) * sin(tau * u), y = cos(tau * u)
        return [x, v * (85 - 9 * y * y), y * (29 + v * 21), .86 + .14 * sin(v * PI)]
      }, true)
      m.patch(silver, 36, 3, (u, v) => [sin(tau * u) * (1.42 - v), 83 - 9 * cos(tau * u) ** 2 + 4 * v,
        50 * cos(tau * u)], true)
    })
    m.turn(bronze, [0, 276, 4], [[-27, 14], [-24, 16], [-5, 16], [-4, 15]], 26)
    for (let i = 0; i < 3; i++) m.hoop(silver, [0, 253 + 5 * i, 4], 16, .8)
  })
  const edge = mark(axe, 'edge', 0, .306, .107)
  const flakes = sequence(7, () => {
    const g = joint(stool, 'Chip')
    work(g, 'Knife cut', 'oak', m => m.block(cut, [0, 0, 0], [27, 3, 9], 1))
    return g
  })
  return { stool, notch, axe, edge, flakes }
}
