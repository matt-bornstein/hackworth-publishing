import { brass, bronze, ebony, gilt, ivory, mahogany, paint, rosewood, satinwood, silver, tone, walnut } from '../../../furniture/finishes'
import { front, mix, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { envelope, paper } from '../curios'
import { darkWood, enamel, flat, iron, print, velvet } from '../studio'
import { specimens } from './keepsakes'
import { chess } from './leisure'
import { bow, claret, consoleTable, cream, floor, half, hide, plaque, tripod, wheel } from './shop'

const { sin, cos } = Math
const navy = enamel(0x213247)

/** A builder's half-inch scale schooner on a brass cradle. A pair of
 * different cloth cuts keeps both faces of each billowing sail visible. */
function schooner(m: Workshop, mourning: boolean) {
  consoleTable(m, 1.625, .594, .807)
  m.block(rosewood, [0, .844, 0], [1.321, .074, .389], .014, .034)
  m.outline(gilt, [0, .86, 0], oval(1.318, .383, .034), .006)
  for (const s of signs) m.turn(brass, [s * .336, .879, 0], [[0, .062], [.016, .06], [.049, .029], [.138, .023], [.15, .069]], 16)
  const chine: [number, number, number][] = [
    [.972, .518, .018], [1.006, .583, .075], [1.044, .619, .135], [1.077, .644, .155],
    [1.106, .664, .166], [1.184, .715, .179], [1.208, .73, .18],
  ]
  const hull = (u: number, j: number): P => {
    const [h, a, b] = chine[j], theta = u * tau
    return [a * sin(theta), h + .061 * sin(theta) ** 4, b * cos(theta) * (1 - .37 * sin(theta))]
  }
  m.patch(navy, 56, chine.length - 1, (u, _v, _i, j) => [...hull(u, j), .68 + j * .052], true)
  for (const j of [1, 3, 4, 6]) {
    m.tube(j === 1 ? mahogany : j === 4 ? cream : brass, sequence(56, i => hull(i / 56, j)), .006, 6, 0, true)
  }
  m.patch(satinwood, 56, 1, (u, v) => {
    const [x, y, z] = hull(u, 6)
    return [x * (1 - v), mix(y, 1.208, v), z * (1 - v), 1, x, z]
  }, true)
  for (const k of signs) {
    for (let j = -7; j <= 7; j++) {
      const a = j * .137, x = .698 * sin(a), z = .176 * k * cos(a) * (1 - .37 * sin(a))
      m.bead(gilt, [x, 1.155 + .055 * sin(a) ** 4, z], .012, 8)
      m.bead(ebony, [x, 1.155 + .055 * sin(a) ** 4, z + .005 * k], .009, 8)
    }
  }
  for (const x of [-.339, .087]) {
    m.block(mahogany, [x, 1.251, 0], [.23, .088, .156], .005)
    m.block(ivory, [x, 1.297, 0], [.277, .012, .171], .003)
    for (let j = -1; j <= 1; j++) m.block(navy, [x + .064 * j, 1.26, .079], [.046, .042, .004])
  }
  m.rod(satinwood, [.427, 1.222, 0], [.907, 1.32, 0], .011, .005)
  for (const s of signs) {
    const x = .24 * s, h = s < 0 ? 2.169 : 2.038
    m.rod(walnut, [x, 1.18, 0], [x, h, 0], .014, .007, 12)
    m.disc(rosewood, [x, h - .164, 0], .048, .019, 16)
    m.bead(brass, [x, h, 0], .013)
    m.rod(walnut, [x, 1.332, 0], [x - .425, 1.339, 0], .008)
    m.rod(walnut, [x, h - .194, 0], [x - .197, h - .121, 0], .006)
    for (const edge of signs) {
      for (let j = -2; j <= 2; j++) {
        m.rod(hide, [x + j * .059, 1.211, edge * .132], [x, h - .158, 0], .0017, .0017, 4)
      }
      m.patch(tone(cream, edge === 1 ? 1 : .83), 12, 12, (u, v) => [
        x - .009 - (.408 - .226 * v) * (1 - u), mix(1.339, h - .191 + .072 * (1 - u), v),
        .001 * edge + .055 * sin(pi * u) * sin(pi * v) + .009 * sin(2 * pi * u),
        .84 + .16 * sin(pi * u), u, v,
      ], false, edge < 0)
    }
  }
  m.rod(bronze, [.24, 2.038, 0], [.907, 1.32, 0], .0023)
  m.rod(bronze, [-.24, 2.15, 0], [.24, 2.025, 0], .0023)
  for (const k of signs) {
    m.patch(cream, 9, 12, (u, v) => [.262 + u * (.596 - .577 * v), 1.34 + v * .652,
      .001 * k + .061 * sin(u * pi) * (1 - v), 1, u, v], false, k < 0)
    m.patch(mourning ? ebony : claret, 14, 4, (u, v) => [-.24 - .321 * u,
      2.152 - (.076 - .069 * u) * v + .033 * sin(5 * u), .044 * sin(11 * u) + k * .001], false, k < 0)
  }
  for (let i = 0; i < 4; i++) {
    m.block(i % 2 ? hide : navy, [-.451 + i * .305, .222, 0], [.223, .146, .298], .011)
    m.block(brass, [-.451 + i * .305, .222, .151], [.083, .034, .004], .001)
  }
}

export function telescope(m: Workshop) {
  tripod(m, 1.174, .401)
  m.turn(bronze, [0, 1.174, 0], [[0, .047], [.036, .051], [.058, .027], [.122, .029]], 18)
  for (const k of signs) {
    m.rod(brass, [0, 1.257, 0], [0, 1.347, k * .091], .018)
    m.at([0, 1.353, k * .091], front, () => {
      m.disc(bronze, [0, 0, 0], .073, .027)
      m.hoop(gilt, [0, k * .016, 0], .058, .006)
      m.bead(brass, [0, k * .028, 0], .028)
    })
  }
  m.at([0, 1.362, 0], [0, 0, -1.212], () => {
    m.turn(brass, [0, 0, 0], [
      [-.689, .019], [-.632, .023], [-.61, .029], [-.407, .027], [-.399, .049],
      [-.364, .052], [.447, .073], [.479, .081], [.571, .082],
    ], 32)
    for (const [y, r] of [[-.621, .027], [-.394, .049], [-.08, .06], [.076, .064], [.466, .081], [.567, .083]]) {
      m.disc(ebony, [0, y, 0], r + .006, .031, 28)
      m.hoop(gilt, [0, y, 0], r + .006, .0025)
    }
    m.disc(paint('metal', 0x354848), [0, .584, 0], .075, .004, 36)
    m.bead(paint('glass', 0x9dc6ba), [0, .584, 0], [.074, .015, .074], 24, 8)
    for (const y of [.159, .268]) m.rod(bronze, [-.059, y, 0], [-.111, y, 0], .008)
    m.disc(brass, [-.111, .21, 0], .019, .222)
  })
}

function charts(m: Workshop) {
  m.block(mahogany, [0, .224, 0], [.681, .428, .493], .026)
  m.block(mahogany, [0, .46, 0], [.699, .062, .508], .011)
  for (const s of signs) {
    m.block(bronze, [s * .248, .443, .251], [.061, .091, .015], .003)
    m.block(gilt, [s * .248, .448, .26], [.029, .039, .013], .004)
  }
  paper(m, [0, .492, .041], print.world, -.097, .409, .262)
  for (let i = 0; i < 3; i++) {
    m.at([-.329 + i * .061, .052, -.169], [0, 0, .094 - i * .131], () => {
      const h = .678 + .089 * i
      m.turn(i === 1 ? hide : cream, [0, 0, 0], [[0, .033], [h, .033], [h + .004, .027], [h - .091, .027]], 16)
      m.hoop(claret, [0, h - .109, 0], .035, .004, 16)
    })
  }
  m.turn(brass, [.221, .492, .03], [[0, .085], [.028, .092], [.049, .084]], 32)
  m.disc(ivory, [.221, .542, .03], .079, .005)
  radial(24, (a, i) => {
    const r = i % 3 ? .062 : .04
    m.rod(iron, [.221 + r * sin(a), .546, .03 + r * cos(a)], [.221 + .075 * sin(a), .546, .03 + .075 * cos(a)], .0012)
  })
  m.rod(claret, [.23, .549, .026], [.178, .549, .082], .007, .001)
  m.bead(gilt, [.221, .551, .03], .009)
}

/** Concentric branches and dozens of open ivory blossoms wired to a stand. */
function condolence(m: Workshop) {
  for (const s of signs) m.rod(walnut, [.33 * s, .005, .09], [0, 1.681, -.013], .015)
  m.rod(walnut, [0, .003, -.284], [0, 1.596, -.011], .015)
  m.rod(walnut, [-.231, .703, .097], [.231, .703, .097], .022)
  m.at([0, 1.197, .082], front, () => {
    m.outline(enamel(0x325540), [0, 0, 0], ring(.363, 64, .417), .074, 10)
    radial(48, (a, i) => {
      const x = .368 * sin(a), z = .423 * cos(a)
      m.at([x, .059, z], [0, a, 0], () => {
        m.bead(flat(i % 2 ? 0x436539 : 0x638046), [.023, -.011, .029], [.026, .018, .101], 7)
        m.bead(flat(0x335335), [-.028, -.016, -.044], [.019, .021, .086], 7)
        const r = (.043 + .013 * sin(13 * a))
        m.at([0, 0, (i % 2 - .5) * .082], [0, 0, 0], () => {
          radial(7, b => m.at([0, 0, 0], [-.33, b, 0], () =>
            m.bead(i % 3 ? ivory : flat(0xf2cdb2), [0, 0, .56 * r], [.34 * r, .25 * r, .61 * r], 6, 3)))
          m.bead(satinwood, [0, .014, 0], .013, 6)
        })
      })
    })
  })
  bow(m, [0, .852, .187], .207, velvet(0x292334))
}

function locomotive(m: Workshop) {
  const red = enamel(0xb03723)
  consoleTable(m, 1.127, .454, .641)
  for (const k of signs) m.rod(iron, [-.501, .655, .083 * k], [.501, .655, .083 * k], .007)
  for (let i = -6; i <= 6; i++) m.block(walnut, [.078 * i, .648, 0], [.033, .014, .222])
  m.block(red, [.147, .788, 0], [.587, .046, .193], .007)
  m.block(navy, [-.324, .759, 0], [.279, .105, .161], .008)
  m.at([.212, .889, 0], [0, 0, -half], () => {
    m.disc(ebony, [0, 0, 0], .087, .37, 24)
    for (const y of [-.183, -.067, .043, .153]) m.hoop(brass, [0, y, 0], .087, .006)
    m.disc(red, [0, .186, 0], .062, .007)
  })
  for (const k of signs) {
    for (let i = 0; i < 3; i++) wheel(m, [-.064 + .137 * i, .722, k * .086], .064, red, 8)
    for (const x of [-.408, -.235, .356]) wheel(m, [x, .698, k * .084], .04, bronze, 6)
    m.rod(silver, [-.065, .71, .104 * k], [.209, .734, .104 * k], .008)
    for (const x of [-.143, .004]) m.block(red, [x, .909, .083 * k], [.016, .266, .016], .003)
  }
  m.block(navy, [-.068, 1.04, 0], [.209, .024, .229], .008)
  m.turn(red, [.287, .954, 0], [[0, .038], [.076, .022], [.121, .051], [.149, .051]], 18)
  m.bead(gilt, [.154, .975, 0], .031)
  for (let i = 0; i < 10; i++) {
    m.block(i % 2 ? claret : navy, [-.411 + i * .087, .223, 0], [.069, .143, .16], .005)
  }
}

function satchel(m: Workshop) {
  m.block(hide, [0, .16, 0], [.441, .301, .172], .021, .035)
  m.block(enamel(0x884624), [0, .237, .089], [.429, .172, .022], .009)
  for (const s of signs) {
    m.block(darkWood, [.138 * s, .179, .108], [.036, .221, .015], .003)
    m.at([.138 * s, .128, .118], front, () => m.outline(brass, [0, 0, 0], oval(.043, .041, .008), .004))
  }
  m.tube(hide, [[-.119, .308, .011], [-.091, .385, .011], [.091, .385, .011], [.119, .308, .011]], .014, 9, 15)
  m.at([.086, .028, .211], [0, -.16, 0], () => {
    m.block(walnut, [0, 0, 0], [.274, .027, .187], .004)
    m.block(iron, [0, .014, 0], [.246, .004, .16])
    m.rod(ivory, [.004, .023, -.021], [.103, .023, .006], .006)
  })
  for (let i = 0; i < 6; i++) m.bead(enamel([0x5595a6, 0xde6050, 0x93ac56][i % 3]),
    [-.202 + .031 * (i % 3), .023, .188 + .038 * Math.floor(i / 3)], .014, 12)
}

export function postbox(m: Workshop) {
  consoleTable(m, .864, .477, .738)
  m.block(rosewood, [0, .988, -.172], [.789, .499, .052], .007)
  for (let row = 0; row <= 3; row++) {
    m.block(walnut, [0, .763 + row * .159, -.03], [.782, .018, .325], .004)
    if (row === 3) continue
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * .255
      m.block(darkWood, [x - .128, .843 + .159 * row, -.031], [.014, .15, .314])
      const n = 2 + (11 * i + row) % 6
      for (let j = 0; j < n; j++) {
        m.block(j % 2 ? ivory : flat(0xd7ac6e), [x, .778 + row * .159 + j * .014, .022 + .021 * sin(j)],
          [.22, .014, .211], .002)
      }
      m.block(brass, [x, .767 + .159 * row, .138], [.121, .022, .006])
    }
  }
  m.block(darkWood, [.382, .989, -.034], [.017, .5, .321])
  for (let j = 0; j < 6; j++) envelope(m, [.061 * j - .182, 1.258 + .005 * j, -.017], .141 * sin(j))
}

export function library(s: Stage) {
  const copy = floor(s, 'Builder’s model · twin-masted schooner', 1.309, -3.14, 1.831, .619, -.107,
    m => schooner(m, s.id === 'calls'))
  plaque(copy, 'TUOLOMEE', .296, [0, .841, .196])
  floor(s, 'Long brass refractor on a surveyor’s tripod', 3.161, .514, 1.309, .866, -.653, telescope)
  if (s.id === 'library') {
    floor(s, 'Blue morphos under beveled glass', 2.372, -1.521, .967, .482, -.189, specimens)
    floor(s, 'Interrupted game on a rosewood board', 1.257, .749, .885, .885, -.136, chess)
    floor(s, 'Chart chest, compass and maps', -.899, .866, .782, .586, .194, charts)
  } else if (s.id === 'calls') {
    floor(s, 'Florist’s sympathy wreath on an easel', -1.698, -1.583, 1.028, .659, .183, condolence)
    const sorter = floor(s, 'Black-edged post and cable forms', 1.529, -.851, .895, .504, -.284, postbox)
    plaque(sorter, 'CORRESPONDENCE', .274, [0, .666, .19])
    floor(s, 'A chart chest put aside', -3.119, -.58, .781, .572, .649, charts)
  } else {
    floor(s, 'Clockwork locomotive on tinplate rails', 1.345, .397, 1.154, .499, -.134, locomotive)
    floor(s, 'Leather school satchel, slate and marbles', -.698, .877, .61, .657, .32, satchel)
    floor(s, 'Expedition charts and compass', -3.271, -.697, .787, .56, .824, charts)
  }
}
