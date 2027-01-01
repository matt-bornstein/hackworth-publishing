import { Vector3 as V, type Matrix4 } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { front, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { Growth, leaves, levels, plant, pose, radial } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { half, random } from '../../../world/workshop'
import { ash, brass, draw, frame, granite, impressions, iron, oak, origin, sepia } from './ink'

const { sin, cos, sqrt } = Math

function stone(m: Detail, seed: number) {
  const rng = random(3927 + seed)
  const pigment = paint('alabaster', [0xb5ad94, 0xcab792, 0xa69c94, 0xc5bfac, 0xafae9e][seed])
  const p = sequence(20, i => {
    const a = i * tau / 20, c = cos(a), r = sin(a)
    const edge = (x: number) => Math.sign(x) * sqrt(sqrt(Math.abs(x))) * (.94 + .11 * rng())
    return [edge(r), edge(c)]
  })
  const ends = [[-.52, .74], [-.46, .93], [-.22, .99], [.19, 1], [.4, .93], [.48, .74]]
  const rings = ends.map(([y, r]) => p.map(([x, z]) => [x * r * .499, y + .095 * rng(), z * r * .499] as P))
  m.patch(pigment, 20, ends.length - 1, (u, v, i, j) => {
    const [x, y, z] = rings[j][i % p.length]
    return [x, y, z, .66 + .39 * v + .09 * sin(31 * u + seed), u * 2, v]
  }, true)
  for (const side of signs) {
    const row = rings.at(side > 0 ? -1 : 0)!
    m.patch(pigment, 20, 1, (_u, v, i) => {
      const [x, y, z] = row[i % row.length]
      return [x * v, .51 * side + (y - .51 * side) * v, z * v]
    }, true, side > 0)
  }
}

/** A drystone dyke, interrupted for the through paths. Alternate faces
 * break bond; long edge-on coping stones tie the two leaves together. */
export function dyke(s: Stage, runs: [left: number, right: number][], z: number, h: number) {
  const rng = random(3161 + z * 41)
  const stones: Matrix4[][] = [[], [], [], [], []]
  for (const [l, r] of runs) {
    s.block((l + r) * .5, z, r - l, .61)
    for (let j = 0; j <= 6; j++) {
      const cap = j === 6, width = cap ? .187 : .39
      for (const k of cap ? [0] : signs) {
        for (let x = l; x < r;) {
          const remain = r - x
          let w = width * (.64 + .72 * rng())
          if (remain - w < width * .47) w = remain
          const cx = x + w / 2, y = s.heightAt(cx, z) + h * (j * .137 + (cap ? .068 : .029))
          const p: P = [cx, y + .014 * sin(4.5 * cx), z + k * (.144 - j * .006)]
          const angle: P = [.053 * sin(13 * cx), .08 * rng(), (cap ? .4 : .075) * (rng() - .5)]
          const dims: P = [w * 1.04, h * (cap ? .261 : .16), cap ? .51 : .296 - j * .006]
          stones[Math.floor(rng() * stones.length)].push(frame(p, angle, dims))
          x += w
        }
      }
    }
  }
  stones.forEach((placements, i) => impressions(s.fixed, `Tumbled gritstone · ${i + 1}`, m => stone(m, i), placements))
}

function hawthorn(close: boolean) {
  const g = new Growth(p => .024 * p.y ** 2)
  const rng = random(64)
  for (let k = 0; k < 6; k++) {
    const a = k * 2.4, d = .36 + .11 * rng(), h = .72 + .36 * rng()
    const stalk = sequence(8, i => radial(a + .27 * cos(3 * i), d * i / 7, h * i / 7))
    g.sweep(stalk, stalk.map((_, i) => .023 - .0026 * i), 5, 0x806541)
    for (let j = 2; j < 8; j++) for (const side of signs) {
      const dir = a + 1.43 * side + .46 * sin(j), start = stalk[j]
      const tip = radial(dir, .239 - .01 * j, .18 + .091 * sin(j * 4)).add(start)
      g.sweep([start, tip], [.009, .001], 4, 0x876e4d)
      for (let i = 0; i < 6; i++) {
        const p = start.clone().lerp(tip, i / 5), t = dir + sin(i * 3.27) * 1.38
        const hue = [0x68805b, 0x899947, 0x97a452, 0xb2b465][(i + k) % 4]
        const reach = radial(t, .14, .08 + .11 * sin(2 * i))
        if (close) leaf(g, 'oak', p, reach, .073, hue, i)
        else g.blade(p, reach, .079, .027, hue, 1, 0, sin(a))
      }
    }
  }
  return g.finish('Hawthorn · hazel hedge')
}

export function hedge(s: Stage, l: number, r: number, z: number, h = 1.24) {
  const rng = random(1331 + l * 23)
  const shapes = [hawthorn(true), hawthorn(false)]
  const spans = Math.ceil((r - l) / 5)
  for (let j = 0; j < spans; j++) {
    const x = l + (r - l) * (j + .5) / spans, w = (r - l) / spans
    const mats = sequence(Math.round(w * 2.5), i => {
      const a = -.5 * w + (i + .48) * .4
      const q = new V(a, s.heightAt(x + a, z) - .039, .22 * (rng() - .5))
      return pose(q, tau * rng(), .069 * rng()).scale(new V(1, h * (.79 + .21 * rng()), .81))
    })
    levels(s.fixed, x, z, 7.9).forEach((g, k) => {
      const m = plant(g, shapes[k], leaves(), mats.length)
      mats.forEach((p, j) => m.setMatrixAt(j, p))
    })
  }
  s.block((l + r) / 2, z, r - l, 1)
}

function stile(m: Detail) {
  for (const k of signs) {
    const x = k * .49
    m.block(ash, [x, .74, 0], [.164, 1.56, .185], .018)
    m.turn(oak, [x, 1.51, 0], [[-.038, .123], [0, .126], [.023, .114], [.078, .081], [.161, .018]], 12)
    for (const sign of signs) m.beam(oak, [x, .721, sign * .042], [x, -.072, sign * .38], .071, .09, .008)
  }
  for (let i = 0; i < 3; i++) m.block(oak, [0, .27 + .36 * i, 0], [.95, .128, .082], .012)
  for (const k of signs) {
    m.block(tone(ash, .91), [0, .39, k * .217], [1.21, .081, .244], .012)
    for (const s of signs) m.bead(iron, [s * .49, .431, .213 * k], [.014, .006, .014], 10, 5)
  }
}

function fieldGate(m: Detail) {
  for (const x of [0, 1.03, 2.06]) {
    m.block(ash, [x, .759, 0], [.108, 1.339, .086], .014)
    m.turn(oak, [x, 1.416, 0], [[0, .079], [.029, .084], [.069, .048], [.107, .019]])
  }
  for (let k = 0; k < 5; k++) {
    const h = .191 + k * .27
    m.block(tone(ash, .92 + .06 * sin(k)), [1.03, h, .062], [2.175, .106, .074], .013)
    for (const x of [0, 1.03, 2.06]) {
      m.rod(iron, [x, h, .082], [x, h, .111], .023, .019, 10)
      m.bead(brass, [x, h, .114], [.013, .013, .009], 8, 5)
    }
  }
  m.beam(oak, [-.021, .165, -.078], [2.064, 1.276, -.078], .093, .074, .012)
  m.beam(oak, [-.021, 1.255, -.138], [2.064, .181, -.138], .065, .062, .008)
  for (const h of [.198, 1.27]) {
    m.block(iron, [.16, h, .106], [.47, .073, .018], .005)
    m.disc(iron, [-.084, h, .103], .028, .144, 24)
    m.disc(brass, [-.084, h + .078, .103], .039, .016)
    for (const x of [.059, .24, .364]) m.bead(brass, [x, h, .12], .012, 10, 6)
  }
  m.tube(iron, [[1.81, 1.23, .107], [1.88, 1.353, .176], [2.04, 1.37, .142], [2.18, 1.34, .12]], .015, 9, 23)
  for (let j = 0; j < 7; j++) m.at([2.05, 1.276 - .039 * j, .138], [half, j % 2 ? half : 0, 0],
    () => m.hoop(iron, origin, .025, .0047, 18))
}

export function pastures(s: Stage) {
  const z = 12.22
  dyke(s, [[-20, -10.73], [-8.3, 5.61], [7.97, 20]], z, 1.04)
  hedge(s, -7.6, 4.66, 12.98, 1.48)
  hedge(s, 9.35, 17.3, 13.09, 1.31)
  draw(s.fixed, 'The stile beside the footpath', stile, [-11.53, 0, 11.71])
  s.block(-11.53, 11.71, 1.25, .86)
  draw(s.fixed, 'The oak gate standing wide to the hayfield', fieldGate, [7.95, 0, z + .19], -half)
  s.block(7.95, z + 1.28, .39, 2.36)
  for (const x of [-10.81, -8.21, 5.58, 8.03]) {
    s.block(x, z, .413, .54)
    draw(s.fixed, 'Dressed hinge-stone', m => {
      m.block(tone(granite, 1.2), [0, .71, 0], [.336, 1.56, .48], .043)
      m.block(granite, [0, 1.476, 0], [.413, .097, .54], .032)
      m.turn(ash, [0, 1.517, 0], [[0, .187], [.082, .145], [.129, .07], [.14, .02]], 16)
      for (const h of [.17, 1.246]) {
        m.at([0, h, .229], front, () => m.hoop(iron, origin, .046, .009, 24))
        m.bead(sepia, [0, h, .24], .022)
      }
    }, [x, 0, z])
  }
}
