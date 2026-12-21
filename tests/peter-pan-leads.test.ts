import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  DataTexture, Group, Mesh, MeshPhysicalMaterial, PerspectiveCamera, Raycaster, Scene, SkinnedMesh,
  Vector3, type BufferGeometry, type Object3D,
} from 'three'
import { makeActor, updateCastDetail, type Actor, type Pose } from '../src/cast'
import { measure } from '../src/cast/fitting/scalp'
import { animateLead, leads, type LeadState } from '../src/cast/peter-pan/leads'
import { isPortrait, portraitFor } from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { localStage } from './stage-environment'

type Look = keyof typeof leads
const inventory: [string, number, Look[]][] = [
  ['Peter Pan', 127, ['peter', 'peterCloak', 'peterCaptain']],
  ['Wendy Darling', 87, ['toddler']],
  ['Wendy Darling', 127, ['wendySchool', 'wendy', 'wendyIsland', 'wendyCloak']],
  ['Wendy Darling', 134, ['wendySpring']],
  ['Wendy Darling', 144, ['wendyLater']],
  ['Wendy Darling', 173, ['wendyBride', 'wendyGrown']],
  ['Wendy Darling', 161, ['wendyOld']],
  ['John Darling', 117, ['johnSchool', 'john', 'johnIsland', 'johnSailor']],
  ['John Darling', 179, ['johnGrown']],
  ['Michael Darling', 100, ['michaelSchool', 'michael', 'michaelIsland', 'michaelSailor']],
  ['Michael Darling', 174, ['michaelGrown']],
  ['Mr. Darling', 176, ['george', 'georgeEvening', 'georgeWaiting']],
  ['Mrs. Darling', 164, ['mary', 'maryEvening', 'maryWaiting']],
  ['Jane', 116, ['jane']], ['Jane', 169, ['janeGrown']], ['Margaret', 121, ['margaret']],
  ['Captain Hook', 191, ['hook', 'hookBare']], ['Smee', 166, ['smee']],
]
const cue = { snap: true, steps: .32, stroke: .39 }
const dry: LeadState = { phase: 3, damp: 0, flight: 0, smile: 0, grief: 0, flush: 0, pupil: 2, swing: 0, wind: 0, tears: 0 }
const wet: LeadState = { phase: 4.61, damp: 1, flight: .81, smile: .12, grief: .91, flush: .8, pupil: 3, swing: .9, wind: -.84, tears: 1 }
const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
const world = (o: Object3D) => o.getWorldPosition(v())
const part = (root: Object3D, name: string) => {
  const m = root.getObjectByName(name)
  assert.ok(m instanceof SkinnedMesh && m.material instanceof MeshPhysicalMaterial, `${root.name}: ${name}`)
  return m as SkinnedMesh<BufferGeometry, MeshPhysicalMaterial>
}
function bind(m: SkinnedMesh, name: string) {
  const i = m.skeleton.bones.findIndex(b => b.name === name)
  return v().setFromMatrixPosition(m.skeleton.boneInverses[i]).negate()
}
function pose(a: Actor, action: Pose, state = dry) {
  a.act(action, 1.41, 1, cue)
  animateLead(a, state)
  ;(a.root.parent ?? a.root).updateMatrixWorld(true)
}

function streams(m: Mesh, face: SkinnedMesh) {
  const { attributes, index, morphAttributes } = m.geometry
  const { position, normal, uv, skinIndex, skinWeight } = attributes
  const n = position.count
  assert.ok(index?.array instanceof Uint16Array && index.count > 0 && n > 0 && n < 65535, m.name)
  assert.equal(uv.count, n)
  assert.ok(m.receiveShadow && (m.castShadow || ['Lower tear menisci', 'Ground reading lenses'].includes(m.name)), m.name)
  for (const p of [position, ...morphAttributes.position ?? []]) {
    assert.equal(p.count, n)
    const points = p.array
    for (let i = 0; i < points.length; i++) if (!Number.isFinite(points[i])) assert.fail(`${m.name}: non-finite point`)
  }
  for (const i of index.array) {
    if (i >= n || !(normal.getX(i) || normal.getY(i) || normal.getZ(i))) assert.fail(`${m.name}: bad normal ${i}`)
  }
  if (!(m instanceof SkinnedMesh)) return
  assert.equal(m.skeleton, face.skeleton)
  const ids = skinIndex.array, w = skinWeight.array
  for (let i = 0; i < ids.length; i += 4) {
    if (Math.max(ids[i], ids[i + 1], ids[i + 2], ids[i + 3]) >= 54 ||
      w[i] + w[i + 1] + w[i + 2] + w[i + 3] !== 255) assert.fail(`${m.name}: weights at ${i}`)
  }
  if (m.userData.followsFace) {
    assert.equal(m.morphTargetInfluences, face.morphTargetInfluences)
    assert.deepEqual(m.morphTargetDictionary, face.morphTargetDictionary)
  }
}

// Measure actual cross-sections of the unscaled skin and cloth without
// hair, sleeves, headgear, jewellery, extra layers or display names.
function contours(mesh: SkinnedMesh, head: boolean) {
  const { position, color, skinIndex } = mesh.geometry.attributes
  const eye = bind(mesh, 'eyeL').y, hip = bind(mesh, 'hips').y
  const levels = head ? [-.082, -.062, -.04, -.019, 0, .02, .04, .075].map(x => x + eye) :
    [.092, .138, .207, .278, .353, .414].map(x => x + hip)
  const contour = levels.map(() => [0, 0, 0])
  const use = Array.from({ length: position.count }, (_, i) => {
    const id = mesh.skeleton.bones[skinIndex.getX(i)].name
    return head ? id === 'head' && color.getW(i) < .95 : ['hips', 'waist', 'chest', 'neck'].includes(id)
  })
  const ids = mesh.geometry.index!.array
  for (let i = 0; i < ids.length; i++) {
    const a = ids[i], b = ids[i + (i % 3 === 2 ? -2 : 1)]
    if (!use[a] || !use[b]) continue
    const y = position.getY(a), dy = position.getY(b) - y
    if (dy <= 0) continue
    levels.forEach((h, j) => {
      const t = (h - y) / dy
      if (t < 0 || t > 1) return
      const x = Math.abs(position.getX(a) * (1 - t) + position.getX(b) * t)
      const z = position.getZ(a) * (1 - t) + position.getZ(b) * t
      const row = contour[j]
      row[0] = Math.max(x, row[0]); row[1] = Math.max(z, row[1]); row[2] = Math.min(z, row[2])
    })
  }
  assert.ok(contour.every(([w, z]) => w > 0 && z > 0), `${mesh.parent?.name}: ${mesh.name} ${JSON.stringify(contour)}`)
  return contour.flat()
}

function scalp(root: Group) {
  const face = part(root, 'Face'), hair = part(root, 'Hair')
  const centre = bind(face, 'head').setY(bind(face, 'eyeL').y)
  const surface = measure(face.geometry, centre)
  const { roots, hairline } = hair.geometry.userData
  assert.ok(roots.length >= 180 && hairline.length >= 240)
  const q = v()
  for (const i of [...roots, ...hairline]) {
    q.fromBufferAttribute(hair.geometry.attributes.position, i).sub(centre)
    const r = q.length(), seat = surface(q.normalize()) - r
    assert.ok(seat > .0001 && seat < .001, `${root.name}: hair root ${i} ${seat}`)
  }
  for (const name of ['Hair', 'Temple and nape down', 'Strays above the comb', 'Brow fibres', 'Lash fibres']) {
    const { map, normalMap } = part(root, name).material
    assert.ok(map instanceof DataTexture && normalMap instanceof DataTexture && map.generateMipmaps)
    assert.ok(map.image.height >= 1024 && normalMap.image.height >= 1024)
  }
}

function blinks(root: Group) {
  const face = part(root, 'Face'), eyes = part(root, 'Eyes'), lashes = part(root, 'Lash fibres')
  const v = new Vector3(0, 0, 1).transformDirection(root.getObjectByName('head')!.matrixWorld)
  const weights = face.morphTargetInfluences!, key = face.morphTargetDictionary!.blink
  const start = weights[key]
  for (const name of ['eyeL', 'eyeR']) {
    const origin = world(root.getObjectByName(name)!).addScaledVector(v, .29)
    const ray = new Raycaster(origin, v.clone().negate(), 0, .298)
    const hit = ray.intersectObject(eyes, false)[0]
    assert.ok(hit, `${root.name} ${name}: missing eye`)
    ray.far = hit.distance
    for (const amount of [0, 1, 0]) {
      weights[key] = amount
      const shut = ray.intersectObject(face, false).some(t => face.geometry.attributes.color.getW(t.face!.a) < .95)
      assert.equal(shut, !!amount, `${root.name} ${name}: blink`)
    }
    for (const hair of [lashes, part(root, 'Hair')]) assert.equal(ray.intersectObject(hair, false).length, 0, hair.name)
  }
  weights[key] = start
}

function soles(a: Actor, standing: boolean) {
  const m = part(a.root, 'Jewels'), { position, skinIndex } = m.geometry.attributes
  const z = bind(m, 'footL').z, point = v(), contact = new Set<string>()
  for (let i = 0; i < position.count; i++) {
    m.getVertexPosition(i, point)
    if (point.y < -.006) assert.fail(`${a.root.name} shoe below floor at ${point.y}`)
    if (point.y > .002) continue
    const u = position.getZ(i) - z
    if (u < 0 || u > .11) contact.add(`${skinIndex.getX(i)}:${u < 0 ? 'heel' : 'ball'}`)
  }
  if (standing) assert.equal(contact.size, 4, `${a.root.name}: both heels and both balls`)
}

function signature(root: Group, key: Look) {
  const marks: Partial<Record<Look, string>> = {
    peter: 'Skeleton veins · 0', peterCaptain: 'Gilt flower purl', peterCloak: 'Wendy cloak',
    wendy: 'Diamond smocking', wendyCloak: 'Wendy cloak', wendyIsland: 'Blackberry clusters',
    wendyOld: 'Plain wedding ring', wendySpring: 'Myrtle ribs · 3', wendyBride: 'Sash cord',
    johnSchool: 'Knitted cables', michaelSchool: 'Three rows of blue braid',
    johnSailor: 'Squared collar and bib', michaelSailor: 'Twin sailor stripes',
    johnGrown: 'Jaw beard left', michaelGrown: 'Engine driver’s bib and braces',
    georgeEvening: 'Silk trouser braid', maryEvening: 'Wendy’s borrowed bracelet',
    hookBare: 'Starched wheel', hook: 'Hook cloak', smee: 'Smee spectacles',
  }
  if (marks[key]) assert.ok(root.getObjectByName(marks[key]!), `${key}: ${marks[key]}`)
  if (key === 'maryEvening') {
    const strand = part(root, 'George’s necklace'), bracelet = part(root, 'Wendy’s borrowed bracelet')
    const chest = root.getObjectByName('chest')!
    const touch = chest.localToWorld(v(-.012, -.016, .17))
    const p = v()
    let nearest = Infinity
    for (let i = 0; i < strand.geometry.attributes.position.count; i++) {
      nearest = Math.min(nearest, touch.distanceTo(strand.getVertexPosition(i, p).applyMatrix4(strand.matrixWorld)))
    }
    assert.ok(nearest < .015, `2:21 hand mark to setting ${nearest}`)
    const wrist = world(root.getObjectByName('handL')!).lerp(world(root.getObjectByName('elbowL')!), .2)
    const centre = v(), count = bracelet.geometry.attributes.position.count
    for (let i = 0; i < count; i++) centre.add(bracelet.getVertexPosition(i, p))
    assert.ok(centre.divideScalar(count).applyMatrix4(bracelet.matrixWorld).distanceTo(wrist) < .015, 'borrowed bracelet')
  }
  if (key === 'smee') {
    const frames = root.getObjectByName('Smee spectacles')!
    const lenses = root.getObjectByName('Ground reading lenses') as Mesh
    assert.ok(lenses.parent === frames && frames.parent?.name === 'head')
    const hinge = frames.localToWorld(v(.062, .006, -.006))
    const rims = root.getObjectByName('Oval rims, keys and bridge') as Mesh
    const p = rims.geometry.attributes.position, q = v()
    let gap = Infinity
    for (let i = 0; i < p.count; i++) gap = Math.min(gap, hinge.distanceTo(q.fromBufferAttribute(p, i).applyMatrix4(rims.matrixWorld)))
    assert.ok(gap < .004, `spectacle temple misses grip by ${gap}`)
  }
  if (key === 'george') {
    const hair = part(root, 'Hair'), face = part(root, 'Face')
    const top = bind(face, 'head').setY(1.8)
    const ray = new Raycaster(top, v(0, -1, 0), 0, .17)
    assert.ok(ray.intersectObject(new Mesh(face.geometry, face.material), false).length)
    assert.equal(ray.intersectObject(new Mesh(hair.geometry, hair.material), false).length, 0, 'no cap over the bald crown')
  }
  assert.equal(!!root.getObjectByName('Hook point'), key === 'hook' || key === 'hookBare')
  assert.equal(!!root.getObjectByName('Hook hat'), key === 'hook')
  assert.equal(!!root.getObjectByName('Hook cloak'), key === 'hook')
  assert.equal(!!root.getObjectByName('George tie'), key.startsWith('george'))
  if (key === 'wendy' || key === 'john') {
    for (const item of ['Acorn button', 'Sunday hat', 'topper']) assert.ok(!root.getObjectByName(item))
  }
  if (key.startsWith('peter')) assert.equal(part(root, 'Twenty first teeth').userData.crowns, 20)
}

test('Barrie · complete wardrobe retains fitted teeth, eyes, hair, limbs and articulations on the real detail path', async t => {
  localStage(t)
  const jobs: number[] = [], errors: unknown[] = [], original = globalThis.Worker
  class LocalWorker {
    onmessage?: (e: { data: Surface[] }) => void
    postMessage(parts: Surface[]) {
      jobs.push(parts.length)
      try { this.onmessage!({ data: parts.map(refine) }) } catch (error) { errors.push(error); throw error }
    }
    terminate() {}
  }
  Object.assign(globalThis, { Worker: LocalWorker })
  t.after(() => Object.assign(globalThis, { Worker: original }))
  const scene = new Scene(), camera = new PerspectiveCamera(59, 1.6, .04, 220)
  const roles = inventory.flatMap(([, , keys]) => keys)
  assert.deepEqual(Object.keys(leads).sort(), [...roles].sort())
  assert.equal(new Set(roles.map(k => leads[k].role)).size, roles.length)
  const heads = new Map<string, number[]>(), torsos = new Map<string, number[]>()
  const stats = new Map<Look, { skull: number; hips: number; arm: number; spacing: number }>()
  const low: number[] = [], high: number[] = []
  let maximum = 0
  for (const [name, cm, keys] of inventory) for (const key of keys) {
    const { role, scale } = leads[key]
    assert.ok(isPortrait(role) && /^peter-pan:[a-z]+:[a-zA-Z]+$/.test(role))
    assert.equal(portraitFor(role).name, name)
    assert.ok(Math.abs(172 * scale - cm) < .001)
    const a = await makeActor(role), { root } = a
    try {
      const pivot = new Group()
      pivot.scale.setScalar(scale)
      scene.add(pivot); pivot.add(root)
      pose(a, 'idle')
      signature(root, key)
      const face = part(root, 'Face'), coat = part(root, 'Fabric')
      const { skeleton } = face
      assert.equal(skeleton.bones.length, 54)
      assert.deepEqual(Object.keys(face.morphTargetDictionary!), ['blink', 'speak', 'round', 'smile', 'brow', 'grief'])
      assert.deepEqual(Object.keys(coat.morphTargetDictionary!), ['sit', 'kneel', 'elbowL', 'elbowR', 'updraft'])
      const p = face.geometry.attributes.position, eye = bind(face, 'eyeL')
      let top = 0, chin = Infinity
      for (let i = 0; i < p.count; i++) {
        top = Math.max(top, p.getY(i))
        if (Math.abs(p.getX(i)) < .012 && p.getZ(i) > eye.z - .017) chin = Math.min(chin, p.getY(i))
      }
      assert.ok(Math.abs(top * scale - cm * .01) < .001, `${key}: scalp height`)
      const arm = bind(face, 'armL').distanceTo(bind(face, 'elbowL')) + bind(face, 'elbowL').distanceTo(bind(face, 'handL'))
      stats.set(key, { skull: top - chin, hips: bind(face, 'hips').y, arm, spacing: eye.x * scale * 2 })
      if (role.split(':')[1] === key) {
        heads.set(name, contours(face, true))
        torsos.set(name, contours(coat, false))
      }
      const meshes: Mesh[] = []
      root.traverse(node => { if (node instanceof Mesh) meshes.push(node) })
      const original = meshes.map(m => m.geometry)
      const triangles = () => meshes.reduce((n, m) => n + m.geometry.index!.count / 3, 0)
      low.push(triangles())
      for (const m of meshes) streams(m, face)
      scalp(root); blinks(root); soles(a, true)
      const grip = world(a.rightHand)
      camera.position.set(0, 1.42 * scale, 1.45 * scale)
      updateCastDetail(camera, scene); updateCastDetail(camera, scene)
      assert.deepEqual(errors, [])
      high.push(triangles())
      assert.ok(low.at(-1)! > 320000 && high.at(-1)! > 600000, `${key}: ${low.at(-1)} → ${high.at(-1)}`)
      meshes.forEach((m, i) => {
        if (m.parent === root || m.userData.refineAs) assert.notEqual(m.geometry, original[i], m.name)
        maximum = Math.max(maximum, m.geometry.attributes.position.count)
        streams(m, face)
      })
      assert.ok(world(a.rightHand).distanceTo(grip) < 1e-8)
      blinks(root)
      for (const action of ['walk', 'sit', 'kneel', 'talk', 'brace'] as const) {
        pose(a, action, wet)
        assert.ok(skeleton.bones.every(b => b.matrixWorld.elements.every(Number.isFinite)))
        assert.deepEqual(coat.morphTargetInfluences!.slice(0, 2), [Number(action === 'sit'), Number(action === 'kneel')])
        if (action === 'walk' || action === 'sit' || action === 'kneel') soles(a, false)
        if (action === 'talk') assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.speak] > 0)
      }
      pose(a, 'idle')
      camera.position.z = 30
      updateCastDetail(camera, scene)
      meshes.forEach((m, i) => assert.equal(m.geometry, original[i]))
      assert.ok(world(a.rightHand).distanceTo(grip) < 1e-8)
      pivot.removeFromParent()
    } finally { a.dispose() }
  }
  assert.equal(jobs.length, roles.length)
  assert.equal(heads.size, 10)
  assert.equal(torsos.size, 10)
  const toddler = stats.get('toddler')!, girl = stats.get('wendy')!, adult = stats.get('wendyGrown')!
  assert.ok(toddler.skull > 1.22 * girl.skull && girl.skull > 1.18 * adult.skull)
  assert.ok(toddler.hips < girl.hips - .07 && girl.hips < adult.hips - .03)
  assert.ok(toddler.arm < girl.arm - .04 && girl.arm < adult.arm - .01)
  assert.ok(toddler.spacing > .045 && toddler.spacing < .057 && adult.spacing > .056)
  for (const [profiles, threshold] of [[heads, 2], [torsos, 4]] as const) {
    let closest = Infinity
    for (const [a, x] of profiles) for (const [b, y] of profiles) if (a < b) {
      const rms = 1000 * Math.sqrt(x.reduce((sum, p, i) => sum + (p - y[i]) ** 2, 0) / x.length)
      assert.ok(rms >= threshold, `${a}/${b}: ${rms.toFixed(2)} mm`)
      closest = Math.min(closest, rms)
    }
    t.diagnostic(`Closest ${profiles === heads ? 'skull' : 'torso'}: ${closest.toFixed(2)} mm RMS`)
  }
  t.diagnostic(`${roles.length} fits: ${Math.min(...low)}–${Math.max(...low)} base, ${Math.min(...high)}–${Math.max(...high)} close-up; largest part ${maximum} vertices`)
})

test('Barrie · only the left hand survives; the right grip steers the actual point of the iron', async t => {
  localStage(t)
  const dressed = await makeActor(leads.hook.role), bare = await makeActor(leads.hookBare.role)
  t.after(dressed.dispose); t.after(bare.dispose)
  const left = v(.19, 1.24, .366), right = v(-.233, 1.35, .36)
  const strike = (a: Actor) => {
    const { root } = a
    const face = part(root, 'Face'), { skinIndex, skinWeight } = face.geometry.attributes
    let leftFingers = 0
    for (let i = 0; i < skinWeight.count; i++) for (let j = 0; j < 4; j++) {
      if (!skinWeight.getComponent(i, j)) continue
      const name = face.skeleton.bones[skinIndex.getComponent(i, j)].name
      if (/^(hand|f\d\d)R$/.test(name)) assert.fail(`remaining hand under hook: ${name}`)
      if (/^f\d\dL$/.test(name)) leftFingers++
    }
    assert.ok(leftFingers > 1000)
    a.act('reach', 1, 1, { ...cue, left, right })
    animateLead(a, wet)
    root.updateMatrixWorld(true)
    assert.ok(world(a.leftHand).distanceTo(left) < .001 && world(a.rightHand).distanceTo(right) < .001)
    const iron = root.getObjectByName('Iron right hand')!, tip = root.getObjectByName('Hook point')!
    assert.ok(iron.parent === root.getObjectByName('handR') && tip.parent === iron)
    const forged = iron.getObjectByName('Drawn iron and fluted ferrule')
    assert.ok(forged instanceof Mesh && forged.material.metalness > .7)
    const p = forged.geometry.attributes.position, point = world(tip), q = v()
    let distance = Infinity, beyond = 0
    for (let i = 0; i < p.count; i++) {
      q.fromBufferAttribute(p, i)
      beyond = Math.max(beyond, q.z - tip.position.z)
      distance = Math.min(distance, forged.localToWorld(q).distanceTo(point))
    }
    assert.ok(distance < .00012, `tip misses the iron: ${distance}`)
    assert.ok(beyond > .071 && point.distanceTo(world(a.rightHand)) > .013, 'a curved return, not a straight spike')
    return point
  }
  const initial = strike(dressed)
  assert.ok(strike(bare).distanceTo(initial) < 1e-8)
  for (const name of ['Hook hat', 'Hook holder', 'Hook cloak']) {
    const m = dressed.root.getObjectByName(name)!
    for (const visible of [true, false]) {
      m.visible = visible
      pose(dressed, 'kneel')
      assert.equal(m.visible, visible)
    }
  }
  assert.ok(world(dressed.root.getObjectByName('Hook point')!).distanceTo(initial) > .18)
  assert.ok(strike(dressed).distanceTo(initial) < 1e-8)
  for (const name of ['Right ember', 'Left ember']) {
    const ember = dressed.root.getObjectByName(name)!
    assert.equal(ember.parent?.name, 'Hook holder')
    assert.ok(ember.position.z > .17)
  }
})

test('Barrie · Peter’s first teeth, eyelash attachment, sleeve, boot and leaf shapes hold and rewind', async t => {
  localStage(t)
  const a = await makeActor(leads.peter.role), { root } = a
  t.after(a.dispose)
  pose(a, 'idle')
  const face = part(root, 'Face'), mouth = root.getObjectByName('lips')!, teeth = part(root, 'Twenty first teeth')
  const key = face.morphTargetDictionary!, weights = face.morphTargetInfluences!
  const ahead = v(0, 0, 1).transformDirection(root.getObjectByName('head')!.matrixWorld)
  const ray = new Raycaster(v(), ahead.clone().negate(), 0, .17)
  const visible = (height: number) => {
    ray.ray.origin.set(.003, height, .101).applyMatrix4(mouth.matrixWorld)
    const crown = ray.intersectObject(teeth, false)[0], lip = ray.intersectObject(face, false)[0]
    return !!crown && (!lip || lip.distance > crown.distance)
  }
  weights[key.smile] = .29
  for (const speak of [0, .31, 0]) {
    weights[key.speak] = speak
    assert.equal(visible(-.003), !!speak, 'upper incisors')
    assert.equal(visible(-.008), !!speak, 'lower incisors')
  }
  const lashes = part(root, 'Lash fibres'), p = lashes.geometry.attributes.position
  const count = p.count / (9 * 5)
  assert.ok(Number.isInteger(count) && count > 240)
  for (const i of [0, Math.floor(count / 2)]) {
    const start = (i + 49) * 45
    const centre = (t: number) => lashes.getVertexPosition(start + t, v()).lerp(lashes.getVertexPosition(start + 18 + t, v()), .5)
    weights[key.blink] = 0
    const rest = centre(0), tip = centre(8)
    const diameter = (t: number) => lashes.getVertexPosition(start + t, v()).distanceTo(lashes.getVertexPosition(start + 18 + t, v()))
    assert.ok(diameter(0) > .00004 && diameter(8) > 0 && diameter(8) < diameter(0) * .11)
    for (const blink of [0, .5, 1, 0]) {
      weights[key.blink] = blink
      const follicle = centre(0)
      ray.ray.origin.copy(follicle).addScaledVector(ahead, .012)
      const attached = ray.intersectObject(face, false).some(hit => Math.abs(hit.distance - .012) < .00041)
      assert.ok(attached, `detached shaft ${i} at ${blink}`)
      if (blink === 1) {
        assert.ok(follicle.distanceTo(rest) > .006)
        assert.ok(centre(8).sub(follicle).distanceTo(tip.clone().sub(rest)) > .002)
      }
    }
    assert.ok(rest.equals(centre(0)) && tip.equals(centre(8)))
  }
  const coat = part(root, 'Fabric'), cuffs = part(root, 'Set-in sleeves and return cuffs')
  const leaves = part(root, 'Reticulated alder leaves'), boots = part(root, 'Jewels')
  const seams = part(root, 'Waxed welt and instep cord'), veins = part(root, 'Skeleton veins · 3')
  // A horizontal section through the loose skirt of the tunic should
  // cross a raised vein, an open cell revealing the opaque ground, and
  // another vein within a few mm. Check the actual bind triangles.
  const [ribs, blade, ground] = [veins, leaves, coat].map(m => new Mesh(m.geometry, m.material))
  const across = new Raycaster(v(), v(0, 0, -1), 0, .235)
  const front = (m: Mesh) => across.intersectObject(m, false)[0]?.distance ?? Infinity
  let cells = 0
  for (const drop of [.019, .041, .059]) {
    let last = -500, gap = false
    for (let i = -85; i <= 85; i++) {
      across.ray.origin.set(.001 * i, bind(face, 'hips').y - drop, .25)
      const rib = front(ribs), cloth = front(ground)
      if (rib < cloth - .003 && rib < front(blade)) {
        if (gap && i - last < 17) cells++
        last = i; gap = false
      } else if (Number.isFinite(cloth) && cloth < front(blade)) gap = true
    }
  }
  assert.ok(cells >= 2, `only ${cells} open cells between the veins`)
  const capture = () => [coat, leaves, veins, cuffs, boots].map(m => m.morphTargetInfluences!.slice())
  pose(a, 'kneel', wet)
  const before = capture()
  assert.ok(cuffs.morphTargetInfluences === coat.morphTargetInfluences)
  assert.ok(veins.morphTargetInfluences === leaves.morphTargetInfluences)
  assert.ok(seams.morphTargetInfluences === boots.morphTargetInfluences)
  // The knee pose extends his arm; resting the wrist in his lap bends
  // the elbow. The lifted heel belongs to the bent right knee instead.
  for (const [mesh, target, action] of [
    [cuffs, 'elbowR', 'sit'], [boots, 'toeR', 'kneel'], [veins, 'updraft', 'jump'],
  ] as const) {
    pose(a, action, wet)
    const k = mesh.morphTargetDictionary![target]
    const offsets = mesh.geometry.morphAttributes.position![k]
    assert.ok(offsets.array.some(x => Math.abs(x) > .001), `empty ${target} target`)
    assert.ok(mesh.morphTargetInfluences![k] > .03, `unposed ${target}`)
  }
  pose(a, 'idle')
  assert.notDeepEqual(before, capture())
  pose(a, 'kneel', wet)
  assert.deepEqual(before, capture())
})
