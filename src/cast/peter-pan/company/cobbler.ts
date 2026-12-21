import { stitch } from '../../amontillado/loom'
import { bell, blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Field, type Pin } from '../../fitting/pattern'
import type { Suit } from '../../fitting/wardrobe'
import { braid, brass, flax, needle, pewter, yarn } from './atelier'
import type { Fitting } from './studies'

const { abs, cos, max, min, sin, PI, sign } = Math
const root = (x: number, exp: number) => sign(x) * abs(x) ** exp
export type Last = 'hide' | 'slipper' | 'button' | 'oxford' | 'sea' | 'shore' | 'buckle'

// Lengths are measured from the ankle. The point of ground contact moves
// from the heel to the ball to the toe exactly as in Leg.plant.
export function shoes(s: Suit, fitting: Fitting, style: Last, upper: number, edge: number) {
  const { sitter, who, look } = fitting
  const shore = style === 'shore', sea = style === 'sea'
  const slipper = style === 'slipper', soft = shore || slipper
  const buckle = style === 'buckle', button = style === 'button'
  const laced = style === 'oxford' || style === 'hide'
  const [, crown, , , , , , palm] = sitter.frame
  const width = mm * ((soft ? 47.1 : sea ? 56.4 : 52) * (.63 + .37 * palm) + .14 * (sitter.leg[1] - 54))
  const toe = min(.214, (.197 + (crown - 1780) * .000093) * (slipper ? .94 : 1))
  const rear = .063 * (.64 + .36 * palm)
  const sole = soft ? .008 : sea ? .021 : .016, heel = soft ? .002 : .013
  const height = soft ? .013 : sea ? .069 : button ? .092 : .027
  const rocker = (z: number) => 3.33 * max(0, z - .131) ** 2 + 3.48 * min(0, z + .025) ** 2
  const leather = 0x37251d, pair = s.shoes = new Piece(), detail = new Piece(), clasps = new Piece()
  const give = new Piece()
  for (const side of sides) {
    const bind = side > 0 ? 'footL' : 'footR', foot = s.f.p[bind]
    const make = (x: number, y: number, z: number): Pin => ({ p: v(foot.x + x, y, foot.z + z), bind })
    const outline = (a: number, r = 1) => {
      const c = cos(a), breadth = width * (1 - .185 * bell(c, -.28, .34) - .21 * ease(-.65, -1, c))
      const z = .5 * (toe - rear + r * (toe + rear) * root(c, sea ? .81 : .93))
      const x = r * (breadth * root(sin(a), soft ? .96 : .86) + side * (.0037 - .0076 * c))
      const floor = rocker(z) + heel * bell(z, .05, .026)
      const low = sole + rocker(z) + heel * ease(.103, .022, z)
      return { x, z, floor, low }
    }
    const rim = (a: number, h: number, r = 1) => {
      const { x, z, floor, low } = outline(a, r)
      return make(x, mix(floor, low, h), z)
    }
    pair.patch(16, 16, (u, t) => {
      const { a, r } = disk(u, t), { x, z, floor } = outline(a, r)
      return [make(x, floor, z), fade(slipper ? edge : leather, .73 + .073 * cos(z * 176 - x * 17))]
    })
    pair.patch(64, 7, (u, t) => {
      const j = Math.round(t * 7)
      const r = [1, 1.017, 1.038, 1.032, 1.043, 1.025, 1.011, 1][j]
      return [rim(tau * u, t, r), fade(j > 4 || soft ? edge : leather, j === 3 ? .54 : .97)]
    })
    if (who === 'tootles' && look === 'bear' && side === -1) {
      // The right shoe has a detachable, hand-tacked leather oversole.
      // Leave the inner sole intact, level with the other foot.
      give.patch(64, 5, (u, t) => [rim(tau * u, .017 + t * .68, 1.071 + .013 * sin(PI * t)),
        fade(0x7e5234, .83 + .12 * cos(13 * t))])
      give.patch(16, 16, (u, t) => {
        const { a, r } = disk(u, t), pin = rim(a, 0, r * 1.071)
        pin.p.y -= .0019
        return [pin, fade(0x5c3b27, .88 + .12 * sin(pin.p.z * 141))]
      })
      for (let j = 0; j < 27; j++) give.stud(rim(tau * j / 27, .035, .87), v(0, -1), 2.12, brass, 2.8)
    }
    const throat = mm * (sitter.leg[0] + (soft ? 3.81 : 6.8))
    const vamp: Field = (a, h, lift = 0) => {
      const { x, low, z } = outline(a)
      const front = ease(-.03, .127, z)
      const taper = mix(ease(.03, .94, h), ease(.388, .974, h), front)
      const ankle = foot.y + height - .008 * sin(a) ** 2
      const squash = bell(h, .51, .119) * (.28 + .72 * front)
      const crease = .00226 * squash * sin(42 * h + 3 * cos(a * 3)) + .00086 * sin(6 * a + 8 * h)
      const plump = soft ? .032 : sea ? .044 : .039
      const y = mix(mix(low, ankle, h), low + plump * ease(0, .43, h) +
        (ankle - plump - low) * ease(.46, 1, h), front)
      const d = crease + lift * mm + .00267 * sin(PI * h)
      const r = throat * (1 + .063 * cos(a))
      return make(mix(x, r * sin(a), taper) + d * sin(a), y + d * sin(PI * h),
        mix(z, r * cos(a), taper) + d * cos(a))
    }
    pair.patch(64, 25, (u, t) => {
      const a = u * tau
      const strain = .86 + .09 * sin(16 * t + 6 * a) + .046 * cos(13 * a + 3 * t)
      const rubbed = (slipper ? 0 : .19) * ease(.53, .12, t) * (.52 + .46 * sin(9 * a + 12 * t))
      return [vamp(a, t), blend(fade(upper, strain), 0xb08662, rubbed)]
    })
    pair.patch(64, 4, (u, t) => {
      const p = vamp(tau * u, 1, -18 * t)
      p.p.y -= .009 * t
      return [p, fade(upper, .84 - .41 * t)]
    })
    detail.cord(edge, soft ? 2.62 : 1.69, t => vamp(tau * t, .98, .8), 64)
    detail.cord(edge, 1.61, t => vamp(PI, .976 * t, .82), 24)
    needle(detail, fade(edge, 1.44), 73, (u, over) => rim(tau * u, .92, 1.019 + .013 * over), .42)
    needle(detail, fade(edge, 1.14), 23, (u, over) => vamp(PI + .074, .11 + u * .83, 1.07 + over), .44)
    if (soft) {
      // Lay the seam in the valley between a gathered hide and a smooth
      // toe piece. The scout's false heel leaves ridges in front (12:4).
      const seam = (t: number, lift: number) =>
        vamp(1.19 * cos(PI * t), .24 + .46 * sin(PI * t) ** 2, lift)
      detail.cord(edge, 2.9, t => seam(t, 1.48), 47)
      needle(detail, flax, 36, (t, over) => seam(t, 4.1 + over), .77)
      if (shore) {
        for (let k = 0; k < 23; k++) detail.cord(fade(edge, .83), .72, t =>
          vamp((k - 11) * .056, .23 + t * (.46 - .12 * abs(k - 11) / 11), 1.3 * sin(PI * t)), 14, 4)
        for (let k = 0; k < 4; k++) {
          const z = (who === 'scout' ? .103 : -.044) + .009 * k
          detail.cord(edge, .97, t => make(.051 * (t - .5), rocker(z) + .00037, z), 9, 5)
        }
      } else {
        for (let k = -3; k <= 3; k++) for (const d of sides) {
          detail.cord(fade(edge, .88), .89, t => vamp(.153 * k + d * (t - .5) * .21,
            .28 + .35 * t, .97), 12, 5)
        }
      }
    } else if (laced || button) {
      const turn = button ? side * 1.15 : 0, n = button ? 6 : style === 'hide' ? 3 : 5
      pair.patch(15, 13, (u, t) =>
        [vamp(turn + (u - .5) * 1.06, .503 + .463 * t, 2.8 + 2.3 * sin(PI * u)), fade(upper, 1.31)])
      for (const k of sides) detail.cord(edge, 1.42, t => vamp(turn + .468 * k, .512 + .43 * t, 3.8), 18)
      for (let i = 0; i < n; i++) {
        const h = .574 + i * .313 / (n - 1)
        if (button) {
          const a = turn + .061
          const pin = vamp(a, h, 5.7)
          clasps.stud(pin, vamp(a, h, 8).p.sub(pin.p), 4.43, pewter, 3.2)
          detail.cord(edge, .97, u => vamp(a + .176 * cos(tau * u), h + .019 * sin(tau * u), 5.8), 19, 4)
          continue
        }
        for (const k of sides) {
          const a = turn + .428 * k, pin = vamp(a, h, 4.8)
          clasps.stud(pin, vamp(a, h, 9).p.sub(pin.p), 4.21, brass, 1.91, true)
          if (i || k > 0) detail.cord(edge, 1.64, t =>
            vamp(a * (2 * t - 1), h - (i ? .313 * (1 - t) / (n - 1) : 0),
              4.53 + (6.63 + 1.68 * k) * sin(PI * t)), 13)
        }
      }
      for (const h of [.346, .371]) detail.cord(fade(edge, .66), .81, u =>
        vamp((u - .5) * 2.66, h - .21 * (2 * u - 1) ** 2, 1.3), 34, 5)
    } else {
      // Double tongue, functional curved frame, prong and peened corners.
      for (const k of sides) {
        const flap = (u: number, t: number) => vamp(k * (1.55 - 1.61 * u),
          .573 + .208 * t + .061 * u, 4.7 + k * 1.15 + 1.9 * sin(PI * t))
        pair.patch(18, 8, (u, t) => [flap(u, t), fade(upper, .86 + .23 * sin(t * PI))])
        detail.cord(edge, .97, u => flap(u, .91), 18)
        const width = buckle ? .498 : .391
        clasps.cord(k < 0 ? brass : pewter, k < 0 ? 2.17 : .82, t =>
          vamp((width + .043 * k) * root(cos(tau * t), .42), .716 + (.111 + .009 * k) * root(sin(tau * t), .51),
            8.4 + .76 * k), 48)
      }
      clasps.cord(brass, 1.76, t => vamp(0, .602 + t * .224, 9), 11)
      clasps.cord(pewter, 1.36, t => vamp(side * .394 * t, .716, 11.2 - 2 * t), 9)
      if (sea) braid(detail, vamp, .89, .103, edge, fade(edge, 1.41), 52, 2)
    }
  }
  stitch(s.f, 'Waxed welts and stitching', detail, yarn(s.f, soft ? 'cloth' : 'calf', .54))
  if (clasps.count) stitch(s.f, 'Instep fastenings', clasps, yarn(s.f, 'filigree'))
  if (give.count) stitch(s.f, 'Knocker sole', give, yarn(s.f, 'calf', .71))
}
