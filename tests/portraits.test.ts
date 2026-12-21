import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  DataTexture, Group, MeshPhysicalMaterial, PerspectiveCamera, Raycaster, ShaderLib, SkinnedMesh, Vector3,
  type BufferGeometry, type Material, type Object3D, type WebGLRenderer,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { makeActor, updateCastDetail, type Blocking, type Role } from '../src/cast'
import { tint } from '../src/cast/ensemble'
import { cuffs } from '../src/cast/fitting/seams'
import { finish, tailor } from '../src/cast/fitting/wardrobe'
import { installPortraits } from '../src/cast/gatsby/production'
import { performance } from '../src/cast/performance'
import {
  brush, dress, isPortrait, parting, portrait, portraitFor, whirl, type Body, type Portrait, type PortraitFit,
  type PortraitHair, type PortraitRole, type Study,
} from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { finishSurfaces } from '../src/cast/surfaces'
import { settings, type GatsbySetting } from '../src/story/settings'
import { actor, actorAt, names } from '../src/world/acting'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

// Small synthetic atelier studies. The two looks deliberately use the same
// person, display name and GLB, but not the same haircut, age or garment.
const study: Study = {
  skull: [3, 6, -3, -2, 1], planes: [-2, 4, 1, -4, -2, 4],
  orbit: [2, 2, 1.6, 5, 3, 1], nose: [7, 4, -2, 1, 1],
  mouth: [12, 9, 1, -1, 2], pigment: [0xad694e, 0x42797f, 39],
}
const crop: PortraitHair = {
  dye: [0x201610, 0x67472c], line: [45, 54, 47, 98, 118], loft: [6, 12],
  sweep: 14, crown: g => parting(g, 7, -3),
}
const snap = { steps: .21, stroke: .47, snap: true }
const point = (o: Object3D) => o.getWorldPosition(new Vector3())

function design(donor: Body, young = false, calls: string[] = []): Portrait {
  return {
    name: 'Atelier study', donor, study, young, stubble: .54,
    motion: [.033, 1.08, .118, .238, .697],
    hair: young ? null : { ...crop, crown(g) { calls.push('hair'); crop.crown(g) } },
    wardrobe(f: PortraitFit) {
      calls.push('wardrobe')
      const suit = tailor(f, {
        name: 'Fitted jacket', dye: 0x5d5e7e, arm: [81, 64, 59, 65, 43],
        frame: [[181, 142, 115], [young ? 142 : 174, 132, 105], [185, 154, 122], [193, 136, 111]],
      }, { dye: 0x382934, width: [65, 72, 67, 86] }, {
        last: 'deck', upper: 0x422414, edge: 0xc2783d, sole: 0x1e1922,
      })
      cuffs(suit, 0x6a4541)
      finish(suit)
    },
    finish(f) {
      calls.push('finish')
      assert.equal(f.fabric.material.name, 'Fitted jacket')
      f.fabric.material.color.set(0xc9b9a1)
    },
  }
}

function mesh(root: Object3D, name: string): SkinnedMesh<BufferGeometry, MeshPhysicalMaterial> {
  const part = root.getObjectByName(name)
  assert.ok(part instanceof SkinnedMesh, name)
  return part
}

function checkEyes(root: Group) {
  const face = mesh(root, 'Face'), eyes = mesh(root, 'Eyes'), head = root.getObjectByName('head')!
  const open = face.morphTargetInfluences!, lid = face.morphTargetDictionary!.blink
  const forward = new Vector3(0, 0, 1).transformDirection(head.matrixWorld)
  for (const side of ['eyeL', 'eyeR']) {
    const origin = point(root.getObjectByName(side)!).addScaledVector(forward, .21)
    const ray = new Raycaster(origin, forward.clone().negate(), 0, .25)
    const hit = ray.intersectObject(eyes, false)[0]
    assert.ok(hit, `${root.name} ${side}: empty socket`)
    ray.far = hit.distance
    const covered = () => ray.intersectObject(face, false).some(h => face.geometry.attributes.color.getW(h.face!.a) < .95)
    open[lid] = 0
    assert.ok(!covered(), `${root.name} ${side}: covered iris`)
    open[lid] = 1
    assert.ok(covered(), `${root.name} ${side}: exposed cornea`)
    open[lid] = 0
  }
}

function scene(t: TestContext, id: GatsbySetting['id'] = 'west') {
  const stage = new Stage(settings.flat().find(v => v.id === id)!)
  t.after(() => stage.dispose())
  return stage
}

test('resolution precedes model loading, labels, ensemble fits and instance props', async t => {
  const { roles } = localStage(t), s = new Stage(settings[0][0])
  const calls: string[] = [], spec = design('myrtle', false, calls)
  const role: PortraitRole = portrait('test:artist:matinee', spec)
  assert.equal(portrait('test:artist:matinee', spec), role)
  assert.throws(() => portrait(role, { ...spec }), /Duplicate/)
  assert.throws(() => portrait('guest', spec), /book-qualified/)
  assert.deepEqual(calls, [])
  const asked: [Role, string | undefined][] = []
  s.portrait = (raw, name) => { asked.push([raw, name]); return role }
  let fitted = 0
  const first = actor(s, 'guest', 0, 0, 0, 'idle', {
    mark: 10, color: '#ff00ff', prop: 'drink',
    fit(person) {
      fitted++
      assert.ok(actorAt(first) === person)
      assert.equal(person.rightHand.children.length, 1)
    },
  })
  const second = actor(s, 'lady', .84, -.4, 0, 'listen', { name: 'Alias', mark: 11, scale: .94 })
  assert.equal(actorAt(first), undefined)
  assert.deepEqual(asked, [['guest', undefined], ['lady', 'Alias']])
  assert.deepEqual([first.name, second.name], [spec.name, 'Alias'])
  assert.deepEqual(first.scale.toArray(), [1, 1, 1])
  assert.deepEqual(second.scale.toArray(), [.94, .94, .94])
  await s.prepare()
  assert.deepEqual([...roles], ['/cast/myrtle.glb'])
  assert.deepEqual(s.directions.map(d => d.label), [spec.name, 'Alias'])
  assert.deepEqual(calls, ['hair', 'wardrobe', 'finish'])
  assert.equal(fitted, 1)
  for (const p of [first, second]) {
    const rig = actorAt(p)!
    assert.equal(rig.root.name, role)
    assert.equal(rig.root.userData.appearance, role)
    assert.equal(rig.root.userData.rawRole, p === first ? 'guest' : 'lady')
    assert.equal(p.userData.rawRole, rig.root.userData.rawRole)
    assert.equal(mesh(p, 'Fabric').material.color.getHex(), 0xc9b9a1)
    assert.equal(mesh(p, 'Face').material.color.getHex(), study.pigment[0])
    assert.equal(mesh(p, 'Hair').material.color.getHex(), 0xffffff)
    assert.equal(mesh(p, 'Hair').material.map, null)
    assert.equal(p.getObjectsByProperty('name', 'Fittings').length, 1)
    assert.equal(p.getObjectsByProperty('name', 'Hair').length, 1)
  }
  // A stage-local selection never changes the classic name table.
  assert.equal(names.guest, 'A guest')
  const classic = scene(t)
  const stock = actor(classic, 'nick', 0, 0, 0, 'idle', { color: '#aa5533' })
  await classic.prepare()
  assert.equal(stock.name, names.nick)
  assert.equal(mesh(stock, 'Fabric').material.color.getHex(), 0xaa5533)
  s.dispose()
  assert.equal(actorAt(first), undefined)
  assert.equal(actorAt(second), undefined)
})

test('recoloring a walk-on keeps the fitted scalp shader and a private stubble control', async t => {
  localStage(t)
  const stage = scene(t)
  const key = portrait('test:crowd:reader', design('guest'))
  const pivot = actor(stage, key, 0, 0, 0, 'idle')
  await stage.prepare()
  const original = mesh(pivot, 'Face').material
  const color = tint(stage, actorAt(pivot)!, 'Face', 0x995434)!
  assert.ok(color !== original)
  const shader = { ...ShaderLib.physical, uniforms: {} } as Parameters<Material['onBeforeCompile']>[0]
  color.onBeforeCompile(shader, {} as WebGLRenderer)
  assert.match(shader.fragmentShader, /sampledDiffuseColor\.rgb \/ castGround/)
  assert.equal(shader.uniforms.castBeard, color.userData.stubble)
  assert.notEqual(color.userData.stubble, original.userData.stubble)
})

test('two registered looks retain independent near buffers, rigs, skin and pivots on a shared GLB', async t => {
  localStage(t)
  let uploads = 0
  class LocalWorker {
    onmessage?: (e: { data: Surface[] }) => void
    postMessage(request: Surface[]) {
      uploads++
      const data = request.map(refine)
      queueMicrotask(() => this.onmessage?.({ data }))
    }
    terminate() {}
  }
  Object.assign(globalThis, { Worker: LocalWorker })
  const s = scene(t)
  const donor = await makeActor('myrtle')
  t.after(donor.dispose)
  const template = mesh(donor.root, 'Face'), before = template.geometry.attributes.position.array.slice()
  const inverses = template.skeleton.boneInverses.map(m => m.clone())
  const a = portrait('test:same:adult', design('myrtle'))
  const b = portrait('test:same:young', design('myrtle', true))
  const pivots = [a, b, a].map((role, i) => actor(s, role, (i - 1) * .64, 0, 0, 'idle'))
  await s.prepare()
  s.scene.updateMatrixWorld(true)
  const roots = pivots.map(p => actorAt(p)!.root)
  const [one, young, other] = roots.map(root => mesh(root, 'Face'))
  const cloth = roots.map(root => mesh(root, 'Fabric').geometry)
  assert.ok(one.geometry === other.geometry && one.geometry !== young.geometry)
  assert.notDeepEqual(one.geometry.attributes.position.array, young.geometry.attributes.position.array)
  assert.notDeepEqual(cloth[0].attributes.position.array, cloth[1].attributes.position.array)
  assert.equal(roots[1].getObjectByName('Hair'), undefined)
  assert.ok(mesh(roots[0], 'Eyes').material.map instanceof DataTexture)
  assert.ok(one.material.map !== template.material.map && one.material.map !== young.material.map)
  assert.ok(one.material !== other.material && one.skeleton !== other.skeleton)
  assert.ok(one.material.userData.stubble !== other.material.userData.stubble)
  assert.equal(young.material.userData.stubble.value, 0)
  const shader = { ...ShaderLib.physical, uniforms: {} } as Parameters<Material['onBeforeCompile']>[0]
  one.material.onBeforeCompile(shader, {} as WebGLRenderer)
  assert.equal(shader.uniforms.castBeard, one.material.userData.stubble)
  assert.equal(shader.uniforms.castGround.value.getHex(), 0xe1ac8d)
  assert.match(shader.fragmentShader, /sampledDiffuseColor\.rgb \/ castGround/)
  one.material.userData.stubble.value = 0
  assert.equal(other.material.userData.stubble.value, .54)
  const base = [one, young, other].map(m => m.geometry)
  const grip = actorAt(pivots[0])!.rightHand
  const camera = new PerspectiveCamera(59, 1.6, .04, 420)
  camera.position.set(0, 1.43, 2.7)
  for (const root of roots) checkEyes(root)
  for (let i = 0; i < 4; i++) {
    updateCastDetail(camera, s.scene)
    await Promise.resolve()
  }
  assert.equal(uploads, 2)
  assert.ok(one.geometry === other.geometry && one.geometry !== young.geometry)
  for (const [i, part] of [one, young, other].entries()) {
    assert.ok(part.geometry.index!.count > base[i].index!.count)
    assert.equal(part.geometry.morphAttributes.position!.length, 6)
    assert.ok(part.geometry.attributes.position.array.every(Number.isFinite))
    assert.ok(part.castShadow && part.receiveShadow)
    checkEyes(roots[i])
  }
  assert.ok(grip === actorAt(pivots[0])!.rightHand)
  actorAt(pivots[0])!.act('talk', 1.1, 1, snap)
  assert.ok(one.morphTargetInfluences![one.morphTargetDictionary!.speak] > 0)
  const high = other.geometry
  pivots[0].visible = false
  updateCastDetail(camera, s.scene)
  assert.ok(one.geometry === base[0] && other.geometry === high)
  camera.position.z = 20
  updateCastDetail(camera, s.scene)
  assert.ok(other.geometry === base[2] && young.geometry === base[1])
  assert.deepEqual(template.geometry.attributes.position.array, before)
  template.skeleton.boneInverses.forEach((m, i) => assert.ok(m.equals(inverses[i])))
})

test('an overlapping stage handoff pins the look; a failed cut is retryable', async t => {
  localStage(t)
  const calls: string[] = [], spec = design('guest', false, calls)
  const key = portrait('test:handoff:actor', spec)
  const first = await makeActor(key), face = mesh(first.root, 'Face')
  let releases = 0
  face.geometry.addEventListener('dispose', () => releases++)
  const next = makeActor(key)
  first.dispose()
  const second = await next
  assert.equal(releases, 0)
  assert.ok(mesh(second.root, 'Face').geometry === face.geometry)
  second.dispose()
  second.dispose()
  assert.equal(releases, 1)
  const third = await makeActor(key)
  assert.deepEqual(calls, ['hair', 'wardrobe', 'finish'])
  third.dispose()

  let attempt = 0
  const retry = portrait('test:retry:actor', {
    ...spec, wardrobe(f) {
      if (!attempt++) throw new Error('missing buttons')
      spec.wardrobe(f)
    },
  })
  await assert.rejects(makeActor(retry), /missing buttons/)
  const actor = await makeActor(retry)
  assert.equal(attempt, 2)
  actor.dispose()
})

test('the fitted pianist plays over the keys; Tom and Daisy keep their opposite hand cues', async t => {
  localStage(t)
  const hall = scene(t, 'piano')
  installPortraits(hall)
  const player = actor(hall, 'guest', 0, 0, 0, 'piano', { name: 'Klipspringer', blocking: snap })
  await hall.prepare()
  const pianist = actorAt(player)!
  assert.equal(pianist.root.name, 'gatsby:ewing:keys')
  const start = point(pianist.rightHand)
  pianist.act('piano', 1.23, 1, snap)
  assert.ok(point(pianist.rightHand).distanceTo(start) > .02)
  // The stool is 1.424 m from the piano origin; the keys span .806–1 m.
  for (const finger of ['f33L', 'f33R']) {
    const { y, z } = point(player.getObjectByName(finger)!)
    assert.ok(Math.abs(y - .79) < .025 && z > .424 && z < .618, `${finger} at ${y}, ${z}`)
  }
  const kitchen = scene(t, 'eastKitchen')
  installPortraits(kitchen)
  const pivots = (['tom', 'daisy'] as const).map(part => actor(kitchen, part, 0, 0, 0, 'conspire', { blocking: snap }))
  await kitchen.prepare()
  const [right, left] = pivots.map(p => actorAt(p)!)
  assert.equal(right.root.name, 'gatsby:tom:lunch')
  assert.equal(left.root.name, 'gatsby:daisy:mirror')
  assert.ok(point(right.rightHand).z > point(right.leftHand).z + .3)
  assert.ok(point(left.leftHand).z > point(left.rightHand).z + .3)
})

test('short scripted seeks snap a walk-on to the mark without freezing its stride', async t => {
  localStage(t)
  const s = scene(t)
  const details: ((time: number, line: number) => void)[] = []
  s.script = { cues: [], details, sample(line) { details.forEach(fn => fn(line - 10, line)) } }
  const pivot = actor(s, 'nick', 0, 0, 0, (_, line) => line < 10.5 ? 'walk' : 'sit')
  await s.prepare()
  const at = (line: number) => {
    s.tick(.1, line)
    s.scene.updateMatrixWorld(true)
    return point(pivot.getObjectByName('footL')!)
  }
  assert.ok(at(10.12).distanceTo(at(10.42)) > .1)
  const walking = at(10.48)
  const seated = at(10.51)
  assert.ok(Math.abs(point(pivot.getObjectByName('hips')!).y - .54) < 1e-5)
  assert.ok(at(10.48).distanceTo(walking) < 1e-6)
  assert.ok(at(10.51).distanceTo(seated) < 1e-6)
})

test('a cue mutates grip and stride before a single solve; costume details run afterwards', async t => {
  localStage(t)
  const s = scene(t), role = portrait('test:blocking:grip', design('nick'))
  const details: ((time: number, line: number) => void)[] = []
  s.script = { cues: [], details, sample(line) { details.forEach(fn => fn(line - 10, line)) } }
  const motion: Blocking = { steps: 0, stroke: 0, snap: true }
  const target = new Vector3()
  let solves = 0
  const performer = actor(s, role, 0, 0, 0, (_, line) => {
    motion.steps = line % 1
    motion.stroke = (line % 1) * .6
    motion.right = target.set(-.21, 1.13 + .23 * motion.stroke, .27 + .19 * motion.steps)
    return 'walk'
  }, {
    blocking: motion,
    fit(rig) {
      const act = rig.act
      rig.act = (...args) => {
        solves++
        assert.equal(args[3], motion)
        act(...args)
      }
      details.push(() => { rig.root.getObjectByName('head')!.rotation.z += .23 })
    },
  })
  await s.prepare()
  const rig = actorAt(performer)!
  const at = (line: number) => {
    const before = solves
    s.tick(0, line)
    assert.equal(solves, before + 1)
    assert.ok(point(rig.rightHand).distanceTo(target) < 1e-5)
    assert.ok(rig.root.getObjectByName('head')!.rotation.z > .18)
    return point(rig.root.getObjectByName('footR')!)
  }
  const start = at(10.1)
  assert.ok(start.distanceTo(at(10.46)) > .1)
  assert.ok(start.distanceTo(at(10.1)) < 1e-6)
})

test('dressing Nick for the station uses the registered expression and wrist clearance, not the donor’s', async t => {
  localStage(t)
  const station = scene(t, 'penn')
  installPortraits(station)
  const role = station.portrait!('nick')
  assert.ok(isPortrait(role))
  const spec = portraitFor(role)
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const { scene: source } = await loader.loadAsync(`/cast/${spec.donor}.glb`)
  source.traverse(node => {
    if (node instanceof SkinnedMesh) {
      finishSurfaces(node)
      node.computeBoundingSphere()
    }
  })
  const root = dress(source, role)
  assert.equal(root.name, 'gatsby:nick:station')
  assert.equal(source.getObjectByName('Fittings'), undefined)
  const face = mesh(root, 'Face')
  const controls = performance(role, face, mesh(root, 'Fabric'), 0, 'nick')
  controls.act('idle', 0, 1, snap)
  const smile = face.morphTargetInfluences![face.morphTargetDictionary!.smile]
  assert.ok(Math.abs(smile - spec.motion[3]) < .01)
  controls.act('sit', 0, 1, snap)
  root.updateMatrixWorld(true)
  // Seated rest specifies the wrist height, not the grip inside the palm.
  assert.ok(Math.abs(point(root.getObjectByName('handL')!).y - spec.motion[4]) < .005)
})

test('all source keys support fitted hair, bare skin, expressions and tailored folds', async t => {
  localStage(t)
  const sources: Body[] = ['nick', 'gatsby', 'daisy', 'jordan', 'tom', 'myrtle', 'george', 'wolfshiem', 'guest', 'lady', 'henry']
  for (const [i, id] of sources.entries()) {
    const spec = design(id)
    if (i % 3 === 1) spec.hair = { ...crop, crown: g => brush(g, -2, .93, 4) }
    if (i % 3 === 2) spec.hair = { ...crop, crown: g => whirl(g, 2.4, -.3, 5) }
    const role = portrait(`test:all:${id}`, spec)
    const who = await makeActor(role)
    try {
      who.act('idle', 0, 1, snap)
      who.root.updateMatrixWorld(true)
      checkEyes(who.root)
      const face = mesh(who.root, 'Face'), hair = mesh(who.root, 'Hair'), coat = mesh(who.root, 'Fabric')
      assert.equal(face.skeleton.bones.length, 54)
      assert.equal(hair.geometry.userData.hairline.length, 240)
      assert.ok(hair.geometry.attributes.position.array.every(Number.isFinite))
      assert.equal(hair.material.map, null)
      assert.ok(coat.material.normalMap && coat.material.roughnessMap)
      who.act('kneel', .7, 1, snap)
      assert.deepEqual(coat.morphTargetInfluences, [0, 1])
    } finally {
      who.dispose()
    }
  }
})
