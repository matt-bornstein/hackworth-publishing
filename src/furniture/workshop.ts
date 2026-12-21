import {
  BufferGeometry, CatmullRomCurve3, Euler, Float32BufferAttribute, Group,
  Matrix4, Mesh, Quaternion, ShapeUtils, Vector2, Vector3,
} from 'three'
import { material, type Paint } from './finishes.ts'

export type P = [number, number, number]
export type XY = [number, number]
export type Sample = [x: number, y: number, z: number, light?: number, u?: number, v?: number]
export type Turning = [height: number, radius: number, light?: number][]
export const pi = Math.PI
export const tau = 2 * pi
export const front: P = [pi / 2, 0, 0]
export const signs = [-1, 1]
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const sequence = <T>(n: number, at: (i: number) => T) => Array.from({ length: n }, (_, i) => at(i))
export const radial = (n: number, at: (a: number, i: number) => void) => {
  for (let i = 0; i < n; i++) at(i * tau / n, i)
}
export const ring = (r: number, n = 32, rz = r): XY[] =>
  sequence(n, i => [r * Math.sin(i * tau / n), rz * Math.cos(i * tau / n)])

/** Clockwise in the x,z plane, beginning on the front edge. */
export function oval(w: number, d: number, radius: number, n = 4): XY[] {
  // Leave distinct tangent points even on millimeter-scale Float32 fillets.
  const r = Math.min(radius, w * .495, d * .495)
  const a = w / 2 - r, b = d / 2 - r
  if (r <= 0) return [[a, b], [a, -b], [-a, -b], [-a, b]]
  return sequence(4 * (n + 1), i => {
    const k = Math.floor(i / (n + 1))
    const t = (k + (i % (n + 1)) / n) * pi / 2
    return [(k < 2 ? a : -a) + r * Math.sin(t), (k === 0 || k === 3 ? b : -b) + r * Math.cos(t)]
  })
}

class Batch {
  xyz: number[] = []
  normal: number[] = []
  uv: number[] = []
  color: number[] = []
  indices: number[] = []

  mesh(finish: Paint['finish']) {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.xyz, 3))
    g.setAttribute('normal', new Float32BufferAttribute(this.normal, 3))
    g.setAttribute('uv', new Float32BufferAttribute(this.uv, 2))
    g.setAttribute('color', new Float32BufferAttribute(this.color, 3))
    g.setIndex(this.indices)
    const mesh = new Mesh(g, material(finish))
    mesh.castShadow = !mesh.material.transparent && finish !== 'filament'
    mesh.receiveShadow = true
    mesh.name = mesh.material.name
    return mesh
  }
}

const templates = new Map<string, Group>()

/** Templates share buffers, not transforms. Room disposal releases the cache. */
export function model(key: string, draw: (m: Workshop) => void) {
  const cached = templates.get(key)
  if (cached) return cached.clone()
  const m = new Workshop()
  draw(m)
  const group = new Group()
  group.name = key
  for (const [finish, batch] of m.batches) group.add(batch.mesh(finish))
  templates.set(key, group)
  const first = (group.children[0] as Mesh).geometry
  function release() {
    templates.delete(key)
    first.removeEventListener('dispose', release)
  }
  first.addEventListener('dispose', release)
  return group.clone()
}

/** A tiny retained drawing frame. Geometry is appended directly into indexed
 * finish batches; no Object3Ds per button, book, baluster, or piano key. */
export class Workshop {
  batches = new Map<Paint['finish'], Batch>()
  private frame = new Matrix4()
  private point = new Vector3()

  at(center: P, rotation: P, draw: () => void) {
    const previous = this.frame
    this.frame = new Matrix4().makeRotationFromEuler(new Euler(...rotation))
      .setPosition(...center).premultiply(previous)
    draw()
    this.frame = previous
  }

  private batch(p: Paint) {
    let b = this.batches.get(p.finish)
    if (!b) this.batches.set(p.finish, b = new Batch())
    return b
  }

  private vertex(b: Batch, p: Paint, [x, y, z, light = 1, u = x, v = y]: Sample) {
    const q = this.point.set(x, y, z).applyMatrix4(this.frame)
    b.xyz.push(q.x, q.y, q.z)
    if (p.finish === 'metal') b.uv.push(u * 4, v * 6)
    else if (p.finish === 'veneer') {
      // Take adjacent pieces from different cuts of the board, not the same
      // exact grain figure on every drawer, foot and turned rail.
      const axis = this.frame.elements
      b.uv.push(u + axis[12] + axis[13], v + axis[14] - axis[12] * .6)
    } else b.uv.push(u, v)
    b.color.push(p.color.r * light, p.color.g * light, p.color.b * light)
  }

  // Unit incoming/outgoing tangents keep tiny bevels and long straight rails
  // equally weighted. Wrapped patches share normals but retain their UV seam.
  patch(
    p: Paint, nu: number, nv: number,
    sample: (u: number, v: number, i: number, j: number) => Sample,
    wrap = false, invert = false,
  ) {
    const b = this.batch(p), base = b.xyz.length / 3, row = nu + 1
    for (let j = 0; j <= nv; j++) {
      for (let i = 0; i <= nu; i++) this.vertex(b, p, sample(i / nu, j / nv, i, j))
    }
    const a = new Vector3(), c = new Vector3(), aux = new Vector3()
    const delta = (out: Vector3, start: number, end: number) => {
      const s = start * 3, e = end * 3, v = b.xyz
      return out.set(v[e] - v[s], v[e + 1] - v[s + 1], v[e + 2] - v[s + 2])
    }
    // A pole collapses a row; a pointed deck or scalloped hem collapses
    // a column. Borrow the same tangent one grid line in. Sending a zero
    // normal to GLSL can spread NaNs through the filtered reflection probe.
    const tangent = (out: Vector3, prev: number, k: number, next: number, offset: number) => {
      delta(out, prev, k).normalize().add(delta(aux, k, next).normalize())
      if (out.lengthSq() < 1e-14) delta(out, prev + offset, next + offset)
    }
    for (let j = 0; j <= nv; j++) {
      for (let i = 0; i <= nu; i++) {
        const k = base + j * row + i
        const left = i ? k - 1 : wrap ? k + nu - 1 : k
        const right = i < nu ? k + 1 : wrap ? k - nu + 1 : k
        tangent(a, left, k, right, j ? -row : row)
        tangent(c, j ? k - row : k, k, j < nv ? k + row : k, i ? -1 : 1)
        a.cross(c).normalize()
        if (invert) a.negate()
        b.normal.push(a.x, a.y, a.z)
        if (i === nu || j === nv) continue
        const next = k + row
        if (delta(aux, k, k + 1).lengthSq() > 1e-16)
          b.indices.push(k, invert ? next : k + 1, invert ? k + 1 : next)
        if (delta(aux, next, next + 1).lengthSq() > 1e-16)
          b.indices.push(next + 1, invert ? k + 1 : next, invert ? next : k + 1)
      }
    }
  }

  /** Planar cap, marquetry or pierced metal plate with true openings. */
  face(p: Paint, center: P, path: XY[], down = false, uv?: (x: number, z: number) => XY, holes: XY[][] = []) {
    const b = this.batch(p), base = b.xyz.length / 3
    const n = new Vector3(0, down ? -1 : 1, 0).transformDirection(this.frame)
    for (const [x, z] of holes.length ? path.concat(...holes) : path) {
      const [s, t] = uv ? uv(x, z) : [x + center[0], -z - center[2]]
      this.vertex(b, p, [center[0] + x, center[1], center[2] + z, down ? .68 : 1, s, t])
      b.normal.push(n.x, n.y, n.z)
    }
    const vectors = (loop: XY[]) => loop.map(pt => new Vector2(...pt))
    const triangles = ShapeUtils.triangulateShape(vectors(path), holes.map(vectors))
    // Earcut emits counterclockwise triangles, i.e. -Y in our x,z plane.
    for (const [i, j, k] of triangles) b.indices.push(base + i, base + (down ? j : k), base + (down ? k : j))
  }

  /** Solid with a profiled edge. Each row must use the same number of points. */
  mould(p: Paint, [x, y, z]: P, rows: [dy: number, path: XY[], light?: number][], caps = true) {
    const bottom = rows[0], top = rows[rows.length - 1], path = bottom[1]
    const dist = [0]
    for (let i = 0; i < path.length; i++) {
      const a = path[i], b = path[(i + 1) % path.length]
      dist.push(dist[i] + Math.hypot(b[0] - a[0], b[1] - a[1]))
    }
    this.patch(p, path.length, rows.length - 1, (_u, _v, i, j) => {
      const [dy, layer, light] = rows[j], [dx, dz] = layer[i % path.length]
      if (p.finish === 'veneer' && top[0] - bottom[0] > .5 * dist[path.length])
        return [x + dx, y + dy, z + dz, light, y + dy, (dist[i] + x) * 1.5]
      return [x + dx, y + dy, z + dz, light, dist[i] + x, (y + dy) * 1.6]
    }, true)
    if (caps) {
      this.face(p, [x, y + bottom[0], z], bottom[1], true)
      this.face(p, [x, y + top[0], z], top[1])
    }
  }

  /** Centered rectangular joinery with an optional eased edge and plan radius. */
  block(p: Paint, [x, y, z]: P, [w, h, d]: P, bevel = 0, corner = bevel * 1.25) {
    const a = w / 2, b = h / 2, c = d / 2
    if (!corner && !bevel) {
      const contour = oval(w, d, 0)
      for (let i = 0; i < 4; i++) {
        const [ax, az] = contour[i], [bx, bz] = contour[(i + 1) % 4]
        this.patch(p, 1, 1, (u, v) => {
          const px = x + mix(ax, bx, u), pz = z + mix(az, bz, u), py = y - b + h * v
          return [px, py, pz, v ? 1 : .9, i % 2 ? px : pz, py * 1.6]
        })
      }
      this.face(p, [x, y - b, z], contour, true)
      this.face(p, [x, y + b, z], contour)
      return
    }
    const edge = Math.min(bevel, a * .9, b * .9, c * .9)
    const n = corner <= edge * 1.5 ? 1 : corner < .04 ? 2 : corner < .1 ? 4 : 8
    const outer = oval(w, d, corner, n)
    if (!edge) {
      this.mould(p, [x, y, z], [[-b, outer], [b, outer]])
      return
    }
    const inner = oval(w - 2 * edge, d - 2 * edge, Math.max(.0001, corner - edge), n)
    this.mould(p, [x, y, z], [[-b, inner, .78], [-b + edge, outer, .9], [b - edge, outer], [b, inner]])
  }

  /** Turn a profile about Y. Radii are specified bottom-to-top, in meters. */
  turn(p: Paint, [x, y, z]: P, profile: Turning, n = 18, squash = 1, caps = true) {
    const [lo, r0] = profile[0], [hi, r1] = profile[profile.length - 1]
    const radius = Math.max(...profile.map(pt => pt[1]))
    this.patch(p, n, profile.length - 1, (u, _v, _i, j) => {
      const [dy, r, light] = profile[j]
      return [x + r * Math.sin(tau * u), y + dy, z + r * squash * Math.cos(tau * u),
        light, y + dy, u * tau * radius * 1.6]
    }, true)
    if (caps && r0 > 0) this.face(p, [x, y + lo, z], ring(r0, n, r0 * squash), true)
    if (caps && r1 > 0) this.face(p, [x, y + hi, z], ring(r1, n, r1 * squash))
  }

  disc(p: Paint, center: P, radius: number, h: number, n = 24) {
    this.turn(p, center, [[-h / 2, radius], [h / 2, radius]], n)
  }

  /** Concave channels cut into a turned profile. Depth is zero at the joins
   * with plain rings; a small twist gives the spiral of a carved gadroon. */
  flutes(
    p: Paint, [x, y, z]: P, count: number,
    rows: [height: number, outerRadius: number, depth: number][], twist = 0,
  ) {
    const radius = Math.max(...rows.map(row => row[1]))
    this.patch(p, count * 5, rows.length - 1, (u, v, _i, j) => {
      const [dy, edge, depth] = rows[j]
      const groove = .5 - .5 * Math.cos(tau * count * u)
      const r = edge - depth * groove, a = u * tau + twist * v
      return [x + r * Math.sin(a), y + dy, z + r * Math.cos(a),
        1 - 2.7 * groove * depth / edge, y + dy, u * tau * radius * 1.6]
    }, true)
  }

  bead(p: Paint, center: P, size: P | number, n = 8, bands = 4) {
    const [x, y, z] = typeof size === 'number' ? [size, size, size] : size
    const profile: Turning = sequence(bands + 1, i => [
      -y * Math.cos(pi * i / bands),
      i === bands ? 0 : x * Math.sin(pi * i / bands),
      .75 + .25 * i / bands,
    ])
    this.turn(p, center, profile, n, z / x, false)
  }

  /** Sweep a variable-diameter reed around an optional interpolating spline.
   * Parallel transport avoids conspicuous twists at the inflections of S legs. */
  tube(p: Paint, path: P[], radius: number | number[], sides = 6, steps = 0, closed = false, pitch = 0) {
    const controls = path.map(pt => new Vector3(...pt))
    const curve = steps ? new CatmullRomCurve3(controls, closed) : undefined
    const count = steps || path.length - (closed ? 0 : 1)
    const points = curve ? curve.getPoints(count) : closed ? [...controls, controls[0]] : controls
    const dist = [0], frames: [Vector3, Vector3][] = []
    const rotation = new Quaternion(), last = new Vector3()
    let normal = new Vector3(0, 1, 0)
    for (let j = 0; j <= count; j++) {
      if (j) dist[j] = dist[j - 1] + points[j].distanceTo(points[j - 1])
      const prev = points[j - 1] ?? points[closed ? count - 1 : 0]
      const next = points[j + 1] ?? points[closed ? 1 : count]
      const dir = new Vector3().subVectors(points[j], prev).normalize()
        .add(new Vector3().subVectors(next, points[j]).normalize()).normalize()
      if (j) normal.applyQuaternion(rotation.setFromUnitVectors(last, dir))
      else if (Math.abs(dir.y) > .999) normal.set(0, 0, 1)
      last.copy(dir)
      const binormal = new Vector3().crossVectors(dir, normal).normalize()
      normal = new Vector3().crossVectors(binormal, dir).normalize()
      frames.push([normal.clone(), binormal])
    }
    if (closed) frames[count] = frames[0]
    this.patch(p, sides, count, (u, v, _i, j) => {
      let r: number
      if (typeof radius === 'number') r = radius
      else {
        const t = v * (radius.length - 1), i = Math.min(Math.floor(t), radius.length - 2)
        r = mix(radius[i], radius[i + 1], t - i)
      }
      // A three-ply cord has winding ridges rather than a painted stripe.
      const ply = pitch ? .5 - .5 * Math.cos(tau * (3 * u - dist[j] / pitch)) : 0
      r *= 1 - .18 * ply
      const a = r * Math.cos(tau * u), b = r * Math.sin(tau * u)
      const [n, k] = frames[j], q = points[j]
      return [q.x + n.x * a + k.x * b, q.y + n.y * a + k.y * b, q.z + n.z * a + k.z * b,
        1 - .31 * ply, dist[j], tau * u * r * 1.5]
    }, true)
  }

  rod(p: Paint, a: P, b: P, radius: number, top = radius, n = 8) {
    this.tube(p, [a, b], [radius, top], n)
  }

  outline(p: Paint, [x, y, z]: P, path: XY[], r: number, sides = 5) {
    this.tube(p, path.map(([dx, dz]) => [x + dx, y, z + dz]), r, sides, 0, true)
  }

  hoop(p: Paint, center: P, radius: number, wire: number, n = 24, sides = 5) {
    this.outline(p, center, ring(radius, n), wire, sides)
  }
}
