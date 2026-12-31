import { paint, tone } from '../../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { random } from '../../../world/workshop'
import { ash, brass, cream, flax, oak, origin, rose, sepia } from './ink'

const { abs, cos, PI, sin, sqrt } = Math

/** Bread is drawn about the centre, bottom 104 mm below, with a flat
 * sole. Scoring the crust exposes a lighter, ragged lip on each cut. */
export function brownLoaf(m: Detail) {
  const rng = random(742)
  const dough = paint('satin', 0xe7b977), brown = paint('satin', 0xb16a36)
  const at = (x: number, z: number, y = 0): P => [x, .109 * sqrt(Math.max(0, 1 - (x / .201) ** 2 - (z / .113) ** 2)) + y, z]
  m.patch(brown, 76, 28, (u, v) => {
    const a = tau * u, b = PI * (v * .937 - .437)
    const x = .201 * sin(a) * cos(b), z = .113 * cos(a) * cos(b)
    const groove = abs(z) < .075 ? Math.max(0, 1 - 92 * abs((x - z * .58) / .082 - Math.round((x - z * .58) / .082)) ** 2) : 0
    const score = v > .56 ? groove : 0
    const fleck = .085 * sin(a * 9 + b * 43) + .047 * cos(37 * a - b * 31)
    const y = .109 * sin(b) - .011 * score + .011 * fleck
    return [x, Math.max(y, -.104), z, .68 + .38 * v + fleck - .38 * score, u, v * .52]
  }, true)
  m.turn(brown, origin, [[-.104, .079], [-.098, .088]], 31, .55)
  for (const dx of [-.082, 0, .082]) {
    m.patch(dough, 8, 24, (u, v) => {
      const z = .139 * (v - .5)
      const x = dx + z * .58 + .025 * (u - .5) * (.06 + sin(PI * v) ** .68)
      const lip = .006 * sin(PI * v) * (.69 + .54 * cos(2 * PI * u))
      return [...at(x, z, lip), .73 + .32 * cos(tau * u) + .084 * sin(42 * u + 18 * v)]
    })
  }
  for (let i = 0; i < 100; i++) {
    const a = tau * rng(), r = .9 * sqrt(rng())
    const x = .198 * r * sin(a), z = .11 * r * cos(a)
    if (abs(x - z * .58 - Math.round((x - z * .58) / .082) * .082) < .014) continue
    m.at(at(x, z), [0, rng() * PI, 0], () => m.bead(i % 5 ? dough : cream, origin, [.0026, .0021, .005], 7, 4))
  }
}

export function bun(m: Detail, variant: number) {
  const rng = random(1301 + variant)
  const honey = paint('satin', 0xdf954b)
  m.patch(honey, 37, 18, (u, v) => {
    const a = tau * u, b = PI * (v - .5), r = .076 * cos(b) * (1 + .026 * cos(5 * a))
    const glaze = .096 * sin(8 * a + 7 * v + variant) + .076 * cos(19 * a + 11 * v)
    return [r * sin(a), Math.max(-.05, .057 * sin(b) + .008 * glaze * cos(b)), .97 * r * cos(a),
      .84 + .31 * v + glaze, u, .28 * v]
  }, true)
  for (let j = 0; j < 17; j++) {
    const a = tau * rng(), b = rng() * 1.46
    const x = .072 * cos(b) * sin(a), y = .056 * sin(b), z = .071 * cos(a) * cos(b)
    m.bead(tone(sepia, .47 + .21 * rng()), [x, y, z], [.008, .006, .007], 9, 6)
    m.bead(tone(cream, .83), [x - .002, y + .0059, z + .001], [.002, .0011, .0015], 6, 4)
  }
  m.tube(tone(flax, .81), sequence(19, j => {
    const t = (j - 9) / 10
    return [.061 * t, .057 * sqrt(1 - .637 * t * t), .004 * sin(t * 4 + variant)]
  }), [.0004, .0023, .0006], 5)
}

export const trayGrip = .351
export function tray(m: Detail) {
  m.block(oak, [0, -.031, 0], [.615, .046, .64], .009, .033)
  for (const sign of signs) {
    const x = trayGrip * sign
    m.block(ash, [.297 * sign, .001, 0], [.023, .067, .644], .006)
    m.tube(brass, [[.289 * sign, -.017, -.124], [x, 0, -.094], [x, 0, .094], [.289 * sign, -.017, .124]],
      .012, 8, 17)
    m.rod(ash, [x, 0, -.081], [x, 0, .081], .02, .02, 13)
  }
  m.block(ash, [0, .001, -.309], [.612, .086, .028], .005)
  // A folded cloth grips the crust until the baker raises the far edge.
  m.patch(flax, 26, 32, (u, v) => {
    const fold = .0028 * cos(9 * PI * u + sin(16 * v))
    return [(u - .5) * .57, -.002 + fold, .32 - .614 * v, .97 + 18 * fold, u, v]
  })
  for (const k of signs) for (let j = 0; j < 3; j++) {
    const x = k * (.234 + j * .012)
    m.tube(j === 1 ? rose : oak, sequence(15, i => [x, .002, .319 - i * .0435]), .0023, 5)
  }
}
