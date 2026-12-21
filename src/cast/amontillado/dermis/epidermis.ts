import { RepeatWrapping } from 'three'
import { clamp, sides, tau } from '../../fitting/cut'
import type { Principal } from '../sittings'
import { byte, field, plate, seed, Wash } from './plate'

const { abs, cos, sin, floor, ceil, max, min, exp, PI } = Math

// 42 microns per sample. RG = tangent slopes, B = pore cavity, A = a
// separate, intermittent film of perspiration. Never bake light into albedo.
export function follicles(who: Principal) {
  const florid = who === 'Fortunato'
  const random = seed(florid ? 1433 : 2701), noise = field(random)
  const n = 768, density = n / 32, depth = new Float32Array(n * n), data = new Uint8Array(n * n * 4)
  const at = (x: number, y: number) => ((x + n) % n) + n * ((y + n) % n)
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, u = x / n, v = y / n
    const a = noise(u, v, 67, 31), b = noise(u + v, v, 28, 67)
    const furrow = max(0, 1 - 11 * min(abs(a), abs(b)))
    depth[i] = .009 * furrow * furrow + .008 * noise(u, v, 198) + .004 * (random() - .5)
    data[4 * i + 3] = byte(.19 + .21 * noise(u, v, 12) + .13 * a)
  }
  for (let j = 0; j < 4110; j++) {
    const bead = j >= 3920
    const x = random() * n, y = random() * n
    const radius = density * (bead ? .14 + .48 * random() ** 3 : .075 + (florid ? .19 : .15) * random() ** 2)
    const ratio = .67 + .53 * random(), d = ceil(radius * 1.45)
    const strength = .45 + .55 * random(), skew = .7 * (random() - .5)
    for (let v = floor(y) - d; v <= y + d; v++) for (let u = floor(x) - d; u <= x + d; u++) {
      const q = (((u - x) + skew * (v - y)) ** 2 + ((v - y) / ratio) ** 2) / (radius * radius)
      if (q >= 1) continue
      const i = at(u, v), w = (1 - q) ** 2
      if (bead) data[4 * i + 3] = max(data[4 * i + 3], byte(.2 + strength * w))
      else {
        // A displaced rim, not just a black speck at the mouth of a follicle.
        depth[i] += .046 * strength * w * (1 - 3.3 * q)
        data[4 * i + 2] = max(data[4 * i + 2], byte(strength * w * w))
      }
    }
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = at(x, y)
    data[4 * i] = byte(.5 + (depth[at(x + 1, y)] - depth[at(x - 1, y)]) * density / 2)
    data[4 * i + 1] = byte(.5 + (depth[at(x, y + 1)] - depth[at(x, y - 1)]) * density / 2)
  }
  const map = plate(`${who} · follicles and sweat`, data, n)
  map.wrapS = map.wrapT = RepeatWrapping
  return map
}

// An unrolled 240 mm face in the finished socket frame; no generic donor UV
// offsets. Relief, small vessels and melanin must recur in *every* costume.
export function complexionPlate(who: Principal, eye: number, lip: number) {
  const florid = who === 'Fortunato'
  const random = seed(florid ? 7321 : 6503), noise = field(random)
  const n = 1536, span = 240, data = new Uint8Array(n * n * 4)
  const folds = new Wash(n, span, -16), blood = new Wash(n, span, -16), spots = new Wash(n, span, -16)
  function crease(radius: number, depth: number, path: (t: number) => [number, number]) {
    const phase = random() * tau
    const curl = min(.44, radius * .66)
    for (let i = 1; i < 512; i++) {
      const t = i / 512, [x, y] = path(t)
      const w = sin(PI * t) * clamp(.8 + .24 * sin(13 * t + phase) + .58 * noise(x / span, y / span, 43))
      const dx = .061 * sin(y * 2.9 + phase) + curl * cos(y * .48 + 3 * phase)
      const dy = .084 * cos(x * 1.88 + phase) + curl * sin(x * .73 + phase)
      folds.spot(x + dx, y + dy, radius * (.54 + .61 * w), depth * w)
    }
  }
  // The brow is drawn in broken bows, slack in the centre. Deformation
  // increases their relief locally as he frowns or works the corners of his mouth.
  for (let i = 0; i < (florid ? 4 : 3); i++) {
    const y = 26 + i * (florid ? 6.4 : 8.3) + random() * 3, tilt = 1.6 * (random() - .5)
    const bow = (x: number) => y + 2.1 * cos(x / 11 + .23 * i) + .51 * sin(x / 3.9 + i) + tilt * x / 35
    for (const s of sides) {
      const run = 27 + 28 * random(), start = -7 + 14 * random(), split = 8 + 15 * random()
      crease(.3 + .38 * random(), florid ? .096 : .06, t => {
        const x = s * (run * t + start)
        return [x, bow(x)]
      })
      crease(.24, .039, t => {
        const x = s * (split + 21 * t)
        return [x, bow(x) + 3.1 * t * t]
      })
    }
  }
  for (const s of sides) {
    const corner = eye + 13
    const arch = 3.2 + 1.4 * random()
    crease(.84, florid ? .12 : .081, t => [s * (arch + 4 * t + .52 * cos(8 * t + s)), 5 + (20 + 3 * s) * t])
    for (let j = 0; j < (florid ? 8 : 5); j++) {
      const start = corner + 1.5 + 4.1 * random(), run = 12 + random() * 18
      const drop = 5 - 22 * (j + random() * .7) / (florid ? 8 : 5)
      crease(.16 + .28 * random(), florid ? .084 : .061, t =>
        [s * (start + run * t), -1.9 - .6 * j + t * drop + .46 * sin(9 * t + j)])
    }
    for (let j = 0; j < (florid ? 4 : 2); j++) {
      const run = 17 + 19 * random(), start = eye - 17 + 10 * random()
      const sag = 2.9 + .68 * j + 2 * random()
      crease(.28 + random() * .55, j === 1 ? .102 : .047, t =>
        [s * (start + run * t), -7.6 - 1.94 * j - sag * sin(t * 2.83) + .31 * cos(t * 13 + s)])
    }
    const wing = florid ? 18 : 15, reach = (florid ? 15 : 12) + 3.4 * random()
    for (let j = 0; j < 3; j++) {
      const length = j ? 18 + random() * 13 : 43
      crease(j ? .44 : 2.15, j ? .049 : .146, t => [
        s * (wing + reach * sin(1.52 * t) + .58 * sin(9 * t + s) + j * 1.15 * t),
        lip + 28 - length * t - 5 * j,
      ])
    }
    // Fine facial telangiectases branch down the alae and over the cheeks.
    // Indicate the deeper temporal and infraorbital veins with a cool wash.
    for (let j = 0; j < (florid ? 89 : 28); j++) {
      const nose = j % 3 === 0, x = nose ? random() * wing : eye - 4 + 31 * random()
      const y = nose ? -29 - 13 * random() : -18 - 23 * random()
      blood.vessel(random, s * x, y, tau * random(), 2.1 + random() * 7.4, .09 + .18 * random(),
        (florid ? .51 : .28) * (.34 + .66 * random()), 2)
    }
    for (let j = 0; j < 6; j++) {
      blood.vessel(random, s * (eye + 34 + 14 * random()), 24 * random(), 1.6 + .56 * s,
        12 + random() * 17, .5 + random(), -.087, 1)
      blood.vessel(random, s * (eye + random() * 16), -8 - 8 * random(), -1.57 + s,
        7 + random() * 3, .33 + random() * .57, -.13, 1)
    }
    for (let j = 0; j < (florid ? 370 : 222); j++) {
      const x = s * (12 + 73 * random()), y = (j % 4 ? -21 : 43) + (random() - .5) * 55
      const r = .14 + 1.38 * random() ** 4
      spots.spot(x, y, r, .042 + random() ** 2 * (florid ? .37 : .25), .58 + .7 * random())
    }
  }
  // The vermilion breaks vertically towards the wet edge. The lower lip
  // travels over three centimetres in 'speak'; these grooves must go with it.
  for (let j = 0; j < 87; j++) {
    const lower = j % 2, x = (random() - .5) * (florid ? 45 : 40)
    const length = (3 + 5.3 * random()) * (1 - .56 * (x / 23) ** 2)
    crease(.15 + .16 * random(), .034 + .058 * random(), t =>
      [x + .19 * sin(j + 5 * t) + x * .036 * t, lip + (lower ? -3.22 - length * t : -.57 + length * t)])
  }
  const relief = folds.values
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, u = x / n, v = y / n
    const a = noise(u, v, 18), b = noise(u + .006 * a, v, 61), c = noise(u, v, 213)
    const w = abs((u - .5) * span), h = (v - .5) * span - 16
    const patch = exp(-((w - eye - 12) ** 2 / 550 + (h + 29) ** 2 / 200))
    const vessels = blood.values[i] + .092 * a + .095 * b + .072 * c + patch * (florid ? .126 : .043)
    const pigment = spots.values[i] + .087 * a - .066 * b + .057 * c + 1.18 * relief[i]
    data[i * 4 + 2] = byte(.5 + vessels)
    data[i * 4 + 3] = byte(.5 + pigment)
    relief[i] += .089 * b + .022 * c
  }
  for (let i = 0; i < n * n; i++) {
    const x = i % n
    const dx = x && x < n - 1 ? relief[i + 1] - relief[i - 1] : 0
    const dy = i >= n && i < n * (n - 1) ? relief[i + n] - relief[i - n] : 0
    data[4 * i] = byte(.5 + dx * n / (2 * span))
    data[4 * i + 1] = byte(.5 + dy * n / (2 * span))
  }
  return plate(`${who} · creases, capillaries and pigment`, data, n)
}
