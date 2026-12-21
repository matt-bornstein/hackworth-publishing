import { DoubleSide, Group, Mesh, MeshStandardMaterial } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, walnut } from '../../../furniture/finishes'
import { cabriole, garland, leaf, rosette, screw } from '../../../furniture/ornament'
import { capitonne, seat } from '../../../furniture/seamwork'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { group, random, spark } from '../../../world/workshop'
import type { Visit } from '../story'
import { carve, clamp, cut, footprint, milk, origin, petrol, scan, type House } from './workroom'

const { sin, cos } = Math
const moss = paint('damask', 0x507368), welt = paint('batiste', 0xbe9054)
const amber = paint('glass', 0xffb85d), chimney = paint('glass', 0xc3d7cc)

/** A generous nursing chair. The cheeks turn in above shoulder height;
 * keep a full .83 m of the loose cushion clear between the arms. */
export function wingChair(p: House) {
  const g = p.place('Mother’s chair · green moquette and nail-head braid', [2.58, 0, -2.1], -.55, 1.18, .963)
  carve(g, m => {
    for (const j of signs) for (const k of signs) {
      cabriole(m, walnut, [.443 * j, .256, .299 * k], Math.atan2(j, k), .05, .046)
    }
    m.block(rosewood, [0, .221, 0], [1.044, .088, .738], .012, .055)
    m.outline(brass, [0, .208, 0], oval(1.046, .746, .056), .005, 7)
    garland(m, [0, .211, .372], .468, brass)
    seat(m, moss, [0, .294, 0], [1.137, .113, .789])
    seat(m, moss, [0, .386, .068], [.855, .129, .673])
    const height = (u: number) => 1.34 + .065 * cos((u - .5) * tau)
    const back = (u: number, v: number, lift: number): P => {
      const x = u * 2 - 1
      return [.482 * x, .337 + v * (height(u) - .337), -.275 - .112 * v + .067 * x * x + lift]
    }
    capitonne(m, moss, 6, 6, .062, back)
    m.patch(moss, 38, 15, (u, v) => [...back(u, v, -.104 + .003 * sin(82 * u)), .84, u, v], false, true)
    for (const j of [0, 1]) {
      m.patch(moss, 45, 12, (u, v) => {
        const [x, y, z] = back(u, j, -.052 + .052 * cos(pi * v))
        return [x, y + (2 * j - 1) * .042 * sin(pi * v), z]
      }, false, !j)
      for (const t of [0, -.104]) m.tube(welt, sequence(67, i => back(i / 66, j, t)), .005, 8)
    }
    for (const k of signs) {
      const wing = (u: number, v: number, lift: number): P => {
        const x = k * (.479 - .042 * sin(pi * v) + .019 * sin(pi * u) + lift)
        const y = .516 + v * (.771 - .062 * u + .082 * sin(pi * u))
        const z = -.317 - .095 * v + u * (.425 - .068 * sin(v * tau))
        return [x, y, z]
      }
      for (const j of signs) m.patch(moss, 25, 26, (u, v) => [
        ...wing(u, v, .071 * j + .004 * cos(u * 26) * sin(pi * v)), .94 + .04 * cos(u * 26), .61 * u, v,
      ], false, k === j)
      for (const j of [0, 1]) {
        m.patch(moss, 12, 32, (u, v) => {
          const [x, y, z] = wing(j, v, .071 * cos(pi * u))
          return [x, y, z + (2 * j - 1) * .046 * sin(pi * u)]
        }, false, j === 1 ? k > 0 : k < 0)
        m.patch(moss, 28, 12, (u, v) => {
          const [x, y, z] = wing(u, j, .071 * cos(pi * v))
          return [x, y + (2 * j - 1) * .042 * sin(pi * v), z]
        }, false, j === 1 ? k > 0 : k < 0)
        for (const r of [-.07, .07]) m.tube(welt, sequence(36, i => wing(i / 35, j, r)), .0054, 7)
      }
      for (const r of [-.071, .071]) m.tube(welt, sequence(41, i => wing(1, i / 40, r)), .0051, 8, 0, false, .046)
      m.block(moss, [k * .497, .462, .026], [.15, .303, .674], .042, .066)
      m.tube(moss, [[k * .476, .628, -.25], [k * .501, .615, .09], [k * .501, .608, .351]],
        [.085, .093, .079], 31, 21)
      m.at([k * .501, .608, .351], front, () => {
        m.bead(moss, origin, [.081, .039, .079], 32, 12)
        m.hoop(welt, origin, .079, .006, 32, 8)
        radial(14, a => m.bead(brass, [.063 * sin(a), .026, .062 * cos(a)], .0065))
      })
      for (let i = 0; i < 18; ++i) {
        m.bead(brass, [k * .562, .332, .314 - .033 * i], .0065)
        const [x, y, z] = wing(1, .132 + .046 * i, 0)
        m.bead(brass, [x, y, z + .046], .007)
      }
    }
  })
  return group(g, 0, .45, 0)
}

function tile(m: Workshop) {
  m.block(petrol, origin, [.154, .154, .027], .004)
  m.at([0, 0, .012], front, () => {
    m.outline(milk, origin, oval(.141, .141, .011), .0023, 7)
    m.hoop(bronze, [0, .005, 0], .058, .003, 31, 7)
  })
  radial(8, a => m.at([0, 0, .016], [0, 0, a], () => {
    leaf(m, paint('lacquer', 0xc68d41), [0, .008, 0], .045, .014)
    leaf(m, milk, [0, .012, .003], .024, .009)
  }))
  m.bead(milk, [0, 0, .018], [.012, .012, .005], 14)
}

function marble(m: Workshop) {
  const vein = cut(0xfcf1e1)
  m.block(vein, [0, .029, .34], [1.897, .058, .68], .009)
  m.block(vein, [0, 1.147, .196], [1.727, .161, .366], .007)
  m.block(vein, [0, 1.241, .23], [1.819, .036, .461], .007)
  m.block(vein, [0, 1.268, .242], [1.88, .034, .501], .006)
  m.block(vein, [0, 1.307, .251], [1.96, .046, .546], .007)
  for (const k of signs) {
    const x = .772 * k
    m.block(vein, [x, .579, .208], [.191, 1.114, .387], .013)
    for (const y of [.122, .955, 1.033]) {
      m.block(vein, [x, y, .225], [.224, y < .2 ? .127 : .071, .417], .009)
    }
    m.flutes(vein, [x, 0, .391], 14, [[.187, .071, 0], [.20, .069, .007],
      [.87, .066, .006], [.91, .076, 0]], .074)
    for (const y of [.211, .893]) m.hoop(brass, [x, y, .387], .07, .005)
    rosette(m, [x, 1.136, .394], .059, bronze)
  }
}

function grate(m: Workshop) {
  const iron = cut(0x827773)
  // This arch turns into the flue rather than ending at a black backing.
  const path = (r: number, h: number): XY[] => [[r, -.061],
    ...sequence<XY>(49, i => [r * cos(i * pi / 48), -.526 - h * sin(i * pi / 48)]), [-r, -.061]]
  m.at([0, 0, .371], front, () => {
    const rim = (t: number) => path(.418 + t, .459 + t)
    const plate: XY[] = [[.666, -.06], [.666, -1.063], [-.666, -1.063], [-.666, -.06], ...rim(0).reverse()]
    m.mould(iron, origin, [[-.044, plate], [.008, plate]])
    for (const [d, r] of [[.014, .012], [.043, .009], [.065, .005]]) {
      m.tube(d === .043 ? brass : iron, rim(d).map(([x, z]) => [x, .017, z]), r, 9)
    }
  })
  for (let i = -6; i < 7; ++i) {
    const x = i * .062
    m.rod(iron, [x, .229, .075], [x, .232, .449], .012)
    m.tube(iron, [[x, .218, .413], [x, .246, .449], [x, .39, .486], [x, .448, .476]],
      [.013, .012, .008, .012], 9, 12)
  }
  for (const y of [.214, .276, .374, .445]) {
    const z = y > .35 ? .485 : .448
    m.rod(iron, [-.425, y, z], [.425, y, z], .014, .014, 13)
  }
  for (const k of signs) {
    const side = k * .415
    m.turn(iron, [side, 0, .463], [[.062, .044], [.077, .047], [.102, .036],
      [.194, .021], [.221, .032], [.41, .022], [.46, .036], [.471, .018], [.517, .014]], 22)
    m.bead(brass, [side, .509, .463], [.036, .052, .036], 18, 9)
    m.hoop(bronze, [side, .501, .463], .037, .003)
    m.rod(brass, [side, .093, .125], [side, .093, .523], .011)
    for (let i = 0; i < 4; ++i) {
      const a = .32 + .27 * i
      m.at([k * .486 * cos(a), .526 + .521 * sin(a), .391], [0, 0, k * a], () => {
        m.tube(iron, [[0, -.067, 0], [.04 * k, .017, 0], [.027 * k, .047, 0],
          [.004 * k, .029, 0], [.012 * k, .013, 0]], .005, 7, 15)
        leaf(m, bronze, [0, -.039, .008], .055, .009, .02 * k)
      })
    }
  }
  m.block(iron, [0, .108, .364], [.682, .091, .278], .007)
  for (let i = -8; i <= 8; ++i) m.block(ebony, [i * .034, .11, .504], [.016, .045, .002], .0008)
  m.at([0, .11, .507], front, () => m.hoop(brass, origin, .037, .005))
  // A low brass fender with actual gaps for the light of the coals.
  for (const h of [.073, .181]) m.tube(brass, [[-.768, h, .425], [-.768, h, .613],
    [-.716, h, .648], [.716, h, .648], [.768, h, .613], [.768, h, .425]], .014, 11)
  for (let j = -12; j <= 12; j++) m.turn(bronze, [j * .059, 0, .648], [
    [.077, .009], [.096, .008], [.112, .013], [.131, .011], [.149, .006], [.179, .011],
  ], 10)
}

function heater(p: House) {
  const g = p.place('Hob grate · enamel tiles and pierced fender', [4.17, 0, -2.05], -pi / 2)
  p.s.block(3.86, -2.05, .74, 1.96)
  carve(g, marble, scan('marble', 0xfff2d6, .964, .14))
  carve(g, grate, scan('iron', 0xcdc5b5, .528, .073))
  for (const side of signs) for (let j = 0; j < 6; j++) {
    p.stamp(g, 'Hearth · majolica sunflower', [side * .58, .161 + j * .159, .393], origin, tile)
  }
  const rng = random(999)
  carve(g, m => {
    for (let j = 0; j < 10; j++) {
      for (let i = -2; i <= 2; i++) m.block(cut(0x5c4b46), [i * .208, .106 + j * .098, .049],
        [.204, .096, .063], .004)
      for (const k of signs) m.block(cut(0x534441), [k * .43, .106 + j * .098, .231], [.067, .096, .302], .005)
    }
    for (let j = 0; j < 67; j++) {
      const x = rng() * .71 - .355, r = .024 + .035 * rng()
      m.at([x, .25 + (.16 - .19 * Math.abs(x)) * rng(), .171 + .218 * rng()],
        [rng(), rng(), rng()], () => {
          m.turn(cut(0x342924), origin, [[-r, r * .66], [-r * .39, r], [r * .544, r * .966],
            [r * .94, r * .34]], 6, .86)
        })
    }
  }, scan('brick', 0xcda891, .588))
  return group(g, 0, 1.33, .43)
}

function flames(m: Workshop) {
  const rng = random(441)
  const ember = paint('filament', 0xff511a)
  for (let i = 0; i < 98; i++) {
    const x = rng() * .695 - .347
    m.bead(ember, [x, -.009 + rng() * .106, rng() * .223 - .099], [.006 + rng() * .022, .009, .017], 7, 4)
  }
  for (let i = 0; i < 21; i++) {
    const x = .6 * (rng() - .5), z = .137 * (rng() - .5), h = .081 + rng() * .231
    m.patch(ember, 10, 13, (u, v) => {
      const r = .027 * sin(pi * v) ** .61 * (1 - .58 * v)
      return [x + r * sin(u * tau) + v * .018 * cos(8 * v + i), .029 + h * v,
        z + r * cos(u * tau) + v * .02 * sin(5 * v + i), .21 + .75 * (1 - v)]
    }, true)
  }
}

function flame(m: Workshop) {
  const wax = paint('filament', 0xffdb86)
  m.patch(wax, 18, 17, (u, v) => {
    const r = .0127 * sin(pi * v) ** .62 * (1 - .436 * v)
    return [r * sin(u * tau) + .006 * v ** 3, .053 * v - .021, r * cos(u * tau), .56 + .43 * v]
  }, true)
}

function glimmer(parent: Group, draw: (m: Workshop) => void, color: number, size: number, gain: number) {
  const root = group(parent)
  root.name = `${parent.name} · luminous core`
  carve(root, draw)
  const glow = new MeshStandardMaterial({ name: 'Living flame', vertexColors: true, emissive: color, side: DoubleSide })
  root.traverse(obj => {
    if (obj instanceof Mesh) {
      obj.material = glow
      obj.castShadow = obj.receiveShadow = false
    }
  })
  const halo = spark(root, 0, .014, 0, color, size, .32)
  return (level: number, flicker = 0) => {
    root.visible = level > .001
    root.scale.y = (.16 + .84 * level) * (1 + flicker)
    root.rotation.z = -.18 * flicker
    glow.emissiveIntensity = gain * level * (1 + flicker * .55)
    halo.scale.setScalar(size * Math.sqrt(level))
  }
}

function nightStand(m: Workshop) {
  m.turn(walnut, origin, [[0, .134], [.012, .158], [.026, .149], [.051, .104],
    [.091, .059], [.129, .041], [.148, .052], [.17, .046], [.217, .035], [.438, .025],
    [.46, .038], [.473, .042], [.531, .054], [.553, .035], [.584, .041], [.616, .061],
    [.631, .111], [.644, .131], [.666, .134]], 26)
  for (const [h, r] of [[.025, .151], [.146, .05], [.476, .041], [.594, .044]]) m.hoop(brass, [0, h, 0], r, .004, 22)
  m.flutes(rosewood, origin, 12, [[.183, .043, 0], [.207, .041, .005], [.409, .031, .004], [.428, .027, 0]])
  m.turn(walnut, origin, [[.65, .181], [.663, .187], [.672, .203], [.69, .202], [.7, .185]], 38)
  m.hoop(gilt, [0, .683, 0], .203, .004, 32, 6)
  m.disc(milk, [0, .699, 0], .172, .003, 36)
  m.hoop(petrol, [0, .702, 0], .155, .0019, 38)
}

function nightGlass(m: Workshop) {
  m.turn(milk, origin, [[.70, .066], [.705, .08], [.724, .077], [.732, .084], [.739, .082],
    [.742, .071], [.737, .064], [.729, .043], [.775, .035]], 34)
  m.hoop(gilt, [0, .736, 0], .083, .0036, 29)
  m.disc(ivory, [0, .807, 0], .023, .094, 28)
  m.tube(ebony, [[0, .853, 0], [.003, .863, .004], [.001, .871, 0]], .0019)
  m.turn(amber, origin, [[.739, .059], [.772, .074], [.831, .087], [.879, .082],
    [.926, .067], [.938, .065], [.941, .069]], 40, 1, false)
  m.hoop(amber, [0, .94, 0], .068, .0043, 36, 7)
  for (const y of [.749, .92]) m.hoop(brass, [0, y, 0], .07, .0034, 32)
  radial(12, (a, j) => m.at(origin, [0, a, 0], () => {
    m.tube(j % 3 ? amber : brass, [[0, .745, .064], [0, .784, .08],
      [0, .836, .09], [0, .885, .084], [0, .92, .072]], .003, 6, 12)
    m.bead(amber, [0, .881, .087], [.009, .026, .006], 8, 5)
  }))
}

function nightLight(p: House, name: string, x: number, z: number, present: boolean) {
  const stand = p.live(`${name} · night-light`, [x, 0, z]), stop = footprint(p.s)
  const light = p.s.lightAt(x, .88, z, 0xffb15e, 0, 2.97)
  light.name = stand.name
  if (present) {
    carve(stand, nightStand)
    carve(stand, nightGlass)
  }
  const wick = group(stand, 0, .88, 0)
  wick.name = name
  const burn = glimmer(wick, flame, 0xffcb69, .462, 3.62)
  let power = 0
  function set(level: number) {
    power = clamp(level)
    const active = stand.visible ? power : 0
    burn(active)
    light.intensity = 1.03 * active
  }
  function show(on: boolean) {
    stand.visible = on && present
    stop(x, z, .414, .414, 0, stand.visible)
    set(power)
  }
  show(true)
  return { show, set }
}

export function nightLights(p: House, children: boolean, remembered: boolean) {
  const w = nightLight(p, 'Wendy', -3.79, -1.96, children)
  const j = nightLight(p, 'John', 3.79, 1.32, children && !remembered)
  const m = nightLight(p, 'Michael', -3.79, -.06, children && !remembered)
  return {
    nights(wendy: number, john: number, michael: number) {
      w.set(wendy)
      j.set(john)
      m.set(michael)
    },
    showJohn: j.show,
  }
}

function bracket(m: Workshop) {
  m.at([0, 1.974, .059], front, () => {
    m.turn(bronze, origin, [[-.034, .112], [0, .119], [.011, .107], [.019, .076]], 28, 1.44)
    for (const k of signs) screw(m, [0, .017, .135 * k], .009)
  })
  m.rod(brass, [0, 1.357, .095], [0, 2.078, .095], .014, .014, 13)
  m.tube(brass, [[0, 1.363, .096], [0, 1.304, .082], [0, 1.284, .062],
    [0, 1.283, 0]], .014, 10, 12)
  m.tube(brass, [[0, 2.077, .095], [0, 2.014, .211], [0, 1.982, .333],
    [0, 2.083, .389], [0, 2.204, .362]], .017, 12, 27)
  m.tube(bronze, [[0, 1.884, .076], [0, 1.934, .234], [0, 1.982, .335]], .012, 8, 14)
  m.turn(brass, [0, 2.127, .362], [[0, .022], [.037, .028], [.043, .068],
    [.052, .068], [.061, .052], [.085, .046], [.113, .027]], 28)
  m.turn(chimney, [0, 2.20, .362], [[0, .056], [.094, .053], [.196, .045], [.242, .04]], 36, 1, false)
  m.patch(amber, 88, 16, (u, v) => {
    const a = u * tau, rib = .5 + .5 * cos(16 * a)
    const r = .071 + (.092 + rib * .014) * sin(v * 1.763)
    return [r * sin(a), 2.178 + .206 * v + .017 * rib * v ** 5, .362 + r * cos(a), .81 + .19 * rib]
  }, true)
  m.tube(gilt, sequence(128, i => {
    const a = tau * i / 128, rib = .5 + .5 * cos(a * 16), r = .161 + rib * .014
    return [r * sin(a), 2.384 + .017 * rib, .362 + r * cos(a)]
  }), .0032, 7, 0, true)
  m.hoop(bronze, [0, 2.187, .362], .081, .006, 24, 8)
}

/** Same wall arm with an opal chimney in the other rooms. */
export function sconce(p: House, x: number, z: number, yaw: number, name: string, power: number, key = false) {
  const g = p.place(name, [x, 0, z], yaw)
  carve(g, m => {
    bracket(m)
    m.bead(paint('filament', 0xffce93), [0, 2.285, .362], [.034, .07, .033], 22, 12)
  })
  const at: P = [x + .362 * sin(yaw), 2.285, z + .362 * cos(yaw)]
  if (key) p.s.practical(name, { at, color: 0xffd49b, intensity: power, range: 8.8, near: .246 })
  else p.s.lightAt(...at, 0xffd49b, power, 6.86).name = name
}

/** Follow the *visible* source. When both gas and fire are out, the lamp
 * in the opening to the day room still throws light across the threshold. */
export function fireside(p: House, v: Visit) {
  const mantel = heater(p)
  const at: P = [3.808, 2.285, -.84], coals: P = [3.727, .464, -2.05]
  const arm = p.place('Gaslight · opal petticoat and chased elbow', [4.17, 0, -.84], -pi / 2)
  p.s.block(4.087, -.84, .19, .135)
  carve(arm, bracket)
  const tap = p.live('The gas cock', [4.01, 1.36, -.84], -pi / 2)
  carve(tap, m => {
    m.at(origin, front, () => m.disc(brass, [0, -.027, 0], .019, .09, 17))
    m.tube(bronze, [[0, -.059, 0], [0, .06, 0]], .009, 12)
    for (const k of signs) m.bead(ebony, [0, k * .052, 0], [.014, .034, .017], 14, 8)
  })
  const burner = p.live('Incandescent gas mantle', at)
  const mantle = glimmer(burner, m => {
    m.turn(paint('filament', 0xffedc8), origin, [[-.05, .021], [-.036, .032],
      [.046, .031], [.068, .019], [.072, 0]], 26)
  }, 0xffdb8c, .99, 6.2)
  const tongues = p.live('The draught in the chimney', [3.858, .279, -2.05], -pi / 2)
  const burn = glimmer(tongues, flames, 0xff681c, .845, 2.817)
  const gaslight = p.s.lightAt(...at, 0xffd296, 0, 9.6)
  gaslight.name = 'Nursery · gas bracket'
  const firelight = p.s.lightAt(...coals, 0xff8a43, 0, 7.85)
  firelight.name = 'Nursery · coal fire'
  // Only one of the three *room* sources needs a shadow map. The
  // accounts scene is played in the bedroom, by that room's own bracket.
  const key = v.beat === 'accounts' ? undefined :
    p.s.practical('Nursery · coal fire', { at: coals, color: 0xff8a43, intensity: 5.2, range: 9.6, near: .217 })
  let gasPower = .65, firePower = 1, draught = 0
  function light() {
    const hearth = firePower * (5.11 + 3.26 * draught), gas = gasPower * 19.6
    burn(firePower, draught)
    mantle(gasPower)
    firelight.intensity = hearth
    gaslight.intensity = gas
    if (!key) return
    const source = gas > .64 ? gaslight : firePower > 0 ? firelight : gas > 0 ? gaslight : null
    if (source) {
      key.position.copy(source.position)
      key.color.copy(source.color)
      key.name = source.name
      key.intensity = source.intensity
      source.intensity = 0
    } else {
      key.name = 'Day-nursery · borrowed light'
      key.position.set(4.692, 2.285, -.994)
      key.color.setHex(0xffc988)
      key.intensity = 3.84
    }
  }
  p.s.script!.details.push(t => {
    draught = .113 * sin(t * 7.32) + .043 * cos(t * 14.38) + .079 * sin(t * 4.27)
    light()
  })
  function gas(level: number) {
    gasPower = clamp(level)
    tap.rotation.z = gasPower * pi / 2
    light()
  }
  function fire(level: number) {
    firePower = clamp(level)
    light()
  }
  gas(gasPower)
  return { fire, gas, tap, mantel }
}
