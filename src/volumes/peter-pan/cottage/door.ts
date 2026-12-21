import type { Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { front, mix, pi, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { coat } from '../../amontillado/objects/bench'
import type { Block } from './footprints'
import { brass, carve, dye, ease, flax, heartwood, iron, osier, pin, pins, skin, tack, zero } from './joinery'

const { cos, exp, sin } = Math

function panelling(m: Workshop) {
  // Turn the board *before* drawing so the grain runs up the door.
  for (let i = 0; i < 8; i++) {
    const x = .076 + i * .1295
    m.at([x, .943, .05], [0, 0, pi / 2], () => {
      m.block(tone(heartwood, .89 + .067 * cos(2.61 * i)), zero, [1.841, .1284, .065], .005)
      if (i < 7) m.block(osier, [0, -.064, -.011], [1.827, .014, .027], .003)
    })
  }
  for (const y of [.224, 1.562]) {
    m.block(osier, [.53, y, .008], [.993, .115, .041], .007)
    for (let j = 0; j < 8; j++) tack(m, [.076 + j * .1295, y, -.012], .011, [-pi / 2, 0, 0])
  }
  const angle = Math.atan2(1.226, .854)
  m.at([.53, .893, .005], [0, 0, angle], () => {
    m.block(heartwood, zero, [1.481, .091, .038], .005)
    for (const k of signs) m.rod(osier, [-.703, k * .034, -.014], [.703, k * .034, -.014], .003)
  })
  // Three split rods are bent into a fan. A string of whittled acorns
  // and an off-centre thimble hang in the hollows of the upper rail.
  for (const k of signs) {
    m.rod(osier, [.53 + k * .477, .069, .085], [.53 + k * .477, 1.824, .085], .014, .011, 12)
    for (let i = 0; i < 3; i++) {
      const off = i * .035
      m.tube(i === 1 ? osier : heartwood, [[.53, 1.21, .088], [.53 + k * .184, 1.484 - off, .094],
        [.53 + k * (.371 - off), 1.672, .087], [.53 + k * .173, 1.743 - off, .088],
        [.53 + k * .038, 1.691 - off, .086]], [.0095, .014, .012, .008, .0026], 11, 28)
    }
    for (let i = 0; i < 4; i++) {
      const x = .53 + k * (.127 + i * .082), y = 1.446 + i * .068
      const d: P = [x, y, .105]
      m.rod(flax, [x - .026 * k, y + .017, .095], [x, y - .04, .108], .0014)
      m.at(d, [0, 0, k * .326], () => {
        m.turn(heartwood, zero, [[-.062, .001], [-.057, .011], [-.048, .015], [-.03, .016], [-.023, .013]])
        m.turn(osier, zero, [[-.036, .017], [-.033, .019], [-.022, .014], [-.018, .004]])
        m.hoop(brass, [0, -.034, 0], .018, .0013)
      })
    }
  }
  m.at([.53, 1.578, .087], front, () => {
    m.turn(osier, zero, [[-.013, .084], [.004, .099], [.019, .092], [.024, .07]])
    m.hoop(heartwood, [0, .021, 0], .082, .005, 44)
    m.hoop(brass, [0, .023, 0], .062, .0028, 42)
  })
  m.at([.53, 1.578, .123], [0, 0, -.43], () => {
    m.turn(brass, zero, [[-.027, .024], [.019, .018], [.027, .015], [.03, .009]])
    for (let i = 0; i < 5; i++) m.hoop(iron, [0, -.024 + i * .01, 0], .024 - i * .0014, .001)
  })
}

function straps(m: Workshop) {
  for (const y of [.224, 1.562]) {
    // The moving barrel occupies only the interval *between* the
    // two pintle eyes secured to the post.
    m.turn(iron, [0, y, 0], [[-.045, .016], [.045, .016]], 24)
    for (const k of signs) m.hoop(brass, [0, y + k * .039, 0], .016, .0016)
    m.block(iron, [.049, y, .005], [.107, .041, .015], .004)
    m.block(iron, [.228, y, .087], [.418, .047, .014], .004)
    for (const x of [.066, .18, .312, .424]) tack(m, [x, y, .094], .009)
    for (const k of signs) {
      m.tube(iron, [[.224, y, .091], [.301, y + k * .051, .091],
        [.386, y + k * .086, .092], [.41, y + k * .058, .092], [.381, y + k * .045, .092]],
      [.012, .011, .009, .005], 10, 20)
      m.bead(brass, [.381, y + k * .045, .092], .0087)
    }
  }
}

function handles(g: Group) {
  const inside = pin(g, 'Wendy · inside pull', .91, .88, -.085)
  const outside = pin(g, 'Outside pull', .91, .88, .165)
  for (const [i, h] of [inside, outside].entries()) {
    carve(h, 'Fruitwood lever and stamped brass rose', skin('plank'), m => {
      const k = signs[i]
      m.at(zero, [k * pi / 2, 0, 0], () => {
        const back = k > 0 ? -.084 : -.104
        m.turn(iron, zero, [[back, .047], [back + .003, .052], [back + .01, .052], [back + .016, .032]])
        m.turn(brass, zero, [[back + .003, .015], [-.037, .017], [-.031, .023], [-.023, .022]])
        m.hoop(brass, [0, back + .011, 0], .045, .0026)
        m.turn(heartwood, zero, [[-.035, .016], [-.025, .032], [-.009, .036], [.013, .035], [.028, .027], [.031, .019]], 24)
        m.hoop(brass, [0, .022, 0], .032, .0021)
        m.bead(brass, [0, .031, 0], [.017, .007, .017])
      })
      m.tube(brass, [[-.01, 0, 0], [-.043, .015, 0], [-.092, .011, 0], [-.11, .024, .013]],
        [.014, .011, .013, .007], 12, 19)
    })
  }
  return { inside, outside }
}

/** Tootles's right oversole, after the fitting scale in company/cobbler.ts:
 * 214 mm, the pinched waist, off-centre toe and all 27 brass tacks.
 * In this drawing +Y through the hide points out of the door and -Z runs
 * up the sole, from the toe to the heel. */
function shoe(m: Workshop) {
  const round = (x: number, n: number) => Math.sign(x) * Math.abs(x) ** n
  const last = (a: number, shrink = 0): XY => {
    const c = cos(a), waist = exp(-8.65 * (c + .28) ** 2)
    const width = .0427 * (1 - .185 * waist - .21 * ease(-c, .65, 1))
    return [(width - shrink) * round(sin(a), .86) + .0033 - .0068 * c,
      (.1071 - shrink) * round(c, .93) - .0799]
  }
  const path = (r: number) => sequence(86, j => last(tau * j / 86, r))
  const oak = dye(0x70452d), wear = dye(0xaa6941), tar = dye(0x3e241c)
  m.at(zero, front, () => {
    m.mould(oak, zero, [[-.014, path(.002)], [-.012, path(0)], [-.008, path(.0006)],
      [-.005, path(0)], [-.002, path(.0005)], [0, path(.002)]])
    for (const y of [-.011, -.008, -.005]) m.outline(y === -.008 ? tar : wear, [0, y, 0], path(.0005), .00091, 6)
    m.outline(wear, [0, -.0003, 0], path(.004), .00145, 7)
    m.outline(tar, zero, path(.008), .0011, 7)
    for (let j = 0; j < 78; ++j) {
      m.tube(flax, sequence(5, i => {
        const [x, z] = last(tau * (j + .19 * i) / 78, .009)
        return [x, .0021 * sin(i * pi / 4) - .0007, z]
      }), .00069, 5)
    }
    // A worn heel patch; two holes where the strap used to pass.
    const heel = sequence(31, i => last(pi * (.664 + .672 * i / 30), .0016))
    m.mould(tar, zero, [[.0001, heel], [.008, heel]])
    for (let j = 0; j < 27; j++) {
      const [x, z] = last(tau * j / 27, .011)
      m.bead(brass, [x, z < -.139 ? .008 : 0, z], [.0019, .0011, .0019], 9, 5)
    }
    for (const k of signs) {
      m.disc(tar, [k * .021, .0002, -.093], .003, .0007, 12)
      for (let j = 0; j < 7; ++j) {
        const z = -.007 - j * .0082
        m.tube(wear, [[k * .017, 0, z], [k * .009, .0002, z + .002], [0, .0001, z - .003]], .00064, 5, 8)
      }
    }
  })
}

function knocker(g: Group) {
  const brasswork = pin(g, 'A place for Tootles’s sole', .53, .94, .19)
  carve(brasswork, 'Strike plate · brass on end grain', skin('plank'), m => {
    m.at(zero, front, () => {
      m.turn(osier, zero, [[-.109, .046], [-.094, .047], [-.079, .032], [-.043, .029], [-.032, .034]], 28)
      m.turn(brass, zero, [[-.043, .03], [-.036, .035], [-.019, .033], [-.014, .026]], 28)
    })
    for (const k of signs) {
      m.tube(iron, [[k * .033, .205, -.107], [k * .039, .196, -.06], [k * .04, .174, -.008]],
        [.013, .01, .012], 12, 11)
      m.at([k * .04, .174, -.008], [0, 0, pi / 2], () => m.hoop(brass, zero, .0076, .0032))
    }
    m.rod(brass, [-.051, .174, -.008], [.051, .174, -.008], .0045)
  })
  const mount = pin(g, 'From shoe to door')
  const pivot = pin(mount, 'Shoe · heel pin', 0, .174, -.008)
  const toe = pin(pivot, 'Shoe · tap here', 0, -.174, .008)
  carve(toe, 'Tootles · hobnailed sole', coat('leather'), shoe)
  return { mount, pivot, toe, brasswork }
}

export function door(root: Group, block: Block) {
  const fitting = pin(root, 'Hanging the door')
  carve(fitting, 'Butts · fixed to the post', skin('plank'), m => {
    for (const y of [.224, 1.562]) {
      m.rod(brass, [0, y - .087, 0], [0, y + .087, 0], .008)
      for (const k of signs) {
        const h = y + .064 * k
        m.block(iron, [-.046, h, .006], [.089, .032, .016], .004)
        m.disc(iron, [0, h, 0], .017, .034)
        m.bead(brass, [0, y + .086 * k, 0], .013, 12, 6)
      }
    }
  })
  const hinge = pin(fitting, 'Wendy’s door · inward swing')
  carve(hinge, 'A lovely door · eight tongue-and-groove boards', skin('plank'), m => {
    panelling(m)
    straps(m)
  })
  const { inside, outside } = handles(hinge)
  const { mount, pivot, toe, brasswork } = knocker(hinge)
  function sample(build: number, open: number, fix: number, knock: number) {
    const drop = ease(build, pins.walls, pins.door)
    fitting.visible = drop > 0
    fitting.position.set(-.53 + .097 * (1 - drop), .098 * (1 - ease(drop, .15, .72)), 1.14 + .58 * (1 - drop))
    fitting.rotation.x = .217 * (1 - drop)
    hinge.rotation.y = open * pi / 2
    inside.rotation.z = outside.rotation.z = .38 * sin(pi * ease(open, 0, .46))
    mount.visible = fix > 0
    brasswork.visible = fix > .41
    const raise = ease(fix, .02, .83), fasten = ease(fix, .34, 1)
    mount.position.set(mix(-.23, .53, raise), .66 + .28 * raise + .054 * sin(pi * raise), mix(.63, .19, fasten))
    mount.rotation.z = .39 * (1 - fasten)
    pivot.rotation.x = -1.03 * knock
    block(hinge, .528, .944, .043, 1.042, 1.842, .121)
    for (const h of [inside, outside]) block(h, -.034, .004, 0, .152, .077, .081)
    block(brasswork, 0, .083, -.053, .108, .26, .106)
    block(pivot, 0, -.078, 0, .116, .223, .041)
  }
  return { hinge, innerLatch: inside, outerLatch: outside, sole: toe, sample }
}
