import { Matrix4, Quaternion, type Group, type SkinnedMesh, type Vector3 } from 'three'
import { ease, vec, type Performer } from '../direction'

/** A turned handle fills a fist. A pencil is only eight millimetres
 * across. Measure each distal pad in *bind* space, then oppose the thumb
 * and index on the cedar and let the middle finger support it underneath.
 * The underlying hand socket and the graphite point must not move. */
function fingertips(a: Performer) {
  const face = a.part('Face') as SkinnedMesh
  const { position, skinIndex, skinWeight } = face.geometry.attributes
  return [1, 2, 3].map(number => {
    const joints = [1, 2, 3].map(j => a.part(`f${number}${j}R`))
    const tip = joints[2]
    const id = face.skeleton.bones.findIndex(b => b === tip)
    const inverse = face.skeleton.boneInverses[id].clone().multiply(face.bindMatrix)
    const centre = vec(0, 0, 0), contour: Vector3[] = []
    for (let i = 0; i < position.count; i++) {
      if (skinIndex.getX(i) !== id || skinWeight.getX(i) < .9) continue
      const p = vec(0, 0, 0).fromBufferAttribute(position, i).applyMatrix4(inverse)
      contour.push(p)
      centre.add(p)
    }
    if (!contour.length) throw new Error(`Missing fingertip on ${a.who}: ${tip.name}`)
    centre.divideScalar(contour.length)
    for (const p of contour) p.sub(centre)
    return { centre, contour, tip, joints }
  })
}

export function precisionGrip(writer: Performer, pencil: Group) {
  let pads: ReturnType<typeof fingertips> | undefined
  const delta = new Quaternion(), toPencil = new Matrix4(), frame = new Matrix4()
  const ray = vec(0, 0, 0), aimed = vec(0, 0, 0)
  const spread = [
    [.97, -.243, -.007], [-.67, -.742, .004], [-.16, .987, .018],
  ]
  return (weight: number) => {
    if (!weight) return
    if (pads?.[0].tip !== writer.part('f13R')) pads = fingertips(writer)
    pencil.updateWorldMatrix(true, false)
    toPencil.copy(pencil.matrixWorld).invert()
    const thumb = writer.at('f11R').sub(writer.at('f21R')).transformDirection(toPencil)
    thumb.setY(0).normalize()
    const under = vec(-thumb.z, 0, thumb.x)
    for (const [i, { centre, contour, tip, joints }] of pads.entries()) {
      const [x, z, along] = spread[i]
      const outward = thumb.clone().multiplyScalar(x).addScaledVector(under, z).normalize()
      const from = joints.map(j => j.quaternion.clone())
      // Limited rotations keep the nails and palms facing one another.
      // Recompute clearance after each change in fingertip orientation.
      for (let pass = 0; pass < 5; pass++) {
        tip.updateWorldMatrix(true, false)
        frame.multiplyMatrices(toPencil, tip.matrixWorld)
        const f = frame.elements
        ray.set(outward.x * f[0] + outward.z * f[2], outward.x * f[4] + outward.z * f[6],
          outward.x * f[8] + outward.z * f[10])
        let depth = 0
        for (const p of contour) depth = Math.max(depth, -p.dot(ray))
        const goal = outward.clone().multiplyScalar(depth + .00383).setY(along).applyMatrix4(pencil.matrixWorld)
        for (let j = 2; j >= 0; j--) {
          const bone = joints[j]
          bone.worldToLocal(tip.localToWorld(ray.copy(centre))).normalize()
          bone.worldToLocal(aimed.copy(goal)).normalize()
          delta.setFromUnitVectors(ray, aimed)
          bone.quaternion.multiply(delta)
          const limit = j === 2 ? .47 : .731
          const bend = from[j].angleTo(bone.quaternion)
          if (bend > limit) bone.quaternion.slerp(from[j], 1 - limit / bend)
        }
      }
      for (const [j, joint] of joints.entries()) joint.quaternion.slerp(from[j], 1 - ease(weight, .26, .95))
    }
  }
}
