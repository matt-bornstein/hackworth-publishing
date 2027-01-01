import { Color, Vector3 as V, type BufferGeometry, type Matrix4 } from 'three'
import { sequence } from '../../../furniture/workshop'
import { Growth, atlas, leaves, levels, plant, pose, radial, spiral, turn } from '../../../world/botany/growth'
import { leaf, pleated } from '../../../world/botany/lamina'
import { walkable } from '../../../world/movement'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { ease } from '../play'
import type { Visit } from '../story'
import { nearStand, type Trail } from './ground'

const { cos, sin, PI, sqrt } = Math

/** Fronds unroll from the centre. Above a pair of pinnae the rachis
 * continues into a single spiral with the newest leaves still curled. */
function bracken(g: Growth, tier: number) {
  const rng = random(654)
  for (let k = 0; k < 8; k++) {
    const a = k * spiral, r = .23 + .39 * rng(), h = .3 + .27 * rng()
    const stalk = (t: number) => radial(a + .14 * sin(t * 4), t * r, h * (sin(PI * .73 * t) - .34 * t ** 2))
    const path = sequence(15, i => stalk(i / 14))
    const hue = [0x789346, 0x627f48, 0x8ca45f, 0x97ad5b][k % 4]
    if (tier === 2) {
      g.blade(new V(), path[14], .094, h * .71, hue, 3, 2, .24)
      continue
    }
    g.sweep(path, path.map((_, i) => .0072 - .00041 * i), tier ? 3 : 6, 0xb4ac5e)
    for (let j = 3; j <= 14; j++) {
      for (const side of [1, -1]) {
        const t = (j - .31 * side) / 15
        const tip = radial(a + side * (1.27 - .68 * t), .035 + .12 * sin(PI * t), .034 - .024 * t)
        const w = .008 + .016 * sin(PI * t)
        if (tier) g.blade(stalk(t), tip, w, .023, hue, 2)
        else leaf(g, 'ash', stalk(t), tip, w, hue, k + j)
      }
    }
    if (tier === 0 && k % 2) {
      const curl = sequence(28, i => {
        const f = i / 27, r = .031 - f * .024
        return path[14].clone().add(radial(a, r * sin(turn * 1.5 * f), .031 - r * cos(turn * 1.5 * f)))
      })
      g.sweep(curl, curl.map((_, i) => .0037 - .000092 * i), 5, 0xacc36e)
    }
  }
}

/** Heart-shaped petals are not radial ellipses: a little notch divides
 * each pale lobe and a second, golden star lies inside the corolla. */
function primrose(g: Growth, tier: number, white: boolean) {
  const rng = random(411)
  for (let i = 0; i < (tier === 2 ? 7 : 13); i++) {
    const a = i * spiral, base = radial(a, .01)
    const tip = radial(a, .137 + .115 * rng(), .042 + .049 * rng())
    const hue = i % 2 ? 0x7b9650 : 0x92a74d
    if (tier) g.blade(base, tip, .05, .071, hue, tier === 1 ? 3 : 1)
    else pleated(g, base, tip, .045, .073, hue, 0, .67 * cos(a))
  }
  for (let i = 0; i < 6; i++) {
    const a = i * spiral, h = .25 + .059 * sin(2 * i), p = radial(a, .123 - .016 * i, h)
    const head = pose(p, a, .83 + .41 * cos(a), 1)
    const color = white ? 0xfff6ee : i % 3 ? 0xffda51 : 0xffeba0
    if (tier !== 2) g.sweep([new V(), radial(a, .043, h * .67), p], [.005, .004, .003], tier ? 3 : 6, 0x81974e)
    for (let k = 0; k < 5; k++) {
      const b = turn * k / 5
      if (tier) {
        const end = radial(b, .056, .008).applyMatrix4(head)
        g.blade(p, end.sub(p), .027, .006, color, tier === 2 ? 1 : 2, 1)
        continue
      }
      for (let j = 0; j <= 5; j++) {
        const t = j / 5
        for (let l = 0; l <= 8; l++) {
          const w = (l - 4) * .25
          const tip = t ** 4 * (.012 * w * w + .009 * Math.exp(-w * w * 18))
          const q = radial(b + w * (.7 + .15 * sin(PI * t)), .005 + .056 * t - tip,
            .015 * sin(t * PI * .48) + .004 * cos(7 * w + k) * t ** 2)
          g.point(q.applyMatrix4(head), j ? color : 0xffa020, .73 + .51 * t, ...atlas(1, l / 8, t))
        }
        if (j) g.row(9)
      }
      const end = radial(b, .008, .015).applyMatrix4(head)
      g.sweep([p, end, end.clone().add(new V(0, .003, 0))], [.0009, .003, .0008], 4, 0xf4a82f)
    }
    if (tier !== 2) g.sweep([p, new V(0, .013, 0).applyMatrix4(head)], [.013, .007], 9, 0xfbbb27)
  }
}

/** A foxglove spike nodding away from the path. Flared, painted bells
 * turn back into their own hollow throats; brown spots run up the lips. */
function foxglove(g: Growth, tier: number) {
  const stem = (t: number) => new V(.107 * t ** 3, t * 1.14, .07 * sin(3 * t))
  const stalk = sequence(12, j => stem(j / 11))
  g.sweep(stalk, stalk.map((_, j) => .016 - j * .0011), tier ? 4 : 8, 0x788852)
  for (let i = 0; i < 12; i++) {
    const a = i * spiral, tip = radial(a, .29 - .017 * i, .083 + .026 * sin(a))
    if (tier) g.blade(stem(i * .04), tip, .05, .066, 0x798e59, 2)
    else leaf(g, 'rose', stem(i * .04), tip, .049, 0x86995c, i)
  }
  for (let i = 0; i < 20; i++) {
    const t = i / 20, a = i * spiral, q = stem(.45 + .55 * t)
    const r = 1 - .68 * t * t
    const shaft = pose(q, a, .57 - t * .71, r)
    const shade = [0xd77682, 0xe191a4, 0xce6979, 0xefabba][i % 4]
    if (tier === 2) {
      g.blade(q, radial(a, .117 * r, -.07 * r), .052 * r, .035 * r, shade, 2, 1)
      continue
    }
    const n = tier ? 7 : 18, rows = tier ? 4 : 11
    function bell(a: number, v: number) {
      const w = .006 + .033 * sin(PI * v * .86) + .023 * v ** 4
      const mouth = v ** 4 * (.012 * cos(a * 5) - .026 * cos(a))
      return new V(w * sin(a), w * cos(a) + .045 * sin(PI * v) - .005 * v, v * .14 + mouth).applyMatrix4(shaft)
    }
    for (let j = 0; j <= rows; j++) {
      const v = j / rows
      for (let k = 0; k <= n; k++) {
        const q = bell(turn * k / n, v)
        g.point(q, v > .89 ? 0xffcdc4 : shade, .63 + v * .57, ...atlas(1, k / n, v))
      }
      if (j) g.row(n + 1, true)
    }
    if (!tier) for (let k = 0; k < 9; k++) {
      const a = PI + .68 * sin(k * 4), v = .66 + k * .033
      const point = (d: number, z: number) => g.point(bell(a + d, v + z), 0x803c56)
      g.face(point(-.095, 0), point(.095, 0), point(.025, .043))
    }
  }
}

function tuft(g: Growth, tier: number) {
  const rng = random(301)
  for (let i = 0; i < (tier === 2 ? 9 : 18); i++) {
    const a = i * spiral, p = radial(a, rng() * .14)
    const tip = radial(a, .063 + .088 * rng(), .067 + rng() * .124)
    g.blade(p, tip, .016, .071, [0x91ac63, 0x798d48, 0xb6be65, 0xabb368][i % 4], [4, 2, 1][tier], 2, cos(a))
  }
  if (tier === 2) return
  const seed = (u: number) => new V(.072 * u * u, u * .415, .079 * u * u)
  const stem = sequence(7, i => seed(i / 6))
  g.sweep(stem, stem.map((_, i) => .0025 - i * .00023), 4, 0xb8ad5c)
  for (let i = 0; i < 12; i++) {
    const a = spiral * i, base = seed(.77 + i * .021)
    g.blade(base, radial(a, .017, .037), .008, .004, 0xedca78, tier ? 1 : 3, 2, a)
  }
}

const species = {
  'Royal fern': bracken,
  'Foxglove': foxglove,
  'Primroses': (g: Growth, tier: number) => primrose(g, tier, false),
  'Wood anemones': (g: Growth, tier: number) => primrose(g, tier, true),
  'Meadow foxtail': tuft,
}
type Kind = keyof typeof species
const sheets = new Map<string, BufferGeometry>()
function specimen(kind: Kind, tier: number) {
  const key = `${kind}:${tier}`
  if (!sheets.has(key)) {
    const g = new Growth(p => .052 * Math.max(p.y, 0) ** 1.52)
    species[kind](g, tier)
    sheets.set(key, g.finish(`The common · ${kind}`))
  }
  return sheets.get(key)!
}

type Cutting = { matrix: Matrix4; light: number }

export function underwood(s: Stage, v: Visit, edge: Trail) {
  const rng = random(92)
  const size = 6.6
  // Wind and depth passes share one transform per plant. Near and distant
  // readings of each spray are cut from the same positions, in small tiles.
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const x0 = size * i, z0 = size * j
    const bunches = new Map<Kind, Cutting[]>()
    const add = (kind: Kind, x: number, z: number, scale: number) => {
      if (!bunches.has(kind)) bunches.set(kind, [])
      const anchor = new V(x - x0, s.heightAt(x, z) - .014, z - z0)
      bunches.get(kind)!.push({ matrix: pose(anchor, rng() * turn, .13 * rng(), scale), light: .77 + .49 * rng() })
    }
    function plantable(x: number, z: number) {
      if (v.beat === 'baker' && x > .1 && x < 7.4 && z < -1 && z > -6.8) return false
      return !nearStand(s, [x, z]) && walkable(x, z, [-25, 25, -25, 25], s.walls)
    }
    for (let k = 0; k < 480; k++) {
      const x = (i + rng() - .5) * size, z = (j + rng() - .5) * size
      const d = edge(x, z)
      if (d < -.26 || !plantable(x, z)) continue
      const high = ease(d, -.26, 1)
      if (rng() > .82 * high + .18) continue
      const speckle = .2 * sin(x * 2.35 + 1.8 * z) + .19 * cos(2.7 * z - x)
      add('Meadow foxtail', x, z, (.54 + .46 * rng() + speckle) * (.45 + high * .49))
    }
    for (let k = 0; k < 37; k++) {
      const a = (i + rng() - .5) * size, b = (j + rng() - .5) * size
      const kind: Kind = k % 8 === 1 ? 'Foxglove' : k % 3 === 0 ? 'Royal fern' :
        cos(.97 * a + b * .82) > .12 ? 'Wood anemones' : 'Primroses'
      const many = kind === 'Foxglove' ? 3 : kind === 'Royal fern' ? 2 : 5
      for (let n = 0; n < many; n++) {
        const x = a + .39 * sqrt(n) * sin(spiral * n), z = b + .39 * sqrt(n) * cos(spiral * n)
        const d = edge(x, z)
        if (d < (kind === 'Foxglove' ? .39 : -.13) || !plantable(x, z)) continue
        const scale = (.64 + .63 * rng()) * (kind === 'Foxglove' && Math.hypot(x, z) < 6 ? .79 : 1)
        add(kind, x, z, scale)
      }
    }
    // Small sweeps of colour at the exposed root, at the shop step and
    // under the blackberry canes, where the random sward gives way to sand.
    if (!i && !j) for (const k of [-1, 1]) {
      const x = k * (v.beat === 'baker' ? 2.99 : 2.27), z = v.venue === 'fir' ? 1.65 : .39
      for (let n = 0; n < 7; n++) {
        const a = x + .45 * sin(spiral * n), b = z + .52 * cos(spiral * n)
        if (plantable(a, b)) add(n === 1 ? 'Royal fern' : n === 6 ? 'Wood anemones' : 'Primroses', a, b, .78 + rng() * .38)
      }
    }
    const tiers = levels(s.fixed, x0, z0, 6.65, 12.5, 26)
    for (const [kind, plants] of bunches) {
      for (const tier of [0, 1, 2]) {
        const stride = (tier === 2 && kind === 'Meadow foxtail') ? 3 : 1
        const bunch = plant(tiers[tier], specimen(kind, tier), leaves(), Math.ceil(plants.length / stride), tier !== 2)
        for (let n = 0; n < bunch.count; n++) {
          const { matrix, light } = plants[n * stride]
          bunch.setMatrixAt(n, matrix)
          bunch.setColorAt(n, new Color(light, light, light))
        }
      }
    }
  }
}
