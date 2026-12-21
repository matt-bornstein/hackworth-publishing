import { CubicBezierCurve, type Vector2 } from 'three'
import type { PortraitFit, PortraitHair } from '../portrait'
import { sides } from './cut'
import { Comb, degree, mix, polar, q } from './scalp'

const { abs, cos, max, min, PI, sin } = Math

// A guide is a flattened meridian drawing, not a spline in space. Bend
// and ripple the drawing, then bed the whole stroke against the skull.
function guide(a: Vector2, b: Vector2, c: Vector2, d: Vector2, kink = 0, phase = 0) {
  const curve = new CubicBezierCurve(a, b, c, d)
  return (u: number) => {
    const pt = curve.getPoint(u)
    pt.x += kink * sin(13 * u + phase) * sin(PI * u)
    pt.y += kink * cos(10 * u + phase) * sin(PI * u)
    return pt
  }
}

// Shingled rows flowing around the ear and converging at the nape. Short
// hairs turn the other way at the points, beside the ear, not over it.
function perimeter(g: Comb, { sweep, kink = 0, silver = 0 }: PortraitHair) {
  const [depth] = g.style.loft
  const [,,, burn] = g.style.line
  for (const side of sides) {
    for (let row = 0; row < 2; row++) {
      const count = row ? 16 : 13
      for (let i = 0; i < count; i++) {
        const k = i * 13.7 + 5 * row + side, r = (i + .38 + .23 * sin(k)) / count
        const a = side * (53 + r * 127)
        const t = a + side * (sweep * (1 - r) + 3 * cos(k))
        const end = min(g.edge(t), abs(t) < 84 ? 79 : 135)
        const b = (row ? .55 : .23) * end + 4 * sin(k)
        const tip = (row ? .99 : .77) * end + 3.7 * cos(7 * k)
        const path = guide(polar(a, b), polar(a + side * 3, b + 15),
          polar(t + side * 5, tip - 12), polar(t, tip), kink, k)
        const lift = depth * (.38 + .15 * sin(k))
        const grey = silver * (1 - r) ** 2
        g.lock(path, (row ? 15 : 21) + 2 * cos(k), lift, lift * (.86 + .82 * sin(k)), .34 + grey + .18 * cos(k), 7)
        if (row) {
          const tail = polar(t - side * 4, tip + 3)
          g.lock(guide(polar(a, b + 5), polar(t, b + 15), polar(t, tip - 8), tail),
            1.35, lift + 1.4, lift * 1.25, .44 + grey + .24 * sin(k), 6)
        }
      }
    }
    for (let i = -3; i <= 3; i++) {
      const a = side * (68 + i * 1.76)
      const path = guide(polar(a - 4 * side, 64), polar(a, 74),
        polar(a + side, burn - 11), polar(side * (70 + i * 1.16), burn - i * i + 2))
      g.lock(path, i % 2 ? 4.5 : 1.2, depth * .27, .48, .24 + silver + .12 * cos(i), 6)
    }
  }
  // Stagger small roots across the edge, particularly at the two recesses.
  for (let i = -21; i <= 21; i++) {
    const a = i * 2.8 + .6 * cos(i * 17), b = g.edge(a)
    const twist = 8 * sin(a * degree) + 5 * sin(9 * i)
    g.lock(u => polar(a + twist * u, b + .72 * sin(i) - (15 + 5 * cos(i)) * u),
      1.4 + .85 * sin(6.3 * i + 2), depth * .48, .22, .18 + .17 * cos(i), 5)
  }
}

export function parting(g: Comb, bow: number, lean: number, rumple = 0) {
  const [, top] = g.style.loft
  const part = g.style.part ?? 0
  const front = Math.sqrt(max(25, g.edge(part * 1.09) ** 2 - part ** 2)) - 1
  for (const side of sides) for (let i = 0; i < 20; i++) {
    const t = i / 19, k = 4.39 * i + side
    const z = mix(front, -34, t) + 1.2 * cos(k)
    const root = g.part(z) + side * (1.4 + .67 * cos(i))
    const a = side * mix(26 + max(0, side * part * .55), 126, t)
    const tip = polar(a, min(73, g.edge(a)) - 2 + 3 * sin(k))
    const roll = (bow + rumple * sin(k)) * (1 - t) + lean * sin(PI * t)
    const path = guide(q(root, z), q(mix(root, tip.x, .34), z + roll),
      q(mix(root, tip.x, .85), mix(z, tip.y, .8) + roll * .66), tip, rumple * .34, k)
    const lift = top * (.48 + .11 * sin(k) - part * side * .008)
    g.lock(path, 14 + 3 * cos(k), lift, max(0, lift * .36 + rumple * cos(k)), .4 + .21 * cos(k), 11)
    if (i % 2 === 0) g.lock(u => path(u * .87).add(q(side * 1.3, 2 * sin(u * 6 + i))),
      1.21, lift + 1.22, lift * .8, .49 + .24 * sin(k), 9)
  }
}

export function brush(g: Comb, drift: number, wire: number, ends: number) {
  const [, top] = g.style.loft
  for (let row = 0; row < 2; row++) for (let i = -13; i <= 13; i++) {
    const s = i / 13, k = i * 15.5 + row * 7, a = 58 * s + 1.6 * sin(k)
    const start = row ? q(s * 51, 11 - 15 * s * s + 3 * sin(k)) : polar(a, g.edge(a) - 1.3)
    const flare = sin(PI * s) * 9 + drift * (1 - s * s)
    const z = (row ? -70 : -21) + 12 * s ** 2 + 5 * sin(k)
    const path = guide(start, q(start.x + flare, start.y - 16),
      q(s * 56 + flare + 3 * cos(k), z + 22), q(s * (row ? 44 : 53) + drift * .32, z), wire, k)
    const rise = top * (.48 + .16 * cos(k))
    const kick = ends * (.55 + .46 * sin(k))
    g.lock(path, 12 + 2 * cos(k), rise, kick, .35 + .19 * sin(k), 11)
    if (!row || wire > .75) {
      const tip = q(3 * sin(k), -4)
      g.lock(u => path(u).addScaledVector(tip, u * u), .93 + .36 * cos(k), rise + 1.64,
        kick + 1.9, .58 + .26 * cos(k), 10)
    }
  }
}

// Coiled, close or bristled cuts have a field of short strokes instead
// of a seam. Retain a consistent handedness around the offset cowlick.
export function whirl(g: Comb, curl: number, lean: number, spring: number) {
  const [, top] = g.style.loft
  const steps = abs(curl) > 2 ? 9 : 6
  for (let i = 0; i < 78; i++) {
    const angle = i * 137.508 + 6 * sin(i), k = i * 9.33
    const a = angle % 360 - 180, b = Math.sqrt(i / 78) * min(g.edge(a) * .92, 61)
    const start = polar(a, b)
    const flare = 1 + .27 * sin(k), kick = spring * (.6 + .4 * sin(k))
    const stroke = (u: number, offset = 0) => {
      const turn = a * degree + curl * u + lean + offset
      return q(start.x + u * flare * (14 * sin(turn) + 4 * sin(lean)),
        start.y + u * flare * (14 * cos(turn) - 5))
    }
    g.lock(stroke, 14 * flare, top * (.43 + .17 * cos(k)), kick, .42 + .22 * sin(k), steps)
    if (i % 2 && abs(curl) > 1) {
      g.lock(u => stroke(u, .23), 1.25, top * .71, kick + 1.5, .72 + .12 * sin(k), steps)
    }
  }
}

export function fitHair(f: PortraitFit, style: PortraitHair | null) {
  if (!style) {
    f.hair.removeFromParent()
    return
  }
  const g = new Comb(f, style)
  g.foundation()
  perimeter(g, style)
  style.crown(g)
  g.finish(f)
}
