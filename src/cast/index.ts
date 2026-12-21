import { Mesh, SkinnedMesh, Sphere, Vector3, type Group, type MeshStandardMaterial, type Object3D, type Texture } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { trackPerformer } from './detail.ts'
import { performance } from './performance.ts'
import { dress, isPortrait, portraitFor, type Body, type PortraitRole } from './portrait.ts'
import { finishSurfaces, releaseSurfaces } from './surfaces.ts'

export { updateCastDetail } from './detail.ts'
export type { Body }

// Only the source rigs have GLBs. Costumes, portraits and the worker's
// close-up cache are keyed by appearance, never by the shared body.
export type Role = Body | PortraitRole

export type Pose = 'idle' | 'talk' | 'listen' | 'walk' | 'reach' | 'yearn' | 'dance' | 'drink' |
  'sit' | 'sitTalk' | 'sitWeep' | 'conspire' | 'read' | 'argue' | 'weep' | 'embrace' |
  'piano' | 'drive' | 'kneel' | 'phone' | 'pull' | 'run' | 'jump' | 'brace' | 'crouch'

// Script controls are in the actor's own frame. Steps count strides along
// the path; stroke runs once from 0 to 1 over the specified action.
export type Blocking = {
  steps: number
  stroke: number
  left?: Vector3
  right?: Vector3
  snap: boolean
}

export type ActOptions = Blocking | { snap: true }

export type Actor = {
  root: Group
  leftHand: Object3D
  rightHand: Object3D
  act: (pose: Pose, timeSeconds: number, intensity?: number, blocking?: ActOptions) => void
  dispose: () => void
}

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const templates = new Map<Role, Promise<Group>>()
const users = new Map<Role, number>()
// Keep recent looks ready for a return visit, but don't retain a full set of
// skinned buffers for every costume across the library. Never evict a live rig.
const idleLooks = new Set<PortraitRole>()
let instance = 0

function decode(role: Body) {
  return loader.loadAsync(`${import.meta.env?.BASE_URL ?? '/'}cast/${role}.glb`)
    .then(({ scene }) => {
      scene.traverse(node => {
        if (!(node instanceof SkinnedMesh)) return
        finishSurfaces(node)
        node.castShadow = node.receiveShadow = true
        // A fixed envelope covers the changing silhouette in every cue.
        node.boundingSphere = new Sphere(new Vector3(0, .95, .08), 1.23)
      })
      return scene
    })
}

function template(role: Role): Promise<Group> {
  if (isPortrait(role)) idleLooks.delete(role)
  let pending = templates.get(role)
  if (!pending) {
    const source = isPortrait(role)
      ? template(portraitFor(role).donor).then(body => dress(body, role))
      : decode(role)
    pending = source.catch(error => {
      templates.delete(role)
      throw error
    })
    templates.set(role, pending)
  }
  return pending
}

function dropUser(role: Role) {
  const remaining = users.get(role)! - 1
  if (remaining) users.set(role, remaining)
  else users.delete(role)
  return remaining
}

/**
 * +Y up, +Z forward; the actor's right is −X. Add props to either grip
 * centre with +Y up. `drink` raises and tilts the right socket, `drive`
 * rotates both sockets around the wheel. Blocking belongs to the caller.
 */
export async function makeActor(role: Role, outfit?: string, stageRole: Role = role): Promise<Actor> {
  // Pin before the await: the outgoing stage can release the very same
  // appearance between requesting it and receiving the cached promise.
  users.set(role, (users.get(role) ?? 0) + 1)
  let source: Group
  try {
    source = await template(role)
  } catch (error) {
    dropUser(role)
    if (!users.size) releaseSurfaces()
    throw error
  }
  const root = clone(source) as Group
  const face = root.getObjectByName('Face') as SkinnedMesh
  const clothes = root.getObjectByName('Fabric') as SkinnedMesh
  const skeleton = face.skeleton
  // Complexion is animated (stubble, flushing, going pale). It must belong
  // to the performer, not to every visit that draws on the same portrait.
  let skin: MeshStandardMaterial | undefined
  let fabric: MeshStandardMaterial | undefined
  if (isPortrait(role)) {
    const portrait = face.material as MeshStandardMaterial
    skin = portrait.clone()
    skin.onBeforeCompile = portrait.onBeforeCompile
    face.material = skin
  } else if (outfit && /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(outfit)) {
    fabric = (clothes.material as MeshStandardMaterial).clone()
    fabric.color.set(outfit)
    clothes.material = fabric
  }
  root.traverse(node => {
    // One bone texture per performer, not one per material.
    if (node instanceof SkinnedMesh) node.skeleton = skeleton
  })
  const controls = performance(role, face, clothes, (++instance * 2.399963) % 10.43, stageRole)
  const releaseDetail = trackPerformer(role, root)
  let disposed = false
  function dispose() {
    if (disposed) return
    disposed = true
    releaseDetail()
    root.removeFromParent()
    skeleton.dispose()
    skin?.dispose()
    fabric?.dispose()
    if (!dropUser(role)) {
      if (isPortrait(role)) {
        idleLooks.add(role)
        if (idleLooks.size > 12) {
          const oldest = idleLooks.values().next().value!
          idleLooks.delete(oldest)
          templates.delete(oldest)
        }
      }
      // Keep the decoded template for a later scene, release shared GPU data.
      const textures = new Set<Texture>(), materials = new Set<MeshStandardMaterial>()
      source.traverse(node => {
        if (!(node instanceof Mesh)) return
        node.geometry.dispose()
        const material = node.material as MeshStandardMaterial
        if (material.map) textures.add(material.map)
        materials.add(material)
      })
      materials.forEach(material => material.dispose())
      textures.forEach(texture => texture.dispose())
      if (!users.size) releaseSurfaces()
    }
  }
  return { root, ...controls, dispose }
}
