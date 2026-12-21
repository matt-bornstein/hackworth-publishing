import { Mesh, MeshPhysicalMaterial, SkinnedMesh } from 'three'
import type { Actor } from '../index'
import { clamp } from '../fitting/cut'
import { portrait, type PortraitRole } from '../portrait'
import { chimes } from './bells'
import { barber, coiffure } from './groom'
import { habits } from './habits'
import { headdress } from './headdress'
import { signet } from './jeweller'
import { don, mask } from './mask'
import { drape, roquelaire } from './roquelaire'
import { sittings, stature, type DressState, type Principal } from './sittings'
import { polish } from './skin'

export type { Principal }

function register(who: Principal, civil: boolean) {
  const key = `amontillado:${who.toLowerCase()}:${civil ? 'vow' : 'carnival'}`
  return portrait(key, {
    ...sittings[who], name: who, hair: coiffure(who),
    wardrobe(f) {
      if (who === 'Fortunato') stature(f)
      habits(f, who, civil)
    },
    finish(f) {
      barber(f, who)
      signet(f, who)
      headdress(f, who, civil)
      if (!civil && who === 'Montresor') {
        mask(f)
        roquelaire(f)
      }
      polish(f, who)
    },
  })
}

const principals = {
  Montresor: [register('Montresor', false), register('Montresor', true)],
  Fortunato: [register('Fortunato', false), register('Fortunato', true)],
}

export function lead(who: Principal, civil = false): PortraitRole {
  return principals[who][Number(civil)]
}

type Response = (state: DressState) => void
const performances = new WeakMap<Actor, Response>()

function fit(a: Actor): Response {
  const { root } = a
  const face = root.getObjectByName('Face') as SkinnedMesh
  const skin = face.material as MeshPhysicalMaterial
  const coat = root.getObjectByName('Fabric') as SkinnedMesh
  const changes: Response[] = []
  root.traverse(m => {
    if (!(m instanceof Mesh)) return
    // The new geometry arrives already posed, even when a worker finishes
    // in the middle of a syllable or just as a knee touches the ground.
    if (m instanceof SkinnedMesh) {
      if (m.userData.followsFace) m.morphTargetInfluences = face.morphTargetInfluences
      if (m.userData.followsCloth) m.morphTargetInfluences = coat.morphTargetInfluences
    }
    if (!(m.material instanceof MeshPhysicalMaterial)) return
    const uptake = m.material.userData.uptake
    if (!uptake) return
    // An overlapping visit can still be drawing the dry appearance.
    // Share the immutable maps but release the private dye with the skin.
    const copy = m.material = m.material.clone()
    const dry = copy.color.clone(), nap = copy.roughness
    skin.addEventListener('dispose', () => copy.dispose())
    changes.push(({ damp }) => {
      const wet = clamp(damp) * uptake
      copy.color.copy(dry).multiplyScalar(1 - .57 * wet)
      copy.roughness = nap * (1 - .56 * wet)
    })
  })
  const mask = root.getObjectByName('Silk mask')
  const mantle = root.getObjectByName('Roquelaire')
  const cap = root.getObjectByName('Cap and bells')
  if (mask) changes.push(don(mask))
  if (mantle) changes.push(drape(face, coat, mantle))
  if (cap) changes.push(chimes(cap))
  return state => { for (const change of changes) change(state) }
}

/** Sample after the pose and facial direction. No deltas, timers or eye
 * points from the reader: the same text cursor gives the same costume. */
export function dress(a: Actor, state: DressState): void {
  let sample = performances.get(a)
  if (!sample) performances.set(a, sample = fit(a))
  sample(state)
}
