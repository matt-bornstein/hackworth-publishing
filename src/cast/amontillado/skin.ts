import { MeshPhysicalMaterial, SkinnedMesh, type Material } from 'three'
import type { Actor } from '../index'
import { clamp } from '../fitting/cut'
import { isPortrait, portraitFor, type PortraitFit } from '../portrait'
import { glaze } from './dermis/eyes'
import { menisci, swell, waterline } from './dermis/meniscus'
import { scatter } from './dermis/scatter'
import { sittings, type Principal } from './sittings'

type Reaction = { flush: number; pallor: number; sweat: number; tears: number }
type Patch = (shader: Parameters<Material['onBeforeCompile']>[0]) => void

// Material.copy JSON-clones userData but omits shader and cache callbacks.
// Keep immutable plates in the shader closure; only numbers go in userData.
class LeadSurface extends MeshPhysicalMaterial {
  override copy(source: Material) {
    super.copy(source)
    this.onBeforeCompile = source.onBeforeCompile
    this.customProgramCacheKey = source.customProgramCacheKey
    return this
  }
}

function coat(mesh: PortraitFit['face'], who: Principal, name: string, prepare: () => Patch) {
  const previous = mesh.material.onBeforeCompile, previousKey = mesh.material.customProgramCacheKey()
  const material = mesh.material = new LeadSurface().copy(mesh.material)
  material.name = `Amontillado_${who}_${name}`
  material.userData.poePulse = { value: [0, 0, 0, 0] }
  const patch = prepare()
  material.customProgramCacheKey = () => `amontillado:${who}:${name}:1:${previousKey}`
  material.onBeforeCompile = function (shader, renderer) {
    // colourStudy must see this performer's animated stubble, not the template's.
    previous.call(this, shader, renderer)
    shader.uniforms.poePulse = this.userData.poePulse
    shader.fragmentShader = 'uniform vec4 poePulse;\n' + shader.fragmentShader
    shader.vertexShader = 'uniform vec4 poePulse;\n' + shader.vertexShader
    patch(shader)
  }
}

/** Last finish, after the eye sockets and lip pivot are in their final bind. */
export function polish(f: PortraitFit, who: Principal): void {
  const { study } = isPortrait(f.role) ? portraitFor(f.role) : sittings[who]
  coat(f.face, who, 'dermis', () => scatter(f, who))
  coat(f.eyes, who, 'cornea', () => glaze(f, who, study.pigment[1]))
  coat(menisci(f, who), who, 'meniscus', () => swell)
}

const responses = new WeakMap<Actor, number[]>()

// makeActor clones Face, but SkeletonUtils shares Eyes and fittings. Give
// those two their own uniforms on first use. Their lifetime is exactly the
// lifetime of the private Face material; maps and geometry stay shared.
function bind(actor: Actor) {
  const face = actor.root.getObjectByName('Face')
  if (!(face instanceof SkinnedMesh) || !(face.material instanceof LeadSurface)) return
  const skin = face.material, pulse = skin.userData.poePulse
  for (const name of ['Eyes', waterline]) {
    const part = actor.root.getObjectByName(name)
    if (!(part instanceof SkinnedMesh) || !(part.material instanceof LeadSurface)) continue
    const copy = part.material = part.material.clone()
    copy.userData.poePulse = pulse
    if (name === waterline) part.morphTargetInfluences = face.morphTargetInfluences
    skin.addEventListener('dispose', () => copy.dispose())
  }
  responses.set(actor, pulse.value)
  return pulse.value as number[]
}

/** Absolute cue values, with no frame history, map rebuilds or program changes. */
export function complexion(actor: Actor, state: Reaction): void {
  const pulse = responses.get(actor) ?? bind(actor)
  if (!pulse) return
  pulse[0] = clamp(state.flush || 0)
  pulse[1] = clamp(state.pallor || 0)
  pulse[2] = clamp(state.sweat || 0)
  pulse[3] = clamp(state.tears || 0)
}
