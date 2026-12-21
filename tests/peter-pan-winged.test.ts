import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  ACESFilmicToneMapping, BufferAttribute, BufferGeometry, DataTexture, DirectionalLight, FogExp2, Group,
  LinearMipmapLinearFilter, Mesh, MeshPhysicalMaterial, PCFShadowMap, PerspectiveCamera, Raycaster,
  Scene, ShaderLib, SkinnedMesh, SRGBColorSpace, Vector3, type Material, type Object3D,
  type WebGLRenderer,
} from 'three'
import { WebGLPrograms } from 'three/src/renderers/webgl/WebGLPrograms.js'
import { makeActor, updateCastDetail, type Actor, type Pose } from '../src/cast'
import { measure } from '../src/cast/fitting/scalp'
import { animateWinged, winged, type WingedState } from '../src/cast/peter-pan/winged'
import { isPortrait, portraitFor } from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { localStage } from './stage-environment'

const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
const rest: WingedState = {
  phase: 1.3, flight: 0, glow: 0, damp: 0, wind: 0, swing: 0,
  pupil: 1.87, flush: 0, tears: 0, smile: .08, grief: 0,
}
const burst: WingedState = {
  phase: 4.763, flight: 1, glow: 1.63, damp: .87, wind: .58, swing: 1,
  pupil: 2.98, flush: .92, tears: .81, smile: -.12, grief: .47,
}
const snap = { steps: .13, stroke: .19, snap: true }
const names = ['tink', 'mab', 'cobweb', 'mermaid', 'mermaid2', 'mermaid3'] as const
type Name = typeof names[number]
type Layer = Mesh<BufferGeometry, MeshPhysicalMaterial>

function part(root: Object3D, name: string) {
  const m = root.getObjectByName(name)
  assert.ok(m instanceof Mesh && m.material instanceof MeshPhysicalMaterial, `${root.name}: ${name}`)
  return m as Layer
}
function mesh(root: Object3D, name: string) {
  const m = part(root, name)
  assert.ok(m instanceof SkinnedMesh, name)
  return m
}
function world(o: Object3D) { return o.getWorldPosition(v()) }
function vertex(m: Mesh, i: number) { return m.localToWorld(m.getVertexPosition(i, v())) }
function bind(m: SkinnedMesh, name: string) {
  const { bones, boneInverses } = m.skeleton
  return v().setFromMatrixPosition(boneInverses[bones.findIndex(b => b.name === name)]).negate()
}
function pose(a: Actor, state = rest, action: Pose = 'idle') {
  a.act(action, state.phase, .83, snap)
  const face = mesh(a.root, 'Face')
  const before = face.morphTargetInfluences!.slice()
  animateWinged(a, state)
  assert.deepEqual(face.morphTargetInfluences, before, 'costume pass overrode the mouth score')
  a.root.updateMatrixWorld(true)
}

function checkStreams(m: Mesh, face: SkinnedMesh) {
  const { geometry: g } = m, { position, uv, skinIndex, skinWeight, normal } = g.attributes
  const n = position.count
  assert.ok(g.index?.array instanceof Uint16Array && n > 0 && n < 65535, m.name)
  assert.equal(uv.count, n)
  assert.ok(m.receiveShadow)
  if (!m.castShadow) assert.match(m.name, /membrane|tear menisci|Brine on the hair/)
  for (const p of [position, ...g.morphAttributes.position ?? []]) {
    assert.ok(p.array.every(Number.isFinite), m.name)
    assert.equal(p.count, n)
  }
  assert.equal(g.morphAttributes.normal?.length, g.morphAttributes.position?.length)
  for (const i of g.index.array) {
    if (i >= n || !(normal.getX(i) || normal.getY(i) || normal.getZ(i))) assert.fail(`${m.name}: bad normal ${i}`)
  }
  if (!(m instanceof SkinnedMesh)) return
  assert.equal(m.skeleton, face.skeleton, m.name)
  assert.ok(skinIndex.array.every(i => i >= 0 && i < 54))
  const w = skinWeight.array
  for (let i = 0; i < w.length; i += 4) {
    if (w[i] + w[i + 1] + w[i + 2] + w[i + 3] !== 255) assert.fail(`${m.name}: weight ${i / 4}`)
  }
  if (m.userData.followsFace) {
    assert.equal(m.morphTargetInfluences, face.morphTargetInfluences)
    assert.deepEqual(m.morphTargetDictionary, face.morphTargetDictionary)
  }
}

// Section planes through the neutral, unscaled face and fitted body.
// Exclude the hair, ears, limbs, separate mantle, trimmings and tail.
function sections(m: SkinnedMesh, skull: boolean) {
  const { index, attributes: { position, skinIndex, color } } = m.geometry
  const levels = skull ? [-.088, -.062, -.039, -.015, 0, .024, .048, .079] : [.094, .148, .218, .29, .36, .435]
  const y0 = bind(m, skull ? 'eyeL' : 'hips').y
  const samples = levels.map(() => [0, 0, 0])
  const accept = Array.from({ length: position.count }, (_, i) => {
    const bone = m.skeleton.bones[skinIndex.getX(i)].name
    return skull ? bone === 'head' && color.getW(i) < .95 : /^(hips|waist|chest|neck)$/.test(bone)
  })
  const ids = index!.array
  for (let j = 0; j < ids.length; j++) {
    const a = ids[j], b = ids[j + (j % 3 === 2 ? -2 : 1)]
    if (!accept[a] || !accept[b]) continue
    const dy = position.getY(b) - position.getY(a)
    if (dy <= 0) continue
    levels.forEach((level, i) => {
      const t = (y0 + level - position.getY(a)) / dy
      if (t < 0 || t > 1) return
      const q = v().fromBufferAttribute(position, a).lerp(v().fromBufferAttribute(position, b), t)
      const row = samples[i]
      row[0] = Math.max(row[0], Math.abs(q.x))
      row[1] = Math.max(row[1], q.z)
      row[2] = Math.min(row[2], q.z)
    })
  }
  assert.ok(samples.every(([x, z, back]) => x > .024 && z > .015 && back < .04))
  return samples.flat()
}

function scalp(root: Group) {
  const head = mesh(root, 'Face'), hair = mesh(root, 'Hair')
  const centre = bind(head, 'eyeL').lerp(bind(head, 'eyeR'), .5).setZ(bind(head, 'head').z)
  const radius = measure(head.geometry, centre)
  const { roots, hairline } = hair.geometry.userData
  assert.ok(roots.length >= 200 && hairline.length >= 200)
  for (const i of [...roots, ...hairline]) {
    const q = v().fromBufferAttribute(hair.geometry.attributes.position, i).sub(centre)
    const r = q.length(), depth = radius(q.normalize()) - r
    assert.ok(depth > .0001 && depth < .001, `${root.name}: detached root ${i}: ${depth}`)
  }
}

function sockets(root: Group) {
  const face = mesh(root, 'Face'), eyes = mesh(root, 'Eyes'), lashes = mesh(root, 'Lash fibres')
  const key = face.morphTargetDictionary!.blink, morph = face.morphTargetInfluences!, start = morph[key]
  for (const side of ['R', 'L']) {
    const joint = root.getObjectByName(`eye${side}`)!
    const axis = v(0, 0, 1).transformDirection(joint.matrixWorld)
    const ray = new Raycaster(world(joint).addScaledVector(axis, .26), axis.negate(), 0, .3)
    const hit = ray.intersectObject(eyes, false)[0]
    assert.ok(hit?.uv && Math.abs(hit.uv.x - (side === 'L' ? .75 : .25)) < .003)
    assert.ok(Math.abs(hit.uv.y - .5) < .005)
    ray.far = hit.distance
    const i = (side === 'L' ? lashes.geometry.attributes.position.count / 2 : 0) + 42 * 9 * 6
    morph[key] = 0
    const origin = vertex(lashes, i), tip = vertex(lashes, i + 8).sub(origin)
    for (const blink of [0, 1, 0]) {
      morph[key] = blink
      const lid = ray.intersectObject(face, false).some(h => face.geometry.attributes.color.getW(h.face!.a) < .95)
      assert.equal(lid, !!blink, `${root.name} · ${side}: blink ${blink}`)
      if (!blink) for (const part of ['Hair', 'Lower tear menisci', 'Lash fibres']) {
        assert.equal(ray.intersectObject(mesh(root, part), false).length, 0, `${root.name} · ${part} across pupil`)
      }
      const p = vertex(lashes, i)
      if (blink) {
        assert.ok(p.distanceTo(origin) > .005, 'detached lash')
        assert.ok(vertex(lashes, i + 8).sub(p).distanceTo(tip) > .001, 'no roll on a blink')
      } else assert.ok(p.equals(origin))
    }
  }
  morph[key] = start
}

function digits(a: Actor) {
  const face = mesh(a.root, 'Face'), nails = mesh(a.root, 'Nail beds and cuticles')
  const { position, skinIndex } = nails.geometry.attributes
  const stride = position.count / 10, i = 15 * 9 + 7
  const seen = new Set<string>()
  for (let j = i; j < position.count; j += stride) {
    const name = face.skeleton.bones[skinIndex.getX(j)].name
    seen.add(name)
    const at = vertex(nails, j)
    const axis = vertex(nails, j - 1).sub(vertex(nails, j + 1))
      .cross(vertex(nails, j - 15).sub(vertex(nails, j + 15))).normalize()
    const ray = new Raycaster(at.clone().addScaledVector(axis, .004), axis.negate(), 0, .008)
    const skin = ray.intersectObject(face, false).find(hit => Math.abs(hit.distance - .004) < .0013)
    assert.ok(skin, `${a.root.name}: nail on ${name} separated from skin`)
  }
  assert.equal(seen.size, 10)
  if (a.root.name === winged.tink.role) {
    const perch = a.root.getObjectByName('Tear perch')!
    assert.equal(perch.parent?.name, 'f23R')
    assert.ok(world(perch).distanceTo(vertex(nails, i + stride)) < .0031)
  }
}

// Bake this one pose in memory before the ray fan. A SkinnedMesh raycast
// otherwise repeats the same morph and skin calculation for every ray.
function surface(m: SkinnedMesh) {
  const n = m.geometry.attributes.position.count, points = new Float32Array(3 * n)
  for (let i = 0; i < n; i++) vertex(m, i).toArray(points, i * 3)
  const g = new BufferGeometry().setIndex(m.geometry.index).setAttribute('position', new BufferAttribute(points, 3))
  return new Mesh(g, m.material)
}

function covered(root: Group) {
  const coat = mesh(root, 'Fabric')
  assert.ok(!coat.material.transparent && coat.material.opacity === 1)
  assert.ok(coat.material.map && coat.material.normalMap && coat.material.roughnessMap)
  // No cheek atlas copied onto bare shoulders or phantom legs. Only the
  // indexed portions of the donor count: morphs retain old vertex ids.
  const skin = mesh(root, 'Face'), neck = bind(skin, 'neck').y
  const { skinIndex, position } = skin.geometry.attributes
  for (const i of new Set(skin.geometry.index!.array)) {
    const joint = skin.skeleton.bones[skinIndex.getX(i)].name
    assert.doesNotMatch(joint, /^(foot|thigh|calf|hips|waist)/)
    if (Math.abs(position.getX(i)) < .25) assert.ok(position.getY(i) > neck - .072)
  }
  const h = world(root.getObjectByName('hips')!).y, cloth = surface(coat)
  for (const y of [.136, .273, .371, .478]) {
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * i / 5, d = v(Math.cos(a), 0, Math.sin(a))
      const ray = new Raycaster(v(0, h + y, 0), d, .04, .27)
      assert.ok(ray.intersectObject(cloth, false).length, `${root.name}: unclosed height ${y} at ${a}`)
    }
  }
  const used = new Set<string>()
  for (const i of coat.geometry.index!.array) {
    const id = coat.geometry.attributes.skinIndex.getX(i)
    used.add(skin.skeleton.bones[id].name)
  }
  for (const arm of ['armL', 'armR', 'elbowL', 'elbowR', 'twistL', 'twistR']) assert.ok(used.has(arm), arm)
}

function soles(root: Group) {
  const shoes = mesh(root, 'Jewels'), { skinIndex, position } = shoes.geometry.attributes
  const planted = new Set<string>()
  const p = v()
  for (let i = 0; i < position.count; i++) {
    shoes.getVertexPosition(i, p)
    if (p.y < -.002) assert.fail(`${root.name}: boot below floor`)
    if (p.y < .002) planted.add(shoes.skeleton.bones[skinIndex.getX(i)].name)
  }
  assert.ok(planted.has('footL') && planted.has('footR'))
}

test('Barrie · six distinct adult sculptures, fitted hair, opaque garments and live close-up buffers', async t => {
  localStage(t)
  assert.deepEqual(Object.keys(winged), names)
  const original = globalThis.Worker
  let jobs = 0
  const failed: unknown[] = []
  class Detail {
    onmessage?: (e: { data: Surface[] }) => void
    postMessage(request: Surface[]) {
      jobs++
      try { this.onmessage?.({ data: request.map(refine) }) } catch (e) { failed.push(e); throw e }
    }
    terminate() {}
  }
  Object.assign(globalThis, { Worker: Detail })
  t.after(() => Object.assign(globalThis, { Worker: original }))
  const scene = new Scene(), camera = new PerspectiveCamera(59, 1.6, .04, 220)
  const contours: { name: Name; skull: number[]; frame: number[] }[] = []
  for (const name of names) {
    const { role, scale } = winged[name]
    assert.ok(isPortrait(role) && role.startsWith(`peter-pan:${name}:`))
    const look = portraitFor(role)
    assert.ok(look.study.pigment[2] >= 18 && !look.young)
    const a = await makeActor(role), { root } = a
    try {
      scene.add(root)
      pose(a)
      const face = mesh(root, 'Face'), cloth = mesh(root, 'Fabric')
      assert.equal(face.skeleton.bones.length, 54)
      assert.equal(root.userData.appearance, role)
      assert.deepEqual(Object.keys(face.morphTargetDictionary!), ['blink', 'speak', 'round', 'smile', 'brow', 'grief'])
      assert.deepEqual(Object.keys(cloth.morphTargetDictionary!), ['sit', 'kneel'])
      const crown = mesh(root, 'Hair').geometry.attributes.position
      if (scale < 1) {
        let high = 0
        for (let i = 0; i < crown.count; i++) high = Math.max(high, crown.getY(i) * scale)
        assert.ok(high > .15 && high < .19 && (name !== 'tink' || high < .178))
      }
      contours.push({ name, skull: sections(face, true), frame: sections(cloth, false) })
      scalp(root)
      const parts: Mesh[] = []
      root.traverse(o => { if (o instanceof Mesh) parts.push(o) })
      const before = parts.map(m => m.geometry), grip = a.rightHand
      const count = () => parts.reduce((n, m) => n + m.geometry.index!.count / 3, 0)
      const low = count()
      for (const near of [false, true]) {
        pose(a)
        if (near) {
          camera.position.set(0, 1.53, .79)
          updateCastDetail(camera, scene)
          updateCastDetail(camera, scene)
          assert.deepEqual(failed, [])
          assert.ok(a.rightHand === grip)
        }
        parts.forEach((m, i) => {
          assert.equal(m.geometry !== before[i], near && (m.parent === root || !!m.userData.refineAs), m.name)
          checkStreams(m, face)
        })
        covered(root)
        if (scale < 1) soles(root)
        sockets(root)
        for (const action of ['talk', 'kneel', 'sit', 'crouch', 'reach'] as const) {
          pose(a, burst, action)
          assert.ok(face.skeleton.bones.every(b => b.matrixWorld.elements.every(Number.isFinite)))
          assert.deepEqual(cloth.morphTargetInfluences, [Number(action === 'sit'), Number(action === 'kneel')])
          if (action === 'talk') assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.speak] > 0)
        }
        const left = v(.219, 1.188, .344), right = v(-.183, 1.28, .328)
        a.act('reach', .42, 1, { ...snap, left, right })
        animateWinged(a, rest)
        root.updateMatrixWorld(true)
        assert.ok(a.leftHand.getWorldPosition(v()).distanceTo(left) < .001)
        assert.ok(a.rightHand.getWorldPosition(v()).distanceTo(right) < .001)
        digits(a)
      }
      t.diagnostic(`${role}: ${low} → ${count()} triangles, largest part ${Math.max(...parts.map(m => m.geometry.attributes.position.count))} vertices`)
      assert.ok(low > 340000 && count() > low + 165000)
      camera.position.z = 26
      updateCastDetail(camera, scene)
      assert.ok(parts.every((m, i) => m.geometry === before[i]))
    } finally { a.dispose() }
  }
  assert.equal(jobs, names.length)
  for (const key of ['skull', 'frame'] as const) {
    let minimum = Infinity
    for (const [i, a] of contours.entries()) for (const b of contours.slice(i + 1)) {
      const rms = Math.sqrt(a[key].reduce((n, x, j) => n + (x - b[key][j]) ** 2, 0) / a[key].length) * 1000
      assert.ok(rms > (key === 'skull' ? 2 : 4), `${a.name} vs ${b.name}: ${key} ${rms} mm`)
      minimum = Math.min(minimum, rms)
    }
    t.diagnostic(`Minimum pairwise ${key} separation ${minimum.toFixed(2)} mm`)
  }
})

function shader(m: Material) {
  const program = { ...ShaderLib.physical, uniforms: {} } as Parameters<Material['onBeforeCompile']>[0]
  m.onBeforeCompile(program, {} as WebGLRenderer)
  return program
}

test('Barrie · a flash, a dark hat and the poison: four independent wing joints and veins rewind', async t => {
  localStage(t)
  for (const name of ['tink', 'mab', 'cobweb'] as const) {
    const a = await makeActor(winged[name].role), { root } = a
    try {
      const joints = ['Forewing L', 'Forewing R', 'Hindwing L', 'Hindwing R'].map(n => root.getObjectByName(n)!)
      const films = joints.map(o => part(o, o.name + ' · membrane'))
      const ribs = joints.map(o => part(o, o.name + ' · veins'))
      const state = (s: WingedState) => {
        pose(a, s)
        return films.map(m => vertex(m, 84))
      }
      const reached = state(burst)
      for (const j of joints) assert.equal(j.parent?.name, 'chest')
      assert.equal(new Set(joints.map(j => j.rotation.y)).size, 4)
      for (const film of films) {
        const { material: m } = film
        assert.ok(m.transparent && m.opacity < .5 && !m.depthWrite && !film.castShadow)
        assert.ok(m.iridescence > .75 && m.iridescenceThicknessMap instanceof DataTexture)
        assert.ok(m.emissiveIntensity > 0 && film.morphTargetInfluences![0] > 0)
      }
      for (const rib of ribs) {
        assert.ok(rib.castShadow && !rib.material.transparent && rib.material.emissiveIntensity > 1)
        assert.ok(rib.geometry.index!.count / 3 > 16000)
      }
      // Look normally through the moving costa, then the space beside
      // it. A solid coloured wing or a vein texture cannot pass.
      const sheet = films[0], ray = new Raycaster()
      ray.ray.direction.set(0, 0, 1).transformDirection(sheet.matrixWorld)
      ray.far = .21
      const through = (i: number) => {
        ray.ray.origin.copy(vertex(sheet, i)).addScaledVector(ray.ray.direction, -.1)
        return ray.intersectObject(ribs[0], false).length > 0
      }
      assert.ok(through(43))
      assert.ok([11, 13, 17, 19, 24].some(i => !through(43 + i * 85)))
      const wet = mesh(root, 'Hair').material.clearcoat
      if (name === 'tink') {
        assert.ok(part(root, 'Forest mud').visible)
        assert.ok(part(root, 'Peening hammer and rivets').material.metalness > .7)
        assert.ok(!part(root, 'Square lawn yoke').material.transparent)
      }
      const weak = state({ ...burst, glow: .017, grief: .84, flight: .16 })
      assert.ok(ribs.every(m => m.material.emissiveIntensity > 0 && m.material.emissiveIntensity < .04))
      const folded = state(rest)
      assert.ok(ribs.concat(films).every(m => m.material.emissiveIntensity === 0))
      assert.ok(mesh(root, 'Hair').material.clearcoat < wet)
      if (name === 'tink') assert.ok(!part(root, 'Forest mud').visible)
      const beating = state({ ...burst, phase: burst.phase + .041 })
      for (let i = 0; i < 4; i++) {
        assert.ok(folded[i].distanceTo(reached[i]) > .23)
        assert.ok(weak[i].distanceTo(reached[i]) > .2)
        assert.ok(beating[i].distanceTo(reached[i]) > .03)
      }
      assert.deepEqual(state(burst), reached)
    } finally { a.dispose() }
  }
})

test('Barrie · no human legs: one continuous six-joint swimmer, a real contact surface and wet scales', async t => {
  localStage(t)
  for (const name of ['mermaid', 'mermaid2', 'mermaid3'] as const) {
    const a = await makeActor(winged[name].role), { root } = a
    try {
      const core = mesh(root, 'Caudal muscle'), fan = mesh(root, 'Caudal fan')
      const tip = root.getObjectByName('fluke')!, waist = root.getObjectByName('waist')!
      const joints = ['hips', 'thighL', 'calfL', 'footL', 'thighR', 'calfR', 'footR']
      for (const [i, bone] of joints.slice(1).entries()) assert.equal(root.getObjectByName(bone)?.parent?.name, joints[i])
      assert.equal(tip.parent?.name, 'footR')
      for (const n of ['Fabric', 'Trim', 'Jewels', 'Woven kelp · transverse bands']) {
        const coat = mesh(root, n), { skinIndex, skinWeight } = coat.geometry.attributes
        assert.ok(!coat.material.transparent)
        for (let i = 0; i < skinIndex.count; i++) for (let j = 0; j < 4; j++) {
          if (!skinWeight.getComponent(i, j)) continue
          const bone = coat.skeleton.bones[skinIndex.getComponent(i, j)].name
          if (joints.indexOf(bone) > 0) assert.fail(`${name}: ${n} still carries a leg`)
        }
      }
      for (const n of ['Scales · flank', 'Scales · peduncle']) {
        const m = mesh(root, n)
        assert.ok(m.material.iridescence > .63 && m.material.clearcoat > .7)
        assert.ok(m.material.normalMap instanceof DataTexture && m.material.iridescenceThicknessMap)
        assert.ok(m.geometry.attributes.uv.count > 29000)
      }
      const contact = () => {
        const p = world(tip)
        let gap = Infinity
        for (let i = 0; i < fan.geometry.attributes.position.count; i++) gap = Math.min(gap, vertex(fan, i).distanceTo(p))
        assert.ok(gap < .0001, `${name} marker not on the tail: ${gap}`)
        return p
      }
      const seam = () => {
        const surfaces = [surface(core), surface(mesh(root, 'Fabric'))]
        const hips = world(root.getObjectByName('hips')!)
        for (const h of [.029, .061, .087, .112]) for (let j = 0; j < 12; j++) {
          const a = j * Math.PI / 6
          const ray = new Raycaster(hips.clone().add(v(0, h, 0)), v(Math.sin(a), 0, Math.cos(a)), .002, 1.6)
          assert.ok(ray.intersectObjects(surfaces, false).length, `${name}: open waist at ${h}/${j}`)
        }
      }
      pose(a, burst)
      seam()
      const strike = contact()
      assert.ok(strike.z > .81 && strike.y > 1.21)
      assert.ok(Math.abs(world(waist).y - .96) < .016)
      assert.ok(mesh(root, 'Hair').material.clearcoat > .5)
      const gills = mesh(root, 'Auricular fins').morphTargetInfluences![0]
      const fins = mesh(root, 'Caudal rays').morphTargetInfluences![0]
      const locks = mesh(root, 'Wet locks L'), mid = locks.morphTargetInfluences!.slice()
      const brine = mesh(root, 'Brine on the hair L')
      assert.ok(brine.material.transparent && brine.material.clearcoat === 1 && !brine.castShadow)
      assert.deepEqual(brine.morphTargetInfluences, mid)
      pose(a, rest, 'sit')
      seam()
      assert.ok(Math.abs(world(waist).y - .633) < .004 && contact().z > .91)
      let bottom = Infinity
      for (let i = 0; i < core.geometry.attributes.position.count; i++) {
        const p = vertex(core, i)
        if (p.z < .39) bottom = Math.min(bottom, p.y)
      }
      assert.ok(Math.abs(bottom - .42) < .043, `${name} missed the rock ${bottom}`)
      pose(a, rest)
      seam()
      assert.ok(contact().y < 0)
      assert.ok(mesh(root, 'Auricular fins').morphTargetInfluences![0] < gills)
      assert.ok(mesh(root, 'Caudal rays').morphTargetInfluences![0] < fins)
      assert.notDeepEqual(locks.morphTargetInfluences, mid)
      const cruise = { ...rest, flight: 1 }
      pose(a, cruise)
      const swimming = contact()
      assert.ok(swimming.z < -.97)
      pose(a, { ...cruise, phase: cruise.phase + .41 })
      assert.ok(swimming.distanceTo(contact()) > .042)
      pose(a, burst)
      assert.deepEqual(contact(), strike)
      assert.deepEqual(locks.morphTargetInfluences, mid)
    } finally { a.dispose() }
  }
})

test('Barrie · living complexion, pupil, tears, varnish and glow are isolated across concurrent performances', async t => {
  localStage(t)
  for (const name of ['tink', 'mermaid'] as const) {
    const { role } = winged[name], donor = await makeActor(portraitFor(role).donor)
    const source = mesh(donor.root, 'Face'), coords = source.geometry.attributes.position.array.slice()
    const binds = source.skeleton.boneInverses.map(m => m.clone())
    const [a, b] = await Promise.all([makeActor(role), makeActor(role)])
    try {
      pose(a, burst)
      pose(b)
      const skin = mesh(a.root, 'Face'), other = mesh(b.root, 'Face')
      assert.notEqual(skin.skeleton, other.skeleton)
      const live = shader(skin.material), dry = shader(other.material)
      const pulse = live.uniforms.ppPulse, eyes = mesh(a.root, 'Eyes')
      assert.notEqual(pulse, dry.uniforms.ppPulse)
      assert.equal(pulse, shader(eyes.material).uniforms.ppPulse)
      assert.equal(pulse.value[0], burst.flush)
      assert.equal(pulse.value[2], burst.tears)
      assert.equal(pulse.value[3], burst.pupil)
      assert.equal(dry.uniforms.ppPulse.value[3], rest.pupil)
      assert.match(live.fragmentShader, /sampledDiffuseColor\.rgb \/ castGround/)
      assert.match(live.fragmentShader, /#define RE_Direct ppDiffuse/)
      assert.match(shader(eyes.material).fragmentShader, /refract\(/)
      const iris = eyes.material.map
      assert.ok(iris instanceof DataTexture && iris.colorSpace === SRGBColorSpace)
      assert.equal(iris.image.width, 2 * iris.image.height)
      assert.ok(iris.image.height >= 512 && iris.image.data instanceof Uint8Array)
      const colour = iris.image.data
      const offset = 4 * iris.image.height
      assert.ok(colour.some((v, i) => i % (2 * offset) < offset && Math.abs(v - colour[i + offset]) > 28))
      const chart = live.uniforms.ppChart.value
      assert.ok(chart instanceof DataTexture && chart.generateMipmaps && chart.minFilter === LinearMipmapLinearFilter)
      assert.ok(chart.image.width >= 1024 && chart.image.data?.some((v, i) => i % 4 === 3 && v > 177))
      assert.equal(chart, dry.uniforms.ppChart.value)
      const pores = live.uniforms.ppPores.value
      assert.ok(pores instanceof DataTexture && pores.image.width >= 768 && pores.generateMipmaps)
      assert.ok(pores.image.data?.some((v, i) => i % 4 === 2 && v > 199))
      assert.ok(pores.image.data?.some((v, i) => i % 4 === 3 && v > 219))
      let releases = 0, sheets = 0
      const layers = ['Eyes', 'Hair', 'Fabric', 'Lower tear menisci', name === 'tink' ? 'Forewing L · veins' : 'Caudal fan']
      for (const n of layers) {
        const m = part(a.root, n), inactive = part(b.root, n)
        assert.notEqual(m.material, inactive.material)
        assert.equal(m.geometry, inactive.geometry)
        m.material.addEventListener('dispose', () => releases++)
      }
      assert.ok(mesh(a.root, 'Fabric').material.roughness < mesh(b.root, 'Fabric').material.roughness)
      assert.ok(mesh(a.root, 'Lower tear menisci').material.opacity > mesh(b.root, 'Lower tear menisci').material.opacity)
      chart.addEventListener('dispose', () => sheets++)
      pores.addEventListener('dispose', () => sheets++)
      pose(a)
      assert.deepEqual(pulse.value, dry.uniforms.ppPulse.value)
      a.dispose()
      assert.equal(releases, layers.length)
      assert.equal(sheets, 0)
      b.dispose()
      assert.equal(sheets, 2)
      assert.deepEqual(source.geometry.attributes.position.array, coords)
      assert.ok(source.skeleton.boneInverses.every((m, i) => m.equals(binds[i])))
      assert.equal(donor.root.getObjectByName('thighR')?.parent?.name, 'hips')
    } finally { a.dispose(); b.dispose(); donor.dispose() }
  }
})

// Expand Three's actual materials for both render paths. Stop at source
// assembly; this runs without a graphics driver or browser.
function assemble(m: Layer, hdr: boolean) {
  const source: Record<string, string> = {}
  const gl = {
    VERTEX_SHADER: 'vert', FRAGMENT_SHADER: 'frag', createProgram() { return {} },
    createShader(type: string) { return type },
    shaderSource(type: string, text: string) { source[type] = text },
    attachShader() {}, compileShader() {}, linkProgram() {}, deleteProgram() {}, bindAttribLocation() {},
  }
  const renderer = {
    getContext: () => gl, getRenderTarget: () => hdr ? {} : null,
    state: { buffers: { depth: { getReversed: () => false } } },
    shadowMap: { enabled: true, type: PCFShadowMap }, outputColorSpace: SRGBColorSpace, toneMapping: ACESFilmicToneMapping,
  } as unknown as WebGLRenderer
  const probe = { isPMREMTexture: true, mipmaps: Array(9).fill({ width: 256 }) }
  const setup = [
    renderer, { get: () => hdr ? probe : null }, { has: () => false }, { precision: 'highp' },
    { releaseStatesOfProgram() {} }, { numPlanes: 0, numIntersection: 0 },
  ] as unknown as ConstructorParameters<typeof WebGLPrograms>
  const programs = new WebGLPrograms(...setup)
  const lights = {
    directional: [1], directionalShadowMap: [1], hemi: [1], sun: [], sunShadowMap: [], rectArea: [],
    point: [1, 2, 3], spot: [1], pointShadowMap: hdr ? [1] : [], spotShadowMap: hdr ? [] : [1],
    spotLightMap: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0,
  } as unknown as Parameters<WebGLPrograms['getParameters']>[1]
  const scene = new Scene()
  scene.fog = new FogExp2(0x395677, .006)
  const params = programs.getParameters(m.material, lights, [new DirectionalLight()], scene, m, [])
  const key = programs.getProgramCacheKey(params)
  const code = { ...params, uniforms: programs.getUniforms(m.material) }
  m.material.onBeforeCompile(code, renderer)
  programs.releaseProgram(programs.acquireProgram(code, key))
  assert.doesNotMatch(source.vert + source.frag, /#include\s+</)
  assert.match(source.frag, /#define USE_CLEARCOAT/)
  assert.match(source.frag, /#define USE_SHADOWMAP/)
  assert.equal(source.frag.includes('#define TONE_MAPPING'), !hdr)
  assert.equal(source.frag.includes('#define ENVMAP_TYPE_PMREM'), hdr)
  return source
}

test('Barrie · both light paths retain skin optics, moving irises and structural colour', async t => {
  localStage(t)
  const tink = await makeActor(winged.tink.role), jade = await makeActor(winged.mermaid.role)
  t.after(tink.dispose)
  t.after(jade.dispose)
  pose(tink, burst)
  pose(jade, burst)
  for (const hdr of [true, false]) {
    const skin = assemble(part(tink.root, 'Face'), hdr)
    assert.match(skin.frag, /#define USE_COLOR_ALPHA/)
    assert.match(skin.frag, /texture2D\(ppPores/)
    assert.match(skin.frag, /sampledDiffuseColor\.rgb \/ castGround/)
    assert.match(skin.frag, /#define RE_Direct ppDiffuse/)
    assert.match(skin.vert, /vPpSmile = saturate\(morphTargetInfluences/)
    const eyes = assemble(part(jade.root, 'Eyes'), hdr)
    assert.match(eyes.vert, /#define USE_SKINNING/)
    assert.match(eyes.vert, /getBoneMatrix\(ppHead\)/)
    assert.match(eyes.frag, /refract\(transpose\(vPpFrame\)/)
    for (const m of [part(tink.root, 'Forewing L · membrane'), part(jade.root, 'Scales · flank')]) {
      const { frag } = assemble(m, hdr)
      assert.match(frag, /#define USE_IRIDESCENCE_THICKNESSMAP/)
      assert.match(frag, /#define USE_NORMALMAP/)
    }
  }
})
