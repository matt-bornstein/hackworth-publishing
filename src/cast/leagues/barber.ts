import { CatmullRomCurve3 } from 'three'
import { brush, parting, whirl, type Comb, type PortraitFit, type PortraitHair } from '../portrait'
import { degree, direction, measure, polar, q, stations } from '../fitting/scalp'
import { Cut, sides, v } from '../fitting/cut'
import { blend, ease, fade, mix } from '../fitting/pattern'

const { abs, cos, sin, PI } = Math
type Line = PortraitHair['line']
type Loft = PortraitHair['loft']
type Dye = PortraitHair['dye']

// Each row is a drawing over the finished head; the angles, including the
// angular lengths of the sideburns, are not offsets from a stock hair mesh.
export function part(dye: Dye, line: Line, loft: Loft, seam: number, bow: number, lean: number,
  rumple = 0, silver = 0): PortraitHair {
  return { dye, line, loft, part: seam, sweep: 11 + lean * .51, kink: rumple * .39, silver,
    crown: g => parting(g, bow, lean, rumple) }
}
export function rake(dye: Dye, line: Line, loft: Loft, drift: number, bend: number,
  ends: number, silver = 0): PortraitHair {
  return { dye, line, loft, sweep: 17 + abs(drift) * .49, kink: bend, silver,
    crown: g => brush(g, drift, bend, ends) }
}
export function curl(dye: Dye, line: Line, loft: Loft, coil: number, wind: number,
  ends: number, silver = 0): PortraitHair {
  return { dye, line, loft, sweep: 5 + wind * 5, kink: abs(coil) * .6, silver,
    crown: g => whirl(g, coil, wind, ends) }
}

type Fall = 'ribbon' | 'peruke' | 'knot' | 'plait' | 'surf' | 'streak' | 'forelock'

// Ropes of hair travel from the scalp over the occiput, then collect, coil
// or spill behind the ear. The first vertex of every section is a skin hit.
function tresses(g: Comb, fall: Fall, length: number, bias: number) {
  const long = fall === 'peruke', knot = fall === 'knot', plait = fall === 'plait'
  const count = long ? 24 : 16
  for (let i = 0; i < count; i++) {
    const s = 2 * (i + .5) / count - 1, phase = s * PI
    const angle = 180 - s * (long ? 118 : 81)
    const face = direction(angle, 76)
    const r = g.radius(face) / g.mm
    const width = long ? 17 : 12
    const tip = length + 5 * sin(phase * 3)
    // The free tail curves away from the jacket collar. On the bound
    // queues the gathering point is common, not sixteen independent tails.
    const path = stations(22, t => {
      const take = ease(.06, .35, t), u = ease(.29, 1, t)
      const root = direction(angle, 57 + 41 * t)
      const gather = long ? .04 : ease(.26, .61, t)
      const w = (r + width) * face.x
      const x = mix(w, bias + s * 16, gather) + (long ? 10 * sin(21 * t + phase) :
        plait ? 12 * sin(26 * t + 2 * phase) : sin(phase) * 3) + u * bias
      const z = mix((r + width) * face.z, -139, gather) - (long ? 33 * u :
        8 * cos(phase) + (plait ? 7 * cos(26 * t + 2 * phase) : 0))
      const turn = knot ? 2 * PI * u : 0
      const point = v(x + 14 * sin(turn), 26 - tip * (knot ? .75 * u - .29 * sin(turn) : u),
        z - 32 * (1 - cos(turn))).multiplyScalar(g.mm).add(g.center)
      return g.at(root, mix(-.5, 12, ease(0, .14, t))).lerp(point, take)
    })
    const curve = new CatmullRomCurve3(path)
    const { normals } = curve.computeFrenetFrames(22, false)
    g.sheet(22, 5, tip + 68, width, (t, b, j) => {
      const k = b * 2 - 1, ridge = 1 - k * k
      const turn = angle * degree + .4 * sin(6 * t + i)
      const right = v(cos(turn), 0, -sin(turn))
      const p = path[j].clone().addScaledVector(right, k * width * (1 - .88 * t ** 4) * g.mm)
      p.addScaledVector(normals[j], g.mm * (ridge * 6 + 2 * cos(t * 23 + i)) * ease(0, .23, t))
      if (!j) {
        const d = p.sub(g.center).normalize()
        p.copy(g.at(d, -.48))
      }
      return [p, g.pigment(.21 + .32 * ridge + .139 * sin(5 * phase + b + t * 12))]
    })
  }
}

export function dressed(style: PortraitHair, fall: Fall, length: number, bias: number): PortraitHair {
  return { ...style, crown(g) {
    style.crown(g)
    if (fall === 'forelock' || fall === 'streak' || fall === 'surf') {
      const locks = fall === 'streak' ? 7 : fall === 'surf' ? 17 : 9
      for (let i = 0; i < locks; i++) {
        const x = (i - (locks - 1) / 2) * (fall === 'surf' ? 5 : 2)
        const strand = (t: number) => {
          if (fall === 'surf') return polar(x + bias * t + 3 * sin(5 * t + i), 19 + (length + 3 * cos(i)) * t)
          return q(bias + x - 21 * t + 12 * sin(t * PI), 16 + t * length + sin(PI * t) * (5 + x / 2))
        }
        g.lock(strand, i % 3 ? 7.6 : 1.32, 6.8, 1 + 3 * cos(i) ** 2,
          (fall === 'streak' ? .84 : .39) + .141 * sin(i), 12)
      }
    } else tresses(g, fall, length, bias)
  } }
}

// Reach beyond the beard on the reference mesh and grow each new lock from
// a measured cheek. The whiskers curve around the *new* speaking aperture.
export type Beard = [shape: 'brush' | 'chops' | 'fork' | 'fan' | 'spade' | 'curl', drop: number,
  turn: number, silver?: number]

export function whiskers(f: PortraitFit, name: string, dye: Dye, [cut, drop, turn, grey = 0]: Beard) {
  const { head, lips, eyeL } = f.p
  const center = v(0, lips.y + .009, head.z)
  const skin = measure(f.face.geometry, center)
  const hair = new Cut()
  const seed = (angle: number, mm: number, out = -.6) => {
    const d = v(sin(angle), mm / 100, cos(angle)).normalize()
    return d.multiplyScalar(skin(d) + out * .001).add(center)
  }
  const pigment = (j: number, tint: number) =>
    blend(blend(...dye, .22 + .12 * cos(11 * j) + tint), 0xe4ddd2, grey * (.45 + .32 * sin(j * 17)))
  const long = cut !== 'brush' && cut !== 'curl'
  for (const k of sides) {
    // Double, parted moustache. Keep the centre gap open under the nose.
    for (let j = 0; j < 13; j++) {
      const high = 1.7 + j * .78
      const edge = .345 + .081 * (turn > 0 ? 1 : 0) + j * .003
      const line = stations(12, t => {
        const a = k * mix(.018 + j * .005, edge, t)
        const h = high - (cut === 'brush' ? drop : 9) * t ** 2 + turn * t ** 4
        const p = seed(a, h, mix(-1, 5 + 2 * sin(PI * t), ease(0, .31, t)))
        p.x += .001 * k * (cut === 'curl' ? 17 : 8) * sin(PI * t / 2) ** 5
        return p
      })
      hair.tube(pigment(j, .04), 'head', t => (.00032 + (j % 4 ? .0021 : .0007) * (1 - t * t)), line, 12, 5)
    }
    if (!long) continue
    const n = cut === 'chops' ? 12 : 28
    for (let i = 0; i < n; i++) {
      const t = (i + .34) / 28
      const a = k * (1.31 - 1.33 * t)
      const edge = 62 * ease(.52, .11, t) - 27 + 4 * sin(12 * t)
      const roots = seed(a, edge)
      const jaw = seed(a, -31 - 12 * t, 6)
      const length = .001 * drop * (cut === 'chops' ? 1 - .45 * t : .43 + .57 * t)
      const tip = jaw.clone()
      tip.y = lips.y - .041 - length + .0039 * sin(i * 4) + (cut === 'fork' ? .018 * t ** 9 : 0)
      tip.x *= cut === 'fan' ? 1.08 : cut === 'fork' ? .53 : .73
      if (cut === 'fork') tip.x += k * .015
      tip.z += .012 + .012 * t
      const mid = jaw.clone().lerp(tip, .57)
      mid.x += k * (.004 + turn * .00028 * sin(i * 4))
      mid.z += .009 + .0041 * cos(i * 3.7)
      const line = [roots, seed(a, mix(edge, -31, .64), 4.7), jaw, mid, tip]
      hair.tube(pigment(i, t * .042), 'head', u => .00029 + (.0057 + .002 * sin(i)) *
        (.43 + .57 * ease(0, .31, u)) * (1 - u ** 4), line, 11, 6)
      // Pale loose ends against the denser undercoat.
      if (i % 2 === 0) hair.tube(pigment(i, .32), 'head', .00079,
        line.map((p, j) => j ? p.clone().add(v(k * .002, -.002, .0053)) : p), 11, 4)
    }
    // Descend from the hairline itself to close the gap at the ears.
    for (let i = -3; i <= 3; i++) {
      const a = k * (1.369 + i * .031)
      hair.tube(fade(pigment(i, 0), .82), 'head', u => .0011 + sin(PI * u) * .0046,
        [seed(a, (eyeL.y - center.y) * 830), seed(a, 36, 3), seed(a - .084 * k, 17, 5),
          seed(a - .21 * k, -18, 5)], 9, 5)
    }
  }
  f.stitch(`Nautilus · Whiskers · ${name}`, hair, { roughness: .67, sheen: .183, sheenColor: dye[1] })
}
