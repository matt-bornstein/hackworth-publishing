import assert from 'node:assert/strict'
import { spawnSync, type SpawnSyncReturns } from 'node:child_process'
import { test } from 'node:test'
import {
  ACESFilmicToneMapping, DataTexture, DirectionalLight, FogExp2, Mesh, PCFShadowMap, Quaternion,
  Raycaster, Scene, ShaderLib, SkinnedMesh, SRGBColorSpace, Vector3,
  type Material, type Object3D, type WebGLRenderer,
} from 'three'
import { WebGLPrograms } from 'three/src/renderers/webgl/WebGLPrograms.js'
import { makeActor, type Actor, type Pose } from '../src/cast'
import { animateCompany, company } from '../src/cast/peter-pan/company'
import { portraitFor, type PortraitFit } from '../src/cast/portrait'
import { localStage } from './stage-environment'

const v = () => new Vector3()
const snap = { steps: .208, stroke: .374, snap: true }
const shore = { phase: 1.41, damp: 0, flight: 0, smile: .06, grief: 0, flush: .03, pupil: 2.19, swing: 0, wind: 0, tears: 0 }
const squall = { phase: 2.65, damp: .91, flight: .81, smile: .14, grief: .45, flush: .73, pupil: 2.96, swing: -.91, wind: .79, tears: .71 }
const point = (o: Object3D) => o.getWorldPosition(v())

function cut(a: Actor, name: string) {
  const m = a.root.getObjectByName(name)
  assert.ok(m instanceof SkinnedMesh, `${a.root.name}: ${name}`)
  return m as PortraitFit['face']
}
function pose(a: Actor, action: Pose, state = shore) {
  a.act(action, state.phase, 1, snap)
  animateCompany(a, state)
  a.root.updateMatrixWorld(true)
}
function shader(m: Material) {
  const code = { ...ShaderLib.physical, uniforms: {} } as Parameters<Material['onBeforeCompile']>[0]
  m.onBeforeCompile(code, {} as WebGLRenderer)
  return code
}

// Stop Three at shaderSource. Optionally send the final GLSL ES source
// through an installed validator via stdin. No browser and no GL driver.
function compile(mesh: PortraitFit['face'], hdr: boolean) {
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
  const args = [
    renderer, { get: () => hdr ? probe : null }, { has: () => false }, { precision: 'highp' },
    { releaseStatesOfProgram() {} }, { numPlanes: 0, numIntersection: 0 },
  ] as unknown as ConstructorParameters<typeof WebGLPrograms>
  const programs = new WebGLPrograms(...args)
  const lights = {
    directional: [1, 2], directionalShadowMap: [1], hemi: [1], sun: [], sunShadowMap: [], rectArea: [],
    point: [1, 2, 3], spot: [1], pointShadowMap: hdr ? [1] : [], spotShadowMap: hdr ? [] : [1],
    spotLightMap: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0,
  } as unknown as Parameters<WebGLPrograms['getParameters']>[1]
  const scene = new Scene(), material = mesh.material
  scene.fog = new FogExp2(0x283745, .004)
  const params = programs.getParameters(material, lights, [new DirectionalLight()], scene, mesh, [])
  const key = programs.getProgramCacheKey(params)
  const spec = { ...params, uniforms: programs.getUniforms(material) }
  material.onBeforeCompile(spec, renderer)
  const program = programs.acquireProgram(spec, key)
  programs.releaseProgram(program)
  assert.match(source.vert, /#define USE_SKINNING/)
  assert.match(source.frag, /#define USE_CLEARCOAT/)
  assert.match(source.frag, hdr ? /#define ENVMAP_TYPE_PMREM/ : /#define TONE_MAPPING/)
  assert.doesNotMatch(source.vert + source.frag, /#include\s+</)
  const validator = process.env.GLSLANG_VALIDATOR
  if (validator) for (const stage of ['vert', 'frag']) {
    // `average` in Three's common chunk is reserved by older glslang.
    const result: SpawnSyncReturns<string> = spawnSync(validator, ['--stdin', '-S', stage, '-l', '-Daverage=threeAverage'],
      { encoding: 'utf8', input: source[stage] })
    assert.ifError(result.error)
    assert.equal(result.status, 0, `${mesh.name}/${stage}\n${result.stdout}\n${result.stderr}`)
  }
  return key
}

test('Barrie · real skin and iris programs, filtered relief and private reversible colour responses', async t => {
  localStage(t)
  const role = company.lily.role
  const donor = await makeActor(portraitFor(role).donor)
  t.after(donor.dispose)
  const stock = cut(donor, 'Face')
  const before = stock.geometry.attributes.position.array.slice()
  const matrices = stock.skeleton.boneInverses.map(m => m.clone())
  const a = await makeActor(role), b = await makeActor(role)
  t.after(a.dispose); t.after(b.dispose)
  pose(a, 'talk', squall)
  pose(b, 'idle')
  const eye = cut(a, 'Eyes'), face = cut(a, 'Face'), cloak = cut(a, 'Travelling blanket')
  const programs = new Set([true, false].flatMap(hdr => [compile(face, hdr), compile(eye, hdr)]))
  assert.equal(programs.size, 4)
  const skin = shader(face.material), lens = shader(eye.material), dry = shader(cut(b, 'Face').material)
  assert.match(skin.fragmentShader, /sampledDiffuseColor\.rgb \/ castGround/)
  assert.equal(skin.fragmentShader.match(/\bfloat chart\s*=/g)?.length, 1, 'the shared skin chart has one declaration')
  assert.match(skin.fragmentShader, /float ppHeadMask\s*=/)
  assert.match(skin.fragmentShader, /#define RE_Direct ppScatter/)
  assert.match(lens.fragmentShader, /refract\(/)
  assert.equal(skin.uniforms.castBeard, face.material.userData.stubble)
  assert.equal(skin.uniforms.ppTide, lens.uniforms.ppTide)
  assert.notEqual(skin.uniforms.ppTide, dry.uniforms.ppTide)
  assert.deepEqual(skin.uniforms.ppTide.value, [.73, .91, .71, 2.96])
  assert.deepEqual(dry.uniforms.ppTide.value, [.03, 0, 0, 2.19])
  for (const m of [skin.uniforms.ppPigment.value, skin.uniforms.ppPores.value, eye.material.map]) {
    assert.ok(m instanceof DataTexture && m.generateMipmaps && m.anisotropy >= 4)
    assert.ok(m.image.width >= 512 && m.image.height >= 512)
  }
  const iris = eye.material.map as DataTexture
  const { data, width, height } = iris.image
  assert.equal(width, height * 2)
  assert.ok(data instanceof Uint8Array && iris.colorSpace === SRGBColorSpace)
  const nasal: number[] = [], fibres = new Set<number>()
  let distinct = 0
  for (let y = 0; y < height; y++) for (let x = 0; x < height; x++) {
    const r = Math.hypot(x + .5 - height / 2, y + .5 - height / 2) * 38 / height
    const i = 4 * (x + y * width)
    if (r < 1.9) assert.ok(data[i] < 12, 'painted glint')
    if (r > 3 && r < 5) {
      fibres.add(data[i])
      if (Math.abs(data[i] - data[i + height * 4]) > 16) distinct++
    }
    if (r > 7 && r < 11 && data[i] - data[i + 1] > 26) nasal.push(i)
  }
  assert.ok(fibres.size > 50 && distinct > 1000 && nasal.length > 50)
  const other = cut(b, 'Travelling blanket')
  assert.equal(cloak.geometry, other.geometry)
  assert.notEqual(cloak.material, other.material)
  assert.notEqual(face.skeleton, cut(b, 'Face').skeleton)
  assert.ok(cloak.material.roughness < other.material.roughness)
  const record = () => [cloak.morphTargetInfluences!.slice(), cut(a, 'Interlaced braids').morphTargetInfluences!.slice(),
    cloak.material.color.clone(), cut(a, 'Lower tear film').material.opacity]
  const wet = record()
  const mouth = face.morphTargetInfluences!.slice()
  animateCompany(a, shore)
  assert.deepEqual(face.morphTargetInfluences, mouth)
  assert.notDeepEqual(record(), wet)
  assert.ok(cloak.material.color.equals(other.material.color))
  animateCompany(a, squall)
  assert.deepEqual(record(), wet)
  let release = 0
  for (const m of [cloak, face, eye]) m.material.addEventListener('dispose', () => release++)
  a.dispose()
  assert.equal(release, 3)
  assert.deepEqual(stock.geometry.attributes.position.array, before)
  assert.ok(matrices.every((m, i) => m.equals(stock.skeleton.boneInverses[i])))
  pose(b, 'sit', shore)
  assert.deepEqual(other.morphTargetInfluences!.slice(0, 2), [1, 0])
})

test('Barrie · the hands fixed backwards still solve the same grips; the silver swings from Cecco’s lobes', async t => {
  localStage(t)
  const a = await makeActor(company.noodler.role), cecco = await makeActor(company.cecco.role)
  t.after(a.dispose); t.after(cecco.dispose)
  const grip = new Vector3(-.17, 1.18, .347), target = new Vector3(.16, 1.23, .31)
  const wrist = a.rightHand.parent!
  const sample = () => {
    a.act('reach', 2.1, 1, { ...snap, left: target, right: grip })
    const before = wrist.quaternion.clone(), rotation = a.rightHand.getWorldQuaternion(new Quaternion())
    animateCompany(a, squall)
    assert.ok(Math.abs(before.angleTo(wrist.quaternion) - Math.PI) < 1e-6)
    assert.ok(point(a.leftHand).distanceTo(target) < .0001 && point(a.rightHand).distanceTo(grip) < .0001)
    assert.ok(a.rightHand.getWorldQuaternion(new Quaternion()).angleTo(rotation) < 1e-6)
    return a.root.getObjectByName('f13R')!.getWorldPosition(v())
  }
  const thumb = sample()
  animateCompany(a, squall)
  assert.ok(point(a.root.getObjectByName('f13R')!).equals(thumb))
  pose(a, 'kneel')
  assert.ok(sample().equals(thumb))
  const joints = ['Left piece of eight', 'Right piece of eight'].map(name => cecco.root.getObjectByName(name)!)
  for (const joint of joints) {
    assert.equal(joint.parent!.name, 'head')
    const coin = joint.children[0]
    assert.ok(coin instanceof Mesh && coin.material.metalness >= .75)
  }
  pose(cecco, 'talk')
  const silver = () => joints.map(j => j.localToWorld(new Vector3(0, -.023)))
  const rest = silver()
  animateCompany(cecco, squall)
  assert.ok(silver().every((p, i) => p.distanceTo(rest[i]) > .001))
  animateCompany(cecco, shore)
  assert.deepEqual(silver(), rest)
  const bill = await makeActor(company.bill.role)
  t.after(bill.dispose)
  const map = cut(bill, 'Exposed forearms').material.map
  assert.equal(cut(cecco, 'Exposed forearms').material.map, null)
  assert.ok(map instanceof DataTexture && map.generateMipmaps && map.image.width === 2 * map.image.height)
  assert.ok(map.image.data instanceof Uint8Array && map.image.data.some(x => x < 100))
})

test('Barrie · sewn props, actual eyelash and raisin contact, reversible changes and growth', async t => {
  localStage(t)
  const [plain, pudding, child, sailor, adult] = await Promise.all(
    (['liza', 'lizaPudding', 'tootles', 'tootlesSailor', 'tootlesGrown'] as const)
      .map(key => makeActor(company[key].role)))
  for (const a of [plain, pudding, child, sailor, adult]) {
    t.after(a.dispose)
    pose(a, 'idle')
  }
  assert.equal(plain.root.getObjectByName('Christmas pudding · raisin'), undefined)
  const face = cut(pudding, 'Face'), raisin = cut(pudding, 'Christmas pudding · raisin')
  for (const a of [plain, pudding]) assert.ok(cut(a, 'Maid’s cap'))
  assert.deepEqual(face.geometry.attributes.position.array, cut(plain, 'Face').geometry.attributes.position.array)
  const lash = cut(pudding, 'Lash fibres'), brow = cut(pudding, 'Brow fibres')
  for (const m of [raisin, lash, brow]) assert.equal(m.morphTargetInfluences, face.morphTargetInfluences)
  const axis = v().set(0, 0, 1).transformDirection(pudding.root.getObjectByName('head')!.matrixWorld)
  const values = face.morphTargetInfluences!, dict = face.morphTargetDictionary!
  values[dict.blink] = 0
  const start = 39 * 40
  const eyelid = () => lash.getVertexPosition(start, v()).lerp(lash.getVertexPosition(start + 16, v()), .5)
  const initial = eyelid()
  for (const blink of [0, .5, 1, 0]) {
    values[dict.blink] = blink
    const root = eyelid()
    const ray = new Raycaster(root.clone().addScaledVector(axis, .009), axis.clone().negate(), 0, .018)
    assert.ok(ray.intersectObject(face, false).some(h => Math.abs(h.distance - .009) < .00047))
    if (blink === 1) assert.ok(root.distanceTo(initial) > .005)
  }
  assert.ok(eyelid().equals(initial))
  for (const smile of [.02, .62, -.14]) {
    values[dict.smile] = smile
    const i = 12 * 25 + 12
    const centre = raisin.getVertexPosition(i, v()).lerp(raisin.getVertexPosition(i + 625, v()), .5)
    const ray = new Raycaster(centre, axis.clone().negate(), 0, .005)
    const hit = ray.intersectObject(face, false)[0]
    assert.ok(hit && Math.abs(hit.distance - .00211) < .00035)
  }
  for (const [actor, name, bone] of [
    [child, 'Bearskin cap', 'head'], [sailor, 'Sailor cap', 'head'], [child, 'Knocker sole', 'footR'],
  ] as const) {
    const m = cut(actor, name), joint = m.skeleton.bones.findIndex(b => b.name === bone)
    m.traverse(o => {
      if (!(o instanceof SkinnedMesh)) return
      const { skinIndex, skinWeight } = o.geometry.attributes
      for (let i = 0; i < skinIndex.count; i++) {
        if (skinIndex.getX(i) !== joint || skinWeight.getX(i) !== 1) assert.fail(`${name} cannot come off cleanly`)
      }
    })
  }
  assert.ok(cut(adult, 'Judge’s wig · nine rolls each side'))
  const metrics = (a: Actor) => {
    const { bones } = cut(a, 'Face').skeleton
    const size = (name: string) => bones.find(b => b.name === name)!.position.length()
    return [size('calfL'), size('elbowL'), size('f33L')]
  }
  const small = metrics(child), big = metrics(adult)
  assert.ok(small.every((x, i) => x < .953 * big[i]))
  assert.deepEqual(small, metrics(sailor))
  assert.notEqual(cut(child, 'Fabric').geometry, cut(sailor, 'Fabric').geometry)
  const [hat, bare] = await Promise.all([makeActor(company.starkey.role), makeActor(company.starkeyBare.role)])
  t.after(hat.dispose); t.after(bare.dispose)
  const tar = cut(hat, 'Tarpaulin')
  assert.equal(bare.root.getObjectByName('Tarpaulin'), undefined)
  assert.deepEqual(cut(hat, 'Face').geometry.attributes.position.array, cut(bare, 'Face').geometry.attributes.position.array)
  // The same brim and turnover as the loose prop on the stave at 8:121.
  const { bones, boneInverses } = tar.skeleton
  const rim = v().setFromMatrixPosition(boneInverses[bones.findIndex(b => b.name === 'head')]).negate()
    .add(new Vector3(0, .087, -.006))
  const probe = v(), extent = v()
  const scale = company.starkey.scale
  for (let i = 0; i < tar.geometry.attributes.position.count; i++) {
    probe.fromBufferAttribute(tar.geometry.attributes.position, i).sub(rim).multiplyScalar(scale)
    extent.max(probe)
  }
  assert.ok(extent.distanceTo(new Vector3(.207, .15717, .22)) < .0005)
  for (const name of ['Face', 'Hair', 'Temple and nape locks', 'Combed crown filaments']) {
    const { index, attributes: { position } } = cut(hat, name).geometry
    for (const i of index!.array) {
      probe.fromBufferAttribute(position, i).sub(rim).multiplyScalar(scale)
      if (probe.y < -.004) continue
      assert.ok(Math.hypot(probe.x / .11, probe.z / .122) < .99 && probe.y < .15, `${name}: tarpaulin clips`)
    }
  }
})
