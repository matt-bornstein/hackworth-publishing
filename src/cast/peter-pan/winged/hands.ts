import { BufferGeometry, Group, Mesh, Raycaster } from 'three'
import { stitch } from '../../amontillado/loom'
import { blend, disk, ease, fade, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { studies, swimmer, type Person } from './studies'

const { sin, cos, abs, max, PI } = Math

// Locate each nail bed on its own distal phalanx, not on an idealised
// hand plane. Even the thumbs are opposable: their centres lie well to
// the side of the joint axis. Only the small free rim projects off skin.
function nail(f: PortraitFit, who: Person, cut: Piece, side: number, n: number) {
  const suffix = side > 0 ? 'L' : 'R', name = `f${n}3${suffix}`
  const { face, p } = f, { index, attributes: { position, skinIndex } } = face.geometry
  const { study, dye } = studies[who], pink = blend(study.pigment[0], 0xe6b1a6, .54)
  const id = f.ids[name], at = p[name]
  const along = at.clone().sub(p[`f${n}2${suffix}`]).normalize()
  const up = p[`f31${suffix}`].clone().sub(p['hand' + suffix])
    .cross(p[`f21${suffix}`].clone().sub(p[`f51${suffix}`])).multiplyScalar(-side)
  up.addScaledVector(along, -along.dot(up)).normalize()
  const across = up.clone().cross(along).multiplyScalar(side)
  const triangles: number[] = [], vertices = index!.array
  let length = 0
  const q = v()
  for (let i = 0; i < vertices.length; i += 3) {
    const a = vertices[i], b = vertices[i + 1], c = vertices[i + 2]
    if (skinIndex.getX(a) !== id && skinIndex.getX(b) !== id && skinIndex.getX(c) !== id) continue
    triangles.push(a, b, c)
    for (const j of [a, b, c]) length = max(length, along.dot(q.fromBufferAttribute(position, j).sub(at)))
  }
  const bed = new Mesh(new BufferGeometry().setAttribute('position', position).setIndex(triangles), face.material)
  const ray = new Raycaster(v(), up.clone().negate(), 0, .041)
  function point(x: number, t: number, depth: number): Pin {
    const offset = n === 1 ? .318 - .079 * t : n === 4 ? .045 : n === 5 ? .029 : -.012
    ray.ray.origin.copy(at).addScaledVector(along, length * t).addScaledVector(up, .021)
      .addScaledVector(across, (offset + .132 * x) * length)
    const sample = ray.intersectObject(bed, false)[0]
    if (!sample) throw new Error(`Missing nail bed: ${who} ${name}`)
    return { p: sample.point.addScaledVector(up, depth * mm), bind: name }
  }
  cut.patch(14, 18, (u, t) => {
    const { a, r } = disk(u, t)
    const x = r * sin(a), y = r * cos(a), h = .64 + .239 * y
    const rim = ease(.69, .83, y), moon = ease(-.42, -.83, y - .53 * x * x)
    const lift = .074 + .32 * (1 - r * r) + .22 * rim + .017 * sin(14 * x)
    const ink = blend(pink, swimmer(who) ? dye[3] : 0xffefdd, .68 * rim + .28 * moon)
    return [point(x, h, lift), fade(ink, .91 + .07 * sin(PI * t) + .036 * cos(26 * x))]
  })
  cut.cord(fade(pink, .82), .164, t => {
    const a = .64 + t * (tau - 1.28)
    return point(sin(a), .64 + .239 * cos(a), .096)
  }, 38, 5)
  if (n !== 2 || side > 0 || who !== 'tink') return
  // 13:52. Peter's tear is enormous at this scale. Leave the director
  // a contact point on the actual nail for the incoming drop.
  const perch = new Group()
  perch.name = 'Tear perch'
  perch.position.copy(point(0, .71, .2).p).sub(at)
  perch.quaternion.setFromUnitVectors(v(0, 1), up)
  face.skeleton.bones[id].add(perch)
}

export function hands(f: PortraitFit, who: Person) {
  const nails = new Piece(), webs = new Piece(), sea = swimmer(who)
  const { dye, study } = studies[who]
  for (const k of sides) {
    for (let i = 1; i <= 5; i++) nail(f, who, nails, k, i)
    if (!sea) continue
    // Skin the short inter-digital sail to *both* fingers. The scalloped
    // web stops before the first crease, leaving every tip free to grip.
    for (let n = 2; n < 5; n++) {
      const suffix = k > 0 ? 'L' : 'R'
      const joint = (i: number, row: number) => `f${i}${row}${suffix}`
      const start = joint(n, 1), next = joint(n + 1, 1)
      const sample = (u: number, t: number): Pin => {
        const extent = (.67 - .07 * (n - 2) - .22 * sin(PI * u)) * t
        const a = f.p[start].clone().lerp(f.p[joint(n, 2)], extent)
        const b = f.p[next].clone().lerp(f.p[joint(n + 1, 2)], extent)
        const p = a.lerp(b, u)
        p.y -= .004 + .002 * sin(PI * u)
        p.x -= k * .0039
        return { p, bind: [start, next, u] }
      }
      webs.patch(12, 11, (u, t) => [sample(u, t), blend(study.pigment[0], dye[3], .36 * t)])
      webs.cord(dye[2], .73, u => sample(u, 1), 16)
    }
  }
  stitch(f, 'Nail beds and cuticles', nails, {
    normalMap: f.face.material.normalMap, roughnessMap: f.face.material.roughnessMap,
    roughness: .456, clearcoat: .43, iridescence: sea ? .53 : 0,
  })
  if (sea) stitch(f, 'Interdigital webs', webs, { roughness: .39, iridescence: .34, clearcoat: .51 })

  // Darken a working tinker’s knuckles, the hollows between salt-wet
  // digits and the pad at the base of each thumb without tinting the face.
  const { color, skinIndex, position } = f.face.geometry.attributes
  const ink = sea ? .16 : who === 'tink' ? .22 : .08
  for (let i = 0; i < position.count; i++) {
    if (abs(position.getX(i)) < .31) continue
    const joint = f.face.skeleton.bones[skinIndex.getX(i)].name
    if (!/^f[1-5]/.test(joint)) continue
    const d = v().fromBufferAttribute(position, i).distanceTo(f.p[joint])
    const heat = ink * ease(.023, .006, d)
    color.setXYZ(i, color.getX(i) * (1 - heat * .41), color.getY(i) * (1 - heat), color.getZ(i) * (1 - heat * .8))
  }
}
