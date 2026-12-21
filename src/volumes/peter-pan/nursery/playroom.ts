import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, tone, walnut, type Paint } from '../../../furniture/finishes'
import { rosette } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { consoleTable, wheel } from '../../../world/interiors/collections/shop'
import { basket } from '../../../world/interiors/heirlooms/bench'
import { random } from '../../../world/workshop'
import { railway } from './railway'
import { dapple } from './rocker'
import { carve, cut, honey, milk, origin, petrol, scan, thread, type House } from './workroom'

const { sin, cos } = Math
const red = paint('lacquer', 0xac4336), yellow = paint('lacquer', 0xe8b154)
const blue = paint('lacquer', 0x324f70), rope = paint('batiste', 0x775032)

/** The same three stained alphabets are scattered about the day room and
 * put away in their little cart at night. No screen-space lettering. */
function block(m: Workshop, letter: number) {
  const chars: XY[][][] = [
    [[[0, 6], [2, 0], [4, 6]], [[.75, 4], [3.25, 4]]],
    [[[0, 0], [0, 6], [2.8, 6], [4, 5], [4, 4], [2.8, 3], [0, 3]], [[0, 0], [2.85, 0], [3.7, 1], [3.7, 2], [2.8, 3]]],
    [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5]]],
  ]
  const hue = [red, blue, petrol][letter]
  m.block(satinwood, origin, [.083, .083, .083], .0036)
  for (const rotation of [origin, [0, pi / 2, 0], [0, -pi / 2, 0], [-pi / 2, 0, 0], [0, pi, 0]] as P[]) {
    m.at(origin, rotation, () => {
      m.at([0, 0, .0417], front, () => m.outline(hue, origin, oval(.064, .064, .003), .0021, 5))
      for (const path of chars[letter]) {
        m.tube(hue, path.map(([x, y]) => [(x - 2) * .0084, (3 - y) * .008, .042]), .0028, 5)
      }
    })
  }
}

function cart(m: Workshop) {
  m.block(red, [0, .123, 0], [.674, .043, .315], .009)
  for (const k of signs) {
    m.rod(bronze, [.22 * k, .079, -.208], [.22 * k, .079, .208], .012, .012, 16)
    for (const end of signs) {
      m.at([.22 * k, .079, .191 * end], [0, end > 0 ? 0 : pi, 0], () => {
        wheel(m, origin, .077, red, 9)
        m.hoop(gilt, [0, -.05, 0], .006, .002)
      })
      m.block(blue, [.301 * k, .213, end * .146], [.026, .199, .026], .004)
    }
    for (const y of [.167, .244]) {
      m.block(red, [k * .301, y, 0], [.02, .036, .299], .004)
      m.block(red, [0, y, k * .156], [.616, .036, .021], .004)
      m.rod(yellow, [-.258, y, k * .168], [.258, y, k * .168], .002)
    }
  }
  m.tube(rope, [[-.332, .137, 0], [-.354, .087, .062], [-.36, .012, .092], [-.314, .009, .175],
    [-.288, .007, .237]], .005, 6, 13, false, .028)
}

function drum(m: Workshop) {
  m.disc(blue, [0, .094, 0], .123, .175, 43)
  for (const y of [.015, .176]) {
    m.disc(milk, [0, y, 0], .125, .019, 41)
    m.turn(red, origin, [[y - .013, .124], [y - .011, .133], [y + .011, .133], [y + .013, .124]], 42, 1, false)
    m.hoop(brass, [0, y, 0], .131, .003)
  }
  radial(12, a => {
    const point = (angle: number, y: number): P => [.131 * sin(angle), y, .131 * cos(angle)]
    m.tube(thread, [point(a, .026), point(a + pi / 12, .168), point(a + pi / 6, .026)], .003, 6)
    m.at(point(a, .044), [0, a, 0], () => m.block(rosewood, origin, [.021, .027, .009], .003))
    m.bead(brass, point(a + pi / 12, .159), .005)
  })
  for (const k of signs) m.at([0, .204, .033 * k], [0, .149 * k, 0], () => {
    m.rod(satinwood, [-.17, 0, 0], [.164, 0, 0], .009, .005, 12)
    m.bead(walnut, [.17, 0, 0], [.012, .009, .009], 13, 7)
  })
}

function yacht(m: Workshop) {
  m.block(walnut, [0, .014, 0], [.684, .028, .214], .007)
  for (const k of signs) {
    m.turn(brass, [k * .202, .022, 0], [[0, .031], [.02, .027], [.032, .017], [.114, .014]], 16)
  }
  const hull = (u: number, v: number): P => {
    const t = 2 * u - 1, beam = sin(u * pi) ** .795
    return [.495 * t - .106 * t * (1 - v), .084 + .043 * t * t + .142 * v,
      .129 * beam * sin(1.763 * v)]
  }
  for (const k of signs) {
    m.patch(petrol, 53, 11, (u, v) => {
      const [x, y, z] = hull(u, v)
      return [x, y, k * z, .751 + .209 * v]
    }, false, k < 0)
    for (const v of [.362, .884, 1]) {
      m.tube(v === 1 ? rosewood : ivory, sequence(61, i => {
        const [x, y, z] = hull(i / 60, v)
        return [x, y, k * z]
      }), v === 1 ? .009 : .003, 7)
    }
    m.tube(rope, [[k * .437, .246, 0], [.039, 1.058, 0]], .0023)
    m.tube(rope, [[.106, .225, k * .116], [.032, .844, 0]], .0019)
  }
  m.patch(satinwood, 49, 5, (u, v) => {
    const [x, y, z] = hull(u, 1)
    return [x, y, z * (1 - 2 * v), 1, x, z * v]
  })
  m.block(rosewood, [-.142, .257, 0], [.172, .072, .129], .008)
  m.block(milk, [-.142, .296, 0], [.193, .009, .145], .003)
  m.rod(walnut, [.024, .227, 0], [.042, 1.121, 0], .012, .006, 14)
  m.rod(walnut, [.024, .331, 0], [-.423, .359, 0], .009, .006, 12)
  const sail = (k: number, u: number, v: number): P => {
    const width = (.389 + .027 * k) * (1 - v)
    return [.026 + .014 * v + k * (.016 + u * width), .336 + .615 * v + .021 * u * (1 - v),
      .063 * (1 - v) * sin(pi * u)]
  }
  for (const side of signs) {
    m.patch(cut(0xfff7e1), 27, 31, (u, v) => [...sail(side, u, v), .917 + .08 * cos(22 * u), u * .471, v * .71],
      false, side < 0)
    for (let i = 0; i <= 4; ++i) m.tube(honey, sequence(15, j => sail(side, i / 4, j / 14)), .0015)
  }
  m.patch(red, 13, 4, (u, v) => [.041 - .202 * u, 1.085 + (v - .5) * .083 * (1 - u), .014 * sin(9 * u)], false, true)
}

function bindings(m: Workshop) {
  const rng = random(1296)
  for (let i = 0; i < 8; i++) {
    const h = .21 + rng() * .054, w = .041 + .009 * rng()
    const x = (i - 3.5) * .052
    const leather = paint('lacquer', [0x6f4130, 0x863435, 0x324f51, 0x364364, 0x594a57][i % 5])
    m.block(thread, [x, h / 2, 0], [w - .007, h - .01, .151])
    for (const j of signs) m.block(leather, [x + j * (w / 2 - .002), h / 2, .004], [.004, h, .176], .0008)
    m.patch(leather, 9, 1, (u, v) => [x + w * (u - .5), v * h, .092 + .008 * sin(pi * u)])
    for (const t of [.073, .103, .661, .862]) {
      m.tube(gilt, sequence(12, j => [x + w * (j / 11 - .5), t * h, .094 + .007 * sin(j * pi / 11)]), .0013)
    }
    m.bead(gilt, [x, .764 * h, .1], [.011, .002, .0013])
    m.at([x, h * .373, .101], front, () => m.hoop(brass, origin, .012, .002, 12))
  }
}

function abacus(m: Workshop) {
  for (const k of signs) {
    m.block(walnut, [.236 * k, .181, 0], [.027, .363, .028], .005)
    m.block(rosewood, [.236 * k, .015, 0], [.046, .03, .164], .005)
    m.block(rosewood, [0, .17 + .164 * k, 0], [.473, .029, .031], .004)
  }
  for (let row = 0; row < 7; row++) {
    const y = .049 + .04 * row
    m.rod(brass, [-.231, y, 0], [.231, y, 0], .0024)
    const dye = [red, blue, yellow, milk, petrol, red, yellow][row]
    for (let i = 0; i < 10; i++) {
      const x = i < (3 * row + 1) % 10 ? -.201 + .024 * i : .201 - .024 * (9 - i)
      m.bead(dye, [x, y, 0], [.0116, .018, .018], 13, 7)
    }
  }
}

function shelves(p: House) {
  const g = p.place('Day nursery · pond yacht, sums and little books', [10.039, 0, .244], -pi / 2, 2.477, .497)
  carve(g, m => {
    m.block(walnut, [0, .814, -.183], [2.385, 1.41, .056], .007)
    for (const k of [-1, 0, 1]) {
      m.block(rosewood, [k * 1.154, .762, 0], [.073, 1.524, .417], .006)
      m.flutes(walnut, [k * 1.154, .113, .199], 10, [[0, .051, 0], [.114, .046, .007],
        [1.284, .044, .005], [1.362, .053, 0]], .116)
      for (const y of [.18, 1.404]) m.hoop(brass, [k * 1.154, y, .199], .049, .006)
    }
    for (const y of [.117, .472, .828, 1.183, 1.518]) {
      m.block(walnut, [0, y, .012], [2.391, .049, .389], .006)
      m.rod(satinwood, [-1.119, y, .207], [1.119, y, .207], .004)
    }
    m.block(rosewood, [0, 1.558, 0], [2.476, .044, .455], .006)
    m.at([-.475, 1.579, 0], origin, () => yacht(m))
    m.at([.464, 1.58, 0], [0, -.159, 0], () => abacus(m))
    for (const k of signs) {
      m.at([k * .426, .141, .042], origin, () => basket(m, origin, .211, .184, false))
      for (let i = 0; i < 5; i++) {
        const colour = [yellow, petrol, red, milk, blue][i]
        m.disc(colour, [k * .848, .166 + i * .054, .046], .117 - i * .0143, .051, 17)
      }
    }
    m.at([.336, .851, .062], origin, () => drum(m))
  }, scan('linen', 0xffefd4, .257))
  for (let row = 0; row < 3; row++) {
    for (const side of signs) for (const x of [.313, .797]) {
      if (row === 1 && side === 1 && x < .4) continue
      p.stamp(g, 'Cloth and calf · stitched signatures', [side * x, .497 + row * .355, .046],
        [0, .016 * sin(x * row * 3), 0], bindings, [1, 1 + .104 * sin(row + side), 1], .871 + .131 * cos(side + row))
    }
  }
}

function childChair(m: Workshop) {
  m.block(walnut, [0, .331, 0], [.364, .037, .324], .008, .041)
  m.face(paint('damask', 0x9b6647), [0, .351, 0], oval(.325, .277, .028))
  for (const side of signs) {
    for (const end of signs) {
      m.turn(rosewood, [.139 * side, 0, .127 * end], [[0, .014], [.061, .02], [.109, .016],
        [.197, .014], [.211, .021], [.304, .019], [.321, .022]], 15)
    }
    m.rod(walnut, [.138 * side, .342, -.13], [.164 * side, .687, -.176], .016, .021, 12)
    m.rod(walnut, [.139 * side, .126, -.131], [.139 * side, .126, .129], .009)
  }
  m.tube(walnut, [[-.164, .652, -.176], [0, .695, -.18], [.164, .652, -.176]], .027, 10, 14)
  for (let j = -2; j <= 2; j++) m.rod(rosewood, [.042 * j, .351, -.138], [.046 * j, .674, -.174], .009)
}

function teaService(m: Workshop) {
  consoleTable(m, .992, .772, .555, satinwood)
  for (let i = 0; i < 3; i++) {
    const a = (i - 1) * 1.877
    m.at([.311 * sin(a), .555, .26 * cos(a)], [0, a, 0], () => {
      m.turn(milk, origin, [[0, .066], [.006, .093], [.014, .098], [.015, .078], [.007, .053]], 32)
      m.hoop(blue, [0, .014, 0], .092, .0023, 28)
      m.turn(milk, origin, [[.013, .031], [.019, .038], [.046, .044], [.072, .05],
        [.075, .048], [.074, .045], [.052, .042], [.022, .032]], 29)
      m.hoop(blue, [0, .071, 0], .049, .0018, 24)
      m.tube(milk, [[.044, .064, 0], [.071, .056, 0], [.063, .031, 0], [.032, .021, 0]], .005, 8, 17)
      m.rod(bronze, [.056, .016, -.093], [.056, .016, .072], .0023, .0023, 6)
      m.bead(gilt, [.056, .016, .072], [.011, .002, .017], 12, 6)
    })
  }
  m.turn(milk, [0, .557, -.023], [[0, .061], [.024, .081], [.084, .096],
    [.127, .077], [.135, .063], [.142, .086], [.156, .059], [.167, .031], [.17, .012]], 31)
  m.hoop(blue, [0, .704, -.023], .078, .004)
  m.tube(milk, [[-.069, .609, 0], [-.121, .642, 0], [-.146, .71, 0], [-.177, .718, 0]], [.027, .019, .011], 12, 19)
  m.tube(milk, [[.062, .691, 0], [.123, .68, 0], [.12, .613, 0], [.079, .593, 0]], .011, 8, 18)
  m.bead(blue, [0, .731, -.023], .015)
}

function sewing(m: Workshop) {
  basket(m, origin, .289, .251)
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8, shade = [0x86413b, 0x969662, 0xf5cc9c, 0x7c9293][i % 4]
    const wool = paint('batiste', shade)
    m.at([.168 * sin(a), .258 + .026 * cos(i * 4), .107 * cos(a)], [i * .47, a, a], () => {
      m.bead(wool, origin, [.071, .081, .069], 18, 11)
      for (let j = 0; j < 9; j++) m.at(origin, [0, 0, .487 * j], () => {
        m.outline(tone(wool, .766), origin, oval(.139, .139, .068, 6), .0036)
      })
    })
  }
  for (const k of signs) {
    m.rod(ivory, origin, [.196 * k, .465, .041], .005)
    m.bead(rosewood, [.196 * k, .465, .041], .011)
  }
}

function bedside(p: House) {
  const shelf = p.place('The nursery ledge · tin drum and soldiers', [-4.039, 1.411, -2.607], pi / 2, 1.32, .254)
  carve(shelf, m => {
    m.block(walnut, origin, [1.303, .049, .252], .007)
    for (const k of signs) {
      m.tube(rosewood, [[k * .496, -.241, -.107], [k * .496, -.112, -.047], [k * .496, -.024, .076]], .024, 10, 14)
      m.rod(brass, [.492 * k, .023, .115], [.492 * k, .092, .115], .009)
    }
    m.rod(brass, [-.593, .087, .115], [.593, .087, .115], .006)
    m.at([-.383, .025, -.011], [0, -.18, 0], () => drum(m))
  })
  for (let i = 0; i < 5; i++) {
    p.stamp(shelf, 'Hollow cast · scarlet bandsmen', [.105 * i + .081, .0245, -.017],
      [0, .027 * i, 0], bandsman)
  }
  const wagon = p.place('ABC cart · the last toys to be put away', [1.899, 0, 4.726], -.08, .557, .381)
  wagon.scale.setScalar(.72)
  carve(wagon, cart)
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) {
    if (j === 2 && i > 2) continue
    const index = (i + 3 - j) % 3
    p.stamp(wagon, 'Alphabet block · ' + 'ABC'[index], [(i - 2.5) * .092, .187 + j * .084, j % 2 ? -.037 : .021],
      [0, .046 * sin(2 * i + j), 0], m => block(m, index))
  }
  const work = p.place('Worsted and stocking needles', [2.941, 0, -3.234], -.287, .661, .476)
  carve(work, sewing)
  // Keep the middle of the marble shelf free for Peter's foot.
  const mantel = p.place('The smallest box · a secret inside each', [3.915, 1.33, -2.768], -pi / 2)
  carve(mantel, m => {
    for (let i = 0; i < 4; ++i) {
      const w = .246 - .046 * i, d = .177 - .034 * i, y = .079 * i
      m.at([.007 * sin(i), y, 0], [0, i * .177, 0], () => {
        m.block(i % 2 ? red : blue, [0, .038, 0], [w, .075, d], .005)
        m.outline(brass, [0, .019, 0], oval(w, d, .009), .0027, 6)
        m.outline(gilt, [0, .058, 0], oval(w, d, .009), .002, 6)
        m.block(ebony, [0, .077, 0], [w + .003, .006, d + .004], .002)
        rosette(m, [0, .038, d * .5 + .002], .015)
      })
    }
  })
}

function bandsman(m: Workshop) {
  m.disc(green, [0, .004, 0], .036, .008, 16)
  m.turn(red, origin, [[.087, .021], [.109, .018], [.146, .024], [.15, .012]], 14, .671)
  m.bead(ivory, [0, .165, 0], [.014, .02, .014], 14, 7)
  m.turn(ebony, origin, [[.174, .017], [.181, .015], [.191, .021], [.22, .021], [.224, .014]], 13)
  m.hoop(yellow, [0, .189, 0], .02, .002)
  m.rod(ivory, [-.016, .139, .013], [.017, .094, .014], .0036)
  m.rod(ivory, [.016, .139, .013], [-.017, .094, .014], .0036)
  for (const k of signs) {
    m.rod(blue, [.012 * k, .016, .003], [.011 * k, .097, 0], .008, .009, 9)
    m.bead(ebony, [k * .012, .013, .013], [.009, .007, .018])
    m.bead(ebony, [.007 * k, .168, .013], .0017)
    m.tube(red, [[.019 * k, .139, 0], [.029 * k, .117, .012], [.019 * k, .149, .036]], .0061)
  }
  m.at([0, .159, .011], front, () => m.turn(brass, origin, [[0, .002], [.03, .004],
    [.055, .017], [.057, .018], [.057, .014], [.03, .003]], 14))
}
const green: Paint = paint('lacquer', 0x426242)

/** A hand on the jamb is all it takes to start another line of pencil
 * marks. Leave the old row when the room belongs to the next generation. */
function growing(p: House) {
  const door = p.place('Pencilled heights · the nursery jamb', [-1.139, .79, 5.066], pi)
  const rng = random(7563)
  const marks = (m: Workshop, young: boolean) => {
    const count = young ? 6 : 14
    for (let i = 0; i < count; ++i) {
      const x = young ? -.022 : .018, y = .016 + i * .045 + .017 * rng()
      const nib = young ? blue : paint('satin', 0x584738)
      m.rod(nib, [x - .021, y, 0], [x + .019, y + .004 * rng(), 0], .0012, .0012, 5)
      m.tube(nib, [[x, y + .006, 0], [x + .005, y + .016, 0], [x + .008, y + .008, 0]], .001)
    }
  }
  carve(door, m => marks(m, false))
  const jane = p.live('A new column · Jane', [-1.139, .79, 5.066], pi)
  carve(jane, m => marks(m, true))
  return jane
}

export function playroom(p: House, children: boolean) {
  dapple(p)
  railway(p)
  shelves(p)
  const tea = p.place('China for three · the children’s own table', [5.227, 0, -2.675], -.127, 1.041, .798)
  carve(tea, teaService)
  for (const [x, z, yaw] of [[4.831, -2.094, 2.452], [5.911, -2.627, -1.434], [5.058, -3.358, .141]]) {
    const chair = p.place('A bentwood chair for small legs', [x, 0, z], yaw, .397, .388)
    p.stamp(chair, 'Child’s chair · little spindles', origin, origin, childChair)
  }
  if (!children) return
  bedside(p)
  return growing(p)
}
