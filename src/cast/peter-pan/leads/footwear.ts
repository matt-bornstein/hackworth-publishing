import { bell, blend, disk, ease, fade, mix, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { Last, Outfit } from './garments'
import { layer } from './motion'

const { abs, cos, max, min, PI, sign, sin } = Math
const square = (u: number, exponent: number) => sign(u) * abs(u) ** exponent

// Length ahead of ankle, half width, top above ankle, sole, heel, and
// toe shape. In the youngest pairs there is room to spread all five toes.
const lasts: Record<Last, number[]> = {
  felt: [191, 54, 17, 10, 3, .77],
  lace: [206, 51, 36, 16, 14, .91],
  court: [197, 46, 18, 11, 21, 1.03],
  buckle: [211, 54, 27, 16, 27, .82],
  bark: [192, 49, 21, 13, 5, .87],
  button: [201, 52, 69, 15, 12, .82],
  deck: [199, 56, 24, 15, 6, .74],
}

/** A curved sole with a free waist, stacked heel, and a rolled edge
 * carrying two lines of actual saddle stitches. Both the back and ball
 * plant on the shared solver's migrating line as the wearer walks. */
export function footwear(s: Outfit) {
  const { f, shoeStyle: last, key } = s
  const [toe, girth, rise, sole, heel, power] = lasts[last]
  const soft = last === 'felt', bark = last === 'bark', buckle = last === 'buckle'
  const pale = s.evening || key === 'wendyGrown'
  const kid = s.sitter.height <= 1.02
  const leather = soft ? s.border : bark ? 0x69532d : pale ? 0xe9d5b7 :
    key === 'smee' ? 0x603e2b : buckle ? 0x322329 : key === 'wendySchool' ? 0x522d27 : 0x372b27
  const edge = bark ? 0xa77937 : soft ? s.braid : pale ? 0xb6926b : 0x634739
  const welt = soft ? 0xa07752 : 0x43302a
  const pair = s.shoes = new Piece(), seams = new Piece(), clasps = new Piece(), details = new Piece()
  for (const side of sides) {
    const bind = side > 0 ? 'footL' : 'footR', ankle = f.p[bind]
    const pin = (x: number, y: number, z: number): Pin =>
      ({ p: v(ankle.x + x / 1000, y / 1000, ankle.z + z / 1000), bind })
    const rocker = (z: number) => .00355 * max(z - 131, 0) ** 2 + .0041 * min(z + 25, 0) ** 2
    const heelPad = (a: number, r: number, t: number) => {
      const inset = 1 - (heel > 14 ? .14 : .044) * sin(PI * t)
      const z = -16 + 41 * r * inset * square(cos(a), .68)
      return pin(side * 4.72 + girth * .73 * r * inset * square(sin(a), .71), rocker(z) + t * (heel + 2), z)
    }
    // Each lift projects over the next, exposing a narrow lap of hide.
    pair.patch(14, 14, (u, t) => {
      const { a, r } = disk(u, t)
      return [heelPad(a, r, 0), fade(welt, .76 + .18 * sin(31 * u))]
    })
    pair.patch(56, 12, (u, t) => {
      const stripe = Math.round(t * 12) % 2
      return [heelPad(tau * u, 1 + stripe * .017, t), fade(welt, .84 + .21 * stripe)]
    })
    if (!soft && !bark) for (let j = 0; j < 8; j++) {
      clasps.stud(heelPad(j * tau / 8, .76, 0), v(0, -1), 1.67, 0xa87347, .32)
    }
    const soleEdge = (a: number, r = 1) => {
      const c = cos(a), s = sin(a)
      const length = toe + 61
      const z = toe - length / 2 + r * length * .5 * square(c, power)
      const width = girth * (kid ? 1.04 : 1) * (1 - .16 * bell(c, -.25, .34) - .21 * ease(-.57, -1, c))
      const x = r * (width * square(s, kid ? .75 : power) - side * (7.64 * c - 2.81))
      return { x, z, y: rocker(z) + heel * ease(86, 19, z) }
    }
    pair.patch(18, 18, (u, t) => {
      const { a, r } = disk(u, t), { x, y, z } = soleEdge(a, r)
      return [pin(x, y, z), fade(welt, .81 + .13 * sin(z * .149 + x * .08))]
    })
    const lip = (a: number, t: number, r = 1) => {
      const { x, y, z } = soleEdge(a, r)
      return pin(x, y + t * sole, z)
    }
    pair.patch(64, 8, (u, t) => {
      const j = Math.round(t * 8), scale = [1, 1.027, 1.039, 1.041, 1.023, 1.051, 1.06, 1.042, 1][j]
      return [lip(tau * u, t, scale), j === 4 ? fade(welt, .52) : j < 6 ? welt : edge]
    })
    seams.cord(edge, 1.14, t => lip(tau * t, .917, 1.039), 72)
    for (let i = 0; i < 69; i++) for (const k of sides) {
      seams.cord(k > 0 ? 0xab8661 : 0x85664d, .43, t => lip(tau * (i + t * .79) / 69,
        .81 + k * .063 + .067 * sin(PI * t), 1.059 - .012 * k), 3, 4)
    }
    const vamp = (a: number, t: number, lift = 0) => {
      const { x, z, y } = soleEdge(a)
      const front = ease(-28, 131, z), toeBox = soft ? 34 : kid ? 41 : 38
      const thickness = mix(ease(.02, 1, t), ease(.36, 1, t), front)
      const collar = ankle.y * 1000 + rise - 6.81 * sin(a) ** 2
      const width = girth * (last === 'button' ? .91 : .78)
      const curve = 1.69 * cos(44 * t + 2.61 * sin(3 * a)) * bell(t, .62, .136)
      const allowance = curve + lift + (soft ? 2.73 : 1.38) * sin(PI * t)
      const bed = sole + y
      const crown = mix(mix(bed, collar, t), bed + toeBox * ease(.01, .43, t) +
        (collar - bed - toeBox) * ease(.47, 1, t), front)
      return pin(mix(x, width * sin(a), thickness) + sin(a) * allowance,
        crown + allowance * sin(PI * t), mix(z, width * cos(a), thickness) + cos(a) * allowance)
    }
    pair.patch(64, 29, (u, t) => {
      const a = tau * u, mottled = .079 * sin(9 * a + 17 * t) + .039 * cos(26 * a - 7 * t)
      const wear = (s.forest || s.sail || key === 'smee' ? .29 : .061) * ease(.53, .08, t + mottled)
      return [vamp(a, t), blend(fade(leather, .88 + mottled), 0x8f7451, wear)]
    })
    pair.patch(64, 6, (u, t) => {
      const top = vamp(tau * u, 1, -23 * t)
      top.p.y -= .011 * t * t
      return [top, fade(leather, 1.03 - .61 * t)]
    })
    seams.cord(edge, soft ? 3.57 : 1.91, t => vamp(tau * t, .989, .21), 64)
    seams.cord(edge, 1.52, t => vamp(PI, t, 1.23), 26)
    for (const k of sides) {
      const line = (t: number, rise: number) => vamp(k * (.46 + 1.81 * t), .535 - .254 * t - .018 * sin(9 * t) + rise, .98)
      seams.cord(edge, 1.01, t => line(t, 0), 39)
      for (let j = 0; j < 28; j++) {
        seams.cord(fade(edge, 1.57), .39, u => line((j + .76 * u) / 28, -.031), 3, 4)
      }
    }
    if (last === 'lace' || last === 'button') {
      const boot = last === 'button'
      for (const k of sides) {
        const x = boot ? side * .58 : 0
        const fly = (u: number, t: number, d = 0) => vamp(x + k * (.18 + 1.04 * u),
          .532 + .419 * t - u * (.164 - .125 * t), 3.1 + 2.4 * sin(PI * u) + d)
        details.patch(14, 12, (u, t) => [fly(u, t), fade(leather, 1 + .13 * cos(t * 3))])
        details.patch(1, 12, (u, t) => [fly(0, t, -4 * u), fade(leather, .57)])
        seams.cord(edge, 1.18, t => fly(.016, t, .12), 19)
        for (let j = 0; j < 6; j++) {
          const h = .08 + j * .167
          const pin = fly(.128, h, 1.72)
          if (boot && k === 1) {
            clasps.stud(pin, v(side * .73, .33, .72), 4.24, 0xb0976f, 3.76)
            seams.cord(edge, 1.05, t => vamp(x + .32 * cos(t * tau), .529 + h * .425 + .021 * sin(t * tau), 6.1), 17)
          } else if (!boot) {
            clasps.stud(pin, v(.231 * k, .78, .53), 3.74, 0xaa8f6e, 1.55, true)
            if (j) seams.cord(0x7a563b, 1.81, t => vamp(k * mix(-.324, .324, t),
              .512 + .439 * (h - .167 * (1 - t)), 6.1 + (8.1 + 2.71 * k) * sin(PI * t)), 16)
          }
        }
      }
      if (!boot) for (const k of sides) seams.cord(0x7a563b, 1.79, t => vamp(
        k * .81 * sin(PI * t), .903 + .044 * sin(tau * t), 7.1 + 11.8 * sin(PI * t)), 27, 7)
    } else if (buckle || last === 'court') {
      for (const k of sides) {
        details.patch(17, 8, (u, t) => [vamp(k * (1.51 - 1.52 * u), .524 + .24 * t + .06 * u,
          3.78 + 1.71 * sin(PI * t) + k), fade(leather, 1.17)])
        seams.cord(edge, 1.13, t => vamp(k * (1.51 - 1.52 * t), .547 + .063 * t, 4.23 + k), 28)
      }
      const at = (a: number, d: number) =>
        vamp(.5 * d * square(sin(a), .59), .695 + .101 * d * square(cos(a), .58), 9.87)
      for (const r of [.82, 1]) clasps.cord(s.braid, 1.83, t => at(tau * t, r), 54, 8)
      for (let j = 0; j < (buckle ? 23 : 13); j++) {
        const a = j * tau / (buckle ? 23 : 13)
        clasps.stud(at(a, .98), v(.33 * sin(a), .72, .54), 1.74, 0xe8ba75, 2.18)
      }
      clasps.cord(0xbe9157, 1.65, t => vamp(0, .594 + .202 * t, 9.59), 13)
      clasps.cord(0xe4bf83, 1.49, t => vamp(side * .58 * t, .695, 9.61 + 2.62 * sin(PI * t)), 11)
    } else {
      // Woven slippers and twisted bast over a continuous opaque upper.
      for (let i = -4; i <= 4; i++) {
        const cross = (t: number, delta = 0) => {
          const a = .179 * i + .086 * sin(PI * t)
          return vamp(a, .17 + .61 * t - .121 * a * a, 1.23 + .87 * cos(9 * PI * t) + delta)
        }
        seams.cord(fade(edge, 1.14), soft ? 1.25 : 1.72, t => cross(t), 23)
        seams.cord(fade(edge, .68), .67, t => cross(t, .71), 21, 4)
        seams.cord(soft ? s.face : edge, 1.44, t => {
          const a = (t - .5) * 1.78
          return vamp(a, .47 + i * .061 - .126 * a * a, 2.1 + 1.2 * sin(t * 9 * PI + PI * i))
        }, 32)
      }
      for (const k of sides) details.patch(29, 5, (u, t) => {
        const a = (u - .5) * 2.82, h = .69 + t * .108 + k * a * .123
        return [vamp(a, h, 5 + k * 1.92 + 1.72 * sin(PI * t)), fade(edge, .96 + .16 * k)]
      })
    }
  }
  layer(f, 'Waxed welt and instep cord', seams, soft ? 'cloth' : 'calf', 'shoe')
  if (clasps.count) layer(f, 'Paired shoe fittings', clasps, 'filigree', 'shoe')
  layer(f, 'Quarter straps and turned facings', details, soft ? 'cloth' : 'calf', 'shoe')
}
