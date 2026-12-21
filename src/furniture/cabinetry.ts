import {
  brass, bronze, ebony, gilt, mahogany, paint, rosewood, satinwood, tone, walnut,
} from './finishes.ts'
import { garland, leaf, rosette, screw, shell } from './ornament.ts'
import { ogee, spandrels } from './joinery.ts'
import { front, model, oval, pi, sequence, signs, tau, type P, type Workshop, type XY } from './workshop.ts'

const darkOak = tone(rosewood, .72)
const baize = paint('batiste', 0x385849)

/** A cast escutcheon with a pair of pins, a pivoting bail and a turned grip.
 * This tooling plane is rotated onto the drawer front by the caller. */
function dropPull(m: Workshop) {
  m.turn(bronze, [0, 0, 0], [[-.003, .026], [.002, .027], [.0035, .024]], 18, .69)
  m.outline(gilt, [0, .0033, 0], oval(.04, .022, .01, 3), .0013)
  for (const s of signs) {
    screw(m, [s * .014, .0035, 0], .0031, gilt)
    m.bead(brass, [s * .006, .007, 0], [.004, .007, .004], 8)
  }
  m.rod(bronze, [-.009, .011, 0], [.009, .011, 0], .0024)
  m.tube(brass, sequence<P>(19, i => {
    const t = i / 18
    return [.018 * Math.sin(tau * t), .011 + .003 * Math.sin(pi * t), .017 * (1 - Math.cos(tau * t))]
  }), [.0022, .0024, .0032, .0024, .0022], 8)
  m.at([0, .014, .033], [0, 0, -pi / 2], () => {
    m.turn(gilt, [0, 0, 0], [
      [-.008, .003], [-.006, .004], [-.004, .0034], [0, .0044], [.004, .0034], [.006, .004], [.008, .003],
    ], 8, 1, false)
  })
}

function drawer(m: Workshop, x: number, y: number, w: number, h: number) {
  m.block(rosewood, [x, y, .366], [w, h, .028], .005)
  m.at([x, y, .379], front, () => {
    // A raised field, sinking quirk and narrow cock bead. The brass pulls
    // land on the same plane as before, just inside the moulded shoulder.
    const profile = [
      [0, .023, .53], [.004, .024, .91], [.0065, .027, 1], [.0069, .031, .89],
      [.005, .033, .65], [.005, .035, .56], [.007, .037, .9], [.009, .041, 1],
    ]
    m.mould(walnut, [0, 0, 0], profile.map(([rise, inset, shade]) =>
      [rise, oval(w - inset, h - .92 * inset, .009, 3), shade]))
  })
  m.at([x, y, .388], front, () => {
    m.outline(satinwood, [0, .0005, 0], oval(w - .048, h - .04, .008, 2), .0015)
    m.disc(brass, [0, .001, -.015], .011, .002, 16)
    m.turn(gilt, [0, .001, -.003], [[0, .008], [.0012, .007]], 10, 1.52)
    m.hoop(bronze, [0, .002, -.015], .009, .001, 12)
    m.disc(ebony, [0, .0025, -.015], .0035, .002, 8)
    m.block(ebony, [0, .0035, -.007], [.004, .002, .012])
  })
  for (const s of signs) {
    m.at([x + s * .279 * w, y + .007, .391], front, () => dropPull(m))
  }
}

/** Leather writing surface and brass drop pulls. The knee opening is at +Z. */
export function desk() {
  return model('Twin pedestal writing desk', m => {
    ogee(m, rosewood, [0, .749, 0], [1.7, .059, .82], .033)
    m.outline(brass, [0, .765, 0], oval(1.698, .818, .032, 5), .0027)
    m.block(mahogany, [0, .712, 0], [1.655, .026, .792], .006, .022)
    m.face(baize, [0, .78, 0], oval(1.512, .665, .038))
    for (const margin of [0, .019, .026]) {
      m.outline(gilt, [0, .78, 0], oval(1.512 - 2 * margin, .665 - 2 * margin, .037 - .3 * margin), .0016)
    }
    for (const s of signs) {
      const x = s * .587
      for (const z of signs) {
        m.at([s * .695, .78, z * .268], [-pi / 2, 0, 0], () => {
          rosette(m, [0, 0, 0], .012)
          for (const angle of [0, pi / 2]) {
            m.at([0, 0, 0], [0, 0, Math.atan2(s, z) + angle * s * z], () =>
              leaf(m, gilt, [0, .012, .0001], .057, .005, -.012 * s))
          }
        })
      }
      m.block(darkOak, [x, .385, -.014], [.438, .668, .74], .012)
      for (const [base, w, h, d] of [[.024, .448, .048, .752], [.068, .47, .04, .797], [.097, .454, .022, .775]]) {
        m.block(rosewood, [x, base, 0], [w, h, d], .007, .019)
      }
      m.outline(brass, [x, .088, 0], oval(.458, .78, .017), .0026)
      // A fielded panel on each outside face and the back, so it also works
      // as a freestanding desk viewed from the other side of the room.
      m.at([x + s * .221, .4, -.012], [0, s * pi / 2, 0], () => {
        m.block(mahogany, [0, 0, 0], [.67, .533, .019], .007)
        m.block(walnut, [0, 0, .011], [.615, .479, .017], .007)
        m.at([0, 0, .021], front, () => m.outline(satinwood, [0, 0, 0], oval(.569, .43, .021), .002))
        spandrels(m, [0, 0, .0195], .539, .402, .087)
        garland(m, [0, -.012, .02], .374, satinwood)
        shell(m, [0, -.012, .022], .053, mahogany)
      })
      m.block(rosewood, [x, .401, -.382], [.388, .544, .022], .008)
      m.block(walnut, [x, .401, -.393], [.339, .489, .015], .006)
      m.at([x, .401, -.4005], [0, pi, 0], () => {
        spandrels(m, [0, 0, 0], .293, .437, .071)
        m.at([0, 0, 0], front, () => m.outline(satinwood, [0, .001, 0], oval(.307, .45, .012), .0023))
      })
      for (let i = 0; i < 4; i++) drawer(m, x, .182 + i * .147, .39, .14)
      for (const end of signs) {
        m.block(mahogany, [x + end * .207, .404, .364], [.023, .59, .042], .004)
        m.rod(satinwood, [x + end * .207, .121, .385], [x + end * .207, .685, .385], .002)
      }
    }
    m.block(darkOak, [0, .669, 0], [.746, .1, .742])
    m.block(rosewood, [0, .482, -.356], [.758, .338, .038], .01)
    m.block(walnut, [0, .479, -.379], [.674, .255, .017], .007)
    m.at([0, .479, -.3875], [0, pi, 0], () => {
      spandrels(m, [0, 0, 0], .612, .193, .076)
      garland(m, [0, -.018, .003], .368, mahogany)
      shell(m, [0, -.018, .006], .062, brass)
    })
    drawer(m, 0, .661, .714, .096)
  })
}

// These are the individually tooled spines in bindings.webp (16 across,
// two rows). Match the cover boards to the Morocco leather at the hinge.
const covers = [
  0x692d26, 0x255049, 0x503125, 0x6e4030, 0x885938, 0x2f363e, 0x964f34, 0x442929,
  0x4f281d, 0x375051, 0x375051, 0x375051, 0x87603d, 0x2e4c36, 0x4c3541, 0x6c2222,
  0x783228, 0x783228, 0x783228, 0x4e241c, 0x403728, 0x965330, 0x163d40, 0x1c3532,
  0x9b7242, 0x6a2922, 0x824834, 0x373338, 0x383d4e, 0x436155, 0x784324, 0x473c2a,
].map(c => paint('satin', c))
const leather = paint('bindings')
const pages = paint('satin', 0xd5b887)

// The raised sewing supports follow the actual gilt bands of the 768px
// spine painting. Separate shoulders for each cord stop the entire section
// between two supports turning into a long, painted ramp.
type Spine = [v: number, bulge: number, shade: number][]
const raised: Spine = [[0, -.004, .67], [.009, 0, .93]]
for (const row of [742, 584, 430, 274, 112]) {
  const v = (1 - row / 768 - .004) / .992
  raised.push([v - .016, 0, .82], [v - .008, .0023, .97], [v + .003, .0031, 1.08], [v + .014, 0, .93])
}
raised.push([.96, 0, .97], [.984, .0023, 1.05], [.993, .0017, .86], [1, -.004, .71])
const plain: Spine = [[0, -.004, .72], [.019, .001, .94], [.071, 0, 1], [.93, 0, 1], [.98, .001, .98], [1, -.004, .8]]

function volume(m: Workshop, id: number, w: number, h: number, d: number, light: number, detailed: boolean) {
  const cover = tone(covers[id], light)
  // The boards stand proud of the page edges; the paper block is slightly
  // concave at the head. Leave the spine lip rounded over the sewing.
  for (const s of signs) {
    m.block(cover, [s * (w - .0032) / 2, h / 2, -d / 2], [.0032, h, d])
  }
  m.block(tone(pages, (.57 + .041 * (id % 7)) * light),
    [0, h / 2, -.5 * d + .002], [w - .0064, h - .009, d - .006])
  m.patch(tone(pages, .72 * light), 4, 1, (u, v) =>
    [(u - .5) * (w - .006), h - .002 - .0018 * Math.sin(pi * u), -.002 - v * (d - .009),
      .7 + .21 * Math.sin(pi * u) + .07 * (id % 3)])
  const sewn = w > .052
  const ribs = sewn ? raised : plain
  m.patch(tone(leather, light), detailed && sewn ? 8 : 5, ribs.length - 1, (u, _v, _i, j) => {
    const [v, bulge, value] = ribs[j]
    const bow = Math.sin(pi * u)
    const hinge = Math.exp(-450 * (Math.min(u, 1 - u) - .111) ** 2)
    const z = -.001 + (.115 * w + .004) * bow + bulge * bow ** .42 - .0016 * hinge
    const shade = (.62 + .38 * bow - .16 * hinge) * value
    return [(u - .5) * w, v * h, z, shade, (id % 16 + .02 + .96 * u) / 16,
      (1 - Math.floor(id / 16) + .004 + .992 * v) / 2]
  })
}

/** A deterministic mix of sets, individual titles, leaning and stacked books. */
function library(m: Workshop, layout: number) {
  let seed = 1922 + layout * 2187
  const random = () => {
    seed = (1664525 * seed + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let shelf = 0; shelf < 6; shelf++) {
    const y = .181 + shelf * .375
    const stack = (shelf + layout) % 3 === 1
    const tilt = (shelf + layout) % 3 === 2
    const dir = (layout + shelf) % 2 ? -1 : 1
    let x = -.582, end = stack ? .269 : tilt ? .467 : .582
    let i = 0
    const series = [9, 16, 0, 21][(layout + shelf) % 4]
    const offset = Math.floor(random() * 12)
    const setHeight = .254 + random() * .066
    const setWidth = .044 + random() * .027
    const depthBias = .08 + random() * .031
    let previous = -1
    while (x < end - .035) {
      const same = i >= offset && i < offset + 3
      let id = same ? series + i - offset : Math.floor(random() * 32)
      if (!same && id === previous) id = (id + 7) % 32
      previous = id
      const height = same ? setHeight : .207 + .117 * random()
      const width = Math.min(end - x, same ? setWidth : .032 + .042 * random())
      const depth = .62 * height + .028
      const z = same ? depthBias : Math.max(depth - .154, depthBias - .02 + .039 * random())
      const shade = same ? .99 : .76 + .42 * random()
      m.at([dir * (x + width / 2), y, z], [0, (random() - .5) * .012, 0], () =>
        volume(m, id, width, height, depth, shade, shelf >= 2 && shelf <= 4))
      x += width + .002
      i++
    }
    if (stack) {
      const stackHeight = 3 + Math.floor(random() * 3)
      for (let j = 0; j < stackHeight; j++) {
        m.at([dir * (.294 + random() * .017), y + .029 + .058 * j, .126 - .031 * random()],
          [0, random() * .08 - .04, -dir * pi / 2], () =>
            volume(m, (shelf + j * 5 + layout * 3) % 32, .057, .258 - .008 * j, .192, 1, true))
      }
    } else if (tilt) {
      m.at([.54 * dir, y + .006, .098], [0, 0, .19 * dir], () =>
        volume(m, shelf + 20 + layout, .056, .31, .202, 1.14, true))
    }
  }
}

function libraryFrame() {
  return model('Mahogany library · tooled Morocco leather', m => {
    m.block(tone(darkOak, .39), [0, 1.285, -.176], [1.276, 2.475, .032])
    for (const s of signs) {
      m.block(darkOak, [s * .633, 1.267, -.017], [.085, 2.424, .336], .009)
      m.block(rosewood, [s * .633, 1.291, .147], [.102, 2.245, .05], .007)
      // Pilaster fluting and brass-inlaid capitals.
      m.patch(mahogany, 40, 3, (u, v, _i, j) => {
        const rib = (1 + Math.cos(5 * tau * u)) * .5
        const y = [.276, .304, 2.267, 2.294][j]
        return [s * .633 + .083 * (u - .5), y, .173 + .008 * rib * (v === 0 || v === 1 ? .17 : 1),
          .51 + .52 * rib, y, u * .4]
      })
      for (const y of [.21, 2.364]) {
        m.block(mahogany, [s * .633, y, .152], [.114, .118, .087], .008)
        rosette(m, [s * .633, y, .193], .036)
      }
      for (const y of [.276, 2.293]) m.block(brass, [s * .633, y, .164], [.113, .014, .064], .004)
      m.block(rosewood, [s * .677, 1.27, -.024], [.018, 2.237, .237], .006)
      m.block(walnut, [s * .684, 1.27, -.024], [.013, 2.168, .183], .004)
    }
    // Only the shelf nose is visible. Extrude its cross-section along the
    // rail instead of machining mouldings around the concealed shelf edges.
    const nose: XY[] = [
      [.019, .149], [.019, .13], [-.019, .13], [-.019, .156],
      [-.018, .161], [-.015, .164], [-.012, .164], [-.009, .16], [-.008, .157],
      [-.005, .159], [-.003, .163], [0, .164], [.003, .162], [.006, .158],
      [.01, .158], [.013, .163], [.016, .161],
    ]
    for (let i = 0; i < 7; i++) {
      const y = .164 + i * .375
      m.block(darkOak, [0, y, -.018], [1.21, .034, .329], .004)
      m.at([0, y, 0], [0, 0, -pi / 2], () => m.mould(mahogany, [0, 0, 0], [[-.593, nose], [.593, nose]]))
      m.block(satinwood, [0, y + .005, .162], [1.18, .004, .006])
    }
    for (const [y, w, h, d] of [[.027, 1.425, .054, .395], [.085, 1.38, .066, .375],
      [.134, 1.422, .041, .392], [2.456, 1.394, .117, .378], [2.551, 1.42, .039, .386],
      [2.583, 1.45, .034, .4]]) {
      m.block(rosewood, [0, y, 0], [w, h, d], .007, .017)
    }
    for (const [y, w, d] of [[.058, 1.401, .39], [2.429, 1.395, .38], [2.549, 1.425, .389]]) {
      m.outline(brass, [0, y, 0], oval(w, d, .02), .003)
    }
    // Each dentil casts a separate shadow under the projecting cornice.
    for (const x of sequence(31, i => (i - 15) * .044)) {
      m.block(mahogany, [x, 2.521, .155], [.026, .036, .074])
    }
    m.block(darkOak, [0, 2.522, -.021], [1.39, .036, .334])
    garland(m, [0, 2.453, .192], .535, brass)
    shell(m, [0, 2.451, .192], .055, gilt)
  })
}

// Adjacent cases in the library must not display identical runs of books.
// Keep the large carved frame shared and bound the cache to four arrangements.
let nextLayout = 0
export function bookcase() {
  const frame = libraryFrame()
  const layout = nextLayout
  nextLayout = (layout + 1) % 4
  const books = model(`Library bindings · ${layout}`, m => library(m, layout))
  frame.add(...books.children)
  return frame
}
