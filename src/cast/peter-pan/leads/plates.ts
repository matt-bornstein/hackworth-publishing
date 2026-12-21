import { RepeatWrapping, SRGBColorSpace } from 'three'
import { byte, field, plate, seed, Wash } from '../../amontillado/dermis/plate'
import { bell, clamp, ease, mix, sides, tau } from '../../fitting/pattern'
import { child, type Sitting } from './studies'

const { abs, atan2, ceil, cos, floor, hypot, max, min, PI, sin } = Math
type Pixels = Uint8Array<ArrayBuffer>

// Multiple costumes can be onstage during a change. Share only immutable
// pixels, not the WebGL allocations or any performer's uniforms. Don't
// keep earlier ages resident when the last template falls out of cache.
function print() {
  const sheets = new WeakMap<Sitting, WeakRef<Pixels>>()
  return (s: Sitting, paint: () => Pixels) => {
    const stock = sheets.get(s)?.deref()
    if (stock) return stock
    const pixels = paint()
    sheets.set(s, new WeakRef(pixels))
    return pixels
  }
}
const eyes = print(), skin = print()

/** 42 μm per sample. A wet spot on the high part of the cheek isn't
 * the same thing as a dark pit. Keep independent slopes, pits and film. */
let grain: Pixels | undefined
export function pores() {
  const n = 768
  if (!grain) {
    const random = seed(619), noise = field(random)
    const p = grain = new Uint8Array(4 * n * n), h = new Float32Array(n * n)
    const at = (x: number, y: number) => (x + n) % n + n * ((y + n) % n)
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, u = x / n, v = y / n
      const grain = noise(u, v, 73, 28), cross = noise(u + v, v, 37, 62)
      h[i] = .01 * max(0, 1 - 10 * min(abs(grain), abs(cross))) ** 2 + .006 * (random() - .5)
      p[4 * i + 3] = byte(.17 + .18 * noise(u, v, 12) + .11 * cross)
    }
    for (let j = 0; j < 4390; j++) {
      const x = n * random(), y = n * random(), bead = j > 4180
      const radius = bead ? 3.24 + random() ** 3 * 11 : 1.61 + random() ** 2 * 4.46
      const width = ceil(radius * 1.5), stretch = .77 + .56 * random(), skew = .51 * (random() - .5)
      const strength = .47 + .53 * random()
      for (let a = floor(x) - width; a <= x + width; a++) for (let b = floor(y) - width; b <= y + width; b++) {
        const d = ((a - x + (b - y) * skew) ** 2 + ((b - y) * stretch) ** 2) / (radius * radius)
        if (d >= 1) continue
        const i = at(a, b), density = (1 - d) ** 2 * strength
        if (bead) p[4 * i + 3] = max(p[4 * i + 3], byte(.18 + density))
        else {
          h[i] += .043 * density * (1 - 3.9 * d)
          p[4 * i + 2] = max(p[4 * i + 2], byte(density * density))
        }
      }
    }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = at(x, y)
      p[4 * i] = byte(.5 + (h[at(x + 1, y)] - h[at(x - 1, y)]) * 12)
      p[4 * i + 1] = byte(.5 + (h[at(x, y + 1)] - h[at(x, y - 1)]) * 12)
    }
  }
  const map = plate('Furrows, follicles and beads of water', grain, n)
  map.wrapS = map.wrapT = RepeatWrapping
  return map
}

// Flat millimetre coordinates measured on the neutral face, relative to
// the eyes. Lips, crow's feet and the ridge of the nose are registered
// to the actual sculpt. The field remains stationary during expression.
export function complexion(s: Sitting, eye: number, lip: number) {
  const n = 1536, span = 240
  const pixels = skin(s, () => {
    const random = seed(13 * s.seed), noise = field(random)
    const p = new Uint8Array(4 * n * n), folds = new Wash(n, span, -16)
    const vessels = new Wash(n, span, -16), freckles = new Wash(n, span, -16)
    const age = ease(18, 76, s.study.pigment[2])
    const wind = s.person === 'smee' ? .95 : s.person === 'hook' ? .69 : s.person === 'peter' ? .47 : .14
    // A broken, meandering fold rather than a stroke of darker makeup.
    function fold(radius: number, depth: number, line: (t: number) => [number, number]) {
      const phase = random() * tau
      for (let j = 1; j < 381; j++) {
        const t = j / 381, [x, y] = line(t)
        const weight = sin(PI * t) * clamp(.79 + .24 * sin(19 * t + phase) + .51 * noise(x / span, y / span, 56))
        const dx = .091 * sin(y * .83 + phase) + .27 * radius * cos(y * .49 + phase)
        const dy = .079 * sin(x * 1.74 + phase) + .24 * radius * sin(x * .57 + phase)
        folds.spot(x + dx, y + dy, (.49 + .69 * weight) * radius, depth * weight)
      }
    }
    for (const side of sides) {
      // Generational resemblance: the same flecks near the temple persist
      // across age, new ones develop where the sun reaches the cheekbone.
      for (let j = 0; j < 390; j++) {
        const nose = j % 4 === 0, x = side * (nose ? random() * 19 : 15 + 60 * random())
        const y = nose ? -19 - random() * 13 : (j % 3 ? -28 : 38) + (random() - .5) * 43
        const size = .19 + random() ** 3 * (age * .93 + 1.39)
        const tint = .052 + random() ** 2 * .39
        if (j < s.freckles * 390) freckles.spot(x, y, size, tint, .6 + .71 * sin(j + .73) ** 2)
      }
      for (let j = 0; j < 68; j++) {
        const nose = j % 4 === 1
        vessels.vessel(random, side * (nose ? random() * 14 : eye - 7 + random() * 39),
          nose ? lip * .64 - 7 * random() : -16 - 24 * random(), tau * random(),
          2.6 + 7 * random(), .078 + .163 * random(), (.12 + .29 * wind + .07 * age) * random(), 2)
      }
      for (let j = 0; j < 7; j++) {
        vessels.vessel(random, side * (eye + 27 + 12 * random()), 24 * random(),
          1.57 - .6 * side, 11 + 15 * random(), .44 + .88 * random(), -.079, 1)
        vessels.vessel(random, side * (eye + 11 * random()), -9 - random() * 5,
          -1.57 + side, 6 + 4 * random(), .4 + .47 * random(), -.096, 1)
      }
      // Even young skin has an upper fold and a delicate lower reflection.
      fold(.59, .092, t => [side * (eye - 12 + 25 * t), 5 + 3.73 * sin(PI * t)])
      fold(.64, .045 + .09 * age, t => [side * (eye - 14 + 32 * t), -6 - (3.58 + age * 4) * sin(t * 2.81)])
      if (!child(s)) {
        for (let j = 0; j < 3 + 6 * age; j++) {
          const rise = -17 + 21 * random(), start = eye + 12 + 4.34 * random(), length = 9 + random() * 17
          fold(.22 + random() * .34, .027 + age * .097, t =>
            [side * (start + t * length), -j * .61 + t * rise + .54 * cos(9 * t + j)])
        }
        for (let j = 0; j < 2 + 4 * age; j++) {
          const length = 36 + 14 * random(), start = j * 6.67 + 27 + 2 * random()
          fold(.51, .031 + .096 * age, t =>
            [side * length * t, start + 1.76 * cos(t * 5 + side * .26) + .42 * sin(13 * t + j)])
        }
        fold(1.45, .055 + .142 * age, t => [side * (16 + 13 * sin(1.72 * t)), lip + 27 - 42 * t])
        fold(.57, .031 + .067 * age, t => [side * (5 - 2 * cos(4 * t)), 5 + t * 18])
      }
    }
    if (s.person === 'wendy') freckles.spot(-43, 9, 1.33, .31, .77)
    for (let j = 0; j < 91; j++) {
      const x = (random() - .5) * 41
      const h = (2.6 + random() * 4.23) * (1 - .52 * (x / 21) ** 2)
      fold(.14 + .18 * random(), .02 + random() * .069, t => [
        x + .15 * sin(7 * t + j) + t * x * .038, lip + (j % 2 ? -.3 + t * h : -2.9 - t * h),
      ])
    }
    const h = folds.values
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, u = x / n, v = y / n
      const patch = noise(u, v, 16), tissue = noise(u + patch * .009, v, 55), speck = noise(u, v, 206)
      p[4 * i + 2] = byte(.5 + vessels.values[i] + .105 * patch + .086 * tissue + .064 * speck)
      p[4 * i + 3] = byte(.5 + freckles.values[i] + .91 * h[i] - .048 * tissue + .063 * patch + .046 * speck)
      h[i] += (.039 + .058 * age) * tissue + .019 * speck
    }
    for (let i = n; i < n * (n - 1); i++) {
      p[4 * i] = byte(.5 + (h[i + 1] - h[i - 1]) * n / (2 * span))
      p[4 * i + 1] = byte(.5 + (h[i + n] - h[i - n]) * n / (2 * span))
    }
    return p
  })
  return plate(`${s.name} · neutral expression chart`, pixels, n)
}

/** Independent left and right eyes. The radiating fibres pass under a
 * scalloped collarette; capillaries end before the feathered limbus.
 * These are pigments only. No white glint is painted into the iris. */
export function irises(s: Sitting) {
  const n = 512
  const pixels = eyes(s, () => {
    const p = new Uint8Array(8 * n * n), iris = s.study.pigment[1]
    const pigment = [iris >> 16, (iris >> 8) & 255, iris & 255]
    for (const side of sides) {
      const random = seed(s.seed * 437 + side), noise = field(random)
      const vessels = new Wash(n, 38), crystals = new Wash(n, 38)
      for (let i = 0; i < 66; i++) {
        const a = (i % 2) * PI + (random() - .5) * 1.62
        const r = 13.9 + 2.89 * random()
        vessels.vessel(random, r * cos(a), r * sin(a), a + PI + .41 * (random() - .5),
          r - 6.71 + 2.51 * random(), .057 + .12 * random(), .49 + .38 * random(), 2)
      }
      for (let i = 0; i < 97; i++) {
        const a = tau * random(), r = 2.65 + 2.69 * random()
        crystals.spot(cos(a) * r, sin(a) * r, .09 + .25 * random(), random() - .4, .67 + random())
      }
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const i = y * n + x, u = (x + .5) / n, v = (y + .5) / n
        const a = (u - .5) * 38, b = (v - .5) * 38, r = hypot(a, b)
        const t = atan2(b, a) / tau, grain = noise(u, v, 205)
        const root = ease(6.2, 13, r) + .34 * ease(6, 13, -side * a) + .12 * noise(u, v, 18)
        const red = vessels.values[i] * ease(5.98, 7.5, r) * (child(s) ? .53 : .91)
        const white = 238 + 9 * grain - 17.1 * root - 18 * bell(r, 6.12, .83)
        let R = white - 23 * red, G = white - 6.88 - 24 * root - 82 * red, B = white - 14.1 - 17 * root - 66 * red
        if (r < 6.5) {
          const ray = t + .014 * noise(t, r * .19, 31, 7) + .003 * cos(3 * r)
          const stripe = noise(ray, r * .16, 156, 4), fine = noise(ray, r * .14, 247, 8)
          const plane = noise(ray, r * .27, 21, 3)
          const rim = 3.45 + .58 * noise(t, 0, 51) + .26 * noise(t, 0, 104) + .41 * plane
          const pits = bell(r, rim + .13, .43) * ease(.01, .37, noise(ray, r * .11, 63, 5))
          const furrow = ease(3.94, 5, r) * sin(23 * r + noise(t, r, 33, 4) * 3) * (.54 + plane)
          const inner = ease(rim + .64, rim - .4, r) * (.69 + .7 * plane) + .48 * bell(r, rim, .21)
          const shade = 1.06 + .27 * plane + .53 * stripe + .44 * fine + .15 * grain + .091 * furrow -
            .46 * pits + .64 * crystals.values[i] - .52 * ease(5.02, 5.84, r + .13 * stripe)
          const pupil = ease(2.01, 2.19, r + .061 * fine), edge = ease(5.73, 6.45, r + .13 * stripe)
          R = mix(mix(9, (pigment[0] + 39 * inner) * shade, pupil), R, edge)
          G = mix(mix(8, (pigment[1] + 9 * inner) * shade, pupil), G, edge)
          B = mix(mix(10, (pigment[2] - 17 * inner) * shade, pupil), B, edge)
        }
        const k = 4 * (x + (side > 0 ? n : 0) + 2 * n * y)
        p[k] = byte(R / 255)
        p[k + 1] = byte(G / 255)
        p[k + 2] = byte(B / 255)
        p[k + 3] = 255
      }
    }
    return p
  })
  const map = plate(`${s.name} · paired irises`, pixels, n * 2, n)
  map.colorSpace = SRGBColorSpace
  return map
}
