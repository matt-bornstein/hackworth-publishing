import { Ray, Vector2, type Vector3 } from 'three'
import { finish, stitch } from '../../amontillado/loom'
import { bell, blend, disk, ease, fade, mm, Piece, sides, v, type Dye, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'

const { abs, cos, max, min, sin, PI } = Math

type Proportions = {
  eye: number
  head: number
  hip: number
  span: number
  shoulder: number
  upper: number
  lower: number
  hand: number
}

/** Draft the two human figures at book scale before cutting their clothes.
 * Keep each eye, lid, tooth, lip and expression in one similarity transform.
 * The hand and its fifteen joint centres have their own, much broader scale. */
export function fitFigure(f: PortraitFit, m: Proportions) {
  const { p, face, eyes } = f
  const axis = p.eyeL.clone().lerp(p.eyeR, .5)
  const skull = (point: Vector3) => point.sub(axis).multiplyScalar(m.head).add(v(0, m.eye, .143))
  const draft: Record<string, Vector3> = {}
  for (const name of ['eyeL', 'eyeR', 'head', 'lips', 'neck']) draft[name] = skull(p[name].clone())
  const rise = draft.neck.y - m.hip
  draft.hips = v(0, m.hip)
  draft.waist = v(0, m.hip + .208 * rise, -.019)
  draft.chest = v(0, m.hip + .46 * rise, -.023)
  for (const side of sides) {
    const k = side > 0 ? 'L' : 'R'
    draft['thigh' + k] = v(side * m.span, m.hip)
    draft['calf' + k] = v(side * (m.span + .032), (m.hip + .081) * .5, .032)
    draft['foot' + k] = v(side * (m.span + .064), .081, .018)
    draft['collar' + k] = v(.026 * side, draft.neck.y - .064, .013)
    draft['arm' + k] = v(m.shoulder * side, draft.neck.y - .1, .021)
    const limb = (a: string, b: string, length: number) =>
      p[b + k].clone().sub(p[a + k]).setLength(length).add(draft[a + k])
    draft['elbow' + k] = limb('arm', 'elbow', m.upper)
    draft['hand' + k] = limb('elbow', 'hand', m.lower)
    draft['twist' + k] = draft['elbow' + k].clone().lerp(draft['hand' + k], .5)
    for (const name of Object.keys(p)) {
      if (name.startsWith('f') && name.endsWith(k) && name.length === 4) {
        draft[name] = p[name].clone().sub(p['hand' + k]).multiplyScalar(m.hand).add(draft['hand' + k])
      }
    }
  }

  const q = v()
  for (const mesh of [face, eyes]) {
    const g = mesh.geometry, { position, color } = g.attributes
    for (let i = 0; i < position.count; i++) {
      q.fromBufferAttribute(position, i)
      const hand = abs(q.x) > .32
      if (hand) {
        const wrist = q.x > 0 ? 'handL' : 'handR'
        q.sub(p[wrist]).multiplyScalar(m.hand).add(draft[wrist])
      } else skull(q)
      position.setXYZ(i, q.x, q.y, q.z)
      for (const target of g.morphAttributes.position ?? []) {
        const k = hand ? m.hand : m.head
        target.setXYZ(i, target.getX(i) * k, target.getY(i) * k, target.getZ(i) * k)
      }
      if (mesh !== face || color.getW(i) > .95) continue
      // Glazes of vermilion at the nose, knuckles, ears and apples of the
      // cheeks. Dilute the donor's skin plate, retaining the atlas cut-outs.
      const x = abs(q.x), h = q.y - m.eye
      const front = ease(.07, .146, q.z)
      const cheek = bell(x, .065, .033) * bell(h, -.035, .023)
      const nose = bell(x, 0, .024) * bell(h, -.05, .031) * ease(.157, .193, q.z)
      const ear = ease(.076, .113, x) * bell(h, -.03, .043)
      const wash = hand ? .33 + .1 * sin(q.y * 157) :
        min(1, front * (.78 * cheek + 1.13 * nose) + .86 * ear)
      color.setXYZW(i, min(1, color.getX(i) + .16 * wash), color.getY(i) * (1 - .49 * wash),
        color.getZ(i) * (1 - .38 * wash), min(.615, color.getW(i)))
    }
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
  const { bones, boneInverses } = face.skeleton
  bones.forEach((bone, i) => {
    const at = draft[bone.name]
    p[bone.name].copy(at)
    bone.position.copy(at)
    if (bone.parent && draft[bone.parent.name]) bone.position.sub(draft[bone.parent.name])
    boneInverses[i].makeTranslation(-at.x, -at.y, -at.z)
  })
  face.parent!.updateMatrixWorld(true)
}

export function thread(piece: Piece, dye: Dye, count: number, line: (t: number, lift: number) => Pin,
  radius = .55) {
  for (let i = 0; i < count; i++) {
    piece.cord(dye, radius, t => line((i + .76 * t) / count, .83 * sin(PI * t)), 4, 4)
  }
}

export function bolted(f: PortraitFit) {
  const wool = finish(f, 'cloth')
  for (const part of [f.fabric, f.trim]) part.material.setValues(wool)
  f.jewels.material.setValues({ ...finish(f, 'calf'), clearcoat: .08, roughness: .67 })
  f.face.material.normalScale.setScalar(.21)
}

/** A thumbnail shows against the sieve in plate 35. Cast onto the actual
 * dorsal surface of each fingertip, between its last joint and free end. */
export function nails(f: PortraitFit, earth: number) {
  const { p, face } = f, piece = new Piece()
  const { index, attributes: { position, skinIndex } } = face.geometry
  const ray = new Ray(), q = v()
  for (const side of sides) {
    const k = side > 0 ? 'L' : 'R'
    const across = p['f21' + k].clone().sub(p['f51' + k]).normalize()
    const back = p['f31' + k].clone().sub(p['hand' + k]).cross(across).normalize().multiplyScalar(-side)
    for (let digit = 1; digit <= 5; digit++) {
      const bind = `f${digit}3${k}`, tip = p[bind]
      const along = tip.clone().sub(p[`f${digit}2${k}`]).normalize()
      const out = digit === 1 ? across.clone().lerp(back, .21) : back.clone()
      out.addScaledVector(along, -out.dot(along)).normalize()
      const tangent = along.clone().cross(out), triangles: Vector3[] = []
      let left = Infinity, right = -Infinity, length = 0
      for (let j = 0; j < index!.count; j += 3) {
        if (skinIndex.getX(index!.getX(j)) !== f.ids[bind]) continue
        for (let n = j; n < j + 3; n++) {
          const at = v().fromBufferAttribute(position, index!.getX(n))
          triangles.push(at)
          const delta = q.copy(at).sub(tip)
          left = min(left, delta.dot(tangent))
          right = max(right, delta.dot(tangent))
          length = max(length, delta.dot(along))
        }
      }
      ray.direction.copy(out).negate()
      piece.patch(16, 18, (u, t) => {
        const { a, r } = disk(u, t)
        const x = (left + right) / 2 + (right - left) * .254 * r * sin(a)
        const h = .61 + .252 * r * cos(a)
        ray.origin.copy(tip).addScaledVector(tangent, x).addScaledVector(along, h * length).addScaledVector(out, .028)
        let d = Infinity
        for (let i = 0; i < triangles.length; i += 3) {
          if (ray.intersectTriangle(triangles[i], triangles[i + 1], triangles[i + 2], false, q)) {
            d = min(d, ray.origin.distanceTo(q))
          }
        }
        if (!Number.isFinite(d)) throw new Error(`${f.role}: missing nail bed ${bind}`)
        const free = ease(.761, .803, h)
        const pigment = blend(0xefa796, 0xffe8c7, .57 * free + .38 * bell(h, .425, .029))
        const dirt = earth * ease(.78, .979, r) * (.51 + .34 * free + .11 * cos(21 * a))
        return [{ p: ray.at(d - mm * (.55 - .64 * r ** 5), v()), bind },
          fade(blend(pigment, 0x72412b, dirt), .96 - .08 * r)]
      })
    }
  }
  stitch(f, 'Half-moons and cuticles', piece, { roughness: .54, clearcoat: .18, clearcoatRoughness: .42,
    normalMap: f.face.material.normalMap, normalScale: new Vector2(.053, .053) })
}
