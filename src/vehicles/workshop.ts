import {
  BoxGeometry, BufferGeometry, CatmullRomCurve3, Color, DoubleSide,
  Euler, Float32BufferAttribute, Group, Int16BufferAttribute, LatheGeometry, Mesh, MeshPhysicalMaterial,
  MeshStandardMaterial, Quaternion, SphereGeometry, TorusGeometry, TubeGeometry,
  Uint16BufferAttribute, Vector2, Vector3,
} from 'three'

export type V = [number, number, number]
export type Skin = { material: MeshStandardMaterial; color: Color }
export const sides = [-1, 1] as const
export const tau = Math.PI * 2
const up = new Vector3(0, 1, 0)
const forward = new Vector3(0, 0, 1)

// Pigment is baked into the vertices. All the colors of a given finish share
// one material, and each finish costs just one draw per vehicle.
function finish(name: string, material: MeshStandardMaterial) {
  material.name = name
  material.vertexColors = true
  return (hex: number): Skin => ({ material, color: new Color(hex) })
}

export const lacquer = finish('Enamel & spar varnish', new MeshPhysicalMaterial({
  roughness: .265, metalness: .09, clearcoat: .82, clearcoatRoughness: .105,
}))
export const metal = finish('Polished metal', new MeshStandardMaterial({ roughness: .18, metalness: .90 }))
export const satin = finish('Hide & oiled timber', new MeshStandardMaterial({ roughness: .47 }))
export const matte = finish('Canvas & rubber', new MeshStandardMaterial({ roughness: .77, side: DoubleSide }))
export const lens = finish('Lamp glass', new MeshStandardMaterial({
  roughness: .14, metalness: .18, emissive: 0xffc977, emissiveIntensity: .28,
}))(0xfff2cc)
export const glass = finish('Plate glass', new MeshStandardMaterial({
  roughness: .08, metalness: .25, envMapIntensity: 1.35, transparent: true,
  opacity: .21, depthWrite: false, side: DoubleSide, forceSinglePass: true,
}))(0xaed6dc)

export const nickel = metal(0xf8f6ed)
export const brass = metal(0xf5bf68)
export const steel = metal(0x7e8689)
export const black = lacquer(0x16191f)
export const walnut = lacquer(0x74371f)
export const shade = matte(0x161515)
export const ivory = satin(0xf6ead0)

function curve(points: V[], closed: boolean) {
  return new CatmullRomCurve3(points.map(p => new Vector3(...p)), closed)
}

export function spline(points: V[], divisions: number): V[] {
  return curve(points, false).getPoints(divisions).map(p => p.toArray())
}

/** Preserve indexed faces and spread the fillet samples by angle. A panel
 * with a broad rolled shoulder needs more steps than a tiny brass catch. */
function roundBox(size: V, radius: number) {
  const r = Math.min(radius, .49 * Math.min(...size))
  const steps = r >= .04 ? 3 : r >= .017 ? 2 : 1
  const n = 2 * steps + 1
  const g = new BoxGeometry(n, n, n, n, n, n)
  const { position, normal } = g.attributes
  const direction = (a: number) => Math.sign(a) * Math.tan((Math.abs(a) - .5) * Math.PI / (steps * 4))
  const d = new Vector3()
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
    d.set(direction(x), direction(y), direction(z)).normalize()
    position.setXYZ(i,
      Math.sign(x) * (size[0] / 2 - r) + r * d.x,
      Math.sign(y) * (size[1] / 2 - r) + r * d.y,
      Math.sign(z) * (size[2] / 2 - r) + r * d.z)
    normal.setXYZ(i, d.x, d.y, d.z)
  }
  return g
}

interface Batch {
  position: number[]
  normal: number[]
  color: number[]
  index: number[]
}

export class Workshop {
  private batches = new Map<MeshStandardMaterial, Batch>()

  private batch(material: MeshStandardMaterial) {
    let b = this.batches.get(material)
    if (!b) {
      b = { position: [], normal: [], color: [], index: [] }
      this.batches.set(material, b)
    }
    return b
  }

  // Flatten as we go; retain indices on curved surfaces and don't keep
  // hundreds of little objects or unused UVs in the scene.
  private add({ material, color }: Skin, geometry: BufferGeometry, at: V, tones?: number[]) {
    const b = this.batch(material)
    const base = b.position.length / 3
    const p = geometry.getAttribute('position')
    const n = geometry.getAttribute('normal')
    for (let i = 0; i < p.count; i++) {
      b.position.push(p.getX(i) + at[0], p.getY(i) + at[1], p.getZ(i) + at[2])
      b.normal.push(n.getX(i), n.getY(i), n.getZ(i))
      const t = tones?.[i] ?? 1
      b.color.push(t * color.r, t * color.g, t * color.b)
    }
    const index = geometry.index
    for (let i = 0; i < (index?.count ?? p.count); i++) b.index.push(base + (index?.getX(i) ?? i))
  }

  box(skin: Skin, at: V, size: V, bevel = 0, rotation?: V) {
    const g = bevel ? roundBox(size, bevel) : new BoxGeometry(...size)
    if (rotation) g.applyQuaternion(new Quaternion().setFromEuler(new Euler(...rotation)))
    this.add(skin, g, at)
  }

  oval(skin: Skin, at: V, radii: V, segments = 12) {
    const g = new SphereGeometry(1, segments, Math.max(4, Math.floor(segments / 2))).scale(...radii)
    this.add(skin, g, at)
  }

  rod(skin: Skin, a: V, b: V, radius: number, sides = 8, endRadius = radius, capped = true) {
    // Emit the thousands of small stitches, ferrules and fasteners directly;
    // no intermediate CylinderGeometries, doubled seam or duplicated cap centres.
    const layer = this.batch(skin.material)
    const { r, g, b: blue } = skin.color
    const axis = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const slope = (radius - endRadius) / axis.length()
    const q = new Quaternion().setFromUnitVectors(up, axis.normalize())
    const v = new Vector3(), normal = new Vector3()
    const base = layer.position.length / 3
    const step = capped ? 4 : 2
    for (let i = 0; i < sides; i++) {
      const theta = i * tau / sides
      v.set(Math.sin(theta), 0, Math.cos(theta)).applyQuaternion(q)
      normal.copy(v).addScaledVector(axis, slope).normalize()
      const x = a[0] + v.x * radius, y = a[1] + v.y * radius, z = a[2] + v.z * radius
      const X = b[0] + v.x * endRadius, Y = b[1] + v.y * endRadius, Z = b[2] + v.z * endRadius
      layer.position.push(x, y, z, X, Y, Z)
      layer.normal.push(normal.x, normal.y, normal.z, normal.x, normal.y, normal.z)
      layer.color.push(r, g, blue, r, g, blue)
      const j = base + i * step
      const k = base + ((i + 1) % sides) * step
      layer.index.push(j, k, j + 1, k, k + 1, j + 1)
      if (capped) {
        layer.position.push(x, y, z, X, Y, Z)
        layer.normal.push(-axis.x, -axis.y, -axis.z, axis.x, axis.y, axis.z)
        layer.color.push(r, g, blue, r, g, blue)
        if (i > 0 && i < sides - 1) layer.index.push(base + 2, k + 2, j + 2, base + 3, j + 3, k + 3)
      }
    }
  }

  turn(skin: Skin, at: V, axis: V, profile: [number, number][], segments = 24) {
    const g = new LatheGeometry(profile.map(p => new Vector2(...p)), segments)
    g.applyQuaternion(new Quaternion().setFromUnitVectors(up, new Vector3(...axis).normalize()))
    this.add(skin, g, at)
  }

  ring(skin: Skin, at: V, axis: V, radius: number, thickness: number, segments = 24, sides = 6) {
    const g = new TorusGeometry(radius, thickness, sides, segments)
    g.applyQuaternion(new Quaternion().setFromUnitVectors(forward, new Vector3(...axis).normalize()))
    this.add(skin, g, at)
  }

  pipe(skin: Skin, points: V[], radius: number, divisions = points.length * 2, sides = 6, closed = false) {
    this.add(skin, new TubeGeometry(curve(points, closed), divisions, radius, sides, closed), [0, 0, 0])
  }

  /** A loft through equal-sized sections. Winding: across a row, then up a column. */
  panel(skin: Skin, rows: V[][], reverse = false, tone?: (col: number, row: number) => number) {
    const g = new BufferGeometry()
    const width = rows[0].length
    const pos: number[] = []
    const idx: number[] = []
    const tones: number[] = []
    rows.forEach((row, j) => row.forEach((p, i) => {
      const a = i + j * width
      const b = a + width
      pos.push(...p)
      if (tone) tones.push(tone(i, j))
      if (i < width - 1 && j < rows.length - 1) {
        if (reverse) idx.push(a, b, a + 1, b, b + 1, a + 1)
        else idx.push(a, a + 1, b, b, a + 1, b + 1)
      }
    }))
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    g.setIndex(idx)
    g.computeVertexNormals()
    this.add(skin, g, [0, 0, 0], tones)
  }

  quad(skin: Skin, a: V, b: V, c: V, d: V) {
    this.panel(skin, [[a, b], [d, c]])
  }

  build(name: string) {
    const group = new Group()
    group.name = name
    for (const [material, b] of this.batches) {
      const g = new BufferGeometry()
      g.setAttribute('position', new Float32BufferAttribute(b.position, 3))
      // Keep the extra modelling detail cheap to upload. UNORM16 preserves
      // subtle variations in dark linear-space enamel that UNORM8 would lose.
      const normal = new Int16BufferAttribute(b.normal.length, 3, true)
      const color = new Uint16BufferAttribute(b.color.length, 3, true)
      for (let i = 0; i < b.position.length; i++) {
        normal.array[i] = Math.round(b.normal[i] * 32767)
        color.array[i] = Math.round(Math.min(b.color[i], 1) * 65535)
      }
      g.setAttribute('normal', normal)
      g.setAttribute('color', color)
      g.setIndex(b.index)
      const mesh = new Mesh(g, material)
      mesh.name = `${name} — ${material.name}`
      mesh.castShadow = mesh.receiveShadow = !material.transparent
      group.add(mesh)
    }
    return group
  }
}

/** Fresh scene graph on every call, immutable geometry shared across copies. */
export function library<K extends string>(construct: (kind: K) => Group): (kind: K) => Group {
  const originals = new Map<K, Group>()
  return kind => {
    let prototype = originals.get(kind)
    if (!prototype) {
      prototype = construct(kind)
      originals.set(kind, prototype)
    }
    return prototype.clone()
  }
}
