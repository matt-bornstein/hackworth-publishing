import type { Suit } from '../fitting/wardrobe'
import { blend, colour, ease, fade, mix, Piece, sides, tau, v, type Dye, type Field, type Pin } from '../fitting/pattern'
import { band, button, buttons, inset, tie, welt, type Edge } from '../fitting/seams'

const { sin, cos, PI, abs } = Math
export const ivory = 0xeee7d2, gold = 0xcf9c56, onyx = 0x241d24, pewter = 0xbab4a4

/** Two independently cut tails, each with its own turned-in lining,
 * allowance at the centre-back vent and articulated outer pleat. Use
 * the same field as the jacket for the hip → thigh weighting. */
export function tails(s: Suit, dye: Dye, drop: number, spread: number, twist = 0) {
  const { body, coat } = s
  for (const k of sides) {
    const tail: Field = (a, h, lift = 0) => {
      const t = ease(.08, -drop, h)
      const flare = 11 * cos(11 * a + 3 * h) + 4 * sin(a * 24)
      const pin = body(a, h, lift + t * (16 + flare))
      pin.p.z -= t * (.036 + .009 * sin(a * 3 + 4 * h))
      pin.p.x += t * (.013 * k + twist * .001)
      return pin
    }
    const left: Edge = [[PI + k * .103, -drop], [PI + k * .036, -.432 * drop],
      [PI + k * .008, .042], [PI + k * .018, .178]]
    const right: Edge = [[PI + k * spread, -.962 * drop], [PI + k * spread * 1.138, -.453 * drop],
      [PI + k * 1.486, .018], [PI + k * .833, .179]]
    inset(coat, tail, dye, left, right, 4, 16, 22, 1.7)
    welt(coat, tail, fade(dye, 1.46), left, 1.7, 5, 24)
    welt(coat, tail, fade(dye, .65), [left[0], right[0]], 2.12, 5)
    button(coat, body, PI + k * .436, .173, onyx, 9, 8)
  }
}

// A separate low V of figured silk, pleated linen, steep peaked lapels,
// collar points, and shirt studs. Angles are on this jacket, so the
// waistcoat of the mayor curves round his chest and substantial middle.
export function fronts(s: Suit, lapel: Dye, vest: Dye, linen: Dye, opening: number, width: number) {
  const { coat, body } = s
  const edge = (k: number): Edge => [[.177 * k, .031], [.42 * k, .233], [.374 * k, .571],
    [width * .439 * k, .786], [.856 * k, .969]]
  inset(coat, body, (a, h) => fade(vest, .94 + .119 * cos(24 * a - h * 6) ** 3 * sin(74 * h)),
    edge(-1), edge(1), 4.9, 16, 28, 2)
  const line = (k: number): Edge => [[k * .017, opening], [k * .201 * width, .71],
    [k * .287 * width, .818], [k * .695, .997]]
  inset(coat, body, linen, line(-1), line(1), 10.1, 11, 14)
  for (const k of sides) {
    const peak: Edge = [[k * .441, .06], [k * .553, .382], [k * .831 * width, .738],
      [k * .983 * width, .84], [k * .721 * width, .813], [k * 1.195, .979]]
    const inner = edge(k)
    inset(coat, body, lapel, k > 0 ? inner : peak, k < 0 ? inner : peak, 9, 9, 30, 7)
    welt(coat, body, fade(lapel, .54), peak, 1.62, 9, 30)
    welt(coat, body, fade(vest, 1.52), line(k), 1.57, 11, 18)
    for (let i = 1; i <= 3; i++) {
      const a = .049 * i * width * k
      welt(coat, body, fade(linen, .86), [[a, opening + .049 * i], [a * 1.62, .891]], 1.72, 14)
    }
    inset(coat, body, fade(linen, 1.04), [[k * .319, .846], [k * .069, .926], [k * .16, .998]],
      [[k * .35, .838], [k * .617, .901], [k * .83, .997]], 16, 8, 10)
  }
  buttons(s, .004, .186, opening - .036, 4, blend(vest, gold, .335), 6.1, 11)
  buttons(s, 0, opening + .033, .81, 3, pewter, 4.26, 14)
}

/** A fan-pleated hand-tied bow sitting in front of the linen points.
 * Each wing folds towards the neck and returns to the central knot. */
export function bow(s: Suit, dye: Dye, span: number, height: number, tilt = 0) {
  const { body, coat } = s
  const wing = (k: number, u: number, t: number): Pin => {
    const a = k * (.052 + span * sin(PI * u)), w = 2 * t - 1
    const width = mix(.012, height, sin(PI * u))
    const h = .903 + width * w + tilt * a + .006 * cos(t * 6 + k)
    const fold = cos(PI * (w * 1.43 + .07 * sin(u * 11)))
    return body(a, h, 24 + 11 * sin(u * tau) + 5 * fold + 4 * sin(PI * t))
  }
  for (const k of sides) {
    coat.patch(22, 10, (u, t) => [wing(k, u, t), fade(dye, .93 + .089 * sin(8 * u) - .219 * cos(11 * t))])
    for (const t of [0, 1]) coat.cord(fade(dye, 1.38), 1.33, u => wing(k, u, t), 24)
  }
  inset(coat, body, dye, [[-.077, .88], [-.103, .921], [-.124, .94]],
    [[.103, .88], [.092, .921], [.12, .94]], 34, 10, 8, 7)
}

export function collars(s: Suit, neck: Dye, kind: 'bow' | 'cravat' | 'scarf', width: number, tilt = 0) {
  const { body, coat } = s
  if (kind === 'bow') return bow(s, neck, width, .041, tilt)
  if (kind === 'cravat') {
    tie(s, neck, .522, width, tilt)
    for (const k of sides) welt(coat, body, fade(neck, 1.53),
      [[tilt + .81 * k * width, .564], [k * width * .38, .781], [k * width * .41, .881]], 1.44, 19)
    button(s.metal, body, 0, .798, gold, 5.8, 21)
    return
  }
  // A softer, loosely crossed stock; mouth and throat remain clear
  // when the chin comes down over the high collar.
  for (const k of sides) {
    const a = .249 * k
    inset(coat, body, neck, [[a - .068, .628], [-.187, .793 + k * tilt], [-a - .32, .966]],
      [[a + .087, .613], [.224, .797], [-a + .187, .972]], 14 + k * 4, 8, 17, 8)
  }
  button(s.metal, body, 0, .787, ivory, 9, 24)
}

/** The sleeve and its lining meet at the cuff; no separate rigid rings
 * floating behind the elbow. */
export function linenCuffs(s: Suit, dye: Dye, link: Dye, depth = .063) {
  for (const { at, side } of s.arms) {
    band(s.coat, at, .998 - depth, .998, dye, 2.6, 32)
    band(s.coat, at, .94 - depth, .998 - depth, fade(colour(s.top.dye, 0, .6), .72), 2, 32)
    button(s.metal, at, -.93 * side, .983 - depth * .39, link, 4.96, 6)
    for (const t of [.839, .867, .895]) button(s.coat, at, -1.81 * side, t, onyx, 4.46, 4)
  }
}

/** Slender, alternating links. Each ring receives the bind weights at
 * its own point on the catenary, so the bow follows a turning waist. */
export function chain(s: Suit, from: number, to: number, h: number, sag: number, metal = gold, count = 23) {
  const links = new Piece()
  for (let j = 0; j < count; j++) {
    const t = j / (count - 1), a = mix(from, to, t)
    const level = h - sag * sin(PI * t)
    const pin = s.body(a, level, 22)
    const x = v(cos(a), -cos(t * PI) * sag * 8, -sin(a)).normalize()
    const z = v(sin(a), 0, cos(a))
    const axis = z.clone().cross(x).normalize().lerp(z, j % 2 ? .93 : .1).normalize()
    links.cord(metal, 1.14, u => ({
      p: pin.p.clone().addScaledVector(x, .0061 * cos(u * tau)).addScaledVector(axis, .0042 * sin(u * tau)),
      bind: pin.bind,
    }), 12, 5)
  }
  for (const a of [from, to]) button(links, s.body, a, h, metal, 4.6, 21)
  s.f.stitch('The watch chain', links, { metalness: .8, roughness: .32 })
}

export function braid(s: Suit, colour: Dye) {
  for (const { at } of s.legs) {
    for (const k of sides) s.trousers.cord(colour, 1.69,
      t => at(PI / 2 + k * .037, .02 + .779 * t, 2.1), 42)
  }
}

export function foldedSquare(s: Suit, dye: Dye, a: number, h: number) {
  s.coat.patch(17, 8, (u, t) => {
    const point = 1 - abs(2 * (3 * u % 1) - 1)
    return [s.body(a + (u - .5) * .397, h + t * (.017 + .063 * point), 4 + 2.2 * sin(t * 6 + u * 23)),
      fade(dye, .78 + .14 * t + .09 * sin(19 * u))]
  })
  welt(s.coat, s.body, onyx, [[a - .249, h - .008], [a + .249, h + .012]], 4.3, 8)
}
