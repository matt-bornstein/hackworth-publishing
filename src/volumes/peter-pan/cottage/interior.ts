import type { Group } from 'three'
import { mix, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { coat } from '../../amontillado/objects/bench'
import type { Block } from './footprints'
import { brass, carve, dye, ease, flax, heartwood, iron, osier, pin, pins, skin, straw, tack, zero } from './joinery'

const { cos, sin } = Math

function rushes(m: Workshop, k: number) {
  const reed = dye(0xd4a055), rush = dye(0xf5cb78), dyed = dye(k < 0 ? 0x428789 : 0x9a4637)
  // Interlace the two sets of rushes; the far ends disappear round the
  // seat rails. Change colour on two picks to leave a double border.
  for (const warp of signs) {
    const n = warp > 0 ? 17 : 15, along = warp > 0 ? 15 : 17
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * .017
      const mat = [1, 3, n - 4, n - 2].includes(i) ? dyed : i % 2 ? reed : rush
      const path: P[] = sequence(along * 3 + 1, j => {
        const t = j / 3 - .5
        const z = (t - (along - 1) / 2) * .017
        const y = .348 + warp * .0062 * cos((i + t) * pi)
        return warp > 0 ? [x, y, z] : [z, y, x]
      })
      for (const f of [-1, 1]) {
        const u = (along / 2 + 1.14) * .017 * f
        const wrap: P = warp > 0 ? [x, .328, u] : [u, .328, x]
        if (f < 0) path.unshift(wrap)
        else path.push(wrap)
      }
      m.tube(mat, path, .0062, 7)
    }
  }
}

function windsor(m: Workshop, k: number, rear: number) {
  const hazel = k < 0 ? heartwood : osier
  for (const i of signs) for (const j of signs) {
    const at: P = [i * .149, 0, j * .129]
    m.turn(hazel, at, [[0, .017], [.004, .022], [.012, .023], [.019, .018],
      [.036, .013], [.067, .012], [.081, .018], [.089, .015], [.101, .017],
      [.142, .019], [.177, .012], [.247, .012], [.257, .022], [.265, .023],
      [.273, .018], [.303, .023], [.334, .024]], 16)
    m.flutes(hazel, at, 8, [[.169, .013, 0], [.208, .018, .004], [.231, .017, .003], [.25, .015, 0]], .31 * k)
    for (const y of [.014, .101, .269]) m.hoop(osier, [at[0], y, at[2]], y < .2 ? .018 : .022, .0026, 16)
  }
  for (const i of signs) {
    m.block(hazel, [i * .155, .323, 0], [.04, .059, .315], .006)
    m.block(hazel, [0, .323, i * .137], [.312, .059, .032], .005)
    m.rod(osier, [i * .149, .123, -.128], [i * .149, .123, .128], .011)
    m.rod(hazel, [-.149, .142, i * .129], [.149, .142, i * .129], .011)
    m.tube(hazel, [[i * .153, .325, -.132], [i * .157, .493, -.137], [i * .168, .698, rear],
      [i * .118, .743, rear], [i * .052, .767, rear], [0, .77, rear]], [.014, .018, .013, .018, .014], 16, 35)
    m.at([i * .147, .33, .149], [pi / 2, 0, 0], () => {
      m.turn(hazel, zero, [[-.011, .019], [.002, .019], [.009, .011], [.012, .004]], 13)
    })
    m.tube(hazel, [[0, .507, -.147], [i * .095, .493, -.143], [i * .156, .516, -.142]],
      [.018, .014, .01], 12, 12)
    m.tube(hazel, [[0, .693, rear], [i * .093, .714, rear], [i * .164, .686, rear]],
      [.013, .011, .015], 12, 14)
    if (k < 0) {
      m.tube(osier, [[0, .512, -.147], [i * .062, .617, rear], [i * .033, .673, rear],
        [0, .637, rear]], [.007, .009, .011, .005], 10, 18)
    } else {
      for (let j = 1; j < 4; j++) {
        const x = i * j * .033
        m.turn(hazel, [x, 0, -.149],
          [[.493, .006], [.527, .009], [.552, .006], [.608, .011], [.66, .005], [.704, .008]], 12)
      }
    }
    m.rod(hazel, [i * .104, .344, -.132], [i * .126, .699, -.151], .008, .006, 10)
    tack(m, [i * .162, .693, rear + .012], .007)
  }
}

function chair(root: Group, k: number, block: Block) {
  const yaw = -.139 * k, rear = -.16 * cos(yaw)
  const g = pin(root, k < 0 ? 'First chair · a heart for Wendy' : 'Second chair · six whistles')
  const grip = pin(g, 'Hand · bent top rail', .16 * sin(yaw), .77, rear)
  carve(g, 'Windsor chair · feet, stretchers and bent bow', skin('plank'), m => windsor(m, k, rear))
  carve(g, 'Double border · plaited rush seat', coat('linen'), m => rushes(m, k))
  function sample(build: number) {
    const u = ease(build, k < 0 ? 0 : .014, k < 0 ? .174 : .188)
    // The east chair has to turn past the mushroom at (2.85, .55).
    const turn = yaw + .239 * k * sin(pi * u) - (k > 0 ? .84 * (1 - ease(u, 0, .47)) : 0)
    const x = k * mix(2.32, 1.095, u), z = mix(.44, -.96, u)
    g.visible = u > 0
    g.rotation.y = turn
    const y = .12 * (1 - ease(u, .69, 1)) + .07 * sin(pi * u)
    g.position.set(x - grip.position.x * cos(turn) - rear * sin(turn), y, z + grip.position.x * sin(turn) - rear * cos(turn))
    block(g, 0, .39, -.01, .371, .785, .344)
  }
  return { grip, sample }
}

function guard(m: Workshop) {
  const black = dye(0x473c39)
  // A pierced fireguard: a riveted skirt, returned corners and individual
  // twisted pickets, with no backing behind the openings in the scrolls.
  for (const k of signs) for (const j of signs) {
    const p: P = [k * .369, 0, j * .153]
    m.turn(brass, p, [[0, .029], [.007, .033], [.012, .026], [.021, .018], [.036, .023],
      [.048, .019], [.07, .024], [.081, .016], [.095, .012], [.204, .011], [.219, .022],
      [.233, .014], [.245, .018], [.252, .011], [.264, .009]], 19)
    m.bead(brass, [p[0], .273, p[2]], [.017, .025, .017], 16, 9)
    for (const y of [.078, .214, .248]) m.hoop(iron, [p[0], y, p[2]], .018, .0024)
  }
  for (const [y, r] of [[.078, .012], [.209, .005], [.23, .011]]) {
    m.tube(brass, [[-.37, y, -.156], [-.369, y, .143], [-.35, y, .174],
      [-.31, y, .182], [.31, y, .182], [.35, y, .174], [.369, y, .143], [.37, y, -.156]], r, 12)
  }
  for (let j = -8; j <= 8; j++) {
    const x = j * .039
    m.at([x, .081, .182], zero, () => {
      m.turn(brass, zero, [[0, .007], [.014, .009], [.026, .005], [.113, .004], [.128, .007]], 9)
      m.flutes(brass, zero, 4, [[.022, .006, 0], [.062, .008, .003], [.105, .006, .001], [.119, .006, 0]], 1.68)
      for (const k of signs) {
        m.tube(brass, [[0, .025, 0], [.018 * k, .038, .005], [.013 * k, .061, .003], [.008 * k, .054, .003]],
          [.0031, .0023, .0016], 6, 11)
      }
    })
  }
  for (const k of signs) {
    for (let j = 0; j < 9; j++) m.rod(black, [k * .369, .088, -.125 + .03 * j], [k * .369, .213, -.125 + .03 * j], .005)
  }
}

// The three-sided guard comes before the basket and its fireback.
function grate(m: Workshop) {
  const black = dye(0x473c39)
  m.block(black, [0, .037, 0], [.688, .021, .314], .006, .045)
  m.outline(brass, [0, .049, 0], oval(.685, .311, .044, 6), .005)
  for (let j = -7; j <= 7; j++) {
    m.tube(black, [[j * .043, .141, -.15], [j * .043, .072, -.11], [j * .043, .072, .105],
      [j * .043, .158, .134]], .008, 8, 13)
  }
  m.block(black, [0, .228, -.162], [.71, .354, .016], .006, .041)
  for (const k of signs) m.rod(brass, [-.368, .072, k * .114], [.368, .072, k * .114], .014)
}

function fender(root: Group, block: Block) {
  const g = pin(root, 'A fender first · ash pan and fire-irons')
  const grip = pin(g, 'Hand · fender rail', 0, .23, .182)
  carve(g, 'Salvaged brass · open scrollwork', coat('steel'), guard)
  const fuel = pin(g, 'Split wood · the fire basket')
  carve(fuel, 'The grate and fireback', coat('steel'), grate)
  carve(fuel, 'Charred billets', coat('coals'), m => {
    const rng = random(477)
    for (let i = 0; i < 6; ++i) {
      const z = .088 * (i % 3 - 1)
      m.at([0, .111 + .061 * Math.floor(i / 3), z], [0, .072 * cos(i * 4), -pi / 2], () => {
        const a = -.245 - .052 * rng(), b = .22 + .059 * rng()
        const char = dye(0x483027)
        m.turn(char, zero, [[a, .021], [a + .037, .029], [-.12, .031], [.019, .027], [b - .046, .033], [b, .026]], 13)
        for (let j = 0; j < 11; j++) {
          const t = tau * j / 11
          m.tube(dye(j % 2 ? 0x6f4a36 : 0x211916), sequence(12, q => [
            .029 * sin(t + .12 * sin(q)), mix(a, b, q / 11), .029 * cos(t),
          ]), [.002, .005, .003], 6)
        }
      })
    }
  })
  const clinker = coat('coals').clone()
  clinker.emissive.setHex(0xff4609)
  carve(fuel, 'Cracks in the clinker', clinker, m => {
    const rng = random(927)
    for (let j = 0; j < 73; j++) {
      m.bead(dye(0x634533), [rng() * .596 - .298, .106 + .079 * rng(), rng() * .216 - .111],
        [.009 + .013 * rng(), .017, .012], 8, 5)
    }
    for (let i = 0; i < 6; i++) {
      const x = -.219 + .079 * i
      m.tube(dye(0x82261c), sequence(11, j => [x + j * .0104, .175 + .003 * cos(17 * j), .112 + rng() * .005]),
        [.001, .003, .001], 5)
    }
  })
  function sample(build: number) {
    const u = ease(build, .033, pins.furniture), down = ease(u, .62, 1)
    g.visible = u > 0
    g.rotation.z = .066 * sin(pi * u)
    g.position.set(.044 * sin(pi * u), .37 * (1 - down), mix(-2.28, -.72, u) - .182)
    block(g, 0, .139, .165, .791, .24, .06)
    for (const k of signs) block(g, .369 * k, .15, 0, .066, .301, .383)
    fuel.visible = build > .208
    fuel.position.y = .353 * (1 - ease(build, .208, .284))
    block(fuel, 0, .223, 0, .71, .36, .341)
  }
  return { g, grip, clinker, sample }
}

function spoutedCup(m: Workshop) {
  const cream = dye(0xffefd3), blue = dye(0x244778)
  m.turn(cream, zero, [[0, .036], [.006, .041], [.012, .037], [.023, .047], [.041, .053], [.093, .051],
    [.098, .054], [.101, .051], [.094, .047], [.035, .046], [.021, .031], [.02, 0]], 42)
  for (const y of [.051, .092, .099]) m.hoop(blue, [0, y, 0], .052, .0016, 40)
  m.tube(cream, [[.044, .019, 0], [.086, .053, 0], [.079, .082, 0], [.049, .087, 0]],
    [.008, .006, .009], 11, 24)
  m.at([-.043, .042, 0], [0, 0, .808], () => {
    m.turn(cream, zero, [[-.013, .021], [.012, .018], [.07, .01], [.077, .012], [.078, .009],
      [.071, .007], [.008, .013]], 24, 1, false)
    m.hoop(blue, [0, .075, 0], .011, .0011)
  })
  radial(19, a => m.bead(blue, [.053 * sin(a), .068, .053 * cos(a)], [.0028, .0045, .0028]))
}

function keepsakes(root: Group, block: Block) {
  const g = pin(root, 'Room for a table')
  carve(g, 'Drop-leaf table · the narrow board', skin('plank'), m => {
    m.at([0, .516, 0], [0, pi / 2, 0], () => {
      m.block(heartwood, zero, [.625, .048, .335], .009, .067)
      m.outline(osier, [0, .024, 0], oval(.596, .307, .053, 7), .0023)
      m.outline(brass, [0, .01, 0], oval(.631, .341, .069, 8), .0024)
    })
    for (const k of signs) for (const i of signs) {
      const o: P = [k * .127, 0, i * .259]
      m.turn(osier, o, [[0, .023], [.012, .027], [.032, .016], [.064, .013],
        [.086, .019], [.207, .023], [.228, .028], [.266, .02], [.324, .014], [.456, .022], [.504, .024]])
      m.flutes(heartwood, o, 9, [[.32, .015, 0], [.374, .02, .004], [.433, .024, .003], [.453, .022, 0]])
    }
    m.block(heartwood, [0, .114, 0], [.268, .026, .534], .005, .016)
  })
  carve(g, 'The doctor’s prescription · feeding cup and saucers', coat('wax'), m => {
    m.at([0, .541, -.144], [0, .64, 0], () => spoutedCup(m))
    for (let j = 0; j < 4; j++) {
      const o: P = [0, .127 + j * .018, .112]
      m.turn(dye(0xffe3c4), o, [[0, .05], [.004, .051], [.009, .063], [.021, .094],
        [.027, .093], [.026, .087], [.008, .047], [.008, 0]], 36)
      m.hoop(dye(0x5e7d69), [0, o[1] + .027, o[2]], .091, .0016, 36)
    }
  })
  carve(g, 'A little book · a silver slipper on its boards', coat('leather'), m => {
    m.at([0, .566, .119], [0, -.128, 0], () => {
      const green = dye(0x244f41)
      m.block(dye(0xffdb9a), zero, [.168, .039, .211], .004)
      for (const k of signs) m.block(green, [0, k * .022, 0], [.184, .006, .22], .0021)
      m.block(green, [-.086, 0, 0], [.014, .048, .219], .006)
      for (const x of [.01, .016]) m.outline(brass, [0, .025, 0], oval(.175 - x, .207 - x, .007), .001)
      const slipper: P[] = [[-.045, .025, .014], [.033, .025, -.011], [.04, .025, .008], [.049, .025, .007],
        [.043, .025, -.031], [-.011, .025, 0], [-.031, .025, -.004]]
      m.tube(brass, slipper, .002, 7, 29, true)
    })
  })
  const rug = pin(root, 'A braided mat for storytelling')
  carve(rug, 'Rush oval · blue thread and short tassels', coat('linen'), m => {
    m.mould(dye(0xbe7946), [0, .006, 0], [[0, ring(.866, 82, .582)], [.006, ring(.866, 82, .582)]])
    const blue = dye(0x27505d)
    for (let i = 0; i < 12; i++) {
      const w = .855 - i * .011, h = .57 - i * .011
      m.tube(i % 4 < 2 ? blue : straw, sequence(202, j => [w * sin(tau * j / 202), .011, h * cos(tau * j / 202)]),
        .0055, 6, 0, true, .051)
    }
    radial(140, a => {
      const x = sin(a), z = cos(a), h = .014 + .006 * cos(19 * a)
      m.tube(flax, [[x * .853, .011, z * .572], [x * .873, .014, z * .585], [x * (.876 + h), .009, z * (.592 + h)]],
        [.002, .004, .0018], 5)
    })
  })
  return (build: number) => {
    const t = ease(build, .311, .405)
    g.visible = t > 0
    g.position.set(1.18, .36 * (1 - t), .39 * (1 - t))
    g.rotation.y = .23 * sin(pi * t)
    block(g, 0, .309, 0, .342, .643, .633)
    rug.visible = build > .382
    rug.position.y = -.031 * (1 - ease(build, .382, pins.frame))
  }
}

export function interior(root: Group, block: Block) {
  const pair = signs.map(k => chair(root, k, block))
  const hearth = fender(root, block), table = keepsakes(root, block)
  return {
    chairs: pair.map(c => c.grip), hearth,
    sample(build: number) {
      for (const c of pair) c.sample(build)
      hearth.sample(build)
      table(build)
    },
  }
}
