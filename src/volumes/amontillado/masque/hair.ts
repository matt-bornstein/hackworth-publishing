import { brush, parting, whirl, type Comb, type PortraitHair } from '../../../cast/portrait'
import { direction } from '../../../cast/fitting/scalp'
import { ease, mix, sides, tau, v } from '../../../cast/fitting/pattern'

const { cos, sin, PI } = Math

/** Curling papers have been removed, leaving a row of rolls over the ear.
 * Each ribbon grows out of the *sculpted* temple before it takes the curl.
 * Rise and spiral pitch are in units of this particular sitter’s skull. */
function rolls(g: Comb, rows: number, bias: number) {
  for (const k of sides) for (let j = 0; j < rows; j++) {
    const angle = 64 - j * 12
    const base = g.at(direction(88 * k, angle), 12)
    for (let i = 0; i < 5; i++) {
      const wind = k * (i * tau / 5 + .11 * cos(j * 4))
      g.sheet(18, 4, 122, 16, (t, u) => {
        const s = 2 * u - 1
        const d = direction(k * (63 + i * 7 + 5 * t), angle - 9 + s * 3.7)
        const radius = 9.4 + 1.7 * cos(7 * t + 3 * j) - s * s
        const turn = wind + 12.4 * t + .77 * s
        const p = v(k * (5 + radius * cos(turn)), radius * sin(turn) - t * 13,
          29 - t * (84 + bias * k + 9 * j)).multiplyScalar(g.mm).add(base)
        return [g.at(d, -.44).lerp(p, ease(0, .283, t)),
          g.pigment(.31 + .21 * cos(turn) + .192 * (1 - s * s) + .096 * sin(13 * t - j))]
      })
    }
  }
}

/** A gathered queue or a knotted fall at the nape, rooted from the whole
 * back of the head. The central three locks weave over each other. */
function gather(g: Comb, length: number, bias: number, up: boolean) {
  const origin = g.at(direction(180, up ? 72 : 99), 11)
  for (let i = -7; i <= 7; i++) {
    const k = i / 7, phase = i * 2.19
    g.sheet(23, 4, length + 95, 18, (t, u) => {
      const w = 2 * u - 1, rib = 1 - w * w, curl = ease(.23, 1.1, t)
      const turn = (up ? 9 : 15) * curl + phase
      const end = up ? 1 : 1 - .834 * t ** 6
      const width = up ? length * .45 + 7 * cos(phase) : 8.7
      const x = end * (9 * w + 12 * k + width * cos(turn)) + bias * t
      const y = up ? width * sin(turn) + 5 * k : -length * curl + 9 * sin(phase) * curl
      // Let a loose queue ride over the high stock and shoulder cape.
      const z = up ? -17 - 6.7 * rib - 6 * cos(3 * turn) :
        -86 * curl - (5.2 * rib + 8.2 * sin(turn)) * end
      const to = v(x, y, z).multiplyScalar(g.mm).add(origin)
      const d = direction(180 + 63 * k * (1 - .73 * t) + 4 * w, 43 + 42 * t + 4 * k)
      const base = g.at(d, mix(-.44, 9 + 6 * rib, ease(0, .147, t)))
      return [base.lerp(to, ease(.145, .431, t)), g.pigment(.18 + .35 * rib + .108 * cos(turn + u))]
    })
  }
}

export function queue(dye: PortraitHair['dye'], line: PortraitHair['line'], pitch: number,
  height: number, curls: number, length: number, grey = 0): PortraitHair {
  return {
    dye, line, loft: [5 + curls, height], sweep: 18 + pitch / 5, kink: 1.1, silver: grey,
    crown(g) {
      brush(g, pitch, 1.02, 2.8)
      rolls(g, curls, pitch * .43)
      if (length) gather(g, length, pitch, false)
    },
  }
}

export function upsweep(dye: PortraitHair['dye'], part: number, height: number, radius: number,
  curls: number, peak: number, grey = 0): PortraitHair {
  return {
    dye, part, line: [peak - 8, peak, peak - 7 + .24 * part, 89, 124],
    loft: [7 + curls, height], sweep: 27 - part / 5, kink: 1.2, silver: grey,
    crown(g) {
      parting(g, .28 * height, -12, 2.7)
      rolls(g, curls, part * .19)
      gather(g, radius * 2, .67 * part, true)
    },
  }
}

export function cropped(dye: PortraitHair['dye'], line: PortraitHair['line'], height: number,
  coil: number, grey: number): PortraitHair {
  return {
    dye, line, loft: [7, height], sweep: 5, kink: 1.53, silver: grey,
    crown: g => whirl(g, coil, .28 * PI, height * .51),
  }
}
