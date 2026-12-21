import {
  BufferAttribute, BufferGeometry, Color, Float32BufferAttribute, Group, InstancedMesh, LOD, Matrix4,
  MeshStandardMaterial,
} from 'three'
import { sequence, type Workshop } from '../../../furniture/workshop'
import type { Paint } from '../../../furniture/finishes'

export type Detail = 0 | 1 | 2
export const clamp = (x: number) => Math.min(1,Math.max(0,x))

// Cardinal spline through measured sections. The components can include
// radius, twist and undercut as well as the position of the backbone.
export function section<T extends number[]>(rows: T[], t: number, closed = false): T {
  const n = rows.length, s = t*(closed ? n : n-1), i = Math.floor(s), f = s-i
  const at = (j: number) => rows[closed ? (j+n)%n : Math.max(0,Math.min(j,n-1))]
  const a = at(i-1), b = at(i), c = at(i+1), d = at(i+2)
  return b.map((v,k) => {
    const m = (c[k]-a[k])*.45, p = (d[k]-v)*.45
    return v+f*(m+f*(3*(c[k]-v)-2*m-p+f*(2*(v-c[k])+m+p)))
  }) as T
}

export function samples<T extends number[]>(rows: T[], steps: number, closed = false) {
  return sequence(steps+1,i=>section(rows,i/steps,closed))
}

/** Keep the workshop's smooth wrapped normals and indexing, but fit the
 * actual local stock (including its roughness and relief) to each batch. */
export function cast(draw: Workshop, p: Paint, name: string, units = 1) {
  const b = draw.batches.get(p.finish)!
  const g = new BufferGeometry()
  g.name = name
  g.setIndex(b.indices)
  g.setAttribute('position',new BufferAttribute(Float32Array.from(b.xyz,x=>x*units),3))
  g.setAttribute('normal',new Float32BufferAttribute(b.normal,3))
  g.setAttribute('uv',new BufferAttribute(Float32Array.from(b.uv,x=>x*units),2))
  g.setAttribute('color',new BufferAttribute(Uint8Array.from(b.color,x=>Math.round(255*clamp(x))),3,true))
  return g
}

export type Relief = { geometry: BufferGeometry, material: MeshStandardMaterial }

// The stock is scoped to the current production by world/workshop. Hundreds
// of impressions can share a carving without retaining a discarded stage.
const patterns = new WeakMap<MeshStandardMaterial,Map<string,Relief[]>>()
export function master(stock: MeshStandardMaterial, key: string, cut: () => Relief[]) {
  let cache = patterns.get(stock)
  if (!cache) { cache = new Map(); patterns.set(stock,cache) }
  let parts = cache.get(key)
  if (!parts) { parts = cut(); cache.set(key,parts) }
  return parts
}

export function distances(parent: Group, x: number, y: number, z: number, near: number, far: number) {
  const lod = new LOD()
  lod.position.set(x,y,z)
  parent.add(lod)
  return [0,near,far].map(distance => {
    const piece = new Group()
    piece.visible = !distance
    lod.addLevel(piece,distance,.075)
    return piece
  })
}

// A one-impression run must also stay in its LOD after Stage.prepare().
export function impress(parent: Group, relief: Relief, frames: Matrix4[], tints?: Color[]) {
  const mesh = new InstancedMesh(relief.geometry,relief.material,frames.length)
  mesh.name = relief.geometry.name
  mesh.castShadow = mesh.receiveShadow = true
  frames.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
  tints?.forEach((color,i)=>mesh.setColorAt(i,color))
  parent.add(mesh)
  return mesh
}
