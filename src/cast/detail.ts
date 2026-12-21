import {
  BufferAttribute, BufferGeometry, Frustum, InterleavedBuffer, InterleavedBufferAttribute,
  Matrix4, SkinnedMesh, Sphere, Vector3, type Camera, type Group, type Object3D, type Scene,
} from 'three'
import type { Role } from './index.ts'
import type { Surface } from './refine.ts'

type Performer = {
  role: Role
  root: Group
  focus: Object3D
  meshes: SkinnedMesh[]
  original: BufferGeometry[]
  score: number
  close: boolean
}

const limit = 5
const company = new Set<Performer>()
const nearest: Performer[] = []
const portraits = new Map<Role, BufferGeometry[]>()
const frustum = new Frustum(), projection = new Matrix4()
const eye = new Vector3(), bounds = new Sphere()
let worker: Worker | undefined
let processing: Role | undefined
let ready: { role: Role; parts: Surface[] } | undefined
let unavailable = false

function streams(mesh: SkinnedMesh): Surface {
  const { index, attributes: a, morphAttributes: morphs } = mesh.geometry
  return {
    name: mesh.userData.refineAs ?? mesh.name,
    indices: index!.array as Uint16Array,
    position: a.position.array as Float32Array,
    normal: a.normal.array as Int8Array,
    uv: a.uv?.array as Uint16Array | undefined,
    color: a.color.array as Uint8Array,
    skinIndex: a.skinIndex.array as Uint8Array,
    skinWeight: a.skinWeight.array as Uint8Array,
    morphs: (morphs.position ?? []).map((position, i) => ({
      position: position.array as Float32Array,
      normal: morphs.normal![i].array as Int8Array,
    })),
  }
}

function geometry(part: Surface) {
  const normal = (array: Int8Array) => new InterleavedBufferAttribute(new InterleavedBuffer(array, 4), 3, 0, true)
  const g = new BufferGeometry()
  g.setIndex(new BufferAttribute(part.indices, 1))
  g.setAttribute('position', new BufferAttribute(part.position, 3))
  g.setAttribute('normal', normal(part.normal))
  if (part.uv) g.setAttribute('uv', new BufferAttribute(part.uv, 2, true))
  g.setAttribute('color', new BufferAttribute(part.color, 4, true))
  g.setAttribute('skinIndex', new BufferAttribute(part.skinIndex, 4))
  g.setAttribute('skinWeight', new BufferAttribute(part.skinWeight, 4, true))
  if (part.morphs.length) {
    g.morphTargetsRelative = true
    g.morphAttributes.position = part.morphs.map(m => new BufferAttribute(m.position, 3))
    g.morphAttributes.normal = part.morphs.map(m => normal(m.normal))
  }
  return g
}

function release(role: Role) {
  portraits.get(role)?.forEach(g => g.dispose())
  portraits.delete(role)
}

function stopWorker() {
  worker?.terminate()
  worker = processing = ready = undefined
}

function fallback() {
  // Module workers can be disallowed by an embedding page. The original
  // skinned GLBs stay live; never run a whole tessellation on the render thread.
  unavailable = true
  stopWorker()
}

function request(person: Performer) {
  if (unavailable || processing || typeof Worker === 'undefined') return
  try {
    if (!worker) {
      worker = new Worker(new URL('./detail.worker.ts', import.meta.url), { type: 'module' })
      worker.onerror = worker.onmessageerror = fallback
      worker.onmessage = ({ data }: MessageEvent<Surface[]>) => {
        if (processing) ready = { role: processing, parts: data }
        processing = undefined
      }
    }
    processing = person.role
    worker.postMessage(person.meshes.map(streams))
  } catch {
    fallback()
  }
}

// Swap buffers, not actors. The original skeleton, morph influence arrays,
// props and per-instance wardrobe material remain attached throughout.
function display(person: Performer, high?: BufferGeometry[]) {
  if (person.close === !!high) return
  person.close = !!high
  const set = high ?? person.original
  person.meshes.forEach((mesh, i) => { mesh.geometry = set[i] })
}

export function trackPerformer(role: Role, root: Group) {
  const meshes = root.children.filter((o): o is SkinnedMesh => o instanceof SkinnedMesh)
  // Alternate clothing and fitted gloves share the performer's refinement
  // job, so a costume change never drops back to the base tier.
  root.traverse(o => {
    if (o instanceof SkinnedMesh && o.userData.refineAs) meshes.push(o)
  })
  const person = {
    role, root, meshes, focus: root.getObjectByName('head')!,
    original: meshes.map(m => m.geometry), score: Infinity, close: false,
  }
  company.add(person)
  return () => {
    display(person)
    company.delete(person)
    nearest.length = 0
    if (![...company].some(p => p.role === role)) {
      release(role)
      if (ready?.role === role) ready = undefined
    }
    if (!company.size) stopWorker()
  }
}

function visible(root: Object3D, scene: Scene) {
  for (let obj: Object3D | null = root; obj; obj = obj.parent) {
    if (!obj.visible) break
    if (obj === scene) return true
  }
  return false
}

/** Call after blocking and camera updates, immediately before rendering. */
export function updateCastDetail(camera: Camera, scene: Scene): void {
  if (!company.size) return
  camera.updateWorldMatrix(true, false)
  eye.setFromMatrixPosition(camera.matrixWorld)
  projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
  frustum.setFromProjectionMatrix(projection, camera.coordinateSystem, camera.reversedDepth)
  nearest.length = 0
  for (const person of company) {
    if (!visible(person.root, scene) || !person.meshes[0].layers.test(camera.layers)) continue
    person.focus.getWorldPosition(bounds.center)
    const scale = person.root.matrixWorld.getMaxScaleOnAxis()
    bounds.center.y -= .31 * scale
    bounds.radius = .78 * scale
    if (!frustum.intersectsSphere(bounds)) continue
    // A small dead band keeps moving dancers from exchanging LOD every frame.
    person.score = eye.distanceTo(bounds.center) / scale * (person.close ? .86 : 1)
    if (person.score < 7.25) nearest.push(person)
  }
  nearest.sort((a, b) => a.score - b.score)
  if (nearest.length > limit) nearest.length = limit
  for (const person of company) if (person.close && !nearest.includes(person)) display(person)

  // Accept at most one new upload per frame. A camera cut can invalidate a
  // pending job. Repeated roles share a single set of refined buffers.
  if (ready) {
    const { role, parts } = ready
    ready = undefined
    if (nearest.some(p => p.role === role)) {
      if (portraits.size >= limit) {
        for (const key of portraits.keys()) {
          if (!nearest.some(p => p.role === key)) { release(key); break }
        }
      }
      portraits.set(role, parts.map(geometry))
    }
  }
  for (const person of nearest) {
    const high = portraits.get(person.role)
    if (high) display(person, high)
    else if (!processing) request(person)
  }
}
