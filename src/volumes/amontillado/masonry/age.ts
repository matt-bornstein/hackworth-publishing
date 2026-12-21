import { InstancedMesh, Matrix4, Sphere, Vector3, type BufferGeometry, type Group, type Quaternion } from 'three'
import { radial, tau, Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { ease } from '../phrasing'
import { cast } from '../relics/carving'
import { weathered } from '../relics/stone'
import { dye, plain } from './finishes'

type Deposit = { home: { p: Vector3, q: Quaternion }, scale: Vector3, geometry: BufferGeometry }

// Salt starts on the actual exposed condyles, brows and ribs. Find the
// forward extremum of each finished impression, not a flat overlay in
// front of the wall; the clusters stay rooted when viewed in profile.
export function efflorescence(root: Group, bones: Deposit[]) {
  const rng = random(5082), m = new Workshop(), matrix = new Matrix4()
  const pins: { frame: Matrix4, begins: number, size: number }[] = []
  const point = new Vector3(), tip = new Vector3()
  for (const { home, scale, geometry } of bones) {
    if (home.p.z < .302 || rng() < .36) continue
    matrix.compose(home.p, home.q, scale)
    const vertices = geometry.attributes.position
    tip.z = .446
    for (let i = 0; i < vertices.count; i++) {
      point.fromBufferAttribute(vertices, i).applyMatrix4(matrix)
      if (point.z > tip.z) tip.copy(point)
    }
    if (tip.z > .446 && tip.y > .031) pins.push({
      frame: new Matrix4().makeRotationZ(tau * rng()).setPosition(tip),
      begins: .49 * rng() + .098 * tip.y, size: .45 + rng(),
    })
  }
  pins.sort((a, b) => a.begins - b.begins)
  m.bead(dye(0xcebea3), [0, 0, -.003], [.012, .009, .006], 12, 5)
  radial(17, a => {
    const h = .005 + rng() * .014, r = .001 + rng() * .0018
    m.at([.007 * Math.sin(a), .006 * Math.cos(a), -.003], [.63 + .81 * rng(), 0, -a], () => {
      m.turn(plain, [0, 0, 0], [[0, r, .6], [h * .65, r * .84], [h, .0002]], 5, .73)
    })
  })
  const growth = new InstancedMesh(cast(m, plain, 'Prismatic salt rosettes'), weathered('plaster', .25, .08), pins.length)
  growth.name = 'Half a century · efflorescence'
  growth.castShadow = growth.receiveShadow = true
  growth.boundingSphere = new Sphere(new Vector3(0, 1, .49), 1.43)
  root.add(growth)
  let previous = -1
  return (years: number) => {
    if (years === previous) return
    previous = years
    growth.count = 0
    for (let i = 0; i < pins.length; i++) {
      const { frame, begins, size } = pins[i]
      const u = ease(years, begins, 1)
      growth.setMatrixAt(i, matrix.copy(frame).scale(point.setScalar(u * size)))
      if (u > 0) growth.count++
    }
    growth.visible = growth.count > 0
    growth.boundingBox = null
    growth.instanceMatrix.needsUpdate = true
  }
}
