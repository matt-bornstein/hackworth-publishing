import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  BufferAttribute, BufferGeometry, DataTexture, LinearMipmapLinearFilter, Mesh, MeshPhysicalMaterial,
  PerspectiveCamera, Raycaster, Scene, SkinnedMesh, Vector3, type Group,
} from 'three'
import { makeActor, updateCastDetail, type Actor, type Pose } from '../src/cast'
import { measure } from '../src/cast/fitting/scalp'
import { animateCompany, company, type CompanyRole } from '../src/cast/peter-pan/company'
import { portraitFor } from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { localStage } from './stage-environment'

const boys = ['tootles', 'nibs', 'slightly', 'curly', 'twin1', 'twin2'] as const
const cast = [
  'lily', 'panther', 'leanWolf', 'scout', 'sentinel', 'bill', 'cecco', 'starkey', 'starkeyBare', 'cookson',
  'skylights', 'noodler', 'mullins', 'alf', 'scourie', 'turley', 'foggerty', 'teynte', 'giant', 'liza', 'lizaPudding',
  ...boys.flatMap(boy => [boy, `${boy}Night`, `${boy}Sailor`, `${boy}School`, `${boy}Grown`]),
]
const marker = { steps: .29, stroke: .35, snap: true }
const weather = { phase: 3.13, damp: .19, flight: 0, smile: .16, grief: .11, flush: .23, pupil: 2.4, swing: .48, wind: .43, tears: .13 }
const v = () => new Vector3()
const range = (values: number[]) => `${Math.min(...values)}–${Math.max(...values)}`

function part(root: Group, name: string) {
  const m = root.getObjectByName(name)
  assert.ok(m instanceof SkinnedMesh && m.material instanceof MeshPhysicalMaterial, `${root.name}: missing ${name}`)
  return m as SkinnedMesh<BufferGeometry, MeshPhysicalMaterial>
}

function bind(m: SkinnedMesh, name: string) {
  const { bones, boneInverses } = m.skeleton
  return v().setFromMatrixPosition(boneInverses[bones.findIndex(b => b.name === name)]).negate()
}

function pose(a: Actor, action: Pose) {
  a.act(action, 1.246, 1, marker)
  animateCompany(a, weather)
  a.root.updateMatrixWorld(true)
}

// Compare the actual front, back and side intersections relative to
// anatomical landmarks. No hats, hair, sleeves, accessories or pivot scale.
function outline(m: SkinnedMesh, head: boolean) {
  const { index, attributes: { position: p, skinIndex: ids, color } } = m.geometry
  const hip = bind(m, 'hips').y, eye = bind(m, 'eyeL').y, neck = bind(m, 'neck').y
  const heights = head ? [-.081, -.062, -.045, -.026, -.003, .023, .043, .061].map(y => eye + y)
    : [.156, .211, .275, .364, .52, .635, .732, .8].map(y => hip + y * (neck - hip))
  const use = Array.from({ length: p.count }, (_, i) => {
    const bone = m.skeleton.bones[ids.getX(i)].name
    return head ? bone === 'head' && color.getW(i) < .95 : /^(hips|waist|chest|neck)$/.test(bone)
  })
  const result = heights.map(() => [0, 0, 0])
  const edges = index!.array
  for (let i = 0; i < edges.length; i++) {
    const a = edges[i], b = edges[i + (i % 3 === 2 ? -2 : 1)]
    if (!use[a] || !use[b]) continue
    const y = p.getY(a), d = p.getY(b) - y
    if (d <= 0) continue
    for (const [j, h] of heights.entries()) {
      const t = (h - y) / d
      if (t < 0 || t > 1) continue
      const row = result[j]
      const x = Math.abs(p.getX(a) * (1 - t) + p.getX(b) * t)
      const z = p.getZ(a) * (1 - t) + p.getZ(b) * t
      row[0] = Math.max(row[0], x)
      row[1] = Math.max(row[1], z)
      row[2] = Math.min(row[2], z)
    }
  }
  assert.ok(result.every(row => row[0] > 0 && row[1] > 0), `${m.parent!.name}: incomplete outline`)
  return result.flat()
}

function compare(cuts: Map<string, number[]>, cutoff: number) {
  const short: string[] = []
  let best = Infinity, closest = ''
  for (const [key, a] of cuts) for (const [other, b] of cuts) {
    if (key >= other) continue
    const rms = Math.sqrt(a.reduce((s, x, i) => s + (x - b[i]) ** 2, 0) / a.length) * 1000
    if (rms < best) { best = rms; closest = `${key}, ${other}` }
    if (rms < cutoff) short.push(`${key}, ${other}: ${rms.toFixed(3)}`)
  }
  return { short, report: `${best.toFixed(2)} mm (${closest})` }
}

function buffers(m: Mesh, face: SkinnedMesh) {
  const { attributes: a, index, morphAttributes } = m.geometry
  const count = a.position.count
  assert.ok(index?.array instanceof Uint16Array && index.count && count < 65535, m.name)
  assert.ok(!Array.isArray(m.material) && m.receiveShadow && (m.castShadow || m.material.transparent), m.name)
  assert.equal(a.uv.count, count)
  for (const p of [a.position, ...morphAttributes.position ?? []]) {
    const stream = p.array
    assert.equal(p.count, count)
    for (let i = 0; i < stream.length; i++) if (!Number.isFinite(stream[i])) assert.fail(`${m.name} nonfinite ${i}`)
  }
  const n = a.normal.array
  for (let j = 0; j < index.array.length; j++) {
    const i = index.array[j]
    if (i >= count || !(n[4 * i] || n[4 * i + 1] || n[4 * i + 2])) assert.fail(`${m.name}: invalid normal ${i}`)
  }
  if (m instanceof SkinnedMesh) {
    assert.equal(m.skeleton, face.skeleton)
    const w = a.skinWeight.array, joints = a.skinIndex.array
    for (let i = 0; i < w.length; i += 4) {
      if (w[i] + w[i + 1] + w[i + 2] + w[i + 3] !== 255) assert.fail(`${m.name}: unweighted vertex`)
      if (Math.max(joints[i], joints[i + 1], joints[i + 2], joints[i + 3]) >= 54) assert.fail(`${m.name}: invalid joint`)
    }
    if (m.userData.followsFace) {
      assert.equal(m.morphTargetInfluences, face.morphTargetInfluences)
      assert.deepEqual(m.morphTargetDictionary, face.morphTargetDictionary)
    }
    if (m.morphTargetInfluences) assert.equal(m.morphTargetInfluences.length, morphAttributes.position!.length, m.name)
  }
}

function scalp(face: SkinnedMesh, hair: SkinnedMesh) {
  const centre = bind(face, 'eyeL').lerp(bind(face, 'eyeR'), .5).setZ(bind(face, 'head').z)
  const distance = measure(face.geometry, centre), p = v()
  const { roots, hairline } = hair.geometry.userData
  assert.ok(roots.length >= 220 && hairline.length >= 200)
  for (const i of [...roots, ...hairline]) {
    p.fromBufferAttribute(hair.geometry.attributes.position, i).sub(centre)
    const length = p.length(), depth = distance(p.normalize()) - length
    if (depth <= .0001 || depth >= .001) assert.fail(`floating root ${i}: ${depth}`)
  }
}

// Avoid resolving the same animated vertex for every adjoining triangle.
function poseOnce(mesh: SkinnedMesh) {
  const n = mesh.geometry.attributes.position.count, p = v()
  const points = new BufferAttribute(new Float32Array(n * 3), 3)
  for (let i = 0; i < n; i++) {
    mesh.getVertexPosition(i, p)
    points.setXYZ(i, p.x, p.y, p.z)
  }
  const geo = new BufferGeometry().setIndex(mesh.geometry.index).setAttribute('position', points)
  const fixed = new Mesh(geo, mesh.material)
  fixed.matrixWorld.copy(mesh.matrixWorld)
  return fixed
}

function sight(root: Group) {
  const face = part(root, 'Face'), eyes = part(root, 'Eyes'), hair = poseOnce(part(root, 'Hair'))
  const index = face.morphTargetDictionary!.blink, weights = face.morphTargetInfluences!
  weights[index] = 0
  const lashes = poseOnce(part(root, 'Lash fibres')), film = poseOnce(part(root, 'Lower tear film'))
  const open = poseOnce(face)
  weights[index] = 1
  const closed = poseOnce(face)
  weights[index] = 0
  const forward = v().set(0, 0, 1).transformDirection(root.getObjectByName('head')!.matrixWorld)
  for (const side of ['eyeL', 'eyeR']) {
    const origin = root.getObjectByName(side)!.getWorldPosition(v()).addScaledVector(forward, .23)
    const ray = new Raycaster(origin, forward.clone().negate(), 0, .26)
    const pupil = ray.intersectObject(eyes, false)[0]
    assert.ok(pupil, `misplaced ${side}`)
    ray.far = pupil.distance
    for (const m of [open, hair, lashes, film]) assert.equal(ray.intersectObject(m, false).length, 0, `buried ${side}`)
    assert.ok(ray.intersectObject(closed, false).some(h => face.geometry.attributes.color.getW(h.face!.a) < .95),
      `exposed ${side} on blink`)
  }
}

function soles(m: SkinnedMesh, rest: boolean) {
  const { position, skinIndex } = m.geometry.attributes
  const p = v(), feet = new Set<string>(), z = bind(m, 'footL').z
  let low = Infinity
  for (let i = 0; i < position.count; i++) {
    m.getVertexPosition(i, p)
    low = Math.min(low, p.y)
    const d = position.getZ(i) - z
    if (p.y < .002 && (d < 0 || d > .111)) feet.add(`${skinIndex.getX(i)}:${d > 0}`)
  }
  if (rest) assert.equal(feet.size, 4, 'unplanted heel or ball')
  assert.ok(low > -.006, `shoe below ground ${low}`)
}

test('Barrie · every supporting portrait, costume and age, including the real near-detail swap', async t => {
  localStage(t)
  const previous = globalThis.Worker, errors: string[] = [], failures: string[] = []
  let jobs = 0, maxVertices = 0
  class Detail {
    onmessage?: (e: { data: Surface[] }) => void
    postMessage(input: Surface[]) {
      jobs++
      try { this.onmessage!({ data: input.map(refine) }) } catch (error) { errors.push(String(error)); throw error }
    }
    terminate() {}
  }
  Object.assign(globalThis, { Worker: Detail })
  t.after(() => Object.assign(globalThis, { Worker: previous }))
  const camera = new PerspectiveCamera(59, 1.6, .04, 220), scene = new Scene()
  const heads = new Map<string, number[]>(), bodies = new Map<string, number[]>()
  const identities = new Map<string, ArrayLike<number>>()
  const coarse: number[] = [], fine: number[] = []
  assert.deepEqual(Object.keys(company).sort(), cast.sort())
  assert.equal(new Set(Object.values(company).map(entry => entry.role)).size, 51)
  for (const key of Object.keys(company) as CompanyRole[]) {
    const { role, scale } = company[key], spec = portraitFor(role)
    const id = key.replace(/(?:School|Night|Sailor|Grown|Pudding|Bare)$/, '')
    assert.ok(role.startsWith(`peter-pan:${id}:`))
    const a = await makeActor(role), { root } = a
    try {
      scene.add(root)
      pose(a, 'idle')
      const face = part(root, 'Face'), hair = part(root, 'Hair'), cloth = part(root, 'Fabric')
      assert.equal(root.userData.appearance, role)
      assert.equal(face.skeleton.bones.length, 54)
      assert.ok(face.skeleton.boneInverses.every(m => m.elements.every((x, i) =>
        (i >= 12 && i <= 14) || x === Number(i % 5 === 0))))
      assert.deepEqual(Object.keys(face.morphTargetDictionary!), ['blink', 'speak', 'round', 'smile', 'brow', 'grief'])
      assert.deepEqual(Object.keys(cloth.morphTargetDictionary!).slice(0, 2), ['sit', 'kneel'])
      assert.equal(face.material.color.getHex(), spec.study.pigment[0])
      assert.ok(cloth.material.normalMap && cloth.material.roughnessMap && hair.material.normalMap)
      for (const m of [cloth, hair, part(root, 'Eyes'), part(root, 'Brow fibres')]) {
        const map = m.material.map
        assert.ok(map instanceof DataTexture && map.generateMipmaps && map.minFilter === LinearMipmapLinearFilter)
      }
      const p = face.geometry.attributes.position
      let high = 0
      for (let i = 0; i < p.count; i++) high = Math.max(high, p.getY(i))
      assert.ok(Math.abs(scale * high - root.userData.stature) < .0001, 'stature')
      const life = key.endsWith('Grown') ? key : id
      if (identities.has(life)) assert.deepEqual(p.array, identities.get(life))
      else {
        identities.set(life, p.array.slice())
        heads.set(life, outline(face, true))
        bodies.set(life, outline(cloth, false))
        scalp(face, hair)
      }
      const layers: Mesh[] = []
      root.traverse(m => { if (m instanceof Mesh) layers.push(m) })
      const base = layers.map(m => m.geometry)
      const triangles = () => layers.reduce((sum, m) => sum + m.geometry.index!.count / 3, 0)
      coarse.push(triangles())
      for (const layer of layers) buffers(layer, face)
      sight(root)
      soles(part(root, 'Jewels'), true)
      const grip = a.leftHand.getWorldPosition(v())
      camera.position.set(0, 1.53, 2.1)
      updateCastDetail(camera, scene)
      updateCastDetail(camera, scene)
      assert.deepEqual(errors, [])
      assert.ok(a.leftHand.getWorldPosition(v()).distanceTo(grip) < 1e-7)
      fine.push(triangles())
      assert.ok(fine.at(-1)! > coarse.at(-1)! + 105000)
      for (const [i, layer] of layers.entries()) {
        if (layer.parent === root || layer.userData.refineAs) {
          assert.notEqual(layer.geometry, base[i], layer.name)
          buffers(layer, face)
        }
        maxVertices = Math.max(maxVertices, layer.geometry.attributes.position.count)
      }
      sight(root)
      for (const action of ['talk', 'sit', 'kneel', 'walk', 'crouch', 'run', 'dance'] as const) {
        pose(a, action)
        assert.ok(face.skeleton.bones.every(b => b.matrixWorld.elements.every(Number.isFinite)), action)
        assert.ok(face.morphTargetInfluences!.every(Number.isFinite))
        if (action === 'talk') assert.ok(face.morphTargetInfluences![1] > 0)
        assert.deepEqual(cloth.morphTargetInfluences!.slice(0, 2), [Number(action === 'sit'), Number(action === 'kneel')])
        if (action === 'sit' || action === 'kneel' || action === 'walk') soles(part(root, 'Jewels'), false)
      }
      const height = bind(face, 'armL').y - .186
      const left = new Vector3(.171, height, .34), right = new Vector3(-.16, height, .31)
      a.act('reach', 2.41, 1, { ...marker, left, right })
      animateCompany(a, weather)
      assert.ok(a.leftHand.getWorldPosition(v()).distanceTo(left) < .001)
      assert.ok(a.rightHand.getWorldPosition(v()).distanceTo(right) < .001)
      camera.position.z = 21
      updateCastDetail(camera, scene)
      assert.ok(layers.every((m, i) => m.geometry === base[i]))
    } catch (e) {
      failures.push(`${key}: ${e instanceof Error ? e.message.slice(0, 189) : e}`)
    } finally {
      a.dispose()
    }
  }
  const faces = compare(heads, 2), torsos = compare(bodies, 4)
  t.diagnostic(`${identities.size} fitted bodies; closest skull ${faces.report}; torso ${torsos.report}`)
  t.diagnostic(`${range(coarse)} → ${range(fine)} triangles; max part ${maxVertices} vertices`)
  assert.deepEqual({ failures, face: faces.short, torso: torsos.short }, { failures: [], face: [], torso: [] })
  assert.equal(jobs, 51)
  assert.equal(identities.size, 31)
})
