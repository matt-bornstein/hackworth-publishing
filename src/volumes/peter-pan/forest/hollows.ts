import { Color, MathUtils, Vector3 as V, type BufferGeometry, type Group } from 'three'
import { OldGrowth } from '../../../world/botany/bark'
import { atlas, Growth, leaves, levels, plant, pose, radial, spiral, turn } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import { branchlets, type Shoot } from '../../../world/botany/shoots'
import type { Stage } from '../../../world/stage'
import { group, half, random } from '../../../world/workshop'
import { perch, trees, type Tenant } from './layout'
import { grain } from './woodcraft'

const { abs, asin, cos, max, min, PI, sin } = Math
const { lerp, smoothstep } = MathUtils

// Radius at the breast, high fork, crown spread, direction of growth, bark.
// The twins grew from the same stool; one has forked towards the other.
const studies: Record<Tenant, [number, number, number, number, number]> = {
  curly:    [.69, 11.6, 3.75, -.68, 0xecd3b5],
  tootles:  [.72, 14.3, 3.17, 2.66, 0xd0bcaa],
  twin1:    [.65, 12.1, 3.34, 1.65, 0xdeeddd],
  peter:    [.68, 15.3, 4.49, 3.37, 0xf4daa1],
  twin2:    [.67, 11.9, 3.46, -1.5, 0xdfedd4],
  nibs:     [.74, 13.7, 4.18, 2.44, 0xc2c6bf],
  slightly: [.84, 10.2, 4.53, -.48, 0xf1dcb2],
  wendy:    [.71, 12.4, 3.82, -2.9, 0xf9c9b8],
  john:     [.66, 14.4, 2.92, -1.3, 0xbbcfba],
  michael:  [.57, 9.68, 2.89, .83, 0xdedebe],
}

/** An open U-section up to the crown of the entrance, a closed bole
 * above it. The two rolled returns connect the rough outer skin to the
 * pale wood of the passage, including the underside of the arch. */
function carve(id: Tenant, seed: number) {
  const [girth, height, reach, heading, tint] = studies[id]
  const { radius } = trees[id], cut = id === 'slightly'
  const rand = random(3991 * seed), phase = rand() * turn
  const shell = new Growth(), core = new Growth(), lips = new Growth()
  const limbs = new OldGrowth(seed, tint), vines = new Growth(), ivy = new Growth(p => max(0, p.y - 1.4) * .006)
  const spring = cut ? 2.07 : 1.73, rise = radius * 1.25
  const arch = spring + rise
  const crops = (y: number) => girth * (1 - .26 * smoothstep(y, 2.4, 4.86) - .6 * smoothstep(y, 4.86, height))
  const lean = (y: number) => {
    const t = smoothstep(y, arch, height)
    return radial(heading, t * (1.38 + .54 * sin(y)), y).add(radial(heading + half,
      (sin(1.52 * y + phase) * .163 + .13 * sin(3.28 * y)) * smoothstep(y, arch, 5)))
  }
  const span = Math.round(girth * turn)

  function bark(a: number, y: number, edge = 1) {
    // The bark breaks into overlapping plates, with the long shakes darkest
    // on the damp side. Ease the relief off where the lips roll inside.
    const drift = sin(7 * a + 2.16 * y + phase) + .63 * sin(13 * a - 2.88 * y)
    const folds = cos(5 * a + .83 * y + phase) + .48 * drift
    const split = max(0, cos(34 * a + 1.89 * drift + .54 * sin(12 * y + 7 * a))) ** 4
    const plate = .48 + .52 * sin(11 * a + y * 4.5 + phase)
    const foot = (1 - smoothstep(y, -.1, 1.17)) * max(0, sin(7 * a + phase)) ** 6
    const r = crops(y) * (1 + edge * (.061 * folds - .041 * split * plate)) + .17 * foot * edge
    return { r, light: (.96 + .106 * folds - .49 * split * plate) * (.61 + .5 * smoothstep(y, -.1, .85)), plate }
  }

  // y follows a quarter-ellipse above the spring, so that the underside
  // meets the jambs tangentially instead of in a sharp vertical notch.
  const rows: [y: number, opening: number][] = []
  for (let j = 0; j < 70; j++) rows.push([j / 70 * spring, 1])
  for (let j = 0; j <= 22; j++) rows.push([spring + rise * sin(half * j / 22), cos(half * j / 22)])
  for (let j = 1; j <= 58; j++) rows.push([lerp(arch, height, (j / 58) ** 1.45), 0])

  const edges: [V, V][][] = [[], []]
  rows.forEach(([y, opening], j) => {
    const center = lean(y)
    const outer = asin((radius + .061) / girth * opening)
    const inner = asin(.978 * opening)
    const bore = radius + .037 * smoothstep(y, 0, .13)
    for (let i = 0; i <= 160; i++) {
      const a = lerp(outer, turn - outer, i / 160)
      const ease = 1 - opening * (1 - smoothstep(min(i, 160 - i), 0, 8))
      const { r, light, plate } = bark(a, y, ease)
      const p = radial(a, r).add(center)
      const lichen = plate + .28 * sin(15 * a - y * 7) - .44 * y
      shell.point(p, lichen > .74 ? 0xaaca69 : tint, light, span * a / turn + .033 * sin(y * 5), y)
    }
    if (j) shell.row(161, y >= arch)
    if (y > arch) return
    for (let i = 0; i <= 64; i++) {
      const a = lerp(turn - inner, inner, i / 64)
      const flake = sin(26 * a + 4.12 * y) * cos(y * 7 - a * 9.6)
      const r = bore + .009 * flake * sin(PI * i / 64) * smoothstep(y, 0, .2)
      core.point(radial(a, r, y), cut ? 0xffe2bb : 0xc49369, .28 + .12 * flake, y, a * radius)
    }
    if (j) core.row(65)
    edges.forEach((edge, k) => {
      const sign = k ? -1 : 1
      edge.push([radial(sign * inner, bore, y), radial(sign * outer, crops(y), y)])
    })
  })
  for (const [k, edge] of edges.entries()) {
    edge.forEach(([inside, outside], j) => {
      const sign = k ? -1 : 1
      const a = max(j - 70, 0) * half / 22
      for (let i = 0; i <= 24; i++) {
        const u = k ? 1 - i / 24 : i / 24, p = inside.clone().lerp(outside, u)
        const chop = cos(13 * p.y + u * 6) * cos(54 * u - 8 * p.y)
        const roll = sin(u * PI) * (cut ? .013 + .003 * chop : .019 + .006 * chop)
        p.x -= sign * roll * cos(a)
        p.y -= roll * sin(a)
        const band = abs(sin(u * 51 + 3 * cos(p.y * 3.18) + .38 * chop))
        const color = u > .91 ? 0x955337 : cut ? 0xffe1a1 : 0xe2a36f
        lips.point(p, color, (.45 + u * .69) * (.85 + .25 * band + .13 * chop), p.y + .31 * a, p.z)
      }
      if (j) lips.row(25)
    })
  }

  // Open shaft through the cut terrain. The shaft goes well below the
  // last visible foot position. No decal, false floor or painted hole.
  for (let j = 0; j <= 25; j++) {
    const y = -3.92 * (1 - j / 25)
    for (let i = 0; i <= 96; i++) {
      const a = -turn * i / 96
      core.point(radial(a, radius + .013 * sin(7 * a - y) * min(-y, 1), y), 0xcf9661,
        .258 * Math.exp(y * 1.97), y, a * radius)
    }
    if (j) core.row(97, true)
  }
  // Close the distant foot and the hollow's ceiling. The top of the
  // trunk itself finishes in the last fork, high above the arch.
  for (const [y, rim, sign] of [[-3.92, radius + .02, 1], [arch - .003, radius + .045, -1]]) {
    const hub = core.point(new V(0, y - sign * .13, 0), 0x36241b, .11)
    for (let i = 0; i <= 64; i++) {
      const p = radial(sign * turn * i / 64, rim, y)
      const n = core.point(p, 0x4b3223, .24, p.x, p.z)
      if (i) core.face(hub, n - 1, n)
    }
  }

  // Root flares split before reaching the turf. Leave the front fan open
  // at each tree: even a booted foot must have a clear path into the bole.
  for (let j = 0; j < 9; j++) {
    const a = .91 + (turn - 1.82) * j / 8
    const points = [radial(a, girth * .93, 1.17), radial(a, girth, .73), radial(a, girth + .064, .39),
      radial(a, girth + .128, .16), radial(a + .087, girth + .22, .04),
      radial(a + .129, girth + .49, .009), radial(a + .104, girth + .73, -.072),
      radial(a + rand() * .12, girth + .88, -.126)]
    limbs.buttress(a, points, [.073, .123, .163, .162, .112, .062, .034, .005])
    for (const side of [-1, 1]) {
      limbs.feeder([points[4], ...[.2, .43, .58, .73].map(u => points[4].clone()
        .add(radial(a + side * (.51 - .23 * u), u, -.09 * u - .16 * u ** 2)))], [.055, .047, .037, .021, .004])
    }
  }

  // Old creepers make spirals on the shaded cheek, with little branchlets
  // and heart-shaped leaves coming out of the bark instead of a flat print.
  for (let i = 0; i < (id === 'curly' ? 6 : id === 'wendy' ? 4 : 2); i++) {
    const path: V[] = []
    const length = 3.7 + 1.95 * rand()
    for (let j = 0; j <= 81; j++) {
      const y = length * j / 81
      const a = (i % 2 ? -1 : 1) * (1.09 + .26 * i + y * .47 + .13 * sin(phase + y * 5.62))
      const r = bark(a, y).r + .013
      const p = radial(a, r).add(lean(y))
      path.push(p)
      if (j > 3 && j % 2) {
        const tip = p.clone().add(radial(a + (j % 4 > 1 ? 1 : -1), .12, .041))
        ivy.sweep([p, tip], [.005, .002], 4, 0x77924b)
        leaf(ivy, 'vine', tip, radial(a + cos(j), .12, -.126), .067, j % 3 ? 0x568348 : 0x83a048, a)
      }
    }
    vines.sweep(path, path.map((_, j) => .038 - .00038 * j), 9, 0xced68a, .086)
  }

  const shoots: Shoot[] = []
  for (let i = 0; i < 11; i++) {
    const a = heading + i * spiral + .19 * rand(), t = i / 10
    const y = lerp(4.08, height, t)
    const r = reach * (1 - .77 * t ** 2) * (.82 + .28 * rand())
    const h = 1.83 + 1.41 * rand()
    const p = lean(y)
    const branch = Array.from({ length: 11 }, (_, k) => {
      const u = k / 10
      return p.clone().add(radial(a + .11 * sin(6.84 * u), r * u ** 1.47, h * u + .26 * sin(u * 7.1)))
    })
    limbs.bough(branch, branch.map((_, k) => (.28 - .0193 * k) * (1 - t * .58)), 0)
    for (let j = 0; j < 4; j++) {
      const b = a + (j % 2 ? -1 : 1) * (1.3 - j * .269)
      const base = branch[4 + 2 * j]
      const fork = Array.from({ length: 6 }, (_, k) =>
        base.clone().add(radial(b + .19 * cos(k * .97), (.19 + .091 * rand()) * k, .18 * k + .098 * sin(k))))
      limbs.bough(fork, [.102, .094, .077, .054, .047, .029], 1)
      for (let k = 0; k < 3; k++) {
        const c = b + (k - 1) * 1.01, q = fork[3 + k]
        const twig = [q, ...[.28, .47, .68].map(d => q.clone().add(radial(c + .12 * rand(), d, d * (.29 + .71 * rand()))))]
        limbs.bough(twig, [.036, .025, .017, .011], 2)
        for (let n = 1; n <= 3; n++) {
          const frame = pose(twig[n], c + (n - 2) * 1.13, .92 + .94 * rand(), 1.06 + .45 * rand(), rand() * turn)
          shoots.push({ frame, hue: rand(), sun: .44 + .34 * t + .23 * rand() })
        }
      }
    }
  }

  // A colony of turkey tails. The stepped shelves emerge from the
  // measured bark surface, so neither their rims nor their roots float.
  const shelves = new Growth()
  for (let i = 0; i < 13; i++) {
    const a = (seed % 2 ? 1 : -1) * (1.27 + .44 * sin(i) + .021 * i)
    const y = .41 + .087 * i + .023 * sin(seed + i)
    const foot = radial(a, bark(a, y).r - .035, y)
    const radius = .118 + .071 * rand()
    const tones = [0x744631, 0xc3a36a, 0xf1da9d, 0xffe6ae, 0xf3b64c, 0xb6621b, 0xc17c36, 0x965034, 0x643829]
    const border = [.056, .52, .89, 1, .965, .894, .791, .609, .023]
    border.forEach((width, j) => {
      for (let k = 0; k <= 32; k++) {
        const b = a + 2.96 * (k / 32 - .5)
        const r = width * radius * (1 + .081 * cos(b * 9) + .043 * sin(b * 18))
        const h = .0062 * j - .024 + .032 * r + .006 * sin(4 * b)
        const p = foot.clone().add(radial(b, r, h))
        shelves.point(p, tones[j], .59 + .072 * j, ...atlas(1, k / 32, j / 8))
      }
      if (j) shelves.row(33)
    })
  }
  if (cut) {
    for (let i = 0; i < 37; i++) {
      const side = i % 2 ? -1 : 1
      const x = side * (.47 + .28 * rand()), z = .75 + .31 * rand()
      for (let j = 0; j <= 22; j++) {
        const t = j / 22, a = t * 8.53 + i
        for (const d of [-.007, .007]) {
          const p = new V(x + side * .068 * t + d, .014 + .014 * sin(a), z + .024 * cos(a))
          shelves.point(p, 0xeec683, .67 + .32 * t, ...atlas(1, d > 0 ? .7 : .31, t))
        }
        if (j) shelves.row(2)
      }
    }
  }
  return {
    bark: shell.finish(`${id} · living bark between the root flares`),
    core: core.finish(`${id} · hollow and chute`),
    lips: lips.finish(cut ? 'Slightly · the whittled jambs' : `${id} · exposed rings of the return`),
    limbs: limbs.finish(`${id} · roots, collars, fork and twig`),
    vines: vines.finish(`${id} · climbing stems`),
    ivy: ivy.finish(`${id} · pendant ivy`),
    shelves: shelves.finish(cut ? 'Slightly · curled shavings and brackets' : `${id} · bracket fungi`),
    shoots,
  }
}

// Store just the wood and positions, never a stage, material, or texture.
// Repeated visits and the return in the snow keep the same individual tree.
const cuttings = new Map<Tenant, ReturnType<typeof carve>>()
let farLeaves: BufferGeometry | undefined

function canopy(tree: Group, shoots: Shoot[], ash: boolean) {
  const [near, middle, far] = levels(tree, 0, 0, 6.3, 13.8)
  branchlets(near, shoots, ash, false, true, .9)
  branchlets(middle, shoots, ash, false, false, .9)
  if (!farLeaves) {
    const spray = new Growth(p => max(0, p.y) * .061)
    for (let j = 0; j < 5; j++) spray.blade(new V(0, .12 * j, 0),
      radial(spiral * j, .29, .38), .16, .022, 0x769840, 1)
    farLeaves = spray.finish('Never trees · far leaf tips')
  }
  const tips = plant(far, farLeaves, leaves(), shoots.length)
  const shade = new Color()
  shoots.forEach(({ frame, sun }, i) => {
    tips.setMatrixAt(i, frame)
    tips.setColorAt(i, shade.setScalar(sun))
  })
}

export function hollow(s: Stage, id: Tenant) {
  const { x, z, yaw, radius } = trees[id]
  const tree = group(s.fixed, x, 0, z, yaw)
  tree.name = `Hollow tree · ${id}`
  const seed = Object.keys(studies).indexOf(id) + 1
  if (!cuttings.has(id)) cuttings.set(id, carve(id, seed))
  const shape = cuttings.get(id)!
  for (const g of [shape.bark, shape.limbs, shape.vines]) plant(tree, g, grain('bark'))
  for (const g of [shape.core, shape.lips]) plant(tree, g, grain('timber', .94))
  plant(tree, shape.ivy, leaves())
  plant(tree, shape.shelves, leaves())
  canopy(tree, shape.shoots, id === 'twin1' || id === 'twin2' || id === 'michael' || id === 'nibs')
  // Behind the cheeks is a pit, not an observer floor. Stop at its lip,
  // allowing a closer look from the cut face than from either side.
  const r = studies[id][0] + .155, pit = radius + .031
  const dx = sin(yaw), dz = cos(yaw), alongX = abs(dx) > .5
  const block = (u: number, v: number, w: number, d: number) =>
    s.block(x + dz * u + dx * v, z - dx * u + dz * v, alongX ? d : w, alongX ? w : d)
  block(0, (pit - r) / 2, r * 2, pit + r)
  for (const sign of [-1, 1]) block(sign * (pit + r) / 2, (pit + r) / 2, r - pit, r - pit)
}

export function lookout(s: Stage) {
  const g = new Growth()
  const path = [new V(-5.35, 3.58, 5.4), new V(-5.13, 3.24, 4.72), new V(-4.97, 3.07, 3.53),
    new V(-4.53, 2.76, 2.87), new V(-3.86, 2.69, 2.34), new V(...perch).setY(perch[1] - .056),
    new V(-2.97, 2.771, 1.58), new V(-2.87, 3.14, 1.39)]
  g.sweep(path, [.28, .24, .19, .142, .089, .056, .04, .017], 32, 0xf5e2bc, .061)
  const tips = new Growth(p => max(0, p.y - 2.7) * .054)
  for (let i = 0; i < 8; i++) {
    const p = path[i < 4 ? 2 : 7], a = i * spiral
    const node = p.clone().add(radial(a, .28, .12))
    tips.sweep([p, node], [.017, .004], 6, 0x785734)
    for (let j = 0; j < 7; j++) leaf(tips, 'oak', node, radial(a + j * spiral, .21, .08 * sin(j)), .086, 0x82963e, j)
  }
  plant(s.fixed, g.finish('Tink · the watching bough'), grain('bark'))
  plant(s.fixed, tips.finish('Tink · hiding leaves'), leaves())
}
