import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, DoubleSide, Group, InterleavedBuffer,
  InterleavedBufferAttribute, MeshPhysicalMaterial, SkinnedMesh, Vector3,
  type MeshPhysicalMaterialParameters, type MeshStandardMaterial, type Texture,
} from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'

export const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
export const tau = Math.PI * 2
export const sides = [-1, 1]
export const clamp = (x: number) => Math.max(0, Math.min(1, x))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export function ease(a: number, b: number, x: number) {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export type Bind = string | [string, string, number]
type Pigment = number | Color
type Vertex = [point: Vector3, dye: Pigment, bind: Bind]
type Part = SkinnedMesh<BufferGeometry, MeshPhysicalMaterial>

// Match the GLBs, including the fourth padding byte used by the detail worker.
// Accumulate face normals in floats: computing them directly into Int8 will
// round the sub-millimetre faces to zero before normalization.
function normals(g: BufferGeometry) {
  g.computeVertexNormals()
  const a = g.attributes.normal
  const packed = new Int8Array(4 * a.count)
  for (let i = 0; i < a.count; i++) for (let j = 0; j < 3; j++) {
    const d = a.array[i * 3 + j]
    packed[4 * i + j] = Math.round(127 * Math.max(-1, Math.min(1, d)))
  }
  return new InterleavedBufferAttribute(new InterleavedBuffer(packed, 4), 3, 0, true)
}

/** Indexed surfaces in the actor's translation-only bind pose, in metres.
 * A cut is a single draw call even for many separate fittings or locks. */
export class Cut {
  private points: number[] = []
  private indices: number[] = []
  private color: number[] = []
  private uv: number[] = []
  private joints: Bind[] = []
  private ink = new Color()

  grid(nx: number, ny: number, vertex: (u: number, t: number) => Vertex) {
    for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) {
      const u = x / nx, t = y / ny
      const [p, dye, bind] = vertex(u, t)
      const i = this.joints.length
      this.points.push(p.x, p.y, p.z)
      this.uv.push(Math.round(65535 * u), Math.round(65535 * t))
      this.joints.push(bind)
      const { r, g, b } = this.ink.set(dye)
      this.color.push(Math.round(255 * clamp(r)), Math.round(255 * clamp(g)), Math.round(255 * clamp(b)), 255)
      if (x && y) this.indices.push(i - nx - 2, i - nx - 1, i - 1, i - 1, i - nx - 1, i)
    }
  }

  tube(dye: Pigment, bind: Bind, radius: number | ((t: number) => number),
    path: Vector3[], steps = path.length * 2, sides = 8) {
    const curve = new CatmullRomCurve3(path)
    curve.arcLengthDivisions = Math.max(steps * 2, 12)
    const { normals, binormals } = curve.computeFrenetFrames(steps, false)
    const centers = curve.getSpacedPoints(steps)
    this.grid(sides, steps, (u, t) => {
      const i = Math.round(t * steps), angle = tau * u
      const r = typeof radius === 'number' ? radius : radius(t)
      const p = centers[i].clone().addScaledVector(normals[i], r * Math.cos(angle))
        .addScaledVector(binormals[i], r * Math.sin(angle))
      return [p, dye, bind]
    })
  }

  geometry(ids: Record<string, number>) {
    const g = new BufferGeometry()
    const count = this.joints.length
    if (!count || count >= 65535) throw new Error('Invalid cast surface size')
    const skin = new Uint8Array(count * 4), weights = new Uint8Array(count * 4)
    this.joints.forEach((b, i) => {
      const [first, second, t] = typeof b === 'string' ? [b, b, 0] : b
      skin[4 * i] = ids[first]
      skin[4 * i + 1] = ids[second]
      weights[4 * i + 1] = Math.round(255 * clamp(t))
      weights[4 * i] = 255 - weights[4 * i + 1]
    })
    const position = new BufferAttribute(new Float32Array(this.points), 3)
    g.setIndex(this.indices)
    g.setAttribute('position', position)
    g.setAttribute('color', new BufferAttribute(new Uint8Array(this.color), 4, true))
    g.setAttribute('uv', new BufferAttribute(new Uint16Array(this.uv), 2, true))
    g.setAttribute('skinIndex', new BufferAttribute(skin, 4))
    g.setAttribute('skinWeight', new BufferAttribute(weights, 4, true))
    g.setAttribute('normal', normals(g))
    return g
  }
}

export class Fitting {
  readonly role: string
  readonly p: Record<string, Vector3> = {}
  readonly ids: Record<string, number> = {}
  readonly face: Part
  readonly fabric: Part
  readonly hair: Part
  readonly eyes: Part
  readonly trim: Part
  readonly jewels: Part
  private details = new Group()

  constructor(root: Group, role: string) {
    this.role = role
    const part = (name: string) => root.getObjectByName(name) as Part
    this.face = part('Face')
    this.fabric = part('Fabric')
    this.hair = part('Hair')
    this.eyes = part('Eyes')
    this.trim = part('Trim')
    this.jewels = part('Jewels')
    this.face.skeleton.bones.forEach((bone, i) => {
      this.p[bone.name] = bone.getWorldPosition(v())
      this.ids[bone.name] = i
    })
    // Small fittings are already full resolution; keep them on the same
    // skeleton, in their own group, throughout a portrait buffer swap.
    this.details.name = 'Fittings'
    root.add(this.details)
  }

  stitch(name: string, cut: Cut, finish: MeshPhysicalMaterialParameters = {}) {
    const material = new MeshPhysicalMaterial({ name, vertexColors: true, side: DoubleSide, roughness: .48, ...finish })
    const detail = new SkinnedMesh(cut.geometry(this.ids), material)
    detail.name = name
    detail.bind(this.face.skeleton, this.face.bindMatrix)
    detail.boundingSphere = this.face.boundingSphere!.clone()
    detail.castShadow = detail.receiveShadow = true
    this.details.add(detail)
  }
}

/** Isolate a role from its decoded donor before the per-performer clone.
 * SkeletonUtils remaps bones but shares inverse matrices, geometry and
 * materials. Only the read-only grain tiles retain their global lifetime. */
export function fitTemplate(body: Group, role: string) {
  const root = clone(body) as Group
  const fit = new Fitting(root, role)
  const skeleton = fit.face.skeleton
  skeleton.boneInverses = skeleton.boneInverses.map(m => m.clone())
  const maps = new Map<Texture, Texture>()
  for (const part of root.children) {
    if (!(part instanceof SkinnedMesh)) continue
    part.skeleton = skeleton
    part.geometry = part.geometry.clone()
    const material = (part.material as MeshStandardMaterial).clone()
    const map = material.map
    if (map) {
      if (!maps.has(map)) maps.set(map, map.clone())
      material.map = maps.get(map)!
    }
    part.material = material
  }
  root.name = role
  return { root, fit }
}
