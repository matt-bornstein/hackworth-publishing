import type { Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, tone, walnut, type Paint } from '../../../furniture/finishes'
import { leaf } from '../../../furniture/ornament'
import { front, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { dial, shoes } from '../../../world/interiors/heirlooms/bench'
import { hatbox } from '../../../world/interiors/collections/shop'
import { group } from '../../../world/workshop'
import type { Visit } from '../story'
import {
  carve, clamp, cut, footprint, hinge, knob, milk, origin, panel, petrol, scan, thread, type House,
} from './workroom'

const { cos, sin } = Math
const azure = paint('lacquer', 0x375989), madder = paint('lacquer', 0xad4940)
const cherry = cut(0xfac793)

/** Inside and outside of a transfer-printed ironstone jug. The pulled lip
 * is part of both rims, so the opening is really open from above. */
export function ewer(m: Workshop) {
  const section = [[.002, .073], [.009, .076], [.015, .061], [.023, .074],
    [.042, .093], [.086, .109], [.123, .11], [.176, .098], [.218, .073],
    [.243, .072], [.268, .081], [.284, .092], [.294, .096], [.299, .094],
    [.3, .086], [.292, .085], [.264, .074], [.241, .065], [.221, .065],
    [.178, .089], [.115, .101], [.089, .098], [.053, .087], [.031, .061], [.03, 0]]
  m.patch(milk, 68, section.length - 1, (u, _v, _i, j) => {
    const [h, r] = section[j], a = tau * u
    const nose = Math.max(0, -sin(a)) ** 22 * clamp((h - .245) / .048)
    return [r * sin(a) - .038 * nose, h + .016 * nose, r * cos(a), j > 14 ? .57 + .36 * h / .3 : .98]
  }, true)
  m.face(milk, [0, .002, 0], ring(.073, 48), true)
  // A split clay handle, a thumb impression and a blue overglaze.
  m.tube(milk, [[.065, .254, 0], [.123, .274, 0], [.163, .242, 0], [.168, .185, 0],
    [.147, .124, 0], [.109, .081, 0], [.098, .056, 0]], [.021, .014, .012, .013, .018], 14, 28)
  m.bead(azure, [.124, .277, 0], [.026, .013, .012], 16, 7)
  for (const [y, r] of [[.013, .07], [.048, .096], [.186, .093], [.193, .089], [.246, .074]]) {
    m.hoop(azure, [0, y, 0], r, .0028, 44, 6)
  }
  radial(11, (a, i) => m.at(origin, [0, a, 0], () => {
    m.tube(petrol, [[-.022, .066, .095], [0, .094, .11], [0, .118, .11], [.012, .142, .107]], .0018, 5, 12)
    for (const k of signs) m.at([0, .103, .109], [0, 0, .91 * k], () => leaf(m, petrol, origin, .029, .007, -.003 * k))
    radial(5, b => m.at([.01, .148, .106], [0, 0, b], () => {
      m.bead(i % 3 ? azure : madder, [0, .012, 0], [.006, .011, .0022], 9, 5)
    }))
    m.bead(gilt, [.01, .148, .107], .004)
  }))
}

function folded(m: Workshop, center: P, shade: Paint, w: number, d: number) {
  m.at(center, [0, .024, 0], () => {
    m.block(shade, origin, [w, .034, d], .013, .022)
    for (const k of signs) {
      m.outline(tone(shade, .79), [0, k * .007, 0], oval(w, d, .025), .002, 6)
      m.block(thread, [k * w * .38, .017, 0], [.006, .001, d - .033])
    }
  })
}

function drawerBox(m: Workshop, index: number) {
  // Sides, runners, dovetails and a bottom below the opening. The chest
  // itself never occupies the swept volume of the trays.
  m.block(cherry, [0, -.075, 0], [1.23, .014, .572], .003)
  m.block(cherry, [0, -.011, -.276], [1.233, .145, .021], .003)
  for (const k of signs) {
    m.block(cherry, [k * .604, -.009, -.004], [.023, .143, .569], .004)
    m.block(walnut, [k * .58, -.083, -.005], [.026, .012, .534], .003)
    for (const y of [-.054, -.019, .016, .051]) {
      m.at([.614 * k, y, .264], [0, 0, -k * pi / 2], () => {
        m.face(walnut, [0, .0018, 0], [[-.012, -.013], [-.008, .013], [.008, .013], [.012, -.013]])
      })
    }
  }
  m.block(rosewood, [0, 0, .296], [1.247, .177, .038], .006)
  m.block(walnut, [0, 0, .316], [1.197, .144, .008], .003)
  m.at([0, 0, .32], front, () => {
    m.outline(satinwood, origin, oval(1.159, .117, .022), .0027, 7)
    m.outline(rosewood, origin, oval(1.221, .157, .017), .0054, 7)
    m.turn(brass, origin, [[0, .022], [.003, .025], [.006, .019]], 22, 1.44)
    m.bead(ebony, [0, .007, -.007], [.0054, .002, .0054])
    m.block(ebony, [0, .007, .005], [.006, .002, .018])
  })
  for (const k of signs) knob(m, [.34 * k, 0, .32], brass)
  // Leave the middle of the top drawer to the shadow and Tink.
  for (const k of signs) for (let i = 0; i < 2; i++) {
    const fabric = paint('batiste', [0xe7cda8, 0x9ba6a3, 0xaf6d62, 0xfff9e7][(index + i + k + 1) % 4])
    folded(m, [k * .427, -.05 + i * .035, .029], fabric, .292, .405)
  }
  if (index > 0) {
    for (let i = 0; i < 3; i++) folded(m, [0, -.055 + .034 * i, -.015], thread, .489, .37)
  }
}

function chest(p: House) {
  const body = p.place('The big box · inlaid tallboy and runners', [-2.97, 0, -3.34])
  carve(body, m => {
    m.block(cherry, [0, .565, -.314], [1.315, .855, .032], .006)
    for (const k of signs) {
      m.block(cherry, [k * .646, .573, 0], [.048, .84, .62], .006)
      m.at([k * .67, .58, 0], [0, k * pi / 2, 0], () => panel(m, cherry, origin, .528, .723, walnut))
      m.flutes(walnut, [k * .655, .16, .294], 12, [[0, .029, 0], [.044, .034, .005],
        [.781, .034, .005], [.821, .029, 0]], .07)
      for (const y of [.194, .952]) m.hoop(brass, [k * .655, y, .294], .035, .005, 18)
      for (const j of signs) {
        m.turn(rosewood, [k * .582, 0, .237 * j], [[0, .043], [.023, .056], [.043, .064],
          [.071, .057], [.077, .041], [.1, .056], [.132, .058]], 22)
      }
    }
    for (const [y, w, h, d] of [[.132, 1.38, .051, .684], [.161, 1.33, .034, .65],
      [.991, 1.375, .035, .661], [1.019, 1.393, .026, .677], [1.04, 1.42, .04, .697]]) {
      m.block(y === 1.04 ? cherry : rosewood, [0, y, 0], [w, h, d], .008, .023)
    }
    for (const y of [.18, .38, .58, .78]) m.block(walnut, [0, y, 0], [1.265, .017, .603], .003)
    m.outline(satinwood, [0, 1.06, 0], oval(1.344, .617, .044), .0032)
    m.outline(brass, [0, 1.025, 0], oval(1.41, .694, .026), .004)
  }, scan('timber', 0xeecca4, .926, .053))
  const handles: Group[] = [], drawers: Group[] = []
  for (let i = 0; i < 4; i++) {
    const tray = p.live(`Dovetailed drawer · ${i + 1}`, [-2.97, .88 - i * .20, -3.34])
    carve(tray, m => drawerBox(m, i), scan('timber', 0xffefd4, .761))
    drawers.push(tray)
    handles.push(group(tray, .34, 0, .37))
  }
  const stop = footprint(p.s)
  function drawer(open: number, index = 0) {
    drawers[index].position.z = -3.34 + .42 * clamp(open)
    const front = Math.max(...drawers.map(g => g.position.z)) + .37
    stop(-2.97, (front - 3.691) / 2, 1.424, front + 3.691)
  }
  drawer(0)
  const j = p.place('The hiding jug · blue flowers on ironstone', [-2.55, 1.06, -3.30])
  carve(j, ewer)
  const jug = group(j, 0, .30, 0)
  return { drawers, handles, drawer, jug }
}

function cuckoo(p: House, v: Visit) {
  const g = p.place('The cuckoo · leafwork and pinecones', [-3.29, 1.848, -3.673])
  carve(g, m => {
    m.block(cherry, [0, -.029, .112], [.366, .39, .222], .009)
    m.at([0, .165, .112], front, () => {
      m.mould(cherry, origin, [[-.106, [[.181, 0], [0, -.158], [-.181, 0]]],
        [.108, [[.181, 0], [0, -.158], [-.181, 0]]]])
    })
    m.block(walnut, [0, .222, .235], [.267, .02, .143], .004)
    for (const sign of signs) {
      m.at([sign * .111, .259, .144], [0, 0, -.714 * sign], () => {
        m.block(rosewood, origin, [.323, .046, .312], .007)
        m.rod(satinwood, [-.149, -.009, .157], [.149, -.009, .157], .007)
        for (let i = -3; i <= 3; ++i) {
          m.bead(bronze, [i * .043, -.019, .155], .012)
        }
      })
      m.turn(walnut, [.173 * sign, -.223, .223], [[0, .027], [.034, .028], [.066, .017],
        [.343, .015], [.364, .027], [.398, .025]], 18)
      m.tube(rosewood, [[.219 * sign, .176, .242], [.268 * sign, .057, .223],
        [.221 * sign, -.071, .233], [.19 * sign, -.202, .23]], .017, 10, 21)
      for (let j = 0; j < 8; j++) {
        m.at([sign * .217, -.198 + j * .046, .239], [0, 0, -sign * (.257 + j % 2)], () => {
          leaf(m, j % 2 ? walnut : rosewood, origin, .082, .027, .015)
        })
      }
      const x = sign * .125, bottom = -.512 + .036 * sign
      m.rod(bronze, [x, -.219, .092], [x, bottom, .092], .003, .003, 6)
      for (let i = 0; i < 16; i++) m.at([x, -.224 - i * .016, .091],
        [0, i % 2 ? pi / 2 : 0, 0], () => m.at(origin, front, () => m.hoop(brass, origin, .0093, .0018, 10)))
      m.bead(brush, [x, bottom - .064, .092], [.033, .081, .032], 13, 7)
      for (let i = 0; i < 7; i++) radial(8, a => {
        const radius = .034 * sin((i + 1) * pi / 8) ** .61
        m.bead(bronze, [x + radius * sin(a + .4 * i), bottom - .012 - i * .018, .092 + radius * cos(a + .4 * i)],
          [.011, .019, .009], 7, 4)
      })
    }
    const beforeSix = v.beat === 'bath' || v.beat === 'dream'
    dial(m, [0, -.03, .236], .145, beforeSix ? 5 : v.light === 'morning' ? 8 : 7, beforeSix ? 56 : 12)
    m.block(ebony, [0, .172, .223], [.073, .078, .007])
    m.bead(walnut, [0, .176, .246], [.021, .026, .041], 16, 8)
    m.bead(ivory, [0, .195, .26], .018, 16, 8)
    m.bead(satinwood, [0, .191, .28], [.007, .006, .013])
    for (const side of signs) m.bead(ebony, [.012 * side, .198, .27], .003)
  }, scan('timber', 0xffdfb3, .664))
  const pendulum = p.live('Clock pendulum · oak leaf bob', [-3.29, 1.631, -3.508])
  carve(pendulum, m => {
    m.rod(brass, origin, [0, -.277, 0], .006)
    m.at([0, -.286, 0], front, () => m.disc(brass, origin, .045, .02, 22))
    leaf(m, walnut, [0, -.343, .009], .116, .037)
    for (const k of signs) m.at([0, -.314, .012], [0, 0, k * .786], () => leaf(m, bronze, origin, .075, .021))
  })
  p.s.script!.details.push(t => { pendulum.rotation.z = .174 * sin(5.72 * t) })
  return group(g, 0, .232, .253)
}
const brush = paint('metal', 0x766352)

function pinafore(m: Workshop, p: Paint) {
  m.tube(brass, [[0, .001, -.022], [0, .035, -.017], [0, .044, .018], [0, 0, .034], [0, -.066, 0]], .004, 8, 16)
  m.tube(walnut, [[-.189, -.128, 0], [-.132, -.102, 0], [0, -.068, 0], [.132, -.102, 0],
    [.189, -.128, 0]], .014, 8, 21)
  const seam = (a: number, v: number, edge = 0): P => {
    const width = .115 + .09 * (1 - v) ** 2 + .068 * v ** 6
    const gather = .008 * sin(13 * a + 2 * v) + .006 * sin(7 * a + v)
    return [(width + gather + edge) * sin(a), -.801 + .692 * v + .021 * cos(a * 5) * (1 - v) ** 3,
      (.066 + gather + edge) * cos(a)]
  }
  m.patch(p, 78, 21, (u, v) => [...seam(u * tau, v), .84 + .12 * sin(13 * tau * u + v * 2), .95 * u, .73 * v], true)
  const braid = paint('batiste', 0x4c6c8d)
  for (const v of [.016, .037, .536, .98]) m.tube(braid, sequence(80, i => seam(i * tau / 80, v, .002)), .004, 6, 0, true)
  for (const side of signs) {
    m.tube(p, [[.158 * side, -.116, 0], [.189 * side, -.17, 0], [.189 * side, -.223, .02]],
      [.037, .055, .042], 14, 10)
  }
  for (let i = 0; i < 4; ++i) m.bead(ivory, seam(0, .621 + .096 * i, .004), .008)
}

function wardrobe(p: House) {
  const cupboard = p.place('School woollens · cedar press', [3, 0, 4.793], pi, 1.568, .61)
  carve(cupboard, m => {
    m.block(cherry, [0, 1.099, -.262], [1.411, 1.96, .033], .005)
    for (const k of signs) {
      m.block(cherry, [.694 * k, 1.137, 0], [.062, 1.968, .539], .009)
      for (const j of signs) m.turn(rosewood, [k * .632, 0, .19 * j],
        [[0, .063], [.025, .068], [.061, .042], [.124, .066]], 18)
      m.at([k * .723, 1.124, 0], [0, k * pi / 2, 0], () => panel(m, cherry, origin, .453, 1.772))
    }
    for (const y of [.127, 2.113]) {
      m.block(rosewood, [0, y, 0], [1.518, .083, .572], .012)
      m.outline(satinwood, [0, y + .009, 0], oval(1.514, .574, .023), .005)
    }
    for (const h of [.521, 1.664]) m.block(cherry, [0, h, 0], [1.357, .033, .514], .005)
    m.rod(brass, [-.665, 1.514, 0], [.665, 1.514, 0], .017, .017, 14)
    m.block(walnut, [0, 2.171, 0], [1.56, .045, .601], .009)
    for (let i = 0; i < 4; ++i) {
      m.at([i * .215 - .335, 1.515, 0], [0, 1.14 + .17 * sin(i), 0], () =>
        pinafore(m, paint('batiste', [0xe0be9d, 0xfbeed9, 0x9eb2b2, 0x7e5453][i])))
    }
    shoes(m, [-.289, .169, 0], false)
    shoes(m, [.284, .169, .031], false, ebony)
    hatbox(m, [-.374, 1.682, 0], .197, petrol)
    for (let i = 0; i < 4; i++) folded(m, [.29, 1.691 + .041 * i, 0], i % 2 ? thread : milk, .414, .419)
  }, scan('timber', 0xe4c3a3, .99))
  const leaves = signs.map(k => {
    const door = p.live('Mirrored press · hinged door', [3 + k * .664, 0, 4.49])
    carve(door, m => {
      m.block(walnut, [-k * .331, 1.12, 0], [.659, 1.897, .051], .005)
      for (const [y, h] of [[.466, .476], [1.39, 1.227]]) {
        m.at([-k * .331, y, -.026], [0, pi, 0], () => panel(m, cherry, origin, .561, h))
      }
      if (k === 1) {
        m.at([-.331, 1.39, -.049], front, () => {
          m.face(silver, [0, -.002, 0], oval(.443, 1.1, .111), true)
          m.outline(brass, [0, -.004, 0], oval(.448, 1.1, .111), .009, 8)
        })
      }
      m.at([-k * .586, .888, -.049], [0, pi, 0], () => knob(m, origin, brass))
      for (const y of [.387, 1.844]) m.disc(brush, [0, y, -.018], .013, .104)
    }, scan('timber', 0xe4c3a3, .99))
    return { door, grip: group(door, -k * .586, .888, -.095), turn: hinge(p.s, door, -k * .662, .104) }
  })
  const set = (open: number) => leaves.forEach(({ turn }, i) => turn(-signs[i] * 1.788 * clamp(open)))
  set(0)
  return { wardrobe: set, wardrobeDoors: leaves.map(l => l.door), wardrobeKnobs: leaves.map(l => l.grip) }
}

export function cabinet(p: House, v: Visit) {
  return { ...chest(p), ...wardrobe(p), clock: cuckoo(p, v) }
}
