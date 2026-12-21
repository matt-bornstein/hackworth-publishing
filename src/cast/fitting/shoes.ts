import type { PortraitFit as Fit } from '../portrait'
import { bell, blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Field } from './pattern'

const { sin, cos, abs, PI, max, min, sqrt } = Math

// Length in front of the ankle, heel, half ball girth, squareness of
// the toe, thickness of sole, height above ankle and number of lace rows.
const lasts = {
  carpet: [188, 61, 56, .29, 11, 11, 0],
  oxford: [206, 64, 51, -.02, 15, 16, 5],
  derby: [200, 66, 55, .14, 17, 19, 4],
  chelsea: [213, 61, 50, -.09, 22, 76, 0],
  desert: [201, 65, 53, .09, 23, 56, 3],
  plimsoll: [196, 64, 53, .21, 18, 11, 6],
  deck: [189, 60, 50, .17, 14, 13, 0],
  wrap: [196, 59, 48, .04, 12, 29, 0],
  court: [197, 56, 44, -.14, 11, 12, 0],
  spat: [210, 58, 50, -.12, 20, 68, 0],
  rosette: [214, 61, 51, -.05, 17, 24, 0],
  buskin: [202, 68, 57, .2, 23, 74, 0],
  tread: [208, 69, 62, .28, 28, 63, 0],
  steel: [214, 74, 70, .37, 31, 66, 0],
} satisfies Record<string, number[]>

export type Shoes = {
  last: keyof typeof lasts
  upper: number
  sole: number
  edge: number
  size?: number
  mud?: number
}

/** A heel, arch and flexing line follow Leg.plant's moving contact point.
 * Each shoe is cut from its own last; none of the donor tips, heels,
 * jewellery or glasses survive. +Z runs from the ankle towards the toe. */
export function shoemaker(f: Fit, pair: Piece, metal: Piece, shoe: Shoes) {
  const { last, upper, sole, edge, size = 1, mud = 0 } = shoe
  const [length, heel, breadth, square, height, rise, rows] = lasts[last]
  const rough = ['steel', 'tread', 'buskin', 'desert'].includes(last)
  const soft = ['carpet', 'court', 'deck', 'wrap'].includes(last)
  const width = mm * breadth * size, toe = min(.216, mm * length * size)
  const span = toe + heel * mm, center = toe - span * .5
  const heelHeight = rough ? .006 : soft || last === 'plimsoll' ? .002 : .013
  const rocker = (z: number) => 3.12 * max(z - .131, 0) ** 2 + 3.8 * min(0, z + .025) ** 2
  const bed = (z: number) => rocker(z) + heelHeight * bell(z, .056, .023)
  const scuff = (a: number, t: number) => .87 + .079 * sin(6 * a - t) - .08 * cos(13 * t + 7 * a)
  for (const side of sides) {
    const bind = side > 0 ? 'footL' : 'footR'
    const ankle = f.p[bind]
    const outline = (a: number, r = 1) => {
      const s = sin(a), c = cos(a)
      const z = center + .5 * span * r * c * (1 + .14 * s * s)
      const w = width * (1 - .1 * (1 - c) - .18 * bell(c, -.26, .35) + .099 * bell(c, .5, .3))
      const x = r * (s * w * (1 + square * c * c) + side * (.004 - .009 * ease(.5, 1, c)))
      return { x, z }
    }
    const floor = rough ? .003 : 0
    pair.patch(12, 12, (u, t) => {
      const { a, r } = disk(u, t)
      const { x, z } = outline(a, r)
      const band = .81 + .1 * cos(157 * z) + .09 * cos(366 * x)
      return [{ p: v(ankle.x + x, bed(z) + floor, ankle.z + z), bind }, fade(sole, band)]
    })
    if (rough) {
      for (let i = 0; i < 9; i++) {
        const cz = -.034 + i * .026
        const arc = (cz - center) * 2 / span
        const w = width * (.65 + .11 * arc) * sqrt(1 - arc * arc)
        pair.patch(8, 4, (u, t) => {
          const x = (2 * u - 1) * w
          const z = cz + .017 * (t - .5) - .14 * abs(x)
          const lip = max(0, 1 - 4 * min(t, 1 - t, u, 1 - u))
          return [{ p: v(ankle.x + x, bed(z) + .004 * lip, ankle.z + z), bind }, fade(sole, 1.34)]
        })
      }
    }
    // Rolled welt, bevel and recessed line around the outsole.
    const welt = [0, .072, .34, .57, .71, .91, 1]
    pair.patch(48, 6, (u, t) => {
      const j = Math.round(t * 6), a = u * tau
      const { x, z } = outline(a, [1, 1.045, 1.058, 1.039, 1.062, 1.044, 1][j])
      const y = mix(bed(z) + floor, mm * height + rocker(z) + heelHeight * ease(.1, .03, z), welt[j])
      const ink = j === 4 && last !== 'carpet' ? edge : sole
      return [{ p: v(ankle.x + x, y, ankle.z + z), bind }, fade(ink, j === 3 ? .54 : scuff(a, t))]
    })
    const top = ankle.y + mm * rise, throat = width * (soft ? .86 : .95)
    const vamp: Field = (a, t, lift = 0) => {
      const { x, z } = outline(a)
      const front = ease(-.6, .6, cos(a))
      const instep = mix(ease(.04, .96, t), ease(.36, .998, t), front)
      const heelY = heelHeight * ease(.1, .03, z)
      const low = mm * height + rocker(z) + heelY
      const toeBox = low + (rough ? .047 : soft ? .033 : .039)
      const y = mix(mix(low, top, t), mix(low, toeBox, ease(0, .43, t)) +
        (top - toeBox) * ease(.46, 1, t), .75 * front)
      const pleat = .0017 * sin(34 * t + sin(a * 3)) * bell(t, .64, .19)
      const allowance = mm * lift + pleat + (soft ? .0029 : .001) * sin(PI * t)
      const p = v(ankle.x + mix(x, throat * sin(a), instep) + sin(a) * allowance,
        y + allowance * sin(PI * t), ankle.z + mix(z, throat * cos(a), instep) + cos(a) * allowance)
      return { p, bind }
    }
    const finish = (a: number, t: number) => {
      const dye = fade(upper, scuff(a, t) + .093 * cos(5 * a - 4 * t))
      return mud ? blend(dye, 0x655036, mud * ease(.78, .16, t + .16 * sin(8 * a + 4 * t))) : dye
    }
    pair.patch(48, 17, (u, t) => [vamp(u * tau, t), finish(u * tau, t)])
    pair.patch(48, 3, (u, t) => {
      const at = vamp(u * tau, 1, -t * throat * 662)
      at.p.y -= .012 * t
      return [at, fade(upper, 1 - .63 * t)]
    })
    pair.cord(edge, last === 'carpet' ? 5 : 1.9, t => vamp(t * tau, .967, 1), 48)
    pair.cord(fade(upper, 1.36), 1.6, t => vamp(PI, t * .94, 1), 13)
    if (rows) {
      pair.patch(12, 10, (u, t) => [vamp((u - .5) * .87, .48 + .46 * t, 3 + 3 * sin(u * PI)),
        fade(upper, .81 + .27 * sin(PI * u))])
      for (const k of sides) pair.cord(edge, 1.4, t => vamp(k * .455, .485 + .457 * t, 3), 11)
      const interval = .337 / (rows - 1)
      pair.cord(edge, 1.76, t => vamp((2 * t - 1) * .403, .539, 5 + 4 * sin(t * PI)), 8)
      for (let row = 0; row < rows; row++) for (const k of sides) {
        const h = .539 + row * interval, a = k * .403
        const ring = vamp(a, h, 4.41)
        metal.stud(ring, vamp(a, h, 6).p.sub(ring.p), 3.43, 0x978575, 1.57, true)
        if (row) pair.cord(edge, 1.76, t => vamp(a * (2 * t - 1), h - (1 - t) * interval,
          5 + (4.34 + 1.57 * k) * sin(t * PI)), 8)
      }
      if (last === 'oxford' || last === 'plimsoll') {
        pair.cord(last === 'oxford' ? fade(upper, 1.59) : edge, 1.68,
          t => vamp((2 * t - 1) * 1.06, .408 - .193 * (2 * t - 1) ** 2, 1), 26)
      }
    } else if (last === 'steel' || last === 'tread') {
      // Raised toe caps and two straps over the instep.
      const cap = last === 'steel' ? metal : pair
      const steel = last === 'steel' ? 0xa9b3b5 : fade(upper, .72)
      cap.patch(24, 7, (u, t) => {
        const a = (2 * u - 1) * 1.11
        const rim = min(1, 15 * min(u, 1 - u), 9 * min(t, 1 - t))
        return [vamp(a, t * (.54 - .22 * a * a), 1.8 + 4 * rim), fade(steel, .67 + .33 * rim)]
      })
      for (const h of [.643, .814]) {
        pair.patch(18, 3, (u, t) => [vamp(3.44 * (u - .5), h + .089 * t, 2.7 + 3 * sin(PI * t)), edge])
        metal.stud(vamp(side * .93, h + .04, 5), v(side, .8, .4), 6, 0xb9afb1)
      }
    } else if (last === 'wrap') {
      for (const k of sides) {
        pair.patch(19, 5, (u, t) => {
          const a = (u - .5) * 2.783, h = .522 + t * .189 + .154 * side * k * a
          return [vamp(a, h, 3 + k + 1.73 * sin(PI * t)), fade(upper, .89 + .13 * k)]
        })
        pair.cord(edge, 1.42, u => vamp((u - .5) * 2.783, .702 + .4286 * side * k * (u - .5), 4 + k), 21)
      }
    } else if (last === 'rosette') {
      for (let i = 0; i < 7; i++) {
        pair.patch(6, 6, (u, t) => {
          const a = (i + u) * tau / 7, r = .16 + .81 * t + .117 * sin(PI * u)
          return [vamp(.426 * cos(a) * r, .624 + .137 * sin(a) * r, 2 + 9 * sin(t * PI) + 4.47 * t),
            fade(edge, .79 + .194 * sin(u * PI))]
        })
      }
      metal.stud(vamp(0, .624, 6), v(0, 1, .464), 7, edge)
    } else if (soft) {
      // Turned moccasin seam; fleece-edged, quilted vamps on the slippers.
      const welt = last === 'carpet' ? 3.5 : 1.74
      pair.cord(edge, welt, t => vamp(1.066 * cos(PI * t), .248 + .46 * sin(PI * t) ** 2, 1.5), 30)
      if (last === 'carpet') for (let j = -2; j <= 2; j++) {
        pair.cord(fade(edge, .74), 1.6, t => vamp(.162 * j + .043 * sin(PI * t), .27 + .32 * t, 1.37), 8)
      }
    } else if (last === 'chelsea') {
      for (const k of sides) {
        pair.patch(16, 9, (u, t) => [vamp(k * 1.67 + (u - .5) * (.63 + t), .54 + .45 * t,
          1.8 + .84 * cos(u * tau * 7)), fade(upper, .58 - .2 * cos(u * tau * 7))])
      }
    } else {
      pair.patch(18, 8, (u, t) => [vamp((u - .5) * 2.53, .42 + .105 * cos(u * tau) + t * .43,
        2 + 2 * sin(PI * u)), fade(upper, 1.36)])
      for (const t of [.61, .74, .87]) metal.stud(vamp(.805 * side, t, 4), v(side, .6, .75), 4.1, edge)
    }
  }
}
