import * as T from 'three'
import { Vector3 as V } from 'three'
import { contact, group, material, random, texture } from '../workshop'
import { OldGrowth } from './bark'
import { Growth, leaves, levels, plant, pose, radial, spiral, turn } from './growth'
import { branchlets, type Shoot } from './shoots'

/** A few inherited growth habits, rather than a fresh copy of every vertex
 * for every tree. All four LODs grow from the very same joints. */
function grow(seed: number) {
  const rand = random(seed * 78123 + 43825)
  const ash = seed % 3 === 1
  const wood = [new Growth(), new Growth(), new Growth()]
  const shoots: Shoot[] = []
  const jitter = () => rand() * 2 - 1
  const bark = ash ? 0xe9eadc : 0xf4e5d1
  const close = new OldGrowth(seed, bark)
  // Keep both high-resolution meshes under the 16-bit index limit.
  const limbs = new OldGrowth(seed + 7, bark)
  const lean = radial(turn * rand(), .075 * (rand() + .45))
  const trunk = [-.24, -.025, .14, .33, .58, .87, 1.3, 1.78, 2.24, 2.53, 2.83, 3.16,
    3.53, 3.9, 4.24, 4.71, 5.17, 5.65, 6.18].map(y =>
    lean.clone().multiplyScalar(y).add(new V(.07 * Math.sin(y * 2) + .024 * jitter(), y,
      .078 * (1 - Math.cos(y * 1.6)) + .019 * jitter())))

  function limb(path: V[], radii: number[], sides: number, grain: number, color = bark, furthest = 2) {
    for (let i = 0; i <= furthest; i++) {
      const keep = (_: unknown, j: number) => j % (i + 1) === 0 || j === path.length - 1
      wood[i].sweep(path.filter(keep), radii.filter(keep), Math.max(3, Math.ceil(sides / (1 + .73 * i))), color, grain)
    }
  }
  const radii = [.67, .53, .447, .394, .358, .333, .31, .302, .284, .293, .269, .251,
    .223, .212, .184, .166, .153, .119, .089].map(r => r * (ash ? .87 : 1))
  limb(trunk, radii, 28, .085)

  // Raised buttresses divide and disappear below ground independently.
  for (let i = 0; i < 9; i++) {
    const a = i * turn / 9 + jitter() * .16, r = .8 + rand() * .46
    const path = [trunk[5].clone().add(radial(a, .115, -.12)), radial(a, .236, .48),
      radial(a, .357, .239), radial(a, .478, .089), radial(a + jitter() * .09, .66 * r, .025),
      radial(a + jitter() * .1, .89 * r, -.035), radial(a + jitter() * .17, 1.18 * r, -.034),
      radial(a + jitter() * .17, 1.51 * r, -.11)]
    const widths = [.1, .155, .186, .16, .113, .095, .048, .018].map(x => x * r)
    limb(path, widths, 11, .12, 0xd2ce9a, 1)
    close.buttress(a, path, widths)
    for (const s of [-1, 1]) {
      const root = [path[4], ...[.23, .43, .67, .88].map(t =>
        path[4].clone().add(radial(a + s * (.53 + rand() * .36), t * r, -.021 - t ** 2 * .19)))]
      const taper = [.084, .065, .047, .032, .009]
      limb(root, taper, 6, .12, 0xe6dcaf, 0)
      close.feeder(root, taper)
    }
  }
  // The swollen collars of a few long-shed limbs stay below the crown.
  close.bole(trunk, radii)
  for (let i = 0; i < 4; i++) {
    const a = i * spiral + .19, p = trunk[7 + i * 2], r = .29 - i * .022
    const path = [.64, .86, 1.12, 1.25, 1.27, 1.26].map(t => p.clone().add(radial(a, r * t, .132 * t ** 2)))
    limb(path, [.16, .155, .119, .099, .062, .004], 13, .082, 0xcfc2ac, 1)
  }

  // Boughs start steep, then reach out. Knuckles get wider near a fork;
  // alternating lateral buds fill the space between neighbouring scaffolds.
  function branch(p: V, a: number, reach: number, rise: number, radius: number, rank: number) {
    const count = [9, 6, 4][rank], meander = jitter() * .17
    const path = [], widths = []
    for (let i = 0; i <= count; i++) {
      const t = i / count, bow = Math.sin(t * Math.PI)
      const side = reach * (meander * bow + .052 * Math.sin(7 * t) + .046 * jitter() * bow)
      const arc = rise * t + reach * bow * (.165 - .055 * rank + .056 * jitter())
      path.push(p.clone().add(radial(a, reach * t ** (rank ? 1.1 : 1.46), arc)).add(radial(a + Math.PI / 2, side)))
      widths.push(radius * (1 - t * .73) * (i === 1 ? 1.08 : 1 + .078 * jitter()))
    }
    limb(path, widths, [12, 7, 4][rank], .058, bark, rank === 2 ? 1 : 2)
    limbs.bough(path, widths, rank)
    return path
  }
  for (let i = 0; i < 11; i++) {
    const a = i * spiral + .21 * jitter(), top = i / 10
    const width = (ash ? 1.92 : 2.28) - 1.68 * top ** 3 + .26 * jitter()
    const main = branch(trunk[8 + i], a, width, 1.39 + .45 * jitter() + (ash ? .36 : 0), .178 - .089 * top, 0)
    for (let j = 0; j < 4; j++) {
      const b = a + [1.08, -1.13, .61, -.24][j] + jitter() * .4
      const reach = (1.06 + jitter() * .35) * (1 - .32 * top)
      const fork = branch(main[3 + j * 2], b, reach, .85 + jitter() * .66, .076 - j * .009, 1)
      for (let k = 0; k < 3; k++) {
        const c = b + [.98, -.82, .14][k] + jitter() * .58
        const twig = branch(fork[2 + k * 2], c, .49 + rand() * .32, .32 + .54 * jitter(), .032 - k * .005, 2)
        for (let n = 0; n < 3; n++) {
          const p = twig[n + 2], az = c + [1.31, -1.41, .06][n] + .63 * jitter()
          const pitch = 1.36 + jitter() * .82 - .58 * top
          const scale = (.82 + rand() * .4) * (ash ? 1.11 : 1)
          const sun = .52 + .28 * T.MathUtils.smoothstep(p.y, 3, 8) + .073 * Math.hypot(p.x, p.z)
          shoots.push({ frame: pose(p, az, pitch, scale, jitter() * 1.42), sun: sun * (.8 + .55 * rand()), hue: rand() })
        }
      }
    }
  }
  const height = Math.max(...shoots.map(s => new V(0, .94, .07).applyMatrix4(s.frame).y)) + .12
  const species = ash ? 'White ash' : 'Oak'
  const carved = close.finish(`${species} • fissured bark and roots`)
  const forks = limbs.finish(`${species} • branch collars and forks`)
  carved.deleteAttribute('bend')
  forks.deleteAttribute('bend')
  return { ash, height, shoots, forks, wood: [carved, ...wood.map(w => w.finish(`${species} • bole and forks`))] }
}

const stretch = (p: V) => .072 * Math.max(p.y, 0) ** 1.4

function leaflets() {
  const g = new Growth(stretch)
  for (let i = 0; i < 4; i++) {
    const t = .2 + i * .197, a = i * spiral
    const p = new V(.024 * Math.sin(6.2 * t), t, .06 * Math.sin(2 * t))
    const tip = radial(a, .143 + .072 * Math.sin(13 * t), .051 + .123 * Math.cos(6 * t))
    g.blade(p, tip, .044 + .016 * Math.cos(a), .028, i % 2 ? 0xf4f5dc : 0xffffff, 1, 0, Math.sin(a) * .89)
  }
  return g.finish('Folded terminal leaves')
}

// Only the two distant levels use photographed sprays. They're fixed in
// the branch frame, never camera-facing, and still follow the same wind.
function sprays(far: boolean, autumn: boolean) {
  const g = new Growth(stretch)
  for (let i = 0; i < (far && !autumn ? 1 : 2); i++) {
    const frame = pose(i ? new V(.008, .133, .025) : new V(), i ? 1.43 : 0, i ? .81 : 0,
      i ? .77 : far ? 1.13 : 1, i ? .65 : 0)
    for (let y = 0; y <= 2; y++) {
      for (const u of [0, 1]) {
        const v = y / 2
        const p = new V((u - .48) * .99, v * .95, .14 * Math.sin(v * Math.PI) - .31 * (u - .5) ** 2 + .22 * (u - .5) * v)
        g.point(p.applyMatrix4(frame), 0xffffff, .71 + .5 * v, autumn ? u * .59 + .2 : u, v)
      }
      if (y) g.row(2)
    }
  }
  return g.finish('Forked foliage sprays')
}

const silhouettes = new Map<number, ReturnType<typeof grow>>()
const terminal = leaflets()
const spraysBySeason = [false, true].map(fall => [sprays(false, fall), sprays(true, fall)])

export function tree(parent: T.Object3D, x: number, z: number, h: number, autumn = false) {
  const rand = random((x * 34091 + z * 98857 + h * 4871) | 0)
  const id = Math.floor(rand() * 7)
  if (!silhouettes.has(id)) silhouettes.set(id, grow(id))
  const oak = silhouettes.get(id)!
  const g = group(parent, x, 0, z, rand() * turn)
  const size = h / oak.height
  g.scale.set(size * (.93 + .17 * rand()), size, size * (.92 + .15 * rand()))
  contact(g, 0, 0, 0, 4.3, 4.3)
  const bark = material('tree:bark', () => new T.MeshStandardMaterial({
    vertexColors: true, map: texture('bark'), normalMap: texture('bark-n', true), roughness: .97,
  }))
  const green = new T.Color(autumn ? 0xffbb35 : 0x638541)
  const tips = new T.Color(autumn ? 0xe9511c : 0xa6b94d)
  const filter = new T.Color(autumn ? 0xff592a : 0xd3eefd)
  const gold = new T.Color(autumn ? 0xfff5a4 : 0xfff5b4)
  const habit = .78 + .22 * rand()
  const reach = Math.sqrt(size)
  levels(g, 0, 0, 7.4 * reach, 12.8 * reach, 23 * reach).forEach((part, tier) => {
    plant(part, oak.wood[tier], bark)
    if (tier === 0) plant(part, oak.forks, bark)
    if (tier < 2) return branchlets(part, oak.shoots, oak.ash, autumn, tier === 0, habit)
    const far = tier === 3
    const map = autumn ? 'autumn' : far ? 'bough' : oak.ash ? 'leaf' : 'sprig'
    const sprays = plant(part, spraysBySeason[+autumn][+far], leaves(map), oak.shoots.length)
    const tips3d = far ? undefined : plant(part, terminal, leaves(), oak.shoots.length, false)
    oak.shoots.forEach(({ frame, sun, hue }, i) => {
      const tint = hue * habit
      sprays.setMatrixAt(i, frame)
      sprays.setColorAt(i, filter.clone().lerp(gold, tint).multiplyScalar(sun * (map === 'bough' ? 1.46 : 1.13)))
      if (tips3d) {
        tips3d.setMatrixAt(i, frame)
        tips3d.setColorAt(i, green.clone().lerp(tips, tint).multiplyScalar(sun))
      }
    })
  })
  return g
}
