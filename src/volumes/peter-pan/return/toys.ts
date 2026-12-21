import { InstancedMesh, Matrix4, MeshStandardMaterial, SphereGeometry } from 'three'
import { front, oval, radial, ring, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { group, random } from '../../../world/workshop'
import { ease, type Direction } from '../direction'
import { brass, bronze, centre, ebony, flax, gold, ink, inkBlue, ivory, joint, oak, silver, stitches, work } from '../props/bench'
import { half, pi } from './room'

const { cos, sin } = Math
const red = ink(0x963a2e), teal = ink(0x20504e)

/** A school presentation volume. A gilt globe rather than words on the
 * cover, an actual silk tape crossing the fore-edge of the leaves. */
export function prize(d: Direction) {
  const root = joint(d.s.live, 'General knowledge')
  work(root, 'Prize · gauffered edges', 'paper', m => {
    m.block(flax, [2, 0, 0], [141, 191, 23], 1.31)
    for (let i = 0; i < 53; i++) {
      const z = i * .421 - 11
      m.tube(i % 3 ? ivory : flax, [[-67, 95.4, z], [71, 95.4, z], [72.8, 94, z],
        [72.8, -94, z], [71, -95.4, z], [-67, -95.4, z]], .226, 5)
    }
  })
  work(root, 'Prize · Morocco and five raised bands', 'hide', m => {
    for (const k of signs) m.block(teal, [2, 0, k * 13.41], [146, 196, 3.8], 1.4, 3.3)
    m.patch(teal, 42, 7, (u, v) => [-69 - 7 * sin(u * pi), (v - .5) * 196, -15.3 * cos(u * pi)])
    for (const y of [-87, -62, 0, 62, 87]) {
      m.tube(teal, sequence(29, i => [-69 - 7 * sin(i * pi / 28), y, -15.3 * cos(i * pi / 28)]), 2.5, 9)
    }
  })
  work(root, 'Prize · double fillet and armillary sphere', 'brass', m => {
    m.at([2, 0, 15.5], front, () => {
      for (const size of [0, 6]) m.outline(gold, centre, oval(129 + size, 178 + size, 6), .72, 8)
      m.hoop(brass, centre, 39, 1, 48, 9)
      m.hoop(gold, centre, 32, .71, 60, 8)
      for (const k of signs) m.rod(gold, [-19 * k, 0, -46 * k], [-13 * k, 0, -32 * k], .96)
      for (const w of [7, 22, 31]) m.outline(gold, centre, ring(w, 48, 32), .57, 6)
      for (let i = -3; i <= 3; i++) {
        const w = Math.sqrt(32 ** 2 - (9 * i) ** 2)
        m.rod(gold, [-w, .16, 9 * i], [w, .16, 9 * i], .49)
      }
      radial(42, (a, i) => m.rod(gold, [34 * sin(a), 0, 34 * cos(a)],
        [(i % 7 ? 36 : 39) * sin(a), 0, (i % 7 ? 36 : 39) * cos(a)], .49))
    })
  })
  work(root, 'Prize · red and gold tape', 'satin', m => {
    const curve = (u: number, v: number, h = 0): P =>
      [47 + u * 13 + sin(v * 5), 100 - 216 * v, 16 + h + 2.1 * sin(11 * v) ** 2]
    m.patch(red, 7, 48, (u, v) => curve(u, v), false, true)
    for (const u of [.14, .86]) stitches(m, flax, 59, .41, (t, h) => curve(u, t, h + .31))
  })
  return root
}

/** The box stands on the tallboy. Everything, even the toy wheels and
 * a turned top, is small enough to shut under the hinged lid. */
export function toyBox(d: Direction) {
  const box = joint(d.s.live, 'Wendy’s toys', -3.221, 1.061, -3.212)
  const lid = joint(box, 'The toy-box lid', 0, .123, -.115)
  work(box, 'Keepsake · dovetailed sides', 'oak', m => {
    m.block(oak, [0, 7, 0], [427, 14, 251], 2.5)
    m.outline(ebony, [0, 24, 0], oval(421, 241, 4), 2.4, 9)
    for (const k of signs) {
      m.block(oak, [203 * k, 65, 0], [14, 111, 241], 1.4)
      m.block(oak, [0, 65, 112 * k], [393, 111, 15], 1.8)
      for (const v of signs) for (let i = 0; i < 6; i++) {
        m.block(flax, [201 * v, 17 + i * 18, k * 120], [14.6, 7, 1.6], .64)
      }
    }
  })
  work(box, 'Keepsake · green baize', 'cloth', m => {
    m.block(teal, [0, 17, 0], [391, 7, 208], 2.1)
    for (const k of signs) m.block(teal, [k * 194, 46, 0], [4, 66, 208], .9)
  })
  work(lid, 'Keepsake · inlaid top', 'oak', m => {
    m.block(oak, [0, 6, 115], [428, 16, 249], 3.1)
    for (const i of [0, 6, 14]) m.outline(i === 6 ? flax : ebony,
      [0, 14.29, 115], oval(404 - i, 227 - i, 9), i === 6 ? 1.04 : 1.66)
    m.outline(ebony, [0, 14.23, 115], ring(101, 93, 69), 1.2, 7)
    radial(12, a => m.at([0, 14.31, 115], [0, a, 0], () => {
      m.tube(flax, sequence(27, i => [7 * sin(tau * i / 26), .3, 4 + 55 * sin(pi * i / 26)]),
        [1.44, .87, 1.44], 6)
    }))
  })
  const clasp = joint(lid, 'The toy-box clasp', 0, -.008, .241)
  work(clasp, 'Keepsake · curved thumb-piece', 'brass', m => {
    m.block(brass, centre, [42, 32, 5], 2)
    m.at([0, 0, 3], front, () => {
      m.turn(bronze, centre, [[0, 9], [5, 8], [13, 4], [16, 11], [19, 11], [22, 0]], 18)
      for (const k of signs) m.bead(gold, [15 * k, 0, 0], 3, 12)
    })
  })
  work(box, 'Keepsake · brass hinges', 'brass', m => {
    for (const k of signs) {
      m.block(brass, [138 * k, 103, -122], [49, 24, 6], 2.1)
      for (let i = -2; i <= 2; i++) {
        m.at([138 * k + 9 * i, 121, -119], [0, 0, half], () => m.disc(i % 2 ? bronze : gold, centre, 7, 8.9, 24))
      }
    }
  })
  work(box, 'Three toys · engine, house and top', 'enamel', m => {
    m.at([-79, 21, -7], [0, .23, 0], () => {
      m.block(red, [0, 23, 0], [135, 14, 61], 1.84)
      m.block(inkBlue, [-41, 56, 0], [43, 57, 53], 4.23)
      m.block(ebony, [-41, 85, 0], [53, 7, 66], 2)
      m.at([14, 52, 0], [0, 0, half], () => m.disc(teal, centre, 22, 77, 34))
      m.turn(ebony, [39, 65, 0], [[0, 8], [18, 8], [21, 12], [24, 12]], 20)
      for (const k of signs) for (const x of [-39, 0, 39]) m.at([x, 17, 29 * k], front, () => {
        m.disc(ebony, centre, 17, 11, 22)
        m.disc(red, [0, k * 6, 0], 13, 2, 22)
        m.disc(flax, [0, k * 7, 0], 4, 4, 19)
        radial(7, a => m.rod(inkBlue, [0, k * 8, 0], [12 * sin(a), k * 8, 12 * cos(a)], .94))
      })
    })
    m.at([108, 21, -32], [0, -.31, 0], () => {
      m.block(ivory, [0, 23, 0], [74, 46, 58], 1.5)
      for (const k of signs) {
        m.at([19 * k, 57, 0], [0, 0, -.663 * k], () => m.block(red, centre, [52, 6, 67], 1))
        m.block(inkBlue, [20 * k, 26, 30], [14, 13, 1.7])
      }
      m.block(ebony, [0, 14, 30], [13, 26, 1.7])
    })
    m.at([51, 21, 61], [-.37, -.45, -1.34], () => {
      m.turn(inkBlue, [0, 0, 0], [[0, 1], [15, 9], [35, 26], [41, 27], [48, 24], [54, 6], [76, 5]], 45)
      m.hoop(flax, [0, 41, 0], 27, 1.4, 44)
      m.hoop(red, [0, 37, 0], 26.6, 1.37, 44)
    })
  })
  const dust = group(box, -.035, .122, .026)
  dust.name = 'A little dust'
  work(dust, 'Fine silt in the lining', 'brass', m => {
    for (let i = 0; i < 76; i++) {
      const a = i * 2.4, r = 6.4 * Math.sqrt(i)
      m.bead(i % 5 ? gold : silver, [72 + r * cos(a), -98 + .44 * sin(a * 9), 4 + .68 * r * sin(a)], 1.46)
    }
  })
  const motes = new InstancedMesh(new SphereGeometry(1, 7, 5),
    new MeshStandardMaterial({ color: 0xf3ca77, roughness: .38, metalness: .64 }), 113)
  motes.name = 'Drifting gold'
  motes.frustumCulled = false
  dust.add(motes)
  const rng = random(17171), matrix = new Matrix4()
  const grains = Array.from({ length: motes.count }, () =>
    ({ x: rng() - .5, z: rng() - .5, rise: .21 + .191 * rng(), start: .32 * rng(), size: .0012 + .00179 * rng() }))
  return {
    box, clasp,
    sample(open: number, stir: number) {
      lid.rotation.x = open ? -1.419 * open : 0
      motes.visible = stir > 0 && stir < 1
      for (const [i, g] of grains.entries()) {
        const f = ease(stir, g.start, 1)
        const r = g.size * (1 - .997 * ease(f, .46, .94))
        matrix.makeScale(r, r, r).setPosition(.071 + g.x * (.082 + f * .423),
          -.096 + g.rise * sin(pi * f), .039 + g.z * .14 + .107 * f)
        motes.setMatrixAt(i, matrix)
      }
      motes.instanceMatrix.needsUpdate = true
    },
  }
}
