import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, silver, walnut } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, radial, signs, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { umbrella } from '../curios'
import { darkWood, enamel, fabric, flat, frame, iron, leaf, moulding, print } from '../studio'
import { coal } from './keepsakes'
import { chess, rack, songbird, tennis, wireless } from './leisure'
import { bentwoodRack, claret, cream, floor, half, hatbox, hide, mounted, parcel, plaque, wheel } from './shop'
import { fitting, gown, stove, treadle, washday } from './wardrobe'

export function city(s: Stage) {
  if (s.id === 'apartment') {
    floor(s, 'Myrtle’s scarlet frock and jet beads', -1.51, -3.399, .69, .57, .27, m => gown(m))
    floor(s, 'Brass songbird cage and swing', 1.365, -3.054, .494, .494, -.293, songbird)
    floor(s, 'Blue hatboxes, evening purse and heels', -1.997, 1.282, .817, .734, .351, m => fitting(m))
    floor(s, 'Sunday papers in the butterfly rack', .723, 1.208, .724, .464, -.323,
      m => rack(m, [print.tattle, print.tribune, print.post]))
    floor(s, 'Bentwood hall tree and red stole', 4.596, 2.629, .77, .81, -.62, m => bentwoodRack(m))
  } else if (s.id === 'upstairs') {
    floor(s, 'Cotton under the needle · treadle machine', -1.351, -3.115, 1.268, .805, .136, treadle)
    floor(s, 'Enamel parlor stove and copper kettle', 5.339, -2.392, .696, .895, -half, stove)
    floor(s, 'Soap, zinc laundry tub and washboard', -.348, 1.307, 1.031, .733, -.121, washday)
    floor(s, 'Copper-rimmed coal scuttle', 1.016, .869, .496, .461, .13, coal)
    floor(s, 'Things from the dry goods store', -3.915, 1.284, .942, .688, .251, m => {
      parcel(m, [0, .004, 0], .643, .184, .466)
      parcel(m, [-.039, .196, 0], .493, .203, .395, flat(0x99784e), .13)
      hatbox(m, [0, .406, 0], .145, cream)
    })
    floor(s, 'A green scarf over the hall tree', 4.386, .904, .77, .781, -.58,
      m => bentwoodRack(m, fabric(0x6c7d68)))
  } else {
    floor(s, 'The broadcasting set · loop aerial', -.934, -3.45, 1.114, .625, .162, wireless)
    floor(s, 'Jordan’s unfinished chess game', 1.784, .276, .889, .889, -.13, chess)
    floor(s, 'Two gut-strung racquets and a case of balls', -.619, .948, .784, .49, .463, tennis)
    floor(s, 'Powder blue millinery boxes', 3.181, 1.39, .839, .773, -.42, m => fitting(m))
    floor(s, 'The clubhouse editions', -3.917, .322, .727, .483, .792,
      m => rack(m, [print.post, print.tattle, print.tribune]))
  }
}

function courier(m: Workshop) {
  // A two-wheel hotel parcel truck. The rear hoop sweeps over the load.
  for (const k of signs) {
    m.at([.283 * k, .085, -.122], [0, k * half, 0], () => wheel(m, [0, 0, 0], .083, iron, 7))
    m.rod(brass, [.242 * k, .07, -.159], [.242 * k, 1.173, -.159], .016)
  }
  m.rod(iron, [-.289, .085, -.122], [.289, .085, -.122], .012)
  m.tube(brass, [[-.242, 1.159, -.159], [-.222, 1.267, -.175], [-.089, 1.289, -.177],
    [.089, 1.289, -.177], [.222, 1.267, -.175], [.242, 1.159, -.159]], .016, 9, 21)
  m.rod(hide, [-.118, 1.289, -.177], [.118, 1.289, -.177], .023)
  m.block(walnut, [0, .107, .044], [.556, .049, .406], .009)
  m.block(iron, [0, .05, .183], [.437, .099, .043], .008)
  parcel(m, [0, .132, .031], .522, .297, .354)
  parcel(m, [0, .437, .047], .468, .19, .324, flat(0x789296), -.093)
  hatbox(m, [.016, .634, .048], .168, claret, cream)
}

function speakingTube(m: Workshop) {
  m.block(rosewood, [0, 0, 0], [.426, .752, .037], .009)
  moulding(m, brass, [0, 0, .02], .361, .682, .028)
  m.tube(brass, [[0, -.339, .038], [0, -.102, .043], [0, .041, .054],
    [0, .099, .152]], [.032, .024, .026, .041], 12, 17)
  m.at([0, .099, .149], [1.13, 0, 0], () => {
    m.turn(brass, [0, 0, 0], [
      [0, .043], [.054, .049], [.082, .072], [.101, .094], [.116, .101],
      [.116, .094], [.101, .081], [.076, .057], [.035, .037],
    ], 32, 1, false)
    m.disc(ebony, [0, .032, 0], .038, .008)
    m.hoop(gilt, [0, .109, 0], .099, .006, 26)
  })
  m.tube(iron, [[0, .032, .067], [-.142, -.168, .107], [-.117, -.252, .082], [-.098, -.196, .064]], .005, 6, 20)
  for (const k of signs) for (const d of signs) {
    m.at([.149 * k, .307 * d, .019], front, () => screw(m, [0, 0, 0], .009))
  }
}

function keys(m: Workshop) {
  m.block(mahogany, [0, 0, 0], [.756, 1.046, .048], .014)
  moulding(m, brass, [0, 0, .026], .672, .966, .034)
  for (let i = 0; i < 12; i++) {
    const x = (i % 4 - 1.5) * .152, y = .282 - Math.floor(i / 4) * .25
    m.rod(brass, [x, y, .014], [x, y + .012, .079], .006)
    m.bead(gilt, [x, y + .012, .079], .011)
    m.block(ivory, [x, y + .048, .024], [.073, .026, .005])
    for (let j = 0; j < 3; j++) m.block(iron, [x - .013 + j * .012, y + .048, .027], [.004, .014, .002])
    if (i % 5 === 1) continue
    m.at([x, y - .012, .061], [0, 0, .192 * Math.sin(i * 2)], () => {
      m.at([0, 0, 0], front, () => m.hoop(brass, [0, 0, 0], .021, .003, 16))
      m.rod(silver, [0, -.02, 0], [0, -.108, 0], .005)
      m.block(silver, [.011, -.093, 0], [.024, .02, .007])
      m.bead(i % 2 ? claret : enamel(0x275557), [-.022, -.076, -.012], [.024, .047, .008])
    })
  }
}

export function lift(s: Stage) {
  const notice = mounted(s, 'Enamel load plate', [0, 2.552, -1.56], 0, m => {
    m.block(bronze, [0, 0, 0], [.648, .187, .039], .009, .024)
    moulding(m, brass, [0, 0, .019], .579, .122, .017)
    for (const k of signs) for (const d of signs) {
      m.at([k * .276, d * .046, .019], front, () => screw(m, [0, 0, 0], .012))
    }
  })
  plaque(notice, 'LIMIT 1200 LBS.', .484, [0, 0, .022])
  const voice = mounted(s, 'Operator’s brass speaking tube', [-1.412, 1.655, -1.469], 0, speakingTube)
  plaque(voice, 'PORTER', .276, [0, .264, .022])
  const tags = mounted(s, 'Room keys with numbered fobs', [-1.739, 1.77, .196], half, keys)
  plaque(tags, 'NIGHT KEYS', .446, [0, .415, .028])
  mounted(s, 'Inspection certificate and gong', [1.737, 1.81, .212], -half, m => {
    frame(m, [0, 0, .032], .551, .752, null)
    leaf(m, print.certificate, [0, 0, .033], .55, .75)
    m.at([0, -.613, .035], front, () => {
      m.turn(bronze, [0, 0, 0], [[0, .133], [.037, .129], [.078, .081], [.087, 0]], 28)
      radial(4, a => screw(m, [.092 * Math.sin(a), .062, .092 * Math.cos(a)], .011))
      m.rod(iron, [-.19, .027, .039], [-.131, .05, .061], .007)
      m.bead(brass, [-.13, .05, .059], .019)
    })
  })
  floor(s, 'Parcels on the service truck', -1.231, .792, .662, .537, 1.041, courier)
  floor(s, 'Lost umbrellas in a fluted stand', -1.736, -2.464, .456, .501, -.236, m => {
    m.turn(darkWood, [0, 0, 0], [[0, .162], [.033, .166], [.059, .13], [.49, .155], [.52, .167], [.52, .133], [.432, .12]], 24)
    for (const y of [.045, .501]) m.hoop(gilt, [0, y, 0], .156, .013)
    for (const k of signs) umbrella(m, [k * .023, .139, 0], -.112 * k)
  })
}
