import { paint, tone } from '../../../furniture/finishes'
import { front, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import type { Stage } from '../../../world/stage'
import { half, random } from '../../../world/workshop'
import { ash, chalk, cream, draw, flax, frame, impressions, iron, joint, lake, oak, origin, sage, sepia } from './ink'

const { sin, cos, PI } = Math

function hay(m: Detail) {
  const straw = paint('satin', 0xe3b359)
  const rng = random(7378)
  const along = (t: number, a: number, d = 0): P => {
    const r = .74 - .59 * t + .056 * sin(a * 6 + t * 3) + d
    return [r * sin(a), -.049 + 1.663 * t, r * cos(a)]
  }
  m.patch(straw, 47, 26, (u, v) => {
    const a = tau * u
    return [...along(v, a), .7 + .32 * v + .093 * sin(48 * a + v), u, v]
  }, true)
  for (let i = 0; i < 291; i++) {
    const a = rng() * tau, d = .053 * rng(), height = .946 + .183 * rng()
    m.tube(i % 4 ? straw : ash, sequence(12, k => {
      const t = k * height / 11, p = along(t, a + .04 * sin(6 * t), d)
      p[0] += .18 * t ** 7 * sin(a)
      return p
    }), [.009, .007, .002], 4)
  }
  for (let j = 0; j < 4; j++) {
    m.tube(oak, sequence(43, i => along(.761 + .012 * j, tau * i / 43, .058)), .009, 6, 0, true)
  }
}

function farmhouse(m: Detail) {
  m.block(chalk, [0, 1.8, 0], [7.62, 4.2, 4.9])
  for (const k of signs) {
    for (const x of [-2.43, 0, 2.43]) {
      const z = k * 2.48
      m.block(lake, [x, 2.07, z], [1.06, 1.636, .132])
      for (const h of [-.749, 0, .749]) m.block(cream, [x, 2.07 + h, z + k * .08], [1.12, .059, .064])
      for (const a of [-.52, 0, .52]) m.block(sage, [x + a, 2.07, z + k * .08], [.137, 1.62, .048])
      m.block(oak, [x, 1.253, z + k * .16], [1.29, .116, .261])
    }
    m.at([3.74 * k, 3.87, 0], [0, half, 0], () => m.at(origin, front, () => m.mould(chalk, origin, [
      [-.129, [[-2.43, 0], [2.43, 0], [0, -1.73]]],
      [.129, [[-2.43, 0], [2.43, 0], [0, -1.73]]],
    ])))
    for (let j = 0; j < 10; j++) {
      m.at([0, 5.746 - .21 * j, k * (.095 + .306 * j)], [k * .565, 0, 0], () => {
        m.block(tone(lake, .81 + .23 * cos(8 * j)), origin, [8.46, .122, .461])
      })
    }
    m.block(oak, [0, 3.73, k * 2.482], [8.01, .18, .184])
    for (const x of [-3.77, -1.261, 1.261, 3.77]) m.block(oak, [x, 1.81, k * 2.462], [.126, 3.776, .128])
  }
  m.block(oak, [2.27, 5.39, .57], [.602, 2.378, .88])
  m.block(cream, [2.27, 6.525, .57], [.771, .221, 1.038])
}

/** Painted farm buildings stand in front of, and move against, the
 * shared horizon. The mill is visible again above the broken hedge. */
export function prospect(s: Stage) {
  const fields = [[-6.49, 15.73], [-5.17, 16.87], [13.231, 16.53], [14.72, 15.85], [5.34, -13.22]]
  impressions(s.fixed, 'Sheaves left standing in the hayfield', hay, fields.map(([x, z], i) => {
    s.block(x, z, 1.34, 1.362)
    return frame([x, s.heightAt(x, z), z], i, .88 + .18 * sin(i * 5))
  }))
  const village = [[-25, -6], [-22, 3], [1.4, -23], [10.8, -24.4], [22, -1.7], [16.47, 24.53]]
  impressions(s.fixed, 'The hillside beyond the common', farmhouse, village.map(([x, z], i) =>
    frame([x, s.heightAt(x, z), z], Math.atan2(-x, -z) + .31 * sin(i * 3), .87 + .24 * cos(9 * i))))

  const at: P = [-16.68, s.heightAt(-16.68, 24.29), 24.29], yaw = 2.364
  draw(s.fixed, 'The meal mill', m => {
    m.turn(chalk, origin, [[-.7, 2.18], [.37, 2.164], [9.35, 1.51], [9.57, 1.73]], 29)
    m.turn(lake, origin, [[9.27, 1.897], [9.58, 1.944], [10.548, 1.059], [10.977, .231]], 29)
    m.hoop(oak, [0, 4.19, 0], 2.292, .078, 42)
    m.hoop(oak, [0, 5.29, 0], 2.292, .058, 42)
    radial(29, a => m.rod(ash, [2.27 * cos(a), 4.16, 2.27 * sin(a)],
      [2.27 * cos(a), 5.3, 2.27 * sin(a)], .046))
    for (const y of [2, 6.59, 8.21]) m.block(lake, [0, y, 2.14 - y * .072], [.651, .878, .13])
    m.rod(oak, [0, 9.1, .36], [0, 9.1, 2.989], .223)
  }, at, yaw)
  const pivot = joint(s.live, 'The windshaft', at, yaw)
  const sails = draw(pivot, 'Four linen sweeps', m => {
    radial(4, a => m.at(origin, [0, 0, a], () => {
      m.block(oak, [0, 3.41, 0], [.184, 7.051, .187], .023)
      m.block(flax, [.547, 4.213, -.016], [1.285, 5.384, .041])
      for (let i = 0; i < 13; i++) m.block(ash, [.46, 1.51 + .45 * i, .031], [1.707, .061, .074])
      m.rod(oak, [1.158, 1.42, .031], [1.158, 6.922, .031], .052)
    }))
    m.at([0, 0, .131], front, () => m.disc(iron, origin, .31, .183))
    m.bead(sepia, [0, 0, .334], .168)
  }, [0, 9.1, 2.963])
  s.script!.details.push(t => { sails.rotation.z = PI * .29 - t * .21 })
}
