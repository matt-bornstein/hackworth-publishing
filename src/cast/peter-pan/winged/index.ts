import { Mesh, MeshPhysicalMaterial, SkinnedMesh } from 'three'
import type { Actor } from '../../index'
import { clamp } from '../../fitting/cut'
import { portrait, type PortraitFit, type PortraitRole } from '../../portrait'
import { fairy } from './fairies'
import { coiffure, groom } from './hair'
import { hands } from './hands'
import { mantle } from './mantles'
import { skin } from './skin'
import { studies, swimmer, type Person, type WingedState } from './studies'
import { swim, tail } from './tail'
import { feather } from './wings'

export type { WingedState }

const people = new Map<string, Person>()
function register(who: Person): { role: PortraitRole; scale: number } {
  const { look, scale, name, donor, study, motion } = studies[who]
  const role = portrait(`peter-pan:${who}:${look}`, {
    name, donor, study, motion, hair: coiffure(who),
    wardrobe(f) {
      if (swimmer(who)) {
        mantle(f, who)
        tail(f, who)
      } else fairy(f, who)
    },
    finish(f) {
      hands(f, who)
      groom(f, who)
      skin(f, who)
    },
  })
  people.set(role, who)
  return { role, scale }
}

export const winged = {
  tink: register('tink'), mab: register('mab'), cobweb: register('cobweb'),
  mermaid: register('mermaid'), mermaid2: register('mermaid2'), mermaid3: register('mermaid3'),
}

type Sample = (state: WingedState) => void
const performances = new WeakMap<Actor, Sample>()

function fit({ root }: Actor, who: Person): Sample {
  const face = root.getObjectByName('Face') as PortraitFit['face']
  const cloth = root.getObjectByName('Fabric') as PortraitFit['fabric']
  const skin = face.material, pulse = skin.userData.pulse.value
  const sea = swimmer(who)
  const sample: Sample[] = [sea ? swim(root, who) : feather(root, who)]
  root.traverse(m => {
    if (!(m instanceof Mesh)) return
    if (m.userData.followsFace) m.morphTargetInfluences = face.morphTargetInfluences
    if (m.userData.followsCloth) m.morphTargetInfluences = cloth.morphTargetInfluences
    if (m.userData.mud) sample.push(({ damp }) => { m.visible = damp > .6 })
    if (m.userData.gills) {
      const mouth = face.morphTargetDictionary!.speak
      sample.push(({ phase, grief, flight }) => {
        const breath = .13 + .076 * Math.sin(phase * 2.11)
        m.morphTargetInfluences![0] = clamp(breath + .36 * grief + .38 * flight + .83 * face.morphTargetInfluences![mouth])
      })
    }
    if (m.userData.billows) {
      const weights = m.morphTargetInfluences!, base = cloth.morphTargetInfluences!
      sample.push(({ flight, wind, damp }) => {
        weights[0] = base[0]
        weights[1] = base[1]
        weights[2] = clamp(.84 * flight + .38 * Math.abs(wind)) * (1 - .57 * clamp(damp))
      })
    }
    if (m.userData.stream) {
      const weights = m.morphTargetInfluences!
      sample.push(({ wind, swing, flight, phase }) => {
        weights[0] = .52 * wind + .24 * swing + .21 * flight * Math.sin(3.7 * phase)
        weights[1] = clamp(.71 * flight + .32 * Math.abs(wind) + .18 * Math.abs(swing))
      })
    }
    if (!(m.material instanceof MeshPhysicalMaterial) || m === face) return
    const { fibre, uptake = 0, radiance = 0 } = m.material.userData
    const eye = m instanceof SkinnedMesh && m.name === 'Eyes'
    const tear = m.name === 'Lower tear menisci'
    if (!fibre && !uptake && !radiance && !eye && !tear) return
    // SkeletonUtils shares materials across visits. Keep immutable plates
    // shared, but release each private performance with its Face material.
    const copy = m.material = m.material.clone()
    skin.addEventListener('dispose', () => copy.dispose())
    if (eye) copy.userData.pulse = skin.userData.pulse
    if (tear) sample.push(({ tears }) => { copy.opacity = .18 + .42 * clamp(tears) })
    if (radiance) sample.push(({ glow }) => { copy.emissiveIntensity = radiance * Math.max(0, glow) })
    if (fibre || uptake) {
      const dry = copy.color.clone(), roughness = copy.roughness
      if (fibre) copy.clearcoatRoughness = .146
      sample.push(({ damp }) => {
        const wet = sea ? .71 + .29 * clamp(damp) : clamp(damp)
        const load = wet * (fibre ? .93 : uptake)
        copy.color.copy(dry).multiplyScalar(1 - .49 * load)
        copy.roughness = roughness * (1 - .51 * load)
        if (fibre) copy.clearcoat = .031 + .54 * wet
      })
    }
  })
  return state => {
    pulse[0] = clamp(state.flush)
    pulse[1] = sea ? .69 + .31 * clamp(state.damp) : clamp(state.damp)
    pulse[2] = clamp(state.tears)
    pulse[3] = Math.max(1.35, Math.min(3.25, state.pupil))
    for (const cue of sample) cue(state)
  }
}

/** Absolute score sample, after acting, gaze, speech and hand controls.
 * Flights and actual local lights belong to the production. */
export function animateWinged(actor: Actor, state: WingedState): void {
  let sample = performances.get(actor)
  if (!sample) {
    const who = people.get(actor.root.userData.appearance)
    if (!who) return
    performances.set(actor, sample = fit(actor, who))
  }
  sample(state)
}
