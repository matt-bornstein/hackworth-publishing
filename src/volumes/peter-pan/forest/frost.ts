import { Vector3 as V, type Matrix4 } from 'three'
import { tone } from '../../../furniture/finishes'
import { front, pi, sequence, tau, type P } from '../../../furniture/workshop'
import { Growth, leaves, plant, radial, spiral, turn } from '../../../world/botany/growth'
import { pleated } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { beach } from './layout'
import { fibre, frame, grain, make, milk, origin, rind, willow, wood } from './woodcraft'

const { sin, cos } = Math

// At the creek the snow has settled even on the palms. A broken line of
// white lies along the upwards-facing pinnae, never under the frond.
function palm() {
  const wood = new Growth()
  const centre = new V(-.7, 6.28, .04)
  const crown = new Growth(p => .043 * p.distanceTo(centre))
  const rng = random(1315)
  let root = new V()
  for (let j = 0; j <= 186; j++) {
    const t = j / 186, y = t * 6.72 - .37
    root = new V(-.74 * t * t + .16 * sin(t * pi), y, .12 * sin(t * tau))
    for (let i = 0; i <= 43; i++) {
      const a = turn * i / 43
      const joint = sin(1.59 * j + 1.49 * sin(a))
      const r = .319 - .17 * t + .073 * t ** 13 + .017 * joint + .013 * cos(7 * a - t)
      wood.point(root.clone().add(radial(a, r)), 0xf7e2b6, .87 + .19 * joint, 1.37 * i / 43, y)
    }
    if (j) wood.row(44, true)
  }
  for (let i = 0; i < 18; i++) {
    const a = i * spiral, reach = 1.88 + rng() * 1.58, rise = 2.71 - .259 * i
    const at = (t: number) => root.clone().add(radial(a, reach * t, t * rise + 1.31 * sin(t * 2.96)))
    const path = sequence(21, j => at(j / 20))
    crown.sweep(path, path.map((_, j) => .063 - .0029 * j), 8, 0x958457)
    for (let j = 2; j <= 19; j++) for (const side of [-1, 1]) {
      const u = j / 20, p = path[j]
      const d = radial(a + side * (1.31 - u * .63), .21 + .59 * sin(pi * u), -.41 - .33 * rng())
      pleated(crown, p, d, .084, .129, j % 3 ? 0x58864d : 0x87a543, 2, side * .57)
      if (i < 12 && rng() > .31) {
        crown.blade(p.clone().setY(p.y + .009), d.clone().multiplyScalar(.72),
          .057, .11, 0xf7fbff, 6, 2, side * .41)
      }
    }
  }
  return [wood.finish('Creek palms · ring scars'), crown.finish('Snow on the ribs of the fronds')]
}
let palmModel: ReturnType<typeof palm> | undefined

function grove(s: Stage) {
  const [trunk, crown] = palmModel ??= palm()
  const frames: Matrix4[] = []
  for (const [x, z, size] of [[3.59, -5.78, .97], [-5.71, -5.83, 1.23], [1.36, 8.63, 1.02],
    [-4.73, 10.14, 1.19], [2.68, 14.73, .87], [-14.39, -4.11, 1.33], [-11.79, 7.33, 1.21],
    [1.18, -15.37, 1.29], [3.89, 19.34, 1.53], [3.08, 24.61, 1.07], [2.91, -21.73, 1.34]]) {
    const tree = group(s.fixed, x, s.heightAt(x, z), z, x + z)
    tree.scale.setScalar(size)
    plant(tree, trunk, grain('bark'))
    plant(tree, crown, leaves())
    frames.push(frame(x, tree.position.y, z, x + z, size))
    if (Math.abs(z) < 16) s.block(x, z, size * .95, size * .95)
  }
  make(s.fixed, 'Palm · twisted prop roots and dry husks', m => {
    const rng = random(123)
    for (let i = 0; i < 29; i++) {
      const a = i * spiral, r = .46 + rng() * .42
      m.tube(rind, [[0, .53, 0], [.36 * sin(a), .24, .36 * cos(a)], [r * sin(a), -.28, r * cos(a)]],
        [.079, .063, .032], 9, 7)
      m.at([-.74, 6.11 - .147 * sin(i), 0], [0, a, 0], () =>
        m.bead(tone(willow, .51 + .59 * rng()), [0, 0, .21], [.116, .181, .09], 13, 8))
    }
  }, frames)
}

function skiff(s: Stage) {
  const x = 4.31, z = 8.71
  const boat = group(s.fixed, x, -.037, z, -.135)
  s.block(x, z, 1.95, 4.12)
  const pitch = (side: number, t: number, h: number, lip = 0): P => {
    const flare = .69 * sin(t * pi) ** .81 * (.21 + .79 * sin(1.34 * h))
    return [side * (flare + lip), .053 + .53 * h + .19 * (t * 2 - 1) ** 4, (t - .5) * 4.05]
  }
  make(boat, 'The tide left a skiff and no prints', m => {
    for (const k of [-1, 1]) {
      m.patch(tone(wood, .53), 56, 11, (u, v) => [...pitch(k, u, v, -.019), .71, u * 4, v * .73], false, k < 0)
      for (let j = 0; j < 10; j++) {
        const color = j < 2 ? tone(rind, .42) : j === 8 ? tone(willow, .53) : wood
        m.patch(color, 56, 4, (u, v) => [
          ...pitch(k, u, (j + v) / 10, .023 * (1 - v)), .63 + .324 * v, u * 4.12, .069 * (j + v),
        ], false, k > 0)
      }
      const rail = sequence(52, i => pitch(k, i / 51, 1))
      m.tube(rind, rail, .043, 12)
      m.tube(milk(0xdfebf3), rail.map(([x, y, z]): P => [x, y + .031, z]), .023, 9)
      for (let j = 1; j < 17; j++) {
        m.tube(willow, sequence(15, i => pitch(k, j / 17, i / 14, -.036)), .029, 7)
        const stud = pitch(k, j / 17, .96, .014)
        m.bead(tone(wood, .41), stud, .019)
      }
    }
    m.block(rind, [0, .081, 0], [.27, .113, 3.51], .019)
    for (const i of [-1, 1]) m.block(wood, [0, .48, i * .74], [.991, .05, .28], .01)
    m.at([.042, .538, -.16], [.024, .271, 0], () => {
      m.rod(willow, [0, 0, -1.49], [0, 0, .87], .029, .041, 17)
      m.block(wood, [0, -.006, 1.129], [.195, .047, .71], .019, .044)
      m.tube(fibre, sequence(74, i => [.037 * sin(i), .037 * cos(i), .14 + i * .004]), .009, 6)
    })
    m.tube(fibre, sequence(144, i => {
      const a = i * .31, r = .166 + .004 * cos(i)
      return [r * sin(a), .545 + i * .00136, r * cos(a) - .74]
    }), .014, 8, 0, false, .084)
    for (const k of [-1, 1]) m.at([0, .48, k * 1.976], front, () => m.disc(rind, origin, .068, .12))
  })
}

export function frost(s: Stage) {
  grove(s)
  skiff(s)
  const rng = random(722)
  const shells: Matrix4[] = []
  for (let i = 0; i < 91; i++) {
    const z = 2.87 + rng() * 12.74, v = i % 2 ? z : -z
    const x = beach(v) - .071 - .47 * rng()
    shells.push(frame(x, s.heightAt(x, v) - .003, v, rng() * tau, .51 + .64 * rng()))
  }
  make(s.fixed, 'The strand · fluted cockles at high water', m => {
    m.patch(milk(0xffddac), 53, 14, (u, v) => {
      const a = (u - .5) * 2.24, r = .004 + .068 * v
      const stripe = .5 + .5 * cos(17 * tau * u)
      return [r * sin(a), .009 + .025 * sin(v * pi) + .0031 * stripe, r * cos(a),
        (.64 + .36 * stripe) * (1 - .31 * v), u * .081, v * .072]
    })
  }, shells)
}
