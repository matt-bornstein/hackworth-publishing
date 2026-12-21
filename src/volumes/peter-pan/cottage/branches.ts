import { tone, type Paint } from '../../../furniture/finishes'
import { mix, pi, sequence, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { dye, heartwood, osier, sap, zero } from './joinery'

const { atan2, ceil, cos, hypot, max, round, sin } = Math
const scarlet = [0xe94b39, 0xde4a33, 0xff624a, 0xb8322e, 0xff8153, 0xfa563b].map(dye)
const fissure = dye(0x552220)

/**
 * A branch runs along local X; the bark scan runs up V. The alternating
 * bows pass in front of and behind the actual pegs, not beside them. The
 * same centre line locates the wet scars, pruned buds and end-grain discs.
 */
export function stick(m: Workshop, colour: Paint, a: P, b: P, r: number, seed: number, weave = 0) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]
  const length = hypot(dx, dy, dz), rng = random(seed)
  const phase = rng() * tau, twist = .55 + rng() * .64
  const rings = max(6, ceil(length / .076), Math.abs(weave) * 7)
  const facets = r < .023 ? 9 : r < .039 ? 13 : 19
  const wave = (t: number) => sin(pi * t)
  const y = (t: number) => r * wave(t) * (.13 * sin(11 * t + phase) + .046 * sin(28 * t + twist))
  const z = (t: number) => weave ? Math.sign(weave) * .042 * cos(pi * weave * t)
    : r * wave(t) * (.185 * cos(8 * t + phase) + .049 * sin(27 * t))
  const radius = (t: number, theta: number) => r * (1.046 - .086 * t +
    .037 * sin(13 * t + twist) + .026 * cos(7 * theta + phase + 8 * t) + .021 * sin(theta * 3 + twist))
  const point = (t: number, theta: number, lift = 0): P => {
    const width = radius(t, theta) + lift
    return [length * t, y(t) + width * cos(theta), z(t) + width * sin(theta)]
  }
  m.at(a, [0, -atan2(dz, dx), atan2(dy, hypot(dx, dz))], () => {
    m.patch(colour, facets, rings, (u, t) => {
      const theta = u * tau
      const light = .87 + .091 * cos(theta) + .08 * sin(7 * theta + phase + 8 * t)
      return [...point(t, theta), light, tau * r * u + phase, length * t + twist]
    }, true)
    for (const t of [0, 1]) {
      m.patch(heartwood, facets, 2, (u, f) => {
        const theta = u * tau, w = f * radius(t, theta)
        const py = w * cos(theta), pz = w * sin(theta)
        return [length * t, y(t) + py, z(t) + pz, .68 + .29 * sin(pi * f), py, pz]
      }, true, t === 1)
      if (r > .042) m.at([t * length, y(t), z(t)], [0, 0, (t ? -1 : 1) * pi / 2], () => {
        for (const w of [.32, .53, .64, .87]) m.hoop(osier, zero, r * w, .00081, facets, 5)
        m.rod(fissure, [0, 0, r * .84], [r * .29, 0, -r * .41], .001, .00047)
      })
    }
    if (length < .23) return
    for (let i = 0; i < ceil(length * 1.74); i++) {
      const t = .07 + rng() * .79, theta = (rng() > .27 ? 1 : -1) * (.75 + 1.51 * rng())
      const k = rng() > .65 ? fissure : osier
      m.tube(k, sequence(8, j => point(t + .018 * j, theta + .073 * sin(2 * j), -.0005)),
        [.0007, r * .104, .0007], 5)
      const at = point(t, theta, -.002)
      m.bead(colour, at, [r * .56, r * .29, r * .47], 8, 5)
      m.bead(heartwood, point(t, theta, r * .29), [r * .29, r * .18, r * .21])
      if (!weave || rng() < .59) continue
      const p = point(t, theta, r * .38)
      const bottom: P = [p[0] + .002, p[1] - .018 - .026 * rng(), p[2]]
      m.tube(sap, [p, [p[0] + .005, p[1] - .011, p[2]], bottom], [.0053, .0025, .0037], 8, 7)
      m.bead(sap, bottom, [.0048, .0078, .0048], 9, 5)
    }
  })
}

/** Six rods to a hurdle. The colours turn over with the weave, so the
 * interiors show a different pattern from the front of the same work. */
export function hurdle(m: Workshop, left: number, right: number, y: number, z: number, seed: number) {
  const span = right - left, n = max(1, round(span / .147)), rng = random(seed)
  for (let j = 0; j < 6; j++) {
    const h = y + (j - 2.5) * .061
    const tint = scarlet[Math.floor(rng() * scarlet.length)]
    stick(m, tint, [left, h, z], [right, h, z], .0286 + rng() * .0018, seed + j * 71279, j % 2 ? n : -n)
  }
  for (let j = 1; j < n; j++) {
    const x = mix(left, right, j / n)
    m.tube(tone(osier, .73 + rng() * .26), [
      [x, y - .185, z], [x + .002, y, z], [x, y + .185, z],
    ], [.012, .0108, .0096], 9, 6)
  }
}
