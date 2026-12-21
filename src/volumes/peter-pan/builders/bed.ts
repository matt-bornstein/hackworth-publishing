import { sequence, type P } from '../../../furniture/workshop'
import type { Rect } from '../../../world/stage'
import { mix, type Direction } from '../direction'
import { prop } from '../props'
import { bronze, flax, gold, ink, ivory, joint, mark, oak, stitches, work } from '../props/bench'

const { sin, cos, PI } = Math

/** At “by and by” the closed blinds let us change the scene. A slice of
 * the home below comes up through the earth like a theatre lift: the real
 * children, head to foot, and one great coverlet, not eight little beds. */
export function greatBed(d:Direction) {
  const g = joint(d.s.live, 'Under the trees · the great bed')
  work(g, 'Under the trees · split oak and roots', 'oak', m => {
    const walnut = ink(0x542d1b)
    for (const side of [-1, 1]) {
      for (const k of [-1, 1]) {
        const x = 1947 * side, z = k * 816
        m.turn(oak, [x, 0, z], [
          [-54, 104], [13, 73], [82, 52], [125, 62], [142, 64], [152, 53], [275, 49],
          [302, 58], [312, 58], [366, 44], [389, 27], [411, 31],
        ], 31)
        for (let i = 0; i < 5; i++) {
          const span = 115 + i * 23
          m.tube(i % 2 ? oak : walnut, [[x, 198, z], [x + side * 35, 75, z + i * 11],
            [x + side * span, 23, z - i * 24], [x + side * (span + 42), -22, z - i * 63]],
          [23, 38, 19, 3], 8, 13)
        }
      }
      m.block(oak, [0, 188, 794 * side], [3918, 173, 61], 14)
      m.block(walnut, [0, 189, 825 * side], [3761, 107, 16], 8)
      m.block(oak, [side * 1946, 179, 0], [54, 151, 1640], 13)
      for (let i = -17; i <= 17; i++) {
        m.at([104 * i, 186, 833 * side], [0, 0, PI / 4], () => m.block(oak, [0, 0, 0], [47, 47, 18], 3))
      }
    }
    for (let i = -15; i <= 15; i++) m.block(oak, [124 * i, 173, 0], [114, 31, 1566], 7)
  })
  work(g, 'Under the trees · mattress ticking', 'cloth', m => {
    m.block(flax, [0, 268, 0], [3848, 129, 1558], 44, 65)
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 470
      m.bead(ivory, [x, 345, -529], [226, 62, 169], 41, 14)
      for (const side of [-1, 1]) {
        m.tube(flax, sequence(37, j => [x + 204 * cos(j * PI / 18), 369 + side * 3, -529 + 152 * sin(j * PI / 18)]), 1.8)
      }
    }
  })
  work(g, 'Under the trees · brass candle socket', 'brass', m => {
    for (const k of [-1, 1]) for (const side of [-1, 1]) {
      for (const h of [143, 305]) m.hoop(gold, [k * 1947, h, side * 816], 62, 3.2, 36)
    }
    m.turn(bronze, [1947, 411, -816], [[-7, 34], [0, 36], [5, 34], [13, 16], [21, 16]], 36)
  })
  const light = prop(d.s, 'candle')
  g.add(light)
  light.position.set(1.947, .488, -.816)

  // Work from the foot of the bed. The face of the quilt undulates over
  // eight distinct sets of knees. The braided binding moves with the hem.
  const quilt = joint(g, 'Wendy · a single coverlet', 0, 0, .737)
  const surface = (x:number, v:number):P => {
    const a = x / 470 * 2 * PI
    const top = 564 - 31 * cos(a) + 12 * sin(a * 3) + 11 * sin(v * 43 + a) - 74 * (1 - v) ** 4
    return [x, top - 173 * (x / 1930) ** 18, -1062 * v + 7 * sin(.031 * x + v)]
  }
  work(quilt, 'Under the trees · patched counterpane', 'cloth', m => {
    const weave = [ink(0x4f776c), ink(0x813d2f), ink(0xcc944b), ink(0x9c654f)]
    for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) {
      const x0 = (i - 10) * 193
      m.patch(weave[(i + j * 3 + (i * j) % 3) % 4], 10, 11, (u, v) => {
        const [x, y, z] = surface(x0 + u * 193, (j + v) / 7)
        const puff = sin(u * PI) * sin(v * PI)
        return [x, y + puff * 11, z, .74 + .26 * puff, x, -z]
      })
    }
    for (let i = -10; i <= 10; i++) {
      m.tube(ivory, sequence(65, k => surface(i * 193, k / 64)), 2.4)
    }
    for (const v of [0, .979, 1]) {
      m.tube(flax, sequence(161, k => surface(3860 * (k / 160 - .5), v)), 7.4, 9)
      stitches(m, ivory, 262, 1.31, (t, lift) => {
        const [x, y, z] = surface(3860 * (t - .5), v)
        return [x, y + 7 + lift, z]
      })
    }
  })
  const [x, y, z] = surface(-1860, 1)
  const hem = mark(quilt, 'Tuck in · binding', x / 1000, y / 1000, z / 1000)
  const base:Rect = [-2.04, 2.04, 2, 3.76]
  function sample(lift:number, tuck:number, phase:number) {
    g.visible = lift > 0
    g.position.set(0, -1.02 * (1 - lift), 2.88)
    quilt.scale.z = mix(.44, 1, tuck)
    const solid = lift > .46
    const index = d.s.walls.indexOf(base)
    if (solid && index < 0) d.s.walls.push(base)
    if (!solid && index >= 0) d.s.walls.splice(index, 1)
    light.userData.burn(phase, lift)
  }
  return { g, hem, sample }
}
