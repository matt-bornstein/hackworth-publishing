import { Color, DoubleSide, Vector2, type BufferGeometry, type Vector3 } from 'three'
import { Cut, clamp, ease, mix, v } from './cut'
import type { PortraitFit as Fit } from '../portrait'

const { abs, atan2, cos, max, min, PI, sin } = Math
export const degree = PI / 180
export { mix }
export const smooth = (t: number) => ease(0, 1, t)
export const stations = <T>(n: number, fn: (t: number, i: number) => T) =>
  Array.from({ length: n + 1 }, (_, i) => fn(i / n, i))

// A drawing board looking down on the head. Distances here are angles
// from the crown, not distances from the bone or radii of a model skull.
export const q = (x: number, z: number) => new Vector2(x, z)
export const polar = (a: number, b: number) => q(b * sin(a * degree), b * cos(a * degree))
export const direction = (a: number, b: number) =>
  v(sin(a * degree) * sin(b * degree), cos(b * degree), cos(a * degree) * sin(b * degree))

/** Intersect rays from inside the head with the actual bind-pose triangles.
 * For each facet store the rows of [a b c]⁻¹. Their products with a ray
 * are barycentrics divided by distance. Keep the outer hit (ears, folds).
 * Index the *directions*, so a comb doesn't search the body for each hair. */
export function measure(g: BufferGeometry, center: Vector3) {
  const p = g.attributes.position, ids = g.index!.array
  const points = Array.from({ length: p.count }, (_, i) => v().fromBufferAttribute(p, i).sub(center))
  const unit = points.map(x => x.clone().normalize())
  const cells: Vector3[][] = []
  const bin = (x: number) => Math.floor(30 * clamp((x + 1) / 2))
  const key = (x: number, y: number, z: number) => (x * 31 + y) * 31 + z
  for (let i = 0; i < ids.length; i += 3) {
    const j = ids[i], k = ids[i + 1], l = ids[i + 2]
    const a = points[j], b = points[k], c = points[l]
    if (max(a.y, b.y, c.y) < -.13) continue
    const ab = v().crossVectors(a, b), det = ab.dot(c)
    if (abs(det) < 1e-15) continue
    const bc = v().crossVectors(b, c).divideScalar(det), ca = v().crossVectors(c, a).divideScalar(det)
    ab.divideScalar(det)
    const u = unit[j], w = unit[k], h = unit[l]
    // Conservative allowance for projecting the three chords out to the sphere.
    const sag = 1 - min(u.dot(w), w.dot(h), h.dot(u))
    const lo = u.clone().min(w).min(h).addScalar(-sag)
    const hi = u.clone().max(w).max(h).addScalar(sag)
    for (let x = bin(lo.x); x <= bin(hi.x); x++) for (let y = bin(lo.y); y <= bin(hi.y); y++) {
      for (let z = bin(lo.z); z <= bin(hi.z); z++) (cells[key(x, y, z)] ??= []).push(bc, ca, ab)
    }
  }
  return (d: Vector3) => {
    const faces = cells[key(bin(d.x), bin(d.y), bin(d.z))]
    let radius = 0
    if (faces) for (let i = 0; i < faces.length; i += 3) {
      const a = d.dot(faces[i]), b = d.dot(faces[i + 1]), c = d.dot(faces[i + 2])
      if (min(a, b, c) >= -1e-7) radius = max(radius, 1 / (a + b + c))
    }
    return radius
  }
}

export type Pattern = {
  dye: [root: number, light: number]
  line: [rightRecess: number, peak: number, leftRecess: number, sideburn: number, nape: number]
  loft: [sides: number, crown: number] // millimetres before dressing
  part?: number
}

type Sample = (u: number, t: number, i: number) => [Vector3, Color]

/** One opaque, head-bound surface with a continuous foundation and layered
 * relief. Each independent stroke grows from the face, not the foundation. */
export class Comb {
  readonly center: Vector3
  readonly mm: number
  readonly radius: (d: Vector3) => number
  readonly style: Pattern
  private root: Color
  private light: Color
  private cut = new Cut()
  private uv: number[] = []
  private contour: number[] = []
  private roots: number[] = []

  constructor(f: Fit, style: Pattern) {
    this.center = f.p.eyeL.clone().lerp(f.p.eyeR, .5)
    this.center.z = f.p.head.z
    this.radius = measure(f.face.geometry, this.center)
    this.mm = this.radius(v(0, 1, 0)) / 113
    this.style = style
    this.root = new Color(style.dye[0])
    this.light = new Color(style.dye[1])
  }

  pigment(light: number) {
    return this.root.clone().lerp(this.light, clamp(light))
  }

  // Front, recessed corners, temples, tapered points in front of the ears,
  // the ear cutouts and the nape. A few tenths of a degree break the edge.
  edge(a: number) {
    const [r, p, l, side, nape] = this.style.line
    const w = abs(a), c = a < 0 ? r : l
    const at = (x: number, y: number, lo: number, hi: number) => mix(x, y, smooth((w - lo) / (hi - lo)))
    const temple = 49 + .27 * c
    const line = w < 28 ? at(p, c, 0, 28)
      : w < 54 ? at(c, temple, 28, 54)
      : w < 63 ? at(temple, 77, 54, 63)
      : w < 70 ? at(77, side, 63, 70)
      : w < 80 ? at(side, 78, 70, 80)
      : w < 99 ? 78
      : w < 116 ? at(78, nape - 12, 99, 116)
      : at(nape - 12, nape, 116, 159)
    return line + .71 * sin(11 * a * degree) + .42 * cos(27 * a * degree) + .34 * sin(49 * a * degree)
  }

  part(z: number) {
    return (this.style.part ?? 0) * (.77 + .005 * z) + 2 * sin((z - 18) / 14)
  }

  // Radial section through the roots. Subtract a narrow furrow along the
  // part, bevel the hairline down into the skin and thin the nape.
  private section(a: number, b: number) {
    const [side, top] = this.style.loft
    const { x, y: z } = polar(a, b)
    const parted = this.style.part !== undefined
    const u = parted ? abs(x - this.part(z)) : z, t = parted ? z + .22 * u : x
    const gap = parted ? Math.exp(-((u / 2.35) ** 2)) * smooth((z + 30) / 20) : 0
    const ridge = sin(.49 * t + .079 * u + .53 * sin(u * .12)) + .5 * sin(t * 1.14 - .3 * u)
    const body = mix(side, top, smooth((84 - b) / 46)) * mix(1, .57, smooth((b - 73) / 42))
    const feather = smooth((this.edge(a) - b) / 10)
    // Even a very fine part must clear the Face worker's 1.2 mm midpoint relief.
    const height = mix(-.42, max(1.55, body * (1 - .62 * gap + .072 * ridge)), feather)
    return { height, light: .055 + .04 * ridge + .041 * feather - .13 * gap }
  }

  at(d: Vector3, lift: number) {
    return this.center.clone().addScaledVector(d, this.radius(d) + this.mm * lift)
  }

  // Cut supplies the indexed topology, packed normals, skin and RGBA. Scale
  // each chart to the grain tile, keeping U down the shaft and enough margin
  // for the detail worker's sub-mm ribbons on either side of an edge.
  sheet(n: number, m: number, length: number, width: number, sample: Sample, rooted = true) {
    const start = this.uv.length / 2
    if (rooted) this.roots.push(start + (n + 1) * Math.floor(m / 2))
    const du = min(.94, length / 480), dv = min(.94, width / 264)
    const u0 = .025 + (.95 - du) * ((start * 71) % 97) / 97
    const v0 = .025 + (.95 - dv) * ((start * 37) % 103) / 103
    this.cut.grid(n, m, (u, t) => {
      this.uv.push(Math.round((u0 + u * du) * 65535), Math.round((v0 + t * dv) * 65535))
      const [point, color] = sample(u, t, Math.round(u * n))
      return [point, color, 'head']
    })
  }

  foundation() {
    // A square-to-disc chart avoids both a seam behind the ear and the
    // collapsed ring of triangles at the pole of a latitude grid. Turn
    // the grain across the crown for cuts brushed out from a part.
    const n = 60, parted = this.style.part !== undefined
    this.sheet(n, n, 375, 235, (u, t) => {
      const x = parted ? 2 * u - 1 : 1 - 2 * t, z = parted ? 1 - 2 * t : 1 - 2 * u
      const r = max(abs(x), abs(z))
      const a = atan2(x, z) / degree
      const b = r * mix(77 - 30 * cos(a * degree), this.edge(a), smooth(r))
      const { height, light } = this.section(a, b)
      return [this.at(direction(a, b), height), this.pigment(light)]
    }, false)
    // Actual vertex indices in order around the hairline.
    for (let i = 0; i < n; i++) this.contour.push(i)
    for (let i = 0; i < n; i++) this.contour.push(n + i * (n + 1))
    for (let i = 0; i < n; i++) this.contour.push((n + 1) ** 2 - 1 - i)
    for (let i = n; i > 0; i--) this.contour.push(i * (n + 1))
  }

  /** A convex blade laid along a guide. Both edges bed into the surrounding
   * hair; the ridge can lift out into a free, twisted point. Keep the last
   * cross-section finite even on the finest outriders. */
  lock(path: (u: number) => Vector2, width: number, rise: number, kick: number, light: number, n = 8) {
    const fine = width < 3
    const line = stations(n, u => {
      const p = path(u), a = atan2(p.x, p.y) / degree
      const end = this.edge(a)
      const spill = max(0, p.length() - end)
      return direction(a, min(p.length(), end) + 6 * Math.tanh(spill / 6))
    })
    let length = 0
    const frames = line.map((d, i) => {
      const prev = line[max(0, i - 1)], next = line[min(n, i + 1)]
      length += d.distanceTo(prev) * 100
      const across = d.clone().cross(next.clone().sub(prev)).normalize()
      return { d, across, radius: this.radius(d) }
    })
    this.sheet(n, fine ? 1 : 4, max(length, 5), width, (u, t, i) => {
      const { d, across, radius } = frames[i]
      const side = t * 2 - 1, arch = sin(PI * u), taper = (.38 + .62 * smooth(u * 4)) * (1 - .948 * u ** 2.4)
      const normal = d.clone().addScaledVector(across, side * width * .5 * taper * this.mm / radius).normalize()
      const a = atan2(normal.x, normal.z) / degree, b = Math.acos(normal.y) / degree
      const { height } = this.section(a, b)
      const ridge = fine ? 1 : 1 - side * side
      const roll = rise * arch * (1.15 * ridge - .15) + kick * u * u
      const lift = mix(-.48, max(0, height) + roll, smooth(6 * u))
      const dye = light * (.35 + .53 * ridge + .12 * cos(PI * (3 * t + u))) * (.56 + .44 * smooth(u * 3))
      return [this.at(normal, lift), this.pigment(dye)]
    })
  }

  finish(f: Fit) {
    const g = this.cut.geometry(f.ids)
    g.attributes.uv.array.set(this.uv)
    g.userData.hairline = this.contour
    g.userData.roots = this.roots
    f.hair.geometry = g
    const m = f.hair.material
    m.map = m.alphaMap = null
    m.alphaTest = 0
    m.alphaToCoverage = false
    m.vertexColors = true
    m.color.set(0xffffff)
    m.side = DoubleSide
    m.needsUpdate = true
  }
}
