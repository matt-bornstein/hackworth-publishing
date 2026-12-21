import { Group } from 'three'
import { disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import { degree, direction, measure } from '../../fitting/scalp'
import type { PortraitFit } from '../../portrait'
import { bead, brass, milk, needle, yarn } from '../company/atelier'
import { scale } from '../leads/studies'
import type { Extra, Sitter } from './studies'
import { bloom, wheel } from './trimmings'

const { sin, cos, PI, hypot, atan2, round, floor, max } = Math

type Shape = 'bowler' | 'topper' | 'felt' | 'straw' | 'rail' | 'flat' | 'school' | 'knit'
type Hat = [name: string, cut: Shape, cloth: number, ribbon: number, seat: number,
  lean: number, pitch: number, height: number, brim: number]
const hats: Partial<Record<Extra, Hat>> = {
  admirer: ['Curled derby', 'bowler', 0x493629, 0x291f22, 34, 3, -1, 124, 39],
  coachman: ['Low beaver hat', 'topper', 0x2c2b2e, 0x464039, 29, -2, 3, 148, 48],
  porter: ['Station cap', 'rail', 0x252c3e, 0x7d3435, 37, 2, 1, 108, 62],
  schoolboy: ['Six-panel cap', 'school', 0x24354f, 0x9d4746, 36, 6, -3, 124, 44],
  lady: ['Tilted straw and violets', 'straw', 0xcaa06e, 0x2c524e, 62, -14, -6, 119, 92],
  man: ['Creased felt', 'felt', 0x615443, 0x463b32, 33, -7, 2, 134, 53],
  driver: ['Cloth driving cap', 'flat', 0x605248, 0x473329, 36, -2, 1, 112, 60],
  sailor2: ['Worsted watch cap', 'knit', 0x883b37, 0x682825, 28, -5, 4, 131, 0],
}

function head(f: PortraitFit, s: Sitter) {
  const origin = f.p.head.clone().setY(f.p.eyeL.y)
  const unit = mm * s.head[0] / scale(s)
  const skin = measure(f.face.geometry, origin)
  return { origin, unit, skin }
}

// The sweatband turns inward to the actual scalp. Measure from inside
// out: use the compressed hair at the band, but clear the *highest*
// loose locks above it. Do this after all changes of cranial proportion.
function block(f: PortraitFit, s: Sitter, hat: Hat) {
  const { origin, unit, skin } = head(f, s)
  const [, shape, , , seat, lean, pitch, height] = hat
  const n = 80, slope = (a: number) => lean * sin(a) + pitch * cos(a)
  const inner = new Float64Array(n), outside = new Float64Array(n)
  for (let i = 0; i < n; i++) {
    const a = tau * i / n
    let lo = 0, hi = 90
    for (let j = 0; j < 15; j++) {
      const b = (lo + hi) * .5, d = direction(a / degree, b)
      if (d.y * skin(d) / unit > seat + slope(a)) lo = b
      else hi = b
    }
    inner[i] = sin(hi * degree) * skin(direction(a / degree, hi)) / unit - .46
    outside[i] = inner[i] + 3.7
  }
  const p = f.hair.geometry.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i) - origin.z, a = atan2(x, z)
    if ((p.getY(i) - origin.y) / unit < seat + slope(a) - 5) continue
    const j = round(n * a / tau)
    for (let k = -1; k <= 1; k++) {
      const slot = (j + k + n) % n
      outside[slot] = max(outside[slot], hypot(x, z) / unit + 5.8)
    }
  }
  const rim = outside.map((r, i) => max(r, .21 * (outside[(i + n - 2) % n] + outside[(i + 2) % n]) +
    .29 * (outside[(i + n - 1) % n] + outside[(i + 1) % n]) + 1.8))
  function radius(values: Float64Array, a: number) {
    const u = n * (3 + a / tau), j = floor(u)
    return mix(values[j % n], values[(j + 1) % n], u - j)
  }
  const at = (a: number, r: number, h: number): Pin => ({
    p: origin.clone().add(v(r * sin(a), h, r * cos(a)).multiplyScalar(unit)), bind: 'head',
  })
  const ribs = (a: number, t: number) => shape === 'knit' ? 1.78 * cos(42 * a + t * 5) * (1 - .54 * t) :
    shape === 'flat' ? 2.49 * sin(8 * a) * sin(PI * t) : 0
  function casing(a: number, t: number) {
    const r = radius(rim, a)
    switch (shape) {
      case 'topper': return r + t * (9 * t - 3) - 3 * sin(PI * t)
      case 'rail': return r + 13 * ease(.12, .67, t) - 3 * ease(.84, 1, t)
      case 'felt': return r - 7 * t - 12 * sin(PI * t) * ease(.58, .98, cos(2 * a) * cos(a - .39))
      case 'straw': return r + 9 * sin(PI * t) - 7 * t
      case 'flat': return r * (1 - .72 * t ** 3) + (17 + 14 * cos(a)) * sin(PI * t) + ribs(a, t)
      case 'school': return r * (1 - .7 * t ** 3.54) + 8 * sin(PI * t)
      case 'knit': return r * (1 - .68 * t ** 3.1) + 7 * sin(PI * t) + ribs(a, t)
      case 'bowler': return r * (1 - .71 * t ** 3.1) + 2 * sin(PI * t)
    }
  }
  const crown = (a: number, t: number, d = 0) => at(a, casing(a, t) + d, seat + slope(a) + height * t)
  // First row is the tucked-in edge; preserve it for all 80 azimuths.
  const cloth = new Piece(), colour = hat[2]
  cloth.patch(n, 5, (u, t) => {
    const a = tau * u
    return [at(a, mix(radius(inner, a), radius(rim, a), t), seat + slope(a) - 1.91 * sin(PI * t)),
      fade(colour, .49 + .29 * t)]
  })
  cloth.patch(shape === 'knit' ? 168 : n, 24, (u, t) => {
    const a = tau * u
    return [crown(a, t), fade(colour, .92 + .05 * ribs(a, t) + .051 * cos(12 * a + t * 6))]
  })
  const roundTop = shape === 'school' || shape === 'bowler' || shape === 'flat' || shape === 'knit'
  const top = (a: number, r: number) => {
    const dip = shape === 'felt' ? -21 : roundTop ? 6 : shape === 'rail' ? -6 : -1
    return at(a, r * casing(a, 1), seat + height + slope(a) * r + dip * (1 - r * r))
  }
  const m = shape === 'knit' ? 42 : n / 4
  cloth.patch(m, m, (u, t) => {
    const { a, r } = disk(u, 1 - t)
    return [top(a, r), fade(colour, .89 + .07 * r + .032 * r * sin(a * 12))]
  })
  cloth.cord(fade(colour, .67), roundTop ? .83 : 2.23, t => crown(t * tau, 1), n)
  return { cloth, crown, top, at, lip: (a: number) => radius(rim, a), slope }
}

function brim(b: ReturnType<typeof block>, hat: Hat) {
  const [, shape, dye, trim, seat, , , , spread] = hat
  const bill = shape === 'school' || shape === 'flat' || shape === 'rail'
  const peak = (u: number, t: number, y: number) => {
    const a = bill ? 2.46 * (u - .5) : tau * u
    const width = spread * (bill ? .06 + .94 * sin(PI * u) : 1 - .09 * cos(a))
    const rise = bill ? -14 : shape === 'bowler' ? 4 + 14 * sin(a) ** 2 :
      shape === 'topper' ? 8 * sin(a) ** 2 - 4 : shape === 'straw' ? 9 * sin(2 * a) - 3 * cos(3 * a) : -13 * cos(a)
    return b.at(a, b.lip(a) - 2 + t * width, seat + b.slope(a) + rise * t * t + y)
  }
  const w = bill ? 40 : 80
  for (const side of sides) {
    b.cloth.patch(w, 8, (u, t) => [peak(u, t, 1.54 * side), fade(dye, .79 + side * .18)])
    if (bill) b.cloth.patch(8, 1, (u, t) => [peak((side + 1) / 2, u, 3.08 * (t - .5)), trim])
  }
  b.cloth.cord(trim, 2.13, t => peak(t, 1, 0), w, 8)
  needle(b.cloth, fade(trim, 1.49), w + 23, (u, lift, d) => peak(u, .91 + d * .006, 1.51 + lift * .43), .43)
  if (shape === 'straw') {
    for (let j = 0; j < 16; j++) b.cloth.cord(fade(dye, .89 + .14 * (j % 2)), .83, u =>
      peak(u, .052 + .058 * j, 1.87), w, 4)
  }
}

function bands(f: PortraitFit, b: ReturnType<typeof block>, hat: Hat) {
  const [, shape, cloth, dye] = hat
  const knit = shape === 'knit', rose = shape === 'straw', rail = shape === 'rail'
  const ribbon = new Piece(), h = knit ? .37 : rose ? .33 : rail ? .295 : .204
  const at = (a: number, t: number, d = 0) => {
    const r = knit ? 7 + 3 * sin(PI * t) + .87 * cos(a * 51) : rose ? 5 + 3 * sin(11 * t + a) : 3
    return b.crown(a, .018 + t * h, r + d)
  }
  const n = knit ? 204 : 80
  ribbon.patch(n, 10, (u, t) => [at(u * tau, t), fade(dye, .8 + .19 * sin(PI * t) + .05 * cos(u * tau * 51))])
  for (const side of [0, 1]) {
    ribbon.patch(n, 1, (u, t) => [at(u * tau, side, t * (knit ? -9 : -5)), fade(dye, .6)])
    ribbon.cord(rail ? brass : fade(dye, 1.32), knit ? 2.7 : 1.18, u => at(u * tau, side), n)
  }
  if (knit || shape === 'school' || shape === 'flat') {
    for (let i = 0; i < 6; i++) {
      const a = tau * i / 6
      b.cloth.cord(fade(cloth, .69), 1.64, t => b.crown(a, t, 1.38), 26)
      b.cloth.cord(fade(cloth, .68), 1.64, t => b.top(a, t), 8)
    }
    bead(b.cloth, b.top(0, 0), v(8.5, knit ? 11 : 4.81, 8.5), dye)
  }
  if (knit) {
    for (let i = 0; i < 51; i++) for (const k of sides) {
      ribbon.cord(fade(cloth, 1.11 + .17 * k), .91,
        t => at(tau * i / 51 + .033 * k * sin(tau * t), t, 1.09 + .92 * k * cos(tau * t)), 19, 4)
    }
  } else if (rail || shape === 'flat') {
    const metal = new Piece()
    for (const side of sides) {
      const a = 1.25 * side
      metal.stud(at(a, .54, .51), v(sin(a), 0, cos(a)), 5.8, brass)
    }
    if (rail) wheel(metal, at(0, .59), v(0, 0, 1), brass)
    f.stitch(rail ? 'Winged station wheel' : 'Driving cap stops', metal, yarn(f, 'filigree'))
  } else if (rose) {
    for (let i = 0; i < 3; i++) {
      const a = -1.01 + .32 * i
      bloom(ribbon, at(a, .48 + .2 * (i % 2)), v(sin(a), 0, cos(a)), 18 + 5 * (i % 2),
        i % 2 ? 0xe3d3cd : 0x76516e, i * 2.71)
    }
  } else if (shape !== 'school') {
    for (const k of sides) {
      const loop = (u: number, t: number) => at(-1.47 + .31 * k * sin(PI * u), t,
        9 + 5.6 * sin(tau * u) + cos(8 * t))
      ribbon.patch(20, 8, (u, t) => [loop(u, t), fade(dye, 1.2 - .21 * sin(PI * u))])
      for (const t of [0, 1]) ribbon.cord(fade(dye, 1.57), .59, u => loop(u, t), 20)
    }
    ribbon.patch(8, 9, (u, t) => [at(-1.47 + .116 * (u - .5), 1.14 * t - .07, 6 + 9 * sin(PI * t)), dye])
  }
  f.stitch(hat[0] + ' · binding', ribbon, yarn(f, knit ? 'cloth' : 'satin'))
}

// The two white work caps do not use a rigid brim. Cut a curved panel
// on top of the dressed hair, then gather the front into standing folds.
function cambric(f: PortraitFit, s: Sitter) {
  const large = s.person === 'nurse'
  const { skin, origin, unit } = head(f, s), coiffure = measure(f.hair.geometry, origin)
  const cloth = new Piece(), n = large ? 21 : 16
  const panel = (u: number, t: number, rise: number): Pin => {
    const x = 2 * u - 1
    const d = v(x * (large ? 1.22 : .9) * (.84 + .33 * sin(t * PI)),
      .93 - .21 * x * x, (large ? .46 : .19) - 1.56 * t - .12 * x * x).normalize()
    const r = max(coiffure(d), skin(d))
    const folds = 4 * sin(n * tau * u + t * 4) + 1.4 * cos(21 * t)
    const h = rise + folds * (.16 + .82 * sin(t * PI)) + 9 * sin(PI * t) * sin(PI * u)
    return { p: origin.clone().addScaledVector(d, r + unit * h), bind: 'head' }
  }
  const ruffle = (u: number, t: number): Pin => {
    const p = panel(u, .027 - .091 * t - .046 * t * sin(tau * n * u), -1 + (large ? 31 : 22) * t)
    p.p.y += unit * t * 4.92 * sin(n * tau * u)
    return p
  }
  cloth.patch(6 * n, 23, (u, t) => [panel(u, t, 3.44), fade(milk, .92 + .08 * sin(n * tau * u + t * 4))])
  cloth.patch(8 * n, 12, (u, t) => [ruffle(u, t), fade(milk, .9 + .1 * cos(n * tau * u) - .11 * (1 - t))])
  cloth.cord(0xfff9e9, 1.09, u => ruffle(u, 1), n * 8)
  for (const t of [0, 1]) {
    cloth.cord(0xe0d2bb, 2.2, u => panel(u, t, 2.35), 6 * n)
    cloth.cord(0xe0d2bb, 1.9, u => panel(t, u, 2.37), 25)
  }
  for (let j = 0; j < n; j++) {
    cloth.cord(0xfef8ea, .81, u => ruffle((j + u) / n, .99 + .19 * sin(PI * u)), 12, 5)
  }
  f.stitch(large ? 'Gathered lawn cap' : 'Fluted cambric cap', cloth, yarn(f, 'cloth'))
}

export function millinery(f: PortraitFit, s: Sitter) {
  if (s.person === 'maid' || s.person === 'nurse') return cambric(f, s)
  const hat = hats[s.person]
  if (!hat) return
  const b = block(f, s, hat)
  if (hat[8]) brim(b, hat)
  const fittings = f.face.parent!.getObjectByName('Fittings')!
  const start = fittings.children.length
  bands(f, b, hat)
  f.stitch(hat[0], b.cloth, yarn(f, 'cloth'))
  if (s.person === 'man' || s.person === 'admirer' || s.person === 'lady') {
    const hat = new Group()
    hat.name = 'Visiting hat'
    hat.add(...fittings.children.slice(start))
    fittings.add(hat)
  }
}
