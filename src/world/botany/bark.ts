import { CatmullRomCurve3, MathUtils, Vector3 as V } from 'three'
import { random } from '../workshop'
import { Growth, radial, spiral, turn } from './growth'

const { abs, ceil, cos, floor, min, max, sin } = Math
const { smoothstep, lerp } = MathUtils
type Knot = { p: V; out: V; r: number; length: number }

// Distance to the boundary between two bark plates. The lattice wraps at
// the UV seam. Stretching and twisting the cells makes the splits diverge,
// rejoin, or end altogether instead of cutting straight grooves up the tree.
function fissures(columns: number, rand: () => number) {
  const cells = Float32Array.from({ length: columns * 32 * 3 }, rand)
  return (u: number, v: number) => {
    let first = Infinity, second = Infinity, height = 0
    const x = floor(u), y = floor(v)
    for (let j = y - 1; j <= y + 1; j++) {
      const row = (j & 31) * columns
      for (let i = x - 1; i <= x + 1; i++) {
        const k = (row + (i + columns) % columns) * 3
        const a = i + .11 + .78 * cells[k] - u, b = j + .07 + .86 * cells[k + 1] - v
        const d = a * a + b * b
        if (d < first) {
          second = first
          first = d
          height = cells[k + 2]
        } else if (d < second) second = d
      }
    }
    return smoothstep(second - first, 0, .32) * (.77 + .26 * height) - .13 * first
  }
}

/** The walk-up mesh is grown around exactly the joints used at a distance.
 * Use a separate seed stream so growing bark never moves a twig or root. */
export class OldGrowth extends Growth {
  private rand: () => number
  private tint: number
  private flares: V[] = []
  private knots: Knot[] = []

  constructor(seed: number, tint: number) {
    super()
    this.rand = random(57937 * seed + 336)
    this.tint = tint
  }

  buttress(angle: number, path: V[], radii: number[]) {
    this.flares.push(radial(angle, 1, .76 + .59 * this.rand()))
    this.skin(path, radii, 28, 'root')
  }

  feeder(path: V[], radii: number[]) {
    // Rootlets turn up through the humus before sinking back into it.
    this.sweep(path, radii, 12, 0xcbcb98, .093)
    const a = Math.atan2(path[2].x - path[0].x, path[2].z - path[0].z)
    for (const dir of [-1, 1]) {
      const trail = [path[1]]
      for (let j = 1; j <= 6; j++) {
        const bend = dir * (.25 + this.rand() * .87)
        const p = trail[j - 1].clone().add(radial(a + bend, .062 + .055 * this.rand()))
        p.y = .018 * sin(j * 1.46) + this.rand() * .012 - .086 * (j / 6) ** 3
        trail.push(p)
      }
      this.sweep(trail, [.039,.033,.03,.022,.014,.01,.004], 7, 0xe6d5a5, .1)
    }
  }

  bole(path: V[], radii: number[]) {
    for (const [i, index] of [5, 6, 7, 9, 11, 13].entries()) {
      const a = (i - 2) * spiral + .19, out = radial(a)
      const p = path[index].clone().addScaledVector(out, radii[index])
      const r = i < 2 ? .049 + .033 * this.rand() : .083 + .036 * this.rand()
      this.knots.push({ p, out, r, length: i === 3 || i === 5 ? .133 + .14 * this.rand() : 0 })
    }
    this.skin(path, radii, 192, 'bole')
    this.knots.forEach(knot => this.callus(knot))
  }

  bough(path: V[], radii: number[], rank: number) {
    if (!rank) this.skin(path, radii, 32, 'bough')
    else {
      const collar = radii.map((r, j) => r * (j === 1 ? 1.16 : 1))
      this.sweep(path, collar, rank === 1 ? 12 : 7, this.tint, .079)
    }
  }

  private skin(path: V[], radii: number[], sides: number, part: 'bole' | 'root' | 'bough') {
    const trunk = part === 'bole', root = part === 'root'
    const curve = new CatmullRomCurve3(path)
    const cols = trunk ? 32 : 7, plate = fissures(cols, this.rand)
    const phase = this.rand() * turn
    const span = max(1, Math.round(turn * radii[0] / .74))
    const axis = new V(), across = new V(1, 0, 0), front = new V(0, 0, -1)
    const radial = new V(), q = new V(), last = path[0].clone()
    const nodes = path.length - 1
    let arc = 0
    for (let i = 0; i < nodes; i++) {
      const pitch = trunk ? (path[i].y < 2.9 ? .026 : .074) : root ? .067 : .11
      const count = max(2, ceil(path[i].distanceTo(path[i + 1]) / pitch))
      for (let j = i ? 1 : 0; j <= count; j++) {
        const t = j / count, u = (i + t) / nodes
        const p = curve.getPoint(u)
        arc += last.distanceTo(p)
        last.copy(p)
        if (!trunk) {
          curve.getTangent(u, axis)
          if (abs(axis.dot(across)) > .99) across.set(0, 1, 0)
          front.crossVectors(axis, across).normalize()
          across.crossVectors(front, axis)
        }
        const r = lerp(radii[i], radii[i + 1], t)
        const collar = part === 'bough' ? .17 * Math.exp(-((u - .193) ** 2) / .005) : 0
        const damp = smoothstep(p.y, -.11, .78)
        for (let s = 0; s <= sides; s++) {
          const a = turn * s / sides
          radial.copy(across).multiplyScalar(cos(a)).addScaledVector(front, sin(a))
          let flare = 0, flow = 0
          if (trunk && p.y < 1.35) {
            for (const f of this.flares) {
              const along = f.x * radial.x + f.z * radial.z
              if (along > .84) flare += .131 * along ** 38 * (1 - smoothstep(p.y, 0, f.y))
            }
          }
          if (trunk) for (const knot of this.knots) {
            if (abs(p.y - knot.p.y) > 3 * knot.r || radial.dot(knot.out) < .4) continue
            const dx = (radial.x * knot.out.z - radial.z * knot.out.x) * r / knot.r
            const dy = (p.y - knot.p.y) / (1.46 * knot.r)
            const d = Math.sqrt(dx * dx + dy * dy)
            flow -= .8 * dx * (1 - smoothstep(d, .63, 2.1))
            // Seat the sunken knot inside the bole, lifting only its collar.
            flare += .022 * (1 - smoothstep(d, .98, 1.73)) - .079 * (1 - smoothstep(d, .51, 1.28))
          }
          const warp = .42 * sin(4 * a + arc + phase) + .19 * sin(8 * a - 6.3 * arc) + .064 * cos(21 * arc + 5 * a)
          const height = plate(cols * s / sides + warp + flow, arc * 3.4 + .28 * cos(a * 7 + phase))
          const relief = min(.031, r * .128) * (height - .6)
          const folds = .076 * cos(5 * a + arc * .8) + .042 * sin(9 * a - arc * .7) + .02 * cos(3 * a + 5 * u)
          const radius = r * (1 + folds + collar) + relief + flare
          q.copy(p).addScaledVector(radial, radius)
          const lichen = (root || damp < .97) && cos(a * 7 + 7 * arc + phase) + height > .73
          const light = (.48 + .66 * height + folds) * (.57 + .43 * damp)
          this.point(q, lichen ? 0xc5d993 : this.tint, light, span * s / sides + .035 * flow, arc / 1.37)
        }
        if (i || j) this.row(sides + 1, true)
      }
    }
  }

  /** Rolled bark around an old limb wound, then a torn cambium rim
   * surrounding successively recessed rings of exposed heartwood. */
  private callus({ p, out, r, length }: Knot) {
    const across = new V(out.z, 0, -out.x)
    const axis = out.clone().setY(length ? .61 : .23).normalize()
    const up = axis.clone().cross(across), phase = this.rand() * turn
    const jag = length ? .29 : .064, sides = 48
    const rows = [
      [1.55, -.88, .62], [1.46, -.27, .7], [1.27, .16, .88], [1.09, .39, 1],
      [.95, .49, 1.13], [.84, .45, .93], [.79, .41, .63], [.71, .36, 1.25],
      [.65, .32, 1.46], [.62, .31, 1.21], [.48, .285, 1.56], [.43, .28, 1.23],
      [.34, .26, 1.42], [.21, .217, 1], [.15, .178, .56], [.084, .13, .31],
    ]
    let end = 0
    rows.forEach(([width, push, gain], i) => {
      for (let j = 0; j <= sides; j++) {
        const a = turn * j / sides
        const split = sin(11 * a + phase) * .48 + .38 * cos(17 * a) + .27 * sin(7 * a - phase)
        const offset = r * (push + jag * split * (1 - smoothstep(i, 6, 10))) + length * smoothstep(i, 2, 5)
        const size = r * width * (1 + .09 * cos(3 * a - phase) + .046 * split)
        const q = p.clone().addScaledVector(axis, offset).addScaledVector(across, size * cos(a))
        q.addScaledVector(up, size * sin(a) * (1.44 - .31 * smoothstep(i, 0, 5)))
        end = this.point(q, i < 7 ? this.tint : 0xffdab2, gain, j / sides, .023 * i)
      }
      if (i) this.row(sides + 1, true)
    })
    const center = this.point(p.clone().addScaledVector(axis, length + .092 * r), 0x70503b, .57)
    for (let i = end - sides; i < end; i++) this.face(center, i, i + 1)
  }
}
