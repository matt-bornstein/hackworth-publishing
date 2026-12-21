import { brass, gilt, mahogany, paint, rosewood, satinwood, tone, walnut } from './finishes.ts'
import { front, mix, model, pi, radial, ring, sequence, signs, type P, type Workshop, type XY } from './workshop.ts'
import { garland, leaf, rosette, shell } from './ornament.ts'
import { cushion } from './upholstery.ts'
import { capitonne } from './seamwork.ts'

const { cos, sin, abs, exp, max } = Math
const linen = paint('batiste', '#fffaf0')
const cover = paint('damask', '#ecc899')
const braid = paint('batiste', '#af7143')
const velvet = paint('damask', '#9d5344')

function bedpost(m: Workshop, x: number, z: number, high: boolean) {
  const top = high ? 1.275 : .773
  m.turn(rosewood, [x, 0, z], [
    [0, .042], [.028, .051], [.05, .05], [.062, .036], [.11, .032], [.18, .051],
    [.204, .057], [.224, .046], [.248, .046], [.272, .057], [.443, .057],
    [.463, .053], [.478, .049], [.505, .055], [.514, .046], [top - .093, .035],
    [top - .088, .04], [top - .075, .05],
    [top - .051, .049], [top - .034, .039], [top, .054],
  ], 24)
  m.flutes(mahogany, [x, 0, z], 12, [
    [.505, .055, 0], [.522, .054, .004], [.54, .053, .006], [top - .124, .043, .005],
    [top - .101, .041, .004], [top - .088, .04, 0],
  ], .12)
  for (const [height, r] of [[.044, .05], [.224, .047], [.472, .05], [top - .069, .049]]) {
    m.hoop(brass, [x, height, z], r, .004, 16)
  }
  m.turn(gilt, [x, top, z], [
    [0, .056], [.014, .055], [.021, .046], [.038, .025], [.067, .026],
    [.091, .037], [.1, .037], [.123, .018], [.138, .01], [.15, 0],
  ], 24)
  m.bead(mahogany, [x, top + .065, z], [.048, .044, .048], 22, 8)
  radial(9, a => {
    m.at([x, top, z], [0, a, 0], () => {
      m.tube(brass, [[0, .026, .032], [0, .047, .045], [0, .068, .048], [0, .09, .04], [0, .105, .027]],
        [.004, .005, .004, .003, .001], 5)
    })
  })
}

function board(m: Workshop, high: boolean) {
  const z = high ? -1.059 : 1.059
  const crown = (x: number) => (high ? 1.208 : .647)
    + (high ? .228 : .112) * exp(-4.8 * x * x) + .028 * cos(10 * x)
  function shape(w: number, base: number, inset: number): XY[] {
    return [[w, -base], ...sequence<XY>(49, i => {
      const x = w - i * w / 24
      return [x, inset - crown(x)]
    }), [-w, -base]]
  }
  m.at([0, 0, z], front, () => {
    const contour = shape(.95, .237, 0)
    const inset = shape(.938, .254, .016)
    m.mould(rosewood, [0, 0, 0], [
      [-.036, inset], [-.024, contour], [.024, contour], [.036, inset],
    ])
    const panel = shape(.856, high ? .51 : .315, .106)
    m.face(high ? tone(velvet, .6) : walnut, [0, .037, 0], panel)
    for (const y of [-.036, .037]) {
      m.outline(mahogany, [0, y, 0], shape(.9, .288, .046), .017)
      m.outline(gilt, [0, y + Math.sign(y) * .015, 0], shape(.902, .288, .046), .004)
    }
    m.outline(satinwood, [0, .041, 0], shape(.876, high ? .495 : .301, .085), .007)
    m.outline(brass, [0, .046, 0], panel, .011, 7)
    if (!high) {
      m.outline(rosewood, [0, .04, 0], shape(.814, .35, .153), .005)
      m.outline(gilt, [0, .04, 0], shape(.8, .364, .167), .002)
    }
    m.tube(mahogany, contour.slice(1, -1).map(([x, y]) => [x, 0, y]), .026, 9)
    m.tube(gilt, contour.slice(1, -1).map(([x, y]) => [x, .022, y - .013]), .005, 6)
  })
  if (high) {
    capitonne(m, velvet, 7, 4, .055, (u, v, height) => {
      const x = (u - .5) * 1.708
      return [x, mix(.51, crown(x) - .106, v), z + .037 + height]
    })
  }
  if (high) {
    const crest: P = [0, crown(0) - .063, z + .053]
    garland(m, crest, .39, brass)
    shell(m, crest, .1215)
  } else {
    // Oval wood reserve beneath the applied relief, set into the fielded panel.
    garland(m, [0, .432, z + .039], .56, brass)
    m.at([0, .467, z + .036], front, () => {
      m.turn(rosewood, [0, 0, 0], [[0, .141], [.006, .135], [.014, .114]], 36, .62)
      m.outline(gilt, [0, .01, 0], ring(.125, 36, .077), .003)
    })
    shell(m, [0, .432, z + .053], .11)
    m.bead(gilt, [0, .431, z + .064], [.014, .012, .0125], 12, 6)
  }
  for (const s of signs) {
    bedpost(m, .966 * s, z, high)
    if (high) continue
    // Applied brass sprays and gilt seed heads on the fielded footboard.
    rosette(m, [s * .69, .427, z + .041], .042)
    for (let i = 0; i < 4; i++) {
      m.at([s * (.654 - .064 * i), .426, z + .039], [0, 0, s * 1.22], () => {
        leaf(m, satinwood, [0, 0, 0], .087, .015, -.017 * s)
        leaf(m, brass, [-.009 * s, 0, 0], .069, .009, -.03 * s)
      })
    }
  }
}

/** One continuous drape over the mattress: small bias ripples on the broad
 * top turn into hanging folds and shadows where the quilt falls off the edge. */
function eiderdown(m: Workshop) {
  const surface = (u: number, v: number, offset = 0): [number, number, number, number, number, number] => {
    const t = 2 * u - 1, s = Math.sign(t)
    const drop = max(0, (abs(t) - .72) / .28)
    const wave = sin(v * 61 + 2.2 * t) + .64 * cos(v * 37 - t) + .3 * sin(v * 88)
    // The quilt bulges beneath the rolled edge, then folds back on itself
    // in pairs of unevenly spaced valleys pulled down by the fringe.
    const phase = 94 * v + 1.7 * sin(v * 17 + s) + 3 * t
    const pocket = (.5 + .5 * cos(phase)) ** 4
    const fold = drop ** 1.21 * (.54 * sin(phase + .3) - pocket)
    // Channels pressed into the down by two diagonal runs of quilting.
    const bias = 5 * (t + .009 * wave * drop) + .05 * sin(13 * v)
    const stitch = abs(sin(pi * (bias + v * 6)) * sin(pi * (bias - v * 6))) ** .45
    const top = .622 + .008 * sin(14 * t + 3 * v) * cos(8 * v)
      + .005 * cos(27 * t - 3 * v) + .006 * sin(20 * v + 3 * t) - .021 * exp(-22 * v)
      + .011 * (stitch - .55) * (1 - drop)
    const x = drop === 0 ? 1.183 * t : s * (.852 + .111 * (1 - exp(-5 * drop))
      + .015 * wave * drop + .014 * fold + offset * sin(pi / 2 * drop))
    const y = top - (.258 + .024 * sin(11 * v) + .012 * wave) * drop ** 1.49
      + offset * cos(pi / 2 * drop) + .009 * fold
    const z = .998 - v * 1.497 + .006 * sin(11 * t) * v + .004 * drop * sin(phase)
    return [x, y, z, .84 + .16 * stitch - drop * (.18 - .08 * wave + .13 * pocket), t * 2.25, v * 3]
  }
  m.patch(cover, 128, 108, (u, v) => surface(u, v))
  for (const side of signs) {
    for (const [edge, width] of [[.034, .012], [.061, .003], [.012, .004]]) {
      const left = side < 0 ? edge : 1 - edge - width
      m.patch(braid, 4, 108, (u, v) =>
        surface(left + u * width, v, .0024 + .0037 * sin(pi * u)))
    }
    const u = (side + 1) / 2
    m.tube(braid, sequence<P>(109, i => {
      const [x, y, z] = surface(u, i / 108)
      return [x, y, z]
    }), .005, 7, 0, false, .043)
    for (let i = 0; i < 37; i++) {
      const [x, y, z] = surface(u, (i + .5) / 37)
      const swing = .008 * sin(2 * i)
      m.bead(braid, [x, y - .006, z], [.006, .008, .006], 6, 3)
      for (const k of signs) {
        m.tube(k < 0 ? cover : braid, [[x, y - .009, z], [x + .003, y - .023, z + k * .003],
          [x + swing, y - .049, z + k * .006]], [.002, .004, .006], 5)
      }
    }
  }
  // Turned-down linen sheet with two embroidered borders and a rolled edge.
  function fold(u: number, v: number) {
    const offset = .014 + .018 * exp(-((v - .09) ** 2) * 109)
      + .011 * sin(pi * v) + .003 * cos(33 * u)
      + .005 * sin(pi * v) * cos(116 * u + 3 * v) * abs(2 * u - 1)
    return surface(u, .824 + .176 * v + .012 * sin(12 * u), offset)
  }
  m.patch(linen, 128, 22, fold)
  // The drawn-thread edging has a corded scallop and a rolled selvedge.
  // The upper stitches sit on the folded sheet, not a flat decal above it.
  const scallop = (u: number, v: number): P => {
    const depth = .083 * sin(pi * 24 * u) ** 2
    const [x, y, z] = fold(.154 + .692 * u, .21 + v * (.076 + depth))
    return [x, y + .0014 + .0024 * sin(pi * v), z]
  }
  m.patch(tone(linen, .92), 240, 4, (u, v) => [...scallop(u, v), .92 + .08 * sin(pi * v), 3 * u, .11 * v])
  m.tube(braid, sequence(241, i => scallop(i / 240, 1)), .0019, 6)
  for (const edge of [.12, .2]) {
    m.tube(braid, sequence<P>(129, i => {
      const [x, y, z] = fold(i / 128, edge)
      return [x, y + .002, z]
    }), edge === .12 ? .004 : .0025, 7)
  }
  m.tube(linen, sequence<P>(129, i => {
    const [x, y, z] = fold(i / 128, 0)
    return [x, y - .009, z]
  }), .016, 9)
}

export function bed() {
  return model('Louis XVI double bed', m => {
    board(m, true)
    board(m, false)
    for (const s of signs) {
      m.block(rosewood, [s * .91, .335, 0], [.075, .174, 2.1], .014)
      m.block(brass, [s * .946, .272, 0], [.01, .012, 2.088], .002)
      m.block(mahogany, [s * .947, .307, 0], [.014, .025, 2.088], .004)
    }
    m.block(tone(linen, .56), [0, .334, 0], [1.795, .131, 2.053], .035)
    cushion(m, linen, [0, .485, 0], [1.86, .19, 2.055])
    eiderdown(m)
    for (const s of signs) {
      m.at([s * .437, .69, -.72], [.27, .033 * s, -.02 * s], () =>
        cushion(m, linen, [0, 0, 0], [.899, .21, .576], true))
      m.at([s * .42, .77, -.61], [.69, .05 * s, -.05 * s], () =>
        cushion(m, tone(cover, 1.19), [0, 0, 0], [.743, .189, .453], true))
    }
  })
}
