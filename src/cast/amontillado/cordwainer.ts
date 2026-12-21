import type { Suit } from '../fitting/wardrobe'
import { bell, blend, disk, ease, fade, mix, Piece, sides, tau, v, type Pin } from '../fitting/pattern'
import { finish, gilt, latten, stitch } from './loom'

const { cos, sin, abs, PI, max, min, sign } = Math
const square = (x: number, power: number) => sign(x) * abs(x) ** power

/** Hand-welted court shoes. The in-curved heel and ball plant separately;
 * the instep bridges open air. The toe rolls about the solver's .131 m
 * contact line. Each buckle follows the actual arch of that side's vamp. */
export function courtShoes(s: Suit, full: boolean, civil: boolean) {
  const pair = s.shoes = new Piece(), latch = new Piece(), welt = new Piece()
  const heel = full ? .033 : .026, width = full ? .055 : .05
  const leather = full && civil ? 0x532f29 : 0x302322
  const edge = civil ? 0x76503a : 0x533a31
  const sole = full ? 0x492b27 : 0x362824
  const dusty = civil ? 0 : full ? .23 : .37
  for (const k of sides) {
    const bind = k > 0 ? 'footL' : 'footR', foot = s.f.p[bind]
    const at = (x: number, y: number, z: number): Pin => ({ p: v(foot.x + x, y, foot.z + z), bind })
    const rocker = (z: number) => 3.29 * max(z - .13, 0) ** 2 + 3.62 * min(z + .025, 0) ** 2
    const outline = (a: number, r: number) => {
      const c = cos(a), z = .071 + r * (full ? .133 : .128) * square(c, .81)
      const waist = 1 - .22 * bell(c, -.34, .39) - .21 * ease(-.72, -1, c)
      const x = width * waist * square(sin(a), full ? .79 : .95) * r - k * (.0074 * c - .0024) * r
      return { x, z, y: rocker(z) + heel * ease(.084, .023, z) }
    }
    // The rear seat tucks in halfway down, then flares at the lift.
    const stack = (a: number, r: number, t: number) => {
      const h = r * (1 - .134 * sin(PI * t) - .117 * (1 - t))
      const z = -.015 + h * .04 * square(cos(a), .69)
      return at(.0068 * k + width * .739 * square(sin(a), .66) * h, rocker(z) + t * (heel + .002), z)
    }
    pair.patch(10, 10, (u, t) => {
      const { a, r } = disk(u, t)
      return [stack(a, r, 0), fade(sole, .72)]
    })
    pair.patch(40, 10, (u, t) => {
      const n = Math.round(t * 10)
      return [stack(u * tau, n % 2 ? 1 : 1.012, t), fade(n < 2 ? sole : edge, n % 2 ? .86 : 1)]
    })
    for (const angle of [0, 1.42, -1.42, PI]) latch.stud(stack(angle, .74, 0), v(0, -1), 1.96, latten, .31)
    pair.patch(16, 16, (u, t) => {
      const { a, r } = disk(u, t), { x, y, z } = outline(a, r)
      return [at(x, y, z), fade(sole, .8 + .19 * sin(103 * z - 81 * x))]
    })
    const rim = (a: number, t: number, r = 1) => {
      const { x, y, z } = outline(a, r)
      return at(x, y + .012 * t, z)
    }
    pair.patch(64, 7, (u, t) => {
      const n = Math.round(t * 7)
      return [rim(tau * u, t, [1, 1.036, 1.037, 1.027, 1.04, 1.039, 1.016, 1][n]),
        fade(n > 4 ? edge : sole, n === 3 ? .48 : 1)]
    })
    welt.cord(edge, 1.26, u => rim(tau * u, .88, 1.017), 64)
    for (let j = 0; j < 53; j++) {
      welt.cord(j % 4 ? 0x94735c : 0x755843, .39, t => rim(tau * (j + .7 * t) / 53, .98, 1.014), 2, 4)
    }
    const vamp = (a: number, t: number, lift = 0) => {
      const { x, y, z } = outline(a, 1)
      const front = ease(-.03, .126, z), toe = ease(.08, .17, z)
      const climb = mix(ease(0, 1, t), ease(.341, 1, t), front)
      const collar = foot.y + .026 - .009 * sin(a) ** 2
      const throat = (full ? .04 : .0367) * (1 + .046 * cos(a))
      const curve = .0018 * sin(t * 47 + sin(4 * a)) * bell(t, .628, .125) * toe
      const r = lift + curve + .0017 * sin(PI * t)
      const fixed = y + .012
      const height = mix(mix(fixed, collar, t), fixed + .038 * ease(.01, .43, t) +
        (collar - fixed - .038) * ease(.45, 1, t), front)
      return at(mix(x, throat * sin(a), climb) + r * sin(a),
        height + r * sin(PI * t), mix(z, throat * cos(a), climb) + r * cos(a))
    }
    pair.patch(64, 24, (u, t) => {
      const a = u * tau, scuff = .08 * sin(9 * a + 17 * t) + .05 * cos(21 * a + 7 * t)
      const dirt = dusty * ease(.55, .01, t + scuff) * (.56 + .35 * cos(12 * a + t))
      return [vamp(a, t), blend(fade(leather, .89 + scuff), 0x836449, dirt)]
    })
    pair.patch(64, 4, (u, t) => {
      const shoe = vamp(u * tau, 1, -.017 * t)
      shoe.p.y -= .008 * t * t
      return [shoe, fade(leather, .84 - .31 * t)]
    })
    welt.cord(edge, 1.35, u => vamp(tau * u, 1, -.001), 64)
    welt.cord(edge, .94, t => vamp(PI, t, .0008), 26)
    for (const side of sides) {
      const flap = (u: number, t: number) => vamp(side * (1.31 - 1.38 * u), .553 + t * .25 + .052 * u,
        .0027 + .0017 * sin(PI * u) + .0014 * sin(PI * t) + .001 * side)
      pair.patch(19, 8, (u, t) => [flap(u, t), fade(leather, 1 + .17 * sin(PI * t))])
      for (const t of [0, 1]) welt.cord(edge, .85, u => flap(u, t), 20, 5)
    }
    const buckle = (a: number, size: number) =>
      vamp(.53 * size * square(sin(a), .45), .713 + .108 * size * square(cos(a), .49), .0086)
    for (const [scale, r, metal] of [[1, 2.36, latten], [.834, 1.28, gilt]]) {
      latch.cord(metal, r, u => buckle(u * tau, scale), 40, 7)
    }
    for (let j = 0; j < 18; j++) {
      const a = tau * (j + .5) / 18
      latch.stud(buckle(a, .972), v(.33 * sin(a), 1, .62), 1.69, gilt, 2.6)
    }
    latch.cord(latten, 1.9, t => vamp(0, .606 + .213 * t, .008), 11)
    latch.cord(gilt, 1.85, t => vamp(-.534 * k * t, .709, .009 + .0015 * sin(PI * t)), 14)
    // Small diagonal scrapes across the toe, never across the buckle.
    for (let j = 0; j < 9; j++) {
      const a = .51 * sin(j * 5 + k)
      welt.cord(fade(edge, .64), .31, t =>
        vamp(a + .061 * t, min(.43, .17 + .026 * j) + .038 * t, .00028), 4, 4)
    }
  }
  stitch(s.f, 'Chased shoe buckles and heel tacks', latch, finish(s.f, 'filigree'))
  stitch(s.f, 'Waxed welt and scuffs', welt, finish(s.f, 'calf', .61))
}
