import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createHash } from 'node:crypto'
import {
  BufferAttribute, BufferGeometry, DataTexture, Mesh, PerspectiveCamera, Raycaster, Scene,
  SkinnedMesh, Vector3, type Group, type MeshPhysicalMaterial,
} from 'three'
import { makeActor, updateCastDetail, type Actor, type Pose } from '../src/cast'
import { measure } from '../src/cast/fitting/scalp'
import '../src/cast/gatsby/production'
import { book } from '../src/cast/gatsby/sitting'
import { portraitFor } from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { localStage } from './stage-environment'

const block = { steps: .3, stroke: .33, snap: true }
const digest = (g: BufferGeometry) => createHash('sha256').update(g.attributes.position.array).digest('hex')
const poses: Pose[] = ['idle', 'walk', 'talk', 'sit', 'sitTalk', 'read', 'kneel', 'drive', 'reach', 'piano']

function part(root: Group, name: string): SkinnedMesh<BufferGeometry, MeshPhysicalMaterial> {
  const o = root.getObjectByName(name)
  assert.ok(o instanceof SkinnedMesh, `${root.name} missing ${name}`)
  return o
}

function at(face: SkinnedMesh, joint: string) {
  const { bones, boneInverses } = face.skeleton
  return new Vector3().setFromMatrixPosition(boneInverses[bones.findIndex(b => b.name === joint)]).negate()
}

function attached(face: SkinnedMesh, hair: SkinnedMesh, name: string) {
  const center = at(face, 'eyeL').lerp(at(face, 'eyeR'), .5)
  center.z = at(face, 'head').z
  const { hairline, roots } = hair.geometry.userData
  assert.ok(hairline.length > 150 && roots.length > 150)
  const scalp = measure(face.geometry, center)
  const p = new Vector3()
  for (const i of [...hairline, ...roots]) {
    p.fromBufferAttribute(hair.geometry.attributes.position, i).sub(center)
    const r = p.length(), depth = scalp(p.normalize()) - r
    if (depth < .0001 || depth > .001) assert.fail(`${name} root ${i} at ${depth * 1000}mm`)
  }
}

// Pose each vertex once, not six times for every adjoining triangle and
// again for the opposite eye. Keep the actual index and world transform.
function posed(mesh: SkinnedMesh) {
  const n = mesh.geometry.attributes.position.count, p = new Vector3()
  const vertices = new BufferAttribute(new Float32Array(n * 3), 3)
  for (let i = 0; i < n; i++) {
    mesh.getVertexPosition(i, p)
    vertices.setXYZ(i, p.x, p.y, p.z)
  }
  const surface = new BufferGeometry().setIndex(mesh.geometry.index).setAttribute('position', vertices)
  const out = new Mesh(surface, mesh.material)
  out.matrixWorld.copy(mesh.matrixWorld)
  return out
}

function eyes(actor: Actor) {
  const { root } = actor, face = part(root, 'Face'), eyes = part(root, 'Eyes')
  const blink = face.morphTargetDictionary!.blink, values = face.morphTargetInfluences!
  const hair = root.getObjectByName('Hair') ? posed(part(root, 'Hair')) : undefined
  values[blink] = 0
  const open = posed(face)
  values[blink] = 1
  const closed = posed(face)
  values[blink] = 0
  const gaze = new Vector3(0, 0, 1).transformDirection(root.getObjectByName('head')!.matrixWorld)
  for (const side of ['eyeL', 'eyeR']) {
    const point = root.getObjectByName(side)!.getWorldPosition(new Vector3())
    const ray = new Raycaster(point.addScaledVector(gaze, .26), gaze.clone().negate(), 0, .29)
    const label = `${root.name} ${side}`
    const eye = ray.intersectObject(eyes, false)[0]
    assert.ok(eye, `${label} eye off pivot`)
    ray.far = eye.distance
    const covered = (surface: Mesh) => ray.intersectObject(surface, false)
      .some(hit => face.geometry.attributes.color.getW(hit.face!.a) < .95)
    assert.ok(!covered(open), `${label} eye buried`)
    if (hair) assert.equal(ray.intersectObject(hair, false).length, 0, `${label} under hair`)
    assert.ok(covered(closed), `${label} does not close`)
  }
}

function planted(actor: Actor) {
  const shoes = part(actor.root, 'Jewels')
  const { skinIndex, position } = shoes.geometry.attributes
  const floor = [Infinity, Infinity], p = new Vector3()
  for (let i = 0; i < position.count; i++) {
    const y = shoes.getVertexPosition(i, p).y
    const k = shoes.skeleton.bones[skinIndex.getX(i)].name === 'footL' ? 0 : 1
    floor[k] = Math.min(floor[k], y)
  }
  assert.ok(floor.every(y => Math.abs(y) < .005), `shoe contact: ${floor}`)
}

// Compare actual intersections of the triangles with horizontal planes:
// frontal and profile half-widths, without the hair, hat, arms or scale.
function outline(mesh: SkinnedMesh, bands: number[], include: (i: number) => boolean) {
  const { index, attributes: { position } } = mesh.geometry
  const keep = Uint8Array.from({ length: position.count }, (_, i) => +include(i))
  const samples = bands.map(() => [0, 0, 0])
  const indices = index!.array
  for (let k = 0; k < indices.length; k++) {
    const a = indices[k], b = indices[k % 3 === 2 ? k - 2 : k + 1]
    if (!keep[a] || !keep[b]) continue
    const y = position.getY(a), dy = position.getY(b) - y
    if (dy <= 0) continue
    for (let i = 0; i < bands.length; i++) {
      const t = (bands[i] - y) / dy
      if (t < 0 || t > 1) continue
      const x = Math.abs(position.getX(a) * (1 - t) + t * position.getX(b))
      const z = position.getZ(a) * (1 - t) + t * position.getZ(b)
      const band = samples[i]
      band[0] = Math.max(band[0], x)
      band[1] = Math.max(band[1], z)
      band[2] = Math.min(band[2], z)
    }
  }
  assert.ok(samples.every(([x, z]) => x > 0 && z > 0), `${mesh.name}: incomplete section`)
  return samples.flat()
}

function nearest(samples: Map<string, number[]>, threshold: number) {
  let min = Infinity, names = ''
  const close: string[] = []
  for (const [a, p] of samples) for (const [b, q] of samples) {
    if (a >= b) continue
    const rms = Math.sqrt(p.reduce((sum, n, i) => sum + (n - q[i]) ** 2, 0) / p.length)
    if (rms < min) { min = rms; names = `${a} & ${b}` }
    if (rms <= threshold) close.push(`${a} and ${b}: ${(rms * 1000).toFixed(2)}mm`)
  }
  return { close, label: `${(1000 * min).toFixed(2)}mm (${names})` }
}

function buffers(mesh: Mesh, name: string) {
  const { attributes: a, index, morphAttributes } = mesh.geometry
  const label = `${name} · ${mesh.name}`, n = a.position.count
  assert.ok(mesh.castShadow && mesh.receiveShadow && index?.array instanceof Uint16Array, label)
  assert.ok(n > 0 && n < 65535 && index.count > 0, label)
  for (const attr of [a.position, ...morphAttributes.position ?? []]) {
    assert.equal(attr.count, n, label)
    const data = attr.array
    for (let i = 0; i < data.length; i++) if (!Number.isFinite(data[i])) assert.fail(`${label} value ${i}`)
  }
  for (const attr of Object.values(a)) assert.equal(attr.count, n, label)
  const w = a.skinWeight.array, normal = a.normal.array, joints = a.skinIndex.array
  for (let i = 0; i < w.length; i += 4) {
    if (Math.max(joints[i], joints[i + 1], joints[i + 2], joints[i + 3]) >= 54) assert.fail(`${label}: bad joint`)
    if (w[i] + w[i + 1] + w[i + 2] + w[i + 3] !== 255) assert.fail(`${label}: invalid weights at ${i / 4}`)
  }
  for (const i of index.array) {
    if (i >= n || !(normal[i * 4] || normal[i * 4 + 1] || normal[i * 4 + 2])) assert.fail(`${label}: bad normal ${i}`)
  }
}

test('Gatsby · tailored rigs, fitted scalps, facial movement and detail exchange for every cut', async t => {
  localStage(t)
  const original = globalThis.Worker
  const errors: unknown[] = []
  class InlineWorker {
    onmessage?: (event: { data: Surface[] }) => void
    postMessage(input: Surface[]) {
      try { this.onmessage?.({ data: input.map(refine) }) }
      catch (error) { errors.push(error); throw error }
    }
    terminate() {}
  }
  Object.assign(globalThis, { Worker: InlineWorker })
  t.after(() => Object.assign(globalThis, { Worker: original }))
  const scene = new Scene(), camera = new PerspectiveCamera(59, 1.6, .04, 420)
  camera.position.set(0, 1.33, 3.5)
  const heads = new Map<string, number[]>(), builds = new Map<string, number[]>()
  const base: number[] = [], near: number[] = [], failures: string[] = []
  for (const { role, id } of book) {
    const actor = await makeActor(role), { root } = actor
    try {
      scene.add(root)
      const face = part(root, 'Face'), fabric = part(root, 'Fabric')
      const skeleton = face.skeleton
      assert.equal(root.name, role)
      assert.equal(skeleton.bones.length, 54)
      assert.deepEqual(Object.keys(face.morphTargetDictionary!), ['blink', 'speak', 'round', 'smile', 'brow', 'grief'])
      assert.deepEqual(Object.keys(fabric.morphTargetDictionary!), ['sit', 'kneel'])
      assert.ok(part(root, 'Eyes').material.map instanceof DataTexture)
      if (portraitFor(role).hair) attached(face, part(root, 'Hair'), role)
      else assert.ok(!root.getObjectByName('Hair'))
      if (!heads.has(id)) {
        const eye = at(face, 'eyeL').y, waist = at(face, 'waist').y, shoulder = at(face, 'armL').y
        heads.set(id, outline(face, [-.085, -.067, -.041, -.025, -.008, .014, .037, .054, .077].map(h => h + eye),
          i => face.geometry.attributes.color.getW(i) < .95 && Math.abs(face.geometry.attributes.position.getX(i)) < .156))
        builds.set(id, outline(fabric, [.05, .23, .47, .68, .86, .99].map(t => waist + (shoulder - waist) * t),
          i => /^(hips|waist|chest|neck|collar[LR])$/.test(skeleton.bones[fabric.geometry.attributes.skinIndex.getX(i)].name)))
      }
      let count = 0
      root.traverse(o => {
        if (!(o instanceof Mesh)) return
        if (o instanceof SkinnedMesh) assert.equal(o.skeleton, skeleton)
        buffers(o, role)
        count += o.geometry.index!.count / 3
      })
      base.push(count)
      actor.act('idle', 0, 1, block)
      root.updateMatrixWorld(true)
      planted(actor)
      eyes(actor)
      const previous = face.geometry
      camera.position.z = 3.5
      updateCastDetail(camera, scene)
      updateCastDetail(camera, scene)
      assert.deepEqual(errors, [])
      assert.notEqual(face.geometry, previous, 'no close-up swap')
      assert.equal(face.skeleton, skeleton)
      eyes(actor)
      let high = 0
      root.traverse(o => {
        if (!(o instanceof Mesh)) return
        if (o.parent === root) buffers(o, role)
        high += o.geometry.index!.count / 3
      })
      near.push(high)
      assert.ok(high > count * 2, `${count} → ${high}`)
      for (const pose of poses) {
        actor.act(pose, 1.51, 1, block)
        root.updateMatrixWorld(true)
        assert.ok(skeleton.bones.every(b => b.matrixWorld.elements.every(Number.isFinite)))
        assert.ok(face.morphTargetInfluences!.every(Number.isFinite))
        if (pose === 'sit' || pose === 'kneel') {
          const i = fabric.morphTargetDictionary![pose]
          assert.equal(fabric.morphTargetInfluences![i], 1)
          assert.ok(fabric.geometry.morphAttributes.position![i].array.some(x => Math.abs(x) > .016))
        }
        if (pose === 'talk') assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.speak] > 0)
      }
      const left = new Vector3(.157, 1.179, .394), right = new Vector3(-.18, 1.196, .372)
      actor.act('reach', 2, 1, { ...block, left, right })
      root.updateMatrixWorld(true)
      assert.ok(actor.leftHand.getWorldPosition(new Vector3()).distanceTo(left) < .002, 'left grip')
      assert.ok(actor.rightHand.getWorldPosition(new Vector3()).distanceTo(right) < .002, 'right grip')
      camera.position.z = 35
      updateCastDetail(camera, scene)
      assert.equal(face.geometry, previous)
    } catch (e) {
      failures.push(`${role} ${String(e).slice(0, 175)}`)
    } finally {
      actor.dispose()
    }
  }
  const head = nearest(heads, .002), body = nearest(builds, .004)
  const range = (ns: number[]) => `${Math.min(...ns)}–${Math.max(...ns)}`
  t.diagnostic(`${heads.size} distinct skulls and builds; ${book.length} looks; closest head: ${head.label}, torso: ${body.label}`)
  t.diagnostic(`Triangles ${range(base)} → ${range(near)}`)
  assert.deepEqual(failures, [])
  assert.deepEqual({ heads: head.close, builds: body.close }, { heads: [], builds: [] })
})

test('Gatsby · layers never overwrite donor surfaces, inverse binds or another visit', async t => {
  localStage(t)
  const donor = await makeActor('gatsby')
  const face = part(donor.root, 'Face'), base = digest(face.geometry)
  const skeleton = face.skeleton.boneInverses.map(mat => mat.clone())
  const lookup = (look: string) => book.find(entry => entry.id === 'jay' && entry.look === look)!.role
  const [car, later, again] = await Promise.all([makeActor(lookup('caramel')), makeActor(lookup('plaza')),
    makeActor(lookup('caramel'))])
  const first = part(car.root, 'Face'), second = part(later.root, 'Face'), copy = part(again.root, 'Face')
  assert.notEqual(base, digest(first.geometry))
  assert.equal(digest(first.geometry), digest(second.geometry))
  assert.notEqual(digest(part(car.root, 'Fabric').geometry), digest(part(later.root, 'Fabric').geometry))
  assert.equal(copy.geometry, first.geometry)
  assert.notEqual(copy.skeleton, first.skeleton)
  assert.notEqual(copy.material, first.material)
  assert.notEqual(first.material.map, face.material.map)
  car.act('kneel', 2, 1, block)
  assert.equal(part(again.root, 'Fabric').morphTargetInfluences![1], 0)
  for (const actor of [car, later, again]) actor.dispose()
  assert.equal(base, digest(face.geometry))
  assert.ok(skeleton.every((m, i) => m.equals(face.skeleton.boneInverses[i])))
  donor.dispose()
})
