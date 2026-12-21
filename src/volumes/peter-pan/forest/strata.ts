import { Color, MathUtils, Vector3 as V, type Matrix4 } from 'three'
import { Growth, plant, radial, turn } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { beach, ground, spring, streamZ, type Site } from './layout'
import { frame, grain } from './woodcraft'

const { abs, cos, exp, max, min, PI, sin } = Math
const { smoothstep } = MathUtils

// An eroded bed with ledges, tafoni, vertical fractures and iron-stained
// seams. Build the mossy top with its own projection: extending the cliff
// UVs over the summit gives a visible pinch in the snow and lichen.
function ledge(seed: number, sides: number, beds: number, rx: number, h: number, rz: number, winter: boolean) {
  const body = new Growth(), cushion = new Growth()
  const quartz = new Color(0xfff1c3), clay = new Color(0xd89865), slate = new Color(0x95b2bf)
  const shade = new Color()
  const span = Math.round(turn * (rx + rz) * .5)
  function surface(a: number, t: number) {
    const fluting = .51 * sin(5 * a + seed) + .26 * sin(11 * a - 2 * t) + .23 * sin(21 * a + seed + t)
    const band = t * (10.7 + min(h, 4) * 4) + .333 * sin(a * 3 + seed) + .14 * fluting
    const quartz = exp(-47 * sin(band * .69) ** 2)
    const lip = sin(band) + .33 * cos(2 * band) + .26 * cos(4.73 * band)
    const joint = max(0, sin(10 * a + .41 * sin(5 * t) + seed)) ** 11
    const fold = .925 + .112 * fluting + .09 * lip - .157 * joint
    const r = fold * (1 - .14 * smoothstep(t, .31, .99) - .11 * smoothstep(t, .87, 1))
    const p = radial(a, r, t + .021 * sin(3 * a + seed) + .009 * sin(6 * a + 4 * t))
    p.x = rx * (p.x + .071 * sin(seed + t * 2.27))
    p.z *= rz
    p.y *= h
    return { p, quartz, gain: 1 + .15 * lip - .55 * joint + .1 * fluting }
  }
  for (let j = 0; j <= beds; j++) {
    const t = j / beds * 1.35 - .35
    for (let i = 0; i <= sides; i++) {
      const a = turn * i / sides
      const { p, quartz: pale, gain } = surface(a, t)
      shade.lerpColors(clay, slate, winter ? .79 : .36 + .25 * cos(6.14 * t + seed)).lerp(quartz, pale * .66)
      body.point(p, shade, gain * (.59 + .42 * smoothstep(t, -.09, .71)), span * i / sides, p.y)
    }
    if (j) body.row(sides + 1, true)
  }
  const peak = h + min(rx, h, rz) * .146
  let last = 0
  for (let k = 0; k < 8; k++) {
    const t = k / 8
    for (let i = 0; i <= sides; i++) {
      const { p, gain } = surface(turn * i / sides, 1)
      p.x *= 1 - t
      p.z *= 1 - t
      p.y += (peak - p.y) * (1 - (1 - t) ** 3)
      last = cushion.point(p, 0xffffe7, gain + t * .17, p.x, -p.z)
    }
    if (k) cushion.row(sides + 1, true)
  }
  const top = cushion.point(new V(0, peak, 0), 0xfffee3, 1, 0, 0)
  for (let i = last - sides; i < last; i++) cushion.face(i, i + 1, top)
  return [body.finish('Iron stains between the beds'), cushion.finish('Turf on the upper ledges')]
}

type Rock = [x: number, z: number, rx: number, height: number, rz: number, base?: number]

const rift: Rock[] = [
  [-17.91, -13.84, 2.81, 8.3, 3.61], [-14.1, -16.32, 3.17, 13.51, 2.94],
  [-9.01, -17.63, 2.92, 9.3, 2.47], [-3.43, -18.41, 2.49, 6.1, 3.7],
  [3.1, -16.2, 3.1, 11.6, 2.13], [6.34, -14.75, 2.57, 8.4, 1.73],
  [16.6, -15.79, 2.77, 13.3, 3.07], [19.03, -9.3, 2.16, 7.17, 3.11],
  [18.62, 9.19, 2.44, 6.8, 3.83], [15.61, 15.42, 3.03, 11.27, 2.63],
  [9.32, 17.63, 3.53, 8.17, 2.51], [.31, 17.43, 4.17, 6.96, 2.64],
  [-7.46, 18.74, 3.93, 7.87, 3.18], [-17.36, 18.52, 4.13, 9.81, 3.62],
]

// The water spills over a roof, not down a flat face. From the water's
// edge it is possible to step right underneath and see out through it.
const grotto: Rock[] = [
  [11.34, -15.07, 2.61, 5.45, 1.14, -.07],
  [9.44, -12.93, .89, 3.49, 1.49, -.32], [13.37, -12.84, .92, 3.79, 1.47, -.37],
  [8.41, -12.31, 1.24, 1.92, 1.38], [14.9, -12.24, 1.22, 1.85, 1.06],
  [8.48, -9.63, .69, .66, .76], [14.18, -10.29, .72, 1.26, .92],
]

const skerries: Rock[] = [
  [4.12, -12.47, 1.63, 2.18, 1.49, -.39], [5.78, -10.26, 1.34, 1.26, 1.63, -.48],
  [6.25, -8.93, .67, .81, 1.14, -.57], [6.92, 12.3, 1.73, 2.1, 2.61, -.5],
  [8.49, 9.7, 1.22, 2.03, 1.66, -.83], [9.33, 7.25, 1.51, 1.94, 1.36, -1.31],
  [14.74, -22.21, 4.93, 10.31, 3.73, -3.6], [8.36, -18.01, 3.37, 6.9, 3.14, -2.85],
  [19.58, 28.72, 5.48, 12.91, 5.08, -3.63], [37.12, -29.35, 3.73, 8.87, 4.96, -3.63],
]

function caprock(s: Stage) {
  const g = new Growth()
  const ends: V[][] = [[], []]
  const ledge = [[-2.4, 3.19], [-1.94, 2.94], [-1.11, 2.58], [0, 2.51],
    [1.11, 2.58], [1.94, 2.91], [2.4, 3.19]]
  for (let j = 0; j < ledge.length - 1; j++) {
    const [x, y] = ledge[j], [dx, dy] = ledge[j + 1]
    for (let k = j ? 1 : 0; k <= 13; k++) {
      const px = x + k / 13 * (dx - x), base = y + k / 13 * (dy - y)
      for (let i = 0; i <= 76; i++) {
        const a = turn * i / 76
        const ripple = .047 * sin(px * 12 + a * 7) + .043 * sin(17 * a + px * 2.28)
        const radius = 1 + ripple
        const p = new V(px, base + (.55 + .54 * cos(a)) * radius, (1.31 + .17 * sin(3.6 * px)) * sin(a))
        if (!j && !k) ends[0].push(p)
        if (j === ledge.length - 2 && k === 13) ends[1].push(p)
        g.point(p, 0xb7b6b0, .77 + ripple * 2 + .26 * cos(a), a * .96, px)
      }
      if (j || k) g.row(77, true)
    }
  }
  ends.forEach((ring, i) => {
    const hub = g.point(new V(i ? 2.49 : -2.49, 3.72, 0), 0xbcbab1, .87, 0, 3.72)
    for (const p of i ? ring : ring.reverse()) {
      const index = g.point(p, 0xc7c4aa, .83, p.z, p.y)
      if (index > hub + 1) g.face(hub, index - 1, index)
    }
  })
  plant(s.fixed, g.finish('The overhang behind the water'), grain('slate', 1.49, .91))
    .position.set(spring.x, 0, -13.06)
}

// Small fragments have the same geology as their parent beds. Scatter in
// groups along the banks, so the scale reads from arm's length as well.
function shingle(s: Stage, site: Site) {
  const rng = random(461)
  const banks: Matrix4[][] = [[], [], []]
  for (let i = 0; i < 456; i++) {
    const a = i * 2.3999
    let x: number, z: number
    if (site === 'shore') {
      z = (rng() - .5) * 37
      x = beach(z) + .94 - 1.72 * rng() ** .73
      if (abs(z) < 2.81) continue
    } else if (site === 'hillock' && i % 3) {
      x = (rng() - .5) * 48
      if (abs(x) < 1.21) continue
      z = streamZ(x) + (i % 2 ? 1 : -1) * (.73 + rng() * .43)
    } else {
      const r = 1.65 + .74 * rng()
      x = spring.x + r * sin(a) / .87
      z = spring.z + r * cos(a)
      if (site === 'gulch' && z < spring.z && abs(x - spring.x) < .81) continue
    }
    const r = .021 + .124 * rng() ** 3
    banks[i % banks.length].push(frame(x, s.heightAt(x, z) - r * .23, z, a, r))
  }
  banks.forEach((positions, i) => {
    const [slab, top] = ledge(3 + i, 15, 7, 1, .63, .77, false)
    for (const shape of [slab, top]) {
      const mesh = plant(s.fixed, shape, grain('slate', 7.1, .86), positions.length)
      positions.forEach((m, j) => mesh.setMatrixAt(j, m))
    }
  })
}

export function strata(s: Stage, site: Site) {
  const winter = site === 'shore'
  const beds = winter ? skerries : site === 'gulch' ? [...grotto, ...rift] : grotto
  for (const [i, [x, z, w, h, d, y = ground(site, x, z) - .32]] of beds.entries()) {
    const [body, crown] = ledge(i * PI * .81, 96, 62, w, h, d, winter)
    const rock = plant(s.fixed, body, grain('slate', 1.81, winter || i < 7 ? .79 : .22))
    const turf = plant(s.fixed, crown, grain(winter ? 'limestone' : 'moss', 1.24, .26))
    rock.position.set(x, y, z)
    turf.position.copy(rock.position)
    if (abs(x) - w < 19 && abs(z) - d < 16) s.block(x, z, 2.26 * w, 2.26 * d)
  }
  if (!winter) caprock(s)
  shingle(s, site)
}
