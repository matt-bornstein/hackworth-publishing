import { brass, bronze, ebony, gilt, ivory, mahogany, paint, rosewood, silver, walnut } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { paper } from '../curios'
import { enamel, fabric, flat, iron, moulding, print } from '../studio'
import { ballCase, tickerWaste } from './keepsakes'
import { bentwoodRack, claret, consoleTable, floor, half, hide, parcel, pedestal, plaque, wheel } from './shop'
import { postbox } from './voyage'

const { cos, sin } = Math

function cashSafe(m: Workshop, open: boolean) {
  const steel = enamel(open ? 0x332f2b : 0x354945)
  m.block(iron, [0, .097, 0], [.93, .194, .689], .024)
  m.block(steel, [0, .797, -.119], [.889, 1.291, .412], .031)
  for (const s of signs) {
    m.block(steel, [.413 * s, .802, .199], [.079, 1.249, .279], .013)
    m.block(steel, [0, .801 + s * .627, 0], [.925, .11, .707], .021)
  }
  m.block(iron, [0, 1.519, 0], [.969, .098, .727], .013)
  m.outline(brass, [0, 1.491, 0], oval(.968, .726, .019), .004)
  for (const y of [.339, 1.149]) {
    m.turn(bronze, [.394, y, .356], [[0, .031], [.032, .046], [.169, .046], [.201, .026]], 16)
    m.disc(brass, [.394, y + .102, .356], .048, .031, 16)
  }
  if (open) {
    for (let j = 0; j < 4; j++) {
      const y = .237 + j * .282
      m.block(walnut, [0, y, .164], [.774, .029, .31], .004)
      for (let i = -1; i <= 1; i++) {
        const x = .235 * i, h = .103 + .077 * cos(i + j) ** 2
        m.block((i + j) % 2 ? hide : ivory, [x, y + .015 + h / 2, .204], [.201, h, .174], .008)
        m.block(brass, [x, y + .015 + h / 2, .294], [.044, h, .008], .002)
      }
    }
  }
  m.at([.394, .792, .361], [0, open ? 1.078 : 0, 0], () => {
    m.block(steel, [-.389, 0, 0], [.738, 1.104, .102], .015, .047)
    for (const r of [.012, .052]) {
      moulding(m, r < .02 ? bronze : brass, [-.389, 0, .051], .663 - r, 1.037 - r, r * .34)
    }
    m.at([-.389, .116, .05], front, () => {
      m.disc(brass, [0, .012, 0], .118, .024, 36)
      m.disc(ebony, [0, .027, 0], .105, .015, 36)
      radial(48, (a, i) => {
        const r = i % 4 ? .088 : .073
        m.rod(ivory, [r * sin(a), .036, r * cos(a)], [.101 * sin(a), .036, .101 * cos(a)], .0018)
      })
      m.turn(brass, [0, 0, 0], [[.035, .043], [.067, .052], [.083, .041]], 24)
      screw(m, [0, .083, 0], .017)
    })
    wheel(m, [-.389, -.184, .154], .153, silver, 4)
    m.rod(iron, [-.389, -.184, .05], [-.389, -.184, .149], .037)
  })
}

export function comptometer(m: Workshop) {
  consoleTable(m, .971, .598, .76)
  const green = enamel(0x26483e)
  m.block(green, [0, .841, 0], [.497, .155, .439], .019)
  m.at([0, .936, .021], [.197, 0, 0], () => {
    m.block(green, [0, -.016, 0], [.478, .067, .349], .016)
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * .052
      for (let j = 0; j < 9; j++) {
        const z = (j - 4) * .034
        const key = i % 4 < 2 ? ivory : ebony
        m.rod(brass, [x, .015, z], [x, .037, z], .004)
        m.turn(key, [x, 0, z], [[.036, .013], [.045, .014], [.047, .011]], 12)
        m.disc(i % 4 < 2 ? iron : ivory, [x, .047, z], .0032, .001, 7)
      }
    }
  })
  m.block(ebony, [0, 1.021, -.178], [.492, .173, .1], .012)
  for (let i = -4; i <= 4; i++) {
    m.block(brass, [.048 * i, 1.043, -.126], [.041, .059, .006])
    m.block(ivory, [.048 * i, 1.043, -.122], [.033, .052, .005])
    m.block(iron, [.048 * i, 1.043, -.119], [.009, .026, .003])
  }
  for (const s of signs) {
    m.rod(iron, [.124 * s, 1.084, -.178], [.124 * s, 1.25, -.158], .008)
  }
  m.rod(silver, [-.148, 1.247, -.16], [.148, 1.247, -.16], .013)
  m.rod(ivory, [-.094, 1.247, -.16], [.094, 1.247, -.16], .064, .064, 32)
  for (const s of signs) m.patch(ivory, 2, 16, (u, v) => [
    .175 * (u - .5), 1.117 + .162 * v, -.157 + .058 * sin(pi * v) + s * .0006,
  ], false, s < 0)
  m.tube(brass, [[.238, .85, .071], [.304, .85, .071], [.304, 1.091, .145], [.373, 1.091, .145]], .011, 9)
  m.bead(ebony, [.364, 1.091, .145], [.043, .021, .021], 12)
  for (let j = 0; j < 3; j++) paper(m, [-.375, .761 + .004 * j, .023], print.bonds, .014 * j, .164, .271)
}

export function exchange(m: Workshop) {
  consoleTable(m, 1.122, .626, .756, rosewood)
  m.block(mahogany, [0, 1.205, -.138], [1.051, .918, .246], .024)
  m.block(ebony, [0, 1.214, -.009], [.941, .762, .019], .006)
  moulding(m, brass, [0, 1.214, 0], .932, .767, .016)
  for (let i = -4; i <= 4; i++) {
    const x = .096 * i
    m.block(brass, [x, 1.487, .003], [.076, .101, .021], .005)
    m.block(i % 3 ? ivory : claret, [x, 1.496, .016], [.056, .064, .008])
    for (let j = 0; j < 5; j++) {
      m.at([x, 1.34 - .091 * j, .003], front, () => {
        m.disc(brass, [0, .006, 0], .028, .012, 12)
        m.disc(ebony, [0, .013, 0], .015, .004, 12)
      })
    }
    const j = (3 * i + 20) % 5, y = 1.34 - .091 * j
    const p = i % 3 ? iron : claret
    m.rod(bronze, [x, y, 0], [x, y, .083], .011)
    m.tube(p, [[x, y, .079], [x + .017, y - .048, .137], [x + .023, .835, .204],
      [x + .005, .764, .159]], .006, 6, 15)
    m.disc(brass, [x, .762, .159], .019, .014, 14)
  }
  // The operator’s headset hangs on one side, well off the writing surface.
  m.tube(iron, sequence(21, i => [.501, 1.315 + .146 * sin(i * pi / 20), .153 + .118 * cos(i * pi / 20)]), .009, 7)
  for (const k of signs) {
    m.at([.501, 1.304, .153 + .118 * k], front, () => {
      m.disc(ebony, [0, 0, 0], .048, .044)
      m.disc(bronze, [0, .022 * k, 0], .034, .012)
    })
  }
}

export function cooler(m: Workshop) {
  const white = enamel(0xffefcd)
  m.turn(white, [0, 0, 0], [
    [0, .221], [.042, .234], [.077, .217], [.132, .172], [.619, .163], [.672, .191],
    [.707, .219], [.94, .221], [.972, .242], [1.012, .226], [1.054, .161],
  ], 44)
  for (const [y, r] of [[.044, .232], [.668, .189], [.97, .239]]) m.hoop(bronze, [0, y, 0], r, .009, 40)
  m.turn(paint('glass', 0x8fd1d7), [0, 1.047, 0], [
    [0, .068], [.104, .072], [.159, .149], [.249, .189], [.513, .189], [.547, .162], [.552, .138],
  ], 40)
  m.turn(paint('prism', 0x93c6c1), [0, 1.055, 0], [[0, .064], [.098, .064], [.172, .151],
    [.253, .179], [.354, .179]], 36)
  for (const y of [1.34, 1.382, 1.461]) m.hoop(paint('glass'), [0, y, 0], .188, .009, 32)
  m.rod(silver, [0, .839, .201], [0, .839, .311], .021)
  m.disc(bronze, [0, .844, .298], .019, .149)
  m.rod(ebony, [-.061, .919, .297], [.061, .919, .297], .011)
  m.block(iron, [0, .571, .241], [.198, .033, .173], .007)
  for (let i = -3; i <= 3; i++) m.rod(silver, [.021 * i, .588, .186], [.021 * i, .588, .307], .003)
  m.turn(ivory, [0, .592, .264], [[0, .031], [.109, .044], [.11, .043], [.033, .032]], 18)
}

function raffle(m: Workshop) {
  pedestal(m, .782, .374)
  for (const s of signs) m.turn(brass, [.249 * s, .782, 0], [[0, .044], [.023, .041], [.071, .021], [.328, .017], [.369, .033]], 14)
  m.rod(bronze, [-.303, 1.109, 0], [.345, 1.109, 0], .012)
  m.at([0, 1.109, 0], [0, 0, half], () => {
    for (let i = -2; i <= 2; i++) m.hoop(brass, [0, .104 * i, 0], .211, i % 2 ? .003 : .008, 40)
    radial(38, a => {
      const x = .211 * sin(a), z = .211 * cos(a)
      m.rod(brass, [x, -.21, z], [x, .21, z], .0034, .0034, 5)
      for (const s of signs) m.rod(bronze, [0, .21 * s, 0], [x, .21 * s, z], .0025, .0025, 4)
    })
  })
  for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) {
    m.bead((i + j) % 4 ? ivory : claret, [i * .051, .938 + j * j * .009 + .008 * cos(i), j * .049], .026, 10, 6)
  }
  m.rod(brass, [.345, 1.109, 0], [.345, 1.207, .071], .012)
  m.rod(ebony, [.342, 1.207, .071], [.438, 1.207, .071], .019)
  m.block(mahogany, [0, .796, .211], [.308, .028, .136], .005)
  for (let i = -2; i <= 2; i++) m.bead(ivory, [i * .054, .836, .211], .024, 10)
}

export function humidor(m: Workshop) {
  pedestal(m, .635, .317)
  m.block(rosewood, [0, .676, 0], [.378, .076, .249], .007, .014)
  m.block(ebony, [0, .714, 0], [.341, .012, .214])
  m.at([0, .713, -.121], [-.418, 0, 0], () => {
    m.block(mahogany, [0, .12, 0], [.378, .238, .034], .007)
    moulding(m, brass, [0, .116, .019], .306, .174, .016)
    m.at([0, .121, .027], front, () => {
      m.disc(gilt, [0, 0, 0], .05, .017)
      m.disc(ivory, [0, .008, 0], .042, .007)
      m.rod(ebony, [-.021, .012, .023], [.016, .012, -.016], .002)
    })
  })
  for (let i = -5; i <= 5; i++) {
    m.at([i * .028, .732, 0], front, () => {
      m.turn(hide, [0, 0, 0], [[-.089, .008], [-.079, .012], [.086, .012], [.093, .008]], 10)
      m.disc(brass, [0, -.04, 0], .0128, .021, 12)
      m.disc(claret, [0, -.04, 0], .013, .013, 12)
    })
  }
}

export function offices(s: Stage) {
  const safe = floor(s, 'The Fireproof · brass combination and wheel', 1.356, -3.127, 1.029,
    s.id === 'office' ? 1.91 : .997, -.111, m => cashSafe(m, s.id === 'office'))
  plaque(safe, 'THE  FIREPROOF', .432, [0, 1.52, .366], '#394539')
  if (s.id === 'office') {
    const relic = floor(s, 'A souvenir of the Series under glass', -.572, .545, .651, .645, -.161, ballCase)
    plaque(relic, '1919', .164, [0, .817, .205])
    floor(s, 'Brass raffle drum and ivory drawing balls', 1.846, -.152, .865, .784, -.424, raffle)
    floor(s, 'Spanish cedar humidor and hygrometer', .311, .174, .662, .662, -.296, humidor)
    floor(s, 'Visitors’ coats and cane', -3.26, .171, .8, .8, .536, m => bentwoodRack(m, fabric(0x233749)))
  } else if (s.id === 'phone') {
    floor(s, 'Unspooled paper tape', -.342, .398, .504, .704, -.172, tickerWaste)
    const station = floor(s, 'The district exchange · plugs, leads and headset', -1.84, -.949, 1.18, .667, .257, exchange)
    plaque(station, 'MURRAY HILL', .301, [0, 1.627, -.008])
    floor(s, 'An inverted carboy and a paper cup', 1.633, .052, .526, .683, -.474, cooler)
    floor(s, 'An abandoned summer scarf', -3.166, .337, .797, .798, .634, m => bentwoodRack(m, fabric(0xb8a170)))
    floor(s, 'The telegram sort', 3.028, -.372, .884, .504, -.312, postbox)
  } else {
    floor(s, 'The ticker-tape basket', -.534, .352, .52, .714, .234, tickerWaste)
    floor(s, 'Eight-bank comptometer, crank and receipt', -1.754, -.998, 1.01, .63, .239, comptometer)
    floor(s, 'Strapped payroll packages', 1.226, .497, .845, .632, -.312, m => {
      parcel(m, [0, .005, 0], .596, .265, .43)
      parcel(m, [.04, .281, 0], .484, .189, .321, flat(0xa09069), .14)
      parcel(m, [-.042, .48, 0], .34, .134, .245, flat(0x698883), -.141)
    })
    const mail = floor(s, 'The messenger’s pigeonholes', 3.738, -1.077, .886, .517, -.689, postbox)
    plaque(mail, 'REGISTERED POST', .296, [0, .665, .19])
    floor(s, 'Crockery water dispenser', -3.964, -.732, .523, .652, .539, cooler)
  }
}
