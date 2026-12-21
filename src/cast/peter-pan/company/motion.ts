import { Mesh, MeshPhysicalMaterial, Quaternion, SkinnedMesh, type Object3D } from 'three'
import type { Actor } from '../../index'
import { clamp, v } from '../../fitting/cut'
import { Surface } from './optics'

type State = {
  phase: number; damp: number; flight: number; smile: number; grief: number
  flush: number; pupil: number; swing: number; wind: number; tears: number
}
type Sample = (state: State) => void
const { cos, sin, min, max } = Math

// Noodler's hands are mounted backwards. The IK has *just* solved the
// unturned grip, including any hand-to-hand contact. Turn about the actual
// wrist-to-grip line and counterturn the socket: neither the target nor the
// object he is holding moves by even a fraction of a millimetre. The
// equality guard makes a second finishing pass on the same pose a no-op.
function reverse(glove: Object3D): Sample {
  const wrist = glove.parent!
  const turn = new Quaternion().setFromAxisAngle(glove.position.clone().normalize(), Math.PI)
  const undo = turn.clone().invert()
  const hand = new Quaternion(0, 0, 0, 0), socket = hand.clone()
  return () => {
    if (hand.equals(wrist.quaternion) && socket.equals(glove.quaternion)) return
    hand.copy(wrist.quaternion.multiply(turn))
    socket.copy(glove.quaternion.premultiply(undo))
  }
}

// Resolve gravity in the current pose of the lobe, not the actor pivot.
function hang(joint: Object3D): Sample {
  const q = new Quaternion(), down = v(), side = joint.userData.suspension
  return ({ swing, wind, phase }) => {
    joint.parent!.getWorldQuaternion(q)
    down.set(0, -1, 0).applyQuaternion(q.invert())
    const flick = .39 * swing * cos(side + phase * 7.4) + .17 * wind
    const pitch = Math.atan2(-down.z, -down.y) + flick
    const roll = Math.atan2(down.x, -down.y) + .34 * swing
    joint.rotation.set(min(.84, max(-.71, pitch)), .18 * sin(phase * 8) * swing,
      side * min(.71, max(-.14, .13 + side * roll)), 'ZXY')
  }
}

const performances = new WeakMap<Actor, Sample>()

function bind(actor: Actor) {
  const { root } = actor
  const face = root.getObjectByName('Face') as SkinnedMesh
  if (!(face?.material instanceof Surface)) return
  const drape = (root.getObjectByName('Fabric') as SkinnedMesh).morphTargetInfluences!
  const skin = face.material, { tide, effort } = skin.userData
  const parts: Sample[] = []
  if (root.userData.sitter === 'noodler') parts.push(reverse(actor.leftHand), reverse(actor.rightHand))
  root.traverse(o => {
    if (o.userData.suspension) parts.push(hang(o))
    if (!(o instanceof Mesh)) return
    if (o instanceof SkinnedMesh) {
      if (o.userData.followsFace) o.morphTargetInfluences = face.morphTargetInfluences
      if (o.userData.wind) {
        const { sway, draught, sit, kneel } = o.morphTargetDictionary!
        const weights = o.morphTargetInfluences!
        parts.push(({ phase, swing, damp, wind, flight }) => {
          if (o.userData.followsCloth) { weights[sit] = drape[0]; weights[kneel] = drape[1] }
          const load = (1 - .61 * clamp(damp)) * (1 - .83 * max(drape[0], drape[1]))
          weights[sway] = load * (.61 * swing + .28 * wind * sin(4.6 * phase) + .18 * flight * cos(7.6 * phase))
          weights[draught] = load * (.56 * wind * (.78 + .22 * sin(3.71 * phase)) + .76 * flight)
        })
      } else if (o.userData.followsCloth) o.morphTargetInfluences = drape
    }
    // makeActor already owns a private Face. Eyes, tear film, cloth and
    // hair carry immutable maps but need per-instance surface responses.
    if (o === face || !(o.material instanceof MeshPhysicalMaterial)) return
    const uptake = o.material.userData.uptake
    const film = o.name === 'Lower tear film'
    if (!uptake && !film && !(o.material instanceof Surface)) return
    const m = o.material = o.material.clone()
    skin.addEventListener('dispose', () => m.dispose())
    if (m instanceof Surface) {
      m.userData.tide = tide
      m.userData.effort = effort
    } else if (film) {
      parts.push(({ tears }) => {
        m.opacity = .16 + .46 * clamp(tears)
        m.clearcoatRoughness = .129 - .042 * clamp(tears)
      })
    } else {
      const dry = m.color.clone(), nap = m.roughness
      parts.push(({ damp }) => {
        const soaked = clamp(damp) * uptake
        m.color.copy(dry).multiplyScalar(1 - .62 * soaked)
        m.roughness = nap * (1 - .54 * soaked)
      })
    }
  })
  const sample: Sample = state => {
    tide.value[0] = clamp(state.flush || 0)
    tide.value[1] = clamp(state.damp || 0)
    tide.value[2] = clamp(state.tears || 0)
    tide.value[3] = min(3.35, max(1.31, state.pupil || 2.1))
    effort.value[0] = clamp(state.smile || 0)
    effort.value[1] = clamp(state.grief || 0)
    for (const fn of parts) fn(state)
  }
  performances.set(actor, sample)
  return sample
}

/** After all body, hand, head and facial direction for the current cue. */
export function animateCompany(actor: Actor, state: State): void {
  const sample = performances.get(actor) ?? bind(actor)
  sample?.(state)
}
