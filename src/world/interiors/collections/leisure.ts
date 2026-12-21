import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, satinwood, walnut, type Paint } from '../../../furniture/finishes'
import { rosette, screw } from '../../../furniture/ornament'
import { front, oval, radial, ring, signs, tau, type Workshop } from '../../../furniture/workshop'
import { copper, enamel, fabric, flat, iron, leaf, moulding } from '../studio'
import { cream, half, hide, pedestal } from './shop'

const { sin, cos } = Math

export function songbird(m: Workshop) {
  const sage = enamel(0x498379)
  m.turn(sage, [0, 0, 0], [
    [0, .196], [.029, .217], [.05, .182], [.079, .099], [.111, .047],
    [.232, .029], [.719, .024], [.81, .049], [.847, .122], [.912, .216], [.968, .224],
  ], 32)
  for (const [y, r] of [[.031, .214], [.814, .064], [.911, .217], [.969, .218]]) m.hoop(brass, [0, y, 0], r, .007, 36)
  const arc: [number, number][] = [[.965, .206], [1.398, .206], [1.475, .193], [1.56, .129], [1.606, .035]]
  radial(32, (a, i) => {
    m.tube(i % 8 ? brass : gilt, arc.map(([y, r]) => [r * sin(a), y, r * cos(a)]),
      i % 8 ? .0029 : .005, 6, 12)
  })
  for (const [y, r] of [[.99, .206], [1.051, .206], [1.395, .206], [1.474, .193], [1.562, .127]]) {
    m.hoop(brass, [0, y, 0], r, .004, 40)
  }
  m.turn(gilt, [0, 1.596, 0], [[0, .06], [.016, .067], [.034, .021], [.047, .016]], 20)
  m.at([0, 1.682, 0], front, () => m.hoop(brass, [0, 0, 0], .041, .005))
  m.rod(brass, [0, 1.617, 0], [0, 1.412, 0], .004)
  m.at([0, 1.297, 0], front, () => m.hoop(gilt, [0, 0, 0], .117, .003))
  m.rod(satinwood, [-.126, 1.187, 0], [.126, 1.187, 0], .008)
  m.turn(ivory, [.147, 1.003, .03], [[0, .031], [.063, .051], [.064, .046], [.027, .032]], 16)
  const yellow = flat(0xffcf4e)
  m.bead(yellow, [0, 1.249, 0], [.062, .045, .04], 20, 8)
  m.bead(yellow, [.044, 1.282, 0], .035, 16, 8)
  m.rod(copper, [.074, 1.28, 0], [.101, 1.277, 0], .011, .0008)
  m.tube(yellow, [[-.024, 1.246, 0], [-.072, 1.228, 0], [-.129, 1.224, -.013]], [.021, .012, .003])
  for (const s of signs) {
    m.bead(ebony, [.057, 1.288, .031 * s], .0046)
    m.bead(flat(0xe29b21), [-.012, 1.248, .031 * s], [.046, .021, .009], 14)
    m.rod(brass, [.01 * s, 1.232, 0], [.01 * s, 1.186, 0], .0028)
  }
}

export function rack(m: Workshop, titles: number[]) {
  for (const k of signs) {
    m.at([0, .299, k * .033], [.431 * k, 0, 0], () => {
      for (const x of signs) m.block(mahogany, [.312 * x, 0, 0], [.035, .641, .041], .007)
      m.block(rosewood, [0, .118, 0], [.633, .104, .037], .006)
      m.rod(brass, [-.324, .212, 0], [.324, .212, 0], .013)
      for (let i = -4; i <= 4; i++) m.rod(brass, [i * .063, -.073, 0], [i * .063, .104, 0], .004)
    })
    m.at([.331 * k, .253, 0], [0, half * k, 0], () => rosette(m, [0, 0, 0], .036))
  }
  m.block(hide, [0, .238, 0], [.628, .038, .139], .009)
  titles.forEach((id, i) => {
    const a = (i - 1) * .243
    m.at([(i - 1) * .148, .443, .031 * (i - 1)], [.121 * i, .05, -a], () => {
      m.block(ivory, [0, 0, 0], [.246, .386, .015], .003)
      leaf(m, id, [0, 0, .008], .24, .381)
      for (const s of signs) m.rod(satinwood, [.12 * s, -.198, .007], [.12 * s, .191, .007], .003)
    })
  })
}

export function tennis(m: Workshop) {
  const cloth = fabric(0xd1af77)
  m.turn(hide, [0, 0, 0], [[0, .199], [.035, .203], [.378, .219], [.398, .214], [.397, .193], [.18, .174]], 30, .778)
  for (const y of [.053, .313, .379]) m.outline(cream, [0, y, 0], ring(.204 + .024 * y, 36, .159 + .012 * y), .005)
  for (const s of signs) {
    m.at([s * .047, .041, .033 * s], [0, .23 * s, -.229 * s], () => {
      m.rod(satinwood, [0, 0, 0], [0, .544, 0], .021, .015)
      m.disc(enamel(0x9b5532), [0, .228, 0], .024, .209, 14)
      for (const k of signs) {
        m.tube(walnut, [[0, .417, 0], [0, .505, 0], [.032 * k, .589, 0], [.092 * k, .663, 0]],
          [.019, .016, .012, .012], 9, 10)
      }
      m.at([0, .804, 0], front, () => {
        m.outline(satinwood, [0, 0, 0], ring(.128, 44, .179), .014, 8)
        m.outline(mahogany, [0, .012, 0], ring(.128, 44, .179), .0029)
        for (let i = -8; i <= 8; i++) {
          const t = i / 9, d = Math.sqrt(1 - t * t)
          m.rod(cream, [-.128 * d, 0, .179 * t], [.128 * d, 0, .179 * t], .00135, .00135, 4)
          m.rod(cream, [.128 * t, .001, -.179 * d], [.128 * t, .001, .179 * d], .00135, .00135, 4)
        }
      })
    })
  }
  for (let j = 0; j < 13; j++) {
    const a = tau * j / 13
    m.bead(j % 2 ? ivory : cloth, [.156 * sin(a), .381 + .026 * cos(5 * a), .113 * cos(a)], .035, 12, 6)
  }
  m.bead(ivory, [.224, .043, .167], .035, 16, 8)
  m.bead(cream, [.313, .043, .123], .035, 16, 8)
}

/** Separate tuning condensers and valves on an early battery wireless,
 * with a polygonal loop aerial and a detachable horn loudspeaker. */
export function wireless(m: Workshop) {
  const h = .793
  for (const x of signs) for (const z of signs) {
    m.turn(mahogany, [x * .414, 0, z * .176], [
      [0, .023], [.048, .034], [.09, .022], [.55, .037], [.577, .048], [.61, .031], [.71, .042],
    ], 14)
  }
  m.block(rosewood, [0, .137, 0], [.902, .04, .424], .008)
  m.block(mahogany, [0, .69, 0], [.99, .181, .483], .014)
  m.block(walnut, [0, h - .017, 0], [1.043, .034, .538], .006)
  m.block(rosewood, [0, h + .144, 0], [.955, .292, .434], .019, .034)
  m.block(ebony, [0, h + .145, .222], [.896, .235, .018], .008)
  moulding(m, brass, [0, h + .145, .231], .852, .19, .01)
  for (let i = -1; i <= 1; i++) {
    m.at([i * .225, .942, .23], front, () => {
      m.disc(brass, [0, .006, 0], .078, .013, 36)
      m.disc(ebony, [0, .017, 0], .069, .013, 36)
      radial(36, (a, j) => {
        const r = j % 3 ? .057 : .048
        m.rod(ivory, [r * sin(a), .024, r * cos(a)], [.065 * sin(a), .024, .065 * cos(a)], .0011, .0011, 4)
      })
      m.flutes(ebony, [0, 0, 0], 15, [[.02, .034, 0], [.028, .036, .002], [.053, .034, .002], [.058, .028, 0]])
      m.disc(iron, [0, .056, 0], .028, .005)
      screw(m, [0, .059, 0], .007)
    })
  }
  for (const s of signs) {
    for (const y of [.89, .95, 1.01]) m.bead(y === .95 ? ivory : bronze, [.375 * s, y, .237], .018)
    m.bead(brass, [s * .317, .696, .256], [.021, .019, .028])
  }
  m.at([-.207, 1.09, -.044], [0, -.13, 0], () => {
    m.rod(walnut, [0, -.01, 0], [0, .756, 0], .016)
    m.rod(walnut, [-.328, .418, 0], [.328, .418, 0], .016)
    m.at([0, .42, 0], front, () => {
      for (let j = 0; j < 8; j++) m.outline(copper, [0, j * .006, 0], ring(.298 + j * .006, 4), .0026)
      m.disc(gilt, [0, .041, 0], .041, .019, 12)
    })
  })
  m.turn(ebony, [.249, 1.077, 0], [[0, .111], [.033, .109], [.059, .082], [.084, .033]], 22)
  m.tube(ebony, [[.247, 1.139, 0], [.261, 1.274, -.119], [.251, 1.364, -.159],
    [.235, 1.417, -.138], [.223, 1.434, -.092]], [.031, .025, .023, .023, .029], 14, 22)
  m.at([.223, 1.434, -.092], [1.284, .053, 0], () => {
    m.turn(ebony, [0, 0, 0], [
      [0, .031], [.08, .047], [.145, .091], [.193, .16], [.214, .215], [.216, .212],
      [.191, .146], [.137, .076], [.083, .041], [0, .023],
    ], 44, 1, false)
    m.hoop(brass, [0, .216, 0], .214, .006, 48)
    m.disc(iron, [0, .01, 0], .028, .007)
  })
  m.block(ebony, [0, .286, 0], [.33, .264, .212], .022)
  for (const s of signs) {
    m.disc(copper, [.106 * s, .433, 0], .019, .042)
    m.tube(iron, [[.106 * s, .453, 0], [.192 * s, .471, -.16], [.279 * s, .392, -.183], [.304 * s, .633, -.19]], .005, 6, 13)
  }
}

function chessman(m: Workshop, p: Paint, type: string, x: number, z: number) {
  const h = type === 'p' ? .066 : type === 'K' ? .116 : .091
  const y = .814
  m.turn(p, [x, y, z], [
    [0, .024], [.005, .026], [.011, .025], [.015, .018], [.021, .019],
    [h * .54, .009], [h * .64, .015], [h * .71, .011],
  ], 12)
  if (type === 'R') {
    m.disc(p, [x, y + .071, z], .022, .02, 12)
    radial(5, a => m.block(p, [x + .016 * sin(a), y + .087, z + .016 * cos(a)], [.01, .013, .012]))
  } else if (type === 'N') {
    m.tube(p, [[x, y + .049, z], [x, y + .076, z - .004], [x, y + .086, z + .014], [x, y + .068, z + .029]],
      [.014, .009, .008, .008], 9, 9)
    for (const k of signs) m.rod(p, [x + k * .006, y + .084, z], [x + k * .007, y + .1, z], .005, .0004)
  } else {
    m.bead(p, [x, y + .82 * h, z], [.015, .017, .015], 10, 6)
    if (type === 'Q' || type === 'K') m.hoop(gilt, [x, y + .86 * h, z], .016, .003, 14)
    if (type === 'K') {
      m.rod(p, [x, y + .106, z], [x, y + .13, z], .003)
      m.rod(p, [x - .011, y + .121, z], [x + .011, y + .121, z], .003)
    }
  }
}

export function chess(m: Workshop) {
  pedestal(m, .773, .431)
  m.block(walnut, [0, .792, 0], [.6, .038, .6], .006, .016)
  m.outline(gilt, [0, .811, 0], oval(.554, .554, .008), .0027)
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    m.block((i + j) % 2 ? satinwood : ebony, [(i - 3.5) * .067, .812, (j - 3.5) * .067], [.0668, .003, .0668])
  }
  const position = ['R B K  R', 'pp  p pp', '  N     ', '   p    ', '    pQ  ', '     N  ', 'pp p p p', 'R B  KR ']
  for (const [j, rank] of position.entries()) {
    for (const [i, man] of [...rank].entries()) {
      if (man !== ' ') chessman(m, j < 4 ? rosewood : enamel(0xffe7bc), man, (i - 3.5) * .067, (j - 3.5) * .067)
    }
  }
}

export function boater(m: Workshop) {
  const stripe = fabric(0x2c4164)
  m.turn(satinwood, [0, 0, 0], [
    [0, .083], [.009, .179], [.018, .184], [.023, .111], [.112, .11], [.12, .103],
  ], 36, 1.12)
  m.turn(stripe, [0, 0, 0], [[.023, .113], [.066, .112]], 36, 1.12, false)
  m.turn(cream, [0, 0, 0], [[.036, .114], [.042, .114]], 36, 1.12, false)
  for (const s of signs) m.bead(stripe, [.038 * s, .044, .123], [.043, .019, .011])
}

export function regatta(m: Workshop) {
  const navy = enamel(0x233e66)
  m.block(mahogany, [0, .062, 0], [.789, .124, .303], .011, .052)
  m.block(brass, [0, .12, 0], [.758, .016, .277], .003, .031)
  for (const k of signs) {
    m.at([.191 * k, .07, -.059 * k], [0, 0, .24 * k], () => {
      m.rod(satinwood, [0, 0, 0], [0, 1.774, 0], .022, .028, 14)
      for (const y of [.167, .528, 1.569]) m.disc(hide, [0, y, 0], .03, .099, 14)
      m.turn(navy, [0, 1.661, 0], [[0, .029], [.113, .075], [.388, .111], [.62, .107], [.663, .094]], 26, .176)
      for (const y of [2.091, 2.213]) m.turn(ivory, [0, y, 0], [[0, .112], [.055, .112]], 26, .19, false)
    })
  }
  m.rod(brass, [0, .124, .087], [0, 1.042, .087], .018)
  m.at([0, 1.04, .087], [0, 0, 0], () => boater(m))
}
