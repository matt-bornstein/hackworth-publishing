import { stitch } from '../../amontillado/loom'
import { blend, disk, fade, mix, Piece, sides, tau, v, type Dye, type Field } from '../../fitting/pattern'
import { button, inset, welt } from '../../fitting/seams'
import type { Suit } from '../../fitting/wardrobe'
import { bead, brass, braid, flax, garment, milk, needle, pewter, yarn } from './atelier'

const { cos, sin, PI } = Math

// Three-strand hawser: the strands twist about a common centre, turn
// under the outer loop, and go through the serving at the shoulder.
export function coil(s: Suit, great: boolean) {
  const cable = new Piece(), tape = new Piece()
  const side = great ? 1 : -1, n = great ? 6 : 4
  const around = (t: number, row: number, u: number) => {
    const a = tau * t, spin = 36 * a + u
    const x = side * (.91 + .35 * sin(a)) + .017 * sin(spin)
    const h = .596 + .271 * cos(a) + .021 * row - .044 * sin(a)
    return s.body(x, h, 29.4 + 2.22 * cos(spin) + 4.7 * sin(a + row))
  }
  for (let j = 0; j < n; j++) for (let k = 0; k < 3; k++) {
    cable.cord(k === 1 ? 0xac8756 : flax, 2.49, t => around(t, j, k * tau / 3), 279, 5)
  }
  for (const t of [.22, .693]) {
    const pin = around(t, 0, 0)
    for (let i = 0; i < 5; i++) tape.cord(i % 2 ? 0x845536 : 0x503020, 1.61, u => {
      const q = pin.p.clone()
      const x = i * .0032 - .0064
      q.y += n * .0057 * (1.09 + 1.16 * cos(tau * u))
      q.x += x + side * .012 * sin(tau * u)
      q.z += .016 * sin(tau * u) - side * .87 * x
      return { p: q, bind: pin.bind }
    }, 24)
  }
  garment(s, 'Spliced three-strand coil', cable, yarn(s.f, 'cloth', .87))
  garment(s, 'Waxed serving', tape, yarn(s.f, 'calf', .47))
}

export function bandolier(s: Suit, hide: Dye, border: Dye, side: number, width: number) {
  const strip = new Piece(), fasten = new Piece()
  const edge: Field = (u, t, rise = 0) => {
    const front = mix(-1.178, .964, t) + .079 * sin(t * tau)
    return s.body(side * front + u * width, mix(.248, .909, t) - side * u * .033, 16 + rise + 2.6 * cos(PI * u))
  }
  strip.patch(19, 54, (u, t) => [edge(2 * u - 1, t), fade(hide, .86 + .09 * sin(17 * u + 2.34 * t))])
  for (const k of sides) {
    strip.patch(2, 54, (u, t) => [edge(k, t, -u * 14), fade(hide, .62)])
    strip.cord(border, 2.18, t => edge(k, t), 54)
    needle(strip, flax, 82, (u, d) => edge(.836 * k, u, d))
    fasten.cord(brass, 2.2, u => edge(.89 * k, .65 + .13 * u, 3.72), 14)
    fasten.cord(brass, 2.64, u => edge(1.78 * (u - .5), .713 + k * .065, 4.6), 21)
  }
  fasten.cord(pewter, 1.57, t => edge(0, .643 + .091 * t, 5.87), 13)
  for (let j = 0; j < 6; j++) {
    const t = .21 + j * .061, pin = edge(0, t, .77)
    fasten.stud(pin, edge(0, t, 3).p.sub(pin.p), 4.17, brass, 1.63, true)
  }
  garment(s, 'Shoulder belt', strip, yarn(s.f, 'calf', .52), 'Fabric')
  garment(s, 'Sliding tongue and grommets', fasten, yarn(s.f, 'filigree'), 'Jewels')
}

export function dial(s: Suit, watch: boolean) {
  const mount = new Piece(), glass = new Piece(), wire = new Piece()
  const a = watch ? .622 : -.82, h = watch ? .329 : .536
  const pin = s.body(a, h, 27)
  const n = v(sin(a), .17, cos(a)).normalize(), axis = v(cos(a), 0, -sin(a)), up = n.clone().cross(axis)
  const at = (x: number, y: number, depth = 0) => ({
    p: pin.p.clone().addScaledVector(axis, .001 * x).addScaledVector(up, .001 * y).addScaledVector(n, .001 * depth),
    bind: pin.bind,
  })
  const radius = watch ? 24.67 : 31.74
  const rim = (u: number, r: number, depth: number) => at(radius * r * sin(tau * u), radius * r * cos(tau * u), depth)
  mount.patch(72, 12, (u, t) => {
    const wave = 1 + .04 * cos(14 * t) + .014 * sin(64 * tau * u)
    return [rim(u, wave, -7.36 + 11.31 * t), t > .73 ? brass : 0x755234]
  })
  for (const [size, depth] of [[.91, 4.19], [1.021, 3.84], [1.048, -6.7]]) {
    mount.cord(brass, 1.21, t => rim(t, size, depth), 53, 6)
  }
  mount.patch(18, 18, (u, t) => {
    const { r, a } = disk(u, t)
    return [rim(a / tau, r * .991, 2.1), watch ? 0xe7d2a8 : 0x8a5737]
  })
  for (let i = 0; i < 60; i++) {
    const t = i / 60
    mount.cord(0x42251b, i % 5 ? .26 : .73, u => rim(t, mix(i % 5 ? .75 : .62, .86, u), 2.67), 3, 4)
  }
  if (watch) {
    mount.cord(0x30262b, .77, u => rim(.34, .52 * u, 2.91), 9)
    mount.cord(0x30262b, .56, u => rim(.927, .79 * u, 3.27), 13)
  } else for (let i = 0; i < 8; i++) {
    mount.patch(4, 13, (u, t) => [rim(.027 + i / 8 + (u - .5) * .071 * (1 - .92 * t), .11 + .54 * t, 2.66),
      u < .6 ? 0xd6c7ad : 0x2a2a2c])
  }
  mount.stud(at(0, 0, 3.11), n, 2.35, brass, .79)
  glass.patch(21, 21, (u, t) => {
    const { r, a } = disk(u, t)
    return [rim(a / tau, .957 * r, 4.34 + 2.92 * (1 - r * r)), 0xd5e0d4]
  })
  wire.cord(brass, 1.18, t => at(5.7 * cos(tau * t), radius + 4.41 + 5.74 * sin(tau * t), -2), 28)
  for (let j = 0; j < 23; j++) {
    const u = j / 22
    wire.cord(brass, .94, t => {
      const h0 = h + .072 + u * .197
      const p = s.body(a * (1 - u * .49), h0, 21)
      p.p.x += .0043 * cos(tau * t)
      p.p.y += .0047 * sin(tau * t)
      p.p.z += j % 2 ? .0037 * cos(tau * t) : 0
      return p
    }, 13, 5)
  }
  garment(s, watch ? 'Pocket watch' : 'Bearing compass', mount, yarn(s.f, 'filigree'), 'Jewels')
  garment(s, 'Keeper chain', wire, yarn(s.f, 'filigree'))
  const lens = garment(s, 'Domed instrument glass', glass, {
    transparent: true, depthWrite: false, opacity: .117, clearcoat: 1, clearcoatRoughness: .14,
    roughness: .23, ior: 1.51, specularIntensity: .47,
  })
  lens.castShadow = false
}

// The quartermaster's book, or a former school usher's pen case. Cover,
// individual page edges, a pierced strap and a projecting pencil with its
// own grain, sharpened facets and lead, all riding on the same breast.
export function tally(s: Suit, book: boolean) {
  const pages = new Piece(), cover = new Piece(), studs = new Piece()
  const a = book ? .847 : .747, size = book ? .291 : .134
  const at: Field = (x, y, lift = 0) => s.body(a + size * x, .48 + .273 * y + .031 * x, 14 + lift)
  inset(cover, at, 0x5e3822, [[-1, 0], [-1, .728]], [[1, 0], [1, .728]], 15, 19, 18, 3, 'mouth')
  for (const side of sides) {
    cover.cord(0x865938, 2.14, t => at(side, .728 * t, 14), 23)
    needle(cover, flax, 23, (u, d) => at(.91 * side, u * .71, d + 16.3))
    button(studs, at, .9 * side, .116, brass, 3.2, 17)
  }
  if (book) {
    for (let j = 0; j < 11; j++) {
      const depth = 2 + j * .79
      pages.patch(16, 5, (u, t) => [at(.74 - 1.54 * u, .669 + t * .167, depth),
        fade(milk, .68 + .17 * cos(j * 7 + u))])
      pages.cord(j % 2 ? milk : flax, .48, u => at(.74 - 1.54 * u, .838, depth), 17, 4)
    }
    cover.cord(0x61321e, 1.61, u => at(.74 - 1.54 * u, .838, 11), 17)
  }
  const pencil = (t: number, u: number) => {
    const r = .00404 * mix(1, .184, Math.max(0, (t - .76) / .24))
    const pin = at(book ? .82 : -.34 + .27 * t, .623 + .449 * t, 7.4)
    pin.p.add(v(r * sin(u), 0, r * cos(u)))
    return pin
  }
  cover.patch(8, 30, (u, t) => [pencil(t, tau * u), t > .934 ? 0x332e2b : t > .76 ? 0xdbae6f : 0x9e5231])
  if (!book) {
    pages.cord(milk, 1.5, t => at(.43, .67 + t * .424, 9), 19)
    for (const k of sides) for (let j = 0; j < 23; j++) pages.cord(milk, .61, t =>
      at(.43 + k * .46 * t * sin(PI * j / 23), .799 + j * .012 + .081 * t, 9), 6, 4)
  }
  stitch(s.f, book ? 'Logbook and pencil' : 'Quill case', cover, yarn(s.f, 'calf', .55))
  stitch(s.f, book ? 'Folded leaves' : 'White quill', pages, yarn(s.f, 'cloth', .82))
  stitch(s.f, 'Case rivets', studs, yarn(s.f, 'filigree'))
}

// Noodler needs a turned gauntlet that does not corkscrew to a point when
// the hand turns inside it. Let the forearm carry the flared opening.
export function gauntlets(s: Suit, leather: Dye, binding: Dye) {
  const gloves = new Piece(), latch = new Piece()
  for (const { at, side } of s.arms) {
    const closure: Field = (a, h, lift = 0) => {
      const pin = at(a, h, lift + 7.6 + 8.4 * (h - .72) / .26)
      pin.bind = 'twist' + (side > 0 ? 'L' : 'R')
      return pin
    }
    gloves.patch(49, 21, (u, t) => [closure(u * tau, .722 + .279 * t), fade(leather, .89 + .14 * sin(17 * t))])
    for (const h of [.724, .981]) braid(gloves, closure, h, .024, binding, fade(binding, 1.91), 44, 2.13)
    for (const k of sides) {
      const a = -side * .49 + k * .21
      welt(gloves, closure, binding, [[a, .735], [a, 1]], 2.28, 3.61, 31)
      for (let j = 0; j < 6; j++) {
        const h = .773 + .034 * j
        button(latch, closure, a, h, pewter, 3.44, 4.1)
        gloves.cord(flax, 1.41, u => closure(a - k * .42 * u, h + .033 * u, 5 + (3.2 + k * 1.64) * sin(PI * u)), 11)
      }
    }
  }
  stitch(s.f, 'Turned gauntlets', gloves, yarn(s.f, 'calf', .63))
  stitch(s.f, 'Gauntlet hooks', latch, yarn(s.f, 'filigree'))
}

export function patches(s: Suit, facing: Dye, shade: Dye, small: boolean) {
  const suede = new Piece()
  for (const { at, side } of s.arms) {
    const centre = side * PI
    const patch = (a: number, r: number, rise = 0) =>
      at(centre + (small ? .773 : 1.034) * sin(a) * r, .549 + .127 * cos(a) * r, rise + 4.4)
    suede.patch(16, 16, (u, t) => {
      const { a, r } = disk(u, t)
      return [patch(a, r), blend(facing, shade, .146 + .129 * cos(7 * a) * r)]
    })
    suede.cord(shade, 1.81, t => patch(tau * t, 1), 52)
    needle(suede, flax, 38, (u, d) => patch(u * tau, .91, d))
    for (const k of sides) for (let j = 0; j < 8; j++) {
      const a = j * .166 + .97
      bead(suede, patch(a * k, .814, 1), v(1.6, 1.91, 1.43), 0xb58550, 4)
    }
  }
  stitch(s.f, 'Double-weight elbow guards', suede, yarn(s.f, 'calf', .61))
}
