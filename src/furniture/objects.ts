import { brass, bronze, ebony, gilt, paint, silver } from './finishes.ts'
import { dialFace, garland, leaf, rosette, screw, shell } from './ornament.ts'
import { front, model, oval, pi, radial, ring, signs, type P, type Workshop, type XY } from './workshop.ts'

const { cos, sin } = Math
const bakelite = paint('lacquer', 0x171313)

function dialPlate(m: Workshop) {
  m.at([0, .052, .026], [.164, 0, 0], () => {
    m.turn(bakelite, [0, 0, 0], [[-.013, .061], [.003, .063], [.008, .059], [.011, .057]], 48)
    m.hoop(brass, [0, .011, 0], .056, .0025, 48)
    dialFace(m, [0, .0115, 0], .055, 1)
    const holes = [ring(.0216, 36)]
    m.turn(brass, [0, 0, 0], [[.012, .036], [.015, .036]], 48, 1, false)
    m.hoop(brass, [0, .015, 0], .036, .00085, 48)
    m.hoop(gilt, [0, .015, 0], .0216, .0013, 36)
    for (let i = 0; i < 10; i++) {
      const a = .27 * pi - i * pi / 6, x = .0293 * sin(a), z = -.0293 * cos(a)
      holes.push(ring(.0057, 16).map(([u, v]) => [x + u, z + v]))
      m.turn(bronze, [x, 0, z], [[.015, .0057], [.012, .0057, .48]], 16, 1, false)
      m.hoop(gilt, [x, .015, z], .0058, .00072, 16)
    }
    m.face(brass, [0, .015, 0], ring(.036, 48), false, undefined, holes)
    screw(m, [.028, .015, -.006], .0022, bronze)
    screw(m, [.026, .015, .013], .0022, bronze)
    m.turn(paint('glass'), [0, 0, 0], [[.013, .022], [.014, .018], [.0145, 0]], 32, 1, false)
    m.tube(silver, [[.046, .01, .031], [.039, .016, .026], [.021, .019, .016]], .002, 7)
    m.bead(silver, [.021, .019, .016], [.004, .002, .007])
  })
}

function grille(m: Workshop, y: number) {
  const holes: XY[][] = [ring(.0013, 8)]
  for (const [count, radius] of [[7, .0044], [13, .009]]) {
    radial(count, a => {
      const x = radius * sin(a), z = radius * cos(a)
      holes.push(ring(.00125, 8).map(([dx, dz]) => [x + dx, z + dz]))
      m.turn(bronze, [x, y, z], [[.001, .00125], [0, .00125]], 8, 1, false)
    })
  }
  m.disc(ebony, [0, y - .001, 0], .014, .002, 24)
  m.face(brass, [0, y + .001, 0], ring(.012, 32), false, undefined, holes)
}

function receiver(m: Workshop) {
  const x = -.079, z = -.041
  // Spring fork with separate tines and the hanging bell receiver.
  for (const s of signs) {
    m.tube(brass, [[0, .2, z], [-.047, .204, z], [-.067, .215, z + s * .018],
      [-.088, .217, z + s * .019], [-.096, .226, z + s * .014]], .0036, 7, 10)
  }
  m.turn(bakelite, [x, 0, z], [
    [.081, .029], [.085, .034], [.094, .034], [.098, .027], [.119, .022],
    [.17, .017], [.193, .014], [.211, .017], [.222, .016], [.23, .01],
  ], 32)
  m.at([x, .081, z], [pi, 0, 0], () => grille(m, 0))
  m.turn(brass, [x, 0, z], [[.217, .021], [.222, .024], [.233, .018], [.24, .008], [.244, .007]], 24)
  for (const [y, r] of [[.095, .032], [.106, .026], [.202, .016]]) m.hoop(brass, [x, y, z], r, .002, 24)
  m.flutes(bronze, [x, .217, z], 18, [
    [.006, .024, 0], [.009, .023, .001], [.016, .0185, 0],
  ])
  // A loose, cloth-covered cord, rather than the later plastic coiled type.
  m.tube(paint('batiste', 0x3a251e), [
    [x, .24, z], [-.095, .26, -.054], [-.126, .228, -.051], [-.13, .066, -.067],
    [-.117, .013, -.053], [-.131, .0045, .025], [-.12, .0045, .082], [-.084, .0045, .078],
    [-.099, .01, .026], [-.107, .016, -.071], [-.066, .014, -.095], [-.026, .023, -.081],
  ], .0037, 12, 171, false, .021)
}

function mouthpiece(m: Workshop) {
  m.bead(brass, [0, .255, -.046], [.028, .024, .027], 24, 10)
  m.at([0, .255, -.045], [1.309, 0, 0], () => {
    m.turn(brass, [0, 0, 0], [
      [-.012, .016], [.013, .031], [.026, .038], [.035, .037], [.041, .032],
    ], 40)
    m.turn(bakelite, [0, 0, 0], [
      [.037, .031], [.044, .031], [.048, .021], [.055, .018], [.067, .023],
      [.078, .035], [.082, .043], [.086, .044], [.089, .042], [.087, .038],
      [.079, .032], [.068, .019], [.05, .013, .37],
    ], 48, 1, false)
    m.hoop(gilt, [0, .04, 0], .032, .0018, 40)
    grille(m, .0505)
    radial(8, a => {
      m.bead(bronze, [.037 * sin(a), .031, .037 * cos(a)], .0021, 6)
    })
  })
  m.at([0, .254, -.045], [0, 0, -pi / 2], () => {
    m.disc(bronze, [0, 0, 0], .008, .061, 16)
    screw(m, [0, .03, 0], .0065, brass)
  })
}

export function telephone() {
  // Include the overhang of the hanging receiver in the tabletop footprint.
  return model('Candlestick telephone · Murray Hill 0473', m => m.at([.021, 0, .001], [0, 0, 0], () => {
    m.turn(bakelite, [0, 0, 0], [
      [0, .089], [.007, .096], [.013, .096], [.017, .091], [.021, .09],
      [.026, .093], [.03, .09], [.041, .078], [.046, .071],
    ], 56)
    m.hoop(brass, [0, .017, 0], .092, .002, 56)
    m.hoop(bronze, [0, .03, 0], .09, .002, 56)
    dialPlate(m)
    m.turn(brass, [0, 0, -.046], [
      [.039, .031], [.051, .033], [.055, .028], [.066, .021], [.079, .018],
      [.092, .02], [.1, .017], [.18, .017], [.19, .021], [.202, .019],
      [.214, .021], [.219, .017], [.235, .014],
    ], 32)
    m.turn(bakelite, [0, 0, -.046], [[.087, .018], [.094, .019], [.174, .019], [.181, .017]], 28)
    for (const y of [.093, .1, .17, .178, .215]) m.hoop(gilt, [0, y, -.046], .019, .0018, 24)
    receiver(m)
    mouthpiece(m)
  }))
}

const marble = paint('alabaster', 0x3b493f)
const blued = paint('metal', 0x183041)
const dialHeight = .16

function dialCase(m: Workshop) {
  m.at([0, dialHeight, 0], front, () => {
    m.turn(brass, [0, 0, 0], [
      [-.053, .083], [-.047, .095], [-.038, .096], [-.029, .091],
      [.022, .091], [.038, .098], [.046, .098], [.051, .093], [.052, .081],
    ], 64)
    m.disc(marble, [0, -.004, 0], .093, .054, 64)
    m.disc(bronze, [0, .052, 0], .08, .004, 64)
    dialFace(m, [0, .055, 0], .078, 0)
    // Beveled cover glass, inset winding squares and the hinged rear grille.
    m.turn(paint('glass'), [0, 0, 0], [
      [.057, .079], [.061, .074], [.064, .058], [.067, .032], [.068, 0],
    ], 56, 1, false)
    for (const s of signs) {
      const x = s * .0267
      m.hoop(gilt, [x, .055, .0194], .0062, .00086, 14)
      m.block(bronze, [x, .0554, .0194], [.0046, .0012, .0046], .00035)
    }
    for (const [y, r, wire] of [[-.037, .095, .003], [.051, .092, .003], [.055, .081, .0035]]) {
      m.hoop(gilt, [0, y, 0], r, wire, 64, 7)
    }
    radial(48, a => {
      m.bead(gilt, [.087 * sin(a), .052, .087 * cos(a)], [.0033, .003, .0033], 6, 3)
    })
    m.disc(brass, [0, -.054, 0], .047, .004, 24)
    m.hoop(bronze, [0, -.057, 0], .041, .002, 24)
    m.disc(ebony, [0, -.056, 0], .04, .002, 32)
    radial(12, a => {
      m.rod(brass, [0, -.057, 0], [.041 * sin(a), -.057, .041 * cos(a)], .0016)
    })
    m.hoop(gilt, [0, -.059, 0], .022, .0021, 24)
    m.disc(brass, [0, -.058, 0], .009, .005, 16)
    m.rod(gilt, [.047, -.056, -.018], [.047, -.056, .018], .0042)
  })
  // Two blued-steel moon hands, independent of the painted enamel dial.
  for (const [theta, length, z] of [[10.16 * pi / 6, .047, .057], [10 * pi / 30, .068, .059]]) {
    m.at([0, dialHeight, z], [0, 0, -theta], () => {
      m.rod(blued, [0, -.011, 0], [0, .62 * length, 0], .0022, .0012, 6)
      m.at([0, .72 * length, 0], front, () => m.hoop(blued, [0, 0, 0], .115 * length, .0016, 12))
      m.rod(blued, [0, .83 * length, 0], [0, length, 0], .0016, .0002, 6)
    })
  }
  m.bead(gilt, [0, dialHeight, .06], [.005, .005, .0035], 10)
}

function caseScroll(m: Workshop, s: number) {
  const curve: P[] = [
    [.12, .134, .029], [.132, .144, .024], [.124, .157, .02], [.103, .159, .016],
    [.084, .124, .019], [.105, .086, .029], [.138, .095, .031], [.153, .086, .03], [.148, .061, .026],
  ]
  m.tube(brass, curve.map(([x, y, z]) => [x * s, y, z]),
    [.006, .008, .008, .009, .012, .013, .007, .006, .015], 8, 21)
  m.tube(gilt, curve.map(([x, y, z]) => [x * s, y, z + .009]), .0025, 5, 21)
  m.tube(brass, [[.139 * s, .062, -.036], [.125 * s, .098, -.039], [.085 * s, .127, -.031],
    [.076 * s, .171, -.017]], [.01, .013, .009, .007], 7, 11)
  rosette(m, [.127 * s, .149, .028], .013, gilt)
  for (let i = 0; i < 4; i++) {
    m.at([.095 * s, .1 + .006 * i, .032], [0, 0, -s * .31 * i], () =>
      leaf(m, gilt, [0, 0, 0], .035, .007, -.009 * s))
  }
  m.at([s * .111, .092, .045], [0, 0, -.62 * s], () => shell(m, [0, 0, 0], .032, brass))
  m.tube(gilt, [[.016 * s, .262, 0], [.032 * s, .28, 0], [.048 * s, .281, 0],
    [.047 * s, .261, 0], [.031 * s, .252, 0]], .003, 6, 12)
}

export function clock() {
  return model('Ormolu and malachite mantel clock', m => {
    for (const s of signs) {
      for (const end of signs) {
        m.turn(brass, [.126 * s, 0, .046 * end],
          [[0, .014], [.006, .017], [.011, .013], [.019, .02], [.024, .016]], 12)
      }
      caseScroll(m, s)
    }
    m.block(brass, [0, .026, 0], [.343, .013, .145], .003, .021)
    m.block(marble, [0, .041, 0], [.33, .028, .132], .006, .019)
    m.block(gilt, [0, .059, 0], [.337, .012, .139], .003, .017)
    m.outline(brass, [0, .039, 0], oval(.331, .133, .018), .0018)
    m.turn(brass, [0, .061, 0], [[0, .098], [.012, .096], [.028, .061], [.056, .056]], 24, .62)
    garland(m, [0, .036, .069], .192, gilt)
    shell(m, [0, .033, .071], .027)
    dialCase(m)
    m.turn(brass, [0, .251, 0], [
      [0, .028], [.009, .032], [.013, .018], [.02, .013], [.03, .023],
      [.042, .027], [.048, .023], [.054, .015], [.057, .008], [.063, .009], [.071, 0],
    ], 18)
    m.flutes(gilt, [0, .251, 0], 14, [
      [.02, .013, 0], [.026, .021, .002], [.036, .027, .0025], [.042, .027, 0],
    ])
    m.hoop(gilt, [0, .293, 0], .027, .002, 32)
  })
}
