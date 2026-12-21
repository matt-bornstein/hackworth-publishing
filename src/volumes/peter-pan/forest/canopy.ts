import { CatmullRomCurve3, Vector3 as V } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { pi, radial, sequence, tau, type P, type Workshop } from '../../../furniture/workshop'
import { OldGrowth } from '../../../world/botany/bark'
import { Growth, leaves, levels, plant, pose, radial as polar, spiral } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import { branchlets, type Shoot } from '../../../world/botany/shoots'
import type { Stage } from '../../../world/stage'
import { group, random, spark } from '../../../world/workshop'
import { fibre, frame, grain, make, milk, moss, origin, rind, skin, willow, wood } from './woodcraft'

const { cos, max, sin, sqrt } = Math

// Three little runs opening off the bower: one out to either branch and
// one upstage. Use exactly the ends of the split timbers as the walk limit.
function end(z: number, sign: number) {
  const bower = 5.95 * sqrt(max(0, 1 - ((z - 1.7) / 7.59) ** 2))
  const lookout = z < -4.5 ? max(1.34, 2.27 - .42 * (z + 7.14) ** 2) : 0
  const bay = sign < 0 ? 9.79 - .87 * (z - 3.4) ** 2 : 9.51 - .82 * (z + 1.45) ** 2
  return sign * max(bower, lookout, bay)
}

function platform(s: Stage) {
  const rng = random(1707)
  const port: V[] = [], starboard: V[] = []
  make(s.fixed, 'Split timber · three walks through the treetops', m => {
    for (let i = -42; i <= 46; i++) {
      const z = i / 5, left = end(z, -1), right = end(z, 1)
      s.block((left - 10) / 2, z, 10 + left + .18, .201)
      s.block((right + 10) / 2, z, 10 - right + .18, .201)
      const width = right - left
      const bays = Math.max(1, Math.ceil(width / 4.1))
      let x = left
      for (let j = 1; j <= bays; j++) {
        const next = j === bays ? right : left + width * (j + .18 * sin(i * 7.53)) / bays
        m.block(tone(wood, .76 + .47 * rng()), [(x + next) / 2, -.038, z], [next - x - .003, .076, .196], .009)
        for (const u of [x + .073, next - .073]) {
          m.disc(rind, [u, -.006, z], .016, .014, 11)
          m.disc(willow, [u, -.002, z], .012, .006, 11)
        }
        x = next
      }
      port.push(new V(left + .072, 0, z))
      starboard.push(new V(right - .072, 0, z))
    }
    // Overlap the planks from below with runners, having left real 4 mm
    // daylight between the boards. The light can reach the leaves below.
    for (const sign of [-1, 1]) {
      m.rod(rind, [sign * .89, -.201, -8.48], [sign * .89, -.201, 9.18], .14, .126, 19)
      for (const z of [-4.2, -1.67, .7, 3.54, 5.33]) {
        m.rod(rind, [0, -.236, z], [end(z, sign), -.167, z], .183, .114, 18)
      }
    }
  })
  s.block(0, -8.78, 20, .72)
  s.block(0, 9.65, 20, .9)
  const edge = new CatmullRomCurve3([...port, ...starboard.reverse()], true)
  const posts = edge.getSpacedPoints(82).slice(0, -1)
  make(s.fixed, 'Willow rail · three-ply stays and cross lashings', m => {
    m.tube(rind, posts.map(p => [p.x, -.172, p.z]), .126, 15, 283, true)
    for (const [i, p] of posts.entries()) {
      const q = posts[(i + 1) % posts.length]
      const y = .802 + .054 * sin(i)
      m.rod(rind, [p.x, -.29, p.z], [p.x, y + .092, p.z], .055, .039, 12)
      m.bead(willow, [p.x, y + .09, p.z], [.041, .014, .041])
      for (const height of [.28, .75]) {
        const span = sequence<P>(16, k => {
          const t = k / 15, point = p.clone().lerp(q, t)
          return [point.x, height - .091 * sin(t * pi), point.z]
        })
        m.tube(fibre, span, .021, 9, 0, false, .14)
        m.tube(willow, sequence(36, k => [
          p.x + .054 * sin(k * .57), height + .0023 * (k - 18), p.z + .054 * cos(k * .57),
        ]), .009)
      }
    }
  })
}

// XVII:39. A liner of moss below an embroidered coverlet, and the three
// colours of light Wendy knows. Weave each course on alternate sides of
// the uprights, then wind the finer shoots back around the lip.
function nursery(m: Workshop, dye: number) {
  const rng = random(854)
  const hue = milk(dye)
  const willowShade = tone(willow, .72)
  const point = (a: number, h: number, offset: number): P => {
    const r = .074 + .183 * sin(h * 1.64) + offset + .008 * cos(3 * a)
    return [r * sin(a), -.176 + .238 * h + .009 * sin(3 * a), r * cos(a) * .82]
  }
  radial(24, a => {
    m.tube(willowShade, sequence(16, k => point(a, k / 14, 0)), [.012, .008, .006], 6)
    m.tube(willow, sequence(17, k => point(a + k / 58, 1 + .056 * sin(.42 * k), .011 * cos(.42 * k))), .0064)
  })
  for (let i = 0; i < 16; i++) {
    m.tube(i % 3 ? willow : rind, sequence(96, k => {
      const a = tau * k / 96
      return point(a, i / 15, .013 * cos(12 * a + i * pi))
    }), .009, 6, 0, true)
  }
  m.bead(moss, [0, -.069, 0], [.208, .093, .163], 22, 13)
  m.bead(hue, [0, .018, 0], [.142, .028, .11], 24, 9)
  radial(19, (a, i) => {
    m.at(origin, [0, a, 0], () => {
      const r = .151 + .024 * cos(a * 2)
      m.patch(i % 3 === 0 ? milk(0xfff3c9) : hue, 7, 9, (u, v) => [
        (u - .5) * (.018 + .071 * sin(v * pi)), .029 + .06 * v + .022 * sin(pi * u) * sin(pi * v),
        r + .096 * v, .64 + .42 * v, u * .081, v * .132,
      ])
      const y = .081 + .013 * rng()
      m.tube(tone(fibre, .9), [[0, .045, r], [0, .062, r + .058], [0, y, r + .093]], .002)
      m.bead(skin(dye), [0, y, r + .093], .005)
    })
  })
  m.at([0, .061, -.058], [-.06, .14, 0], () =>
    m.bead(tone(fibre, 1.28), origin, [.064, .018, .038], 25, 9))
  m.bead(tone(paint('filament', dye), 1.87), [.109, .105, .081], .021, 21, 13)
  m.tube(willow, [[.16, .064, .121], [.138, .088, .111], [.109, .098, .081]], .003)
}

const nests = [
  [-4.6, 1.5, 1.2], [4.87, 1.27, 4.93], [2.81, 1.74, -4.71], [-1.93, 1.36, 7.56],
] satisfies P[]
const trunks = [[-5.4, 1.16], [5.45, 5.4], [3.27, -4.29], [-2.35, 8.41]]
const colours = [0xd494f3, 0xfff7e5, 0x75b6ff]

function highTree(s: Stage, i: number) {
  const [x, z] = trunks[i], [u, y, v] = nests[i]
  const tree = group(s.fixed, x, 0, z)
  const growth = new OldGrowth(i + 51, 0xe6dfc6)
  const rng = random(5172 + i)
  const height = 6.91 + .61 * sin(i * 3.04)
  const axis = [new V(.34, -18.74, -.52), new V(-.17, -9.43, .04), new V(.29, -5.1, -.17),
    new V(.22, -2.67, -.12), new V(0, -.37, 0), new V(-.064, 1.16, .05),
    new V(.056, 2.37, -.03), new V(.086, 4.2, .03), new V(.28, height, .14)]
  growth.bough(axis, [1.22, .91, .71, .62, .554, .43, .41, .338, .18], 0)
  s.block(x, z, 1.26, 1.26)
  const nest = new V(u - x, y - .238, v - z)
  growth.bough([new V(0, .7, 0), nest.clone().multiplyScalar(.53).setY(y - .42), nest,
    nest.clone().add(polar(1.74, .39, .03))], [.114, .093, .078, .009], 0)
  s.block(u, v, .55, .52)
  const shroud = new Growth(p => max(0, p.y) * .009)
  const shoots: Shoot[] = []
  // One set of great limbs carries the walks. Another breaks clear above
  // the roof with the newest sprays, where the light comes through.
  for (let j = 0; j < 9; j++) {
    const a = spiral * j + i
    const start = new V(0, 3.26 + .36 * j, 0)
    const limb = [start, ...[.57, 1.21, 1.83, 2.31].map(d =>
      start.clone().add(polar(a + .11 * sin(d * 4), d, .65 * d + rng() * .27)))]
    growth.bough(limb, [.245, .189, .136, .098, .058], 0)
    const brace = [new V(0, -3.41, 0), polar(a, .73, -1.93), polar(a, 1.59, -.86), polar(a, 2.84, -.356)]
    growth.bough(brace, [.354, .28, .196, .156], 1)
    for (let k = 0; k < 4; k++) {
      const b = a + (k % 2 ? 1.31 : -.88), p = limb[1 + k]
      const path = [p, ...[.36, .66, 1, 1.38].map(d => p.clone().add(polar(b, d, .463 * d)))]
      growth.bough(path, [.081, .063, .046, .038, .027], 1)
      for (let n = 1; n <= 4; n++) for (const side of [-1, 1]) {
        shoots.push({ frame: pose(path[n], b + .89 * side, rng() * 1.46 + .37, .96 + .19 * rng()),
          hue: rng(), sun: .61 + .072 * n })
      }
    }
    // The lower fork is draped in liana, pinned into its branching points.
    const points = [limb[2]]
    for (let k = 1; k <= 18; k++) {
      const p = limb[2].clone().add(polar(a + k * .72, .115, -.117 * k))
      points.push(p)
      leaf(shroud, 'vine', p, polar(a + k * spiral, .21, -.19), .103, 0x9aba67, k)
    }
    shroud.sweep(points, points.map((_, k) => .017 - k * .0006), 6, 0x7c753a)
  }
  plant(tree, growth.finish('Seventeen metres of tree underfoot'), grain('bark'))
  plant(tree, shroud.finish('Trailing vine · above the nests'), leaves())
  const [near, far] = levels(tree, 0, 0, 8.7)
  branchlets(near, shoots, i % 2 === 0, false, true, .86)
  branchlets(far, shoots, i % 2 === 0, false, false, .86)
  const dye = colours[i % 3]
  make(tree, 'Fairy nest · plaited with a petal quilt', m => nursery(m, dye), [frame(u - x, y, v - z)])
  spark(tree, u - x + .109, y + .105, v - z + .081, dye, .39)
  if (i < 2) s.lightAt(u + .109, y + .135, v + .081, dye, .12, .83)
}

export function canopy(s: Stage) {
  platform(s)
  for (let i = 0; i < nests.length; i++) highTree(s, i)
  s.hideaway(-8.6, 3.4, pi / 2)
}
