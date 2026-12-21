import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import type { Stage } from '../stage'
import { batch, contact, group, half, material, mesh, PI, put, random, texture } from '../workshop'

type Casting = 'Armillary' | 'Basin' | 'Bench' | 'Boater' | 'Case' | 'Escallop' | 'Swan' | 'Trunk'
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
let library: Promise<T.Group> | undefined

// The GLB is an offline Blender library, not an entire set. Keep its authored
// scale matrix (including meshopt dequantization) below the placement pivot.
function cast(s: Stage, parent: T.Object3D, name: Casting, x = 0, y = 0, z = 0, yaw = 0, count = 1) {
  const base = group(parent, x, y, z, yaw)
  base.name = name
  library ??= loader.loadAsync('/scene/grounds.glb').then(asset => {
    asset.scene.updateMatrixWorld()
    return asset.scene
  }).catch(error => {
    library = undefined
    throw error
  })
  s.cast.push(library.then(models => {
    const model = models.getObjectByName(name)!
    model.traverse(part => {
      if (!(part instanceof T.Mesh)) return
      const copies = new T.InstancedMesh(part.geometry, part.material, count)
      for (let i = 0; i < count; i++) {
        const transform = new T.Matrix4().makeRotationY(i * PI * 2 / count)
        copies.setMatrixAt(i, transform.multiply(part.matrixWorld))
      }
      copies.castShadow = copies.receiveShadow = true
      copies.name = `${name} · ${part.material.name}`
      base.add(copies)
    })
  }))
  return base
}

export function bench(s: Stage, x: number, z: number, yaw: number, block = true) {
  const seat = cast(s, s.fixed, 'Bench', x, .01, z, yaw)
  contact(seat, 0, .01, 0, 2.88, 1.32)
  if (block) {
    const a = Math.abs(Math.sin(yaw)), b = Math.abs(Math.cos(yaw))
    s.block(x, z, a * .68 + b * 1.78, b * .68 + a * 1.78)
  }
  return seat
}

export function sundial(s: Stage, x: number, z: number) {
  const dial = cast(s, s.fixed, 'Armillary', x, 0, z, -.53)
  contact(dial, 0, .019, 0, 1.68, 1.68)
  s.block(x, z, 1.12, 1.12)
}

export function luggage(s: Stage, x: number, z: number, yaw: number) {
  const trunk = cast(s, s.fixed, 'Trunk', x, .013, z, yaw)
  cast(s, trunk, 'Case', .044, .559, .018, -.12)
  cast(s, trunk, 'Boater', -.031, .753, -.012, .17)
  contact(trunk, 0, .01, 0, 1.78, 1.12)
  s.block(x, z, 1.05, .68)
}

export function travelCase(s: Stage) {
  const grip = new T.Group()
  // The same case lies flat on the trunk but hangs by its handle on the train.
  cast(s, grip, 'Case', .09, -.26).rotation.set(-half, half, 0, 'YXZ')
  return grip
}

function spray(s: Stage, fountain: T.Group, size: number) {
  const g = group(fountain)
  const water = material('fountain jets', () => new T.MeshStandardMaterial({
    color: 0xb8dce6, metalness: .48, roughness: .16, envMapIntensity: 1.53,
    transparent: true, opacity: .64, depthWrite: false, side: T.DoubleSide,
  }))
  const streams: T.QuadraticBezierCurve3[] = []
  function jets(count: number, angle: number, r: number, y: number, endR: number, endY: number, height: number, girth: number) {
    for (let i = 0; i < count; i++) {
      const a = i * PI * 2 / count + angle
      const at = (radius: number, h: number) => new T.Vector3(radius * Math.cos(a), h, radius * Math.sin(a))
      const line = new T.QuadraticBezierCurve3(at(r, y), at((r+endR)*.5, y + height), at(endR, endY))
      streams.push(line)
      const stream = mesh(g, new T.TubeGeometry(line, 24, girth, 7, false), water, 0, 0, 0)
      stream.castShadow = false
    }
  }
  jets(3, 0, .929, 1.559, 1.56, .473, -.09, .013)
  jets(16, PI/16, .933, 2.01, 1.238, .475, .035, .009)
  jets(16, PI/16, .508, 2.52, .744, 2.02, .052, .006)
  jets(8, 0, 0, 2.916, .357, 2.525, .581, .008)
  batch(g)

  const rng = random(4832)
  const max = streams.length * 11
  const drops = new T.InstancedMesh(new T.IcosahedronGeometry(1), new T.MeshBasicMaterial({
    color: new T.Color(1.36, 1.58, 1.74), transparent: true, depthWrite: false, opacity: .54,
  }), max)
  const dummy = new T.Object3D()
  drops.frustumCulled = false
  const seeds = Array.from({ length: max }, () => [rng(), rng() * PI * 2, rng()])
  const ripples = texture('water', true).clone()
  const pool = new T.MeshStandardMaterial({
    color: 0x548381, roughness: .129, metalness: .56, normalMap: ripples,
    normalScale: new T.Vector2(.34, .34), envMapIntensity: 1.79,
  })
  for (const [r, h] of [[1.808, .475], [.903, 2.025], [.483, 2.53]]) {
    mesh(fountain, new T.CircleGeometry(r, 96), pool, 0, h, 0).rotation.x = -half
  }
  g.add(drops)
  s.ticks.push(t => {
    ripples.offset.set(.066 * t, .014 * t)
    for (let i = 0; i < max; i++) {
      const [phase, a, spread] = seeds[i]
      const line = streams[i % streams.length]
      const u = (phase + t * (1.144 + .53 * spread)) % 1
      const splash = u > .65
      const f = splash ? (u - .65) / .35 : u / .65
      line.getPoint(splash ? 1 : f, dummy.position)
      const r = splash ? f * (.137 + spread * .082) : .019 * f
      dummy.position.x += r * Math.cos(a)
      dummy.position.z += r * Math.sin(a)
      if (splash) dummy.position.y += f * (1 - f) * (.29 + spread * .81)
      dummy.scale.set(.007, splash ? .009 : .023, .007).multiplyScalar(.62 + spread * .81)
      dummy.updateMatrix()
      drops.setMatrixAt(i, dummy.matrix)
    }
    drops.instanceMatrix.needsUpdate = true
  })
  if (s.late) {
    const lamp = new T.PointLight(0xffcd7f, 4 * size * size, 4.6 * size)
    put(fountain, lamp, 0, 2.21, .475)
  }
}

/** The drinking swans sit over an inlaid stone apron. Radii for all jets
 * and the three water surfaces match the levels in art/grounds.py. */
export function fountain(s: Stage, x: number, z: number, scale: number, running = true) {
  const basin = group(s.fixed, x, 0, z)
  basin.scale.setScalar(scale)
  cast(s, basin, 'Basin')
  cast(s, basin, 'Swan', 0, 0, 0, 0, 3)
  cast(s, basin, 'Escallop', 0, 0, 0, 0, 24)
  contact(basin, 0, .016, 0, 6.96, 6.96)
  if (running) {
    const sprayRig = group(s.live, x, 0, z)
    sprayRig.scale.setScalar(scale)
    spray(s, sprayRig, scale)
  }
  s.block(x, z, 4.21 * scale, 4.21 * scale)
  return basin
}
