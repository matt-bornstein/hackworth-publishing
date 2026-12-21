import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, walnut } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, oval, pi, radial, signs, type Workshop, type XY } from '../../../furniture/workshop'
import { consoleTable } from '../../../world/interiors/collections/shop'
import { dial } from '../../../world/interiors/heirlooms/bench'
import { blued, carve, milk, origin, petrol, type House } from './workroom'

const { sin, cos } = Math
const carmine = paint('lacquer', 0x96362a), green = paint('lacquer', 0x275540)

function wheel(m: Workshop) {
  m.at(origin, front, () => {
    m.hoop(blued, origin, .033, .0054, 31, 7)
    m.hoop(silver, [0, -.004, 0], .037, .0034, 27, 6)
    m.disc(carmine, origin, .011, .018, 14)
    radial(10, a => {
      m.rod(carmine, origin, [.034 * sin(a), 0, .034 * cos(a)], .0023, .003, 5)
    })
    screw(m, [0, .009, 0], .0065)
  })
}

/** A sprung locomotive, tender and a compartment coach. Its rods are
 * still catching the light but the key has been left on the table. */
function engine(m: Workshop) {
  m.block(green, [0, .093, 0], [.464, .019, .151], .003)
  m.block(carmine, [.224, .084, 0], [.012, .039, .156], .002)
  for (const k of signs) {
    m.at([.232, .081, k * .048], [0, 0, -pi / 2], () => {
      m.disc(ebony, origin, .007, .031)
      m.disc(ebony, [0, .014, 0], .011, .006)
    })
    for (const x of [-.158, -.063, .037, .161]) {
      m.at([x, .052, k * .049], [0, k > 0 ? 0 : pi, 0], () => wheel(m))
      m.rod(silver, [x + .012, .067, k * .042], [x + .012, .067, k * .076], .003)
    }
    m.rod(steel, [-.146, .067, k * .071], [.173, .067, k * .071], .005)
    m.rod(brass, [-.053, .067, k * .074], [.205, .087, k * .074], .0031)
    m.block(carmine, [-.168, .165, k * .063], [.109, .122, .007], .003)
    m.block(milk, [-.166, .194, k * .068], [.069, .046, .003], .003)
    m.block(ebony, [-.166, .194, k * .071], [.056, .036, .002], .006)
    m.block(brass, [-.166, .194, k * .073], [.0026, .036, .002])
    m.block(ebony, [-.156, .119, k * .074], [.056, .009, .016])
    m.rod(silver, [-.093, .18, k * .062], [.191, .18, k * .062], .0021)
    for (const x of [-.087, .061, .18]) m.rod(brass, [x, .18, k * .049], [x, .18, k * .067], .0024)
  }
  m.at([0, .157, 0], [0, 0, -pi / 2], () => {
    m.turn(green, origin, [[-.116, .056], [-.108, .061], [.134, .061], [.152, .058]], 28)
    for (const x of [-.086, -.019, .051, .124]) m.hoop(gilt, [0, x, 0], .061, .003, 28, 6)
    m.disc(blued, [0, .172, 0], .059, .06, 26)
    m.turn(ebony, [0, .201, 0], [[0, .051], [.011, .045], [.014, 0]], 26)
    m.hoop(brass, [0, .203, 0], .048, .0026)
    radial(18, a => m.bead(brass, [.055 * sin(a), .204, .055 * cos(a)], .0023))
    m.hoop(bronze, [0, .217, 0], .018, .002, 18)
    m.rod(brass, [-.02, .217, 0], [.02, .217, 0], .002)
  })
  m.turn(ebony, [.152, .201, 0], [[0, .026], [.063, .019], [.082, .032],
    [.094, .032], [.095, .019], [.03, .011]], 20)
  m.hoop(brass, [.152, .289, 0], .032, .0021, 18)
  m.turn(brass, [.02, .207, 0], [[0, .026], [.032, .024], [.049, .018], [.054, 0]], 22)
  m.block(carmine, [-.114, .164, 0], [.007, .129, .13], .003)
  m.block(ebony, [-.164, .228, 0], [.142, .011, .162], .003)
  m.at([-.211, .148, -.038], [0, 0, .463], () => m.hoop(brass, origin, .024, .0048))
}
const steel = paint('metal', 0xa6aba2)

function coach(m: Workshop, tender: boolean) {
  const l = tender ? .224 : .392, height = tender ? .068 : .126
  m.block(blued, [0, .088, 0], [l + .026, .02, .145], .003)
  m.block(tender ? green : walnut, [0, .098 + height / 2, 0], [l, height, .129], .003)
  for (const k of signs) {
    m.rod(brass, [-l / 2, .109, k * .066], [l / 2, .109, k * .066], .0022)
    for (const j of signs) {
      m.at([j * l * .319, .052, k * .049], [0, k > 0 ? 0 : pi, 0], () => wheel(m))
    }
    if (!tender) {
      for (let i = -2; i <= 2; i++) {
        m.block(rosewood, [.077 * i, .164, .065 * k], [.073, .109, .009], .0021)
        m.block(ivory, [.077 * i, .189, .071 * k], [.062, .052, .002], .001)
        m.block(ebony, [.077 * i, .189, .073 * k], [.054, .043, .002], .001)
        m.bead(brass, [.077 * i + .024, .148, .072 * k], .0043)
        m.block(gilt, [i * .077, .126, k * .072], [.04, .004, .001])
      }
    }
  }
  if (tender) {
    m.outline(bronze, [0, .171, 0], oval(.214, .119, .012), .008)
    for (let j = -2; j <= 2; j++) for (let i = -4; i <= 4; ++i) {
      m.bead(ebony, [.022 * i, .17 + .009 * sin(8 * i + j), j * .022], [.012, .014, .012], 6, 3)
    }
  } else {
    m.mould(blued, [0, .223, 0], [[0, oval(.422, .164, .012)], [.009, oval(.419, .163, .012)],
      [.019, oval(.403, .121, .021)], [.024, oval(.392, .074, .031)]])
    for (let i = -2; i <= 2; ++i) m.disc(bronze, [i * .072, .249, 0], .009, .008, 13)
  }
}

function shed(m: Workshop) {
  const clay = paint('lacquer', 0xab6043)
  m.block(clay, [0, .103, 0], [.524, .205, .258], .006)
  for (const side of signs) {
    for (const k of signs) {
      const x = side * .181
      m.block(ivory, [x, .116, k * .132], [.094, .117, .012], .003)
      m.block(ebony, [x, .116, k * .141], [.081, .102, .01], .001)
      m.block(rosewood, [x, .116, k * .146], [.006, .112, .006])
      m.block(rosewood, [x, .116, k * .146], [.084, .008, .006])
    }
    m.block(green, [0, .086, side * .13], [.107, .169, .021], .004)
    m.block(blued, [0, .222, side * .149], [.571, .031, .123], .004)
    m.at([0, .254, .086 * side], [side * .497, 0, 0], () => m.block(petrol, origin, [.574, .024, .193], .005))
  }
  m.block(clay, [.174, .275, .03], [.059, .157, .057])
  m.disc(rosewood, [.174, .354, .03], .027, .032)
  dial(m, [0, .263, .184], .061, 5, 47)
}

export function railway(p: House) {
  const g = p.place('An engine-driver one day · tin railway', [8.67, 0, 2.957], .19, 2.524, 1.472)
  const track = (r: number) => oval(2.09 + 2 * r, 1.123 + 2 * r, .506 + r, 31)
  carve(g, m => {
    consoleTable(m, 2.524, 1.472, .609)
    m.face(paint('damask', 0x50614a), [0, .611, 0], oval(2.364, 1.331, .066))
    m.outline(brass, [0, .611, 0], oval(2.366, 1.334, .067), .004)
    for (const k of signs) {
      m.outline(steel, [0, .624, 0], track(.049 * k), .0053, 7)
      m.outline(blued, [0, .618, 0], track(.049 * k), .003)
    }
    m.at([.388, .612, .561], origin, () => engine(m))
    m.at([0, .612, .561], origin, () => coach(m, true))
    m.at([-.357, .612, .561], origin, () => coach(m, false))
    for (const x of [-.154, .146]) m.rod(bronze, [x - .051, .702, .561], [x + .051, .702, .561], .004)
    m.at([-.113, .612, -.143], origin, () => shed(m))
    m.at([.486, .623, -.157], [0, 1.357, 0], () => {
      m.rod(brass, origin, [.12, 0, 0], .006)
      for (const k of signs) m.hoop(brass, [.13, 0, k * .026], .029, .006)
    })
    for (let i = -2; i <= 2; i++) m.disc(satinwood, [-.339 + i * .074, .632, .174], .024, .041)
  })
  // A separate sleeper and pair of chairs under every short section.
  const ties: XY[] = track(0)
  for (let j = 0; j < ties.length; j++) {
    const [x, z] = ties[j], [u, v] = ties[(j + 1) % ties.length]
    const n = Math.ceil(Math.hypot(u - x, v - z) / .053)
    for (let i = 0; i < n; i++) {
      if (j % 32 && (j + 1) % 32 && j % 2) continue
      const f = (i + .5) / n
      p.stamp(g, 'Railway · pin and sleeper', [x + (u - x) * f, .615, z + (v - z) * f],
        [0, Math.atan2(z - v, u - x), 0], m => {
          m.block(walnut, origin, [.024, .01, .154], .001)
          for (const k of signs) {
            m.block(blued, [0, .006, .049 * k], [.014, .007, .024], .001)
            screw(m, [0, .011, .058 * k], .002)
          }
        })
    }
  }
}
