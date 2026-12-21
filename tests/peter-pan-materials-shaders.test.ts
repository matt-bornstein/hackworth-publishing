import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import * as T from 'three'
import { WebGLPrograms } from 'three/src/renderers/webgl/WebGLPrograms.js'
import { volumes } from '../src/volumes/library'
import { soil } from '../src/volumes/peter-pan/forest/soil'
import { tidalStock } from '../src/volumes/peter-pan/lagoon/water'
import { stock } from '../src/volumes/peter-pan/materials'
import { surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

// Exercise Three's actual chunk expansion, UV defines and program selection.
// Capture the sources at shaderSource without starting a browser or GL driver.
function assemble(mesh: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>, hdr: boolean) {
  const source: Record<string,string> = {}
  const gl = {
    VERTEX_SHADER: 'vert', FRAGMENT_SHADER: 'frag', createProgram() { return {} },
    createShader(type: string) { return type },
    shaderSource(type: string, text: string) { source[type] = text },
    attachShader() {}, compileShader() {}, linkProgram() {}, deleteProgram() {}, bindAttribLocation() {},
  }
  const renderer = {
    getContext: () => gl, getRenderTarget: () => hdr ? {} : null,
    state: { buffers: { depth: { getReversed: () => false } } },
    shadowMap: { enabled: true, type: T.PCFShadowMap }, outputColorSpace: T.SRGBColorSpace, toneMapping: T.ACESFilmicToneMapping,
  } as unknown as T.WebGLRenderer
  const probe = { isPMREMTexture: true, mipmaps: Array(9).fill({ width: 256 }) }
  const setup = [
    renderer, { get: () => hdr ? probe : null }, { has: () => false }, { precision: 'highp' },
    { releaseStatesOfProgram() {} }, { numPlanes: 0, numIntersection: 0 },
  ] as unknown as ConstructorParameters<typeof WebGLPrograms>
  const programs = new WebGLPrograms(...setup)
  const lights = {
    directional: [1], directionalShadowMap: [1], hemi: [1], sun: [], sunShadowMap: [], rectArea: [],
    point: [1,2,3], spot: [1], pointShadowMap: hdr ? [1] : [], spotShadowMap: hdr ? [] : [1],
    spotLightMap: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0,
  } as unknown as Parameters<WebGLPrograms['getParameters']>[1]
  const scene = new T.Scene(), m = mesh.material
  scene.fog = new T.FogExp2(0x334455, .004)
  const params = programs.getParameters(m, lights, [new T.DirectionalLight()], scene, mesh, [])
  const key = programs.getProgramCacheKey(params)
  const shader = { ...params, uniforms: programs.getUniforms(m) }
  m.onBeforeCompile(shader, renderer)
  const program = programs.acquireProgram(shader, key)
  programs.releaseProgram(program)
  assert.match(source.vert, /^#version 300 es/)
  assert.match(source.frag, /^#version 300 es/)
  assert.doesNotMatch(source.vert + source.frag, /#include\s+</)
  assert.equal(source.frag.includes('#define TONE_MAPPING'), !hdr)
  assert.equal(source.frag.includes('#define ENVMAP_TYPE_PMREM'), hdr)
  assert.match(source.frag, /#define USE_SHADOWMAP/)
  assert.match(source.frag, /panCuts\(normalMap/)
  assert.match(source.frag, /panCuts\(roughnessMap/)
  assert.doesNotMatch(source.frag, /texture2D\(\s*aoMap,/)
  assert.match(source.frag, /computeSpecularOcclusion\( dotNV, ambientOcclusion/)
  assert.match(source.frag, /texture2D\(etchMap, detailUv\)/)
  const samplers = process.env.GLSLANG_VALIDATOR && link(process.env.GLSLANG_VALIDATOR, source)
  return { key, source, uniforms: shader.uniforms, samplers }
}

// Like the portrait suite, optionally link the exact GLSL ES 3.00 pair.
// Reflection checks that the AO alias doesn't allocate a fourth scan sampler.
function link(validator: string, source: Record<string,string>) {
  const dir = mkdtempSync(join(tmpdir(), 'barrie-stock-'))
  try {
    const vert = join(dir, 'stock.vert'), frag = join(dir, 'stock.frag')
    writeFileSync(vert, source.vert)
    writeFileSync(frag, source.frag)
    // Three's common chunk has an unused helper named "average", reserved by glslang.
    const result = spawnSync(validator, ['-l', '-q', '-Daverage=threeAverage', vert, frag], { encoding: 'utf8' })
    assert.ifError(result.error)
    assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`)
    for (const name of ['map', 'normalMap', 'roughnessMap', 'etchMap']) {
      assert.match(result.stdout, new RegExp(`^${name}:`, 'm'))
    }
    assert.doesNotMatch(result.stdout, /^aoMap:/m)
    // Include the light and probe textures, and count each array element.
    // glslang reports sampler2D, samplerCube and their shadow types in hex.
    let samplers = 0
    for (const match of result.stdout.matchAll(/type (?:8b5e|8b60|8b62|8dc5), size (\d+),/gi)) {
      samplers += Number(match[1])
    }
    assert.ok(samplers >= 4 && samplers <= 16, `${samplers} active texture units`)
    return samplers
  } finally {
    rmSync(dir, { recursive: true })
  }
}

test('Peter Pan: direct and HDR light on instanced deck, two-sided linen and tide-washed reef', async t => {
  localStage(t)
  const s = new Stage(volumes.find(v => v.id === 'peter-pan')!.book.settings[7][0])
  t.after(() => s.dispose())
  const g = new T.PlaneGeometry(2, 1)
  g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(12).fill(1), 3))
  const deck = new T.InstancedMesh(g, stock('plank', 0xffefdf, 1.2, .62).clone(), 3)
  deck.material.vertexColors = true
  const sail = new T.Mesh(g, stock('linen', 0xffffff, .27, .3).clone())
  sail.material.side = T.DoubleSide
  const field = {
    time: { value: 0 }, squall: { value: 0 }, seaHeight: { value: -.4 },
    night: { value: 0 }, sunDirection: { value: s.sun }, normalSampler: { value: new T.Texture() },
  }
  t.after(() => field.normalSampler.value.dispose())
  const rock = new T.Mesh(g, tidalStock(field, 'reef', 1.7))
  s.live.add(deck, sail, rock)
  await s.prepare()
  surfaceDetail(s)
  const keys = new Set<string>()
  for (const hdr of [false, true]) {
    const boards = assemble(deck, hdr), cloth = assemble(sail, hdr), reef = assemble(rock, hdr)
    if (boards.samplers) t.diagnostic(`${hdr ? 'HDR' : 'Direct'}: ${boards.samplers} deck, ${cloth.samplers} linen, ${reef.samplers} reef samplers`)
    assert.match(boards.source.vert, /#define USE_INSTANCING/)
    assert.match(boards.source.vert, /float\(gl_InstanceID\)/)
    assert.equal(boards.uniforms.stockWet.value, .62)
    assert.match(cloth.source.frag, /#define DOUBLE_SIDED/)
    assert.equal(cloth.uniforms.panFinish.value[0], 0, 'woven crossings must not be shuffled')
    assert.ok(cloth.uniforms.panFinish.value[2] < boards.uniforms.panFinish.value[2])
    assert.equal(reef.uniforms.seaHeight, field.seaHeight)
    assert.equal(reef.uniforms.normalSampler, field.normalSampler)
    assert.match(reef.source.frag, /waterline = seaHeight/)
    for (const program of [boards, cloth, reef]) keys.add(program.key)
  }
  assert.equal(keys.size, 6)
})

test('Peter Pan: forest earth accepts the moss bank and the three-scan snowy shoreline before soaking', async t => {
  localStage(t)
  const visit = volumes.find(v => v.id === 'peter-pan')!.book.settings[4][0]
  for (const site of ['cane', 'shore'] as const) {
    const s = new Stage(visit)
    t.after(() => s.dispose())
    soil(s, site, [])
    await s.prepare()
    surfaceDetail(s)
    const ground = s.fixed.children.find(o => o instanceof T.Mesh && o.geometry.attributes.bedMix)
    assert.ok(ground instanceof T.Mesh && ground.material instanceof T.MeshStandardMaterial)
    for (const hdr of [false, true]) {
      const { source, uniforms, samplers } = assemble(ground, hdr)
      if (samplers) t.diagnostic(`${hdr ? 'HDR' : 'Direct'}: ${samplers} ${site} samplers`)
      assert.match(source.frag, /panGrain = mix\(panGrain,[\s\S]+float panWater =/)
      assert.equal(uniforms.bankDye.value.name, site === 'shore' ? 'peter-pan/sand' : 'peter-pan/moss')
      assert.equal(!!uniforms.iceDye, site === 'shore')
    }
  }
})
