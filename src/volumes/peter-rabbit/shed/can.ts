import {
  DoubleSide, InstancedMesh, Mesh, MeshPhysicalMaterial, Object3D, PlaneGeometry, SphereGeometry, Vector3, type Group,
} from 'three'
import { pi, radial, ring, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { ease, mix, pulse, u } from '../play'
import { after, launch, plunge, sneeze, water } from './marks'
import { arrangement, brass, draw, dye, floor, frame, joint, zero, zinc } from './paint'

const { sin, cos } = Math
const tin = zinc(0xa2beac), seam = zinc(0x647d6c), edge = zinc(0xd5debf)
export const canX = -6.68, canZ = 12.77, yaw = .22
export const mouth: P = [canX - .268 * cos(yaw), floor, canZ + .268 * sin(yaw)]

/** A folded strip of sheet zinc, with the turned edges picked out in
 * light and dark. The bail and the side handle have different sections. */
function strap(m: Workshop, path: P[], width: P) {
  for (const k of signs) {
    m.patch(tin, 6, path.length - 1, (u, _v, i, j) => {
      const [x, y, z] = path[j], f = u - .5
      return [x + f * width[0], y + f * width[1], z + f * width[2], i === 0 || i === 6 ? .62 : .93 + u * .26]
    }, false, k < 0)
    m.tube(k < 0 ? edge : seam, path.map(([x, y, z]) =>
      [x + k * width[0] / 2, y + k * width[1] / 2, z + k * width[2] / 2]), .008, 8)
  }
}

/** The spout is hollow and so is the rose; the perforations break
 * both faces of the strainer, not just a pattern of dots on a disc. */
function rose(m: Workshop) {
  m.turn(tin, zero, [[0, .177], [.074, .187], [.174, .165], [.824, .083], [1.058, .063],
    [1.096, .077], [1.115, .069], [1.29, .18], [1.324, .213], [1.337, .21], [1.339, .2],
    [1.322, .197, .65], [1.111, .053, .4], [1.06, .051, .32], [.172, .153, .35]], 54, 1, false)
  m.hoop(seam, [0, 1.324, 0], .209, .008, 48, 8)
  m.hoop(edge, [0, 1.341, 0], .206, .006, 54, 8)
  m.hoop(seam, [0, 1.054, 0], .066, .005, 36)
  const holes: XY[][] = []
  for (const [r, count] of [[0, 1], [.071, 7], [.147, 13]]) radial(count, a => {
    const x = r * sin(a), z = r * cos(a)
    holes.push(ring(.011, 12).map(([u, v]) => [u + x, v + z]))
    m.turn(seam, [x, 1.334, z], [[0, .011], [-.014, .011, .49]], 12, 1, false)
    m.hoop(edge, [x, 1.334, z], .0122, .0019, 14)
  })
  m.face(tin, [0, 1.334, 0], ring(.206, 54), false, undefined, holes)
  m.face(seam, [0, 1.32, 0], ring(.206, 54), true, undefined, holes)
}

function body(m: Workshop) {
  m.turn(tin, zero, [[.006, .569], [.002, .61], [.006, .624], [.022, .628], [.033, .617],
    [.043, .614], [.25, .62], [.26, .625], [.273, .62], [.917, .614], [.926, .619], [.937, .613],
    [1.035, .61], [1.045, .619], [1.058, .622], [1.067, .615], [1.068, .599], [1.06, .595],
    [1.049, .6, .84], [.82, .604, .68], [.157, .608, .53], [.052, .602, .35]], 80)
  for (const [h, r, d] of [[.023, .624, .009], [.255, .623, .005], [.921, .616, .004], [1.059, .617, .007]]) {
    m.hoop(seam, [0, h, 0], r, d, 80, 8)
    m.hoop(edge, [0, h + d, 0], r, d * .48, 80)
  }
  m.at([.538, .242, 0], [0, 0, -.593], () => rose(m))
  m.rod(tin, [.57, .94, 0], [1.044, .86, 0], .029, .026, 18)
  m.bead(seam, [.612, .933, 0], [.02, .067, .06], 26, 12)
  // Rolled half lid to the spout side. Its edge follows the chord of
  // the opening, clear even of Peter's long whiskers as he comes up.
  const chord = .159, span = Math.acos(chord / .613), reach = .613 * sin(span)
  const lip = (u: number, r = 1): P => {
    const a = (1 - 2 * u) * span
    return [mix(chord, .613 * cos(a), r), 1.061 + (1 - r * r) * .13, r * .613 * sin(a)]
  }
  for (const k of signs) {
    m.patch(tin, 40, 22, (u, v) => {
      const [x, y, z] = lip(u, .001 + .999 * v)
      return [x, y + .006 * k, z, .84 + .19 * (1 - v), x, z]
    }, false, k > 0)
  }
  m.tube(seam, sequence(45, i => lip(i / 44)), .011, 9)
  m.tube(edge, sequence(37, i => [chord, 1.19 - .13 * (i / 18 - 1) ** 2, reach * (i / 18 - 1)]), .01, 8)
  strap(m, [[.111, 1.025, .616], ...sequence<P>(51, i => {
    const a = i * pi / 50
    return [.111, 1.244 + .539 * sin(a), .617 * cos(a)]
  }), [.111, 1.025, -.616]], [.117, 0, 0])
  for (const k of signs) {
    m.block(tin, [.111, 1.007, k * .609], [.152, .181, .032], .009)
    for (const x of [.076, .146]) m.bead(brass, [x, 1.016, k * .626], [.017, .017, .011], 13, 6)
  }
  strap(m, [[-.584, .682, 0], ...sequence<P>(35, i => {
    const a = pi * i / 34
    return [-.652 - .274 * sin(a) - .053 * sin(2 * a), .866 - .184 * cos(a), 0]
  }), [-.597, 1.048, 0]], [0, 0, .107])
  // Traces of last season around the vertical soldered seam and the foot.
  m.rod(seam, [-.172, .042, .593], [-.171, 1.04, .586], .007, .006)
  for (let i = 0; i < 8; i++) m.bead(tin, [-.183, .106 + i * .119, .59 - i * .001], .014, 11)
  const rnd = random(1836)
  for (let j = 0; j < 83; j++) {
    const t = rnd() * tau, y = .04 + .77 * rnd() ** 2, len = .01 + rnd() * .106
    m.patch(j % 4 ? seam : edge, 7, 1, (u, v) => {
      const a = t + u * len, r = .622 - .007 * y
      return [r * sin(a), y + (.005 * v + .012 * sin(t)) * (.01 + sin(pi * u)), r * cos(a)]
    })
  }
}

function surface(parent: Group) {
  const basin = new PlaneGeometry(1, 1, 40, 40).rotateX(-pi / 2)
  const pos = basin.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const a = 2 * pos.getX(i), b = 2 * pos.getZ(i)
    pos.setXYZ(i, .605 * a * Math.sqrt(1 - b * b / 2), 0, .605 * b * Math.sqrt(1 - a * a / 2))
  }
  const material = new MeshPhysicalMaterial({
    color: 0x83c0c7, transparent: true, opacity: .71, depthWrite: false, roughness: .16,
    clearcoat: .74, clearcoatRoughness: .12, side: DoubleSide,
  })
  const waterline = new Mesh(basin, material)
  waterline.name = 'The cold water'
  waterline.receiveShadow = true
  parent.add(waterline)
  const radius = Float32Array.from({ length: pos.count }, (_, i) => Math.hypot(pos.getX(i) + .268, pos.getZ(i)))
  // Reconstruct the travelling rings from their original point of impact.
  // Older disturbances die out completely, including at an out-of-order seek.
  return (p: number) => {
    const depth = .966 + .045 * ease(p, plunge, 18.382) - .167 * ease(p, 20.56, after)
    waterline.position.y = depth
    const dip = pulse(p, 18.84, water, 19.08)
    const wave = (r: number, start: number, end: number) => {
      const age = u(p, start, end)
      return Math.sin(27 * r - 22 * age) * Math.sin(pi * age) * (1 - age) ** 2
    }
    for (let i = 0; i < pos.count; i++) {
      const r = radius[i]
      pos.setY(i, .117 * wave(r, plunge, 18.811) + .042 * wave(r, sneeze, 20.55)
        + .096 * wave(r, 20.56, 20.95) + .025 * dip * cos(19 * r))
    }
    pos.needsUpdate = true
    basin.computeVertexNormals()
  }
}

function droplets(parent: Group, name: string, count: number) {
  const shape = new SphereGeometry(1, 12, 8)
  const pos = shape.attributes.position, normal = shape.attributes.normal, n = new Vector3()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), taper = 1 - .58 * y
    pos.setXYZ(i, x * taper, y, z * taper)
    // Transform the pole normals too; a sphere has unused pole vertices.
    n.set(x, taper * y + .58 * (x * x + z * z), z).normalize()
    normal.setXYZ(i, n.x, n.y, n.z)
  }
  const drops = new InstancedMesh(shape, new MeshPhysicalMaterial({
    color: 0xb3e0d8, clearcoat: .81, roughness: .18, emissive: 0x2d494e,
  }), count)
  drops.name = name
  drops.frustumCulled = false
  parent.add(drops)
  return drops
}

function spray(parent: Group) {
  const drops = droplets(parent, 'Pearls from the can', 54)
  const pearl = new Object3D(), rand = random(1936)
  const paths = sequence(drops.count, i => ({
    delay: .17 * rand(), radius: .009 + .024 * rand(), height: .34 + .65 * rand(),
    a: i * 2.399, travel: .52 + 1.06 * rand(),
  }))
  return (p: number) => {
    const t = u(p, plunge, 18.516) + u(p, sneeze, 20.538) + u(p, 20.56, 20.814)
    drops.count = 0
    const f = t % 1, force = t >= 1 && t < 2 ? .41 : 1
    for (const { delay, radius, height, a, travel } of paths) {
      const v = u(f, delay, 1)
      if (v === 0 || v === 1) continue
      const r = .18 + travel * v * force
      const end = .18 + travel * force
      const fall = Math.hypot(end * sin(a) - .268, end * cos(a)) > .61 ? .976 : .164
      const y = 1.016 + 4 * height * force * v * (1 - v) - fall * v * v
      const size = force * radius * Math.min(1, (1 - v) * 10)
      pearl.position.set(-.268 + r * sin(a), y, r * cos(a))
      pearl.rotation.set(-1.1 * cos(a) * (1 - v), 0, 1.1 * sin(a) * (1 - v))
      pearl.scale.set(size, size * (1.2 + 4 * (v - .5) ** 2), size)
      pearl.updateMatrix()
      drops.setMatrixAt(drops.count++, pearl.matrix)
    }
    drops.visible = drops.count > 0
    drops.instanceMatrix.needsUpdate = true
  }
}

/** Plate 40 has little arcs of water coming off the scut. Measure the
 * emission from the posed tail, not from the rabbit's feet or a timer. */
export function fling(s: Stage, tail: Object3D) {
  const drops = droplets(s.live, 'Water shaken off in flight', 9)
  const bead = new Object3D(), at = new Vector3()
  return (p: number) => {
    const arc = u(p, 20.653, 20.883) + u(p, launch, 21.418)
    const t = arc % 1, dir = arc < 1 ? -.34 : 2.23
    drops.count = 0
    tail.getWorldPosition(at)
    for (let i = 0; i < 9; i++) {
      const f = u(t, .066 * i, .066 * i + .426)
      if (!f || f === 1) continue
      const a = dir + .76 * sin(i * 9.3), r = .026 + f * (.311 + .109 * cos(i))
      const w = .017 * sin(pi * f) ** .45
      bead.position.set(at.x - r * sin(a), at.y + (.064 + .117 * cos(i * 2)) * f - .338 * f * f, at.z - r * cos(a))
      bead.rotation.set(.947 * (1 - f), a, .617 * cos(i), 'YXZ')
      bead.scale.set(w, w * 2.33, w)
      bead.updateMatrix()
      drops.setMatrixAt(drops.count++, bead.matrix)
    }
    drops.visible = drops.count > 0
    drops.instanceMatrix.needsUpdate = true
  }
}

/** Pools grow once as the drops land, then stay behind on the flags. */
function spill(s: Stage) {
  const damp = joint(s.live, 'A little trail of water')
  const glaze = new MeshPhysicalMaterial({
    transparent: true, depthWrite: false, color: 0x7c9e97, opacity: .63, roughness: .13,
    clearcoat: .87, specularIntensity: 1.1,
  })
  const rand = random(2140)
  const pools = sequence(17, i => {
    const r = i === 0 ? .824 : i < 6 ? .05 + rand() * .094 : .028 + rand() * .051
    const x = i < 6 ? canX - .15 + sin(2.4 * i) : -6.776 + .232 * (i - 6)
    const z = i < 6 ? canZ + .956 * cos(i * 2.4) * Math.sign(i) : 14.373 - .16 * (i - 6) + .117 * rand()
    const start = i < 6 ? 18.436 + i * .017 : i < 9 ? 20.819 + .074 * (i - 6) : 21.134 + .011 * (i - 9)
    return { start, full: frame([x, floor + .003, z], i * 2.4, r) }
  })
  const contour: XY[] = sequence(52, j => {
    const a = tau * j / 52, d = 1 + .16 * sin(5 * a) + .075 * cos(11 * a)
    return [1.09 * d * sin(a), d * cos(a)]
  })
  const casts = pools.map(it => it.full)
  draw(damp, 'Thin, blue water on sandstone', m => m.face(dye(0xffffff), zero, contour), casts)
  draw(damp, 'Glints along the wet edge', m => {
    for (const k of [3, 19, 36]) m.tube(dye(0xeef5e1),
      contour.slice(k, k + 5).map(([x, z]) => [x, .003, z]), .008, 5)
  }, casts)
  const [film, glints] = damp.children as InstancedMesh[]
  film.material = glaze
  film.castShadow = false
  film.computeBoundingSphere()
  glints.computeBoundingSphere()
  const scale = new Vector3(), size = casts[0].clone()
  return (p: number) => {
    let count = 0
    for (const { full, start } of pools) {
      const v = ease(p, start, start + .053)
      if (!v) continue
      size.copy(full).scale(scale.setScalar(v))
      film.setMatrixAt(count, size)
      glints.setMatrixAt(count++, size)
    }
    damp.visible = count > 0
    glints.count = film.count = count
    glints.instanceMatrix.needsUpdate = film.instanceMatrix.needsUpdate = true
  }
}

export function wateringCan(s: Stage, active: boolean) {
  const g = arrangement(s, 'The zinc watering-can', canX, canZ, 1.26, 1.26, yaw)
  s.block(canX - .78, canZ + .175, .33, .24)
  s.block(canX + .975, canZ - .206, 1.022, .462)
  draw(g, 'Riveted can, high bail and perforated rose', body)
  const liquid = group(s.live, canX, floor, canZ, yaw)
  const ripple = surface(liquid), splash = active && spray(liquid), puddle = spill(s)
  return (p: number) => {
    ripple(p)
    if (splash) splash(p)
    puddle(p)
  }
}
