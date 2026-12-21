import { CatmullRomCurve3, Group, Matrix4, Object3D } from 'three'
import { finish, rigid } from '../../amontillado/loom'
import { blend, disk, ease, fade, mix, mm, Piece, tau, v, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'

const { abs, sin, cos, PI } = Math
const pin = (x: number, y: number, z: number): Pin => ({ p: v(x * mm, y * mm, z * mm), bind: 'head' })
const round = (a: number, r: number, z: number) => pin(r * sin(a), r * cos(a), z)

// The socket is indexed to handR in exactly the same frame the shared
// IK solver constructs from the three knuckles. The hook curls towards
// the missing palm. Turning a wrist or changing grip moves its point.
export function iron(f: PortraitFit) {
  const { p, ids, face } = f
  const socket = new Group()
  socket.name = 'Iron right hand'
  const forward = p.f31R.clone().sub(p.handR).normalize()
  const palm = v().crossVectors(forward, p.f21R.clone().sub(p.f51R)).normalize().negate()
  const across = v().crossVectors(palm, forward)
  socket.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(across, palm, forward))
  face.skeleton.bones[ids.handR].add(socket)

  const forged = new Piece(), brass = new Piece(), strap = new Piece()
  const ferrule = [
    [-35, 39], [-33, 44], [-31, 46], [-27, 46], [-26, 44], [-19, 45],
    [-6, 47], [-4, 48], [1, 48], [3, 46], [12, 45], [22, 42], [29, 38],
    [31, 39], [34, 38], [36, 34], [39, 27], [40, 19], [42, 17], [41, 8],
  ]
  forged.patch(80, ferrule.length - 1, (u, t) => {
    const [z, r] = ferrule[Math.round(t * (ferrule.length - 1))]
    const a = u * tau
    const reed = 1.4 * sin(22 * a) * ease(1, 9, z) * ease(31, 24, z)
    const wear = .61 + .34 * sin(a * 4 + z * .03) ** 2
    return [round(a, r + reed, z), fade(0x5c646d, wear + .14 * reed)]
  })
  // Rolled leather around the moving joint. The inset holes have their
  // own shadow; rivets catch the light one at a time as the iron turns.
  strap.patch(72, 14, (u, t) => {
    const a = tau * u, z = mix(-29, -5, t)
    return [round(a, 46.9 + 1.2 * t + 1.8 * sin(PI * t), z),
      fade(0x563224, .83 + .14 * sin(57 * t + 2 * cos(a)))]
  })
  for (const z of [-27, -8, 32]) {
    const r = z === 32 ? 38.6 : z === -8 ? 48.45 : 47.1
    brass.cord(0xb48751, 1.56, t => round(tau * t, r, z), 72, 8)
  }
  for (let i = 0; i < 15; i++) {
    const a = tau * i / 15
    brass.stud(round(a, 49, -17), v(sin(a), cos(a)), 3.61, 0xc29860, 2.4)
    for (const side of [-1, 1]) strap.cord(0xc3a079, .53, t => round(a + .04 + .31 * t,
      49.35 + .46 * side, -17 + side * 6.1 + .35 * sin(t * PI)), 7, 4)
  }
  // A blued spine and a narrow polished inner arris. The final section
  // tapers to an almost invisible *finite* facet, not a collapsed ring.
  const path = new CatmullRomCurve3([
    v(0, 0, 32), v(0, 0, 58), v(.36, -3, 93), v(.92, -4, 126),
    v(.37, 1.4, 156), v(-.6, 17, 174), v(-.85, 41, 179),
    v(-.16, 66, 165), v(.68, 75, 140), v(1.17, 69, 114), v(2.1, 58, 96),
  ])
  const n = 104, guide = path.getSpacedPoints(n), frames = path.computeFrenetFrames(n, false)
  const section = (i: number, a: number, lift = 0): Pin => {
    const t = i / n
    const radius = mix(12.1, .096, .37 * t + .63 * t ** 3)
    const edge = 1.27 + .039 * cos(a * 4) + .014 * sin(9 * a + 12 * t)
    const q = guide[i].clone()
      .addScaledVector(frames.normals[i], (.81 * radius + lift) * cos(a))
      .addScaledVector(frames.binormals[i], (radius * edge + lift) * sin(a))
    return { p: q.multiplyScalar(mm), bind: 'head' }
  }
  forged.patch(40, n, (u, t) => {
    const a = u * tau
    const hone = abs(sin(a)) ** 12
    const iron = blend(0x434a52, 0xb6bec3, .36 * t + .51 * hone + .071 * sin(27 * a + t * 57))
    return [section(Math.round(n * t), a), iron]
  })
  forged.patch(6, 6, (u, t) => {
    const { a, r } = disk(u, t)
    const tip = section(n, a)
    tip.p.lerp(guide[n].clone().multiplyScalar(mm), 1 - r)
    return [tip, 0xd6cdbc]
  })
  forged.patch(52, 9, (u, t) => {
    const r = 15.83 - 1.39 * t - 6 * t ** 7
    return [round(tau * u, r, 39 + 18 * t), 0x555d60]
  })
  for (const z of [45, 49, 53]) brass.cord(0xb49668, 1.42, t => round(tau * t, 14.8, z), 44, 7)
  for (let i = 0; i < 6; i++) forged.cord(i % 2 ? 0x77808c : 0x353c44, .39,
    t => section(8 + Math.round(42 * t), i * tau / 6 + 1.51 * t, .134), 42, 5)

  rigid(socket, 'Drawn iron and fluted ferrule', forged, {
    ...finish(f, 'filigree'), metalness: .88, roughness: .265, clearcoat: .27, clearcoatRoughness: .2,
  })
  rigid(socket, 'Socket brasses', brass, finish(f, 'filigree'))
  rigid(socket, 'Leather socket keeper', strap, finish(f, 'calf', .32))
  const point = new Object3D()
  point.name = 'Hook point'
  point.position.copy(guide[n]).multiplyScalar(mm)
  point.quaternion.setFromUnitVectors(v(0, 0, 1), path.getTangentAt(1))
  socket.add(point)
}
