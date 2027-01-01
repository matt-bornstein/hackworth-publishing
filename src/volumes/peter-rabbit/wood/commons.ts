import { paint, tone } from '../../../furniture/finishes'
import { front, radial, signs, sequence, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import type { Stage } from '../../../world/stage'
import { half, random } from '../../../world/workshop'
import { ash, brass, draw, flax, frame, granite, impressions, iron, lake, oak, origin, sage, sepia } from './ink'

const { cos, sin, PI } = Math

function pail(m: Detail) {
  radial(17, (a, i) => {
    m.at([.141 * sin(a), .161, .141 * cos(a)], [0, a, 0], () => {
      m.at(origin, [.164, 0, 0], () => {
        m.block(tone(oak, .79 + .28 * sin(i) ** 2), origin, [.049, .322, .019], .004)
      })
    })
  })
  m.disc(oak, [0, .012, 0], .122, .019, 27)
  for (const h of [.05, .277]) {
    const r = .132 + .159 * h
    m.turn(iron, origin, [[h - .018, r - .007], [h - .01, r], [h + .017, r + .002], [h + .019, r - .01]],
      38, 1, false)
    radial(9, a => m.bead(brass, [r * sin(a), h, r * cos(a)], .008))
  }
  m.tube(iron, sequence(31, j => [.178 * cos(PI * j / 30), .27 + .21 * sin(PI * j / 30), 0]), .009, 8)
  m.rod(ash, [-.061, .477, 0], [.061, .477, 0], .021, .021, 12)
}

/** A stone-lined dipping well. The winch rope turns down through the
 * open centre, and the lifting pail hangs by its wooden hand rest. */
function well(s: Stage) {
  const rng = random(188)
  draw(s.fixed, 'The dipping well · winch, pail and slate bonnet', m => {
    const water = paint('satin', 0x44686b)
    m.disc(water, [0, .19, 0], .75, .014, 71)
    for (const r of [.066, .086, .39, .421]) m.hoop(tone(water, 1.8), [0, .196, .083], r, .004, 48)
    for (let j = 0; j <= 5; j++) {
      const cap = j === 5
      radial(19, (a, i) => {
        const angle = a + .163 * (j % 2)
        const p: P = [.869 * sin(angle), .074 + .152 * j, .869 * cos(angle)]
        m.at(p, [0, angle, (rng() - .5) * .051], () => {
          m.block(tone(granite, .78 + .57 * rng()), origin, [.278, cap ? .126 : .156, cap ? .425 : .347], .026, .037)
          if (i % 3 === j % 3) m.bead(tone(granite, .61), [.05, .034, .169], [.055, .013, .008], 11, 5)
        })
      })
    }
    for (const k of signs) {
      m.block(oak, [k * .84, 1.596, 0], [.143, 1.58, .19], .014)
      m.block(ash, [k * .84, 2.22, 0], [.174, .136, 1.82], .013)
      for (const d of signs) {
        m.beam(oak, [k * .84, 1.85, 0], [k * .84, 2.24, d * .661], .086, .074, .011)
        m.beam(ash, [k * .84, 2.23, d * .864], [k * .84, 2.88, 0], .091, .086, .008)
      }
      for (let i = 0; i < 8; i++) for (let j = 0; j < 9; j++) {
        m.at([.274 * (j - 4) + .071 * (i % 2), 2.931 - .096 * i, k * (.061 + .137 * i)], [k * .674, 0, 0], () => {
          m.block(tone(lake, .78 + .38 * rng()), origin, [.269, .031, .228], .008, .026)
        })
      }
      m.rod(iron, [k * .739, 1.67, 0], [k * 1.024, 1.67, 0], .079, .076, 18)
    }
    m.rod(oak, [-1, 1.67, 0], [1, 1.67, 0], .073, .073, 32)
    m.rod(lake, [-1.29, 3.01, 0], [1.29, 3.01, 0], .078, .078, 21)
    m.beam(iron, [1.024, 1.68, 0], [1.024, 1.443, .189], .056, .056, .01)
    m.rod(ash, [1.015, 1.443, .189], [1.254, 1.443, .189], .033, .033, 15)
    m.tube(ash, sequence(181, i => [-.24 + i / 750, 1.67 + .082 * sin(i * tau / 15), .082 * cos(i * tau / 15)]),
      .0096, 9, 0, false, .052)
    m.tube(ash, [[0, 1.67, .082], [0, .952, .082]], .01, 12, 80, false, .052)
    m.at([0, .487, .082], origin, () => pail(m))
  }, [-10.7, 0, -2.32], .56)
  s.block(-10.7, -2.32, 2.53, 2.53)
}

function skep(m: Detail) {
  const straw = paint('satin', 0xffca68)
  const radius = (t: number) => .33 * Math.sqrt(1 - .99 * t ** 2.9)
  const at = (a: number, t: number, d = 0): P => [(radius(t) + d) * sin(a), .63 * t, (radius(t) + d) * cos(a)]
  for (let j = 0; j < 17; j++) {
    const f = j / 17
    m.tube(tone(straw, .74 + .3 * sin(12 * f) ** 2), sequence(48, k => at(tau * k / 48, f)), .021, 7, 0, true)
    for (let n = 0; n < 16; n++) {
      const a = n / 16 * tau + .05 * (j % 2)
      m.tube(ash, [at(a, f, .013), at(a + .022, f + .027, .024), at(a + .024, f + .051, .014)], .0039, 4)
    }
  }
  m.turn(straw, [0, .601, 0], [[-.026, .127], [.021, .092], [.042, .028]], 27)
  m.bead(sepia, [0, .065, .335], [.049, .042, .022], 14, 8)
  m.block(oak, [0, .027, .36], [.169, .023, .131], .004)
  m.at([0, .656, 0], front, () => m.hoop(oak, origin, .046, .014, 26))
}

function honeyBee(m: Detail) {
  m.bead(sepia, [0, 0, -.018], [.026, .026, .043], 15, 7)
  for (const z of [-.033, -.009]) m.at([0, 0, z], front, () => {
    m.disc(paint('satin', 0xffb32b), origin, .0269, .013, 19)
  })
  m.bead(iron, [0, .004, .023], .022, 15, 9)
  for (const k of signs) {
    m.at([.03 * k, .027, -.007], [.44, .55 * k, .49 * k], () => {
      m.bead(flax, origin, [.042, .004, .023], 16, 6)
    })
    m.rod(sepia, [.007 * k, .014, .026], [.027 * k, .031, .064], .0021, .0007)
  }
}

function apiary(s: Stage) {
  const x = 10.88, z = -9.54
  impressions(s.fixed, 'Bound straw skeps', skep, [-1, 0, 1].map(k => frame([x + k, .671, z], .23 * k)))
  draw(s.fixed, 'The bee bench · sloping rain boards and smoker', m => {
    for (const k of signs) {
      for (const j of signs) m.block(oak, [k * 1.37, .309, j * .342], [.098, .631, .102], .011)
      m.block(sage, [k * 1.36, .92, -.422], [.11, 1.843, .104], .009)
      m.beam(ash, [k * 1.36, 1.26, -.42], [k * 1.36, 1.65, .291], .069, .059, .006)
    }
    for (let i = 0; i < 6; i++) {
      m.block(i % 2 ? ash : oak, [0, .628, -.38 + i * .16], [3.14, .083, .154], .009)
      m.at([0, 1.869 - i * .046, -.55 + i * .213], [.193, 0, 0], () => {
        m.block(tone(sage, .78 + .068 * i), origin, [3.36, .046, .218], .011)
      })
    }
    m.block(oak, [-1.87, .21, .06], [.41, .45, .534], .018)
    m.turn(iron, [-1.88, .436, .063], [[0, .13], [.021, .138], [.24, .127], [.255, .14],
      [.274, .14], [.352, .084], [.395, .04]], 25)
    for (const j of [0, 1, 2]) m.hoop(brass, [-1.88, .46 + j * .11, .063], .135, .008)
    m.tube(iron, [[-1.769, .452, .063], [-1.701, .472, .063], [-1.692, .653, .063], [-1.79, .674, .063]],
      .013, 7, 14)
  }, [x, 0, z])
  s.block(x, z, 3.382, 1.32)
  s.block(x - 1.87, z + .06, .495, .606)
  const bees = sequence(7, i => draw(s.live, `Gathering nectar · ${i + 1}`, honeyBee))
  s.script!.details.push(t => bees.forEach((bee, i) => {
    const a = i * 2.17 + t * (.91 + .047 * i), away = .5 - .5 * cos(a)
    bee.position.set(x + (i % 3) - 1 + .76 * away * sin(1.5 * a),
      .754 + .22 * sin(2 * a) + .063 * sin(15 * a), z + .386 + 2.85 * away)
    bee.rotation.set(.29 * sin(a), .8 * sin(a) + half * (1 - Math.tanh(5 * sin(a))), .31 * cos(a))
  }))
}

function cutLog(m: Detail) {
  const rng = random(931)
  m.at(origin, front, () => {
    m.flutes(oak, origin, 15, [[-.489, .14, .019], [-.31, .142, .024],
      [0, .133, .016], [.34, .134, .019], [.49, .138, .022]], .37)
    m.disc(ash, origin, .121, .982, 43)
    for (const side of signs) {
      const y = side * .491
      for (let k = 1; k < 11; k++) {
        m.hoop(tone(k % 2 ? oak : ash, .85), [.013 - k * .0013, y, .005 * sin(k)], k * .011, .0015, 33, 4)
      }
      m.rod(sepia, [.059, y, .039], [.102, y, .041 + .009 * rng()], .0013, .003, 5)
    }
  })
}

function woodpile(s: Stage, x: number, z: number) {
  const rng = random(344)
  const courses = sequence(4, j => sequence(7 - j, i => {
    const dx = (i - 3 + j * .5) * .273
    return frame([x + dx, .138 + .237 * j, z + .12 * (rng() - .5)],
      [0, .061 * (rng() - .5), .21 * i], [.96 + .08 * rng(), 1, .81 + .28 * rng()])
  }))
  impressions(s.fixed, 'Laid-by hazel and ash · growth rings under bark', cutLog, courses.flat())
  s.block(x, z, 2.05, 1.21)
  draw(s.fixed, 'The sawyer’s trestle and bow saw', m => {
    for (const k of signs) for (const d of signs) m.beam(ash, [k * .67, 0, d * .371],
      [k * .67, 1.071, -d * .29], .078, .064, .009)
    for (const d of signs) {
      m.block(oak, [0, .35, d * .216], [1.63, .098, .072], .014)
      for (const k of signs) m.bead(iron, [k * .67, .35, d * .254], .019)
    }
    m.rod(oak, [-.94, .895, 0], [.95, .889, 0], .121, .135, 18)
    m.at([.47, 1.11, 0], [0, half, -.05], () => {
      m.block(iron, [0, -.096, 0], [.89, .046, .008])
      m.block(ash, origin, [.79, .041, .029], .005)
      for (const k of signs) m.rod(ash, [k * .424, -.1, 0], [k * .361, .153, 0], .025)
      m.rod(flax, [-.368, .136, 0], [.374, .134, 0], .004)
      for (let j = 0; j < 54; j++) {
        const x = -.39 + j * .014
        m.beam(iron, [x, -.113, 0], [x + .009, -.127, 0], .0084, .008)
      }
    })
  }, [x + 2.46, 0, z + .43], -.27)
  s.block(x + 2.46, z + .43, 2.08, 1.32)
}

export function commons(s: Stage) {
  well(s)
  apiary(s)
  woodpile(s, -6.88, -11.03)
}
