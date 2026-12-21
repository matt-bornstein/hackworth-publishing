import { Mesh, MeshPhysicalMaterial } from 'three'
import { brass, bronze, ebony, ivory, paint, rosewood, silver, tone, walnut } from '../../../furniture/finishes'
import { leaf, rosette } from '../../../furniture/ornament'
import { oval, pi, radial, ring, sequence, signs, tau, type Workshop } from '../../../furniture/workshop'
import { consoleTable } from '../../../world/interiors/collections/shop'
import { basket } from '../../../world/interiors/heirlooms/bench'
import { group } from '../../../world/workshop'
import { ewer } from './cabinet'
import { blued, carve, clamp, cut, milk, origin, petrol, scan, thread, type House } from './workroom'

const { cos, sin } = Math
const nickel = paint('metal', 0xd4d2c1), enamel = paint('lacquer', 0xfff6df)

function claw(m: Workshop) {
  m.bead(bronze, [0, .048, .031], [.063, .048, .064], 18, 9)
  m.tube(bronze, [[0, .047, .033], [0, .095, .082], [0, .171, .076], [0, .241, -.033]],
    [.042, .04, .052, .069], 12, 17)
  for (let i = -2; i <= 2; ++i) {
    m.at([0, 0, .046], [0, i * .407, 0], () => {
      m.tube(brass, [[0, .131, .036], [0, .075, .061], [0, .043, .051], [0, .022, .042]],
        [.009, .013, .009, .002], 7, 12)
    })
  }
  rosette(m, [0, .167, .126], .037)
  for (const side of signs) m.at([0, .159, .127], [0, 0, side * .47], () => leaf(m, bronze, origin, .079, .02))
}

function tub(m: Workshop) {
  const bowl = (w: number, d: number) => oval(w, d, .455 * w, 16)
  m.mould(petrol, origin, [[.159, bowl(.521, 1.241)], [.171, bowl(.562, 1.293)],
    [.224, bowl(.621, 1.459)], [.481, bowl(.725, 1.641)], [.57, bowl(.768, 1.711)],
    [.592, bowl(.806, 1.784)]], false)
  m.face(petrol, [0, .159, 0], bowl(.521, 1.241), true)
  m.mould(enamel, origin, [[.568, bowl(.769, 1.712)], [.584, bowl(.813, 1.792)],
    [.598, bowl(.82, 1.8)], [.609, bowl(.813, 1.794)], [.62, bowl(.791, 1.772)],
    [.618, bowl(.761, 1.743)], [.609, bowl(.741, 1.695)], [.581, bowl(.731, 1.67)],
    [.53, bowl(.702, 1.632)], [.22, bowl(.568, 1.43)], [.197, bowl(.514, 1.304)],
    [.193, bowl(.393, 1.197)]], false)
  m.face(enamel, [0, .193, 0], bowl(.393, 1.197))
  m.outline(nickel, [0, .581, 0], bowl(.805, 1.78), .004, 7)
  m.disc(blued, [0, .195, -.459], .033, .004, 26)
  radial(7, a => m.bead(silver, [.022 * sin(a), .198, -.459 + .022 * cos(a)], .003))
  // The plug at the bottom, on its own chain rather than a painted line.
  for (let i = 0; i < 36; i++) {
    const f = i / 35
    m.at([.014 * sin(f * 7), .207 + .413 * f ** 1.22, -.459 - .383 * f ** .81],
      [.773, f * .321, i % 2 ? pi / 2 : 0], () => m.hoop(nickel, origin, .0106, .0019, 10, 5))
  }
  for (const side of signs) for (const k of signs) {
    m.at([side * .24, 0, k * .575], [0, side * (pi / 2 - .447 * k), 0], () => claw(m))
  }
  m.at([.41, .62, -.3], origin, () => {
    m.mould(nickel, origin, [[0, oval(.142, .211, .043)], [.02, oval(.173, .229, .042)]])
    for (let i = -3; i <= 3; i++) m.rod(brush, [-.056, .021, i * .021], [.056, .021, .021 * i], .003)
    m.outline(brass, [0, .028, 0], oval(.164, .219, .04), .005)
  })
}
const brush = paint('metal', 0x82705a)

function mixer(m: Workshop) {
  m.rod(nickel, [-.153, .744, -.897], [.153, .744, -.897], .022, .022, 22)
  for (const k of signs) {
    const x = .128 * k
    m.tube(nickel, [[x, 0, -.933], [x, .659, -.933], [x, .728, -.917],
      [x, .748, -.897]], .016, 14)
    m.turn(nickel, [x, 0, -.897], [[.689, .016], [.707, .022], [.718, .032],
      [.752, .033], [.777, .024], [.791, .027], [.803, .016], [.824, .014]], 24)
    m.turn(nickel, [x, 0, -.933], [[0, .047], [.01, .047], [.018, .032], [.039, .017]], 18)
    m.hoop(brass, [x, .768, -.897], .03, .0035)
  }
  m.tube(silver, [[0, .744, -.899], [0, .831, -.886], [0, .864, -.789],
    [0, .848, -.706], [0, .81, -.7]], [.026, .021, .018, .022], 19, 28)
  m.disc(nickel, [0, .808, -.7], .027, .016, 22)
}

function crossHead(m: Workshop, hot: boolean) {
  m.turn(nickel, origin, [[-.03, .014], [-.009, .022], [.009, .025], [.022, .021]], 18)
  radial(4, a => m.at(origin, [0, a, 0], () => {
    m.rod(silver, [0, 0, .011], [0, 0, .051], .009, .006, 10)
    m.bead(nickel, [0, 0, .053], .011, 13, 7)
  }))
  m.disc(milk, [0, .023, 0], .017, .004, 22)
  m.hoop(hot ? paint('lacquer', 0x92352e) : petrol, [0, .026, 0], .012, .002, 19)
}

export function bathroom(p: House) {
  const base = p.place('Bath time · rolled lip and four ball-and-claw feet', [-6.1, 0, 2.6])
  p.s.block(-6.054, 2.58, .954, 1.932)
  carve(base, tub)
  carve(base, mixer)
  const taps = signs.map(k => {
    const root = p.live(k < 0 ? 'Hot supply' : 'Cold supply', [-6.1 + .128 * k, .828, 1.703])
    carve(root, m => crossHead(m, k < 0))
    return root
  })
  const surface = p.live('Bathwater · rising meniscus', [-6.1, .22, 2.6])
  carve(surface, m => {
    m.face(enamel, origin, oval(.57, 1.435, .256, 16))
    m.outline(enamel, [0, .0005, 0], oval(.564, 1.428, .255, 16), .0034)
  })
  const stream = p.live('Bathwater · brass nozzle', [-6.1, .799, 1.9])
  carve(stream, m => m.patch(enamel, 14, 29, (u, v) => {
    const r = .012 - v * .005 + .00093 * sin(13 * v + u * tau)
    return [r * sin(u * tau), -v, r * cos(u * tau)]
  }, true, true))
  const water = new MeshPhysicalMaterial({
    color: 0x9cc7bf, transparent: true, depthWrite: false, opacity: .54, roughness: .148,
    clearcoat: .71, clearcoatRoughness: .086, envMapIntensity: 1.55,
  })
  for (const root of [surface, stream]) root.traverse(o => {
    if (o instanceof Mesh) {
      o.material = water
      o.castShadow = false
    }
  })
  const bubbles = p.live('First eddies under the spout', [-6.1, .23, 1.911])
  carve(bubbles, m => {
    for (let j = 0; j < 39; ++j) {
      const r = .018 + .037 * sin(j * 37) ** 2, w = .003 + .009 * cos(23 * j) ** 2
      m.bead(foam, [r * sin(j), .004, .051 + r * cos(j)], [w, .7 * w, w], 8, 4)
    }
    for (let j = 0; j < 3; j++) m.outline(foam, [0, .004, .115], ring(.08 + .039 * j, 40, .093 + .017 * j), .0015)
  })
  p.s.script!.details.push(t => { bubbles.rotation.y = .24 * sin(6.37 * t) })
  function bath(fill: number, flow = 0) {
    const level = clamp(fill), pressure = clamp(flow), h = .22 + level * .31
    surface.visible = level > 0 || pressure > 0
    surface.position.y = bubbles.position.y = h
    surface.scale.set(1 + level * .237, 1, 1 + level * .141)
    bubbles.visible = stream.visible = pressure > .001
    stream.scale.set(pressure, .799 - h, pressure)
    for (let i = 0; i < 2; i++) taps[i].rotation.y = signs[i] * pressure * 1.92
  }
  bath(0)
  return { bath, bathTaps: taps, soap: group(base, .41, .64, -.30), spout: group(base, 0, .8, -.7) }
}
const foam = paint('glass', 0xf6ffeb)

function towel(m: Workshop) {
  const edge = (u: number, v: number): [number, number, number] => {
    const a = clamp((v - .43) / .14) * pi
    const wave = .0064 * cos(34 * u - v * 3) + .004 * sin(53 * u + v * 5)
    const side = Math.abs(2 * u - 1)
    return [.414 * (u - .5) + .009 * cos(22 * v),
      .906 - Math.max(0, Math.abs(v - .5) - .07) * .943 + .025 * sin(a) + side ** 4 * wave,
      -.024 * cos(a) + wave]
  }
  m.patch(cut(0xfffcef), 44, 45, (u, v) => [...edge(u, v), .92 + .071 * cos(31 * u - v * 3), u * .49, v])
  for (const y of [.018, .045, .93, .947, .982]) {
    m.tube(tone(thread, .64), sequence(47, i => edge(i / 46, y)), .002, 5)
  }
  for (let j = 0; j < 39; ++j) {
    const [x, y, z] = edge(j / 39, 1)
    m.rod(thread, [x, y, z], [x + .008 * sin(j), y - .028, z], .003, .002)
  }
}

export function bathLinen(p: House) {
  const rack = p.place('Airer · three folded Turkish towels', [-5.217, 0, 4.885], 0, 1.262, .394)
  carve(rack, m => {
    for (const side of signs) {
      m.block(rosewood, [.559 * side, .023, 0], [.071, .046, .377], .007)
      m.turn(walnut, [.559 * side, 0, 0], [[.042, .036], [.077, .042], [.104, .027],
        [.815, .021], [.842, .033], [.956, .021], [.98, 0]], 18)
      m.rod(brass, [.559 * side, .904, -.121], [side * .559, .904, .121], .015)
    }
    for (const z of [-.118, 0, .118]) m.rod(walnut, [-.561, .904, z], [.561, .904, z], .017, .017, 16)
  })
  carve(rack, m => {
    for (const [x, z] of [[-.257, .118], [.243, 0], [-.066, -.118]]) m.at([x, 0, z], origin, () => towel(m))
  }, scan('linen', 0xf6efe3, .263))
  const rush = p.place('The linen hamper · rush and blue ticking', [-7.088, 0, 4.582], -.485, .708, .536)
  carve(rush, m => {
    basket(m, origin, .322, .389, false)
    for (let i = 0; i < 4; ++i) {
      const fabric = i % 2 ? paint('batiste', 0x84a7b8) : thread
      m.at([.01 * i, .32 + .057 * i, .006 * i], [0, sin(i * 9) * .063, 0], () => {
        m.block(fabric, origin, [.426, .065, .287], .024)
        m.outline(tone(fabric, .76), [0, .006, 0], oval(.424, .29, .024), .0038)
      })
    }
  })
}

export function washstand(p: House) {
  const base = p.place('The washstand · white marble, china and a shaving glass', [-4.71, 0, -1.158], -pi / 2, 1.598, .627)
  carve(base, m => {
    consoleTable(m, 1.571, .596, .851, rosewood)
    m.block(cut(), [0, .87, 0], [1.594, .04, .621], .007, .036)
    m.block(cut(), [0, .993, -.282], [1.558, .234, .044], .008, .022)
    for (const k of signs) {
      const x = .374 * k
      m.turn(walnut, [x, .89, -.231], [[0, .046], [.042, .035], [.063, .022], [.431, .018],
        [.461, .028], [.51, .016], [.551, .027], [.593, 0]], 19)
      m.rod(brass, [x, 1.337, -.231], [.337 * k, 1.337, -.231], .011)
    }
    m.at([0, 1.365, -.231], [pi / 2 - .095, 0, 0], () => {
      m.mould(rosewood, origin, [[-.023, ring(.34, 56, .271)], [.018, ring(.34, 56, .271)]])
      m.face(silver, [0, .02, 0], ring(.318, 56, .249))
      m.outline(brass, [0, .022, 0], ring(.321, 56, .252), .005)
    })
    m.turn(enamel, [-.111, .891, .042], [[0, .087], [.012, .11], [.041, .164],
      [.113, .209], [.123, .218], [.123, .201], [.099, .193], [.053, .148], [.022, .091]], 49)
    m.hoop(petrol, [-.111, 1.011, .042], .214, .0034, 45)
    m.at([-.583, .891, .023], [0, .874, 0], () => ewer(m))
    m.turn(nickel, [.223, .891, -.046], [[0, .044], [.034, .036], [.088, .039]], 17)
    for (let i = -2; i <= 2; i++) {
      m.at([.222 + .008 * i, .924, -.05], [0, 0, .104 * i], () => {
        m.rod(i % 2 ? ivory : ebony, origin, [0, .135, 0], .004)
        m.bead(ivory, [0, .144, 0], [.007, .014, .006])
      })
    }
    m.at([.481, .884, -.219], origin, () => {
      m.disc(ivory, [0, .061, 0], .038, .103)
      m.hoop(nickel, [0, .113, 0], .038, .002)
      m.turn(walnut, [0, .031, 0], [[0, .013], [.114, .018], [.136, .014]], 18)
      radial(12, a => m.rod(brush, [.013 * sin(a), .167, .013 * cos(a)], [.028 * sin(a), .207, .028 * cos(a)], .006))
    })
  }, scan('marble', 0xfff5df, .897, .089))
  return group(base, .458, .89, .08)
}
