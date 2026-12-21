import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  DataTexture, Group, Mesh, MeshPhysicalMaterial, PerspectiveCamera, Raycaster, Scene, SkinnedMesh,
  Vector3, type BufferGeometry, type Object3D,
} from 'three'
import { makeActor, updateCastDetail, type Actor, type Pose } from '../src/cast'
import { dress, lead, type Principal } from '../src/cast/amontillado'
import { complexion } from '../src/cast/amontillado/skin'
import { measure } from '../src/cast/fitting/scalp'
import { portraitFor } from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { Duet } from '../src/volumes/amontillado/direction'
import { meeting } from '../src/volumes/amontillado/meeting'
import { at } from '../src/volumes/amontillado/phrasing'
import { settings } from '../src/volumes/amontillado/story'
import { volumes } from '../src/volumes/library'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const cast: Principal[] = ['Montresor', 'Fortunato']
const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
const point = (o: Object3D) => o.getWorldPosition(v())
const cue = { steps: .317, stroke: .39, snap: true }
const calm = { cloak: 1, mask: 1, swing: 0, breath: 0, damp: 0, phase: 3.1, shock: 0 }
const startle = { mask: .57, cloak: .26, swing: -.91, breath: .78, damp: 1, shock: .83, phase: 5.63 }

function mesh(g: Object3D, name: string) {
  const part = g.getObjectByName(name)
  assert.ok(part instanceof Mesh && part.material instanceof MeshPhysicalMaterial, `${g.name}: ${name}`)
  return part as Mesh<BufferGeometry, MeshPhysicalMaterial>
}
function skinned(g: Object3D, name: string) {
  const o = mesh(g, name)
  assert.ok(o instanceof SkinnedMesh, name)
  return o
}
function bind(m: SkinnedMesh, name: string) {
  const { bones, boneInverses } = m.skeleton
  return v().setFromMatrixPosition(boneInverses[bones.findIndex(b => b.name === name)]).negate()
}
function pose(a: Actor, action: Pose, t = 1.43, state = calm) {
  a.act(action, t, 1, cue)
  dress(a, state)
  complexion(a, { flush: .22, sweat: state.damp, pallor: 0, tears: .26 })
  a.root.updateMatrixWorld(true)
}

function buffers(m: Mesh, face: SkinnedMesh) {
  const { index, attributes, morphAttributes: targets } = m.geometry
  const { position, normal, skinWeight, skinIndex } = attributes, n = position.count
  assert.ok(n < 65535 && n > 0 && index?.array instanceof Uint16Array && index.count, m.name)
  assert.ok(m.receiveShadow && (m.castShadow || m.name === 'Lower tear menisci'), m.name)
  assert.equal(attributes.uv.count, n, m.name)
  for (const p of [position, ...targets.position ?? []]) {
    assert.equal(p.count, n, m.name)
    assert.ok(p.array.every(Number.isFinite), m.name)
  }
  for (const i of index.array) {
    if (i >= n || !(normal.getX(i) || normal.getY(i) || normal.getZ(i))) assert.fail(`${m.name}: bad normal ${i}`)
  }
  if (m instanceof SkinnedMesh) {
    assert.equal(m.skeleton, face.skeleton)
    assert.ok(skinIndex.array.every(i => i < 54), m.name)
    const w = skinWeight.array
    for (let i = 0; i < w.length; i += 4) {
      if (w[i] + w[i + 1] + w[i + 2] + w[i + 3] !== 255) assert.fail(`${m.name}: weight ${i / 4}`)
    }
  }
}

// Slice the actual skin and torso triangles. Neither scale, a sleeve, a
// cocked hat nor the large cape can supply the difference between men.
function sections(m: SkinnedMesh, skull: boolean) {
  const { index, attributes: { position: p, skinIndex, color } } = m.geometry
  const hip = bind(m, 'hips').y, eye = bind(m, 'eyeL').y
  const levels = skull ? [-.088, -.069, -.045, -.021, 0, .019, .04, .072].map(d => eye + d)
    : [.087, .145, .218, .29, .358, .41].map(d => hip + d)
  const samples = levels.map(() => [0, 0, 0])
  const use = Array.from({ length: p.count }, (_, i) => {
    const name = m.skeleton.bones[skinIndex.getX(i)].name
    return skull ? name === 'head' && color.getW(i) < .95 : /^(hips|waist|chest|neck)$/.test(name)
  })
  const edges = index!.array
  for (let j = 0; j < edges.length; j++) {
    const a = edges[j], b = edges[j + (j % 3 === 2 ? -2 : 1)]
    if (!use[a] || !use[b]) continue
    const y = p.getY(a), dy = p.getY(b) - y
    if (dy <= 0) continue
    levels.forEach((h, i) => {
      const t = (h - y) / dy
      if (t < 0 || t > 1) return
      const x = Math.abs((1 - t) * p.getX(a) + t * p.getX(b)), z = (1 - t) * p.getZ(a) + t * p.getZ(b)
      const row = samples[i]
      row[0] = Math.max(row[0], x)
      row[1] = Math.max(row[1], z)
      row[2] = Math.min(row[2], z)
    })
  }
  assert.ok(samples.every(([x, z]) => x > 0 && z > 0))
  return samples.flat()
}

function hairline(root: Group) {
  const face = skinned(root, 'Face'), hair = skinned(root, 'Hair')
  const centre = bind(face, 'eyeL').lerp(bind(face, 'eyeR'), .5).setZ(bind(face, 'head').z)
  const surface = measure(face.geometry, centre)
  const { roots, hairline } = hair.geometry.userData
  assert.ok(roots.length > 200 && hairline.length > 200)
  const at = v()
  for (const i of [...roots, ...hairline]) {
    at.fromBufferAttribute(hair.geometry.attributes.position, i).sub(centre)
    const r = at.length(), depth = surface(at.normalize()) - r
    assert.ok(depth > .0001 && depth < .001, `${root.name}: root ${i} at ${depth}`)
  }
}

function apertures(root: Group) {
  const face = skinned(root, 'Face'), eye = skinned(root, 'Eyes')
  const key = face.morphTargetDictionary!.blink, weights = face.morphTargetInfluences!
  const mask = root.getObjectByName('Silk mask')
  const head = root.getObjectByName('head')!
  const forward = v(0, 0, 1).transformDirection(head.matrixWorld)
  for (const name of ['eyeL', 'eyeR']) {
    const centre = point(root.getObjectByName(name)!)
    const ray = new Raycaster(centre.addScaledVector(forward, .27), forward.clone().negate(), 0, .286)
    const hit = ray.intersectObject(eye, false)[0]
    assert.ok(hit, `${root.name} ${name}: lost pupil`)
    ray.far = hit.distance
    for (const blink of [0, 1, 0]) {
      weights[key] = blink
      const shut = ray.intersectObject(face, false).some(x => face.geometry.attributes.color.getW(x.face!.a) < .95)
      assert.equal(shut, !!blink, `${root.name} ${name}: blink`)
    }
    assert.equal(ray.intersectObject(skinned(root, 'Hair'), false).length, 0)
    assert.equal(ray.intersectObject(skinned(root, 'Lash fibres'), false).length, 0, `${name}: obstructed pupil`)
    if (mask) {
      for (const x of [0, -.008, .008]) {
        ray.ray.origin.copy(centre).addScaledVector(v(1).transformDirection(head.matrixWorld), x)
        assert.equal(ray.intersectObject(mask, true).length, 0, `${name} under the silk`)
      }
    }
  }
  const lips = point(root.getObjectByName('lips')!)
  const ray = new Raycaster(lips.clone().addScaledVector(forward, .2), forward.negate(), 0, .21)
  assert.ok(ray.intersectObject(face, false)[0].point.distanceTo(lips) < .003, 'drinking pivot')
  const beard = root.getObjectByName('Clipped beard') ?? root.getObjectByName('Parted moustache')!
  assert.equal(ray.intersectObject(beard, false).length, 0, 'mouth obstructed')
}

function eyelashFit(root: Group, face: SkinnedMesh, lashes: SkinnedMesh) {
  const eye = bind(face, 'eyeL'), skin = face.geometry.attributes
  for (const i of face.geometry.index!.array) {
    if (skin.color.getW(i) > .95 && Math.abs(skin.position.getY(i) - eye.y) < .012 &&
      skin.position.getZ(i) > eye.z + .0168) assert.fail('old lash card still rendered')
  }
  // Each shaft is seven longitudinal intervals on a four-sided section.
  // Check opposite points on its first and last rings, not its bounds.
  const { position, color } = lashes.geometry.attributes
  const stride = 8 * 5, perEye = position.count / (2 * stride), shades = new Set<number>()
  const diameter = (i: number) => v().fromBufferAttribute(position, i).distanceTo(v().fromBufferAttribute(position, i + 16))
  assert.ok(Number.isInteger(perEye) && perEye > 100)
  for (let i = 0; i < position.count; i += stride) {
    const width = diameter(i), tip = diameter(i + 7)
    assert.ok(width > .00003 && width < .0001 && tip > 0 && tip < .1 * width)
    shades.add(color.getX(i))
  }
  assert.ok(shades.size > 15)

  const forward = v(0, 0, 1).transformDirection(root.getObjectByName('head')!.matrixWorld)
  const key = face.morphTargetDictionary!.blink, weights = face.morphTargetInfluences!
  const origin = (i: number) => lashes.getVertexPosition(i, v()).lerp(lashes.getVertexPosition(i + 16, v()), .5)
  for (const side of [0, 1]) for (const row of [.3, .82]) {
    const i = stride * (side * perEye + Math.floor(perEye * row))
    const rest = origin(i), tip = origin(i + 7)
    for (const blink of [0, .5, 1, 0]) {
      weights[key] = blink
      const root = origin(i)
      const ray = new Raycaster(root.clone().addScaledVector(forward, .008), forward.clone().negate(), 0, .016)
      // The upper lid can pass in front of the lower one at closure.
      assert.ok(ray.intersectObject(face, false).some(hit => Math.abs(hit.distance - .008) < .00038),
        `${lashes.name}: detached follicle at ${blink}`)
      if (blink === 1 && row === .3) {
        assert.ok(root.distanceTo(rest) > .006, 'upper roots do not follow the lid')
        assert.ok(origin(i + 7).sub(root).distanceTo(tip.clone().sub(rest)) > .001, 'no shaft rotation')
      }
    }
    assert.ok(rest.equals(origin(i)) && tip.equals(origin(i + 7)))
  }
}

function expressionHair(root: Group, who: Principal) {
  const face = skinned(root, 'Face'), brow = skinned(root, 'Brow fibres')
  const beard = skinned(root, who === 'Fortunato' ? 'Parted moustache' : 'Clipped beard')
  const lashes = skinned(root, 'Lash fibres')
  eyelashFit(root, face, lashes)
  const weights = face.morphTargetInfluences!
  for (const name of ['Hair', 'Sideburns and down', 'Gathered queue', 'Unbound crown fibres', brow.name, beard.name, lashes.name]) {
    const { map, normalMap } = mesh(root, name).material
    assert.ok(map instanceof DataTexture && normalMap instanceof DataTexture && map.generateMipmaps)
    assert.ok(map.image.height >= 1024 && normalMap.image.height >= 1024)
  }
  const { position, color } = face.geometry.attributes
  // The two atlas cards must not superimpose an old straight line on
  // the loose hairs when the forehead lifts or the expression changes.
  const y = bind(face, 'eyeL').y
  for (const i of face.geometry.index!.array) {
    if (color.getW(i) > .95 && position.getY(i) > y + .008 &&
      face.geometry.morphAttributes.position![face.morphTargetDictionary!.brow].getY(i) > .0012) {
      assert.fail('old brow chart is still rendered')
    }
  }
  for (const [m, key] of [[brow, 'brow'], [beard, 'speak'], [lashes, 'blink']] as const) {
    assert.equal(m.morphTargetInfluences, weights)
    assert.deepEqual(m.morphTargetDictionary, face.morphTargetDictionary)
    const index = face.morphTargetDictionary![key], start = weights[index]
    const offsets = m.geometry.morphAttributes.position![index]
    const probe = v()
    let i = 0, distance = 0
    for (let j = 0; j < offsets.count; j++) {
      const d = probe.fromBufferAttribute(offsets, j).length()
      if (d > distance) { i = j; distance = d }
    }
    const before = m.getVertexPosition(i, v())
    weights[index] = 1
    assert.ok(before.distanceTo(m.getVertexPosition(i, probe)) > .0012, `${m.name}: no ${key} motion`)
    weights[index] = start
    assert.ok(before.distanceTo(m.getVertexPosition(i, probe)) < 1e-8)
  }
}

function feet(a: Actor, planted: boolean) {
  const sole = skinned(a.root, 'Jewels'), p = v(), feet = new Set<string>()
  const { position, skinIndex } = sole.geometry.attributes
  const z = bind(sole, 'footL').z
  for (let i = 0; i < position.count; i++) {
    sole.getVertexPosition(i, p)
    assert.ok(p.y > -.006, `${a.root.name}: shoe through floor`)
    if (p.y > .002) continue
    const d = position.getZ(i) - z
    if (d < 0 || d > .11) feet.add(`${skinIndex.getX(i)}:${d < 0 ? 'heel' : 'ball'}`)
  }
  if (planted) assert.equal(feet.size, 4)
}

test('Poe · four fitted looks retain skin, apertures, joints and folds through the real detail worker', async t => {
  localStage(t)
  const original = globalThis.Worker, errors: unknown[] = []
  let jobs = 0
  class LocalWorker {
    onmessage?: (e: { data: Surface[] }) => void
    postMessage(parts: Surface[]) {
      jobs++
      try { this.onmessage!({ data: parts.map(refine) }) } catch (e) { errors.push(e); throw e }
    }
    terminate() {}
  }
  Object.assign(globalThis, { Worker: LocalWorker })
  t.after(() => Object.assign(globalThis, { Worker: original }))
  const scene = new Scene(), camera = new PerspectiveCamera(59, 1.6, .04, 220)
  const heads: number[][] = [], torsos: number[][] = []
  for (const who of cast) for (const civil of [false, true]) {
    const role = lead(who, civil), spec = portraitFor(role)
    assert.equal(spec.name, who)
    assert.equal(spec.donor, who === 'Montresor' ? 'nick' : 'tom')
    const a = await makeActor(role), { root } = a
    try {
      scene.add(root)
      pose(a, 'idle')
      assert.equal(root.userData.appearance, role)
      const face = skinned(root, 'Face'), coat = skinned(root, 'Fabric'), skeleton = face.skeleton
      assert.equal(skeleton.bones.length, 54)
      assert.deepEqual(Object.keys(face.morphTargetDictionary!), ['blink', 'speak', 'round', 'smile', 'brow', 'grief'])
      assert.deepEqual(Object.keys(coat.morphTargetDictionary!), ['sit', 'kneel'])
      assert.ok(coat.material.map instanceof DataTexture && coat.material.normalMap && coat.material.roughnessMap)
      if (!civil) { heads.push(sections(face, true)); torsos.push(sections(coat, false)) }
      hairline(root)
      const layers: Mesh[] = []
      root.traverse(m => { if (m instanceof Mesh) layers.push(m) })
      const base = layers.map(m => m.geometry)
      const triangles = () => layers.reduce((n, m) => n + m.geometry.index!.count / 3, 0)
      const low = triangles(), grip = point(a.leftHand)
      for (const m of layers) buffers(m, face)
      apertures(root)
      expressionHair(root, who)
      feet(a, true)
      camera.position.set(0, 1.53, 1.64)
      updateCastDetail(camera, scene)
      updateCastDetail(camera, scene)
      assert.deepEqual(errors, [])
      assert.ok(triangles() > 1.6 * low)
      assert.ok(point(a.leftHand).distanceTo(grip) < 1e-8)
      layers.forEach((m, i) => {
        if (m.parent === root || m.userData.refineAs) assert.notEqual(m.geometry, base[i])
        buffers(m, face)
      })
      apertures(root)
      expressionHair(root, who)
      for (const action of ['idle', 'talk', 'walk', 'sit', 'kneel', 'crouch', 'drink'] as const) {
        pose(a, action, 1.2, startle)
        assert.ok(skeleton.bones.every(b => b.matrixWorld.elements.every(Number.isFinite)))
        assert.deepEqual(coat.morphTargetInfluences, [Number(action === 'sit'), Number(action === 'kneel')])
        if (action === 'talk') assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.speak] > 0)
        if (action === 'walk' || action === 'sit' || action === 'kneel') feet(a, false)
        for (const m of layers) {
          if (m.userData.followsFace) assert.equal(m.morphTargetInfluences, face.morphTargetInfluences)
          if (m.userData.followsCloth) assert.equal(m.morphTargetInfluences, coat.morphTargetInfluences)
        }
      }
      const left = v(.219, 1.178, .392), right = v(-.157, 1.296, .38)
      a.act('reach', 1, 1, { ...cue, left, right })
      assert.ok(point(a.leftHand).distanceTo(left) < .001 && point(a.rightHand).distanceTo(right) < .001)
      t.diagnostic(`${role}: ${low} → ${triangles()} triangles; max ${Math.max(...layers.map(m => m.geometry.attributes.position.count))} vertices`)
      camera.position.z = 30
      updateCastDetail(camera, scene)
      assert.ok(layers.every((m, i) => m.geometry === base[i]))
    } finally { a.dispose() }
  }
  const rms = ([x, y]: number[][]) => 1000 * Math.sqrt(x.reduce((s, p, i) => s + (p - y[i]) ** 2, 0) / x.length)
  t.diagnostic(`RMS separation: ${rms(heads).toFixed(2)} mm skull; ${rms(torsos).toFixed(2)} mm torso`)
  assert.ok(rms(heads) > 2 && rms(torsos) > 4)
  assert.equal(jobs, 4)
})

test('Poe · the sober tasting changes clothes, not identities; concurrent costumes and donors stay isolated', async t => {
  localStage(t)
  for (const who of cast) {
    const role = lead(who), civil = lead(who, true), donor = await makeActor(portraitFor(role).donor)
    assert.notEqual(role, civil)
    const face = skinned(donor.root, 'Face'), before = face.geometry.attributes.position.array.slice()
    const binds = face.skeleton.boneInverses.map(m => m.clone())
    const [a, b, c] = await Promise.all([makeActor(role), makeActor(role), makeActor(civil)])
    try {
      for (const name of ['Silk mask', 'Roquelaire', 'Cap and bells', 'Conical cap', 'Bell 1']) {
        assert.equal(c.root.getObjectByName(name), undefined, `${civil}: ${name}`)
      }
      assert.equal(!!c.root.getObjectByName('Cocked tricorn'), who === 'Montresor')
      assert.ok(c.root.getObjectByName('Tatted jabot and cuffs'))
      assert.ok(a.root.getObjectByName(who === 'Montresor' ? 'Serpent signet' : 'Garnet cabochon'))
      const portrait = skinned(a.root, 'Face')
      assert.notDeepEqual(portrait.geometry.attributes.position.array, before)
      assert.deepEqual(portrait.geometry.attributes.position.array, skinned(c.root, 'Face').geometry.attributes.position.array)
      assert.notEqual(portrait.skeleton, skinned(b.root, 'Face').skeleton)
      assert.notDeepEqual(mesh(a.root, 'Fabric').geometry.attributes.position.array, mesh(c.root, 'Fabric').geometry.attributes.position.array)
      pose(a, 'idle', 0, startle)
      pose(b, 'idle')
      const wet = mesh(a.root, 'Fabric'), dry = mesh(b.root, 'Fabric')
      assert.notEqual(wet.material, dry.material)
      assert.ok(wet.material.color.r < dry.material.color.r && wet.material.roughness < dry.material.roughness)
      let disposed = 0
      wet.material.addEventListener('dispose', () => disposed++)
      dress(a, calm)
      assert.ok(wet.material.color.equals(dry.material.color))
      a.dispose()
      assert.equal(disposed, 1)
      assert.deepEqual(face.geometry.attributes.position.array, before)
      assert.ok(binds.every((m, i) => m.equals(face.skeleton.boneInverses[i])))
    } finally { a.dispose(); b.dispose(); c.dispose(); donor.dispose() }
  }
})

test('Poe · the silk is held at the bridge, the lined cloak draws shut and gathers above the ground', async t => {
  localStage(t)
  const a = await makeActor(lead('Montresor')), b = await makeActor(lead('Montresor'))
  t.after(a.dispose); t.after(b.dispose)
  const mask = a.root.getObjectByName('Silk mask')
  assert.ok(mask instanceof Group && mask.parent!.name === 'head')
  const cloth = mesh(a.root, 'Charcoal broadcloth'), lining = mesh(a.root, 'Wine damask lining')
  const panel = mesh(a.root, 'Black silk domino'), tie = mesh(a.root, 'Satin ties')
  const ray = new Raycaster(v(0, 1.22, .43), v(0, 0, -1), 0, .398)
  pose(a, 'idle', .15, { ...calm, cloak: 0, mask: 0 })
  assert.equal(mask.visible, false)
  assert.equal(ray.intersectObject(cloth, false).length, 0)
  const raised = mask.position.clone()
  dress(a, calm)
  a.root.updateMatrixWorld(true)
  assert.ok(mask.visible && Math.abs(mask.position.y - raised.y - .22) < .0001)
  assert.ok(Math.abs(raised.z - mask.position.z - .23) < .0001)
  const seam = panel.geometry.attributes.position
  assert.ok(Array.from({ length: seam.count }, (_, i) => v().fromBufferAttribute(seam, i)).some(p => p.length() < .00001))
  const outside = ray.intersectObject(cloth, false)[0], inside = ray.intersectObject(lining, false)[0]
  assert.ok(inside.distance - outside.distance > .002 && inside.distance - outside.distance < .009)
  const baseline = cloth.geometry.attributes.position.array.slice()
  const origin = point(mask), knot = tie.getVertexPosition(48, v())
  pose(b, 'kneel', .3, startle)
  assert.notEqual(mesh(b.root, cloth.name).geometry, cloth.geometry)
  assert.deepEqual(cloth.geometry.attributes.position.array, baseline)
  for (const action of ['sit', 'kneel', 'crouch', 'walk'] as const) {
    pose(a, action, .3, startle)
    assert.ok(tie.getVertexPosition(48, v()).distanceTo(knot) > .04)
    for (const m of [cloth, lining, mesh(a.root, 'Corded cloak edges')]) {
      const { position, normal } = m.geometry.attributes
      for (let i = 0; i < position.count; i++) {
        if (!(position.getY(i) > .025 && v().fromBufferAttribute(normal, i).length() > .98)) assert.fail(`${action} ${m.name} ${i}`)
      }
    }
  }
  pose(a, 'idle', .15)
  assert.deepEqual(cloth.geometry.attributes.position.array, baseline)
  assert.ok(point(mask).distanceTo(origin) < 1e-8 && tie.getVertexPosition(48, v()).equals(knot))
})

test('Poe · a conical crown clears the niche; all five castings and their tongues move and rewind', async t => {
  localStage(t)
  const a = await makeActor(lead('Fortunato')), { root } = a
  t.after(a.dispose)
  assert.ok(mesh(root, 'Parti-striped satin').material.map instanceof DataTexture)
  assert.ok(mesh(root, 'Striped breeches').material.map instanceof DataTexture)
  const metal = Array.from({ length: 5 }, (_, i) => mesh(root, `Hammered bell ${i + 1}`))
  const clappers = Array.from({ length: 5 }, (_, i) => mesh(root, `Clapper ${i + 1}`))
  const crown = [mesh(root, 'Conical cap'), mesh(root, 'Pierced bell lugs'), mesh(root, 'Couched gold and darts')]
  function sample(swing: number) {
    pose(a, 'idle', 1, { ...calm, swing, shock: Math.abs(swing) * .5 })
    let height = 0
    const q = v()
    for (const part of [...metal, ...clappers, ...crown]) {
      for (let i = 0; i < part.geometry.attributes.position.count; i++) {
        height = Math.max(height, part.getVertexPosition(i, q).applyMatrix4(part.matrixWorld).y)
      }
    }
    assert.ok(height > 1.915 && height < 2.045, `${height} m incl. tip`)
    return metal.map((m, i) => {
      assert.ok(m.material.metalness > .7 && m.parent === clappers[i].parent)
      return { centre: m.localToWorld(v(0, -.027)), strike: clappers[i].rotation.x }
    })
  }
  const left = sample(-1), right = sample(1)
  for (let i = 0; i < left.length; i++) {
    assert.ok(left[i].centre.distanceTo(right[i].centre) > .002, `fixed bell ${i}`)
    assert.notEqual(left[i].strike, right[i].strike)
  }
  assert.deepEqual(sample(-1), left)
})

test('Poe · direct and reverse entry into the real friendship and mask cues resolve the same fittings', async t => {
  localStage(t)
  const visit = settings[0].find(v => v.beat === 'carnival')!
  const book = volumes.find(row => row.id === 'amontillado')!.book
  const s = new Stage(book.settings[0].find(row => row.id === visit.id)!), duet = new Duet(s, visit)
  t.after(() => s.dispose())
  meeting(duet)
  const first = 10000 + at(23, 'Putting on'), seated = 10000 + at(23, 'drawing')
  const holding = (first + seated) * .5
  await s.prepare(holding)
  const { m, f } = duet
  assert.equal(m.root.name, lead('Montresor'))
  assert.equal(f.root.name, lead('Fortunato'))
  const mask = m.part('Silk mask')
  const snapshot = () => [point(mask), m.grip('left'), point(f.part('Clapper 3')), m.part('head').quaternion.clone()]
  const direct = snapshot()
  assert.equal(mask.visible, true)
  // A palm socket isn't the gripping surface. Check the actual deformed
  // left thumb against the silk at the middle of the raising action.
  s.scene.updateMatrixWorld(true)
  const skin = skinned(m.root, 'Face'), { skinIndex } = skin.geometry.attributes
  const silk = mesh(mask, 'Black silk domino'), surface = silk.geometry.attributes.position
  const local = silk.matrixWorld.clone().invert().multiply(skin.matrixWorld)
  const thumb = v(), cloth = v()
  let gap = Infinity
  for (let i = 0; i < skinIndex.count; i++) {
    if (!/^f1[123]L$/.test(skin.skeleton.bones[skinIndex.getX(i)].name)) continue
    skin.getVertexPosition(i, thumb).applyMatrix4(local)
    for (let j = 0; j < surface.count; j++) {
      gap = Math.min(gap, thumb.distanceToSquared(cloth.fromBufferAttribute(surface, j)))
    }
  }
  assert.ok(Math.sqrt(gap) < .009, `thumb misses the silk by ${Math.sqrt(gap) * 1000} mm`)
  s.tick(0, first - .01)
  assert.equal(mask.visible, false)
  s.tick(0, first)
  s.tick(0, holding)
  assert.deepEqual(snapshot(), direct)
  s.tick(0, seated + .3)
  assert.equal(mask.visible, true)
  s.tick(0, holding)
  assert.deepEqual(snapshot(), direct)
})
