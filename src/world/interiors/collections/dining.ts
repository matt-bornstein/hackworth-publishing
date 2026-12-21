import { brass, bronze, ebony, gilt, ivory, mahogany, paint, rosewood, satinwood, silver, walnut } from '../../../furniture/finishes'
import { shell } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { trolley } from '../curios'
import { plate } from '../service'
import { copper, darkWood, enamel, fabric, flat, iron, moulding, print, velvet } from '../studio'
import { chess, rack, regatta, wireless } from './leisure'
import { claret, consoleTable, cream, floor, half, hide, pedestal, plaque } from './shop'
import { harp, score } from './suites'
import { vanityStool } from './wardrobe'

const { sin, cos } = Math

export function billiards(m: Workshop) {
  const baize = fabric(0x1b7756)
  for (const k of signs) for (const s of signs) {
    const pos: P = [.848 * k, 0, .414 * s]
    m.turn(rosewood, pos, [
      [0, .087], [.013, .106], [.063, .106], [.094, .068], [.147, .106], [.21, .069],
      [.28, .087], [.49, .104], [.54, .116], [.593, .098], [.66, .12],
    ], 24)
    m.flutes(mahogany, pos, 13, [[.214, .071, 0], [.26, .091, .007], [.47, .109, .009], [.491, .108, 0]])
    m.hoop(brass, [pos[0], .079, pos[2]], .086, .009, 24)
  }
  m.block(mahogany, [0, .656, 0], [2.062, .211, 1.06], .027, .094)
  m.block(rosewood, [0, .737, 0], [2.172, .095, 1.206], .013, .078)
  m.block(baize, [0, .785, 0], [2.079, .013, 1.1], .005, .026)
  m.outline(brass, [0, .706, 0], oval(2.163, 1.209, .079), .005)
  for (const k of signs) {
    m.block(rosewood, [1.029 * k, .793, 0], [.113, .082, .994], .013)
    m.block(baize, [.964 * k, .811, 0], [.038, .051, .989], .009)
    for (const s of signs) {
      m.block(rosewood, [.502 * k, .793, .541 * s], [.906, .082, .133], .012)
      m.block(baize, [.502 * k, .811, .473 * s], [.906, .055, .036], .006)
      for (const x of [.231, .496, .758]) m.disc(ivory, [k * x, .835, .54 * s], .012, .002, 10)
    }
    for (const col of [-1, 0, 1]) {
      const x = col * .991, z = .516 * k
      m.disc(ebony, [x, .836, z], .057, .001, 24)
      m.hoop(hide, [x, .836, z], .062, .009, 24)
      for (const hand of signs) for (let i = 0; i < 6; i++) {
        m.tube(cream, sequence(8, j => {
          const a = i * tau / 6 + hand * j * .331
          return [x + .057 * cos(a), .814 - .031 * j, .59 * k + .068 * sin(a)]
        }), .0024, 4)
      }
    }
  }
  const balls = [0xffefda, 0x8e171f, 0xe7a525, 0x222223, 0x376498, 0x85387a, 0xe06b22, 0x1d503b]
  for (let i = 0; i < 13; i++) {
    const x = .704 * sin(i * 1.76), z = .264 * cos(i * 3.81)
    const col = enamel(balls[i % balls.length])
    m.bead(i >= 8 ? ivory : col, [x, .823, z], .032, 16, 10)
    if (i >= 8) m.turn(col, [x, .823, z], [[-.014, .029], [0, .0326], [.014, .029]], 16, 1, false)
    if (i) m.disc(ivory, [x, .854, z], .0085, .001, 12)
  }
  m.rod(satinwood, [-.947, .849, .317], [.877, .843, .457], .016, .006, 12)
  m.rod(ebony, [-.947, .849, .317], [-.422, .848, .357], .017, .014, 10)
  m.block(flat(0x4f89a6), [.183, .85, .536], [.031, .032, .031], .003)
}

export function register(m: Workshop) {
  consoleTable(m, 1.236, .646, .881)
  m.block(mahogany, [0, .974, 0], [.808, .187, .568], .027)
  moulding(m, brass, [0, .979, .287], .718, .108, .022)
  m.rod(gilt, [-.089, .98, .308], [.089, .98, .308], .014)
  for (const s of signs) {
    m.bead(brass, [.097 * s, .979, .301], .022)
    m.block(brass, [.37 * s, 1.146, -.083], [.062, .242, .391], .024)
    m.at([.37 * s, 1.234, -.129], [0, 0, -half], () => {
      m.disc(gilt, [0, 0, 0], .139, .087, 32)
      m.hoop(bronze, [0, .046 * s, 0], .094, .014)
    })
  }
  m.block(brass, [0, 1.213, -.143], [.712, .354, .26], .061, .056)
  m.block(ebony, [0, 1.422, -.164], [.647, .164, .132], .021)
  m.block(gilt, [0, 1.513, -.164], [.682, .036, .162], .01)
  m.at([0, 1.239, -.011], front, () => m.outline(rosewood, [0, 0, 0], oval(.649, .158, .067), .013))
  for (let i = -3; i <= 3; i++) {
    m.block(ivory, [i * .078, 1.435, -.096], [.062, .089, .012], .003)
    m.at([i * .078, 1.435, -.089], front, () => {
      if (i === 1) m.rod(iron, [0, .004, -.024], [0, .004, .023], .003)
      else m.outline(iron, [0, .002, 0], oval(.029, .058, .014), .004)
    })
  }
  m.at([0, 1.115, .114], [.32, 0, 0], () => {
    m.block(bronze, [0, 0, 0], [.69, .048, .241], .01)
    for (let i = -5; i <= 5; i++) for (let j = -1; j <= 1; j++) {
      const x = i * .056, z = j * .069
      m.disc(brass, [x, .043, z], .005, .039, 8)
      m.disc(i % 3 ? ebony : claret, [x, .065, z], .023, .012, 14)
      m.hoop(gilt, [x, .071, z], .021, .0024, 12)
      m.disc(ivory, [x, .071, z], .007, .001, 8)
    }
  })
  m.rod(iron, [.4, 1.22, -.13], [.454, 1.22, -.13], .018)
  m.rod(brass, [.454, 1.22, -.13], [.454, 1.131, .069], .019)
  m.rod(ebony, [.446, 1.131, .069], [.593, 1.131, .069], .024)
  m.rod(brass, [-.417, 1.243, -.132], [-.523, 1.243, -.132], .011)
  m.rod(ivory, [-.451, 1.243, -.132], [-.51, 1.243, -.132], .076, .076, 24)
  m.patch(ivory, 1, 18, (u, v) => [-.511 + .06 * u, 1.313 - .335 * v, -.122 + .421 * v + .071 * sin(6 * v)])
}

export function cellarStock(m: Workshop) {
  for (const k of signs) {
    const h = k < 0 ? .573 : .772, center: P = [.268 * k, 0, -.041 * k]
    m.turn(walnut, center, [[0, .21], [.067, .226], [.5 * h, .254], [h - .061, .229], [h, .208]], 36)
    for (const [y, r] of [[.061, .227], [.5 * h, .254], [h - .06, .228]]) m.disc(iron, [center[0], y, center[2]], r + .005, .036, 32)
    radial(18, a => {
      m.tube(darkWood, [[.21, 0], [.227, .067], [.255, h * .5], [.229, h - .061], [.209, h]].map(([r, y]) =>
        [center[0] + r * sin(a), y, center[2] + r * cos(a)]), .0024, 5)
    })
    m.disc(satinwood, [center[0], h, center[2]], .193, .008, 32)
    m.hoop(iron, [center[0], h, center[2]], .21, .009, 36)
    m.at([center[0], h + .01, center[2]], [0, .085, 0], () => {
      if (k < 0) {
        m.turn(copper, [0, 0, 0], [[0, .103], [.209, .139], [.211, .132], [.01, .097]], 24)
        m.tube(iron, sequence(23, i => [.132 * cos(pi * i / 22), .202 + .122 * sin(pi * i / 22), 0]), .004)
      } else {
        for (const s of signs) for (let i = -1; i <= 1; i++) {
          m.block(satinwood, [s * .161, .095 + .066 * i, 0], [.012, .055, .321])
          m.block(satinwood, [0, .095 + .066 * i, s * .156], [.311, .055, .012])
        }
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
          m.bead(flat((i + j) % 3 ? 0xf38e28 : 0xf5bd43), [i * .094, .163, j * .094], .048, 14, 6)
          m.bead(flat(0x527638), [i * .094 + .014, .212, j * .094], [.021, .005, .013])
        }
      }
    })
  }
}

export function seltzer(m: Workshop) {
  pedestal(m, .701, .282)
  for (let i = -1; i <= 1; i++) {
    const x = .146 * i, z = i === 0 ? -.099 : .061, p = enamel([0x477778, 0x9e7841, 0x37665d][i + 1])
    m.turn(p, [x, .703, z], [[0, .062], [.019, .071], [.21, .07], [.249, .055], [.275, .029]], 24)
    m.turn(silver, [x, .978, z], [[0, .032], [.018, .037], [.037, .028], [.066, .03], [.076, .016]], 16)
    m.tube(silver, [[x, 1.036, z], [x, 1.044, z + .06], [x, 1.033, z + .097]], .009, 8)
    m.rod(bronze, [x, 1.044, z], [x, 1.019, z - .074], .006)
    for (let j = 0; j < 6; j++) m.hoop(silver, [x, .746 + .031 * j, z], .071, .0017)
    radial(12, a => m.rod(silver, [x + .071 * sin(a), .746, z + .071 * cos(a)],
      [x + .071 * sin(a), .9, z + .071 * cos(a)], .0017, .0017, 4))
  }
}

function accordion(m: Workshop) {
  vanityStool(m, velvet(0x62372c))
  m.at([0, .45, 0], [0, -.052, 0], () => {
    for (const s of signs) {
      m.block(enamel(0x822629), [.239 * s, .2, 0], [.143, .389, .234], .017, .034)
      for (const y of [.027, .361]) m.block(silver, [.239 * s, y, .116], [.133, .009, .009])
    }
    for (let i = 0; i < 14; i++) {
      m.at([-.174 + i * .025, .19, 0], [0, 0, -half], () => {
        m.mould(i % 2 ? claret : ebony, [0, 0, 0], [
          [0, oval(.327, .178, .014)], [.012, oval(.361, .223, .016)], [.025, oval(.327, .178, .014)],
        ], false)
        m.outline(ivory, [0, .012, 0], oval(.361, .223, .016), .0025, 4)
      })
    }
    for (let j = 0; j < 17; j++) {
      m.block(ivory, [.241, .047 + j * .018, .121], [.115, .017, .023], .0015)
      if (j % 7 !== 2 && j % 7 !== 6 && j !== 16) m.block(ebony, [.216, .056 + j * .018, .143], [.064, .009, .012], .002)
      for (let i = 0; i < 4; i++) m.bead(ivory, [-.275 + .022 * i, .051 + j * .018, .119], .006, 7)
    }
    m.tube(hide, [[-.27, .363, -.076], [-.131, .49, -.102], [.119, .512, -.121], [.263, .367, -.086]], .016, 8, 18)
  })
}

export function patisserie(m: Workshop) {
  trolley(m)
  const clear = paint('glass', 0xc0e7e1)
  for (const s of signs) {
    for (const k of signs) {
      m.rod(brass, [s * .414, .723, .181 * k], [s * .414, 1.228, k * .181], .012)
      m.bead(gilt, [s * .414, 1.241, k * .181], .019)
    }
    m.block(clear, [0, .972, .179 * s], [.837, .489, .005])
    m.block(clear, [.414 * s, .972, 0], [.005, .492, .358])
  }
  m.block(clear, [0, 1.213, 0], [.847, .009, .367])
  for (let row = 0; row < 2; row++) {
    const h = .752 + row * .219
    m.block(ivory, [0, h - .012, 0], [.833, .024, .343], .008, .024)
    m.outline(gilt, [0, h, 0], oval(.831, .343, .024), .004)
    for (let j = -2; j <= 2; j++) for (const s of signs) {
      const creamPuff = (j + s + row) % 2
      m.at([.154 * j, h, s * .079], [0, j * .211, 0], () => {
        m.turn(flat(0xb37339), [0, 0, 0], [[0, .045], [.013, .057], [.042, .063]], 20)
        m.turn(creamPuff ? ivory : enamel(0x55291f), [0, 0, 0], [[.041, .063], [.05, .062], [.067, .051]], 20)
        radial(8, a => m.bead(creamPuff ? enamel(0xb3293a) : ivory, [.039 * sin(a), .074, .039 * cos(a)], .012))
        m.bead(creamPuff ? ivory : enamel(0x7e242b), [0, .081, 0], .018, 10)
      })
    }
  }
  m.outline(gilt, [0, 1.216, 0], oval(.857, .377, .021), .007)
  m.at([0, 1.206, 0], front, () => shell(m, [0, 0, 0], .149))
  for (const s of signs) for (let i = 0; i < 6; i++) plate(m, [.171 * s, .289 + i * .025, 0], .148, false)
}

export function teaCaddies(m: Workshop) {
  pedestal(m, .846, .346)
  for (let i = -1; i <= 1; i++) {
    const x = i * .188, z = i ? 0 : -.118, h = i ? .241 : .346
    const p = enamel([0x9e4941, 0x27624c, 0x2f5671][i + 1])
    m.turn(p, [x, .851, z], [[0, .075], [.021, .09], [h - .033, .09], [h, .069]], 10)
    for (const y of [.019, .034, h - .06, h - .04]) m.hoop(brass, [x, .851 + y, z], .089, .0034, 10)
    m.turn(gilt, [x, .851 + h, z], [[-.004, .074], [.012, .079], [.029, .028], [.05, .014], [.061, 0]], 20)
    m.at([x, .851 + h / 2, z + .089], front, () => {
      m.disc(ivory, [0, 0, 0], .039, .005, 18)
      m.hoop(brass, [0, .004, 0], .037, .004, 16)
      radial(6, a => m.bead(p, [.022 * sin(a), .004, .022 * cos(a)], .007))
    })
  }
  m.turn(copper, [0, .85, .139], [[0, .041], [.054, .084], [.057, .081], [.031, .058]], 20)
  m.disc(darkWood, [0, .899, .139], .072, .009)
}

function menu(m: Workshop) {
  m.turn(mahogany, [0, 0, 0], [[0, .214], [.044, .212], [.078, .084], [.162, .036], [1.24, .026]], 20)
  m.block(darkWood, [0, 1.273, 0], [.639, .793, .071], .023)
  m.block(enamel(0x293f38), [0, 1.273, .036], [.568, .731, .009], .003)
  moulding(m, gilt, [0, 1.273, .041], .549, .702, .023)
  shell(m, [0, 1.65, .019], .103)
  for (const k of signs) m.bead(gilt, [k * .281, 1.686, .007], .035)
}

export function diningRooms(s: Stage) {
  if (s.id === 'club') {
    floor(s, 'Billiards · unfinished frame, cue and chalk', .224, -2.837, 2.21, 1.341, -.072, billiards)
    floor(s, 'The eight-oared crew · blades and boater', 2.002, -1.326, .841, .629, -.335, regatta)
    floor(s, 'Cabinet wireless tuned to the game', 3.393, .285, 1.079, .57, -.726, wireless)
    floor(s, 'The morning papers', -1.956, 1.24, .741, .484, .284, m => rack(m, [print.post, print.tribune, print.bonds]))
    floor(s, 'The chess corner', 1.49, .951, .891, .891, -.101, chess)
  } else if (s.id === 'cellar') {
    const till = floor(s, 'Embossed brass cash register', .319, -2.819, 1.279, .674, -.088, register)
    plaque(till, 'CASH', .304, [0, 1.239, .003], '#53301c')
    floor(s, 'The accordionist’s stool', 2.687, .326, .735, .54, -.782, accordion)
    floor(s, 'Oak kegs and crate of oranges', -2.052, 1.409, 1.125, .67, .221, cellarStock)
    floor(s, 'Three wire-wrapped siphons', 1.229, 1.088, .599, .59, -.217, seltzer)
    const card = floor(s, 'The lunch board', -1.511, -1.494, .736, .455, .273, menu)
    for (const [i, line] of ['TODAY', 'CORNED BEEF', 'HASH   45¢', 'COFFEE   5¢'].entries())
      plaque(card, line, .446, [0, 1.532 - i * .169, .047], '#293f38')
  } else {
    floor(s, 'A gold concert harp', .186, -2.813, 1.15, .654, -.159, harp)
    floor(s, 'The harpist’s score', 1.157, -2.068, .692, .616, -.244, score)
    floor(s, 'Glazed pastry vitrine and petits fours', 2.704, .337, 1.258, .723, -.582, patisserie)
    floor(s, 'Cloisonné canisters and loose tea', -1.928, -1.225, .738, .738, .162, teaCaddies)
    const board = floor(s, 'Palm Court programme', -1.906, 1.261, .738, .471, .382, menu)
    for (const [i, line] of ['PALM COURT', 'AFTERNOON TEA', 'HARP RECITAL', 'FOUR O’CLOCK'].entries())
      plaque(board, line, .451, [0, 1.53 - i * .169, .047], '#293f38')
  }
}
