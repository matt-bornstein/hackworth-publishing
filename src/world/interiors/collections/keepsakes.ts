import { brass, bronze, ebony, gilt, ivory, mahogany, paint, rosewood, satinwood, silver, walnut } from '../../../furniture/finishes'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { paper } from '../curios'
import { copper, enamel, flat, iron, leaf, moulding, print, velvet } from '../studio'
import { bow, claret, consoleTable, cream, hide, pedestal } from './shop'

const { sin, cos } = Math

export function ballCase(m: Workshop) {
  pedestal(m, .765, .311)
  paper(m, [-.023, .767, .016], print.tribune, -.16, .312, .403)
  m.turn(rosewood, [0, .774, 0], [[0, .186], [.032, .202], [.044, .184], [.054, .17]], 32)
  m.hoop(gilt, [0, .806, 0], .199, .004, 32)
  m.turn(brass, [0, .827, 0], [[0, .113], [.017, .102], [.029, .062], [.054, .036]], 24)
  m.turn(claret, [0, .879, 0], [[0, .066], [.032, .054]], 24)
  m.turn(paint('glass', 0xc2e4e3), [0, .824, 0], [
    [0, .163], [.027, .154], [.167, .154], [.214, .141], [.266, .104], [.292, .048], [.309, 0],
  ], 40, 1, false)
  m.bead(gilt, [0, 1.135, 0], [.029, .035, .029], 14, 6)
  m.at([0, .956, 0], [.192, .382, .219], () => {
    m.bead(ivory, [0, 0, 0], .055, 32, 16)
    const seam = (t: number, b: number): P => {
      const a = .701 * cos(2 * t) + b
      return [.0552 * sin(t) * cos(a), .0552 * sin(a), .0552 * cos(t) * cos(a)]
    }
    m.tube(hide, sequence(72, i => seam(tau * i / 72, 0)), .00091, 5, 0, true)
    radial(48, a => {
      for (const s of signs) m.rod(claret, seam(a, 0), seam(a + .041, s * .086), .0008, .0006, 4)
    })
  })
  m.block(mahogany, [0, .819, .189], [.201, .071, .029], .006)
}

export function tickerWaste(m: Workshop) {
  m.turn(bronze, [0, 0, 0], [[0, .144], [.034, .155], [.046, .151]], 28)
  for (const i of [0, 1, 2, 3]) m.hoop(brass, [0, .034 + i * .138, 0], .154 + i * .021, .006, 32)
  for (const s of signs) radial(22, a => {
    m.tube(iron, sequence(9, i => {
      const t = a + i * s * .124
      return [(.151 + .008 * i) * sin(t), .033 + i * .052, (.151 + .008 * i) * cos(t)]
    }), .0033, 5)
  })
  for (let i = 0; i < 23; i++) {
    const r = .109 * sin(i * .21), y = .102 + .0162 * i
    m.at([r * sin(i * 2.4), y, r * cos(i * 2.4)], [i * 1.319, i, i * .157], () =>
      m.block(i % 4 ? cream : flat(0xc7a974), [0, 0, 0], [.169, .081, .124], .024, .042))
  }
  for (const k of signs) m.patch(ivory, 2, 66, (u, v) => {
    const t = v * 7 * pi
    return [.029 + u * .042 + .062 * sin(t), .506 - .493 * v + .115 * sin(v * pi) + k * .0009,
      .063 + .224 * Math.min(1, v * 4) + .054 * cos(t)]
  }, false, k < 0)
}

export function specimens(m: Workshop) {
  consoleTable(m, .946, .46, .796, rosewood)
  m.block(walnut, [0, .812, .127], [.812, .031, .071], .005)
  for (const k of signs) m.rod(brass, [.31 * k, .799, -.179], [.31 * k, 1.204, -.034], .008)
  m.at([0, .831, .119], [-.36, 0, 0], () => {
    m.block(mahogany, [0, .278, 0], [.818, .566, .052], .008)
    m.block(cream, [0, .281, .027], [.749, .497, .009])
    moulding(m, brass, [0, .28, .03], .751, .518, .019, true)
    for (let j = 0; j < 2; j++) for (let i = -1; i <= 1; i++) {
      const body = enamel([0x406f90, 0xbb7331, 0x456a5e, 0x972c29, 0x284666, 0x887142][j * 3 + i + 1])
      m.at([i * .238, .187 + j * .231, .051], [0, 0, sin(i + j) * .241], () => {
        m.bead(ebony, [0, 0, 0], [.007, .051, .009], 10, 6)
        for (const s of signs) {
          m.at([s * .044, .021, 0], [0, 0, s * .749], () => {
            m.bead(ebony, [0, 0, 0], [.061, .036, .007], 14, 6)
            m.bead(body, [0, 0, .003], [.056, .031, .006], 14, 6)
            m.bead(ivory, [.034 * s, .008, .008], [.009, .009, .004])
          })
          m.bead(body, [.027 * s, -.032, 0], [.031, .036, .008], 12)
          m.rod(iron, [0, .031, 0], [.016 * s, .069, 0], .001)
        }
      })
      m.block(satinwood, [i * .238, .091 + j * .231, .033], [.076, .019, .004])
    }
    m.block(paint('glass'), [0, .281, .074], [.786, .534, .006])
  })
}

export function stereoscope(m: Workshop) {
  pedestal(m, .747, .332, walnut)
  for (let i = 0; i < 4; i++) paper(m, [-.197, .749 + .008 * i, -.01], print.bridge, -.214 + i * .13, .138, .099)
  m.rod(bronze, [.036, .75, .089], [.036, .984, .089], .013)
  m.turn(mahogany, [.036, .748, .089], [[0, .082], [.016, .09], [.037, .031], [.136, .023]], 18)
  m.at([.036, .929, .011], [.21, .246, 0], () => {
    m.block(walnut, [0, 0, -.033], [.041, .033, .434], .006)
    m.block(rosewood, [0, .08, -.206], [.289, .176, .023], .006)
    m.block(mahogany, [0, .071, .134], [.241, .164, .101], .026, .033)
    for (const s of signs) {
      leaf(m, print.bridge, [.069 * s, .081, -.193], .131, .131)
      m.at([s * .052, .078, .173], front, () => {
        m.disc(brass, [0, .018, 0], .047, .039)
        m.disc(ebony, [0, .049, 0], .044, .036)
        m.hoop(silver, [0, .07, 0], .037, .003)
        m.bead(paint('metal', 0x374451), [0, .067, 0], [.034, .008, .034], 14, 6)
      })
    }
  })
}

export function corsage(m: Workshop, bridal: boolean) {
  const ribbon = velvet(bridal ? 0xd58e89 : 0x744368)
  m.turn(satinwood, [0, 0, 0], [[0, .132], [.037, .149], [.227, .209], [.268, .226], [.273, .21], [.177, .161]], 32)
  for (let j = 0; j < 9; j++) m.hoop(j % 2 ? hide : satinwood, [0, .046 + j * .026, 0], .153 + .0088 * j, .008, 30)
  m.tube(satinwood, sequence(31, j => [.207 * cos(pi * j / 30), .265 + .414 * sin(pi * j / 30), 0]), .015, 9)
  for (let i = 0; i < 21; i++) {
    const a = i * 2.4, r = .053 * Math.sqrt(i)
    const x = r * cos(a), z = r * sin(a), y = .497 - r * .61 + .019 * cos(i)
    m.rod(flat(0x345335), [.308 * x, .194, .308 * z], [x, y, z], .005)
    m.at([x, y, z], [z * 3 + .34, a, -x * 3], () => {
      radial(7, b => {
        m.at([0, 0, 0], [.55, b, 0], () => m.bead(
          bridal ? ivory : i % 3 ? claret : ribbon, [0, 0, .034], [.021, .009, .034], 8, 4))
      })
      m.bead(bridal ? satinwood : claret, [0, .009, 0], .023, 8)
      m.bead(enamel(0x446539), [.045, -.054, 0], [.063, .013, .027], 12)
    })
  }
  bow(m, [0, .221, .211], .152, ribbon)
}

export function coal(m: Workshop) {
  m.turn(iron, [0, 0, 0], [[0, .146], [.041, .159], [.049, .124], [.244, .181]], 30)
  m.patch(iron, 36, 8, (u, v) => {
    const a = tau * u, r = .18 + .024 * v
    return [r * sin(a), .225 + (.176 + .097 * sin(a)) * v, r * cos(a)]
  }, true)
  m.tube(copper, sequence(36, i => {
    const a = tau * i / 36
    return [.204 * sin(a), .401 + .097 * sin(a), .204 * cos(a)]
  }), .008, 7, 0, true)
  for (let i = 0; i < 18; i++) {
    const a = i * 2.4, r = .032 * Math.sqrt(i)
    m.at([r * cos(a), .361 + .047 * sin(i) + .051 * cos(a), r * sin(a)], [i, .32 * i, a], () =>
      m.block(i % 3 ? ebony : iron, [0, 0, 0], [.101, .083, .087], .012))
  }
  m.tube(iron, sequence(28, i => [0, .325 + .297 * sin(pi * i / 27), .199 * cos(pi * i / 27)]), .008, 7)
  m.rod(walnut, [0, .615, -.071], [0, .615, .071], .021)
}
