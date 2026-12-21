import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import * as T from 'three'
import { WebGLProgram } from 'three/src/renderers/webgl/WebGLProgram.js'
import { air } from '../src/volumes/peter-pan/flight/air'
import { ocean } from '../src/volumes/peter-pan/flight/sea'
import { settings } from '../src/volumes/peter-pan/story'
import { illuminate } from '../src/world/atmosphere'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

// Expand the real Three chunks for both paths, with the same shadow cube
// and directional comparison map as the performance. If glslang is on the
// machine it can also validate each resulting GLSL ES stage via stdin.
function assemble(m: T.ShaderMaterial,direct: boolean) {
  const sources: string[] = []
  const gl = { createProgram() {}, createShader() {}, compileShader() {}, attachShader() {}, linkProgram() {},
    shaderSource(_: unknown, source: string) { sources.push(source) } }
  new WebGLProgram({getContext:()=>gl} as unknown as T.WebGLRenderer,'flight',{
    vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,defines:m.defines,
    precision:'highp',shaderName:'Flight',shaderType:m.type,
    outputColorSpace:direct?T.SRGBColorSpace:T.LinearSRGBColorSpace,
    toneMapping:direct?T.ACESFilmicToneMapping:T.NoToneMapping,
    useFog:m.fog,fog:m.fog,fogExp2:m.fog,shadowMapEnabled:true,shadowMapType:T.PCFShadowMap,
    numLightProbes:0,numLightProbeGrids:0,numDirLights:2,numHemiLights:1,numRectAreaLights:0,
    numSunLights:0,numSunLightShadows:0,numDirLightShadows:1,numPointLights:5,numPointLightShadows:1,
    numSpotLights:1,numSpotLightShadows:0,numSpotLightMaps:0,numSpotLightShadowsWithMaps:0,
  })
  assert.equal(sources.length,2)
  assert.equal(sources[1].includes('#define TONE_MAPPING'),direct)
  for (const [i,source] of sources.entries()) {
    assert.doesNotMatch(source,/#include\s*<|undefined/)
    if (!process.env.GLSLANG_VALIDATOR) continue
    const result = spawnSync(process.env.GLSLANG_VALIDATOR,
      ['--stdin','-S',i?'frag':'vert','-l','-Daverage=threeAverage'],{input:source,encoding:'utf8'})
    assert.ifError(result.error)
    assert.equal(result.status,0,result.stdout+result.stderr)
  }
  return sources
}

test('The gas plumes, cloud banks, sky and shadowed swells assemble in direct light and HDR',async t=>{
  localStage(t)
  const v = settings[3].find(v=>v.beat==='plunge')!
  const s = new Stage({...v,async load(){ throw new Error('No cast in this shader test') }})
  t.after(()=>s.dispose())
  const details: NonNullable<Stage['script']>['details'] = []
  s.script = {cues:[],details,sample(line){ for (const draw of details) draw(1,line) }}
  const sky = air(s,v)
  sky.smoke([6,3,2],4)
  ocean(s,sky,-4.8,()=>-8)
  illuminate(s)
  await s.prepare()
  const programs = new Set<T.ShaderMaterial>()
  s.scene.traverse(o=>{
    if (o instanceof T.Mesh && o.material instanceof T.ShaderMaterial) programs.add(o.material)
  })
  assert.equal(programs.size,4)
  for (const direct of [false,true]) for (const mat of programs) {
    const [vertex,pixel] = assemble(mat,direct)
    if (mat.uniforms.shoals) {
      assert.match(vertex,/vPointShadowCoord/)
      assert.match(pixel,/getPointShadow\(pointShadowMap\[0\]/)
      assert.match(pixel,/backwash/)
    } else {
      assert.equal(mat.uniforms.source.value,s.sun)
      if (mat.uniforms.eddies) assert.match(pixel,/highp sampler3D eddies/)
    }
  }
})
