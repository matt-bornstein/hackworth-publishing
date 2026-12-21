import { Ray, Vector3, type BufferGeometry, type SkinnedMesh } from 'three'
import type { Performer } from '../direction'

// Take a narrow band of actual cloth from either side of a joint. The
// garment's two sleeves are deliberately not part of the body target.
// Keep the topology, never a posed position, across changes of detail.
type Level = 'chest'|'hips'
function band(mesh: SkinnedMesh, level: Level) {
  const {bones,boneInverses} = mesh.skeleton
  const {attributes:{position,skinIndex},index} = mesh.geometry
  const h = -boneInverses[bones.findIndex(b=>b.name===level)].elements[13]
  // Below the sash a pin can be weighted to both thighs and the hips,
  // even when its first bone has only a tiny fraction of the weight.
  const body = bones.map(b=>['chest','waist','hips','thighL','thighR'].includes(b.name))
  const keep = (i:number) => body[skinIndex.getX(i)] && Math.abs(position.getY(i)-h)<.172
  const triangles:number[] = []
  const ids = index!.array
  for (let i=0;i<ids.length;i+=3) {
    const a=ids[i], b=ids[i+1], c=ids[i+2]
    if (keep(a) || keep(b) || keep(c)) triangles.push(a,b,c)
  }
  const map = new Map<number,Vector3>()
  for (const id of triangles) if (!map.has(id)) map.set(id,new Vector3())
  return {map,corners:triangles.map(id=>map.get(id)!)}
}
const cache = new WeakMap<BufferGeometry,Partial<Record<Level,ReturnType<typeof band>>>>()

/** Stop against the outside of the mantle, or the doublet through a
 * vent. This far below the sleeves neither shoulder folds nor fingers
 * make a reliable proxy. Skin from the current bones (not a renderer's
 * previous frame); these standing panels carry no seated or elbow fold. */
export function cloth(hook: Performer, from: Vector3, inside: Vector3, level: Level) {
  hook.pivot.updateWorldMatrix(true,false)
  hook.root.updateMatrixWorld(true)
  const ray = new Ray(from,inside.clone().sub(from).normalize())
  const hit = new Vector3(), result = inside.clone()
  let best = from.distanceToSquared(inside)
  for (const name of ['Fabric','Storm mantle']) {
    const mesh = hook.part(name) as SkinnedMesh
    const g = mesh.geometry
    if (!cache.has(g)) cache.set(g,{})
    const {map,corners} = cache.get(g)![level] ??= band(mesh,level)
    for (const [id,p] of map) {
      p.fromBufferAttribute(g.attributes.position,id)
      mesh.applyBoneTransform(id,p).applyMatrix4(mesh.matrixWorld)
    }
    for (let i=0;i<corners.length;i+=3) {
      if (!ray.intersectTriangle(corners[i],corners[i+1],corners[i+2],false,hit)) continue
      const d = from.distanceToSquared(hit)
      if (d<best) { best = d; result.copy(hit) }
    }
  }
  return result
}
