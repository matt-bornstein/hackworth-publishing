import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import {
  DataTexture, DoubleSide, Mesh, MeshBasicMaterial, PerspectiveCamera, Raycaster, Scene, SkinnedMesh, Vector3,
  type BufferGeometry, type MeshPhysicalMaterial, type Object3D,
} from 'three'
import { makeActor, updateCastDetail, type Actor } from '../src/cast'
import { portraitFor, type PortraitRole } from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { appearance } from '../src/cast/time-machine/production'
import { company, sitter, studies, type Player, type Sitter } from '../src/cast/time-machine/studies'
import { settings, type Beat } from '../src/volumes/time-machine/story'
import { localStage } from './stage-environment'

const visits = settings.flat()
const visit = (beat: Beat) => visits.find(v => v.beat === beat)!
const point = () => new Vector3()
const mark = { steps: .29, stroke: .37, snap: true }
const digest = (g: BufferGeometry) => createHash('sha256').update(g.attributes.position.array).digest('hex')

function mesh(root: Object3D, name: string): SkinnedMesh<BufferGeometry, MeshPhysicalMaterial> {
  const m = root.getObjectByName(name)
  assert.ok(m instanceof SkinnedMesh, `${root.name}: missing ${name}`)
  return m
}

function bind(face: SkinnedMesh, key: string) {
  const { bones, boneInverses } = face.skeleton
  return point().setFromMatrixPosition(boneInverses[bones.findIndex(b => b.name === key)]).negate()
}

function inventory() {
  const keys = new Map<PortraitRole, Sitter>()
  const add = (beat: Beat, who: Player, variant = 0, hat = false, dye?: string) =>
    keys.set(appearance(visit(beat), who, variant, hat, dye), sitter(who, variant, beat === 'terrace'))
  for (const who of Object.keys(company) as Player[]) {
    const hat = ['cabman', 'porter', 'passenger', 'clerk'].includes(who)
    for (let i = 0; i < company[who][3]; i++) add(hat ? 'rail' : 'cube', who, i, hat)
  }
  add('terrace', 'eloi', 5)
  for (const v of visits) add(v.beat, 'traveller')
  for (const who of ['narrator', 'editor', 'doctor'] as const) add('cab', who, 0, true)
  add('lever', 'editor', 0, true)
  add('rail', 'scholar', 0, true)
  for (const beat of ['lever', 'promise', 'waiting', 'mallow'] as const) add(beat, 'narrator')
  for (const n of [1, 2, 3]) add('tracks', 'eloi', n, false, n === 3 ? '#fffbea' : '#ee8837')
  return keys
}

// Slice actual triangles at the same anatomical stations. Don't count
// hair, headwear, wrist positions, accessories or an actor's root scale.
function sections(m: SkinnedMesh, head: boolean) {
  const { attributes: a, index } = m.geometry
  const p = a.position, eye = bind(m, 'eyeL').y
  const hip = bind(m, 'hips').y, rise = bind(m, 'neck').y - hip
  // Start above the 62 mm hip/thigh allowance; exclude the sleeve caps.
  const levels = head ? [-.081, -.062, -.045, -.026, -.003, .023, .043, .061].map(d => eye + d)
    : [.156, .211, .275, .364, .52, .635, .732, .8].map(d => hip + rise * d)
  const out = levels.map(() => [0, 0, 0])
  const included = Array.from({ length: p.count }, (_, i) => {
    const name = m.skeleton.bones[a.skinIndex.getX(i)].name
    return head ? name === 'head' && a.color.getW(i) < .95 : /^(hips|waist|chest|neck)$/.test(name)
  })
  const ids = index!.array
  for (let n = 0; n < ids.length; n++) {
    const i = ids[n], j = ids[n + (n % 3 === 2 ? -2 : 1)]
    if (!included[i] || !included[j]) continue
    const y = p.getY(i), h = p.getY(j)
    for (let k = 0; k < levels.length; k++) {
      if (levels[k] < y || levels[k] >= h) continue
      const t = (levels[k] - y) / (h - y)
      const x = (1 - t) * p.getX(i) + t * p.getX(j)
      const z = (1 - t) * p.getZ(i) + t * p.getZ(j)
      out[k][0] = Math.max(out[k][0], Math.abs(x))
      out[k][1] = Math.max(out[k][1], z)
      out[k][2] = Math.min(out[k][2], z)
    }
  }
  assert.ok(out.every(([x, z]) => x > 0 && z > 0), `${m.parent!.name} ${m.name} empty slice: ${out}`)
  return out.flat()
}

function closest(contours: Map<Sitter, number[]>, threshold: number) {
  let minimum = Infinity, pair = ''
  for (const [a, u] of contours) for (const [b, w] of contours) {
    if (a >= b) continue
    const rms = 1000 * Math.sqrt(u.reduce((d, x, i) => d + (x - w[i]) ** 2, 0) / w.length)
    if (rms < minimum) { minimum = rms; pair = `${a} & ${b}` }
  }
  assert.ok(minimum > threshold, `${pair}: ${minimum} mm`)
  return `${minimum.toFixed(2)} mm (${pair})`
}

function valid(m: SkinnedMesh, key: string) {
  const { attributes: a, index, morphAttributes } = m.geometry
  const n = a.position.count, label = `${key} ${m.name}`
  assert.ok(n > 0 && n < 65535 && index?.array instanceof Uint16Array && index.array.every(i => i < n), label)
  assert.ok(a.position.array.every(Number.isFinite) && a.normal.array.length === n * 4, label)
  assert.ok(m.castShadow && m.receiveShadow && a.skinIndex.array.every(x => x < 54), label)
  for (const d of morphAttributes.position ?? []) assert.ok(d.count === n && d.array.every(Number.isFinite), label)
  const w = a.skinWeight.array, normal = a.normal.array
  for (let i = 0; i < 4 * n; i += 4) {
    if (w[i] + w[i + 1] + w[i + 2] + w[i + 3] !== 255) assert.fail(`${label}: skin weight ${i / 4}`)
    if (!(normal[i] || normal[i + 1] || normal[i + 2])) assert.fail(`${label}: normal ${i / 4}`)
  }
}

function roots(face: SkinnedMesh, hair: ReturnType<typeof mesh>, label: string) {
  const center = bind(face, 'eyeL').lerp(bind(face, 'eyeR'), .5).setZ(bind(face, 'head').z)
  const surface = new Mesh(face.geometry, new MeshBasicMaterial({ side: DoubleSide }))
  const ray = new Raycaster()
  const { hairline, roots } = hair.geometry.userData as { hairline: number[]; roots: number[] }
  assert.ok(hairline.length >= 200 && roots.length >= 150 && hair.material.map === null, label)
  for (const set of [hairline, roots]) for (let j = 0; j < set.length; j += 31) {
    const at = point().fromBufferAttribute(hair.geometry.attributes.position, set[j]).sub(center)
    const distance = at.length()
    ray.set(center, at.normalize())
    const depth = ray.intersectObject(surface, false).at(-1)!.distance - distance
    assert.ok(0 < depth && depth < .001, `${label}: root ${set[j]} ${depth} m`)
  }
  surface.material.dispose()
}

function eyes(a: Actor) {
  const { root } = a
  const face = mesh(root, 'Face'), globe = mesh(root, 'Eyes'), hair = mesh(root, 'Hair')
  const dir = new Vector3(0, 0, 1).transformDirection(root.getObjectByName('head')!.matrixWorld)
  const weights = face.morphTargetInfluences!, blink = face.morphTargetDictionary!.blink
  for (const key of ['eyeL', 'eyeR']) {
    const start = root.getObjectByName(key)!.getWorldPosition(point()).addScaledVector(dir, .31)
    const ray = new Raycaster(start, dir.clone().negate(), 0, .34)
    const hit = ray.intersectObject(globe, false)[0]
    assert.ok(hit, `${root.name}: cornea off pivot`)
    ray.far = hit.distance
    const blocked = () => ray.intersectObject(face, false).some(h => face.geometry.attributes.color.getW(h.face!.a) < .95)
    weights[blink] = 0
    assert.ok(!blocked() && !ray.intersectObject(hair, false).length, `${root.name}: buried ${key}`)
    weights[blink] = 1
    assert.ok(blocked(), `${root.name}: unclosed ${key}`)
    weights[blink] = 0
  }
}

function articulation(actor: Actor) {
  const { root } = actor
  const face = mesh(root, 'Face'), coat = mesh(root, 'Fabric'), sole = mesh(root, 'Jewels')
  const feet = new Set<string>(), q = point()
  const join = ['handL', 'handR', 'neck'].map(name => {
    const at = bind(face, name), radius = name === 'neck' ? .065 : .024
    const p = coat.geometry.attributes.position
    const points: number[] = []
    for (let i = 0; i < p.count; i++) if (q.fromBufferAttribute(p, i).distanceTo(at) < radius) points.push(i)
    return { points, bone: root.getObjectByName(name)!, radius }
  })
  for (const pose of ['idle', 'talk', 'sit', 'kneel', 'crouch', 'reach', 'drive', 'walk', 'run'] as const) {
    actor.act(pose, 2.714, 1, mark)
    root.updateMatrixWorld(true)
    const label = `${root.name}: ${pose}`
    assert.ok(face.skeleton.bones.every(b => b.matrixWorld.elements.every(Number.isFinite)), label)
    if (pose === 'talk') assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.speak] > 0)
    assert.deepEqual(coat.morphTargetInfluences, [Number(pose === 'sit' || pose === 'drive'), Number(pose === 'kneel')])
    for (const { points, bone, radius } of join) {
      const at = bone.getWorldPosition(point())
      const count = points.filter(i => coat.getVertexPosition(i, q).distanceTo(at) < radius + .007).length
      assert.ok(count >= 12, `${label}: detached ${bone.name}, ${count} near`)
    }
    if (!(pose === 'idle' || pose === 'sit' || pose === 'walk' || pose === 'kneel' || pose === 'crouch')) continue
    for (const item of [sole, coat, mesh(root, 'Trim')]) {
      const p = item.geometry.attributes.position, zero = bind(face, 'footL').z
      for (let i = 0; i < p.count; i++) {
        item.getVertexPosition(i, q)
        if (!(q.y > -.012)) assert.fail(`${label}: ${item.name} under ground by ${-q.y}m`)
        if (item !== sole || pose !== 'idle' || q.y > .002) continue
        const z = p.getZ(i) - zero
        if (z < .012 || z > .112) feet.add(`${Math.sign(q.x)} ${z < .012 ? 'heel' : 'ball'}`)
      }
    }
  }
  assert.equal(feet.size, 4, `${root.name}: both feet planted`)
}

test('Richmond, the Eloi and the Morlocks retain individual sculpts, roots, lids and seams at both distances', async t => {
  localStage(t)
  const errors: unknown[] = []
  class Inline {
    onmessage?: (value: { data: Surface[] }) => void
    postMessage(s: Surface[]) {
      try { this.onmessage!({ data: s.map(refine) }) } catch (e) { errors.push(e); throw e }
    }
    terminate() {}
  }
  const previous = globalThis.Worker
  Object.assign(globalThis, { Worker: Inline })
  t.after(() => Object.assign(globalThis, { Worker: previous }))
  const scene = new Scene(), camera = new PerspectiveCamera(59, 1.6, .04, 420)
  const head = new Map<Sitter, number[]>(), build = new Map<Sitter, number[]>()
  const shapes = new Map(['Face', 'Fabric', 'Trim', 'Jewels', 'Hair'].map(name => [name, new Set<string>()]))
  const base: number[] = [], near: number[] = [], cases = inventory(), issues: string[] = []
  let largest = 0
  for (const [key, id] of cases) {
    const a = await makeActor(key)
    try {
      const { root } = a
      scene.add(root)
      assert.equal(root.userData.appearance, key)
      assert.equal(root.userData.sitter, id)
      const face = mesh(root, 'Face'), fabric = mesh(root, 'Fabric'), hair = mesh(root, 'Hair')
      assert.equal(face.skeleton.bones.length, 54)
      assert.deepEqual(Object.keys(face.morphTargetDictionary!), ['blink', 'speak', 'round', 'smile', 'brow', 'grief'])
      assert.deepEqual(Object.keys(fabric.morphTargetDictionary!), ['sit', 'kneel'])
      assert.ok(mesh(root, 'Eyes').material.map instanceof DataTexture)
      assert.ok(fabric.geometry.morphAttributes.position!.every(a => a.array.some(v => Math.abs(v) > .004)))
      assert.ok(fabric.material.normalMap && !fabric.material.map && !hair.material.alphaTest)
      if (!head.has(id)) {
        head.set(id, sections(face, true))
        build.set(id, sections(fabric, false))
        for (const [part, known] of shapes) known.add(digest(mesh(root, part).geometry))
      }
      const pieces: SkinnedMesh[] = []
      root.traverse(node => {
        if (node instanceof SkinnedMesh) {
          assert.equal(node.skeleton, face.skeleton)
          pieces.push(node)
        }
      })
      const original = pieces.map(m => m.geometry)
      const count = () => pieces.reduce((sum, m) => sum + m.geometry.index!.count / 3, 0)
      for (const m of pieces) valid(m, key)
      base.push(count())
      roots(face, hair, key)
      if (root.getObjectByName('Change · Hair')) roots(face, mesh(root, 'Change · Hair'), key)
      articulation(a)
      a.act('idle', 0, 1, mark)
      root.updateMatrixWorld(true)
      eyes(a)
      camera.position.set(0, 1.4, 3)
      const grip = a.rightHand.getWorldPosition(point())
      updateCastDetail(camera, scene)
      updateCastDetail(camera, scene)
      assert.deepEqual(errors, [], key)
      near.push(count())
      assert.ok(near.at(-1)! > 2 * base.at(-1)!, key)
      pieces.forEach((m, i) => {
        if (m.parent === root || m.userData.refineAs) assert.notEqual(m.geometry, original[i], `${key} ${m.name}`)
        valid(m, key)
        largest = Math.max(largest, m.geometry.attributes.position.count)
      })
      eyes(a)
      assert.ok(grip.distanceTo(a.rightHand.getWorldPosition(point())) < 1e-6)
      camera.position.z = 16
      updateCastDetail(camera, scene)
      pieces.forEach((m, i) => assert.equal(m.geometry, original[i]))
    } catch (error) {
      issues.push(`${key}: ${error instanceof Error ? error.message : error}`)
    } finally {
      a.dispose()
    }
  }
  assert.deepEqual(issues, [])
  assert.equal(head.size, 46)
  assert.deepEqual(new Set(head.keys()), new Set(Object.keys(studies)))
  for (const [part, paths] of shapes) assert.equal(paths.size, 46, part)
  const range = (a: number[]) => `${Math.min(...a)}–${Math.max(...a)}`
  t.diagnostic(`${head.size} sitters, ${cases.size} cuts. ${range(base)} → ${range(near)} triangles, largest part ${largest}`)
  t.diagnostic(`Minimum RMS: skull ${closest(head, 2)}; torso ${closest(build, 4)}`)
})

test('one visitor can blush, blink, and be released independently of his double or donor', async t => {
  localStage(t)
  const key = appearance(visit('door'), 'traveller')
  const donor = await makeActor(portraitFor(key).donor)
  const stock = mesh(donor.root, 'Face'), before = digest(stock.geometry)
  const inverse = stock.skeleton.boneInverses.map(m => m.clone())
  const [a, b, clean] = await Promise.all([makeActor(key), makeActor(key), makeActor(appearance(visit('mutton'), 'traveller'))])
  try {
    const one = mesh(a.root, 'Face'), two = mesh(b.root, 'Face'), washed = mesh(clean.root, 'Face')
    assert.notEqual(one.geometry, stock.geometry)
    assert.notEqual(one.material.map, stock.material.map)
    assert.equal(two.geometry, one.geometry)
    assert.notEqual(two.material, one.material)
    assert.notEqual(two.skeleton, one.skeleton)
    assert.equal(digest(one.geometry), digest(washed.geometry))
    assert.notEqual(digest(mesh(a.root, 'Fabric').geometry), digest(mesh(clean.root, 'Fabric').geometry))
    one.material.color.setHex(0x505050)
    one.material.userData.stubble.value = 0
    one.morphTargetInfluences![0] = 1
    assert.notEqual(two.material.color.getHex(), 0x505050)
    assert.notEqual(two.material.userData.stubble.value, 0)
    assert.notEqual(two.morphTargetInfluences, one.morphTargetInfluences)
    a.dispose()
    b.act('walk', 1, 1, mark)
    assert.equal(digest(stock.geometry), before)
    assert.ok(inverse.every((m, i) => m.equals(stock.skeleton.boneInverses[i])))
  } finally {
    a.dispose(); b.dispose(); clean.dispose(); donor.dispose()
  }
})
