import { BufferAttribute, BufferGeometry, InterleavedBuffer, InterleavedBufferAttribute, type Vector3 } from 'three'
import { ease, mix, mm, sides, v } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { child, scale, type Sitting } from './studies'

const { abs, max, min, sign } = Math

// Keep the eyes spherical. Above and below their sockets the two portions
// of the skull grow at different rates. Integrating a smoothstep gives a
// continuous tangent where these three anatomical regions join.
function skull(f: PortraitFit, s: Sitting) {
  const { position, color, skinIndex } = f.face.geometry.attributes
  const eye = f.p.eyeL, centre = f.p.head
  let top = 0, chin = 0
  for (let i = 0; i < position.count; i++) {
    if (color.getW(i) > .95 || skinIndex.getX(i) !== f.ids.head) continue
    const y = position.getY(i) - eye.y
    top = max(top, y)
    if (abs(position.getX(i)) < .012 && position.getZ(i) > eye.z - .017) chin = max(chin, -y)
  }
  const breadth = s.head[0] / scale(s)
  const high = s.head[1] * mm / scale(s), low = s.head[2] * mm / scale(s)
  const upper = (high - breadth * .019) / (top - .019)
  const lower = (low - breadth * .019) / (chin - .019)
  const base = 1.72 - high, back = s.person === 'hook' ? .047 : .028
  function fit(p: Vector3, normal?: Vector3) {
    const y = p.y - eye.y, a = abs(y), k = (y > 0 ? upper : lower) - breadth
    const t = max(0, (a - .01) / .018)
    const transition = t > 1 ? a - .019 : .018 * t ** 3 * (1 - t / 2)
    const dy = y * breadth + sign(y) * k * transition
    // The baby has a short, narrow nape below a full, broad occiput.
    const pinch = child(s) ? min(.34, .38 * (breadth - 1)) : 0
    const u = min(1, max(0, (-dy / low - .81) / .45))
    const r = breadth * (1 - pinch * u * u * (3 - 2 * u))
    const x = p.x, z = p.z - centre.z
    p.set(x * r, base + dy, back + z * r)
    if (normal) {
      // Inverse transpose of this deformation, at the *posed* point.
      const slope = breadth * pinch * 6 * u * (1 - u) / (low * .45)
      normal.x /= r
      normal.z /= r
      normal.y = normal.y / (breadth + k * ease(.01, .028, a)) - slope * (x * normal.x + z * normal.z)
      normal.normalize()
    }
    return p
  }
  return { fit, base, low }
}

type Points = PortraitFit['p']

function body(p: Points, s: Sitting, neck: number) {
  const at: Points = {}
  const [hip, half, upper, lower, hand, ankle] = s.body
  const little = s.height < 1.1
  const rise = neck - hip * mm
  at.hips = v(0, hip * mm)
  at.waist = v(0, hip * mm + .197 * rise, little ? -.004 : -.016)
  at.chest = v(0, hip * mm + .454 * rise, s.study.pigment[2] > 65 ? -.036 : -.012)
  at.neck = v(0, neck, .006)
  for (const side of sides) {
    const d = side > 0 ? 'L' : 'R'
    const leg = hip - ankle, span = min(s.frame[0] * .616, 116)
    const knee = ankle + leg * (little ? .489 : child(s) ? .498 : .51)
    at['thigh' + d] = v(side * span * mm, hip * mm)
    at['calf' + d] = v(side * (span + 35) * mm, knee * mm, .032)
    at['foot' + d] = v(side * (span + 68) * mm, ankle * mm, .012)
    at['collar' + d] = v(side * .024, neck - .091 * rise, .016)
    at['arm' + d] = v(side * half * mm, neck - .154 * rise, .012)
    const place = (from: string, to: string, length: number) => {
      at[to + d] = p[to + d].clone().sub(p[from + d]).setLength(length * mm).add(at[from + d])
    }
    place('arm', 'elbow', upper)
    place('elbow', 'hand', lower)
    at['twist' + d] = at['elbow' + d].clone().lerp(at['hand' + d], .5)
    for (const name of Object.keys(p)) if (/^f\d\d/.test(name) && name.endsWith(d)) {
      at[name] = p[name].clone().sub(p['hand' + d]).multiplyScalar(hand).add(at['hand' + d])
    }
  }
  return at
}

/** Fit a new skeleton to the portrait, including hands, optical pivots and
 * every relative expression stream. No scale, rotation or joint is added
 * to the translation-only 54-bone contract used by the IK solver. */
export function grow(f: PortraitFit, s: Sitting) {
  const { fit, base, low } = skull(f, s)
  const { p, face } = f
  const neck = base - low - (child(s) ? .026 : .035)
  const at = body(p, s, neck)
  for (const name of ['eyeL', 'eyeR', 'head', 'lips']) at[name] = fit(p[name].clone())
  const a = v(), b = v(), n = v(), m = v(), rest = v(), delta = v()
  // Male donors carry the entire aperture low on the ball. Translate
  // both lids (including closure), leaving optical centres undisturbed.
  const lift = s.donor === 'wolfshiem' ? .0027 :
    ['guest', 'nick', 'tom'].includes(s.donor) ? .00214 : .00046
  const slope = (x: number, span: number) => x > 0 && x < 1 ? 6 * x * (1 - x) / span : 0
  const lids = (point: Vector3, axis: Vector3) => {
    const x = abs(point.x) - p.eyeL.x, y = point.y - p.eyeL.y
    const u = (.024 - abs(x)) / .012, t = (.026 - abs(y)) / .015, w = (point.z - p.eyeL.z + .016) / .016
    const sx = ease(0, 1, u), sy = ease(0, 1, t), sz = ease(0, 1, w)
    point.y += lift * sx * sy * sz
    axis.y /= 1 - lift * sx * sign(y) * slope(t, .015) * sz
    axis.x += axis.y * lift * sign(x * point.x) * slope(u, .012) * sy * sz
    axis.z -= axis.y * lift * sx * sy * slope(w, .016)
  }
  for (const mesh of [face, f.eyes, f.hair]) {
    if (!mesh.parent) continue
    const g = mesh.geometry, { position, normal } = g.attributes, shapes = g.morphAttributes
    for (let i = 0; i < position.count; i++) {
      rest.fromBufferAttribute(position, i)
      if (abs(rest.x) > .29) {
        const name = rest.x > 0 ? 'handL' : 'handR'
        a.copy(rest).sub(p[name]).multiplyScalar(s.body[4]).add(at[name])
      } else {
        n.fromBufferAttribute(normal, i)
        a.copy(rest)
        if (mesh === face) lids(a, n)
        fit(a, n)
        for (const [j, target] of (shapes.position ?? []).entries()) {
          const change = shapes.normal![j]
          delta.fromBufferAttribute(target, i)
          m.fromBufferAttribute(change, i)
          if (!delta.lengthSq() && !m.lengthSq()) continue
          m.add(b.fromBufferAttribute(normal, i))
          delta.add(rest)
          if (mesh === face) lids(delta, m)
          fit(delta, m)
          delta.sub(a)
          m.sub(n).clampScalar(-1, 1)
          target.setXYZ(i, delta.x, delta.y, delta.z)
          change.setXYZ(i, m.x, m.y, m.z)
        }
        normal.setXYZ(i, n.x, n.y, n.z)
      }
      position.setXYZ(i, a.x, a.y, a.z)
    }
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
  const { bones, boneInverses } = face.skeleton
  bones.forEach((bone, i) => {
    const q = at[bone.name]
    p[bone.name].copy(q)
    bone.position.copy(q)
    if (bone.parent && at[bone.parent.name]) bone.position.sub(at[bone.parent.name])
    boneInverses[i].makeTranslation(-q.x, -q.y, -q.z)
  })
  face.parent!.updateMatrixWorld(true)
}

// Copy *only* referenced vertices, including the fourth padding byte on
// packed normals. No invisible palm or unused arm under the iron survives
// to participate in bounds, measurement, refinement or contact tests.
function part(g: BufferGeometry, indices: number[]) {
  const surface = new BufferGeometry(), used = [...new Set(indices)]
  const remap = new Uint16Array(g.attributes.position.count)
  used.forEach((j, i) => { remap[j] = i })
  surface.setIndex(indices.map(i => remap[i]))
  const copy = (a: BufferAttribute | InterleavedBufferAttribute) => {
    const packed = a instanceof InterleavedBufferAttribute
    const n = packed ? a.data.stride : a.itemSize
    const data = a.array.slice(0, n * used.length)
    for (let i = 0; i < used.length; i++) for (let j = 0; j < n; j++) data[n * i + j] = a.array[n * used[i] + j]
    const target = packed
      ? new InterleavedBufferAttribute(new InterleavedBuffer(data, n), a.itemSize, a.offset, a.normalized)
      : new BufferAttribute(data, a.itemSize, a.normalized)
    target.name = a.name
    return target
  }
  for (const [name, attribute] of Object.entries(g.attributes)) surface.setAttribute(name, copy(attribute))
  surface.morphTargetsRelative = true
  for (const name of ['position', 'normal'] as const) surface.morphAttributes[name] = g.morphAttributes[name]!.map(copy)
  surface.computeBoundingBox()
  surface.computeBoundingSphere()
  return surface
}

/** Separate the twenty small tooth islands by connectivity. Preserve the
 * gums and tongue, but give the milk teeth a neck, a pearl edge and a
 * little daylight between adjacent crowns. The lower row speaks. */
function enamel(f: PortraitFit, g: BufferGeometry, islands: number[]) {
  const { position, color, normal } = g.attributes
  const groups = new Map<number, number[]>()
  islands.forEach((island, i) => {
    if (!groups.has(island)) groups.set(island, [])
    groups.get(island)!.push(i)
  })
  const p = v(), a = v(), b = v(), original = v(), n = v(), d = v()
  for (const vertices of groups.values()) {
    a.setScalar(Infinity)
    b.setScalar(-Infinity)
    for (const i of vertices) {
      p.fromBufferAttribute(position, i)
      a.min(p); b.max(p)
    }
    const x = (a.x + b.x) * .5, z = (a.z + b.z) * .5
    const upper = (a.y + b.y) * .5 > f.p.lips.y
    // In the contracted child jaw the adult bite would hide the whole
    // upper row behind the lip. Set the incisors forward of the lower
    // crowns and give them a shallow overbite, fading out at the molars.
    const front = ease(.029, .007, abs(x))
    for (const i of vertices) {
      const y = position.getY(i)
      const t = (y - a.y) / (b.y - a.y)
      const edge = upper ? 1 - t : t
      const width = .903 + .063 * Math.sin(Math.PI * edge)
      const rate = .063 * Math.PI * Math.cos(Math.PI * edge) * (upper ? -1 : 1) / (b.y - a.y)
      const polish = (q: Vector3) => {
        q.x /= width
        q.z /= width
        q.y -= rate * (q.x * (position.getX(i) - x) + q.z * (position.getZ(i) - z))
        return q.normalize()
      }
      original.fromBufferAttribute(normal, i)
      polish(n.copy(original))
      for (const offset of g.morphAttributes.normal!) {
        d.fromBufferAttribute(offset, i)
        if (!d.lengthSq()) continue
        polish(d.add(original)).sub(n).clampScalar(-1, 1)
        offset.setXYZ(i, d.x, d.y, d.z)
      }
      normal.setXYZ(i, n.x, n.y, n.z)
      const drop = front * (upper ? .00336 : .00144)
      position.setXYZ(i, mix(x, position.getX(i), width), y - drop, mix(z, position.getZ(i), width) +
        front * (upper ? .00324 : .00043))
      color.setXYZW(i, .98, .84 + .115 * edge, .69 + .24 * edge, 1)
    }
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
  const m = f.face.clone()
  m.geometry = g
  m.name = 'Twenty first teeth'
  m.material = f.eyes.material.clone()
  m.material.name = 'Milk enamel'
  m.material.vertexColors = true
  m.material.map = null
  m.material.color.set(0xfff8ea)
  m.material.roughness = .38
  m.material.clearcoat = .43
  m.material.clearcoatRoughness = .22
  m.userData.refineAs = 'Face'
  m.userData.followsFace = true
  m.userData.crowns = groups.size
  f.face.parent!.getObjectByName('Fittings')!.add(m)
}

/** Called after the shared cutter has removed the covered skin. Identify
 * lash/brow cards from the expression islands, not donor-specific indices. */
export function trimSkin(f: PortraitFit, s: Sitting) {
  const g = f.face.geometry, { position, color, skinIndex } = g.attributes, ids = g.index!.array
  const parent = Uint16Array.from({ length: position.count }, (_, i) => i)
  const find = (i: number): number => parent[i] === i ? i : parent[i] = find(parent[i])
  for (let j = 0; j < ids.length; j += 3) {
    parent[find(ids[j])] = find(ids[j + 1])
    parent[find(ids[j + 2])] = find(ids[j + 1])
  }
  const drop = new Set<number>(), sizes = new Map<number, number>()
  const relative = scale(s) / s.head[0]
  for (let i = 0; i < position.count; i++) {
    const id = find(i)
    sizes.set(id, (sizes.get(id) ?? 0) + 1)
    const joint = f.face.skeleton.bones[skinIndex.getX(i)].name
    if (s.person === 'hook' && /^(hand|twist|f\d\d)R$/.test(joint)) drop.add(id)
    if (color.getW(i) < .95) continue
    const y = (position.getY(i) - f.p.eyeL.y) * relative
    const z = (position.getZ(i) - f.p.eyeL.z) * relative
    if (z > .016 && y > -.012) drop.add(id)
  }
  const skin: number[] = [], teeth: number[] = [], crowns = new Map<number, number>()
  for (let j = 0; j < ids.length; j += 3) {
    const i = ids[j], id = find(i)
    if (drop.has(id)) continue
    const tooth = s.person === 'peter' && sizes.get(id)! < 100 && color.getW(i) > .95 &&
      abs(position.getY(i) - f.p.lips.y) < .029 && abs(position.getX(i)) < .04
    if (tooth) for (let k = j; k < j + 3; k++) crowns.set(ids[k], id)
    ;(tooth ? teeth : skin).push(i, ids[j + 1], ids[j + 2])
  }
  if (teeth.length) enamel(f, part(g, teeth), Array.from(crowns.values()))
  f.face.geometry = part(g, skin)
}
