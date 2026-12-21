import { DetachedBindMode, Euler, Matrix4, Quaternion, SkinnedMesh, type Object3D, type Vector3 } from 'three'
import { ease, vec, type Direction, type Performer } from '../direction'
import { temples } from './people'

/** The actual cap (including lining, stitches and guard hairs) and the
 * oversole are rigidly weighted to ONE bone. Apply a world displacement
 * after skinning, so the original fitting comes away intact. No duplicate
 * prop or altered skeleton. Even a detail swap still fits the same grip. */
export function unpin(part:Object3D, from:Vector3, before:Quaternion, to:Vector3, after:Quaternion) {
  if (!(part instanceof SkinnedMesh)) throw new Error(`Expected fitted ${part.name}`)
  const rotation = after.clone().multiply(before.clone().invert())
  const move = new Matrix4().makeRotationFromQuaternion(rotation)
    .setPosition(to.clone().sub(from.clone().applyQuaternion(rotation)))
  part.traverse(o => {
    if (o instanceof SkinnedMesh) {
      o.bindMode = DetachedBindMode
      // The original culling sphere is in actor space, not in the new
      // post-skinning frame. These three small fittings travel together.
      o.frustumCulled = false
    }
  })
  part.parent!.updateWorldMatrix(true, false)
  part.matrixAutoUpdate = false
  part.matrix.copy(part.parent!.matrixWorld).invert().multiply(move).multiply(part.bindMatrix)
  part.matrixWorldNeedsUpdate = true
  part.updateMatrixWorld(true)
  return move
}

type Track = (p:number, i:number) => number

/** The caps are tucked at the left hip after the first shock and again
 * at the doorstep, so both hands can be extended in the petition. */
export function caps(d:Direction, boys:Performer[], off:(p:number, i:number) => number | undefined,
  grip:Track = () => 0) {
  boys.forEach((a, i) => {
    d.contact(p => {
      const u = off(p, i)
      if (u === undefined) return // night clothes
      const { at, q } = temples(a, .041)
      const swing = Math.sin(u * Math.PI)
      const belt = a.at('hips', .176, .081, .161)
      const outward = a.pivot.getWorldQuaternion(new Quaternion())
      const to = at.clone().lerp(belt, ease(u, .19, 1))
        .add(vec(.082 * swing, .103 * swing, .19 * swing).applyQuaternion(outward))
      const turn = q.clone().slerp(outward, u).multiply(new Quaternion().setFromEuler(new Euler(1.32 * u, 0, -.45 * u)))
      unpin(a.part('Bearskin cap'), at, q, to, turn)
      a.hand('left', to.add(vec(.073, .005, .053).applyQuaternion(turn)), grip(p, i), .82, .59)
    })
  })
}
