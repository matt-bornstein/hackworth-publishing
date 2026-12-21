import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, MeshPhysicalMaterial, PerspectiveCamera, Raycaster, Scene, SkinnedMesh, Triangle,
  Vector3, type BufferGeometry, type Object3D } from 'three'
import { makeActor, updateCastDetail, type Actor, type Pose } from '../src/cast'
import { measure } from '../src/cast/fitting/scalp'
import { finish, looks } from '../src/cast/peter-pan'
import { animateEnsemble, ensemble } from '../src/cast/peter-pan/ensemble'
import { portraitFor } from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { localStage } from './stage-environment'

type Person = keyof typeof ensemble
type Part = SkinnedMesh<BufferGeometry, MeshPhysicalMaterial>
const town = ['suitor', 'admirer', 'clerk', 'nurse', 'hostess', 'coachman', 'maid', 'porter',
  'bridegroom', 'schoolboy', 'lady', 'pupil', 'man', 'boy', 'girl', 'driver'] as const
const island = ['sailor', 'sailor2', 'guard', 'guard2', 'guard3', 'guard4'] as const
const people = [...town, ...island]
const children = new Set<Person>(['schoolboy', 'pupil', 'boy', 'girl'])
const hats: Partial<Record<Person, string>> = {
  admirer: 'Curled derby', coachman: 'Low beaver hat', man: 'Creased felt', lady: 'Tilted straw and violets',
  driver: 'Cloth driving cap', porter: 'Station cap', schoolboy: 'Six-panel cap', sailor2: 'Worsted watch cap',
}
const cue = { snap: true, steps: .38, stroke: .41 }
const state = { phase: 1.31, flight: 0, smile: .13, grief: 0, damp: 0, flush: .11, pupil: 2.51, swing: 0, wind: 0, tears: 0 }
const wet = { ...state, phase: 4.11, grief: .21, damp: .93, pupil: 3.11, flush: .73, wind: .86 }
const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)

function part(root: Object3D, name: string): Part {
  const m = root.getObjectByName(name)
  assert.ok(m instanceof SkinnedMesh && m.material instanceof MeshPhysicalMaterial, `${root.name}: ${name}`)
  return m
}

function bind(m: Part, key: string) {
  const { bones, boneInverses } = m.skeleton
  return v().setFromMatrixPosition(boneInverses[bones.findIndex(b => b.name === key)]).negate()
}

function pose(a: Actor, name: Pose, mood = state) {
  a.act(name, mood.phase, 1, cue)
  animateEnsemble(a, mood)
  a.root.updateMatrixWorld(true)
}

function buffers(m: Part, face: Part) {
  const { attributes: a, index, morphAttributes } = m.geometry
  const n = a.position.count
  assert.ok(n > 0 && n < 65535 && index?.array instanceof Uint16Array && index.count > 0, m.name)
  assert.ok(m.receiveShadow && (m.castShadow || m.name === 'Lower tear menisci'))
  assert.equal(m.skeleton, face.skeleton)
  for (const attribute of Object.values(a)) assert.equal(attribute.count, n)
  for (const p of [a.position, ...morphAttributes.position ?? []]) {
    assert.equal(p.count, n)
    assert.ok(p.array.every(Number.isFinite), m.name)
  }
  for (const i of index.array) {
    if (i >= n || !(a.normal.getX(i) || a.normal.getY(i) || a.normal.getZ(i))) assert.fail(`${m.name}: normal ${i}`)
  }
  const w = a.skinWeight.array, joints = a.skinIndex.array
  for (let i = 0; i < w.length; i += 4) {
    if (w[i] + w[i + 1] + w[i + 2] + w[i + 3] !== 255) assert.fail(`${m.name}: weight ${i / 4}`)
    if (Math.max(joints[i], joints[i + 1], joints[i + 2], joints[i + 3]) >= 54) assert.fail(`${m.name}: joint ${i / 4}`)
  }
}

// Slice Face at offsets from the optical plane. For Fabric, stop at the
// first UV restart: the very first chart is the underlying torso panel,
// before any sleeves, pockets, tucks or decoration. Never use world scale.
function contour(m: Part) {
  const skull = m.name === 'Face'
  const { index, attributes: { position: p, uv, color, skinIndex } } = m.geometry
  const levels = skull ? [-.078, -.061, -.042, -.023, -.009, .016, .032, .054, .079].map(y => bind(m, 'eyeL').y + y) :
    [.081, .149, .213, .28, .353, .41].map(y => bind(m, 'hips').y + y)
  const samples = levels.map(() => [0, 0, 0])
  let end = 1
  if (!skull) while (end < uv.count && uv.getY(end - 1) <= uv.getY(end)) end++
  const use = Uint8Array.from({ length: p.count }, (_, i) => Number(skull ?
    color.getW(i) < .95 && m.skeleton.bones[skinIndex.getX(i)].name === 'head' : i < end))
  const ids = index!.array
  for (let i = 0; i < ids.length; i++) {
    const a = ids[i], b = ids[i % 3 === 2 ? i - 2 : i + 1]
    if (!(use[a] && use[b])) continue
    const y = p.getY(a), dy = p.getY(b) - y
    if (dy <= 0) continue
    levels.forEach((level, j) => {
      const u = (level - y) / dy
      if (u < 0 || u > 1) return
      const x = (1 - u) * p.getX(a) + u * p.getX(b), z = (1 - u) * p.getZ(a) + u * p.getZ(b)
      samples[j][0] = Math.max(samples[j][0], Math.abs(x))
      samples[j][1] = Math.max(samples[j][1], z)
      samples[j][2] = Math.min(samples[j][2], z)
    })
  }
  assert.ok(samples.every(([x, z]) => x > 0 && z > 0), `${m.name} sections: ${JSON.stringify(samples)}`)
  return samples.flat()
}

function separation(samples: Map<Person, number[]>, threshold: number) {
  let best = Infinity, pair = ''
  for (const [id, a] of samples) for (const [other, b] of samples) {
    if (id >= other) continue
    const mm = 1000 * Math.sqrt(a.reduce((sum, x, i) => sum + (x - b[i]) ** 2, 0) / a.length)
    if (mm < best) { best = mm; pair = `${id}/${other}` }
  }
  const result = `${best.toFixed(2)} mm (${pair})`
  assert.ok(best > threshold, result)
  return result
}

function head(actor: Actor, id: Person) {
  const root = actor.root, hair = part(root, 'Hair'), face = part(root, 'Face')
  const centre = bind(face, 'eyeL').lerp(bind(face, 'eyeR'), .5).setZ(bind(face, 'head').z)
  const skin = measure(face.geometry, centre)
  const { roots, hairline } = hair.geometry.userData
  assert.ok(roots.length > 200 && hairline.length >= 200)
  const depth = (m: Part, i: number) => {
    const d = v().fromBufferAttribute(m.geometry.attributes.position, i).sub(centre)
    const r = d.length()
    return skin(d.normalize()) - r
  }
  for (const i of [...hairline, ...roots]) {
    const h = depth(hair, i)
    assert.ok(h > .00006 && h < .0012, `${id} hair root ${i}: ${h} m`)
  }
  if (hats[id]) {
    const hat = part(root, hats[id])
    let band = 0
    for (let i = 0; i < 80; i++) {
      const h = depth(hat, i)
      assert.ok(h > 0 && h < .001, `${id} sweatband ${i}: ${h} m`)
      band = Math.max(band, hat.geometry.attributes.position.getY(i))
    }
    const crown = measure(hat.geometry, centre)
    for (const m of [hair, part(root, 'Crown and temple wisps')]) {
      const p = m.geometry.attributes.position
      for (let i = 0; i < p.count; i++) {
        if (p.getY(i) <= band + .002) continue
        const d = v().fromBufferAttribute(p, i).sub(centre)
        const r = d.length()
        if (crown(d.normalize()) <= r) assert.fail(`${id}: ${m.name} ${i} above the crown`)
      }
    }
  }
}

function blink(actor: Actor) {
  const { root } = actor, face = part(root, 'Face'), eyes = part(root, 'Eyes')
  const gaze = v(0, 0, 1).transformDirection(root.getObjectByName('head')!.matrixWorld)
  const key = face.morphTargetDictionary!.blink, weights = face.morphTargetInfluences!
  const old = weights[key]
  for (const name of ['eyeL', 'eyeR']) {
    const eye = root.getObjectByName(name)!.getWorldPosition(v())
    const ray = new Raycaster(eye.addScaledVector(gaze, .29), gaze.clone().negate(), 0, .312)
    const globe = ray.intersectObject(eyes, false)[0]
    assert.ok(globe, `${name} misses pupil`)
    ray.far = globe.distance
    for (const close of [0, 1]) {
      weights[key] = close
      const shut = ray.intersectObject(face, false).some(hit => face.geometry.attributes.color.getW(hit.face!.a) < .95)
      assert.equal(shut, !!close, `${root.name} ${name} blink ${close}`)
    }
    weights[key] = 0
    for (const name of ['Hair', 'Lash fibres']) assert.equal(ray.intersectObject(part(root, name), false).length, 0)
  }
  weights[key] = old
}

function feet(actor: Actor) {
  const shoe = part(actor.root, 'Jewels'), { position, skinIndex } = shoe.geometry.attributes
  const floor = [Infinity, Infinity], p = v()
  for (let i = 0; i < position.count; i++) {
    const j = Number(shoe.skeleton.bones[skinIndex.getX(i)].name === 'footL')
    floor[j] = Math.min(floor[j], shoe.getVertexPosition(i, p).y)
  }
  assert.ok(floor.every(y => Math.abs(y) < .004), `shoe contact ${floor}`)
}

// Take the middle of each 12 × 16 nail chart after finger closure. A
// rigid fitting that stayed put during a grip would clear the fingertip.
function nails(actor: Actor) {
  const hand = part(actor.root, 'Face'), plate = part(actor.root, 'Nail beds and cuticles')
  const tips = plate.geometry.attributes.skinIndex, skin = hand.geometry.attributes.skinIndex
  const ids = hand.geometry.index!.array, tri = new Triangle(), hit = v()
  const probes = new Map<number, { centre: Vector3, gap: number }>()
  for (let i = 0; i < tips.count; i++) {
    const bone = tips.getY(i)
    if (!probes.has(bone)) probes.set(bone, { centre: plate.getVertexPosition(i + 8 * 13 + 6, v()), gap: Infinity })
  }
  assert.equal(probes.size, 10)
  for (let i = 0; i < ids.length; i += 3) {
    const probe = probes.get(skin.getX(ids[i]))
    if (!probe) continue
    hand.getVertexPosition(ids[i], tri.a)
    hand.getVertexPosition(ids[i + 1], tri.b)
    hand.getVertexPosition(ids[i + 2], tri.c)
    tri.closestPointToPoint(probe.centre, hit)
    probe.gap = Math.min(probe.gap, probe.centre.distanceTo(hit))
  }
  for (const [bone, { gap }] of probes) {
    assert.ok(gap < .001, `${hand.skeleton.bones[bone].name}: ${gap * 1000} mm to nail`)
  }
}

test('Barrie · 22 ensemble studies keep fitted sockets, tailoring and expression through close-up swaps', async t => {
  localStage(t)
  assert.deepEqual(Object.keys(ensemble).sort(), [...people].sort())
  const original = globalThis.Worker, errors: unknown[] = []
  class InlineDetail {
    onmessage?: (event: { data: Surface[] }) => void
    postMessage(input: Surface[]) {
      try { this.onmessage?.({ data: input.map(refine) }) } catch (error) { errors.push(error); throw error }
    }
    terminate() {}
  }
  Object.assign(globalThis, { Worker: InlineDetail })
  t.after(() => Object.assign(globalThis, { Worker: original }))
  const scene = new Scene(), camera = new PerspectiveCamera(59, 1.6, .04, 220)
  const heads = new Map<Person, number[]>(), builds = new Map<Person, number[]>()
  const base: number[] = [], near: number[] = []
  const names = new Set<string>(), cuts = new Set<string>()
  for (const id of people) {
    await t.test(id, async () => {
      const { role, scale } = ensemble[id], spec = portraitFor(role)
      assert.equal(looks[id], ensemble[id])
      assert.equal(role, `peter-pan:ensemble:${id}`)
      assert.equal(spec.young, children.has(id))
      assert.equal(spec.study.pigment[2] < 18, children.has(id))
      assert.equal(1.72 * scale < 1.5, children.has(id))
      names.add(spec.name)
      const actor = await makeActor(role), { root } = actor
      try {
        scene.add(root)
        actor.act('idle', state.phase, 1, cue)
        finish(actor, id, { ...state, glow: 1 })
        root.updateMatrixWorld(true)
        const face = part(root, 'Face'), coat = part(root, 'Fabric'), joints = face.skeleton
        assert.equal(root.userData.appearance, role)
        assert.equal(joints.bones.length, 54)
        assert.deepEqual(Object.keys(face.morphTargetDictionary!), ['blink', 'speak', 'round', 'smile', 'brow', 'grief'])
        assert.deepEqual(Object.keys(coat.morphTargetDictionary!), ['sit', 'kneel', 'elbowL', 'elbowR', 'updraft'])
        const iris = part(root, 'Eyes').material.map
        assert.ok(iris instanceof DataTexture && iris.image.width === 1024)
        for (const name of ['Hair', 'Fabric', 'Trim', 'Jewels']) {
          const m = part(root, name).material
          assert.ok(m.map instanceof DataTexture && m.normalMap && m.roughnessMap && m.map.generateMipmaps, name)
        }
        cuts.add(coat.material.name)
        const layers: Part[] = []
        root.traverse(m => { if (m instanceof SkinnedMesh) layers.push(m) })
        const low = layers.map(m => m.geometry)
        const triangles = () => layers.reduce((sum, m) => sum + m.geometry.index!.count / 3, 0)
        for (const m of layers) {
          buffers(m, face)
          if (m.userData.followsFace) assert.equal(m.morphTargetInfluences, face.morphTargetInfluences)
          if (m.userData.support === 'coat') assert.equal(m.morphTargetInfluences, coat.morphTargetInfluences)
        }
        heads.set(id, contour(face))
        builds.set(id, contour(coat))
        head(actor, id)
        feet(actor)
        nails(actor)
        blink(actor)
        const grip = actor.rightHand.getWorldPosition(v())
        base.push(triangles())
        camera.position.set(0, 1.5, 1.8)
        updateCastDetail(camera, scene)
        updateCastDetail(camera, scene)
        assert.deepEqual(errors, [])
        assert.ok(triangles() > 1.55 * base.at(-1)!)
        near.push(triangles())
        assert.ok(actor.rightHand.getWorldPosition(v()).equals(grip))
        for (const [i, m] of layers.entries()) {
          if (m.parent !== root && !m.userData.refineAs) continue
          assert.notEqual(m.geometry, low[i])
          buffers(m, face)
        }
        blink(actor)
        for (const action of ['walk', 'sit', 'kneel', 'talk'] as const) {
          pose(actor, action, wet)
          assert.ok(joints.bones.every(b => b.matrixWorld.elements.every(Number.isFinite)))
          assert.ok(coat.morphTargetInfluences!.every(Number.isFinite))
          assert.equal(coat.morphTargetInfluences![0], Number(action === 'sit'))
          assert.equal(coat.morphTargetInfluences![1], Number(action === 'kneel'))
          const hat = root.getObjectByName('Visiting hat')
          if (hat) assert.equal(hat.visible, action !== 'sit')
        }
        assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.speak] > 0)
        const left = v(.192, 1.197, .347), right = v(-.146, 1.17, .382)
        actor.act('reach', 2, 1, { ...cue, left, right })
        root.updateMatrixWorld(true)
        nails(actor)
        assert.ok(actor.leftHand.getWorldPosition(v()).distanceTo(left) < .001)
        assert.ok(actor.rightHand.getWorldPosition(v()).distanceTo(right) < .001)
        pose(actor, 'idle')
        assert.ok(actor.rightHand.getWorldPosition(v()).equals(grip))
        assert.equal(coat.morphTargetInfluences![coat.morphTargetDictionary!.updraft], 0)
        camera.position.z = 35
        updateCastDetail(camera, scene)
        assert.ok(layers.every((m, i) => m.geometry === low[i]))
      } finally { actor.dispose() }
    })
  }
  const range = (samples: number[]) => `${Math.min(...samples)}–${Math.max(...samples)}`
  t.diagnostic(`Triangles ${range(base)} → ${range(near)}`)
  t.diagnostic(`Closest skull ${separation(heads, 2)}; closest torso ${separation(builds, 4)}`)
  assert.equal(names.size, people.length)
  assert.equal(cuts.size, people.length)
})

test('Barrie · doubling a deck hand leaves the other player and the donor dry and unposed', async t => {
  localStage(t)
  const { role } = ensemble.sailor
  const donor = await makeActor(portraitFor(role).donor)
  const original = part(donor.root, 'Face'), skin = original.geometry.attributes.position.array.slice()
  const inverses = original.skeleton.boneInverses.map(b => b.clone())
  const [a, b] = await Promise.all([makeActor(role), makeActor(role)])
  t.after(donor.dispose); t.after(a.dispose); t.after(b.dispose)
  pose(a, 'talk', wet); pose(b, 'idle')
  const first = part(a.root, 'Face'), other = part(b.root, 'Face')
  assert.equal(first.geometry, other.geometry)
  assert.notEqual(first.skeleton, other.skeleton)
  assert.notEqual(first.material, other.material)
  assert.notEqual(first.material.map, original.material.map)
  const beard = part(a.root, 'Clipped jaw and chin')
  assert.equal(beard.morphTargetInfluences, first.morphTargetInfluences)
  assert.notDeepEqual(beard.morphTargetInfluences, part(b.root, beard.name).morphTargetInfluences)
  const damp = part(a.root, 'Fabric').material, dry = part(b.root, 'Fabric').material
  assert.notEqual(damp, dry)
  assert.ok(damp.roughness < dry.roughness)
  pose(a, 'idle')
  assert.ok(damp.color.equals(dry.color))
  assert.equal(damp.roughness, dry.roughness)
  assert.deepEqual(first.morphTargetInfluences, other.morphTargetInfluences)
  assert.deepEqual(original.geometry.attributes.position.array, skin)
  assert.ok(original.skeleton.boneInverses.every((b, i) => b.equals(inverses[i])))
})
