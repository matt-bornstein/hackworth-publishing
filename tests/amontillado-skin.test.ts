import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import {
  ACESFilmicToneMapping, DataTexture, DirectionalLight, FogExp2, LinearMipmapLinearFilter, Mesh, NoColorSpace,
  PCFShadowMap, PerspectiveCamera, Raycaster, RepeatWrapping, Scene, ShaderLib, SkinnedMesh, SRGBColorSpace,
  Vector3, type Material, type WebGLRenderer,
} from 'three'
import { WebGLPrograms } from 'three/src/renderers/webgl/WebGLPrograms.js'
import { makeActor, updateCastDetail, type Actor } from '../src/cast'
import { waterline } from '../src/cast/amontillado/dermis/meniscus'
import { sittings, stature, type Principal } from '../src/cast/amontillado/sittings'
import { complexion, polish } from '../src/cast/amontillado/skin'
import { portrait, type PortraitFit } from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { localStage } from './stage-environment'

const faces = ['Montresor', 'Fortunato'] as const
const parts = ['Face', 'Eyes', waterline]
const calm = { flush: 0, pallor: 0, sweat: 0, tears: 0 }
const cough = { flush: .8, pallor: .12, sweat: .53, tears: .98 }
const point = () => new Vector3()
const study = (who: Principal) => portrait(`test:amontillado:${who}:skin`, {
  name: who, ...sittings[who], hair: null, wardrobe() {},
  finish(f) {
    if (who === 'Fortunato') stature(f)
    const { face, eyes } = f, { map, normalMap, normalScale, roughnessMap, roughness } = face.material
    const before = [face, eyes].map(m => m.geometry.attributes.normal.array.slice())
    const bind = face.skeleton.boneInverses.map(m => m.clone())
    polish(f, who)
    assert.ok(face.material.map === map && face.material.normalMap === normalMap && face.material.roughnessMap === roughnessMap)
    assert.equal(face.material.roughness, roughness)
    assert.ok(face.material.normalScale.equals(normalScale))
    for (const [i, mesh] of [face, eyes].entries()) assert.deepEqual(mesh.geometry.attributes.normal.array, before[i])
    bind.forEach((matrix, i) => assert.ok(face.skeleton.boneInverses[i].equals(matrix)))
  },
})
const roles = faces.map(study)
function part(a: Actor, name: string) {
  const m = a.root.getObjectByName(name)
  assert.ok(m instanceof SkinnedMesh)
  return m as PortraitFit['face']
}
function shader(m: Material) {
  const code = { ...ShaderLib.physical, uniforms: {} } as Parameters<Material['onBeforeCompile']>[0]
  m.onBeforeCompile(code, {} as WebGLRenderer)
  return code
}

// Use Three's own production preprocessor, defines, unrolling and cache keys.
// Stop at shaderSource. Set GLSLANG_VALIDATOR to a local glslangValidator
// binary to compile and link each pair as GLSL ES 3.00, with no GL driver.
function validate(mesh: PortraitFit['face'], hdr: boolean) {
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
  const environment = { isPMREMTexture: true, mipmaps: Array(9).fill({ width: 256 }) }
  const setup = [
    renderer, { get: () => hdr ? environment : null }, { has: () => false }, { precision: 'highp' },
    { releaseStatesOfProgram() {} }, { numPlanes: 0, numIntersection: 0 },
  ] as unknown as ConstructorParameters<typeof WebGLPrograms>
  const programs = new WebGLPrograms(...setup)
  const lights = {
    directional: [1, 2], directionalShadowMap: [1], hemi: [1], sun: [], sunShadowMap: [], rectArea: [],
    point: [1, 2, 3, 4], spot: [1], pointShadowMap: hdr ? [1] : [], spotShadowMap: hdr ? [] : [1],
    spotLightMap: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0,
  } as unknown as Parameters<WebGLPrograms['getParameters']>[1]
  const scene = new Scene(), m = mesh.material
  scene.fog = new FogExp2(0x243245, .004)
  const parameters = programs.getParameters(m, lights, [new DirectionalLight()], scene, mesh, [])
  const key = programs.getProgramCacheKey(parameters)
  const code = { ...parameters, uniforms: programs.getUniforms(m) }
  m.onBeforeCompile(code, renderer)
  const program = programs.acquireProgram(code, key)
  programs.releaseProgram(program)
  assert.match(source.vert, /^#version 300 es\n/)
  assert.match(source.frag, /^#version 300 es\n/)
  assert.doesNotMatch(source.vert + source.frag, /#include\s+</)
  assert.match(source.vert, /#define USE_SKINNING/)
  assert.match(source.frag, /#define USE_CLEARCOAT/)
  if (hdr) assert.match(source.frag, /#define ENVMAP_TYPE_PMREM/)
  else assert.match(source.frag, /#define TONE_MAPPING/)
  const validator = process.env.GLSLANG_VALIDATOR
  if (validator) {
    const dir = mkdtempSync(join(tmpdir(), 'poe-dermis-'))
    try {
      const vert = join(dir, `${m.name}.vert`), frag = join(dir, `${m.name}.frag`)
      writeFileSync(vert, source.vert)
      writeFileSync(frag, source.frag)
      // glslang reserves 'average' (an unused helper in Three's common chunk).
      const result = spawnSync(validator, ['-l', '-Daverage=threeAverage', vert, frag], { encoding: 'utf8' })
      assert.ifError(result.error)
      assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`)
    } finally {
      rmSync(dir, { recursive: true })
    }
  }
  return key
}

test('Poe: both light paths retain the stock complexion shader and distinct optical programs', async t => {
  localStage(t)
  const keys = new Set<string>()
  for (const [i, role] of roles.entries()) {
    const a = await makeActor(role)
    t.after(a.dispose)
    complexion(a, calm)
    const skin = part(a, 'Face').material, { vertexShader, fragmentShader, uniforms } = shader(skin)
    assert.equal(skin.color.getHex(), sittings[faces[i]].study.pigment[0])
    assert.equal(uniforms.castBeard, skin.userData.stubble)
    assert.equal(uniforms.castBeard.value, sittings[faces[i]].stubble)
    assert.match(fragmentShader, /sampledDiffuseColor\.rgb \/ castGround/)
    assert.match(fragmentShader, /#define RE_Direct poeDirect/)
    assert.match(vertexShader, /vPoeAction = vec4\(morphTargetInfluences/)
    assert.match(fragmentShader, /dFdx\(poeCrease\)/)
    assert.match(shader(part(a, 'Eyes').material).fragmentShader, /refract\(/)
    for (const name of parts) {
      const mesh = part(a, name)
      assert.ok(mesh.material.customProgramCacheKey().startsWith(`amontillado:${faces[i]}:`))
      for (const hdr of [true, false]) keys.add(validate(mesh, hdr))
    }
  }
  assert.equal(keys.size, 12)
})

test('Poe: private pulse, stubble and disposal on overlapping performances and reverse seeks', async t => {
  localStage(t)
  const [a, b] = await Promise.all([makeActor(roles[1]), makeActor(roles[1])])
  t.after(a.dispose)
  t.after(b.dispose)
  const stock = await makeActor('tom')
  t.after(stock.dispose)
  complexion(stock, cough)
  assert.equal(part(stock, 'Face').material.userData.poePulse, undefined)
  complexion(a, { ...cough, pupil: 2.75 })
  complexion(b, calm)
  const live = parts.map(name => part(a, name).material)
  const code = live.map(m => shader(m))
  const eyes = part(b, 'Eyes').material
  assert.equal(code[1].uniforms.poePupil.value, 2.75)
  assert.equal(shader(eyes).uniforms.poePupil.value, 2.1)
  const maps = [code[0].uniforms.poeFacePlate.value, code[0].uniforms.poeFollicles.value, eyes.map]
  let releases = 0, textures = 0
  for (const m of maps) m.addEventListener('dispose', () => textures++)
  for (const [i, m] of live.entries()) {
    const other = part(b, parts[i]).material
    assert.notEqual(m, other)
    assert.equal(code[i].uniforms.poePulse, code[0].uniforms.poePulse)
    assert.deepEqual(code[i].uniforms.poePulse.value, [.8, .12, .53, .98])
    assert.deepEqual(shader(other).uniforms.poePulse.value, [0, 0, 0, 0])
    assert.equal(m.customProgramCacheKey(), other.customProgramCacheKey())
    assert.deepEqual(JSON.parse(JSON.stringify(m.userData)), m.userData)
    assert.ok(JSON.stringify(m.userData).length < 256)
    m.addEventListener('dispose', () => releases++)
  }
  const copy = live[0].clone()
  assert.equal(copy.customProgramCacheKey(), live[0].customProgramCacheKey())
  assert.equal(shader(copy).uniforms.castBeard, copy.userData.stubble)
  assert.notEqual(copy.userData.poePulse, live[0].userData.poePulse)
  copy.dispose()
  live[0].userData.stubble.value = .99
  assert.equal(part(b, 'Face').material.userData.stubble.value, sittings.Fortunato.stubble)
  complexion(a, { flush: -1, pallor: 2, tears: NaN, sweat: 0 })
  assert.deepEqual(code[2].uniforms.poePulse.value, [0, 1, 0, 0])
  complexion(a, calm)
  assert.equal(code[1].uniforms.poePupil.value, 2.1)
  complexion(a, cough)
  assert.deepEqual(code[1].uniforms.poePulse.value, [.8, .12, .53, .98])
  live.forEach((m, i) => assert.equal(m, part(a, parts[i]).material))
  a.dispose()
  assert.equal(releases, 3)
  assert.equal(textures, 0)
  b.dispose()
  assert.equal(textures, 3)
})

test('Poe: measured pigmentation, age, iris structure and small-scale relief on the generated plates', async t => {
  localStage(t)
  const cheeks: number[] = [], stroma: number[] = [], pink: number[] = []
  for (const role of roles) {
    const a = await makeActor(role)
    t.after(a.dispose)
    const { poeFacePlate, poeFollicles } = shader(part(a, 'Face').material).uniforms
    const face = poeFacePlate.value, detail = poeFollicles.value, eyes = part(a, 'Eyes').material.map
    for (const map of [face, detail, eyes]) {
      assert.ok(map instanceof DataTexture && map.generateMipmaps && map.minFilter === LinearMipmapLinearFilter)
      assert.equal(map.colorSpace, map === eyes ? SRGBColorSpace : NoColorSpace)
    }
    assert.equal(detail.wrapS, RepeatWrapping)
    const skin = face.image.data, n = face.image.width
    let cheek = 0, area = 0, spots = 0, vertical = 0, horizontal = 0
    const mouth = shader(part(a, 'Face').material).uniforms.poeFeatures.value[1]
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const k = 4 * (n * y + x), w = Math.abs(x * 240 / n - 120), h = y * 240 / n - 136
      if (w > 35 && w < 55 && h < -21 && h > -38) { cheek += skin[k + 2]; area++ }
      if (w < 18 && Math.abs(h - mouth + 1) < 6) {
        vertical += Math.abs(skin[k] - 127.5)
        horizontal += Math.abs(skin[k + 1] - 127.5)
      }
      if (skin[k + 3] > 165) spots++
    }
    assert.ok(spots > 100 && vertical > 1.18 * horizontal, `lip grooves ${vertical} vs ${horizontal}`)
    cheeks.push(cheek / area)
    const tile = detail.image.data as Uint8Array
    assert.ok(tile.some((x, i) => i % 4 === 2 && x > 219))
    assert.ok(tile.some((x, i) => i % 4 === 3 && x > 219))
    assert.ok(eyes instanceof DataTexture && eyes.image.data instanceof Uint8Array)
    const { height: d, width, data } = eyes.image
    assert.ok(d >= 512 && width === 2 * d)
    let fibres = 0, sum = 0, squares = 0, injection = 0, asymmetry = 0
    for (let y = 0; y < d; y++) for (let x = 0; x < d; x++) {
      const k = 4 * (y * width + x), r = Math.hypot(x + .5 - d / 2, y + .5 - d / 2) * 38 / d
      if (r < 1.9) assert.ok(data[k] <= 12) // no painted catchlight
      if (r > 3 && r < 5) {
        fibres++
        sum += data[k + 1]
        squares += data[k + 1] ** 2
        asymmetry += Math.abs(data[k] - data[k + 4 * d])
      }
      if (r > 7 && r < 11 && data[k] - data[k + 1] > 46) injection++
    }
    assert.ok(squares / fibres - (sum / fibres) ** 2 > 47 && asymmetry / fibres > 8)
    stroma.push(sum / fibres)
    pink.push(injection)
  }
  assert.ok(cheeks[1] > cheeks[0] + 11 && stroma[1] > 1.7 * stroma[0] && pink[1] > pink[0] * 1.8,
    `Montresor and Fortunato: cheek ${cheeks}, iris ${stroma}, injected sclera ${pink}`)
})

test('Poe: each wet crescent meets the lid and globe, with an exposed concave surface between them', async t => {
  localStage(t)
  for (const role of roles) {
    const a = await makeActor(role)
    t.after(a.dispose)
    const face = part(a, 'Face'), eye = part(a, 'Eyes')
    const skin = new Mesh(face.geometry, face.material), globe = new Mesh(eye.geometry, eye.material)
    const { position, uv } = part(a, waterline).geometry.attributes
    const ray = new Raycaster(point(), new Vector3(0, 0, -1), 0, .03)
    const count = [0, 0], exposed = [0, 0]
    for (let i = 0; i < position.count; i += 5) {
      const arc = uv.getY(i), side = Number(position.getX(i) > 0)
      if (arc && arc !== 1 && Math.abs(arc - .5) > .001) continue
      ray.ray.origin.fromBufferAttribute(position, i).z += .02
      const rim = ray.intersectObject(skin, false).find(h => skin.geometry.attributes.color.getW(h.face!.a) < .95)
      const hit = ray.intersectObject(globe, false)[0]
      if (!arc) assert.ok(rim && Math.abs(rim.distance - .02) < .00001)
      else if (arc === 1) assert.ok(hit && hit.distance < .02 && hit.distance > .01990)
      else {
        count[side]++
        if ((!rim || rim.distance > .02) && hit.distance > .02) exposed[side]++
      }
    }
    for (const side of [0, 1]) assert.ok(count[side] > 8 && exposed[side] / count[side] > .61)
  }
})

test('Poe: rotating irises, tear margins, speech and full lid closure survive the real refinement path', async t => {
  localStage(t)
  const original = globalThis.Worker
  let jobs = 0
  class DetailWorker {
    onmessage?: (e: { data: Surface[] }) => void
    postMessage(data: Surface[]) { jobs++; this.onmessage?.({ data: data.map(refine) }) }
    terminate() {}
  }
  Object.assign(globalThis, { Worker: DetailWorker })
  t.after(() => Object.assign(globalThis, { Worker: original }))
  for (const role of roles) {
    const a = await makeActor(role), { root } = a
    t.after(a.dispose)
    const face = part(a, 'Face'), eyes = part(a, 'Eyes'), wet = part(a, waterline)
    const base = face.geometry, globe = eyes.geometry, film = wet.geometry
    const camera = new PerspectiveCamera(59, 1.6, .04, 420), scene = new Scene()
    scene.add(root)
    camera.position.set(0, 1.65, .45)
    complexion(a, cough)
    assert.equal(wet.skeleton, face.skeleton)
    assert.equal(face.skeleton.bones.length, 54)
    assert.equal(wet.morphTargetInfluences, face.morphTargetInfluences)
    assert.deepEqual(wet.morphTargetDictionary, face.morphTargetDictionary)
    const n = film.attributes.normal
    for (let i = 0; i < n.count; i++) assert.ok(point().fromBufferAttribute(n, i).length() > .98)
    for (const near of [false, true, false]) {
      if (near) updateCastDetail(camera, scene)
      if (!near && face.geometry !== base) { camera.position.z = 14; updateCastDetail(camera, scene) }
      assert.equal(face.geometry !== base, near)
      assert.equal(eyes.geometry !== globe, near)
      assert.equal(wet.geometry, film)
      a.act('talk', .67, 1, { steps: .2, stroke: .24, snap: true })
      const m = face.morphTargetInfluences!, dict = face.morphTargetDictionary!
      assert.ok(m[dict.speak] > 0)
      root.updateMatrixWorld(true)
      if (!near && camera.position.z < 1) updateCastDetail(camera, scene)
      for (const side of ['eyeL', 'eyeR']) {
        const eye = root.getObjectByName(side)!
        const axis = point().set(0, 0, 1).transformDirection(eye.matrixWorld)
        const ray = new Raycaster(eye.getWorldPosition(point()).addScaledVector(axis, .3), axis.negate(), 0, .34)
        const hit = ray.intersectObject(eyes, false)[0]
        assert.ok(hit?.uv && Math.abs(hit.uv.x - (side === 'eyeL' ? .75 : .25)) < .003 && Math.abs(hit.uv.y - .5) < .005)
        ray.far = hit.distance
        for (const blink of [0, 1, 0]) {
          m[dict.blink] = blink
          const covered = ray.intersectObject(face, false).some(h => face.geometry.attributes.color.getW(h.face!.a) < .95)
          assert.equal(covered, !!blink)
          assert.equal(ray.intersectObject(wet, false).length, 0)
        }
      }
      m[dict.grief] = 0
      const start = wet.getVertexPosition(32, point())
      m[dict.grief] = 1
      assert.ok(wet.getVertexPosition(32, point()).distanceTo(start) > .0001)
      m[dict.grief] = 0
      assert.ok(wet.getVertexPosition(32, point()).distanceTo(start) < 1e-7)
    }
    a.dispose()
  }
  assert.equal(jobs, 2)
})
