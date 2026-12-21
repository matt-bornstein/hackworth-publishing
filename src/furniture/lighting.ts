import { brass, bronze, gilt, ivory, lit, paint, tone } from './finishes.ts'
import { lotusShade } from './leadwork.ts'
import { leaf } from './ornament.ts'
import { front, mix, model, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from './workshop.ts'

const { cos, sin } = Math
const verdigris = paint('metal', 0x517063)
const jewel = paint('lacquer', 0x20665c)

function lampStandard(m: Workshop) {
  m.turn(bronze, [0, 0, 0], [
    [0, .106], [.01, .114], [.017, .112], [.024, .1], [.033, .095],
    [.042, .068], [.064, .05], [.081, .037], [.092, .043], [.104, .025],
    [.128, .022], [.141, .034], [.159, .035], [.203, .023], [.252, .019],
    [.299, .02], [.317, .026], [.333, .039], [.347, .036], [.349, .024],
  ], 40)
  m.flutes(verdigris, [0, 0, 0], 20, [
    [.031, .098, 0], [.038, .088, .006], [.049, .069, .006], [.067, .049, 0],
  ], .12)
  for (const [h, r] of [[.014, .113], [.029, .096], [.09, .042], [.144, .035], [.329, .036]]) {
    m.hoop(brass, [0, h, 0], r, .0034, 40)
  }
  m.turn(verdigris, [0, 0, 0], [[.132, .022], [.157, .041], [.191, .037], [.24, .025], [.299, .021]], 20)
  radial(10, a => {
    m.at([0, 0, 0], [0, a, 0], () => {
      m.tube(brass, [[0, .025, .098], [0, .039, .076], [0, .058, .055],
        [0, .077, .04], [0, .095, .034]], [.003, .01, .011, .006, .001], 6)
      m.tube(bronze, [[0, .14, .034], [0, .161, .042], [0, .199, .035],
        [0, .275, .022], [0, .321, .026]], [.004, .006, .004, .0025, .004], 5)
      m.bead(brass, [0, .161, .043], [.006, .011, .004], 9)
      m.at([0, .161, .043], [-.224, 0, 0], () => leaf(m, brass, [0, 0, 0], .083, .0088))
    })
  })
  m.disc(brass, [0, .44, 0], .011, .224, 14)
  for (const s of signs) {
    m.tube(brass, [[0, .382, 0], [.052 * s, .382, 0], [.068 * s, .401, 0]], .006, 8)
    m.turn(bronze, [.066 * s, .401, 0], [[-.02, .011], [-.009, .018], [.017, .018]], 18)
    for (const y of [.4, .409, .418]) m.hoop(brass, [.066 * s, y, 0], .018, .0016, 14)
    m.bead(lit, [.066 * s, .438, 0], [.026, .038, .026], 16, 8)
    // Beaded pulls end just below the flared shade.
    const x = .077 * s, y = s < 0 ? .269 : .291
    m.rod(brass, [x, y, .009], [x, .4, .009], .001)
    for (let j = 0; j < 16; j++) m.bead(gilt, [x, mix(y, .4, j / 16), .009], .0021, 6, 3)
    m.turn(brass, [x, y, .009], [[-.016, .003], [-.012, .006], [-.006, .006], [0, .002]], 8)
  }
}

function glassShade(m: Workshop) {
  lotusShade(m)
  m.turn(bronze, [0, 0, 0], [
    [.542, .061], [.552, .061], [.555, .048], [.566, .026],
    [.574, .023], [.577, .014], [.59, .009], [.6, 0],
  ], 32)
  m.hoop(brass, [0, .552, 0], .059, .003, 24)
  m.bead(jewel, [0, .586, 0], [.014, .013, .014], 12, 6)
  radial(12, a => m.bead(brass, [.044 * sin(a), .555, .044 * cos(a)], [.003, .004, .003], 6))
}

export function lamp() {
  return model('Leaded opalescent lotus lamp', m => {
    lampStandard(m)
    glassShade(m)
  })
}

const crystal = paint('prism', 0xe5f3fb)
const amber = paint('prism', 0xffdfab)
const blown = paint('glass', 0xfff5ce)
const wax = tone(ivory, 1.12)
const arms = 8

/** A little brass link, a cut octagon and a faceted pear. */
function pendant(m: Workshop, [x, y, z]: P, length: number) {
  const w = .167 * length
  m.rod(gilt, [x, y, z], [x, y - .34 * length, z], .0017, .0017, 5)
  m.bead(crystal, [x, y - .16 * length, z], w * .69, 8, 3)
  m.at([x, y - .29 * length, z], front, () => m.hoop(brass, [0, 0, 0], w * .27, .0011, 8, 4))
  // Alternate the cuts around the girdle. These are actual planes, so each
  // facet picks up a different part of the environment as the camera moves.
  const cuts = [[1, 0], [.87, .81], [.81, 1], [.74, .99], [.61, .77], [.42, .34], [.316, 0]]
  m.patch(crystal, 10, cuts.length - 1, (u, _v, _i, j) => {
    const [drop, radius] = cuts[j], a = tau * u + .29 * (j % 2)
    return [x + w * radius * sin(a), y - length * drop, z + w * .77 * radius * cos(a),
      .95 + .25 * cos(4 * a + j)]
  }, true)
}

function swag(m: Workshop, from: P, to: P, drop: number, count: number, radius: number) {
  const points = sequence<P>(count + 1, i => {
    const t = i / count
    return [
      mix(from[0], to[0], t), mix(from[1], to[1], t) - 4 * drop * t * (1 - t), mix(from[2], to[2], t),
    ]
  })
  m.tube(brass, points, .0015, 4)
  for (let j = 1; j < count; j++) {
    const r = radius * (1 - .24 * Math.abs(2 * j / count - 1))
    m.turn(j % 5 ? crystal : amber, points[j], [
      [-r * 1.15, 0], [-r * .21, r], [r * .22, r, 1.21], [r * 1.15, 0],
    ], 6, 1, false)
  }
  return points[Math.floor(count / 2)]
}

function chandelierCore(m: Workshop) {
  m.turn(gilt, [0, 0, 0], [
    [-.102, .021], [-.09, .036], [-.078, .038], [-.068, .028], [-.054, .046],
    [-.038, .095], [-.026, .111], [-.014, .112], [-.01, .122], [0, .122],
  ], 40)
  m.hoop(bronze, [0, -.026, 0], .111, .004, 40)
  m.flutes(brass, [0, 0, 0], 16, [
    [-.054, .046, 0], [-.044, .088, .008], [-.034, .107, .006], [-.026, .111, 0],
  ])
  for (let i = 0; i < 4; i++) {
    m.at([0, -.119 - .039 * i, 0], [0, i * pi / 2, 0], () =>
      m.at([0, 0, 0], [pi / 2, 0, 0], () => m.outline(brass, [0, 0, 0], ring(.018, 12, .029), .005, 6)))
  }
  m.turn(brass, [0, 0, 0], [
    [-.994, .024], [-.975, .047], [-.947, .032], [-.912, .048], [-.86, .099],
    [-.823, .141], [-.793, .155], [-.78, .153], [-.764, .136], [-.73, .131],
    [-.71, .147], [-.692, .145], [-.683, .098], [-.656, .086], [-.638, .059],
    [-.61, .051], [-.565, .036], [-.431, .031], [-.385, .049], [-.36, .101],
    [-.34, .112], [-.327, .061], [-.298, .046], [-.284, .027], [-.252, .022],
  ], 40)
  m.flutes(gilt, [0, 0, 0], 16, [
    [-.921, .045, 0], [-.891, .077, .007], [-.849, .121, .012], [-.822, .145, 0],
  ], .236)
  for (const [y, r] of [[-.97, .045], [-.819, .144], [-.791, .154], [-.7, .146], [-.346, .112]]) {
    m.hoop(gilt, [0, y, 0], r, .006, 24, 6)
  }
  m.turn(crystal, [0, 0, 0], [
    [-.626, .048], [-.578, .091], [-.531, .081], [-.446, .051], [-.399, .042],
  ], 12)
  m.hoop(gilt, [0, -.571, 0], .089, .004, 16)
  pendant(m, [0, -.985, 0], .165)
}

function branch(m: Workshop) {
  const tip = .638
  // Double S-scroll with a gilt ridge on the upper edge.
  const curve: P[] = [[0, -.739, .1], [0, -.686, .248], [0, -.775, .376],
    [0, -.805, .55], [0, -.773, .618], [0, -.692, tip]]
  m.tube(brass, curve, [.026, .019, .014, .014, .013, .02], 12, 29)
  m.tube(gilt, curve.map(([x, y, z]) => [x + .011, y + .009, z]), .0045, 6, 29)
  m.tube(gilt, [[0, -.799, .514], [0, -.734, .42], [0, -.656, .46], [0, -.68, .51],
    [0, -.716, .485]], [.013, .01, .009, .007, .012], 7, 14)
  m.tube(gilt, [[0, -.348, .08], [0, -.286, .17], [0, -.322, .21], [0, -.348, .191]],
    [.012, .011, .008, .006], 6, 11)
  m.bead(gilt, [0, -.345, .191], .012, 6)
  pendant(m, [0, -.352, .194], .119)
  const collar: P = [0, -.688, tip]
  m.turn(gilt, collar, [
    [-.026, .022], [-.016, .029], [-.004, .03], [.012, .052],
    [.02, .081], [.029, .083], [.038, .068], [.042, .026], [.076, .026],
  ], 24)
  m.hoop(brass, [0, -.661, tip], .081, .004, 24)
  m.flutes(brass, collar, 10, [
    [.039, .034, 0], [.048, .033, .005], [.064, .032, .005], [.076, .027, 0],
  ])
  m.turn(wax, collar, [[.067, .021], [.184, .021], [.191, .022], [.2, .018]], 18)
  m.hoop(gilt, [0, -.492, tip], .019, .002, 16)
  m.turn(blown, collar, [
    [.198, .012], [.216, .024], [.231, .025], [.248, .018], [.265, .009], [.28, 0],
  ], 14)
  m.turn(lit, collar, [[.198, .009], [.22, .018], [.237, .015], [.26, .006], [.274, 0]], 12)
  for (const s of signs) pendant(m, [s * .063, -.667, tip + .029], .134)
  pendant(m, [0, -.788, .556], .136)
  // Three tiers of individually cut prisms: canopy, arm-to-arm festoons,
  // and the rounded basket embracing the lower finial.
  swag(m, [0, -.319, .201], [0, -.665, tip - .06], .097, 17, .014)
  const next = tau / arms
  const middle = swag(m, [0, -.672, tip], [tip * sin(next), -.672, tip * cos(next)], .114, 14, .014)
  pendant(m, middle, .103)
  swag(m, [0, -.8, .495], [0, -.972, .04], .055, 15, .018)
}

export function chandelier() {
  return model('Eight-light cut crystal chandelier', m => {
    chandelierCore(m)
    radial(arms, angle => m.at([0, 0, 0], [0, angle, 0], () => branch(m)))
  })
}
