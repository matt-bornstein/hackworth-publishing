import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { WebGLProgram } from 'three/src/renderers/webgl/WebGLProgram.js'
import { settings as gatsby } from '../src/story/settings'
import { atmosphere } from '../src/volumes/amontillado/air'
import { phase } from '../src/volumes/amontillado/phrasing'
import { flambeau } from '../src/volumes/amontillado/props'
import { settings, type Visit } from '../src/volumes/amontillado/story'
import { illuminate } from '../src/world/atmosphere'
import { Lens } from '../src/world/lens'
import { Stage } from '../src/world/stage'
import { checkLighting } from './lighting'
import { checkHorizon } from './set-dressing'
import { localStage } from './stage-environment'

function studio(v: Visit) {
  const s = new Stage({ ...v, async load() { throw new Error('lighting rehearsal only') } })
  s.inside = v.beat !== 'carnival'
  return s
}

function palette(s: Stage) {
  const u = s.film!.uniforms
  return [s.exposure,s.scene.environmentIntensity,u.airTime.value,...u.medium.value.toArray(),
    ...s.scene.children.filter(o => o instanceof T.Light).flatMap(l => [
      l.intensity,...l.color.toArray(),...(l instanceof T.HemisphereLight ? l.groundColor.toArray() : []),
    ])]
}

// Exposed linear green on an 18% grey card facing +Z under the roof,
// with neither the torches nor the probe reaching it (direct fallback).
function shadedCard(s: Stage) {
  const sky = s.scene.children.find(o => o instanceof T.HemisphereLight)!
  const fill = s.scene.children.find((o): o is T.DirectionalLight => o instanceof T.DirectionalLight && !o.castShadow)!
  const light = sky.color.clone().lerp(sky.groundColor,.5).multiplyScalar(sky.intensity)
    .add(fill.color.clone().multiplyScalar(fill.intensity*fill.position.clone().normalize().z))
  return .18*s.exposure*light.g/Math.PI
}

test('the nine lighting cues survive the probe capture, hold and rewind without changing the fixtures', async t => {
  localStage(t)
  for (const [i,v] of settings[0].entries()) {
    const s = studio(v), below = v.horizon === 'cave'
    try {
      const intensity = below ? 1.45 : 14.6
      const lamp = s.practical('Wick', {
        at:[-.47,2.64,.52],aim:below ? undefined : [0,1,0],range:7.8,near:.15,color:0xffbc74,intensity,
      })
      const torches = below ? [lamp as T.PointLight,s.lightAt(.6,1.6,0,0xffbc74,1.31,7.8)]
        : v.beat === 'descent' ? [-1.12,-.74].map(x => s.lightAt(x,1.8,-.48,0xffbc74,1.45,7.8)) : []
      const sample = atmosphere(s,v,torches)
      s.script = { cues:[], details:[], sample(line) { sample(line-10000,phase(line-10000)) } }
      illuminate(s)
      const lights = s.scene.children.filter(o => o instanceof T.Light)
      await s.prepare()
      s.scene.updateMatrixWorld()
      assert.equal(checkLighting(s),lamp)
      checkHorizon(s,new Set())
      assert.equal(!!s.live.getObjectByName('Salt and fallen lime'),below)
      if (v.beat === 'wall' || v.beat === 'midnight') {
        assert.ok(shadedCard(s) > .019 && shadedCard(s) < .035, 'retain texture in the unlit face of the wall')
      }
      const start = palette(s)
      const last = (settings[0][i+1]?.line ?? 10090)-.001
      s.tick(17,last)
      const end = palette(s)
      assert.ok([...start,...end].every(Number.isFinite))
      s.tick(3,last)
      assert.deepEqual(palette(s),end)
      // Include local extinction as well as the shared exponential fog.
      const opticalDepth = (40*(s.scene.fog as T.FogExp2).density)**2 + 16*s.film!.uniforms.medium.value.x
      assert.ok(1-Math.exp(-opticalDepth) < .14)
      s.scene.environmentIntensity = .648
      s.tick(0,v.line)
      assert.deepEqual(palette(s),start)
      assert.deepEqual(s.scene.children.filter(o => o instanceof T.Light),lights)
      assert.equal(lamp.intensity,intensity)
    } finally { s.dispose() }
  }
})

async function crypt(at: number) {
  const v = settings[0].find(v => v.beat === 'midnight')!, s = studio(v)
  const m = flambeau(s,true), f = flambeau(s,false)
  const light = atmosphere(s,v,[m.light,f.light])
  s.script = { cues:[], details:[], sample(line) {
    const p = line-10000, time = phase(p)
    m.root.position.set(-.6,1.2,p < 89 ? .5 : -.71)
    m.root.rotation.x = p < 89 ? -.45 : -1.51
    m.burn(time,p < 89.75 ? .42 : 0,.26)
    f.burn(time,p < 89.75 ? .21 : 0,-.11)
    const before = [m.light.intensity,f.light.intensity,...m.light.position.toArray()]
    light(p,time)
    assert.deepEqual([m.light.intensity,f.light.intensity,...m.light.position.toArray()],before)
  } }
  illuminate(s)
  await s.prepare(10000+at)
  s.scene.updateMatrixWorld()
  return { s, m }
}

test('a direct jump to the cold wall retains readable light, then restores warm bounce with the torches', async t => {
  localStage(t)
  const { s } = await crypt(78), direct = await crypt(89.75)
  t.after(() => { s.dispose(); direct.s.dispose() })
  const sky = s.scene.children.find(o => o instanceof T.HemisphereLight)!
  const start = palette(s), opening = s.exposure
  const strength = sky.intensity
  assert.ok(sky.groundColor.r > sky.groundColor.b)
  s.tick(88,10089.75)
  assert.deepEqual(palette(s),palette(direct.s))
  assert.ok(s.exposure > opening && sky.groundColor.b > sky.groundColor.r)
  assert.ok(sky.intensity <= strength,'open the iris; do not brighten the sky when the brands die')
  assert.ok(shadedCard(s) > .025 && shadedCard(s) < .05)
  assert.ok(s.scene.children.some(o => o instanceof T.DirectionalLight && o.castShadow && o.intensity > 0))
  s.tick(0,10078)
  assert.deepEqual(palette(s),start)
})

// Mirror the renderer's allocation order: depth targets first exist inside
// the geometry render, after the performance has sampled the lights.
function shadows(key: T.PointLight | T.SpotLight | T.DirectionalLight) {
  const cube = key instanceof T.PointLight
  const map = cube ? new T.WebGLCubeRenderTarget(8) : new T.WebGLRenderTarget(8,8)
  const depth = cube ? new T.CubeDepthTexture(8) : new T.DepthTexture(8,8)
  depth.compareFunction = T.LessEqualCompare
  key.shadow.map = Object.assign(map,{ depthTexture:depth })
  if (!cube) key.shadow.updateMatrices(key)
}

function draw(lens: Lens, s: Stage, camera: T.PerspectiveCamera) {
  const passes: T.ShaderMaterial[] = []
  lens.render({
    setRenderTarget() {},
    render(o: T.Object3D) {
      if (o instanceof T.Mesh) return passes.push(o.material)
      assert.equal(o,s.scene)
      s.scene.updateMatrixWorld()
      o.traverse(l => {
        if ((l instanceof T.PointLight || l instanceof T.SpotLight || l instanceof T.DirectionalLight)
          && l.castShadow && !l.shadow.map) shadows(l)
      })
    },
  } as unknown as T.WebGLRenderer,s,camera)
  assert.equal(passes.length,4)
  return passes
}

// Capture Three's real WebGL2 source after chunk expansion and colour-space
// selection, without asking Node's mock canvas for a browser or GPU.
function assemble(m: T.ShaderMaterial, screen: boolean) {
  const shaders: string[] = []
  const gl = { createProgram() {}, createShader() {}, compileShader() {}, attachShader() {}, linkProgram() {},
    shaderSource(_: unknown, source: string) { shaders.push(source) } }
  new WebGLProgram({ getContext:() => gl } as unknown as T.WebGLRenderer,'air',{
    vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,defines:m.defines,
    precision:'highp',shaderName:m.name,shaderType:m.type,
    outputColorSpace:screen ? T.SRGBColorSpace : T.LinearSRGBColorSpace,
    toneMapping:screen && m.toneMapped ? T.ACESFilmicToneMapping : T.NoToneMapping,
  })
  assert.equal(shaders.length,2)
  for (const shader of shaders) {
    assert.match(shader,/^#version 300 es/)
    assert.doesNotMatch(shader,/#include|undefined/)
  }
  assert.equal(shaders[1].includes('#define TONE_MAPPING'),screen)
  assert.equal(shaders[1].match(/gl_FragColor\.rgb = toneMapping\(/g)?.length,1)
  assert.ok(shaders[1].indexOf('gl_FragColor.rgb = toneMapping(') < shaders[1].indexOf('gl_FragColor = linearToOutputTexel('))
  return shaders[1]
}

test('HDR and direct light share the current wick and cube depth, with no stock leaking between books', async t => {
  localStage(t)
  const { s, m } = await crypt(89.12), lens = new Lens()
  const standard = new Stage(gatsby[0][0]), c = new T.PerspectiveCamera(81,.46,.04,420)
  t.after(() => { standard.dispose(); lens.release() })
  c.position.set(.86,1.588,3.51)
  c.lookAt(0,1.45,0)
  c.updateMatrixWorld()
  lens.resize(780,1690)
  const original = draw(lens,standard,c), passes = draw(lens,s,c)
  const grade = passes[3], u = grade.uniforms
  assert.deepEqual(passes.slice(0,3),original.slice(0,3))
  assert.notEqual(grade,original[3])
  assert.equal(u.depths,passes[0].uniforms.depths)
  assert.equal(u.lampMap.value,m.light.shadow.map!.depthTexture)
  assert.ok(u.lampMap.value instanceof T.CubeDepthTexture)
  assert.ok(u.lampPosition.value.equals(m.light.getWorldPosition(new T.Vector3())))
  assert.ok(u.lampFlux.value.equals(m.light.color.clone().multiplyScalar(m.light.intensity)))
  const clip: T.Vector4 = u.lampClip.value
  assert.equal(clip.y,m.light.distance)
  for (const z of [clip.x,.93,clip.y]) {
    const q = new T.Vector4(0,0,-z,1).applyMatrix4(m.light.shadow.camera.projectionMatrix)
    assert.ok(Math.abs(clip.z+clip.w/z-(.5+.5*q.z/q.w+m.light.shadow.bias)) < 1e-6)
  }
  const where = new T.Vector3(-.33,1.71,-.54), eye = where.clone().project(c).applyMatrix4(u.fromClip.value)
  assert.ok(eye.z < 0 && eye.applyMatrix4(u.fromEye.value).distanceTo(where) < 1e-6)
  const salt = s.live.getObjectByName('Salt and fallen lime')
  assert.ok(salt instanceof T.Points && salt.material instanceof T.ShaderMaterial)
  assert.ok(salt.material.depthTest && !salt.material.depthWrite)
  assert.equal(salt.material.uniforms.lampMap,u.lampMap)
  for (const shader of [assemble(grade,true),assemble(salt.material,false),assemble(salt.material,true)]) {
    assert.match(shader,/samplerCubeShadow lampMap/)
  }
  // A direct scene draw has no Lens to update the particles' uniforms.
  const renderer = { getCurrentViewport:(out: T.Vector4) => out.set(0,0,780,1690) } as T.WebGLRenderer
  const first = u.lampPosition.value.clone()
  s.tick(0,10078)
  s.scene.updateMatrixWorld()
  salt.onBeforeRender(renderer,s.scene,c,salt.geometry,salt.material,s.live)
  assert.equal(salt.material.uniforms.pixels.value,845)
  assert.ok(first.distanceTo(u.lampPosition.value) > .8)
  assert.ok(u.lampPosition.value.equals(m.light.getWorldPosition(new T.Vector3())))
  m.root.visible = false
  assert.equal(draw(lens,s,c)[3],grade)
  assert.equal(u.lampMap.value,null)
  assert.equal(u.lampFlux.value.getHex(),0)
  let released = 0
  for (const item of [grade,u.currents.value,salt.material,salt.geometry]) item.addEventListener('dispose',()=>released++)
  s.dispose()
  assert.equal(released,4)
  assert.deepEqual(draw(lens,standard,c),original)
})

test('sun and oil cup use separate PCF projections above ground', async t => {
  localStage(t)
  const v = settings[0][0], s = studio(v), lens = new Lens()
  t.after(() => { s.dispose(); lens.release() })
  const lamp = s.practical('Lampadario',{ at:[-1.18,3.146,1.42],aim:[-.18,1.07,-.113],
    angle:1.22,near:.41,color:0xffdaa5,intensity:14.6,range:9.5 })
  const cue = atmosphere(s,v,[])
  illuminate(s)
  cue(2,phase(2))
  await s.prepare()
  const grade = draw(lens,s,new T.PerspectiveCamera())[3], u = grade.uniforms
  assert.match(assemble(grade,true),/sampler2DShadow lampMap/)
  assert.equal(u.lampMap.value,lamp.shadow.map!.depthTexture)
  assert.ok(u.sunMap.value instanceof T.DepthTexture)
  assert.notEqual(u.lampMap.value,u.sunMap.value)
  assert.ok(lamp instanceof T.SpotLight)
  const centre = lamp.target.position.clone().applyMatrix4(u.intoLamp.value)
  assert.ok(Math.abs(centre.x-.5)+Math.abs(centre.y-.5) < 1e-6 && centre.z > 0 && centre.z < 1)
})
