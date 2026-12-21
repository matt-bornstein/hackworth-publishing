import { Quaternion, type Group, type SkinnedMesh, type Vector3 } from 'three'
import { closeGrip } from '../../amontillado/grip'
import { vec, type Performer } from '../direction'

const vertical = vec(0, 1, 0)

/** The measuring glass is nearly twice the diameter of the apothecary's
 * neck. Centre it 19.4 mm off the ordinary shaft grip, towards the palm
 * normal, and use the open opposition of the thumb. Orient the line of
 * knuckles with the cylinder even when the wrist rolls over to pour.
 * The children's small hands support the base; only George palms it. */
export function tumbler(g: Performer, glass: Group, centre: Vector3, weight = 1, high = 0, yaw = g.yaw) {
  const socket = glass.getObjectByName('grip')!
  if (!weight) {
    socket.position.set(0, 0, 0)
    return centre
  }
  const axis = vertical.clone().applyQuaternion(glass.quaternion)
  const q = new Quaternion().setFromUnitVectors(vertical, axis).multiply(new Quaternion().setFromAxisAngle(vertical, yaw))
  const toCentre = vec(.0194, -high, .0071).applyQuaternion(q)
  socket.position.copy(toCentre).negate().applyQuaternion(glass.quaternion.clone().invert()).multiplyScalar(weight)
  const at = g.hand('right', centre.clone().sub(toCentre), weight, .234, .115,
    vec(1, 0, 0).applyQuaternion(q), vec(0, 0, 1).applyQuaternion(q))
  const bones = (g.part('Face') as SkinnedMesh).skeleton.bones.filter(b => /^f\d\dR$/.test(b.name))
  const old = weight < 1 ? bones.map(b => b.quaternion.clone()) : []
  closeGrip(Object.fromEntries(bones.map(b => [b.name, b])), 0)
  if (weight < 1) bones.forEach((b, i) => b.quaternion.slerp(old[i], 1 - weight))
  return at.add(toCentre)
}
