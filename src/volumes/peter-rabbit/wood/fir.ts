import { CatmullRomCurve3, Color, Vector3 as V, type Matrix4 } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { front, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { Growth, leaves, levels, plant, pose, radial, spiral } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { ease, mix } from '../play'
import { ash, brass, cream, draw, frame, honey, impressions, oak, origin, rose, sepia, wash } from './ink'
import { lantern } from './lantern'

const { sin, cos, abs, min, max, PI } = Math
const arch = new CatmullRomCurve3([
  // Half breadth, height, and longitudinal station. Come forward from
  // inside the hole, turn the lip, then run all the way over the mound.
  [1.57, 2.52, -5], [1.67, 2.47, -3.7], [1.54, 2.44, -2.3], [1.46, 2.39, -1.4],
  [1.36, 2.36, -.72], [1.33, 2.34, -.15], [1.39, 2.44, .23], [1.69, 2.68, .32],
  [2.36, 2.98, .13], [3.02, 3.26, -.23], [4.29, 3.49, -.93], [5.06, 3.59, -2.14],
  [5.4, 3.55, -3.53], [5.16, 3.17, -4.75], [4.84, 2.76, -5.78],
  [4.12, 2, -6.76], [3.37, 1.04, -7.16], [2.39, -.18, -7.42],
].map(([x, y, z]) => new V(x, y, z)))

/** There is no plane across the entrance. Model the transition from
 * packed earth to yellow sand to the green turf on top with one skin. */
function bank(s: Stage) {
  const g = new Growth(), rng = random(74)
  const shadow = new Color(0xb37649), sand = new Color(0xf3bc76), moss = new Color(0xa2ac63)
  const pigment = new Color(), q = new V()
  const section = (u: number, t: number, p = arch.getPoint(t)) => {
    const a = (u - .5) * PI, { x: r, y: h, z } = p
    const ripple = .032 * sin(9 * a - 27 * t) + .015 * cos(22 * a + 43 * t) + .019 * sin(66 * a - 73 * t)
    const flank = ease(t, .35, .59)
    const headroom = .172 * (1 - ease(t, .34, .51))
    return q.set((r + ripple) * sin(a) + flank * .12 * cos(4 * a) + .045 * sin(37 * t),
      -.139 + (h + headroom + ripple) * max(0, cos(a)) ** .72 + .053 * sin(5 * a - 17 * t),
      z + ripple + .097 * sin(5 * a + 4 * t) + sin(a) ** 2 * (flank * .53 - .08))
  }
  const cols = 149, rows = 180
  for (let i = 0; i <= rows; i++) {
    const t = i / rows, p = arch.getPoint(t)
    for (let j = 0; j <= cols; j++) {
      const u = j / cols
      section(u, t, p)
      const mossLine = .51 + .061 * sin(23 * u) + .023 * sin(117 * u + cos(186 * t))
      const grass = ease(t, mossLine - .024, mossLine + .031) * ease(q.y, .06, 1)
      const print = .1 * sin(31 * q.y - q.x * 2 + 3 * cos(q.z * 7)) + .08 * rng() - .07
      const light = .76 + .26 * ease(q.y, 0, .55) + print + .081 * sin(28 * u + 34 * t)
      pigment.copy(shadow).lerp(sand, ease(t, .14, .41)).lerp(moss, grass)
      g.point(q, pigment, light, u * (3.1 + 6 * ease(t, .42, .7)), 9 * t)
    }
    if (i) g.row(cols + 1)
  }
  plant(s.fixed, g.finish('Sand-bank · the open throat of the rabbit-hole'), wash('sand'))

  // The wear is drawn *on* that curvature. A few grains break loose and
  // the shorter root fibres hang free only on the sheltered underside.
  draw(s.fixed, 'Broken seams of loam, dangling rootlets and washed-out pebbles', m => {
    for (let n = 0; n < 570; n++) {
      const a = .034 + .904 * rng(), t = .04 + .86 * rng()
      const segment = .008 + .027 * rng() ** 2
      const grain = (v: number) => section(a + segment * v, t + .0024 * sin(v * 5 + 7 * n))
      const stroke = n % 5 === 3 ? cream : n % 3 === 1 ? oak : sepia
      m.tube(tone(stroke, .68 + .6 * rng()), sequence(7, j => grain(j / 6).toArray()),
        [.001, .005 + .005 * rng(), .001], 4)
      if (n % 5 === 0) m.bead(tone(ash, .56 + rng() * .7), grain(.1).toArray(),
        [.022 + .044 * rng(), .019 + .024 * rng(), .036], 9, 5)
      if (n % 3 || t > .39 || t < .18 || a < .14 || a > .86) continue
      const [x, y, z] = grain(0).toArray(), length = .041 + .19 * rng()
      if (abs(x) < .81 && y - length < 1.986) continue
      m.tube(oak, [[x, y + .06, z], [x - .023, y - .012, z + .038],
        [x - .016, y - .079, z + .021], [x + .036, y - length, z + .032]],
      [.009, .0043, .0005], 6, 12)
    }
    m.patch(tone(oak, .83), 41, 25, (u, v) => {
      const h = sin(5 * u + v) * .079
      return [(u - .5) * 3.52, -.24 + 2.93 * v, -4.77 + h + .015 * sin(v * 126), .78 + h, 2 * u, v]
    })
  })
  for (const k of signs) {
    // Chord the outer slope and the inner shoulder independently. The
    // reader can stand beside the boots, well inside the root.
    s.block(k * 1.85, -2.14, 2, 5.22)
    s.block(k * 3.38, -3.44, 2.92, 6.71)
    s.block(k * 4.97, -3.34, .99, 4.26)
    s.block(k * 1.76, .565, .813, .337)
    s.block(k * 2.5, .55, 1.51, 1.38)
    s.block(k * 3.84, .43, 1.36, 1.08)
  }
  s.block(0, -5.82, 6.94, 3.34)
}

function vestibule(s: Stage) {
  const clay = paint('satin', 0xc07750)
  draw(s.fixed, 'Hall · a little shoe shelf and four pegs', m => {
    m.block(oak, [0, .29, 0], [1.73, .079, .45], .019)
    for (const k of signs) for (const j of signs) {
      m.turn(ash, [k * .72, 0, j * .14], [[0, .059], [.044, .06], [.068, .039], [.21, .052], [.261, .049]])
    }
    m.block(oak, [0, 1.36, -.17], [1.76, .162, .101], .028)
    for (const k of signs) {
      m.block(oak, [k * .737, .889, -.196], [.066, 1.14, .079], .008)
      m.beam(ash, [k * .737, .458, -.196], [k * .737, .319, .16], .039, .051, .007)
      m.bead(brass, [k * .737, 1.366, -.119], .018)
    }
    for (let j = 0; j < 4; j++) {
      const x = -.63 + .42 * j
      m.rod(ash, [x, 1.34, -.152], [x, 1.419, .06], .029, .034, 13)
      m.bead(brass, [x, 1.416, .06], .046, 15, 9)
      if (j === 0) {
        m.tube(rose, [[x, 1.374, -.22], [x, 1.44, -.09], [x, 1.41, 0], [x, 1.26, .066]], .014, 8, 12)
        m.patch(rose, 22, 26, (u, v) => [
          x + (u - .5) * (.084 + .28 * v), 1.31 - .684 * v,
          .055 + .031 * sin(23 * u + v * 4) + v * .078, .87 + .15 * sin(u * 23), u, v,
        ])
      }
      if (j === 2) continue
      m.at([x, .337, .076], [0, -.11 + .17 * sin(j), 0], () => {
        m.bead(sepia, [0, .025, 0], [.075, .027, .126], 18, 8)
        m.bead(clay, [0, .057, .046], [.081, .048, .09], 20, 10)
        m.turn(oak, [0, .045, -.046], [[0, .064], [.069, .071], [.088, .079], [.09, .063], [.01, .056]], 20)
        m.tube(ash, [[-.066, .084, .014], [0, .116, .011], [.064, .084, .016]], .007, 6, 11)
      })
    }
    // A wick on the far return makes the opening legible at dusk.
    m.turn(brass, [.227, .331, 0], [[0, .092], [.032, .079], [.061, .043], [.135, .058], [.158, .039]])
    m.bead(honey, [.227, .558, 0], [.029, .08, .031], 18, 10)
    m.at([.227, .58, -.17], front, () => m.hoop(brass, origin, .121, .012, 37))
  }, [0, 0, -4.37])
  s.lightAt(.227, .56, -4.35, 0xffbe68, 3.4, 4.91)
}

function brackets(m: Detail) {
  for (let i = 0; i < 4; i++) {
    const golden = paint('satin', [0xf9bd6f, 0xcb784d, 0x984b39, 0xe79950][i])
    const crest = (u: number, t: number) => {
      const a = (u - .5) * PI
      const r = (.151 + .008 * sin(13 * a - i) + .018 * cos(5 * a)) * t
      return new V(r * sin(a) + .103 * sin(i * 2), .054 * i + .008 * sin(9 * a) + .055 * t ** 3,
        r * cos(a) - .029)
    }
    m.patch(golden, 48, 12, (u, v) => {
      const p = crest(u, 1 - .98 * v)
      return [p.x, p.y, p.z, .93 + .15 * sin(41 * v) + .2 * cos(26 * u), u, v]
    })
    m.tube(cream, sequence(49, j => crest(j / 48, 1).toArray()), .0048, 6)
    for (let j = 0; j < 34; j++) {
      const a = (j + .5) / 34
      m.tube(cream, sequence(7, k => {
        const p = crest(a, .22 + k * .127)
        return [p.x, p.y - .016 + .002 * k, p.z]
      }), [.009, .006, .002], 4)
    }
  }
}

/** A lenticular root and a tapering bole use the same cambium. The dark
 * pen marks follow the actual warped flutes, even around the elbows. */
function bark(s: Stage) {
  const wood = new Growth(), ink = new Growth(), shelves: Matrix4[] = [], rng = random(8171)
  const moss = new Color(0xa1aa58), cool = new Color(0x9a8890), sap = new Color(0xe0ba92)
  const color = new Color()
  function rib(nodes: P[], radii: number[], seed: number, count: number, sides: number, trunk = false) {
    const arc = new CatmullRomCurve3(nodes.map(p => new V(...p)))
    const { normals, binormals } = arc.computeFrenetFrames(count, false)
    const points = arc.getSpacedPoints(count), length = arc.getLength()
    const q = new V(), out = new V()
    const flute = sides >= 100 ? 21 : sides >= 48 ? 9 : 5
    let light = 1
    const sample = (j: number, a: number, extra = 0) => {
      const v = j / count, f = v * (radii.length - 1), k = min(Math.floor(f), radii.length - 2)
      const size = mix(radii[k], radii[k + 1], f - k), d = v * length
      const flow = .31 * sin(4 * a - .8 * d) + .22 * cos(7 * a + d * 2.1) + .072 * sin(17 * d + 9 * a)
      const crease = (.5 + .5 * cos(flute * a + 3 * flow + .48 * d + seed)) ** 3
      const lobe = .068 * sin(4 * a + seed + d * .34) + .04 * cos(7 * a - .61 * d)
      const suture = sin(29 * a + 1.9 * seed + 4 * flow + 2 * d)
      const radius = size * (1.027 + lobe - .083 * crease + .015 * suture) + extra
      out.copy(normals[j]).multiplyScalar(cos(a)).addScaledVector(binormals[j], sin(a))
      q.copy(points[j]).addScaledVector(out, radius)
      const lichen = (1 - ease(q.y, .16, 3.7)) * ease(cos(seed + 2 * a + d) + 1.2 * out.y - .12 * crease, -.71, 1)
      color.copy(sap).lerp(cool, .5 + .41 * sin(5 * a + flow * 2 + seed)).lerp(moss, lichen)
      light = (.91 + .12 * flow + .14 * suture - .36 * crease + lobe) * (.71 + .39 * ease(q.y, -.05, .72))
      return q
    }
    for (let j = 0; j <= count; j++) {
      for (let i = 0; i <= sides; i++) {
        sample(j, tau * i / sides)
        wood.point(q, color, light, 2.2 * radii[0] * i / sides, j * length / count / 1.69)
      }
      if (j) wood.row(sides + 1, true)
    }
    if (trunk) {
      const cap = new Growth()
      cap.sweep([points[0].clone().add(new V(0, -.55, 0)), points[0].clone().add(new V(0, .18, 0))],
        [.92, 1.78], 64, 0x99724d, .03)
      plant(s.fixed, cap.finish('Heartwood over the hole'), wash('bark'))
    }
    const marks = trunk ? 320 : sides * .87
    for (let n = 0; n < marks; n++) {
      const a = rng() * tau, j0 = Math.floor(rng() ** (trunk ? 2.18 : 1) * (count - 8))
      const path = sequence(9, i => sample(j0 + i, a + .018 * sin(i * 1.32 + seed) + .002 * i, .005).clone())
      const w = (trunk ? .023 : .009) * (.57 + rng() * .56)
      ink.sweep(path, [.12, .63, .76, .47, 1, .78, .63, .42, .11].map(t => t * w), 5,
        n % 5 ? 0x775340 : 0xfad9a2)
      if (!trunk && sides > 36 && !n && out.z > .42 && abs(out.y) < .34 && q.y > .25) {
        shelves.push(frame(q.toArray(), Math.atan2(out.x, out.z)))
      }
    }
  }
  rib([[.09, 2.94, -2.14], [.14, 4.07, -2.43], [.04, 6.35, -2.61], [-.19, 8.6, -2.76],
    [.02, 12.1, -2.98], [-.16, 15.37, -2.98], [.04, 19.86, -3.14], [.15, 21.72, -3.25]],
  [1.98, 1.59, 1.37, 1.11, .86, .67, .32, .066], 18, 289, 192, true)
  // Two very different forks frame the hole, as on Potter's first plate.
  for (const k of signs) {
    rib([[.89 * k, 5.27, -1.94], [1.26 * k, 3.73, -1.27], [1.52 * k, 2.47, -.35],
      [1.84 * k, 1.38, .16], [2.21 * k, .56, .67], [2.76 * k, .19, 1 + .16 * k], [3.72 * k, -.07, 1.54]],
    [.39, .62, .56, .48, .38, .24, .04], k, 96, 72)
    rib([[1.49 * k, 2.51, -.68], [2.34 * k, 1.74, -.15], [3.21 * k, 1.04, -.08],
      [3.54 * k, .63, .33], [4.25 * k, .09, .76], [5.31 * k, -.076, .57]],
    [.24, .53, .42, .29, .161, .033], 28 + k, 84, 56)
    for (let n = 0; n < 8; n++) {
      const x = (2.36 + rng()) * k
      rib([[x, .23, .51], [x + .28 * k, .18, .81], [x + .36 * k, .086, 1.24],
        [x + .76 * k, .036, 1.55 + .39 * rng()], [x + 1.12 * k, -.076, 1.81 + .76 * rng()]],
      [.094, .141, .08, .042, .014], n * 5, 31, 22)
    }
  }
  rib([[-1.91, 1.48, .18], [-1.41, 2.22, .38], [-.63, 2.58, .27], [.18, 2.61, .29],
    [1.02, 2.39, .37], [1.59, 1.84, .24], [2.07, 1.11, .13]],
  [.24, .29, .36, .29, .26, .23, .13], 17, 93, 57)
  for (let i = 0; i < 11; i++) {
    const a = 1.26 + i * .38, z = -2.73
    const path = (r: number, y: number, delta = 0): P => [sin(a + delta) * r, y, z + cos(a + delta) * r]
    rib([path(1.14, 4.69), path(1.93, 3.6, .11), path(3.36, 2.67), path(4.2, 1.94, -.074),
      path(4.92, .54), path(5.6, .19, .048), path(6.33, -.21)], [.31, .65, .46, .29, .22, .144, .039],
    36 + i, 85, 53)
    const [x, , b] = path(5, 0)
    s.block(x, b, .81, .89)
  }
  plant(s.fixed, wood.finish('The very big fir · buttress roots and fluted bole'), wash('bark'))
  plant(s.fixed, ink.finish('The very big fir · callus outlines and shakes'), wash('bark'))
  shelves.push(frame([1.86, 1.25, .61], .29), frame([-2.38, .47, .99], -.68, .86))
  impressions(s.fixed, 'Gold-edged shelf fungus', brackets, shelves)
}

function spray(detail: boolean) {
  const g = new Growth(p => .076 * p.y ** 2)
  const tip = (v: number) => new V(.029 * sin(3 * v), v * .86, -.1 * sin(v * PI))
  const stem = sequence(9, i => tip(i / 8))
  g.sweep(stem, stem.map((_, i) => .015 - .0015 * i), 5, 0x967054)
  for (let j = 1; j <= 8; j++) for (const k of signs) {
    const base = stem[j], d = new V(k * (.32 - .024 * j), .17, .052 * sin(3 * j))
    const shade = [0x789061, 0x7e956a, 0x54755d, 0x839c67][j % 4]
    if (!detail) {
      g.blade(base, d, .068, .063, shade, 3, 2)
      continue
    }
    const fork = base.clone().add(d)
    g.sweep([base, fork], [.007, .002], 4, 0x958353)
    for (let n = 0; n < 13; n++) {
      const delta = radial(n * spiral, .074 - n * .0027, .043)
      delta.x += k * .05
      g.blade(base.clone().lerp(fork, n / 13), delta, .011, .009, n > 9 ? 0x9eac73 : shade, 1, 2)
    }
  }
  return g.finish('Fir · needles on the new shoots')
}

function crown(s: Stage) {
  const g = new Growth(), shoots: Matrix4[] = [], rng = random(3019)
  for (let j = 0; j < 12; j++) for (let k = 0; k < 7; k++) {
    const a = k * tau / 7 + j * spiral + rng() * .22
    const rise = 5.82 + 1.36 * j + rng() * .72
    const spread = .73 + (4.1 + rng() * .89) * (1 - j / 11) ** .67
    const trunk = new V(-.15, rise, -2.43 - j * .062)
    const bough = sequence(12, i => {
      const f = i / 11
      return radial(a + .061 * sin(7 * f), f * spread, .27 * f - spread * .164 * sin(PI * f)).add(trunk)
    })
    g.sweep(bough, bough.map((_, i) => (.031 + spread * .041) * (1 - i * .085)), 12, 0xa38768, .087)
    for (let i = 3; i <= 11; i++) for (const side of signs) {
      const spread = (11 - i) / 8
      shoots.push(pose(bough[i], a + side * (.18 + spread * .99), 1.28 + .48 * rng(),
        .89 + .65 * spread, rng() - .5))
    }
  }
  plant(s.fixed, g.finish('Fir · the layered arms'), wash('bark'))
  const tiers = levels(s.fixed, 0, -2.5, 14.5)
  tiers.forEach((tier, i) => {
    const boughs = plant(tier, spray(!i), leaves(), shoots.length)
    boughs.position.z = 2.5
    shoots.forEach((m, j) => boughs.setMatrixAt(j, m))
  })
}

export function fir(s: Stage) {
  bank(s)
  vestibule(s)
  bark(s)
  crown(s)
  lantern(s, 'The lantern at the old fir', [-1.56, 2.225, .98], [.16, .47, 2.1])
}
