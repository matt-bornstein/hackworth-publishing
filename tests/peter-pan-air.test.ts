import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { WebGLProgram } from 'three/src/renderers/webgl/WebGLProgram.js'
import { air } from '../src/volumes/peter-pan/air'
import { settings } from '../src/volumes/peter-pan/story'
import { phase } from '../src/volumes/peter-pan/time'
import { illuminate } from '../src/world/atmosphere'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

test('the fibres are lit by the current flame, its shadow and the fairy, in either render path', async t => {
  localStage(t)
  const v = settings[2][0]
  const s = new Stage({ ...v, async load() { throw new Error('No workshop in this lighting rehearsal') } })
  t.after(()=>s.dispose())
  s.inside = true
  const lamp = s.practical('Gaslight',{at:[3.808,2.285,-.84],color:0xffd296,intensity:19.6,range:9.6})
  const fairy = s.lightAt(-2.55,1.36,-3.3,0xffdc87,.67,3.9)
  fairy.name = 'Tinker Bell · living light'
  const sample = air(s,v)!
  s.script = { cues:[],details:[],sample(line) { sample(line-30000,phase(3,line-30000)) } }
  illuminate(s)
  await s.prepare(30003.3)
  const grains = s.live.getObjectByName('A draught at the casement')
  assert.ok(grains instanceof T.Points && grains.material instanceof T.ShaderMaterial)
  const m = grains.material
  assert.ok(m.depthTest && !m.depthWrite)
  const u = s.film!.uniforms, first = u.airTime.value
  assert.equal(u.airTime,m.uniforms.airTime)
  const observer = new T.PerspectiveCamera(81,.46,.04,420)
  const renderer = { getCurrentViewport: (v:T.Vector4)=>v.set(0,0,780,1690) } as T.WebGLRenderer
  const direct = () => {
    s.scene.updateMatrixWorld()
    grains.onBeforeRender(renderer,s.scene,observer,grains.geometry,m,s.live)
  }
  direct()
  assert.equal(u.lampMap.value,null)
  assert.equal(u.lampFlux.value.getHex(),0)
  const map = new T.WebGLCubeRenderTarget(8)
  const depth = new T.CubeDepthTexture(8)
  depth.compareFunction = T.LessEqualCompare
  lamp.shadow.map = Object.assign(map,{depthTexture:depth})
  direct()
  assert.equal(m.uniforms.halfHeight.value,845)
  assert.ok(m.uniforms.fairyAt.value.equals(fairy.position))
  assert.ok(m.uniforms.fairyFlux.value.equals(fairy.color.clone().multiplyScalar(.67)))
  assert.equal(m.uniforms.lampMap.value,depth)
  assert.ok(u.lampPosition.value.equals(lamp.position))
  assert.ok(u.lampFlux.value.equals(lamp.color.clone().multiplyScalar(19.6)))
  lamp.position.set(3.727,.464,-2.05)
  fairy.intensity = 0
  s.tick(4,30007.9)
  direct()
  s.film!.update(observer)
  assert.equal(m.uniforms.fairyFlux.value.getHex(),0)
  assert.equal(u.lampMap.value,depth)
  assert.ok(u.lampPosition.value.equals(lamp.position))
  assert.ok(Math.abs(u.airTime.value-phase(3,7.9))<1e-8)
  s.tick(3,30003.3)
  assert.equal(u.airTime.value,first)
  assert.equal(s.live.children.filter(o=>o.name===grains.name).length,1)
  for (const screen of [true,false]) {
    const sources:string[] = []
    const gl = { createProgram() {}, createShader() {}, compileShader() {}, attachShader() {}, linkProgram() {},
      shaderSource(_:unknown, source:string) { sources.push(source) } }
    new WebGLProgram({getContext:()=>gl} as unknown as T.WebGLRenderer,'fibres',{
      vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,defines:m.defines,
      precision:'highp',shaderName:m.name,shaderType:m.type,
      outputColorSpace:screen ? T.SRGBColorSpace : T.LinearSRGBColorSpace,
      toneMapping:screen ? T.ACESFilmicToneMapping : T.NoToneMapping,
    })
    assert.equal(sources.length,2)
    assert.doesNotMatch(sources.join('\n'),/#include|undefined/)
    assert.match(sources[1],/samplerCubeShadow lampMap/)
    assert.equal(sources[1].includes('#define TONE_MAPPING'),screen)
  }
})
