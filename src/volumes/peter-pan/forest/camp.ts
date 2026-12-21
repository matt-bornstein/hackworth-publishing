import { tone } from '../../../furniture/finishes'
import { pi, sequence, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Rect, Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { at } from '../time'
import { bridge } from './layout'
import { fibre, make, origin, rind, willow, wood } from './woodcraft'

const { atan, cos, sin } = Math

function crossing(s: Stage) {
  const rng = random(419)
  make(s.fixed, 'Scout crossing · bowed rails, split logs and withes', m => {
    const count = 17, d = 2.96 / count
    for (let i = 0; i < count; i++) {
      const z = -4.19 - (i + .5) * d, pitch = atan((bridge(z - d / 2) - bridge(z + d / 2)) / d)
      m.at([0, bridge(z), z], [pitch, 0, 0], () => {
        m.block(tone(wood, .69 + .43 * rng()), [0, -.062, 0], [2.13 + .08 * rng(), .124, d / cos(pitch) - .003], .012)
        for (const k of [-1, 1]) {
          m.disc(rind, [.806 * k, -.009, 0], .027, .018, 15)
          m.tube(fibre, [[.75 * k, .003, -.032], [.867 * k, .004, 0], [.96 * k, -.013, .043]], .008)
        }
      })
    }
    for (const sign of [-1, 1]) {
      const x = 1.019 * sign
      const line = (h: number, side = x) => sequence<P>(40, i => {
        const z = -4.19 - i * 2.96 / 39
        return [side, bridge(z) + h, z]
      })
      m.tube(rind, line(-.19, .81 * sign), .131, 16)
      m.tube(rind, line(.72), [.049, .061, .054, .038], 13)
      for (let j = 0; j <= 4; j++) {
        const z = -4.25 - .71 * j
        const y = bridge(z)
        m.rod(rind, [x, -.61, z], [x, y + .82, z], .084, .048, 14)
        m.tube(fibre, sequence(51, i => {
          const a = tau * i / 13
          return [x + .072 * sin(a), y + .72 + .056 * cos(a), z + .079 * cos(a) + .0016 * i - .04]
        }), .009, 8)
        if (j < 4) {
          m.tube(fibre, [[x, y + .41, z], [x, bridge(z - .36) + .28, z - .36],
            [x, bridge(z - .71) + .41, z - .71]], .024, 9, 21, false, .091)
        }
      }
      s.block(x, -5.67, .17, 3.06)
    }
  })
}

function stockade(m: Workshop, n: number, rng: () => number) {
  const w = n * .185
  for (let i = 0; i < n; i++) {
    const h = 1.44 + rng() * .31, x = (i + .5) * .185 - w / 2
    const r = .079 + .018 * rng(), a = rng() * tau
    m.at([x, 0, 0], [0, a, .018 * sin(i)], () => {
      m.patch(tone(rind, .8 + .3 * rng()), 24, 14, (u, v) => {
        const y = v * (h + .42) - .42
        const rr = r * (1 + .081 * sin(5 * tau * u + 1.32 * y) + .051 * cos(9 * tau * u - y))
        return [rr * sin(u * tau), y, rr * cos(u * tau), .7 + .29 * v, u * .54, y]
      }, true)
      m.turn(willow, [0, h, 0], [[-.021, r * 1.09], [.036, .92 * r], [.19, .18 * r], [.21, .01 * r]], 7)
      if (i % 4 === 1) m.rod(rind, [0, .82, 0], [.126, 1.06, .085], .051, .031, 11)
    })
  }
  for (const y of [.411, 1.17]) {
    m.rod(rind, [-w / 2, y, .133], [w / 2, y + .06, .141], .064, .051, 16)
    for (let j = 0; j < 3; j++) {
      m.tube(willow, sequence(6 * n + 1, i => [
        -.5 * w + i * .185 / 6, y - .146 - .043 * j + .004 * i / 6, .134 * sin(pi * i / 6),
      ]), .019, 7)
    }
    for (let j = 1; j < n; j += 4) {
      const x = (j + .5) * .185 - w / 2
      m.tube(fibre, sequence(47, i => {
        const a = i * tau / 15
        return [x + .027 * sin(2 * a) + .0016 * i - .037, y + .031 + .117 * sin(a), .048 + .161 * cos(a)]
      }), .015, 8)
    }
  }
}

/** XII:2 is a supposition. The men pitched no actual stockade. Withdraw
 * the whole work, including its walls, as the narrator leaves the example. */
export function hillock(s: Stage) {
  crossing(s)
  const camp = group(s.live, 0, 1.65, 0)
  camp.name = 'The stockade Hook never made'
  const rng = random(1212)
  const walls: [Rect, Rect][] = []
  make(camp, 'Hilltop pickets · sharpened poles lashed with creepers', m => {
    for (const [x, z, yaw, n] of [[0, -11.95, 0, 28], [-2.57, -10.31, pi / 2, 17], [2.57, -10.31, -pi / 2, 17]]) {
      m.at([x, 0, z], [0, yaw, 0], () => stockade(m, n, rng))
      s.block(x, z, yaw ? .46 : 5.25, yaw ? 3.24 : .46)
      const wall = s.walls.at(-1)!
      walls.push([wall, [...wall]])
    }
    for (const k of [-1, 1]) {
      m.at([k * 2.24, .119, -11.12], [pi / 2, 0, 0], () => {
        m.disc(fibre, origin, .115, .76, 29)
        for (const y of [-.251, .218]) m.hoop(willow, [0, y, 0], .116, .011)
        m.tube(tone(fibre, .51), sequence(90, j => {
          const r = .009 + .0011 * j
          return [r * sin(j * .31), .382, r * cos(j * .31)]
        }), .005)
      })
    }
  })
  const build = 120000 + at(12, 2, 'made a rude stockade')
  s.script!.details.push((_, line) => {
    camp.visible = line >= build && line < 120003
    for (const [wall, up] of walls) {
      for (let i = 0; i < 4; i++) wall[i] = up[i] + (camp.visible ? 0 : 60)
    }
  })
}
