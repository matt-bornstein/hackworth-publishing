import { degree, direction, mix, polar, q, smooth } from '../fitting/scalp'
import { sides, v } from '../fitting/cut'
import { brush, parting, whirl, type PortraitHair } from '../portrait'

type Comb = Parameters<PortraitHair['crown']>[0]
type Shade = PortraitHair['dye']
type Line = PortraitHair['line']
const { cos, sin, PI } = Math

/** The same barber, very different instructions. The part and the two
 * receding corners can move independently; the back is cut above a collar. */
export function brilliantine(dye: Shade, line: Line, part: number, lift: number, bow: number,
  sweep: number, silver = 0, upset = 0): PortraitHair {
  return {
    dye, line, part, sweep, silver, loft: [3 + .21 * lift, lift], kink: upset * .46,
    crown: g => parting(g, bow, -.44 * sweep, upset),
  }
}

export function brushBack(dye: Shade, line: Line, lift: number, drift: number, curl: number,
  fly: number, silver = 0): PortraitHair {
  return {
    dye, line, sweep: 21 + drift * .24, silver, loft: [2.3 + .31 * lift, lift], kink: curl,
    crown: g => brush(g, drift, curl, fly),
  }
}

export function crop(dye: Shade, line: Line, lift: number, bend: number, twist: number,
  spring: number, silver = 0): PortraitHair {
  return {
    dye, line, sweep: 5 * twist, silver, loft: [1.6 + .6 * lift, lift], kink: .44 * bend,
    crown: g => whirl(g, bend, twist, spring),
  }
}

// James at seventeen, then the little photograph in Jay's bedroom (3234).
// Sweep a fan up and *back* from the hairline; leave a crest above his brow.
export function pompadour(dye: Shade, combed: boolean): PortraitHair {
  return {
    dye, line: [51, 56, 49, 99, 119], sweep: 25, loft: [6, 13], kink: combed ? .22 : 2.2,
    crown(g) {
      brush(g, 16, combed ? .26 : 1.57, combed ? 2 : 9)
      for (let i = -14; i <= 14; i++) {
        const a = i * 3.52, side = i / 14
        const pt = polar(a, g.edge(a) - 1)
        const straggle = combed ? 1 : 6 * sin(2.7 * i)
        g.lock(u => q(pt.x + (8 - side * 3) * sin(u * PI) + 3 * side * u,
          pt.y + 5 * sin(u * PI) - u ** 1.37 * (46 + straggle)),
        12, 23 - 12 * side ** 2, 2 + (combed ? 0 : 12 * cos(i) ** 2), .42 + .19 * sin(4 * i), 10)
      }
    },
  }
}

// A face-framing side panel. Unlike a cap these waves leave the scalp
// beside the temples, carry across the ears and turn back under the jaw.
// Lay a comb into skin first, then let the hair have its own section.
function shingle(g: Comb, length: number, cant: number, wave: number, width: number, bob: boolean) {
  const front = bob ? 59 : 68
  const count = 27, da = (360 - 2 * front) / count
  function point(angle: number, u: number, relief: number) {
    const a = angle * degree
    const x = sin(a), z = cos(a), under = smooth((u - .66) * 3)
    const rise = 48 + 5 * x * x
    const end = length + cant * x + (bob ? 12 : -13) * z
    const drop = mix(-rise, end, u)
    const ray = direction(angle, 58 + 27 * smooth(u * 2.7))
    const root = smooth(4.7 * u)
    const twist = .37 * sin(5 * a) + 1.4 * z
    const finger = wave * sin(15.7 * u + twist) * root
    const bell = width + relief + finger - (bob ? 11 : 19) * under
    const start = g.at(ray, mix(-.45, bell, root))
    if (u < .14) return start
    const r = g.radius(direction(angle, 80)) / g.mm + bell
    const curl = wave * .77 * cos(15.7 * u + twist)
    const tip = v(r * x + curl * z, -drop, r * z - curl * x + (bob ? 9 : -8) * under)
    return start.lerp(tip.multiplyScalar(g.mm).add(g.center), smooth((u - .14) * 3.2))
  }
  g.sheet(15, 2 * count, length + 55, 246, (u, t) => [
    point(mix(front, 360 - front, t), u * .975, -.9), g.pigment(.083 + .05 * cos(54 * PI * t)),
  ])
  for (let i = 0; i < count; i++) {
    const a = front + da * (i + .5)
    g.sheet(14, 4, length + 59, 23, (u, t) => {
      const s = 2 * t - 1, ridge = 1 - s * s
      const theta = a + .83 * s * da * (1 - (bob ? .24 : .72) * u ** 3) + wave * .36 * sin(11 * u + a)
      const p = point(theta, u * (1 + .023 * cos(7 * i)), 6 * ridge - 1 + 1.7 * sin(7 * u - i))
      return [p, g.pigment(.14 + .25 * ridge + .114 * sin(i + 11 * u + t * 4))]
    })
    if (i % 3 === 1) g.sheet(15, 1, length + 67, 1, (u, t) => [
      point(a + 3 * sin(10 * u) + .7 * t, u * 1.075, 5 + 3 * cos(i + u * 8)), g.pigment(.58),
    ])
  }
}

// A flattened neck roll made of strands gathering from the two sides,
// not a sphere stuck on the back of the head. Embroidered pins can sit in it.
function turnUp(g: Comb, height: number, weight: number) {
  for (const k of sides) for (let j = 0; j < 10; j++) {
    const a = k * (107 + j * 7)
    g.sheet(14, 4, 167, 23, (u, t) => {
      const x = 2 * t - 1, ridge = 1 - x ** 2
      const sweep = direction(a + 3 * x, 64 + 35 * u)
      const p = g.at(sweep, mix(-.48, 8 + 5 * ridge, smooth(7 * u)))
      const theta = u * 6.6 + .116 * j
      const round = weight + 5 * ridge + 2 * cos(j)
      const curl = v(k * (77 - 61 * u + 7 * x - 2 * j), -height + round * sin(theta) + 2.1 * j,
        -103 + round * cos(theta) - 7 * ridge - 1.71 * j)
      p.lerp(curl.multiplyScalar(g.mm).add(g.center), smooth((u - .11) * 1.94))
      return [p, g.pigment(.16 + .22 * ridge + .16 * cos(j - 5 * u))]
    })
  }
}

/** A Marcel, shingle, blunt bob or the older pinned-up roll. Lengths are
 * measured from the eye line. A very short cut leaves the ears bare. */
export function bob(dye: Shade, part: number, height: number, length: number, cant: number,
  wave: number, hem: 'blunt' | 'wave' | 'roll' | 'shingle' = 'wave', silver = 0): PortraitHair {
  const up = hem === 'roll', short = hem === 'shingle'
  return {
    dye, part, loft: [short ? 4 : up ? 7 : 6, height], sweep: up ? 26 : 11,
    line: [49 + wave * .6, 55 + cant * .14, 49 + height * .27, short ? 99 : 106, short ? 108 : 121],
    kink: wave * .21, silver,
    crown(g) {
      parting(g, 6 + wave, -part * .43, .12 * wave)
      // Continuous comb channels across the forehead and down at the ear.
      for (const k of sides) for (let i = 0; i < 6; i++) {
        const start = 45 - i * 4
        g.lock(u => q(g.part(start) * (1 - u) + k * (56 + 3 * i) * u,
          start + 8 * sin(PI * u) + wave * sin(11 * u + i * .49) - u ** 2 * (12 + 3 * i)),
        11, 4 + .52 * wave, 2, .3 + .12 * sin(i * 3 + k), 11)
      }
      if (up) turnUp(g, length, wave + 14)
      else if (!short) shingle(g, length, cant, wave, 9 + height * .44, hem === 'blunt')
      else for (const k of sides) for (let i = 0; i < 6; i++) {
        g.lock(u => polar(k * (65 + 5 * i + 8 * u), mix(57, length + 4 * sin(i), u)),
          8, 1 + wave, 3, .3 + i * .05)
      }
    },
  }
}

// When rain pulls one hair out of the coiffure (2926), follow the
// cheekbone down, clear of the eyelid even through the leftward glance.
export function tendril(base: PortraitHair, side: number, wet: boolean): PortraitHair {
  return { ...base, crown(g) {
    base.crown(g)
    for (let j = -2; j <= 2; j++) {
      g.sheet(16, 2, 137, 3, (u, t) => {
        const d = direction(side * (48 + .86 * j + t + 9 * sin(u * PI)),
          52 + u * (wet ? 62 : 49))
        const lift = mix(-.43, (wet ? 2 : 6) + 1.4 * sin(PI * t) + 4 * sin(PI * u), smooth(6 * u))
        return [g.at(d, lift), g.pigment(.24 + .21 * sin(6 * u + j) + .2 * t)]
      })
    }
  } }
}
