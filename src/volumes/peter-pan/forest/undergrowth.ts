import { Color, Vector3 as V, type BufferGeometry, type Matrix4 } from 'three'
import { Growth, leaves, levels, plant, pose, radial, spiral, turn } from '../../../world/botany/growth'
import { leaf, pleated } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { beach, grotto, protectedGround, shelter, trail, trees, vent, type Site, type Tenant } from './layout'

const { abs, cos, hypot, max, min, PI, sin } = Math

/** A stool of sugar-cane: bloom on the internodes, purple rings below
 * the waxy nodes, dead sheaths peeling back below the arching flags. */
function cane(bloom: boolean) {
  const cane = new Growth(p => .017 * max(0, p.y) ** 1.82)
  const point = (h: number) => new V(.13 * sin(.99 * h), h, .022 * h ** 2)
  const shade = bloom ? 0x9faa54 : 0x927344
  for (let j = 0; j < 14; j++) {
    const y = j * .212 - .037, r = .033 - .00092 * j
    const a = j * PI + .118 * j
    const steps = [-.006, .006, .009, .017, .022, .041, .179, .208]
    cane.sweep(steps.map(t => point(y + t)), [1, 1, 1.18, 1.22, 1.09, .98, .939, .988].map(k => r * k), 13, shade)
    cane.sweep([point(y + .008), point(y + .017)], [1.186 * r, 1.236 * r], 13, 0x71503d)
    const p = point(y + .013)
    if (j > 6) {
      const b = a + sin(j * 6.78) * .75
      pleated(cane, p, radial(b, 1.22 - .082 * (j - 6), .19 * (j - 8) - .55),
        .062, .57, j > 11 ? 0xacc55a : 0x748935, 2, sin(j * 4))
    } else if (j > 1) {
      cane.blade(p, radial(a, .246, -.313), .04, .087, 0xc17f3c, 6, 2, .97)
    }
  }
  const tip = point(2.928)
  for (let j = 0; j < 5; j++) {
    cane.blade(tip, radial(j * spiral, .37, .42 + j * .065), .055, .27, 0xacb646, 9, 2, j)
  }
  if (bloom) {
    const panicle = (f: number) => tip.clone().add(radial(1.91, .31 * f * f, f))
    cane.sweep([tip, panicle(.55), panicle(1)], [.009, .006, .002], 6, 0xb39253)
    for (let i = 0; i < 46; i++) {
      const t = i / 46, p = panicle(.45 + .54 * t)
      const d = radial(i * spiral, .192 - .16 * t, .15)
      cane.blade(p, d, .014, .09, i % 3 ? 0xead8bd : 0xd6c1a0, 4, 2)
    }
  }
  return cane.finish(bloom ? 'Sugar-cane · arrows of silk' : 'Sugar-cane · overlapping sheaths')
}
const canes = [cane(true), cane(false)]

export function canebrake(s: Stage) {
  const rng = random(272)
  const patches = [[-2.12, 6.72], [2.23, 6.91], [-3.42, -4.92], [3.66, -5.27]]
  for (const x of [-17.7, -13.46, -10.6, -7.41, 6.45, 8.74, 13.13, 16.1, 17.24]) {
    for (const side of [-1, 1]) {
      const z = side * (4.21 + .44 * sin(.7 * x + side))
      if (trail('cane', x, z) > .91) patches.push([x, z])
    }
  }
  for (const [x, z] of patches) {
    const body = group(s.fixed, x, 0, z)
    s.block(x, z, 1.37, 1.33)
    canes.forEach((g, j) => {
      const reeds = plant(body, g, leaves(), j ? 14 : 5)
      for (let i = 0; i < reeds.count; i++) {
        const p = radial(turn * rng(), .6 * Math.sqrt(rng()))
        p.y = s.heightAt(x + p.x, z + p.z)
        reeds.setMatrixAt(i, pose(p, rng() * turn, rng() * .154, .67 + .43 * rng()))
        reeds.setColorAt(i, new Color(i % 3 ? 0xfff0af : 0xbfdddd).multiplyScalar(.59 + .54 * rng()))
      }
    })
  }
}

function fern(detail: boolean) {
  const g = new Growth(p => .081 * max(0, p.y))
  for (let i = 0; i < 8; i++) {
    const a = i * spiral, tilt = i * .077
    const point = (t: number) => radial(a, (.88 - tilt * .63) * t ** 1.17,
      (.04 + tilt) * t + (.31 + .09 * sin(i)) * sin(PI * t))
    const axis = Array.from({ length: 14 }, (_, k) => point(k / 13))
    g.sweep(axis, axis.map((_, j) => .013 - .00078 * j), detail ? 5 : 3, 0x698738)
    for (let j = 3; j < 14; j++) {
      const t = j / 13, span = .17 * sin(t * 3) ** .8
      if (detail) for (const side of [-1, 1]) {
        const d = radial(a + side * (1.23 - .47 * t), span, .074 * cos(t * 2.56))
        g.blade(axis[j], d, .049 - .019 * t, .018, i % 3 ? 0x518543 : 0x7da047, 2, 0, side * .3)
      }
      else g.blade(axis[j - 1], radial(a, .19, .106 * cos(t * 3.3)), span, .032, 0x659043, 1)
    }
  }
  return g.finish('Hart’s tongue and filigree fern')
}

function tuft(detail: boolean) {
  const g = new Growth(p => .19 * max(0, p.y))
  const rng = random(641)
  for (let i = 0; i < (detail ? 16 : 8); i++) {
    const a = i * spiral, length = .23 + .41 * rng()
    g.blade(radial(a, .37 * rng()), radial(a + .19, length, .51 + .64 * rng() - .44 * length),
      detail ? .041 : .062, .09 + .21 * rng(), i % 4 ? 0x809849 : 0xa8b359, detail ? 3 : 1, 2, .88 * sin(i))
  }
  return g.finish('Sward · bent spear grass')
}

function lilies(detail: boolean) {
  const g = new Growth(p => .097 * max(0, p.y))
  for (let i = 0; i < 7; i++) {
    const d = radial(i * spiral, .69 - .064 * i, .04 + .118 * i)
    if (detail) pleated(g, new V(), d, .137, .273, i % 3 ? 0x597c47 : 0x9ba654, 3, cos(4 * i))
    else g.blade(new V(), d, .134, .274, 0x669456, 3, 3)
  }
  for (let k = 0; k < 2; k++) {
    const bud = radial(k * spiral, .18, 1 - .123 * k)
    g.sweep([new V(), radial(k * spiral, .05, .51), bud], [.023, .012, .009], detail ? 6 : 3, 0x6f8633)
    for (let j = 0; j < 7; j++) {
      const d = radial(j * 3 * turn / 7, .146, j % 2 ? .092 : .153)
      g.blade(bud, d, .054, .036, k === 1 ? 0xff9565 : 0xffc367, detail ? 6 : 2, 1, -.26)
      if (detail) {
        const p = bud.clone().add(radial(j * 3 * turn / 7, .046, .14))
        g.sweep([bud, p, p.clone().setY(p.y + .024)], [.003, .008, .006], 4, 0xf0c135)
      }
    }
  }
  return g.finish('Fire lilies · pleated leaves and pollen')
}

function litter() {
  const g = new Growth()
  for (let j = 0; j < 3; j++) {
    const a = j * spiral
    const p = radial(a, .079, .009)
    leaf(g, j ? 'oak' : 'ash', p, radial(a, .174, .006), .058, [0xb37c37, 0x8b4821, 0xa39b38][j], j)
    g.sweep([p, p.clone().add(radial(a, -.046, -.004))], [.0028, .0018], 4, 0x87563a)
  }
  return g.finish('Autumn underfoot · shed leaves')
}

const flora = {
  fern: [fern(true), fern(false)], tuft: [tuft(true), tuft(false)], lilies: [lilies(true), lilies(false)], litter: [litter()],
}
type Species = keyof typeof flora
type Plant = { matrix: Matrix4; pigment: Color }

function plantBed(parent: Stage['fixed'], kind: Species, models: BufferGeometry[], places: Plant[]) {
  if (!places.length) return
  // Litter is small enough to drop altogether; a patch of fronds keeps
  // its physical extent down to the lower tier.
  const [near, middle] = levels(parent, 0, 0, kind === 'litter' ? 10.4 : 6.7, kind === 'tuft' ? 15.3 : 24.3)
  const set = plant(near, models[0], leaves(), places.length)
  places.forEach(({ matrix, pigment }, i) => {
    set.setMatrixAt(i, matrix)
    set.setColorAt(i, pigment)
  })
  if (!models[1]) return
  const thin = plant(middle, models[1], leaves(), 0, kind !== 'tuft')
  thin.instanceMatrix = set.instanceMatrix
  thin.instanceColor = set.instanceColor
  thin.count = set.count
}

export function scatterSeed(s: Stage, site: Site, mouths: Tenant[]) {
  const holes = mouths.map(id => trees[id])
  const winter = site === 'shore'
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    // Clearing the three new doorways in VII must not move a leaf at
    // the far end of the island. Each square has its own seed stream.
    const rand = random(9011 + (i + 3) * 57089 + (j + 3) * 7919)
    const cx = i * 6.7, cz = j * 5.3
    const bed = group(s.fixed, cx, 0, cz)
    const clusters: Record<Species, Plant[]> = { fern: [], tuft: [], lilies: [], litter: [] }
    for (let k = 0; k < 437; k++) {
      const p = new V((rand() - .5) * 6.7, 0, (rand() - .5) * 5.3)
      const x = p.x + cx, z = p.z + cz
      if (hypot(x - shelter.x, z - 11.5) < 1.67 || abs(x) < 1.64 && abs(z) < 1.39) continue
      if (site === 'glade' && hypot(x - vent.x, z - vent.z) < .58) continue
      if (site === 'gulch' && abs(x - grotto.x) < .8 && abs(z - grotto.z - .74) < 1.55) continue
      if (site === 'hillock' && abs(x) < 2.1 && z < -3.8) continue
      if (winter && x > beach(z) - 1.46) continue
      if (holes.some(h => hypot(x - h.x, z - h.z) < h.radius + .51)) continue
      const y = s.heightAt(x, z)
      if (y < -.183) continue
      const margin = trail(site, x, z)
      const mat = sin(.87 * x + 3.13 * z) * cos(1.61 * x - .78 * z)
      const open = protectedGround(site, x, z, .12)
      const litter = !winter && k % 6 === 0
      if ((margin < .38 + .16 * mat && !litter) || (open && rand() < .45)) continue
      const choice = rand()
      const kind: Species = litter ? 'litter' : open || margin < 1.05 ? 'tuft'
        : choice < .059 + .047 * mat ? 'fern'
        : !winter && choice > .978 - .018 * mat ? 'lilies' : 'tuft'
      let size = kind === 'litter' ? .61 + .57 * rand() : kind === 'tuft' ? .086 + .14 * rand()
        : .22 + .29 * rand()
      if (!litter && open) size *= .21
      if (winter && rand() < .49) continue
      if (!litter) size *= min(1, margin) * (1 + .24 * mat)
      p.y = y - (litter ? .001 : .006)
      const pigment = new Color(winter ? 0xf5e2c6 : choice < .61 ? 0xe8fbf2 : 0xffd597)
      pigment.multiplyScalar(.61 + .51 * rand() + .164 * mat)
      clusters[kind].push({ matrix: pose(p, turn * rand(), .095 * rand(), size), pigment })
    }
    for (const kind of Object.keys(flora) as Species[]) plantBed(bed, kind, flora[kind], clusters[kind])
  }
}
