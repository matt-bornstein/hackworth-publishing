import { brass, bronze, gilt, paint, rosewood, satinwood } from '../../../furniture/finishes'
import { leaf, screw } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { group } from '../../../world/workshop'
import {
  blued, carve, clamp, cut, footprint, hinge, honey, knob, origin, panel, pleat, scan, thread, type House,
} from './workroom'

const { cos, sin } = Math
const paintwork = cut(0xffe4af), worn = cut(0xe3c18f), putty = paint('satin', 0xd0cfad)
const pane = paint('glass', 0xc1ddd9), emerald = paint('prism', 0x518f8a)
const bronzeGlass = paint('prism', 0xd99743), lead = paint('metal', 0x343a40)
const back = -4.6, pivot = 1.08

/** The putty return stands proud of the glass. Leave a very slight bow in
 * each separate sheet, with the cold edge showing just inside the rebate. */
export function glazed(m: Workshop, x: number, y: number, z: number, w: number, h: number) {
  m.patch(pane, 7, 9, (u, v) => [
    x + (u - .5) * w, y + (v - .5) * h,
    z + .004 * sin(pi * u) * sin(pi * v) + .00074 * cos(12 * u + 5 * v), .84 + .16 * v, w * u, h * v,
  ])
  for (const k of signs) {
    m.block(putty, [x + k * w / 2, y, z], [.009, h, .023], .002)
    m.block(putty, [x, y + k * h / 2, z], [w, .009, .023], .002)
  }
}

function lights(m: Workshop, cx: number, width: number, low: number, high: number) {
  for (const s of signs) {
    const x = cx + s * (width / 2 - .0315)
    m.block(paintwork, [x, (low + high) / 2, 0], [.063, high - low, .066], .006)
    for (const d of signs) m.rod(worn, [x - s * .028, low, d * .028],
      [x - s * .028, high, d * .028], .008, .008, 9)
  }
  const w = width - .126, h = high - low - .132
  for (const y of [low + .033, high - .033]) {
    m.block(paintwork, [cx, y, 0], [w, .066, .067], .005)
    m.rod(worn, [cx - w / 2, y, .032], [cx + w / 2, y, .032], .008)
  }
  for (let row = 0; row <= 2; ++row) {
    const y = low + .066 + h * row / 3
    if (row) m.block(paintwork, [cx, y, 0], [w, .028, .049], .004)
    for (const side of signs) glazed(m, cx + side * w / 4, y + h / 6, 0, w / 2 - .021, h / 3 - .021)
  }
  m.block(paintwork, [cx, low + .066 + h / 2, 0], [.026, h, .051], .004)
}

function leadLight(m: Workshop) {
  const r = .138
  m.at(origin, front, () => {
    const lozenge = (factor: number) =>
      sequence<[number, number]>(4, i => [factor * .151 * sin(i * pi / 2), factor * r * cos(i * pi / 2)])
    m.face(emerald, origin, lozenge(1), false, undefined, [lozenge(.47)])
    m.face(bronzeGlass, origin, lozenge(.47))
    for (const s of [1, .47]) m.outline(lead, origin, lozenge(s), .006, 7)
    m.bead(bronzeGlass, origin, [.033, .013, .032], 12, 6)
    m.hoop(lead, origin, .031, .004, 20)
  })
}

function reveal(p: House) {
  const surround = p.place('The bay · glazed returns and a tiled apron', [0, 0, back])
  const s = p.s
  s.block(0, back, 3.9, .386)
  carve(surround, m => {
    // The sole threshold ends exactly at the 30-foot drop; there's no balcony.
    m.block(paintwork, [0, .352, 0], [3.95, .704, .23])
    m.block(worn, [0, .699, .016], [4.04, .054, .342], .007)
    m.block(paintwork, [0, .724, -.009], [4.1, .032, .442], .006)
    for (let i = -3; i <= 3; i++) panel(m, paintwork, [i * .542, .354, .115], .485, .51, worn)
    m.block(paintwork, [0, 3.591, 0], [3.96, .332, .203])
    for (const y of [3.126, 3.43]) m.block(worn, [0, y, 0], [3.86, .043, .153], .006)
    for (const k of signs) {
      const side = k * 1.954
      s.block(side, -4.23, .184, .95)
      m.block(paintwork, [side, .334, .419], [.147, .724, .857], .008)
      m.block(worn, [side, .717, .419], [.27, .046, .857], .006)
      m.block(paintwork, [side, 3.432, .419], [.143, .66, .857], .007)
      for (const x of [k * 1.127, k * 1.9]) {
        m.block(paintwork, [x, 2.068, 0], [.08, 2.721, .143], .009)
        for (const h of [.775, 3.07]) m.block(worn, [x, h, 0], [.103, .063, .186], .008)
      }
      lights(m, k * 1.513, .70, .74, 3.1)
      m.at([side, 0, .437], [0, -k * pi / 2, 0], () => lights(m, 0, .778, .74, 3.1))
    }
  }, scan('plaster', 0xfff9ef, .86))
  carve(surround, m => {
    m.block(pane, [0, 3.28, -.008], [3.81, .28, .004])
    for (let i = -6; i < 6; i++) {
      m.block(lead, [(i + .5) * .304, 3.28, 0], [.011, .28, .016])
      p.stamp(surround, 'Honeysuckle lozenges · flashed glass', [(i + .5) * .304, 3.28, .003], origin, leadLight)
    }
  })
}

function leafIron(m: Workshop, k: number) {
  for (const h of [.928, 2.02, 2.924]) {
    m.turn(bronze, [0, h, -.043], [[-.081, .01], [-.069, .015], [.069, .015], [.081, .01]], 22)
    for (let i = -2; i <= 2; ++i) {
      m.disc(i % 2 ? brass : blued, [0, h + i * .025, -.043], .016, .023, 18)
    }
    for (const sign of signs) {
      m.bead(brass, [0, h + sign * .083, -.043], .012, 12, 7)
      m.block(bronze, [sign * .026, h, -.038], [.051, .101, .005], .001)
      for (const j of signs) m.at([sign * .033, h + j * .029, -.041], [-pi / 2, 0, 0],
        () => screw(m, origin, .005))
    }
  }
  // A mortice plate on the meeting stile and a pair of cast bolt guides.
  const x = -(pivot - .06) * k
  m.block(bronze, [x, 1.354, .038], [.043, .209, .009], .004, .014)
  for (const j of signs) m.at([x, 1.355 + .084 * j, .044], front, () => screw(m, origin, .005))
  if (k < 0) m.block(brass, [x + .02, 1.399, .062], [.077, .036, .038], .005)
  for (const dx of k < 0 ? [.475, .194, .061] : [.046]) {
    const u = (dx - pivot) * k
    m.block(bronze, [u, 1.08, .047], [.052, .114, .016], .004)
    m.block(blued, [u, 1.08, .09], [.036, .056, .009], .003)
    for (const j of signs) {
      m.block(brass, [u, 1.08 + .023 * j, .071], [.036, .011, .039], .002)
      m.at([u, 1.08 + .045 * j, .056], front, () => screw(m, origin, .005))
    }
  }
}

function casements(p: House) {
  const [left, right] = signs.map(k => {
    const door = p.live(`Outward casement · ${k < 0 ? 'bolt' : 'fastener'}`, [k * pivot, 0, back])
    carve(door, m => {
      lights(m, -k * pivot / 2, pivot - .003, .743, 3.099)
      leafIron(m, k)
    }, scan('plaster', 0xfff4e3, .86))
    return door
  })
  const fastener = group(right, -pivot + .06, 1.40, .045)
  fastener.name = 'Night fastening · drop handle'
  carve(fastener, m => {
    m.at(origin, front, () => m.turn(brass, origin, [[0, .022], [.019, .019], [.033, .012]], 22))
    m.tube(brass, [[0, 0, .03], [0, -.014, .042], [0, -.069, .046], [0, -.114, .045]],
      [.01, .014, .011, .014], 10, 17)
    m.bead(gilt, [0, -.09, .045], [.016, .042, .016], 18, 9)
    m.at([0, 0, .033], front, () => screw(m, origin, .009))
  })
  const latch = group(fastener, 0, -.09, .045)
  const bar = group(left, pivot - .36, 1.08, .12)
  bar.name = 'Sliding bar · burnished thumb-rest'
  carve(bar, m => {
    m.block(blued, [-.118, 0, -.05], [.562, .03, .025], .005)
    m.block(brass, [0, 0, -.027], [.031, .023, .062], .004)
    m.bead(brass, origin, [.029, .019, .015], 18, 9)
    for (let i = -2; i <= 2; ++i) m.block(gilt, [.006 * i, 0, .014], [.002, .023, .002])
  })
  function window(open: number, barred = 0, latched = 0) {
    const turn = 1.71 * clamp(open)
    left.rotation.y = turn
    right.rotation.y = -turn
    fastener.rotation.z = -pi / 2 * clamp(latched)
    bar.position.x = pivot - .36 + clamp(barred) * .30
  }
  return { left, right, latch, bar, window }
}

// Eight deep box pleats to a drop, not a transparent plane over the actors.
// Coordinates in the head rail's frame; +X belongs to the right curtain.
function drop(m: Workshop, k: number) {
  const fold = (u: number, v: number): P => {
    const sag = .5 + .5 * cos(tau * (8 * u - .071 * v))
    const phase = 8 * tau * u + .64 * sin(7 * v) + .24 * sin(10 * u - 5 * v)
    const gather = .76 + .24 * sin(v * pi)
    return [
      k * (1.128 + .91 * u + .009 * cos(phase + 1.4) + .042 * sin(pi * v)),
      .068 + 3.326 * v + .024 * (1 - v) ** 5 * cos(22 * u) - .032 * v ** 9 * (1 - sag),
      (.098 * sin(phase) + .023 * sin(2 * phase)) * gather + .072 * (1 - v) ** 7,
    ]
  }
  m.patch(cut(0xb9684f), 133, 42, (u, v) => {
    const [x, y, z] = fold(u, v)
    return [x, y, z, .76 + 2.1 * z, u * 2.28, y]
  }, false, k < 0)
  for (const u of [0, .022, .046, .986]) {
    m.tube(u === .022 ? thread : honey, sequence(53, j => fold(u, j / 52)), u ? .0038 : .0065, 7)
  }
  for (const v of [0, .017, .026, .966, .982]) {
    m.tube(v === .017 ? thread : honey, sequence(151, i => fold(i / 150, v)), .0045, 6)
  }
  for (let i = 0; i <= 8; i++) {
    const [x, y, z] = fold(i / 8, 1)
    m.at([x, 3.454, 0], [0, 0, pi / 2], () => m.hoop(brass, origin, .046, .005, 26, 7))
    m.rod(bronze, [x, 3.411, 0], [x, y - .034, z], .005)
  }
}

function pelmet(m: Workshop) {
  m.rod(bronze, [-2.28, 0, 0], [2.28, 0, 0], .025, .025, 20)
  for (const k of signs) {
    m.at([2.22 * k, 0, 0], [0, 0, -k * pi / 2], () => {
      m.turn(brass, origin, [[0, .04], [.013, .049], [.033, .048], [.047, .032],
        [.071, .039], [.089, .057], [.12, .046], [.141, .028], [.146, 0]], 26)
      m.hoop(gilt, [0, .014, 0], .048, .004)
    })
    m.tube(bronze, [[2.17 * k, -.159, -.2], [2.17 * k, -.131, -.057],
      [2.17 * k, -.053, 0], [2.17 * k, 0, .008]], .02, 10, 12)
  }
  for (let i = -1; i <= 1; i++) {
    const wave = (u: number, v: number): P => [
      1.41 * i + 1.49 * (u - .5),
      .061 - .177 * v - (.031 + .113 * v) * sin(pi * u),
      .141 - .012 * i * i + .015 * cos(19 * v + 2 * u) + .016 * sin(pi * u),
    ]
    m.patch(paint('damask', 0x843831), 54, 20, (u, v) =>
      [...wave(u, v), .83 + .14 * cos(19 * v + 2 * u), u, .39 * v], false, true)
    for (const v of [.82, 1]) m.tube(honey, sequence(79, j => wave(j / 78, v)), .006, 7, 0, false, .043)
    for (let j = 0; j < 51; j++) {
      const [x, y, z] = wave((j + .5) / 51, 1)
      m.bead(honey, [x, y - .014, z], [.006, .014, .006])
    }
  }
}

function tassel(m: Workshop) {
  m.turn(honey, origin, [[-.076, .033], [-.057, .038], [-.041, .019], [-.027, .026], [0, .011]], 18)
  m.hoop(gilt, [0, -.04, 0], .021, .004, 18, 7)
  radial(27, (a, i) => {
    const r = .043 + .014 * sin(6 * a)
    m.tube(i % 5 ? honey : thread, [[.027 * sin(a), -.068, .027 * cos(a)],
      [.031 * sin(a + .18), -.136, .031 * cos(a + .18)], [r * sin(a + .4), -.212 + .022 * sin(9 * a), r * cos(a + .4)]],
    [.003, .005, .003], 6, 7, false, .028)
  })
}

function drapes(p: House) {
  const head = p.place('Faded madder · festoons and pelmet rail', [0, 3.454, -3.57])
  carve(head, pelmet)
  const halves = signs.map(k => {
    const curtain = p.live(`Curtain · ${k < 0 ? 'left' : 'right'} hiding place`, [0, 0, -3.57])
    carve(curtain, m => drop(m, k), scan('linen', 0xffeece, .418))
    const shape = pleat(curtain, [
      (x, y, z) => {
        // When the children draw the curtains the lower gathers straighten.
        // Lap the two leading edges, one in front of the other: Michael's
        // exaggerated breath must not open a sightline down the seam.
        const sag = .042 * sin(pi * clamp((y - .068) / 3.326))
        const u = (k * x - 1.128 - sag) / .91
        return [k * (2.147 * u - .112), y, .67 * z + .022 * k]
      },
      (x, y, z) => {
        const power = clamp(1 - y / 3.4)
        return [x + k * .074 * power, y + .082 * power ** 3, z + .32 * power * (1 + .23 * sin(9 * x + y))]
      },
    ])
    const stop = footprint(p.s)
    carve(head, m => {
      m.tube(honey, [[k * 2.146, -.059, .011], [k * 2.097, -1.033, .142],
        [k * 2.072, -1.638, .107]], .012, 10, 59, false, .082)
      m.at([k * 2.072, -1.638, .107], origin, () => tassel(m))
    })
    return (draw: number, gust: number) => {
      shape(draw, gust)
      const w = .987 + draw * 1.12
      stop(k * (2.076 - w / 2), -3.53 + .146 * gust, w, .34 + .37 * Math.abs(gust))
    }
  })
  return (draw: number, gust = 0) => {
    halves.forEach(fold => fold(clamp(draw), Math.max(-1, Math.min(1, gust))))
  }
}

export function bay(p: House) {
  reveal(p)
  const sash = casements(p), curtains = drapes(p)
  curtains(0)
  return { ...sash, curtains }
}

export function entrance(p: House) {
  const leaves = signs.map(k => {
    const root = p.live(`Nursery door · ${k < 0 ? 'inactive' : 'active'} leaf`, [k * 1.05, 0, 5.2])
    const x = -k * .525
    carve(root, m => {
      m.block(rosewood, [x, 1.326, 0], [1.044, 2.628, .056], .006)
      for (const j of signs) m.at([x, 0, .028 * j], [0, j > 0 ? 0 : pi, 0], () => {
        for (const side of signs) for (const [h, height] of [[.516, .764], [1.535, 1.058], [2.344, .331]]) {
          panel(m, rosewood, [side * .224, h, 0], .389, height, satinwood)
        }
        const u = -k * j * .405
        m.block(bronze, [u, 1.05, .004], [.069, .204, .008], .003, .022)
        knob(m, [u, 1.03, .011], brass)
        for (const h of [1.126, .966]) m.at([u, h, .009], front, () => screw(m, origin, .005))
        m.at([u, 1.071, .009], origin, () => leaf(m, brass, origin, .041, .011))
        m.block(bronze, [0, .078, .004], [.906, .082, .009], .004)
      })
      for (const y of [.212, 1.312, 2.419]) {
        m.turn(brass, [0, y, .037], [[-.09, .01], [-.077, .018], [.077, .018], [.09, .01]], 12)
        for (const j of signs) m.bead(bronze, [0, y + j * .087, .037], .017)
      }
    })
    return { root, set: hinge(p.s, root, -k * 1.05) }
  })
  const knobSocket = group(leaves[1].root, -.93, 1.03, -.088)
  function door(open: number) {
    leaves.forEach(({ set }, i) => set(signs[i] * pi / 2 * clamp(open)))
  }
  door(1)
  return { door, knob: knobSocket, doors: leaves.map(leaf => leaf.root) }
}
