import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import {
  ACESFilmicToneMapping, DataTexture, DirectionalLight, FogExp2, MeshPhysicalMaterial, NoColorSpace,
  PCFShadowMap, Scene, ShaderLib, SkinnedMesh, SRGBColorSpace, type WebGLRenderer,
} from 'three'
import { WebGLPrograms } from 'three/src/renderers/webgl/WebGLPrograms.js'
import { makeActor, type Actor } from '../src/cast'
import { animateLead, leads } from '../src/cast/peter-pan/leads'
import type { PortraitFit } from '../src/cast/portrait'
import { localStage } from './stage-environment'

const dry = { phase: 0, wind: 0, flight: 0, swing: 0, damp: 0, tears: 0, flush: 0, grief: 0, pupil: 1.92, smile: .12 }
const drowning = { ...dry, phase: 5.87, wind: .85, swing: -.44, damp: 1, tears: .87, flush: .95, grief: .8, pupil: 3.27 }
function part(a: Actor, name: string) {
  const m = a.root.getObjectByName(name)
  assert.ok(m instanceof SkinnedMesh && m.material instanceof MeshPhysicalMaterial)
  return m as PortraitFit['face']
}
function patch(m: MeshPhysicalMaterial) {
  const code = { ...ShaderLib.physical, uniforms: {} } as Parameters<MeshPhysicalMaterial['onBeforeCompile']>[0]
  m.onBeforeCompile(code, {} as WebGLRenderer)
  return code
}

// Exercise Three's real defines, chunk expansion, light unrolling and
// shader keys. No browser or WebGL driver. Optionally compile each final
// stage from stdin with the same local GLSLANG_VALIDATOR as the Poe suite.
function assemble(m: PortraitFit['face'], hdr: boolean) {
  const stages: Record<string, string> = {}
  const gl = {
    VERTEX_SHADER: 'vert', FRAGMENT_SHADER: 'frag', createProgram: () => ({}),
    createShader: (type: string) => type,
    shaderSource(type: string, source: string) { stages[type] = source },
    attachShader() {}, compileShader() {}, linkProgram() {}, deleteProgram() {}, bindAttribLocation() {},
  }
  const renderer = {
    getContext: () => gl, getRenderTarget: () => hdr ? {} : null,
    state: { buffers: { depth: { getReversed: () => false } } },
    shadowMap: { enabled: true, type: PCFShadowMap }, outputColorSpace: SRGBColorSpace, toneMapping: ACESFilmicToneMapping,
  } as unknown as WebGLRenderer
  const probe = { isPMREMTexture: true, mipmaps: Array(9).fill({ width: 256 }) }
  const args = [renderer, { get: () => hdr ? probe : null }, { has: () => false }, { precision: 'highp' },
    { releaseStatesOfProgram() {} }, { numPlanes: 0, numIntersection: 0 }] as unknown as ConstructorParameters<typeof WebGLPrograms>
  const programs = new WebGLPrograms(...args)
  const lights = {
    directional: [1], directionalShadowMap: [1], hemi: [1], sun: [], sunShadowMap: [], rectArea: [],
    point: [1, 2, 3], spot: [1], pointShadowMap: hdr ? [1] : [], spotShadowMap: hdr ? [] : [1],
    spotLightMap: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0,
  } as unknown as Parameters<WebGLPrograms['getParameters']>[1]
  const scene = new Scene()
  scene.fog = new FogExp2(0x49515b, .004)
  const spec = programs.getParameters(m.material, lights, [new DirectionalLight()], scene, m, [])
  const key = programs.getProgramCacheKey(spec)
  const code = { ...spec, uniforms: programs.getUniforms(m.material) }
  m.material.onBeforeCompile(code, renderer)
  const pair = programs.acquireProgram(code, key)
  programs.releaseProgram(pair)
  assert.match(stages.vert, /#define USE_SKINNING/)
  assert.match(stages.frag, /#define USE_CLEARCOAT/)
  assert.match(stages.frag, hdr ? /#define ENVMAP_TYPE_PMREM/ : /#define TONE_MAPPING/)
  for (const [stage, source] of Object.entries(stages)) {
    assert.match(source, /^#version 300 es/)
    assert.doesNotMatch(source, /#include\s*</)
    if (!process.env.GLSLANG_VALIDATOR) continue
    const result = spawnSync(process.env.GLSLANG_VALIDATOR,
      ['--stdin', '-S', stage, '-l', '-Daverage=threeAverage'], { input: source, encoding: 'utf8' })
    assert.ifError(result.error)
    assert.equal(result.status, 0, `${m.name} ${stage}: ${result.stdout}\n${result.stderr}`)
  }
  return key
}

test('Barrie · two light paths, expressive skin, rotating optical frame, wet margin and Hook’s sparks', async t => {
  localStage(t)
  const hook = await makeActor(leads.hook.role)
  t.after(hook.dispose)
  animateLead(hook, drowning)
  const programs = new Set<string>()
  for (const name of ['Face', 'Eyes', 'Lower tear menisci']) {
    const mesh = part(hook, name)
    for (const hdr of [false, true]) programs.add(assemble(mesh, hdr))
  }
  assert.equal(programs.size, 6)
  const skin = part(hook, 'Face').material, eyes = part(hook, 'Eyes').material
  const face = patch(skin), cornea = patch(eyes)
  assert.match(face.fragmentShader, /sampledDiffuseColor\.rgb \/ castGround/)
  // Shared colourStudy and the local dermis patch both expand in main().
  // Guard against redeclarations even without the optional compiler.
  for (const id of ['chart', 'grain']) {
    const declarations = face.fragmentShader.match(new RegExp(`\\b(?:float|vec[234])\\s+${id}\\s*=`, 'g'))
    assert.equal(declarations?.length, 1, id)
  }
  assert.match(face.fragmentShader, /#define RE_Direct ppDirect/)
  assert.match(face.vertexShader, /vPPAction = vec4\(morphTargetInfluences/)
  assert.match(face.fragmentShader, /dFdx\(crease\)/)
  assert.match(cornea.vertexShader, /transpose\(ppSkull\)\*ppEye/)
  assert.match(cornea.fragmentShader, /refract\(/)
  assert.equal(cornea.uniforms.ppHook.value, 1)
  assert.equal(cornea.uniforms.ppPupil.value, 3.27)
  assert.equal(face.uniforms.ppPulse, cornea.uniforms.ppPulse)
  const film = part(hook, 'Lower tear menisci')
  const fill = film.geometry.attributes.uv
  for (const start of [0, fill.count / 2]) {
    assert.equal(fill.getY(start), 0)
    assert.equal(fill.getY(start + fill.count / 2 - 1), 1)
  }
  assert.match(patch(film.material).vertexShader, /ppPulse\.w\*uv\.y\*uv\.y/)
  assert.equal(film.morphTargetInfluences, part(hook, 'Face').morphTargetInfluences)
  const chart = face.uniforms.ppMarks.value, micro = face.uniforms.ppPores.value
  assert.equal(chart.image.width, 1536)
  assert.equal(micro.image.width, 768)
  for (const map of [chart, micro]) {
    assert.equal(map.colorSpace, NoColorSpace)
    assert.ok(map.generateMipmaps)
    const bytes = map.image.data
    for (let channel = 0; channel < 4; channel++) {
      const levels = new Set<number>()
      for (let i = channel; i < bytes.length; i += 4 * 127) levels.add(bytes[i])
      assert.ok(levels.size > 16, `${map.name}: flat channel ${channel}`)
    }
  }
  assert.ok(eyes.map instanceof DataTexture)
  const { width, height, data } = eyes.map.image
  assert.ok(data)
  assert.equal(eyes.map.colorSpace, SRGBColorSpace)
  assert.deepEqual([width, height], [1024, 512])
  const n = 4 * (width * height / 2 + 256)
  assert.ok(data[n] < 15)
  assert.ok(data[n + 185] > data[n + 184] && data[n + 186] > data[n + 185], 'forget-me-not blue')
  assert.notDeepEqual(data.slice(n + 156, n + 248), data.slice(n + 2204, n + 2296), 'different iris fibres')
})

test('Barrie · a wet Peter cannot change another performance, costume, pigment plate or source rig', async t => {
  localStage(t)
  const donor = await makeActor('nick')
  t.after(donor.dispose)
  const stock = part(donor, 'Face')
  const points = stock.geometry.attributes.position.array.slice()
  const inverse = stock.skeleton.boneInverses.map(m => m.clone())
  const [a, b, captain] = await Promise.all([leads.peter, leads.peter, leads.peterCaptain].map(key => makeActor(key.role)))
  t.after(a.dispose); t.after(b.dispose); t.after(captain.dispose)
  animateLead(a, drowning)
  animateLead(b, dry)
  animateLead(captain, dry)
  const face = part(a, 'Face')
  const second = part(b, 'Face'), other = part(captain, 'Face')
  assert.ok(face.skeleton !== second.skeleton)
  assert.ok(face.geometry === second.geometry && face.geometry !== other.geometry)
  assert.deepEqual(face.geometry.attributes.position.array, other.geometry.attributes.position.array)
  assert.notDeepEqual(part(a, 'Fabric').geometry.attributes.position.array, part(captain, 'Fabric').geometry.attributes.position.array)
  const shader = patch(face.material), cold = patch(second.material), changed = patch(other.material)
  assert.ok(shader.uniforms.ppMarks.value === cold.uniforms.ppMarks.value)
  assert.ok(shader.uniforms.ppMarks.value !== changed.uniforms.ppMarks.value)
  assert.ok(shader.uniforms.ppMarks.value.image.data === changed.uniforms.ppMarks.value.image.data)
  assert.equal(patch(part(a, 'Eyes').material).uniforms.ppHook.value, 0)
  assert.equal(patch(part(b, 'Eyes').material).uniforms.ppPupil.value, dry.pupil)
  const pulse = shader.uniforms.ppPulse, resting = cold.uniforms.ppPulse
  assert.deepEqual(resting.value, [0, 0, 0, 0])
  const original = pulse.value.slice()
  assert.equal(original[0], drowning.flush)
  assert.equal(original[3], drowning.tears)
  let released = 0, plates = 0
  const privateSurfaces = ['Face', 'Eyes', 'Lower tear menisci', 'Hair', 'Fabric', 'Skeleton veins · 0']
  for (const name of privateSurfaces) {
    const active = part(a, name).material, quiet = part(b, name).material
    assert.ok(active !== quiet, name)
    assert.equal(active.customProgramCacheKey(), quiet.customProgramCacheKey())
    if (active.userData.pulse) assert.equal(patch(active).uniforms.ppPulse, pulse)
    else {
      assert.ok(active.roughness < quiet.roughness && active.color.r < quiet.color.r, `${name}: no uptake`)
    }
    active.addEventListener('dispose', () => released++)
  }
  for (const m of [shader.uniforms.ppMarks.value, shader.uniforms.ppPores.value, part(a, 'Eyes').material.map!]) {
    m.addEventListener('dispose', () => plates++)
  }
  const gust = part(a, 'Strays above the comb').morphTargetInfluences!.slice()
  animateLead(a, dry)
  assert.deepEqual(pulse.value, resting.value)
  assert.ok(part(a, 'Fabric').material.color.equals(part(b, 'Fabric').material.color))
  assert.notDeepEqual(part(a, 'Strays above the comb').morphTargetInfluences, gust)
  animateLead(a, drowning)
  assert.deepEqual(pulse.value, original)
  assert.deepEqual(part(a, 'Strays above the comb').morphTargetInfluences, gust)
  assert.deepEqual(stock.geometry.attributes.position.array, points)
  assert.ok(stock.skeleton.boneInverses.every((m, i) => m.equals(inverse[i])))
  a.dispose()
  assert.equal(released, privateSurfaces.length)
  assert.equal(plates, 0)
  b.dispose()
  assert.equal(plates, 3)
})
