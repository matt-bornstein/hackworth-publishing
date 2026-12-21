import { bronze, paint } from './finishes.ts'
import { mix, sequence, tau, type P, type Workshop, type XY } from './workshop.ts'

const { sin, cos } = Math
const opal = paint('lotus')
const ribs: XY[] = [
  [.342, .214], [.37, .212], [.409, .201], [.446, .184], [.477, .162],
  [.509, .13], [.532, .091], [.549, .047],
]

// Trace the came centre lines in the original painted cartoon's 512 × 768
// coordinates. The top course of staggered lights meets the flower; the
// ends of the shorter strokes terminate at a petal, not underneath it.
const halfFlower: XY[][] = [
  [[128, 0], [128, 128]], [[0, 128], [240, 128]],
  [[64, 128], [64, 256]], [[192, 128], [192, 256]],
  [[0, 256], [91, 256]], [[132, 256], [194, 256]],
  [[256, 110], [235, 137], [216, 172], [202, 209], [194, 250], [194, 297], [200, 344], [211, 379], [223, 407]],
  [[256, 301], [246, 328], [235, 355], [227, 381], [224, 406], [225, 430], [231, 450]],
  [[202, 348], [167, 308], [140, 273], [122, 235], [111, 201], [106, 167]],
  [[106, 167], [98, 199], [92, 242], [90, 283], [94, 331], [106, 375], [124, 404]],
  [[98, 352], [68, 340], [44, 323], [24, 299], [11, 258]],
  [[11, 258], [11, 311], [16, 366], [29, 411], [47, 445], [75, 471], [112, 491], [158, 505], [196, 511], [239, 513]],
  [[225, 431], [197, 421], [151, 410], [94, 399], [46, 390]],
  [[46, 390], [59, 417], [82, 439], [111, 455], [146, 467], [180, 475], [221, 481]],
  [[203, 479], [225, 490]], [[0, 364], [16, 368]],
  [[0, 365], [11, 411], [29, 458], [59, 508], [81, 536], [110, 564]],
  [[0, 512], [62, 512]], [[194, 512], [216, 548], [231, 574]],
  [[239, 512], [233, 547], [231, 586], [234, 627], [242, 661], [256, 687]],
  [[0, 577], [50, 563], [104, 563], [151, 574], [190, 598], [215, 626], [240, 663]],
  [[0, 606], [26, 611], [45, 617]], [[0, 640], [15, 640]],
  [[0, 671], [17, 644], [46, 617], [82, 604], [128, 599], [171, 607], [206, 623], [232, 647]],
  [[0, 671], [34, 662], [81, 659], [127, 660], [188, 669], [249, 675]],
  [[64, 661], [64, 685]], [[128, 661], [128, 760]], [[192, 669], [192, 685]],
]

function drawing() {
  const paths: XY[][] = [[[256, 0], [256, 110]], [[256, 687], [256, 760]]]
  for (const stroke of halfFlower) {
    paths.push(stroke, stroke.map(([x, y]) => [512 - x, y]))
  }
  for (let k = 0; k < 4; k++) {
    const x = k * 128
    paths.push([[x, 722], [x + 64, 685], [x + 128, 722], [x + 64, 760], [x, 722]])
  }
  return paths
}

// Hand-blown glass pillows out slightly between strips of lead. Compute
// distance to the cartoon only for one repeat, not for every lamp or frame.
const nx = 32, ny = 42
const paths = drawing()
function makeRelief() {
  const height = new Float32Array((nx + 1) * (ny + 1))
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const x = 512 * i / nx, y = 768 * (1 - j / ny)
    let squared = Math.min(x, 512 - x, y, 768 - y, Math.abs(y - 685)) ** 2
    for (const path of paths) for (let k = 1; k < path.length; k++) {
      const [a, b] = path[k - 1], [c, d] = path[k]
      const dx = c - a, dy = d - b
      const f = Math.min(1, Math.max(0, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)))
      squared = Math.min(squared, (x - a - f * dx) ** 2 + (y - b - f * dy) ** 2)
    }
    height[j * (nx + 1) + i] = .0018 * (1 - Math.exp(-squared / 741))
  }
  return height
}

let glassDepth: Float32Array | undefined

/** A smooth meridian through the original shade ribs, displaced outwards
 * rather than horizontally, so even a jewel on the crown has a real bezel. */
function surface(u: number, v: number, lift = 0): P {
  const t = v * (ribs.length - 1)
  const i = Math.min(ribs.length - 2, Math.floor(t)), f = t - i
  function section(k: number) {
    const b = ribs[i][k], c = ribs[i + 1][k]
    const a = ribs[i - 1]?.[k] ?? 2 * b - c
    const d = ribs[i + 2]?.[k] ?? 2 * c - b
    const curve = mix(2 * b - a - c, 2 * c - b - d, f)
    return mix(b, c, f) + .5 * f * (1 - f) * curve
  }
  const angle = tau * u, lobe = .5 - .5 * cos(8 * angle)
  const slope = .074 + 1.136 * v
  const r = section(1) * (.983 + .017 * lobe) + lift * cos(slope)
  return [r * sin(angle), section(0) - .012 * lobe * Math.exp(-.9 * t) + lift * sin(slope), r * cos(angle)]
}

function roundel(m: Workshop, sector: number, x: number, y: number, size: number, depth: number) {
  const large = size > 20
  const n = large ? 24 : 12
  function lens(a: number, r: number) {
    const u = sector + (x + size * sin(a) * r) / 512
    const v = 1 - (y + size * cos(a) * r) / 768
    return { pos: surface(u / 8, v, .0011 + depth * (1 - r * r)), u, v }
  }
  m.patch(opal, n, large ? 7 : 4, (u, v) => {
    const glass = lens(tau * u, 1 - v)
    return [...glass.pos, 1, glass.u, glass.v]
  }, true)
  m.tube(bronze, sequence(n, i => lens(tau * i / n, 1).pos), large ? .00135 : .00081, 5, 0, true)
}

export function lotusShade(m: Workshop) {
  const depths = glassDepth ??= makeRelief()
  m.patch(opal, 8 * nx, ny, (u, v, i, j) => {
    const lift = depths[j * (nx + 1) + i % nx]
    return [...surface(u, v, lift), 1, 8 * u, v]
  }, true)
  m.tube(bronze, sequence(160, i => surface(i / 160, 0)), .0041, 7, 0, true)
  m.tube(bronze, sequence(128, i => surface(i / 128, 83 / 768, .0005)), .0015, 5, 0, true)
  for (let sector = 0; sector < 8; sector++) {
    m.tube(bronze, sequence(23, j => surface(sector / 8, j / 22)), .0027, 7)
    for (const path of paths) {
      const wire: P[] = []
      for (let j = 1; j < path.length; j++) {
        const [ax, ay] = path[j - 1], [bx, by] = path[j]
        const divisions = Math.ceil(Math.hypot(ax - bx, ay - by) / 52)
        for (let k = j === 1 ? 0 : 1; k <= divisions; k++) {
          const x = mix(ax, bx, k / divisions), y = mix(ay, by, k / divisions)
          wire.push(surface((sector + x / 512) / 8, 1 - y / 768, .00055))
        }
      }
      m.tube(bronze, wire, .00099, 5)
    }
    roundel(m, sector, 256, 476, 34, .006)
    for (let j = 0; j < 4; j++) roundel(m, sector, 64 + j * 128, 723, 16, .0033)
  }
}
