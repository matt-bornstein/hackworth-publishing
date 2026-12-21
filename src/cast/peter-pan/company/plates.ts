import { RepeatWrapping, SRGBColorSpace, type DataTexture } from 'three'
import { byte, field, plate, seed, Wash } from '../../amontillado/dermis/plate'
import { bell, clamp, ease, mix, sides, tau } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { mark } from './atelier'
import type { Fitting, Sitter } from './studies'

const { atan2, cos, exp, hypot, max, PI, sin } = Math

// Two hand-coloured irises on one linear-filtered plate. The fibres fold
// back from the collarette and converge towards the rim. Different radial
// notches, pigment islands and forked vessels in the two eyes of one face.
function eyes(study: Fitting) {
  const { sitter } = study, [, iris, age] = sitter.study.pigment
  const n = 512, pixels = new Uint8Array(n * n * 8)
  const weather = ease(15, 57, age)
  for (const k of sides) {
    const dice = seed(mark(study) + 97 * k), waves = field(dice)
    const veins = new Wash(n, 38), gold = new Wash(n, 38)
    for (let i = 0; i < 41 + 37 * weather; i++) {
      const a = (i % 2 ? PI : 0) + (dice() - .5) * 1.66
      const r = 11.6 + 5 * dice()
      veins.vessel(dice, r * cos(a), r * sin(a), PI + a + .38 * sin(37 * i),
        r - 6.91 - 2.4 * dice(), .056 + .108 * dice(), .29 + .56 * dice(), 2)
    }
    for (let i = 0; i < 86; i++) {
      const a = dice() * tau, r = 2.7 + 3.1 * dice()
      gold.spot(r * cos(a), r * sin(a), .07 + .23 * dice(), .73 * (dice() - .14))
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = 38 * ((i + .5) / n - .5), y = 38 * ((j + .5) / n - .5)
      const r2 = x * x + y * y, r = Math.sqrt(r2), p = i + n * j
      const index = 4 * (2 * j * n + (k > 0 ? n : 0) + i)
      const vein = ease(6.37, 7.2, r) * veins.values[p]
      const sclera = 224 - 19 * ease(6, 15, r) + 8 * waves(i / n, j / n, 21)
      const pink = (vein + .38 * ease(6.7, 13, -x * k) + .12 * weather)
      pixels[index] = sclera + 6 - 12 * pink
      pixels[index + 1] = sclera - 60 * pink
      pixels[index + 2] = sclera - 6 - 47 * pink - 8 * weather
      pixels[index + 3] = 255
      if (r > 6.51) continue
      const a = atan2(y, x) / tau
      const cluster = waves(a, r * .12, 22, 3), curl = waves(a, r * .15, 43, 5)
      const track = a + .012 * cluster + .009 * curl + .004 * cos(1.9 * r)
      const paired = waves(track, r * .107, 116, 4)
      const strand = waves(track + paired * .003, r * .133, 246, 8)
      const corona = 3.39 + .73 * waves(a, 0, 52) + .39 * paired + .24 * cluster
      const crypt = ease(.03, .32, curl) * bell(r, corona + .42, .47)
      const ridge = 1 + .63 * paired + .47 * strand + .36 * cluster - .41 * crypt +
        .108 * cos(23 * r + 3.9 * curl) * ease(4, 5.6, r)
      const amber = clamp(.14 * ease(corona + .3, corona - .3, r) + .189 * bell(r, corona, .2) + gold.values[p])
      const value = ridge * (1 - .65 * ease(5, 6.13, r + .21 * strand))
      for (let c = 0; c < 3; c++) {
        const hue = (iris >> (16 - 8 * c)) & 255
        const stroma = mix(hue, 191 - c * 55, amber) * value
        const circle = mix(8, stroma, ease(2.035, 2.17, r + .079 * strand))
        pixels[index + c] = byte(mix(circle, pixels[index + c], ease(5.74, 6.5, r + .117 * curl)) / 255)
      }
    }
  }
  const map = plate(`${sitter.name} · stroma and sclera`, pixels, n * 2, n)
  map.colorSpace = SRGBColorSpace
  return map
}

// Relief slopes in R/G, small blood vessels in B, pigment in A. Independent
// of donor UVs; drawn in millimetres from the finished optical midpoint.
function skin(study: Fitting, f: PortraitFit) {
  const { sitter, who } = study
  const n = 768, span = 248
  const data = new Uint8Array(4 * n * n)
  const dice = seed(mark(study)), noise = field(dice)
  const marks = new Wash(n, span, -12), tint = new Wash(n, span, -12), dents = new Wash(n, span, -12)
  const eye = f.p.eyeL.x * 1000, lip = (f.p.lips.y - f.p.eyeL.y) * 1000
  const age = ease(17, 60, sitter.study.pigment[2])
  const split = sitter.study.orbit[2], bow = sitter.study.mouth[4]
  function fineLine(path: (t: number) => [number, number], width: number, depth: number) {
    const phase = dice() * tau
    for (let i = 0; i <= 216; i++) {
      const t = i / 216, [x, y] = path(t)
      const edge = sin(PI * t) * (.85 + .14 * sin(11 * t + phase))
      dents.spot(x + .13 * sin(y * 1.03 + phase), y + .15 * cos(x * .78 - phase),
        width * (.71 + .41 * edge), depth * edge)
    }
  }
  for (const k of sides) {
    for (let i = 0; i < 14 + 57 * age; i++) {
      const x = (i % 4 === 1 ? 9 : eye + 5) + 19 * dice(), y = -19 - 19 * dice()
      tint.vessel(dice, k * x, y, tau * dice(), 4 + 7 * dice(), .18 + .22 * dice(),
        (.093 + .268 * age) * (.5 + .5 * dice()), 2)
    }
    for (let i = 0; i < 9; i++) tint.vessel(dice, k * (eye + 28 + 17 * dice()), 17 * dice(), -1.27,
      15 + 11 * dice(), .46 + .72 * dice(), -.077, 2)
    for (let i = 0; i < 187 + 365 * sitter.freckles; i++) {
      const nose = !(i % 7), x = nose ? 16 * dice() : eye - 12 + 61 * dice()
      const y = (i % 5 ? -27 : 36) + (dice() - .5) * (nose ? 24 : 47)
      const r = .16 + 1.46 * dice() ** 3
      const depth = sitter.freckles * (.105 + .37 * dice() ** 2)
      marks.spot(k * x, y, r, depth, .62 + .68 * dice())
      if (r > .8) marks.spot(k * x + .51, y - .33, r * .76, depth * .78)
    }
    // Same sun spots on successive appearances; *age*, not complexion,
    // determines the number, length and depth of creases about the eye.
    for (let j = 0; j < 2 + 5 * age; j++) {
      const drop = (dice() - .86) * 13
      fineLine(t => [k * (eye + 12 + (14 + 1.78 * j) * t), split + drop * t - 1.5 * j + .24 * cos(7 * t)],
        .36 + j * .024, .012 + age * .113)
    }
    fineLine(t => [k * (eye + 31 * (t - .43)), -7.4 - 4.2 * sin(t * PI) + split * (2 * t - 1)],
      .81, .037 + .101 * age)
    fineLine(t => [k * (16 + 16 * sin(t * 1.52)), lip + 29 - 44 * t + k * bow],
      1.7, .037 + age * .147)
    for (let j = 0; j < 4; j++) {
      const x = -7 + dice() * 12, run = 39 + 15 * dice(), h = 26 + 6.9 * j + 2 * dice()
      fineLine(t => [k * (x + run * t), h + 1.12 * sin(10 * t + j) + 1.57 * cos(4 * t + k)],
        .34 + .44 * dice(), age * .077)
    }
    for (let j = 0; j < 38; j++) {
      const x = (j - 19) * (1 + sitter.study.mouth[0] * .01), h = 6.2 + 2.6 * dice()
      fineLine(t => [x * (1 + .07 * t) + .27 * sin(6 * t + j), lip + bow * x / 25 - .8 +
        k * (1 + h * t * (1 - .59 * (x / 21) ** 2))], .29, .073 + .061 * age)
    }
  }
  // One of Jukes's swallows winds round the temple above the collar.
  // Ink is a wash within the skin, not geometry hovering above his face.
  if (who === 'bill') {
    for (const k of sides) for (let j = 0; j < 146; j++) {
      const t = j / 145
      marks.spot(-61 + (10 + 5 * k) * t * k, -42 + 9 * t + 3.6 * sin(PI * t),
        2.84 - 2.37 * t, 1.91)
      marks.spot(-61 + k * 4.11 * t, -42 - 8.94 * t, 1.8 - t, 1.61)
      marks.spot(58 + t * 16 * k, 38 - t * 7, 1.48, 1.36)
    }
  }
  const relief = dents.values
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = i / n, v = j / n, p = i + n * j
    const a = noise(u, v, 27), b = noise(u - .003 * a, v, 89), grain = noise(u, v, 211)
    data[4 * p + 2] = byte(.5 + tint.values[p] + .086 * a + .082 * b + .052 * grain)
    data[4 * p + 3] = byte(.5 + marks.values[p] + .075 * a - .05 * b + .034 * grain + .85 * relief[p])
    relief[p] += .04 * b + .022 * grain
  }
  for (let i = n; i < n * n - n; i++) {
    data[i * 4] = byte(.5 + (relief[i + 1] - relief[i - 1]) * n / (2 * span))
    data[i * 4 + 1] = byte(.5 + (relief[i + n] - relief[i - n]) * n / (2 * span))
  }
  return plate(`${sitter.name} · freckles, vessels and folds`, data, n)
}

// Shared relief at 47 microns per sample. Add a tiny concentric ridge to
// each follicle and a less frequent, separate coverage mask for moisture.
let grain: DataTexture | undefined
export function pores() {
  if (grain) return grain.clone()
  const n = 512, data = new Uint8Array(4 * n * n), dice = seed(1967)
  const p = (i: number, j: number) => (i & 511) + n * (j & 511)
  const field = new Float32Array(n * n)
  for (let i = 0; i < n * n; i++) field[i] = .043 * (dice() - .5)
  for (let i = 0; i < 2151; i++) {
    const bead = i > 2013, r = bead ? 4 + 7 * dice() : 1.47 + dice() ** 2 * 3.3
    const x = n * dice(), y = n * dice(), tilt = .45 * (dice() - .5), aspect = .73 + .57 * dice()
    for (let j = Math.floor(y - 2 * r); j <= y + 2 * r; j++) for (let k = Math.floor(x - 2 * r); k <= x + 2 * r; k++) {
      const d = hypot(x - k + tilt * (y - j), (y - j) * aspect) / r
      if (d > 1.4) continue
      const index = p(k, j), core = exp(-3.8 * d * d)
      if (bead) data[4 * index + 3] = max(byte(core), data[4 * index + 3])
      else {
        field[index] += .71 * core - .18 * bell(d, .75, .215)
        data[4 * index + 2] = max(byte(core), data[4 * index + 2])
      }
    }
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const index = 4 * p(i, j)
    data[index] = byte(.5 + .48 * (field[p(i + 1, j)] - field[p(i - 1, j)]))
    data[index + 1] = byte(.5 + .48 * (field[p(i, j + 1)] - field[p(i, j - 1)]))
  }
  grain = plate('Salt air · follicle and dew relief', data, n)
  grain.wrapS = grain.wrapT = RepeatWrapping
  return grain.clone()
}

// Do not pin a whole cast's worth of maps outside the library's LRU.
const sits = new WeakMap<Sitter, WeakRef<DataTexture>>()
const lenses = new WeakMap<Sitter, WeakRef<DataTexture>>()
export function plates(study: Fitting, f: PortraitFit) {
  const { sitter } = study
  const face = sits.get(sitter)?.deref()?.clone() ?? skin(study, f)
  const eye = lenses.get(sitter)?.deref()?.clone() ?? eyes(study)
  sits.set(sitter, new WeakRef(face))
  lenses.set(sitter, new WeakRef(eye))
  return { face, eye }
}
