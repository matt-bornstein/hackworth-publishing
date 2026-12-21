import type { MeshPhysicalMaterialParameters, Vector3 } from 'three'
import { fibre } from '../../amontillado/fibres'
import { seed } from '../../amontillado/dermis/plate'
import { form } from '../../amontillado/forms'
import { finish, stitch } from '../../amontillado/loom'
import type { Bind } from '../../fitting/cut'
import { blend, ease, fade, mix, mm, Piece, sides, tau, v, type Dye } from '../../fitting/pattern'
import { Comb, direction, measure, polar, stations } from '../../fitting/scalp'
import { brush, parting, whirl, type PortraitFit, type PortraitHair } from '../../portrait'
import { child, scale, type Look, type Sitting } from './studies'

const { abs, cos, sin, max, min, PI, round } = Math

export function style(s: Sitting, key: Look): PortraitHair | null {
  const dye = s.hair
  if (s.person === 'george') return null // genuine bare crown; only a horseshoe around it
  if (s.person === 'peter') return {
    dye, line: [48, 58, 43, 99, 119], loft: [8.6, 14.5], sweep: 18, kink: 2.2,
    crown(g) {
      whirl(g, -1.51, -.7, 5.7)
      // A lopsided double cowlick: the upper sweep falls across the lower.
      for (let i = -12; i <= 12; i++) {
        const a = i * 3.61, k = 4.77 * i
        g.lock(u => polar(a - u * (19 + 8 * sin(k)) + 4 * sin(PI * u),
          17 + (36 + 4 * sin(k)) * u + 4 * cos(6 * u + k)), i % 3 ? 11 : 1.9,
        9 + 2 * sin(k), 5 + 2.3 * cos(k), .42 + .21 * cos(k), 10)
      }
    },
  }
  if (s.person === 'hook') return {
    dye, line: [37, 55, 39, 108, 125], loft: [5.1, 7.4], sweep: 14, part: -4, kink: 1.44,
    crown: g => parting(g, 8.1, -6, 2.36),
  }
  if (s.person === 'smee') return {
    dye, line: [29, 44, 27, 106, 119], loft: [9.1, 7.5], sweep: 17, silver: .42, kink: 1.45,
    crown: g => brush(g, 33, 2.6, 4.2),
  }
  if (s.person === 'john') return {
    dye, line: child(s) ? [44, 54, 49, 97, 115] : [33, 52, 37, 103, 119],
    loft: child(s) ? [4.5, 9.3] : [5.27, 7.42], sweep: 21, part: 22, kink: .61,
    crown: g => parting(g, child(s) ? 11 : 4, 2.1, child(s) ? 2.74 : .42),
  }
  if (key === 'toddler' || s.person === 'michael' || key === 'margaret') {
    const baby = key === 'toddler', dark = key === 'margaret'
    return {
      dye, line: baby ? [44, 49, 43, 89, 101] : dark ? [48, 54, 52, 95, 122] : [49, 53, 45, 94, 117],
      loft: baby ? [3.6, 6.1] : dark ? [8.7, 14] : [6.7, 11.4], sweep: baby ? 8 : 13, kink: 1.7,
      crown: g => whirl(g, dark ? 2.9 : baby ? -2.1 : -1.77, baby ? .27 : .52, dark ? 7.1 : 3),
    }
  }
  if (s.person === 'mary') return {
    dye, line: [45, 56, 41, 99, 124], loft: [10.1, 16.2], sweep: 30, kink: 1.49,
    crown: g => brush(g, -14, 1.35, 3.3),
  }
  const jane = s.person === 'jane', old = key === 'wendyOld'
  return {
    dye, line: jane ? [51, 56, 41, 92, 118] : old ? [38, 49, 39, 92, 115] : [46, 54, 47, 94, 120],
    loft: jane ? [7.7, 10.2] : old ? [5.61, 7.49] : [6.49, 11.3],
    part: jane ? -21 : old ? 4 : 9, kink: jane ? 1.2 : .44, sweep: child(s) ? 13 : 21,
    crown: g => parting(g, jane ? 11 : old ? 3 : 7, jane ? 5 : -4, child(s) ? 1.4 : .74),
  }
}

// No opaque cap on Mr Darling's bald pate. A thin band rolled down to
// skin at BOTH edges, behind the temples, with a few broken comb strokes.
function fringe(f: PortraitFit, s: Sitting) {
  const g = new Comb(f, { dye: s.hair, line: [24, 28, 25, 100, 121], loft: [4.89, 5.12] })
  const n = 152, m = 18
  const high = (a: number) => 42 + 23 * ease(56, 110, abs(a - 180)) +
    3.7 * cos(a * .113) + 1.12 * sin(a * .54)
  const line = (u: number, t: number) => {
    const a = 64 + 232 * u, b = g.edge(a > 180 ? a - 360 : a)
    return polar(a, mix(min(b - 5, high(a)), b, t))
  }
  g.sheet(n, m, 357, 79, (u, t) => {
    const q = line(u, t)
    const edge = sin(PI * t) * ease(0, .087, min(u, 1 - u))
    const lift = -.46 + edge ** .52 * (4.14 + .79 * sin(64 * t + u * 24))
    return [g.at(direction(Math.atan2(q.x, q.y) * 180 / PI, q.length()), lift),
      g.pigment(.09 + .069 * cos(64 * t - u * 24))]
  }, false)
  for (const k of sides) for (let i = 0; i < 121; i++) {
    const u = (i % 19 + .31) / 41, t = ((i * 3.42) % 1) * .8
    g.lock(r => line(k > 0 ? u + .077 * r : 1 - u - .077 * r, t + .14 * r + .04 * sin(5 * r)),
      i % 4 ? 5.74 : 1.04, 1.7, .61, .24 + .51 * abs(cos(i * 7.41)), 7)
  }
  g.finish(f)
  const contour: number[] = []
  for (let i = 0; i <= n; i++) contour.push(i, i + (n + 1) * m)
  f.hair.geometry.userData.hairline = contour
  f.face.parent!.add(f.hair)
}

// A growing tip can lift and lag in flight. Store continuous bend shapes
// rather than rotating a collection of rigid cards away from the head.
class Tress extends Piece {
  flex: number[] = []
  point(p: Vector3, dye: Dye, free: number, bind: Bind = 'head'): [{ p: Vector3; bind: Bind }, Dye] {
    this.flex.push(free)
    return [{ p, bind }, dye]
  }

  sew(f: PortraitFit, label: string, hair: MeshPhysicalMaterialParameters, refine = false) {
    const m = stitch(f, label, this, hair)
    const p = m.geometry.attributes.position
    const gust = new Float32Array(p.array), flight = new Float32Array(p.array)
    for (let i = 0; i < this.count; i++) {
      const freedom = this.flex[i] * mm, ripple = sin(36 * p.getY(i) + 26 * p.getX(i))
      gust[3 * i] += freedom * (1.02 + .25 * ripple)
      gust[3 * i + 1] += freedom * .21 * ripple
      gust[3 * i + 2] -= freedom * .26 * ripple
      flight[3 * i + 1] += freedom * (.85 + .17 * ripple)
      flight[3 * i + 2] -= freedom * (1.71 - .21 * ripple)
    }
    form(m, 'gust', gust)
    form(m, 'flight', flight)
    m.userData.tresses = true
    // Unlike a rigid crown these shafts bend; use only the worker's
    // conforming edge splits, never its extra rigid flyaway geometry.
    if (refine) m.userData.refineAs = 'Trim'
    return m
  }
}

function wisps(f: PortraitFit, s: Sitting, hair: MeshPhysicalMaterialParameters,
  centre: Vector3, skin: ReturnType<typeof measure>) {
  const random = seed(s.seed * 672), loose = new Tress(), fringe = new Tress()
  const { attributes: { position: p, uv }, userData } = f.hair.geometry
  const root = (q: Vector3) => {
    q.sub(centre).normalize()
    return q.multiplyScalar(skin(q) - .00039).add(centre)
  }
  // Re-seat the perimeter against the final triangles. The head transform
  // preserves the aperture but is not affine over the entire forehead.
  for (const i of [...userData.roots, ...userData.hairline]) {
    const q = root(v().fromBufferAttribute(p, i))
    p.setXYZ(i, q.x, q.y, q.z)
  }
  for (const start of userData.roots as number[]) {
    let n = 0
    while (start + n + 1 < uv.count && uv.getX(start + n + 1) > uv.getX(start + n)) n++
    const row = n + 1, broad = uv.getX(start - row) === uv.getX(start)
    for (let j = 0; j < (broad ? 9 : 3); j++) {
      const width = .039 + .095 * random(), phase = tau * random()
      const lean = (broad && j % 2 ? -1 : 1) * (.12 + .84 * random())
      const kick = .53 + 2.1 * random()
      const dye = blend(...s.hair, .04 + .85 * random() ** 1.6)
      loose.patch(n, 1, (t, u) => {
        const i = start + round(n * t)
        const q = v().fromBufferAttribute(p, i)
        const lateral = v().fromBufferAttribute(p, i + row).sub(q)
        const emergence = ease(0, .29, t)
        q.addScaledVector(lateral, lean * emergence)
        const out = q.clone().sub(centre).normalize()
        const angle = sin(13 * t + phase) + .37 * sin(23 * t + phase)
        q.addScaledVector(out, mm * emergence * (kick * sin(.82 * PI * t) + .31 * angle))
        q.addScaledVector(lateral.normalize(), (2 * u - 1) * width * mm * (1 - .86 * t))
        return loose.point(q, dye, (1.1 + kick) * t ** 2)
      })
    }
  }
  const boundary = userData.hairline as number[]
  for (let i = 0; i < boundary.length; i++) {
    const q = v().fromBufferAttribute(p, boundary[i]).sub(centre).normalize()
    const tangent = v(q.z, 0, -q.x).normalize()
    const normal = q.clone().cross(tangent)
    for (let j = 0; j < 7; j++) {
      const dye = blend(...s.hair, random() ** 1.9), reach = 6.5 + 10.7 * random()
      const phase = tau * random(), turn = (random() - .5) * 9, rise = 1.6 + 2 * random(), width = .048 + .043 * random()
      const offset = (random() - .5) * .06, outside = .055 * random()
      fringe.patch(7, 1, (t, u) => {
        const x = (2 * u - 1) * width * (1 - .81 * t) + t * turn + .57 * sin(phase + t * 6)
        const d = q.clone().addScaledVector(tangent, offset + x / 100)
          .addScaledVector(normal, reach * t / 100 - outside).normalize()
        const lift = -.36 + rise * sin(t * PI * .74)
        return fringe.point(d.multiplyScalar(skin(d) + lift * mm).add(centre), dye, .87 * t * t)
      })
    }
  }
  loose.sew(f, 'Strays above the comb', hair)
  fringe.sew(f, 'Temple and nape down', hair)
}

type Path = (t: number) => Vector3

// Parallel-transport a small oval bunch along a hand-drawn centreline.
// The broad shafts spiral around the core, then part and kink near the
// tips. Roots sink into the measured scalp, never into a second haircut.
function lock(piece: Tress, s: Sitting, random: () => number, path: Path, radius: number,
  twist: number, steps: number, free: number, strands: number, long = false) {
  const guide = stations(steps, path)
  let lateral = v(1)
  const frames = guide.map((_, i) => {
    const tangent = guide[min(i + 1, steps)].clone().sub(guide[max(i - 1, 0)]).normalize()
    if (abs(tangent.dot(lateral)) > .96) lateral = abs(tangent.y) < .74 ? v(0, 1) : v(0, 0, 1)
    const b = tangent.clone().cross(lateral).normalize()
    lateral = b.clone().cross(tangent).normalize()
    return { x: lateral, z: b }
  })
  const tint = random() * .29, direction = random() * tau
  for (let k = 0; k <= strands; k++) {
    const core = k === 0, angle = tau * k / strands, phase = tau * random()
    const stray = .12 + .97 * random() ** 3
    const dye = blend(...s.hair, tint + (core ? .04 : .71 * random() ** 2))
    const size = k % 6 ? .046 + random() * .084 : .37 + .62 * random()
    piece.patch(steps, core ? 11 : k % 6 ? 1 : 3, (t, u) => {
      const i = round(t * steps), { x, z } = frames[i]
      const curl = twist * t + direction, fall = ease(.67, 1, t)
      const growth = .06 + .94 * ease(0, .24, t)
      const r = radius * growth * (1 - .944 * fall)
      const a = (core ? tau * u : angle + .41 * sin(phase + 7 * t) + .48 * t * sin(12 * t + phase)) + curl
      const rib = .096 * cos(4 * a + 2.71 * t) + .05 * sin(7 * a + 11 * t)
      const radiusMm = r * (1 + rib) + (core ? 0 : stray * sin(t * PI * .73) + 1.31 * stray * fall)
      const w = core ? 0 : (2 * u - 1) * size * (1 - .915 * t ** 2)
      const p = guide[i].clone().addScaledVector(x, mm * (radiusMm * cos(a) - w * sin(a)))
        .addScaledVector(z, mm * (.78 * radiusMm * sin(a) + w * cos(a)))
      const shade = .63 + .34 * t + .16 * sin(PI * t) + .83 * rib
      const bind: Bind = long ? ['head', 'chest', .64 * ease(.46, 1, t)] : 'head'
      return piece.point(p, fade(dye, shade), free * t ** 2, bind)
    })
  }
}

function loops(f: PortraitFit, s: Sitting, key: Look, hair: MeshPhysicalMaterialParameters,
  centre: Vector3, scalp: ReturnType<typeof measure>) {
  const random = seed(s.seed * 68), unit = mm / scale(s)
  const at = (a: number, b: number, d: number) => {
    const ray = direction(a, b)
    return ray.multiplyScalar(scalp(ray) + unit * d).add(centre)
  }
  const hook = s.person === 'hook', peter = s.person === 'peter', baby = key === 'toddler'
  const bald = s.person === 'george', fair = s.person === 'michael', john = s.person === 'john'
  const bob = key === 'jane' || key === 'margaret', mary = s.person === 'mary'
  const matron = !child(s) && (mary || s.person === 'wendy' || s.person === 'jane')
  const ribbons = new Tress()
  const silver = key === 'wendyOld'
  const label = hook ? 'Black candle curls' : peter ? 'Hawthorn tangles' : bald ? 'Silvering temples' :
    bob ? 'Turned bob' : baby || fair ? 'Cloud curls' : john ? 'Unruly part' : matron ? 'Coiled chignon' :
      s.person === 'smee' ? 'Salt swept waves' : 'Tied plaits'
  const ribbon = baby ? 0xb45a4d : key === 'wendySchool' ? 0x243645 : key === 'wendyBride' ? 0xecc0c2 :
    key === 'jane' ? 0x427473 : silver ? 0x525455 : 0x914034

  function tie(c: Vector3, size: number) {
    const d = size * unit
    const knot = (x: number, y: number, z: number) => c.clone().add(v(x, y, z).multiplyScalar(d))
    for (const k of sides) {
      ribbons.patch(28, 9, (u, t) => {
        const bow = sin(PI * u), x = k * (3 + 31 * bow)
        const y = (2 * t - 1) * (4.6 + 7.88 * bow) + 5 * bow - u * 2.1
        const z = -8 - 7.6 * sin(tau * u) - 1.89 * sin(tau * t)
        return ribbons.point(knot(x, y, z), fade(ribbon, .75 + .18 * bow + .17 * cos(8 * t)), 2.6 * bow)
      })
      ribbons.patch(7, 19, (u, t) => {
        const p = knot(k * (5 + 17 * t) + (u - .5) * 13, -41 * t + abs(u - .5) * 7 * t ** 5,
          -9 - 3.7 * sin(t * 9 + k) - 2.3 * cos(u * 4))
        return ribbons.point(p, fade(ribbon, .83 + .21 * sin(PI * u)), 6 * t * t)
      })
    }
    ribbons.patch(36, 11, (u, t) => {
      const theta = tau * u, r = 10.1 + 1.25 * sin(18 * t + theta)
      return ribbons.point(knot(r * sin(theta), 15 * (t - .5), r * cos(theta)), fade(ribbon, .88 + .09 * cos(17 * t)), 0)
    })
  }

  for (const side of sides) {
    const body = new Tress(), ends = new Tress()
    const number = bald ? 19 : peter ? 23 : john ? 18 : 21
    for (let j = 0; j < number; j++) {
      const fraction = (j + .42 * random()) / number
      const a = (bald ? 65 : 8) + fraction * (bald ? 113 : 170)
      const full = fair || baby || peter || bob
      const b = (bald ? 67 : .55 * min(126, 52 + .38 * a)) + 7 * random()
      const turn = (full ? 25 : 13) * (.67 + .67 * random())
      const phase = tau * random(), w = full ? 4.6 : 1.5
      const height = (full ? baby ? 8 : 15 : hook || bald || john ? 5.2 : 12.8) * (.81 + .46 * random())
      const largest = a < 52 ? peter ? 68 : 56 : a < 107 ? 80 : 113
      const end = min(largest, b + (bald ? 17 : 23) + random() * 18)
      const path = (t: number) => {
        const ripple = w * sin(phase + t * (full ? 8 : 5)) * sin(PI * t)
        const arc = side * (a + t * turn + ripple)
        const depth = mix(b, end, t) + w * cos(phase + 8 * t)
        const lift = -.81 + height * ease(0, .31, t) * (.53 + .52 * sin(PI * t) + .19 * cos(phase + 9 * t))
        return at(arc, depth, lift)
      }
      lock(body, s, random, path, (full ? 7.71 : bald ? 3.46 : 5.79) / scale(s),
        side * (full ? 5.44 : 2.16), 15, full ? 4.5 : 2.1, 15)
    }
    if (hook || bob || matron || s.person === 'wendy' && !baby) {
      // Both plaits are worked from three distinct locks. As the child
      // grows the same chestnut hair goes up in coils at the nape.
      const plaits = !hook && !bob && !matron
      const count = hook ? 11 : bob ? 13 : plaits ? 9 : 12
      const base = at(side * 142, 107, 12)
      for (let j = 0; j < count; j++) {
        const a = side * (79 + 97 * (j + .54) / count)
        const start = 43 + 22 * random(), phase = tau * random(), full = sin(PI * j / count)
        const drop = hook ? 161 + 149 * ease(0, .56, j / count) + 32 * random() :
          bob ? (key === 'jane' ? 133 : 171) + 17 * random() : 131
        const channel = j % 3, lane = Math.floor(j / 3)
        const path = (t: number) => {
          const arc = a + side * (9 * t + 4.31 * sin(7 * t + phase))
          const first = at(arc, start + 55 * t, -.91 + ease(0, .18, t) * (12 + full * 4))
          const u = ease(.27, .53, t), fall = max(0, (t - .41) / .59)
          if (plaits) {
            const braid = tau * (channel / 3 + 2.81 * fall)
            const c = base.clone().add(v(side * (16 * fall + 7 * sin(braid) + 3 * (lane - 1)),
              -177 * fall - 6 * lane, -12 - 35 * fall - 4 * cos(2 * braid) + 3 * sin(7 * fall + phase)).multiplyScalar(unit))
            return first.lerp(c, u)
          }
          if (matron) {
            const spin = 7.37 * fall + phase, radius = 12 + 20 * full
            const roll = v(side * (11 + radius * sin(spin)), (mary ? 1 : -38) + radius * cos(spin),
              -102 - 24 * sin(PI * fall) - 7 * cos(spin + 1.71)).multiplyScalar(unit).add(centre)
            return first.lerp(roll, u)
          }
          const ring = (hook ? 16.9 : 8.7) * fall + phase
          const radius = (hook ? 8.1 : 6.43) * (1 + .32 * sin(PI * fall))
          const sweep = a * PI / 180
          const x = sin(sweep) * (92 + full * 14) + radius * sin(ring)
          const z = cos(sweep) * 112 - 17 - (hook ? 61 : 22) * fall + radius * cos(ring)
          const end = v(x, -7 - fall * drop + 4.1 * sin(1.4 * ring), z).multiplyScalar(unit).add(centre)
          return first.lerp(end, u)
        }
        lock(ends, s, random, path, (hook ? 9.72 : plaits ? 6.17 : 10.74) / scale(s),
          side * (hook ? 11 : 5), hook ? 37 : 29, matron ? 1.7 : plaits ? 8.1 : 13, 15, hook || plaits)
      }
      if (plaits) tie(base.clone().add(v(side * 2, -6, -14).multiplyScalar(unit)), 1.25)
      ends.sew(f, `${label} · ${side > 0 ? 'left' : 'right'}`, hair, !hook)
    }
    body.sew(f, `${label} · ${side > 0 ? 'near' : 'far'} part`, hair, true)
  }
  if (baby || key === 'jane') tie(at(-49, 43, 7), baby ? .74 : .95)
  if (matron) tie(at(-162, mary ? 70 : 92, 23), silver ? .68 : 1.01)
  if (ribbons.count) ribbons.sew(f, 'Cut silk hair ribbons', finish(f, 'satin', .43))
}

export function groom(f: PortraitFit, s: Sitting, key: Look) {
  if (s.person === 'george') fringe(f, s)
  const centre = f.p.head.clone().setY(f.p.eyeL.y)
  const skin = measure(f.face.geometry, centre)
  const hair = { ...fibre(f), userData: { uptake: .57 } }
  f.hair.material.setValues({ ...fibre(f, true), userData: { uptake: .55 } })
  wisps(f, s, hair, centre, skin)
  loops(f, s, key, hair, centre, skin)
  return hair
}
