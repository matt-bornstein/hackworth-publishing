import { finish, stitch } from '../../amontillado/loom'
import { bell, blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { Suit } from '../../fitting/wardrobe'
import { thread } from './atelier'

const { abs, sin, cos, max, min, PI } = Math
const rounded = (x: number) => Math.sign(x) * abs(x) ** .773

// Plate 40 shows the underside, heel and laces in silhouette. The wood
// arches between a stacked heel and the ball; nails go into both flats.
export function clogs(s: Suit) {
  const { f } = s
  const upper = s.shoes = new Piece(), soles = new Piece(), trim = new Piece(), iron = new Piece()
  const bark = 0x7a4c33, welt = 0x543627, lacing = 0xb68051
  for (const side of sides) {
    const bind = side > 0 ? 'footL' : 'footR', ankle = f.p[bind]
    const at = (x: number, y: number, z: number): Pin => ({
      p: v(ankle.x + x * mm, y * mm, ankle.z + z * mm), bind,
    })
    const rocker = (z: number) => 2.3 + .0037 * max(0, z - 131) ** 2 + .004 * min(0, z + 26) ** 2
    const outline = (a: number, r = 1) => {
      const c = cos(a)
      const z = 75 + 139 * rounded(c) * r
      const girth = 66 - 14 * bell(c, -.22, .31) + 5.2 * c
      const x = r * (girth * rounded(sin(a)) + side * (3 - 6 * c))
      return { x, y: rocker(z) + 21 * ease(83, 21, z), z }
    }
    const sole = (a: number, r: number, h: number) => {
      const { x, y, z } = outline(a, r)
      return at(x, y + h * (28.4 + 1.6 * cos(a)), z)
    }
    const wood = (x: number, z: number) =>
      blend(0x976a45, 0xe9ba79, .38 + .29 * sin(x * .38 + 2.61 * sin(.025 * z)) + .12 * cos(1.61 * x))
    soles.patch(24, 24, (u, t) => {
      const { a, r } = disk(u, t), { x, z } = outline(a, r)
      return [sole(a, r, 0), wood(x, z)]
    })
    soles.patch(80, 12, (u, t) => {
      const a = tau * u, r = 1 + .031 * sin(PI * t) + .013 * sin(4 * PI * t)
      const { x, z } = outline(a, r)
      return [sole(a, r, t), fade(wood(x, z), .87 - .16 * cos(t * 6 * PI))]
    })
    const heel = (a: number, r: number, t: number) => {
      const z = -14.7 + 46.7 * r * rounded(cos(a))
      return at((side * 6 + 45 * r * rounded(sin(a))) * (1 - .06 * sin(PI * t)),
        rocker(z) + 22 * t, z)
    }
    soles.patch(16, 16, (u, t) => {
      const { a, r } = disk(u, t)
      return [heel(a, r, 0), bark]
    })
    soles.patch(64, 8, (u, t) => [heel(tau * u, 1 + .013 * cos(8 * PI * t), t),
      fade(welt, 1.19 + .32 * cos(8 * PI * t))])
    for (let n = 0; n < 8; n++) {
      iron.stud(heel(tau * n / 8, .72, 0), v(0, -1), 4.73, 0x8e7a67, 2.53)
    }
    for (let j = 0; j < 12; j++) {
      const a = tau * j / 12, z = 139 + 49 * cos(a)
      iron.stud(at(46 * sin(a), rocker(z), z), v(0, -1, .0069 * max(0, z - 131)), 5.17, 0xa89074, 2.51)
    }
    for (const h of [.077, .897]) trim.cord(welt, 2.08, t => sole(tau * t, 1.016, h), 80)
    thread(trim, 0xe7b785, 84, (t, lift) => sole(tau * t, 1.009 + lift * .01, .934), .77)

    // Moulded toe, wrinkled gussets, overlapping lappets and a high tongue.
    const vamp = (a: number, t: number, extra = 0) => {
      const { x, y, z } = outline(a)
      const fore = ease(8, 127, z), instep = mix(ease(.08, .96, t), ease(.33, .948, t), fore)
      const crown = y + 28.4 + 1.6 * cos(a), collar = 144 + 14 * cos(a) - 9 * sin(a) ** 2
      const height = mix(mix(crown, collar, t), crown + 51 * ease(.01, .46, t) +
        (collar - crown - 51) * ease(.46, 1, t), fore)
      const fold = extra + 2.7 * sin(PI * t) + 1.72 * sin(34 * t + 2.14 * sin(3 * a)) * bell(t, .62, .167)
      return at(mix(x, 54 * sin(a), instep) + fold * sin(a), height + fold * sin(PI * t),
        mix(z, 54 * cos(a), instep) + fold * cos(a))
    }
    upper.patch(64, 31, (u, t) => {
      const a = tau * u, scuff = .069 * sin(a * 17 + 7 * t) + .051 * cos(3 * a - 28 * t)
      const boot = blend(0x84543d, 0xb08f66, .58 * ease(.48, .07, t + scuff))
      return [vamp(a, t), fade(boot, .92 + .17 * cos(4 * a) + scuff)]
    })
    upper.patch(64, 5, (u, t) => {
      const pin = vamp(tau * u, 1, -28 * t)
      pin.p.y -= .017 * t
      return [pin, fade(bark, 1 - .69 * t)]
    })
    trim.cord(welt, 3.4, t => vamp(tau * t, .97, 1), 64)
    trim.cord(0xb88961, 1.68, t => vamp(PI, t, 1), 27)
    for (const k of sides) {
      const flap = (u: number, t: number, h = 0) => {
        const a = k * (.181 + 1.91 * u)
        return vamp(a, .526 + .4 * t - .18 * u, h + 3.6 + 2.3 * sin(PI * u))
      }
      upper.patch(21, 13, (u, t) => [flap(u, t), fade(bark, 1.17 + .2 * cos(t * PI))])
      upper.patch(2, 13, (u, t) => [flap(0, t, -5 * u), welt])
      trim.cord(welt, 1.41, t => flap(0, t, .3), 18)
      thread(trim, lacing, 29, (t, h) => flap(t, .03, h))
      for (let j = 0; j < 4; j++) {
        const t = .119 + j * .236
        const from = flap(.074, t, 2)
        iron.stud(from, v(k * .31, .74, .81), 4.4, 0xac824a, 2.21, true)
        if (j) {
          const to = flap(.074, t - .236, 2)
          to.p.x = 2 * ankle.x - to.p.x
          trim.cord(lacing, 2.08, u => {
            const p = from.p.clone().lerp(to.p, u)
            p.addScaledVector(v(0, 1, .64), (.012 + k * .004) * sin(PI * u))
            return { p, bind }
          }, 17, 7)
        }
      }
      const knot = vamp(k * .021, .883, 11).p
      trim.cord(lacing, 2.16, t => {
        const p = knot.clone().addScaledVector(v(k * 48 * sin(PI * t), 8 + 15 * sin(tau * t),
          sin(PI * t) * 17 + 6 * sin(2 * tau * t)), mm)
        return { p, bind }
      }, 25, 7)
      trim.cord(lacing, 1.89, t => ({ p: knot.clone().addScaledVector(v(k * .084, -.053, .037), t)
        .addScaledVector(v(.009 * k, .031, .014), sin(PI * t)), bind }), 19)
    }
  }
  stitch(f, 'Beech soles and stacked heels', soles, finish(f, 'calf')).userData.refineAs = 'Jewels'
  stitch(f, 'Knot, waxed laces and sole stitching', trim, finish(f, 'calf'))
  stitch(f, 'Hobnails and eyelets', iron, finish(f, 'filigree'))
}
