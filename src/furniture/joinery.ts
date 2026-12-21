import { brass, rosewood, satinwood, tone, type Paint } from './finishes.ts'
import { oval, pi, signs, tau, type P, type Workshop, type XY } from './workshop.ts'

const { cos, sin } = Math

/** A thumbnail, hollow, reed and cove cut into the edge of a single slab.
 * Width, depth, and the landings on both faces stay at the original marks. */
export function ogee(m: Workshop, p: Paint, center: P, [w, h, d]: P, r: number) {
  const section = [
    [-.5, .011, .64], [-.47, .006, .77], [-.4, .004, .91], [-.335, .004, .9],
    [-.31, .008, .59], [-.224, .011, .71], [-.138, .011, .8], [-.066, .009, .89],
    [.026, .003, .97], [.095, .002, 1], [.136, .003, .85], [.17, .004, .7],
    [.22, .004, .85], [.291, .0008, .96], [.341, 0, 1], [.42, .001, 1],
    [.48, .004, .98], [.5, .009, 1],
  ]
  m.mould(p, center, section.map(([v, inset, shade]) => [
    v * h, oval(w - 2 * inset, d - 2 * inset, r - inset, r < .06 ? 5 : 12), shade,
  ]))
}

/** An individually let-in piece of veneer with planed sides. The bevel is
 * less than a millimeter tall but catches a moving highlight near the rim. */
export function inlay(m: Workshop, p: Paint, y: number, thickness: number, points: XY[]) {
  let cx = 0, cz = 0, area = 0
  for (let i = 0; i < points.length; i++) {
    const [x, z] = points[i], [u, v] = points[(i + 1) % points.length]
    cx += x / points.length
    cz += z / points.length
    area += x * v - z * u
  }
  const base = points.map<XY>(([x, z]) => [x - cx, z - cz])
  if (area > 0) base.reverse()
  const shoulder = base.map<XY>(([x, z]) => [.97 * x, .97 * z])
  const top = base.map<XY>(([x, z]) => [.905 * x, .905 * z])
  m.mould(p, [cx, y, cz], [[0, base, .51], [.62 * thickness, shoulder, .87], [thickness, top]], false)
  m.face(p, [cx, y + thickness, cz], top)
}

/** A ribbon of low-relief gadroons, wrapped by arc length around a curved
 * apron. The eggs stay the same size on straight sections and end sweeps. */
export function frieze(
  m: Workshop, p: Paint, [x, y, z]: P, [w, height, d]: P, radius: number, pitch: number, depth: number,
) {
  const a = w / 2 - radius, b = d / 2 - radius
  const arc = pi * radius / 2, quarter = a + b + arc
  const repeats = 4 * Math.round(quarter / pitch)
  m.patch(p, repeats * 10, 8, (u, v) => {
    const side = Math.min(3, Math.floor(4 * u))
    const distance = (side % 2 ? side + 1 - 4 * u : 4 * u - side) * quarter
    const angle = Math.max(0, Math.min(pi / 2, (distance - a) / radius))
    const t = u * repeats + .075 * sin(v * pi)
    const hollow = (.5 + .5 * cos(tau * t)) ** 1.6
    const ridge = (.5 + .5 * cos(tau * (2 * t - v * .27))) ** 3
    const egg = sin(v * pi) * (.83 * hollow + .17 * ridge)
    const r = radius + depth * egg
    const px = Math.min(a, distance) + sin(angle) * r
    const pz = Math.min(b, quarter - distance) + cos(angle) * r
    return [x + (side < 2 ? px : -px), y + height * (v - .5), z + (side % 3 ? -pz : pz),
      .68 + .34 * egg, 4 * u * quarter, v * height * 2]
  }, true)
}

/** Quarter fans carved out of the four corners of a vertical face. */
export function spandrels(m: Workshop, [x, y, z]: P, w: number, h: number, r: number) {
  for (const sx of signs) for (const sy of signs) {
    const a = x - sx * w / 2, b = y - sy * h / 2
    m.patch(satinwood, 32, 7, (u, v) => {
      const theta = pi * .5 * u
      const rib = sin(pi * u * 8) ** 2
      const d = r * (.94 + .06 * rib) * v
      return [a + sx * d * sin(theta), b + sy * d * cos(theta),
        z + .0003 + r * .058 * rib * sin(pi * v), .57 + .42 * rib]
    }, false, sx !== sy)
    m.patch(tone(rosewood, .77), 32, 3, (u, v) => {
      const theta = pi * .5 * u
      const d = r * (.938 + .06 * sin(pi * u * 8) ** 2 + .102 * v)
      return [a + sx * d * sin(theta), b + sy * d * cos(theta), z + .0003 + .0018 * sin(pi * v)]
    }, false, sx !== sy)
    m.bead(brass, [a, b, z], [.01, .01, .0035], 12)
  }
}
