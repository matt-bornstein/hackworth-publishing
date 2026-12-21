import { Color, Matrix4, Vector3 as V } from 'three'
import { tree } from '../../../world/botany/crown'
import { Growth, leaves, plant, pose, radial, spiral, turn } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { ground, protectedGround, type Site } from './layout'
import { grain } from './woodcraft'

const { abs, cos, max, sin } = Math

// Deliberate windows through the first line: the western road into the
// marsh, the stream and its high source, the break in the north-west
// through which the sky light slants across the open ground.
const edges = [
  [-18.2, -9.47, 14.3], [-15.64, -6.25, 12.8], [-16.21, -13.59, 10.1],
  [-13.76, -8.38, 12.15], [-1.03, -14.29, 9.74], [1.62, -13.3, 11.73],
  [5.47, -9.72, 12.3], [8.61, -6.1, 11.91], [15.96, -14.32, 15.45],
  [17.98, -5.61, 10.62], [13.6, -4.51, 12.65], [8.4, 6.25, 10.74],
  [16.92, 4.3, 13.34], [15.47, 8.11, 8.9], [17.74, 13.86, 13.74],
  [7.37, 14.66, 12.93], [2.78, 12.34, 9.91], [-2.28, 15.16, 14.28],
  [-6.65, 13.24, 11.7], [-9.17, 6.16, 13.14], [-16.93, 5.67, 15.12],
  [-17.3, 13.41, 12.77],
]

// Only the farthest belts use cut foliage. Every spray is bent around an
// actual fork, at a fixed angle to the prevailing wind. The stems remain
// separate so one can still look through the grove from a distant path.
function sapling(seed: number) {
  const rng = random(seed + 803), wood = new Growth(), tips = new Growth(p => max(0, p.y - 2.4) * .016)
  const tall = seed % 2 === 1
  const growth = Array.from({ length: 9 }, (_, i) => radial(.93 * seed, .071 * i + .07 * sin(i), i - .37))
  wood.sweep(growth, [.54, .39, .31, .28, .27, .24, .21, .16, .09], 9, 0xe9d6bc, .082)
  function spray(p: V, a: number, pitch: number) {
    const frame = pose(p, a, pitch, 1.16 + .46 * rng(), 2.6 * rng() - 1.3)
    for (let j = 0; j <= 2; j++) {
      const v = j / 2
      for (let i = 0; i <= 2; i++) {
        const u = i / 2
        const q = new V((u - .5) * 1.23, v, .27 * sin(v * 2.7) - .4 * (u - .5) ** 2)
        tips.point(q.applyMatrix4(frame), 0xe7ffd7, (.44 + .41 * v + .05 * p.y), u, v)
      }
      if (j) tips.row(3)
    }
  }
  for (let i = 0; i < 12; i++) {
    const a = spiral * i + rng() * .37
    const width = (tall ? 1.42 : 2.6) * (.88 + .27 * rng()) * (1 - .78 * (i / 11) ** 4)
    const p = growth[3 + Math.floor(i * .45)]
    const b = p.clone().add(radial(a, .43 * width, .97)), c = p.clone().add(radial(a, width, .96 + rng()))
    wood.sweep([p, b, c], [.127, .103, .053], 5, 0xffdfb6, .08)
    for (let j = 0; j < 5; j++) {
      const u = j / 4, angle = a + (j % 2 ? 1 : -1) * (1 - .38 * u)
      const node = b.clone().lerp(c, u)
      const tip = node.clone().add(radial(angle, .6, .28))
      wood.sweep([node, tip], [.061, .013], 3, 0xdcb185, .05)
      spray(node, angle, 1.19)
      spray(tip, angle - .31, .58)
      spray(tip, angle + .51, 1.75)
    }
  }
  return [wood.finish('Beyond the trail · light between stems'), tips.finish('Distant folded sprays')]
}
const family = [1, 2, 3, 4].map(sapling)

function distance(s: Stage, site: Site) {
  const rng = random(8153)
  const aloft = site === 'canopy'
  for (let sector = 0; sector < 8; sector++) {
    const forms: Matrix4[][] = family.map(() => [])
    for (let i = 0; i < 38; i++) {
      const a = (sector + rng()) * turn / 8
      const r = 28 + (i % 3) * 13 + 6.7 * rng()
      const x = r * sin(a), z = r * cos(a)
      if (site === 'shore' && x > 2) continue
      // Project along atmosphere.ts's bearing, allowing for the spread
      // of the *crowns*, not just the trunks. The final belt crosses
      // behind this gap below the line of sight to the moon.
      if ((z < 0 && abs(x - .58 * z) < (r < 48 ? 10.6 : 3.2)) || (x < 0 && abs(z) < 3.7)) continue
      const h = (aloft ? 1.83 : 1.18) + 1.09 * rng()
      const y = ground(site, x, z) - (aloft ? 18 : .3)
      const frame = pose(new V(x, y, z), a + 3 * rng(), .03 * rng(), h)
      forms[i % family.length].push(frame.scale(new V(.79 + .24 * rng(), 1, .88 + .26 * rng())))
    }
    forms.forEach((positions, i) => {
      if (!positions.length) return
      const [wood, foliage] = family[i]
      const stems = plant(s.fixed, wood, grain('bark'), positions.length)
      const tips = plant(s.fixed, foliage, leaves(i % 2 ? 'bough' : 'sprig'), positions.length)
      positions.forEach((m, j) => {
        stems.setMatrixAt(j, m)
        tips.setMatrixAt(j, m)
        tips.setColorAt(j, new Color(0xdbf1fd).lerp(new Color(0xffedab), rng()).multiplyScalar(.56 + .46 * rng()))
      })
    })
  }
}

export function grove(s: Stage, site: Site) {
  for (const [x, z, h] of edges) {
    const aloft = site === 'canopy'
    if (aloft ? Math.hypot(x, z) < 12 : protectedGround(site, x, z, .93)) continue
    const height = aloft ? h + 6.6 : h
    const trunk = tree(s.fixed, x, z, height)
    trunk.position.y = ground(site, x, z) - (aloft ? 18 : .06)
    trunk.name = 'Second growth · around the walk'
    if (!aloft) s.block(x, z, h * .125, h * .125)
  }
  distance(s, site)
}
