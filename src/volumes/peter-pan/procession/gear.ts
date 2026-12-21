import { Euler, Quaternion, type Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { oval, ring, sequence, signs, type P } from '../../../furniture/workshop'
import { type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { brass, bronze, centre, flax, gold, ink, iron, joint, mark, oak, silver, stitches, work } from '../props/bench'
import type { Boy } from './steps'

const { PI, sin, cos } = Math

export function pin(item: Group, a: Performer, bone: string, [x, y, z]: P, pitch = 0, yaw = 0, roll = 0) {
  item.visible = a.visible
  item.position.copy(a.at(bone, x, y, z))
  a.part(bone).getWorldQuaternion(item.quaternion)
  item.quaternion.multiply(new Quaternion().setFromEuler(new Euler(pitch, yaw, roll, 'YXZ')))
}

/** A folded leather case. A hand can rest on the haft without any blade
 * loose while the boys run, dance, or drop down a tree. */
function casework(sheath: Group) {
  const russet = ink(0x7a452c)
  work(sheath, 'Belt frogs · folded leather, split tabs and welt', 'hide', m => {
    const arc = (w: number, d: number) => oval(w, d, d * .46)
    m.mould(russet, centre, [
      [51, arc(42, 21)], [54, arc(44, 22)], [75, arc(43, 21)], [206, arc(38, 17)],
      [242, arc(33, 16)], [277, arc(22, 13)], [292, arc(12, 10)], [296, arc(7, 6)],
    ], false)
    m.face(russet, [0, 51, 0], arc(42, 21), true, undefined, [arc(36, 13)])
    m.face(tone(russet, .12), [0, 88, 0], arc(41, 17), true)
    m.face(russet, [0, 296, 0], arc(7, 6))
    for (const i of signs) {
      const seam = (t: number): P => [i * (20 - 3 * t - 12 * t ** 6), 58 + t * 231, 2]
      m.tube(tone(russet, .64), sequence(26, j => seam(j / 25)), 2.12, 7)
      stitches(m, flax, 21, .68, (t, lift) => {
        const [x, y, z] = seam(t)
        return [x + i * (1.76 + lift), y, z]
      })
    }
    m.at([0, 61, -15], [-.12, 0, .1], () => {
      m.block(russet, [0, 8, -1], [34, 81, 6], 1.9)
      m.outline(tone(russet, .64), [0, -29, -14], oval(36, 29, 7), 2)
    })
  })
  work(sheath, 'Belt frogs · pinned throat and ferrule', 'brass', m => {
    for (const [y, w, h] of [[54, 46, 26], [69, 45, 24], [268, 30, 17], [279, 23, 15]]) {
      m.mould(brass, centre, [[y - 2, oval(w, h, 8)], [y + 2, oval(w, h, 8)]], false)
      m.outline(gold, [0, y, 0], oval(w + .6, h + .7, 8), .72)
    }
    for (const side of signs) for (const x of [-9, 0, 9]) m.bead(bronze, [x, 61, side * 10.4], 2.3)
    m.bead(brass, [0, 294, 0], [6, 6, 5], 16, 8)
  })
}

export function knife(d: Direction, a: Performer) {
  const blade = prop(d.s, 'dagger')
  const sheath = joint(d.s.live, 'Folded scabbard')
  casework(sheath)
  return (grip = 0) => {
    pin(sheath, a, 'hips', [-.219, .096, .105], PI + .39, -.44)
    blade.visible = a.visible
    blade.position.copy(sheath.position)
    blade.quaternion.copy(sheath.quaternion)
    if (a.visible && grip) a.hand('right', blade.position, grip, .94)
    return blade
  }
}

// At V:85 we learn why Tootles alone need not go below. The little bow
// was already there in the sugar cane, clear of his knife hand.
export function quiver(d: Direction, a: Performer) {
  const bow = prop(d.s, 'bow'), arrow = prop(d.s, 'arrow')
  const sling = (flat = 0) => {
    bow.userData.draw(0)
    pin(bow, a, 'chest', [.005, -.017, -.247], .055, PI, -.59 * (1 - flat))
    pin(arrow, a, 'chest', [.078, -.01, -.247], .055, PI, -.59 * (1 - flat))
  }
  return { sling, bow, arrow }
}

export function equip(d: Direction, band: Record<Boy, Performer>) {
  const blades = Object.values(band).map(a => knife(d, a))
  const { sling } = quiver(d, band.tootles)
  d.contact(() => {
    blades.forEach(place => place())
    sling(1)
  })
}

export function kindling(d: Direction) {
  // A few little branches, still green at the broken ends. The long one
  // across the path is the test of the trackers' silent footwork at V:15.
  const bundle = joint(d.s.live, 'Tootles’s kindling')
  work(bundle, 'Kindling · forks, cracked ends, bud scars', 'oak', m => {
    for (let i = 0; i < 4; ++i) {
      const twig = ink([0x755331, 0x94643d, 0x66462c, 0x846445][i])
      const y = (i - 1.5) * 10
      const stem = (t: number): P => [
        2 * y * (.4 + t * t) + 8 * sin(7 * t + i), 5 * cos(8 * t + i) + (i % 2 ? 8 : -6), t * (405 + 34 * i) - 241,
      ]
      m.tube(twig, sequence(29, j => stem(j / 28)), [7, 6, 5, 3], 10)
      for (const t of [0, 1]) m.bead(flax, stem(t), [t ? 3 : 7, t ? 3 : 7, 2], 12)
      for (const f of [.23, .79, .93]) {
        const [x, h, z] = stem(f), s = i % 2 ? 1 : -1
        m.tube(twig, [[x, h, z], [x + 16 * s, h + 3, z + 17], [x + 21 * s, h + 8, z + 39]], [4, 2, 1], 8, 7)
        m.bead(tone(flax, .68), [x + 21 * s, h + 8, z + 39], [1.9, 2, 3])
      }
    }
  })
  return bundle
}

export function hatchet(d: Direction, leader: boolean) {
  const head = joint(d.s.live, leader ? 'Lily’s axe' : 'Trail axe')
  mark(head, 'grip', 0, 0, 0)
  work(head, 'Trail axe · bent ash and wedge', 'oak', m => {
    m.turn(oak, centre, [[-111, 9], [-108, 14], [-97, 15], [-81, 12], [-47, 11],
      [96, 11], [211, 14], [256, 14], [261, 11]], 26, 1.16)
    m.block(flax, [0, 261, 0], [2, 2.4, 23], .85)
    m.at([0, -96, 0], [0, 0, PI / 2], () => m.disc(bronze, centre, 3, 31))
  })
  work(head, 'Trail axe · narrow poll and flared cheek', 'steel', m => {
    m.turn(iron, centre, [[204, 16], [207, 19], [247, 20], [251, 16]], 29, 1.18)
    m.block(iron, [0, 228, -29], [32, 39, 35], 3.8)
    for (const side of signs) {
      const face = (u: number, v: number): P => {
        const edge = 124 + 16 * sin(PI * v)
        return [side * (14 * (1 - u) ** 1.3 + .62), 210 + v * 36 - u * (53 - 59 * v), 9 + (edge - 9) * u]
      }
      m.patch(iron, 24, 24, (u, v) => face(u * .87, v), false, side > 0)
      m.patch(silver, 6, 24, (u, v) => face(.87 + u * .13, v), false, side > 0)
      for (const y of [-.59, .59]) m.rod(brass, [side * 18, 227 + y * 19, 0], [side * 20, 227 + y * 19, 0], 2)
    }
    for (const j of [0, 1]) m.patch(iron, 18, 4, (u, v) =>
      [(v * 2 - 1) * (14 * (1 - u) ** 1.3 + .62), 210 + j * 36 - u * (53 - 59 * j), 9 + 115 * u], false, j === 0)
    m.patch(silver, 25, 1, (u, v) => [v * 1.24 - .62, 157 + u * 95, 124 + 16 * sin(PI * u)], false, true)
  })
  work(head, leader ? 'Axe · indigo whipping' : 'Axe · flax whipping', 'cloth', m => {
    const colour = leader ? ink(0x29455f) : flax
    const loop = ring(13.1, 33, 15)
    m.tube(colour, sequence(24 * 33, j => {
      const [x, z] = loop[j % 33]
      return [x, -58 + j * .143, z]
    }), 2.49, 8, 0, false, 13)
    for (const y of [-62, 58]) m.outline(flax, [0, y, 0], loop, 2, 8)
  })
  return head
}
