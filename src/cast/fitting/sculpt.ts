import { Matrix3, Vector3, type BufferGeometry } from 'three'
import type { Portrait, PortraitFit } from '../portrait'
import { ease } from './cut'

type Anatomy = Pick<Portrait, 'study' | 'young'>
const { abs, exp, sin, cos, sign } = Math
const hill = (a: number, b: number) => exp(-a * a - b * b)

// Same continuous field for the face, eyelids, inner mouth, teeth, eyeballs
// and all six poses. Coordinates in mm relative to the midpoint of the eyes.
// Weight the masks by depth: a nasal ridge shouldn't dent the back of a skull.
function clay({ p }: PortraitFit, { study, young }: Anatomy, liftLids = 0) {
  const { skull, planes, orbit, nose, mouth, pigment } = study
  const [temple, crown, occiput, browPlane, ear] = skull
  const [cheek, prominence, hollow, jaw, chin, length] = planes
  const [spread, depth, slant, scale, inner, arch] = orbit
  const [flare, projection, lift, bridge, crooked] = nose
  const [width, height, fullness, corner, bias] = mouth
  const eye = p.eyeL.x * 1000, lip = (p.eyeL.y - p.lips.y) * 1000
  const age = young ? 0 : ease(32, 76, pigment[2])

  return (x: number, y: number, z: number, out: Vector3) => {
    const w = abs(x), side = sign(x), lateral = side * ease(0, 27, w)
    const skin = ease(-134, -80, y), front = ease(-84, -11, z)
    const a = y + lip, u = w - eye
    const dome = ease(4, 103, y)
    const brow = hill(u / 33, (y - 21) / 16) * front
    const arching = inner * hill((w - 14) / 15, 0) + arch * hill((w - 42) / 14, 0)
    const malar = hill((w - 50) / 25, (y + 27) / 20) * front
    const hollowing = hill((w - 51) / 24, (y + 52) / 21) * front
    const angle = hill((w - 47) / 37, (a + 12) / 30) * ease(-104, -33, z)
    const point = hill(w / 34, (a + 33) / 23) * front
    const pinna = ease(61, 87, w) * hill((z + 92) / 35, (y + 29) / 44)

    let X = x + lateral * (temple * ease(-44, 15, y) + cheek * malar - hollow * hollowing +
      jaw * angle + ear * pinna)
    let Y = y + crown * dome + brow * arching - length * point - age * (4 * angle + 4 * pinna)
    let Z = z - occiput * ease(66, 169, -z) * skin + browPlane * hill(y / 65, 0) * front * ease(0, 55, y) +
      prominence * malar - .52 * hollow * hollowing + .33 * jaw * angle + chin * point
    // Lower-lid ledge, temple hollow and the descending groove beside the
    // mouth are details of the skin surface, not strips stuck onto the face.
    if (age) {
      const fold = w - (24 - .28 * (a - 13))
      Z += age * front * (2.1 * hill(u / 19, (y + 13) / 5.7) - 1.8 * hill(fold / 4, a / 22))
      X -= age * lateral * 3 * hill((w - 73) / 14, (y - 12) / 26)
    }

    const nostril = hill(w / 23, (y + 42) / 17) * ease(-34, 12, z)
    const tip = hill(w / 15, (y + 39) / 15) * ease(-26, 28, z)
    X += x * flare * .01 * nostril + crooked * tip
    Y += lift * tip
    Z += projection * tip + bridge * hill(w / 12, (y + 16) / 23) * ease(-32, 15, z)

    const lips = hill(w / 46, a / 19) * ease(-16, 11, z)
    X += x * width * .01 * lips
    Y += lips * (a * height * .01 + (corner + side * bias) * ease(0, 24, w))
    Z += fullness * lips
    if (young) {
      X += lateral * (4 * malar + 3 * hollowing - 4 * angle)
      Y += 11 * dome + 9 * point + 5 * lips
      Z += front * (5 * dome + 4 * hollowing - 5 * tip - 4 * point)
    }

    // In the eye opening the entire lid and its eyeball follow one similarity
    // transform. Fade to the surrounding planes outside that opening only.
    const socket = ease(0, 13, w) * (1 - ease(49, 74, w)) * (1 - ease(10, 29, abs(y))) *
      ease(-47, -10, z)
    if (socket) {
      const s = 1 + scale * .01 + (young ? .08 : 0)
      const c = cos(slant / 17) * s, d = sin(slant / 17) * s
      X += socket * (side * (eye + spread + u * c - y * d) - X)
      Y += socket * (y * c + u * d + liftLids - Y)
      Z += socket * (z * s + depth - Z)
    }

    return out.set(X, Y, Z)
  }
}

// Take the derivative on each expression surface, not only in the rest pose.
// This retains the atlas seam normals and the eyelids' moving tangent planes.
function shape(g: BufferGeometry, centre: Vector3, deform: ReturnType<typeof clay>) {
  const { position, normal } = g.attributes, morphs = g.morphAttributes
  const origin = new Vector3(), at = new Vector3(), offset = new Vector3()
  const x = new Vector3(), y = new Vector3(), z = new Vector3()
  const n = new Vector3(), original = new Vector3(), m = new Vector3()
  const basis = new Matrix3()
  function project(a: number, b: number, c: number, point: Vector3, axis: Vector3) {
    deform(a, b, c, point)
    const d = .05
    deform(a + d, b, c, x).sub(point)
    deform(a, b + d, c, y).sub(point)
    deform(a, b, c + d, z).sub(point)
    basis.set(x.x, y.x, z.x, x.y, y.y, z.y, x.z, y.z, z.z).invert().transpose()
    axis.applyMatrix3(basis).normalize()
  }
  for (let i = 0; i < position.count; i++) {
    origin.fromBufferAttribute(position, i).sub(centre).multiplyScalar(1000)
    if (origin.y < -140 || abs(origin.x) > 114) continue
    original.fromBufferAttribute(normal, i)
    project(origin.x, origin.y, origin.z, at, n.copy(original))
    for (const [k, target] of (morphs.position ?? []).entries()) {
      const change = morphs.normal![k]
      offset.fromBufferAttribute(target, i)
      m.fromBufferAttribute(change, i)
      if (offset.lengthSq() === 0 && m.lengthSq() === 0) continue
      offset.multiplyScalar(1000).add(origin)
      project(offset.x, offset.y, offset.z, offset, m.add(original))
      offset.sub(at).multiplyScalar(.001)
      m.sub(n).clampScalar(-1, 1)
      target.setXYZ(i, offset.x, offset.y, offset.z)
      change.setXYZ(i, m.x, m.y, m.z)
    }
    at.multiplyScalar(.001).add(centre)
    position.setXYZ(i, at.x, at.y, at.z)
    normal.setXYZ(i, n.x, n.y, n.z)
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

export function sculptStudy(f: PortraitFit, spec: Anatomy, lidLift = 0) {
  const { p, face, eyes } = f
  const centre = p.eyeL.clone().lerp(p.eyeR, .5)
  const deform = clay(f, spec)
  // Lift lashes and blink deltas with the lids, never the iris or its pivot.
  shape(face.geometry, centre, lidLift ? clay(f, spec, lidLift) : deform)
  shape(eyes.geometry, centre, deform)
  const { bones, boneInverses } = face.skeleton
  for (const name of ['eyeL', 'eyeR', 'lips']) {
    const q = p[name].sub(centre).multiplyScalar(1000)
    deform(q.x, q.y, q.z, q).multiplyScalar(.001).add(centre)
    bones[f.ids[name]].position.copy(q).sub(p.head)
    boneInverses[f.ids[name]].makeTranslation(-q.x, -q.y, -q.z)
  }
}
