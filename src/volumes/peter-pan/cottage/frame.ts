import type { Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, pi, signs } from '../../../furniture/workshop'
import { stick } from './branches'
import type { Block } from './footprints'
import { bind, brass, carve, dye, ease, heartwood, iron, osier, pin, pins, skin, straw, zero } from './joinery'

const { cos, sin } = Math
const corners = signs.flatMap(z => signs.map(x => ({ x, z })))

function stretcher(parent: Group, x: number, z: number) {
  // The two extended tenons of each bearer go through the side sleepers;
  // keep the middle 14 cm of each one smooth for a shoulder.
  const g = pin(parent, 'Through tenon · shoulder stave', 1.38 * x, .085, 1.09 * z)
  carve(g, 'Ash bearer · double collar', skin('plank'), m => {
    m.at(zero, [0, 0, -x * pi / 2], () => {
      m.turn(heartwood, zero, [
        [-.057, .047], [.012, .065], [.133, .064], [.14, .068], [.146, .067],
        [.154, .056], [.228, .057], [.237, .053], [.34, .05], [.5, .05],
        [.543, .052], [.558, .058], [.584, .058], [.59, .055], [.594, .051],
      ], 32)
      bind(m, [0, .187, 0], .06, zero, 6, straw)
      for (const h of [.258, .537]) {
        m.turn(iron, [0, h, 0], [[-.013, .052], [-.008, .055], [.011, .055], [.014, .052]], 24)
        m.hoop(brass, [0, h, 0], .055, .002, 24)
      }
      for (let j = 1; j < 5; ++j) m.hoop(osier, [0, .594, 0], j * .01, .0008)
    })
  })
  return {
    shoulder: pin(g, 'Shoulder · bottom of stave', x * .42, -.05),
    handle: pin(g, 'Hand · centre of stave', x * .42),
  }
}

function floorboards(root: Group, k: number) {
  const g = pin(root, k < 0 ? 'Floor · west half' : 'Floor · east half')
  carve(g, 'Split-ash boards · scarf joints', skin('plank'), m => {
    for (let i = 0; i < 18; i++) {
      const z = (i - 8.5) * .132, seam = .142 * sin(i * 4.13)
      m.block(tone(heartwood, .75 + .2 * cos(i * 24)), [(k * 1.45 + seam) / 2, -.017, z],
        [1.45 - k * seam, .046, .131], .003, .004)
      for (const x of [seam + k * .028, k * .71, k * 1.35]) {
        m.disc(osier, [x, .0062, z + .021 * sin(42 * x + 5 * i)], .0053, .0014, 10)
      }
    }
    for (const x of [.71, 1.35]) m.block(osier, [k * x, -.063, 0], [.068, .058, 2.37], .007)
  })
  return g
}

export function frame(root: Group, block: Block) {
  const threshold = pin(root, 'Doorstep', 0, 0, 1.19)
  const posts = corners.map(({ x, z }, i) => {
    const g = pin(root, `Forked corner · ${i + 1}`)
    carve(g, 'Knotted alder · corner and fork', skin('bark'), m => {
      stick(m, dye(0xe87449), [0, 0, 0], [0, 1.994, 0], .062, 927 + 7 * i)
      stick(m, dye(0xd96343), [0, 1.692, 0], z > 0 ? [-x * .036, 1.977, .184] : [-x * .195, 2.036, 0], .031, i + 217)
      for (const y of [.182, .775, 1.573, 1.893]) bind(m, [0, y, 0], .069, zero, y < 1 ? 4 : 6)
      m.tube(osier, [[.021, .44, 0], [x * .078, .51, .012], [x * .08, .548, .034]], [.025, .017, .009], 11, 9)
    })
    return { g, grip: pin(g, 'Raise · at the bark', 0, 1.08) }
  })
  const boards = signs.map(k => floorboards(root, k))
  const bearers = pin(root, 'Cradle · poles and sole plates')
  const ends = corners.map(({ x, z }) => stretcher(bearers, x, z))
  carve(bearers, 'The carrying frame · lap joints', skin('plank'), m => {
    for (const k of signs) {
      m.block(osier, [k * 1.44, .054, 0], [.139, .106, 2.428], .009)
      m.block(heartwood, [k * .996, .05, 1.19], [.858, .1, .134], .007)
      m.block(osier, [0, -.056, k * 1.09], [2.864, .085, .134], .005)
    }
    m.block(heartwood, [0, .05, -1.19], [2.914, .1, .132], .007)
    m.block(osier, [0, .007, 1.19], [1.095, .022, .151], .008)
  })
  const jambs = pin(root, 'The gap for Wendy')
  carve(jambs, 'Doorposts · stripped willow', skin('bark'), m => {
    for (const k of signs) {
      stick(m, osier, [k * .595, 0, 0], [k * .595, 1.97, 0], .058, 2702 + k)
      for (const y of [.14, 1.808]) bind(m, [k * .595, y, 0], .062)
      for (const y of [.38, 1.46]) m.at([k * .595, y, .043], [pi / 2, 0, 0], () => {
        m.turn(heartwood, zero, [[0, .017], [.036, .016], [.04, .013]], 17)
      })
    }
    stick(m, dye(0xec7751), [-.704, 1.945, 0], [.704, 1.945, 0], .052, 992)
  })
  function sample(build: number) {
    for (const [i, { g }] of posts.entries()) {
      const { x, z } = corners[i]
      const carried = ease(build, pins.furniture + .006 * i, .252 + .008 * i)
      // Lift the outside (front) pole first to free the rear boy's feet
      // before he moves in towards the two sockets.
      const order = (i + 2) % 4
      const up = ease(build, pins.wood + .013 * order, .39 + .012 * order)
      const place = ease(up, .48, 1)
      g.visible = carried > 0
      // Bring each pole along the ground next to the footprint. Raise it
      // on its heel *outside* the chairs, then drop it into the mortise.
      g.position.set(x * mix(1.64 + z * .08, 1.44, place),
        .078 * (1 - up) + .24 * (1 - carried) + .165 * sin(pi * place),
        z * mix(1.06, 1.19, place))
      g.rotation.x = -z * pi / 2 * (1 - up)
      block(g, 0, 1, 0, .145, 2, .145)
    }
    const close = ease(build, .302, .386)
    for (const [i, g] of boards.entries()) {
      g.visible = close > 0
      g.position.set(signs[i] * (1 - close) * .74, -.017 * (1 - close), 0)
      block(g, signs[i] * .725, -.043, 0, 1.45, .098, 2.38)
    }
    const tenon = ease(build, .428, pins.frame)
    bearers.visible = tenon > 0
    bearers.position.y = -.16 * (1 - tenon)
    for (const { x, z } of corners) {
      block(bearers, 1.673 * x, .085, 1.09 * z, .609, .129, .134)
    }
    for (const k of signs) {
      block(bearers, k * 1.44, .054, 0, .14, .11, 2.43)
      block(bearers, k * .996, .05, 1.19, .86, .1, .134)
    }
    block(bearers, 0, .05, -1.19, 2.92, .1, .134)
    const hung = ease(build, .371, pins.frame)
    jambs.visible = hung > 0
    jambs.position.set(0, .19 * sin(pi * hung), 1.19 + .38 * (1 - hung))
    jambs.rotation.x = .73 * (1 - hung)
    for (const k of signs) block(jambs, k * .595, .982, 0, .13, 1.965, .13)
    block(jambs, 0, 1.945, 0, 1.408, .112, .112)
  }
  return {
    sample, threshold, posts: posts.map(p => p.grip),
    shoulders: ends.map(p => p.shoulder), handles: ends.map(p => p.handle),
  }
}
