import { brass, gilt, paint, rosewood, satinwood, tone, walnut } from '../../../furniture/finishes'
import { leaf, screw } from '../../../furniture/ornament'
import { front, pi, radial, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { glazed } from './bay'
import { floors } from './floors'
import { wallpaper, type Paper } from './paper'
import { carve, cut, origin, panel, scan, type House } from './workroom'

const { sin, cos } = Math
const ceiling = 3.75, plaster = cut(0xfff5dd)
const egg = paint('satin', 0xffedae), oak = cut(0xcb9770)

function cornice(m: Workshop, x: number, w: number) {
  const cove = [[3.491, .001], [3.491, .041], [3.505, .049], [3.518, .047],
    [3.521, .031], [3.544, .043], [3.569, .045], [3.578, .064],
    [3.587, .052], [3.613, .067], [3.637, .088], [3.655, .127],
    [3.663, .169], [3.673, .178], [3.688, .173], [3.689, .209],
    [3.703, .217], [3.714, .212], [3.727, .24], [3.75, .25]]
  m.patch(plaster, 1, cove.length - 1, (u, _v, _i, j) => {
    const [y, z] = cove[j]
    return [x + w * (u - .5), y, z, .78 + .202 * sin(j * .748), x + w * u, y]
  })
  m.rod(tone(plaster, .84), [x - w / 2, 3.565, .048], [x + w / 2, 3.565, .048], .011, .011, 10)
}

function beadCourse(m: Workshop) {
  for (const side of signs) {
    m.block(cut(), [.056 * side, 0, .023], [.069, .046, .106], .004)
    m.bead(plaster, [.056 * side, -.023, .129], [.021, .023, .013], 10, 6)
    m.at([.056 * side, -.024, .126], [0, 0, side * .672], () => leaf(m, plaster, origin, -.043, .014, .003))
  }
  m.bead(plaster, [0, -.023, .136], [.012, .018, .011], 9, 5)
}

function dado(m: Workshop, passage: boolean) {
  const field = passage ? rosewood : oak
  m.block(field, [0, .491, .008], [.55, .978, .016])
  m.block(field, [-.248, .468, .026], [.059, .928, .038], .004)
  panel(m, field, [.029, .533, .017], .444, .698, passage ? walnut : satinwood)
}

function china(m: Workshop) {
  m.block(paint('lacquer', 0xece8d8), origin, [.144, .144, .022], .004)
  m.block(paint('lacquer', 0xe5e7da), [.147, 0, 0], [.144, .144, .022], .004)
}

function ceilingRose(m: Workshop) {
  m.at(origin, [pi, 0, 0], () => {
    m.turn(plaster, origin, [[0, .698], [.009, .694], [.016, .659], [.027, .636], [.023, .592],
      [.014, .569], [.021, .526], [.018, .316], [.032, .29], [.041, .219], [.046, .198],
      [.041, .17], [.069, .087], [.084, .042], [.082, 0]], 104)
    for (const [y, r] of [[.009, .683], [.026, .629], [.022, .536], [.032, .302], [.045, .195]]) {
      m.hoop(tone(plaster, .864), [0, y, 0], r, .009, 88, 8)
    }
    radial(24, a => m.at(origin, [0, a, 0], () => {
      m.at([0, .022, .277], [-pi / 2, 0, pi], () => {
        leaf(m, plaster, origin, .258, .042)
        for (const k of signs) m.at([0, .021, .003], [0, 0, .229 * k],
          () => leaf(m, plaster, origin, .169, .026, .017 * k))
      })
      m.bead(plaster, [0, .027, .584], [.046, .021, .022], 14, 6)
      m.bead(plaster, [0, .039, .244], [.025, .018, .029])
    }))
  })
}

function casing(m: Workshop, mid: number, width: number, bottom: number, top: number) {
  const h = top - bottom
  for (const k of signs) {
    const x = mid + (width / 2 + .049) * k
    m.block(oak, [x, bottom + h / 2, 0], [.101, h, .207], .006)
    for (const d of signs) {
      const z = .096 * d
      m.block(oak, [x + .043 * k, bottom + h / 2, z], [.127, h, .056], .006)
      for (const [dx, radius] of [[.011, .009], [.028, .007], [.083, .005], [.111, .012]]) {
        m.rod(dx === .083 ? satinwood : walnut, [x + dx * k, bottom, d * .124],
          [x + dx * k, top, d * .124], radius)
      }
      if (!bottom) m.block(rosewood, [x + k * .033, .116, z], [.157, .232, .113], .007)
      m.block(oak, [x + k * .031, top + .081, z], [.157, .163, .084], .006)
      m.at([x + .032 * k, top + .08, .14 * d], [d * pi / 2, 0, 0], () => {
        m.turn(walnut, origin, [[-.006, .057], [.002, .056], [.008, .041], [.013, .03], [.024, 0]], 24)
        m.hoop(satinwood, origin, .048, .0024)
      })
    }
  }
  m.block(oak, [mid, top + .081, 0], [width, .163, .247], .006)
  for (const d of signs) for (const h of [.031, .047, .107, .135]) {
    m.rod(walnut, [mid - width / 2, top + h, d * .125], [mid + width / 2, top + h, d * .125], h > .1 ? .01 : .006)
  }
  m.block(rosewood, [mid, top + .168, 0], [width + .364, .038, .313], .006)
  m.block(oak, [mid, top + .193, 0], [width + .392, .023, .332], .006)
  if (bottom) m.block(oak, [mid, bottom - .028, 0], [width + .317, .056, .361], .009)
}

function sash(m: Workshop, mid: number, w: number, low: number, top: number) {
  const count = Math.round(w / .874), h = top - low
  for (let j = 0; j < count; ++j) {
    const x = mid + (j + .5 - count / 2) * w / count, width = w / count
    for (const k of signs) {
      m.block(egg, [x + k * (width / 2 - .019), low + h / 2, 0], [.038, h, .107], .005)
      const lift = low + (k > 0 ? 0 : h / 2), z = k * .021
      for (const t of [lift + .022, lift + h / 2 - .022]) {
        m.block(egg, [x, t, z], [width - .068, .044, .043], .004)
      }
      for (const xSide of signs) {
        glazed(m, x + xSide * (width - .07) / 4, lift + h / 4, z, (width - .088) / 2, h / 2 - .09)
      }
      m.block(egg, [x, lift + h / 4, z], [.022, h / 2 - .087, .036], .003)
      m.at([x + k * .139, low + .026, .041], front, () => {
        m.block(brass, origin, [.081, .007, .028], .002)
        for (const side of signs) screw(m, [.032 * side, .004, 0], .004)
        m.tube(brass, [[-.021, 0, 0], [-.017, .033, 0], [.017, .033, 0], [.021, 0, 0]], .004, 7, 14)
      })
    }
  }
}

type Opening = [centre: number, width: number, sill?: number, head?: number]

/** One cut list for the masonry, two different skins and the plan used by
 * the reader. Local x runs along the wall, increasing in world X or Z. */
function wall(p: House, side: boolean, axis: number, start: number, end: number,
  positive?: Paper, negative?: Paper, gaps: Opening[] = []) {
  const yaw = side ? -pi / 2 : 0
  const g = p.place('Plaster lath · cut through to the next room', side ? [axis, 0, 0] : [0, 0, axis], yaw)
  const solid = (a: number, b: number, low: number, high: number) => {
    const length = b - a, x = (a + b) / 2
    if (length < .001 || high <= low) return
    if (low < 1.95) {
      if (side) p.s.block(axis, x, .273, length)
      else p.s.block(x, axis, length, .273)
    }
    carve(g, m => m.block(plaster, [x, (low + high) / 2, 0], [length, high - low, .158]),
      scan('plaster', 0xece0c8, 1.42))
    for (const k of signs) {
      const skin = k > 0 ? positive : negative
      if (!skin) continue
      const face = p.place(`Paper and rail · ${skin}`, side ? [axis - k * .079, 0, x] : [x, 0, axis + k * .079],
        yaw + (k < 0 ? pi : 0))
      // Local +Z always looks *into* its room. Register the pattern on
      // the original wall, not on the left edge of each separate board.
      const bottom = Math.max(low, skin === 'bath' ? 1.457 : .949)
      if (high > bottom) carve(face, m => {
        m.patch(cut(), 1, 1, (u, v) => {
          const dx = (u - .5) * length, y = bottom + v * (high - bottom)
          return [dx, y, .001, .965, k * x + dx, y]
        })
      }, wallpaper(skin))
      if (high === ceiling) {
        carve(face, m => cornice(m, 0, length), scan('plaster', 0xfff6e3, .51))
        const units = Math.ceil(length / .232)
        for (let j = 0; j < units; ++j) {
          p.stamp(face, 'Cornice · eggs and rolled leaves', [length * ((j + .5) / units - .5), 3.651, .012],
            origin, beadCourse, [length / units / .224, 1, 1], 1, scan('plaster', 0xfff6e3, .51))
        }
      }
      if (low < 2.971 && high > 3.006) carve(face, m => {
        m.block(oak, [0, 2.989, .022], [length, .059, .044], .005)
        m.rod(satinwood, [-length / 2, 3.01, .044], [length / 2, 3.01, .044], .009)
        m.rod(rosewood, [-length / 2, 2.961, .046], [length / 2, 2.961, .046], .006)
      }, scan('timber', 0xf5c69b, .949))
      if (low) continue
      const bath = skin === 'bath', dark = skin === 'passage'
      if (bath) {
        const count = Math.ceil(length / .29)
        for (let j = 0; j < count; ++j) for (let row = 0; row < 10; ++row) {
          p.stamp(face, 'Glazed wall tiles · celadon', [length * ((j + .25) / count - .5), .0735 + row * .147, .012],
            origin, china, [length / count / .294, 1, 1], row === 8 ? .69 : 1)
        }
      } else {
        const count = Math.ceil(length / .618)
        for (let j = 0; j < count; ++j) p.stamp(face, `Fielded dado · ${dark ? 'hall' : 'room'}`,
          [length * ((j + .5) / count - .5), 0, 0], origin, m => dado(m, dark),
          [length / count / .55, Math.min(1, high / .99), 1], .956 + .049 * cos(j * 7.61),
          scan('timber', 0xebccab, .961))
      }
      carve(face, m => {
        const wood = dark ? rosewood : oak
        m.block(wood, [0, .078, .03], [length, .156, .06], .005)
        for (const h of [.037, .147, .163]) m.rod(wood, [-length / 2, h, .059], [length / 2, h, .059], .007)
        const height = Math.min(high - .037, bath ? 1.46 : .982)
        m.block(wood, [0, height, .03], [length, .071, .068], .007)
        m.rod(satinwood, [-length / 2, height + .019, .064], [length / 2, height + .019, .064], .009)
        m.rod(rosewood, [-length / 2, height - .028, .058], [length / 2, height - .028, .058], .011)
      }, scan('timber', 0xebccab, .961))
    }
  }
  let u = start
  for (const [pos, width, sill = 0, head = 2.65] of gaps) {
    const a = pos - width / 2, b = pos + width / 2
    solid(u, a, 0, ceiling)
    solid(a, b, 0, sill)
    solid(a, b, head, ceiling)
    carve(g, m => casing(m, pos, width, sill, head), scan('timber', 0xffe2ca, .89))
    if (sill) carve(g, m => sash(m, pos, width, sill, head))
    u = b
  }
  solid(u, end, 0, ceiling)
}

function stair(p: House) {
  const lip = 7.4, run = .249, rise = .169, steps = 20
  const g = p.place('The stair · turned spindles down to the second floor', [0, 0, lip])
  // The observer stops at the head of the stair. Liza, Nana and the boys
  // can keep their feet on the actual treads on the far side of that stop.
  p.s.heightAt = (x, z) => Math.abs(x) < 1.114 && z > lip
    ? -rise * Math.min(steps, Math.ceil((z - lip) / run)) : 0
  p.s.block(0, 8.05, 2.422, 1.38)
  for (const k of signs) {
    carve(g, m => {
      const x = 1.127 * k
      m.turn(rosewood, [x, -.078, 0], [[0, .068], [.164, .069], [.21, .056],
        [.315, .073], [.399, .049], [.836, .053], [.867, .068], [1.012, .068], [1.061, .051]], 26)
      m.flutes(walnut, [x, 0, 0], 16, [[.326, .057, 0], [.389, .061, .006], [.713, .061, .006], [.752, .058, 0]])
      m.bead(walnut, [x, 1.053, 0], [.071, .092, .071], 26, 13)
      m.hoop(brass, [x, 1.007, 0], .065, .006)
      m.rod(rosewood, [x, .924, 0], [x, .924, 1.18], .047, .047, 19)
      m.rod(walnut, [k * 1.054, .883, 0], [k * 1.054, -2.492, 4.975], .047, .047, 19)
      m.block(rosewood, [x, .047, .586], [.082, .094, 1.172], .009)
      m.block(plaster, [k * 1.16, -1.97, 2.51], [.121, 3.933, 5.015])
      m.block(rosewood, [k * 1.115, -1.914, 2.495], [.093, 3.832, 4.79])
    }, scan('plaster', 0xffe5b2, .727))
    for (let j = 0; j < 7 + steps; j++) {
      const flat = j < 7
      p.stamp(g, 'Landing · walnut baluster', [k * (flat ? 1.127 : 1.054),
        flat ? .076 : -rise * (j - 6), flat ? .174 * (j + 1) : run * (j - 6) - .068], origin, m => {
        m.turn(walnut, origin, [[0, .027], [.061, .027], [.091, .041], [.14, .022],
          [.201, .031], [.265, .028], [.276, .018], [.56, .021], [.611, .039], [.648, .03],
          [.706, .024], [.753, .039], [.814, .021], [.862, .025]], 16)
        for (const y of [.266, .642]) m.hoop(brass, [0, y, 0], .029, .0027)
      })
    }
  }
  carve(g, m => {
    for (let i = 0; i < steps; i++) {
      const y = -rise * (i + 1), z = run * i
      m.block(oak, [0, y - .023, z + .127], [2.24, .046, .28], .005)
      m.block(oak, [0, y + .069, z], [2.24, .208, .033])
      m.block(paint('damask', 0x8e4531), [0, y + .003, z + .122], [1.302, .006, .253])
      m.rod(brass, [-.687, y + .014, z + .228], [.687, y + .014, z + .228], .008)
      for (const end of signs) m.bead(gilt, [.681 * end, y + .017, z + .228], .014)
    }
    m.block(oak, [0, -3.461, 5.376], [2.34, .146, 1.071])
    m.block(oak, [0, .164, 5.926], [2.52, 7.449, .101])
    for (const k of signs) m.block(oak, [k * 1.16, 1.883, 3.554], [.125, 3.776, 4.751])
  }, scan('timber', 0xd5af88, .936))
}

export function house(p: House, memory: boolean) {
  floors(p)
  const main = memory ? 'memory' : 'night'
  wall(p, false, -3.8, -10.5, -4.25, 'parents', undefined, [[-7.425, 2.397, 1.38, 3.167]])
  wall(p, false, -3.8, -4.25, -1.94, main)
  wall(p, false, -3.8, 1.94, 4.25, main)
  wall(p, false, -3.8, 4.25, 10.5, 'day', undefined, [[7.411, 2.85, .912, 3.192]])
  wall(p, true, -10.5, -3.8, 1.1, undefined, 'parents')
  wall(p, true, -10.5, 1.1, 8.6, undefined, 'passage')
  wall(p, true, -7.65, 1.1, 5.2, 'passage', 'bath', [[3.364, 1.302]])
  wall(p, false, 1.1, -10.5, -7.65, 'passage', 'parents', [[-9.01, 1.4]])
  wall(p, false, 1.1, -7.65, -4.25, 'bath', 'parents', [[-5.25, 1.36]])
  wall(p, true, -4.25, -3.8, 1.1, 'parents', main)
  wall(p, true, -4.25, 1.1, 5.2, 'bath', main, [[2.45, 1.55]])
  wall(p, true, 4.25, -3.8, 5.2, main, 'day', [[.25, 1.9]])
  wall(p, true, 10.5, -3.8, 5.2, 'day')
  wall(p, true, 10.5, 5.2, 8.6, 'passage')
  wall(p, false, 5.2, -10.5, -7.65, 'passage', 'passage', [[-9.01, 1.4]])
  wall(p, false, 5.2, -7.65, -4.25, 'passage', 'bath')
  wall(p, false, 5.2, -4.25, 4.25, 'passage', main, [[0, 2.1]])
  wall(p, false, 5.2, 4.25, 10.5, 'passage', 'day', [[6, 1.65]])
  wall(p, false, 8.6, -10.5, 10.5, undefined, 'passage', [[0, 2.226, 0, 3.12]])
  stair(p)
  const sky = p.place('Fibrous plaster · pressed ceiling roses', origin)
  carve(sky, m => {
    m.block(plaster, [0, 3.814, 2.4], [21.15, .128, 12.53])
    m.block(plaster, [0, 3.814, -4.256], [4.05, .128, .894])
    m.block(plaster, [0, 3.814, 10.415], [2.43, .128, 5.82])
  }, scan('plaster', 0xfff7e4, 1.303))
  for (const [x, z, r] of [[0, .642, 1.21], [-7.412, -1.318, .904], [7.41, .512, 1.04], [-5.9, 6.9, .714], [5.9, 6.9, .714]]) {
    const at: P = [x, ceiling, z]
    p.stamp(sky, 'Pressed rose · water-leaves', at, origin, ceilingRose, [r, .43, r], 1, scan('plaster', 0xfff7ea, .612))
    for (let j = 0; j < 24; j++) {
      const angle = j * tau / 24
      p.stamp(sky, 'Outer beading · turned rosettes', [x + r * .733 * sin(angle), ceiling - .004, z + r * .733 * cos(angle)],
        [0, angle, 0], m => m.bead(cut(), origin, [.033, .013, .019], 10, 5), [r, 1, r], 1, scan('plaster'))
    }
  }
  return (jane: boolean) => { wallpaper(main).color.setHex(jane ? 0xffdbce : 0xffffff) }
}
