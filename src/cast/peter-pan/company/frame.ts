import type { Vector3 } from 'three'
import { bell, mm, v } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import type { Fitting } from './studies'

// The standard portrait pass has already sculpted six expressions and fitted
// the hair. Move the entire head (including all socket pivots and every
// expression delta) by a similarity, so that a brow lift cannot unseat a lid.
export function fitBones(f: PortraitFit, { sitter, who, look }: Fitting) {
  const { face, eyes, hair, p } = f
  const [, crown, hip, knee, shoulder, humerus, forearm, hand, k] = sitter.frame
  const { bones, boneInverses } = face.skeleton
  const old = Object.fromEntries(Object.entries(p).map(([key, point]) => [key, point.clone()]))
  const child = sitter.young
  const { position, normal, color } = face.geometry.attributes
  let top = 0 // The bounds also include the displaced morph targets.
  for (let i = 0; i < position.count; i++) top = Math.max(top, position.getY(i))
  const offset = v(0, mm * crown - k * top,
    (child ? -.006 : 0) + .25 * mm * sitter.study.skull[3])
  const upper = (point: Vector3) => point.multiplyScalar(k).add(offset)
  for (const key of ['eyeL', 'eyeR', 'lips', 'head', 'neck']) upper(p[key])
  if (child) p.neck.y += .012
  const spine = p.neck.y - hip * mm
  p.hips.y = hip * mm
  p.waist.y = p.hips.y + spine * (child ? .197 : .169)
  p.chest.y = p.hips.y + spine * (child ? .43 : .393)
  // Slightly's centre of weight is further forward, even out of the coat.
  const belly = sitter.body[1][1] - sitter.body[1][2]
  p.waist.z = -.029 + mm * .41 * belly
  p.chest.z += .007 * Math.sin(sitter.motion[1] * 8)

  const q = v(), n = v()
  const move = (key: string, base: string, length: number) => {
    p[key].sub(old[base]).setLength(length * mm).add(p[base])
  }
  for (const suffix of ['L', 'R']) {
    const side = suffix === 'L' ? 1 : -1
    const breadth = mm * sitter.body[0][0] * .628
    p['thigh' + suffix].set(breadth * side, hip * mm, 0)
    p['calf' + suffix].set((breadth + .04) * side, knee * mm, .034)
    p['foot' + suffix].set((breadth + .081) * side, child ? .073 : .08, .023)
    const arm = 'arm' + suffix, elbow = 'elbow' + suffix, wrist = 'hand' + suffix
    p[arm].set(side * mm * shoulder, p.neck.y - (child ? .086 : .105), p.neck.z + .014)
    p['collar' + suffix].set(side * .023, p[arm].y + .027, p[arm].z + .004)
    move(elbow, arm, humerus)
    move(wrist, elbow, forearm)
    p['twist' + suffix].lerpVectors(p[elbow], p[wrist], .5)

    const axis = old['f31' + suffix].clone().sub(old[wrist]).normalize()
    // Children's knuckles are closer to the palm and fingertips less
    // slender. In an adult vary the reach independently of hand breadth.
    const stretch = child ? -.075 : .035 * Math.sin(shoulder)
    const palm = (point: Vector3) => {
      point.sub(old[wrist]).multiplyScalar(hand)
      return point.addScaledVector(axis, point.dot(axis) * stretch).add(p[wrist])
    }
    for (let d = 1; d <= 5; d++) for (let j = 1; j <= 3; j++) palm(p[`f${d}${j}${suffix}`])
    for (let i = 0; i < position.count; i++) {
      if (position.getX(i) * side < .226) continue
      palm(q.fromBufferAttribute(position, i))
      n.fromBufferAttribute(normal, i)
      n.addScaledVector(axis, -n.dot(axis) * stretch / (1 + stretch)).normalize()
      const reach = axis.dot(q) - axis.dot(p[wrist])
      if (child) q.addScaledVector(n, .00061 * bell(reach, .102, .059))
      const chapped = who === 'slightly' && child ? .17 : 0
      const tint = (.046 + chapped) * bell(reach, .09 * hand, .008)
      if (color.getW(i) < .95) {
        color.setY(i, color.getY(i) * (1 - tint))
        color.setZ(i, color.getZ(i) * (1 - .83 * tint))
      }
      normal.setXYZ(i, n.x, n.y, n.z)
      position.setXYZ(i, q.x, q.y, q.z)
    }
  }
  for (const mesh of [face, eyes, hair]) {
    const { geometry } = mesh, at = geometry.attributes.position
    for (let i = 0; i < at.count; i++) {
      if (mesh === face && Math.abs(at.getX(i)) > .17) continue
      upper(q.fromBufferAttribute(at, i))
      at.setXYZ(i, q.x, q.y, q.z)
    }
    for (const shape of geometry.morphAttributes.position ?? []) {
      for (let i = 0; i < shape.count; i++) {
        q.fromBufferAttribute(shape, i).multiplyScalar(k)
        shape.setXYZ(i, q.x, q.y, q.z)
      }
    }
    geometry.computeBoundingBox()
    geometry.computeBoundingSphere()
  }
  for (const [i, bone] of bones.entries()) {
    const at = p[bone.name]
    bone.position.copy(at)
    if (bone.parent && p[bone.parent.name]) bone.position.sub(p[bone.parent.name])
    boneInverses[i].makeTranslation(-at.x, -at.y, -at.z)
  }
  const root = face.parent!
  root.userData.sitter = who
  root.userData.look = look
  root.userData.stature = sitter.frame[0]
}
