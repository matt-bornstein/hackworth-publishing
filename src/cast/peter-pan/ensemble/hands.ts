import { bell, blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import type { Sitter } from './studies'

const { abs, cos, sin, max, min } = Math
type Point = { x: number, y: number, z: number, weight: number }

// Project into each fingertip's local frame. In particular the nail of
// the thumb faces across the palm, not up like the four other nails.
function fingertip(f: PortraitFit, side: number, finger: number) {
  const { p, ids, face } = f, k = side > 0 ? 'L' : 'R'
  const middle = `f${finger}2${k}`, end = `f${finger}3${k}`
  const axis = p[end].clone().sub(p[middle]).normalize()
  const span = p['f21' + k].clone().sub(p['f51' + k]).normalize()
  const back = p['f31' + k].clone().sub(p['hand' + k]).cross(span).normalize().multiplyScalar(-side)
  const up = finger === 1 ? span.lerp(back, .21) : back
  up.addScaledVector(axis, -up.dot(axis)).normalize()
  const across = up.clone().cross(axis)
  const { index, attributes: { position, skinIndex, skinWeight } } = face.geometry
  const points: Point[] = [], edges = index!.array, faces: Point[][] = []
  let reach = 0
  for (let i = 0; i < position.count; i++) {
    if (skinIndex.getX(i) !== ids[end]) continue
    const q = v().fromBufferAttribute(position, i).sub(p[end])
    const y = q.dot(axis)
    points[i] = { x: q.dot(across), y, z: q.dot(up), weight: skinWeight.getX(i) }
    reach = max(reach, y)
  }
  for (let i = 0; i < edges.length; i += 3) {
    const a = points[edges[i]], b = points[edges[i + 1]], c = points[edges[i + 2]]
    if (a && b && c) faces.push([a, b, c])
  }
  // Section the skinned surface at each row, rather than centring a
  // constant ellipse on the joint. Interpolate its two bone weights too:
  // near the cuticle the preceding phalanx still carries some of the skin.
  function row(t: number) {
    const y = t * reach, segments: Point[][] = []
    let left = Infinity, right = -Infinity
    for (const tri of faces) {
      const section: Point[] = []
      for (let i = 0; i < 3; i++) {
        const a = tri[i], b = tri[(i + 1) % 3]
        if ((a.y > y) === (b.y > y)) continue
        const u = (y - a.y) / (b.y - a.y), x = mix(a.x, b.x, u)
        left = min(left, x); right = max(right, x)
        section.push({ x, y, z: mix(a.z, b.z, u), weight: mix(a.weight, b.weight, u) })
      }
      if (section.length === 2) segments.push(section)
    }
    return (w: number, height: number): Pin => {
      const x = mix(left, right, .5 + .319 * w)
      let z = -Infinity, weight = 1
      for (const [a, b] of segments) {
        if (abs(a.x - b.x) < 1e-9) continue
        const u = (x - a.x) / (b.x - a.x)
        if (u < 0 || u > 1) continue
        const hit = mix(a.z, b.z, u)
        if (hit > z) { z = hit; weight = mix(a.weight, b.weight, u) }
      }
      if (!Number.isFinite(z)) throw new Error(`No nail bed on ${f.role} · ${end}`)
      return {
        p: p[end].clone().addScaledVector(across, x).addScaledVector(axis, y).addScaledVector(up, z + height * mm),
        bind: [middle, end, weight],
      }
    }
  }
  return row
}

/** Little differences visible at the cab window: trimmed, polished or
 * work-worn edges; warmer knuckles where the hands bend around a grip. */
export function hands(f: PortraitFit, s: Sitter) {
  const worn = /^(sailor|guard|porter|coachman|driver|maid)/.test(s.person)
  const nails = new Piece(), bed = blend(s.study.pigment[0], 0xe5ae9a, .52)
  const edge = worn ? 0xcbb9a2 : 0xfff1df
  for (const side of sides) for (let finger = 1; finger <= 5; finger++) {
    const row = fingertip(f, side, finger)
    const length = worn ? .207 : .239
    nails.patch(12, 16, (u, t) => {
      const { a, r } = disk(u, t), x = r * sin(a), y = r * cos(a)
      const rim = ease(.69, .86, y + .28 * x * x)
      const moon = ease(-.54, -.81, y - .45 * x * x)
      const pin = row(.619 + y * length)(x * (1 + .06 * y), .081 + .4 * (1 - r * r) + .18 * rim)
      return [pin, fade(blend(bed, edge, .69 * rim + .21 * moon), .96 + .039 * cos(26 * x + y))]
    })
    nails.cord(fade(bed, .74), .21, t => {
      const a = .83 + (tau - 1.66) * t
      return row(.619 + length * cos(a))(sin(a) * (1 + .06 * cos(a)), .08)
    }, 32, 5)
  }
  f.stitch('Nail beds and cuticles', nails, {
    roughness: worn ? .58 : .44, clearcoat: worn ? .12 : .38, clearcoatRoughness: .34, userData: { uptake: .11 },
  })
  const { face, p } = f
  const { position, color, skinIndex } = face.geometry.attributes, q = v()
  for (let i = 0; i < position.count; i++) {
    const key = face.skeleton.bones[skinIndex.getX(i)].name
    if (!/^f\d\d[LR]$/.test(key)) continue
    const d = q.fromBufferAttribute(position, i).distanceTo(p[key])
    const rose = (worn ? .22 : .109) * bell(d, .007, .011)
    color.setY(i, color.getY(i) * (1 - rose))
    color.setZ(i, color.getZ(i) * (1 - .71 * rose))
  }
}
