import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import * as T from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { WebGLPrograms } from 'three/src/renderers/webgl/WebGLPrograms.js'
import { material } from '../src/furniture/finishes'
import { volumes } from '../src/volumes/library'
import { Lens } from '../src/world/lens'
import { buildStage } from '../src/world/production'
import { localStage } from './stage-environment'

// Capture the actual Three programs after all the workshop hooks and
// includes. Optionally compile and link GLSL ES without a browser.
function assemble(mesh:T.Mesh, scene:T.Scene, hdr:boolean) {
  const source: Record<string,string> = {}
  const gl = {
    VERTEX_SHADER:'vert', FRAGMENT_SHADER:'frag', createProgram(){ return {} },
    createShader:(kind:string)=>kind,
    shaderSource(kind:string, text:string) { source[kind]=text },
    attachShader(){}, compileShader(){}, linkProgram(){}, deleteProgram(){}, bindAttribLocation(){},
  }
  const renderer = {
    getContext:()=>gl, getRenderTarget:()=>hdr?{}:null,
    state:{buffers:{depth:{ getReversed:()=>false }}},
    shadowMap:{ enabled:true, type:T.PCFShadowMap },
    outputColorSpace:T.SRGBColorSpace, toneMapping:T.ACESFilmicToneMapping,
  } as unknown as T.WebGLRenderer
  const probe={ isPMREMTexture:true, mipmaps:Array(9).fill({ width:256 }) }
  const args=[
    renderer,{ get:()=>hdr?probe:null },{ has:()=>false },{ precision:'highp' },
    { releaseStatesOfProgram(){} },{ numPlanes:0,numIntersection:0 },
  ] as unknown as ConstructorParameters<typeof WebGLPrograms>
  const programs=new WebGLPrograms(...args)
  const lights={
    directional:[1,2], directionalShadowMap:[1], hemi:[1], sun:[], sunShadowMap:[], rectArea:[],
    point:[1,2,3], spot:[1], pointShadowMap:[], spotShadowMap:[1], spotLightMap:[],
    numSpotLightShadowsWithMaps:0, numLightProbes:0,
  } as unknown as Parameters<WebGLPrograms['getParameters']>[1]
  const m=mesh.material
  assert.ok(m instanceof T.Material)
  const params=programs.getParameters(m,lights,[new T.DirectionalLight()],scene,mesh,[])
  const shader={...params,uniforms:programs.getUniforms(m)}
  m.onBeforeCompile(shader,renderer)
  const program=programs.acquireProgram(shader,programs.getProgramCacheKey(params))
  programs.releaseProgram(program)
  assert.match(source.frag,/^#version 300 es/)
  assert.doesNotMatch(source.vert+source.frag,/#include|UNROLLED_LOOP_INDEX|undefined/)
  if (process.env.GLSLANG_VALIDATOR) {
    const dir=mkdtempSync(join(tmpdir(),'potter-'))
    try {
      const files=['vert','frag'].map(stage=>{
        const file=join(dir,`wash.${stage}`)
        writeFileSync(file,source[stage])
        return file
      })
      const result=spawnSync(process.env.GLSLANG_VALIDATOR,['-l','-q','-Daverage=threeAverage',...files],{encoding:'utf8'})
      assert.ifError(result.error)
      assert.equal(result.status,0,`${mesh.name}: ${result.stdout} ${result.stderr}`)
      // Minimum WebGL 2 texture unit budget, including reflections and shadows.
      const samplers=Array.from(result.stdout.matchAll(/type (?:8b5e|8b60|8b62|8dc5), size (\d+),/gi))
      assert.ok(samplers.reduce((n,m)=>n+Number(m[1]),0)<=16)
    } finally { rmSync(dir,{recursive:true}) }
  }
  return {vert:source.vert,frag:source.frag,uniforms:shader.uniforms}
}

test('Potter · direct and HDR washes retain the underlying textures, wind, skinning and shallow reflections',async t=>{
  localStage(t)
  const veneer=material('veneer'), key=veneer.customProgramCacheKey()
  const book=volumes.find(v=>v.id==='peter-rabbit')!.book
  const s=await buildStage(book.settings[0].find(v=>v.id==='peter-rabbit-1-11')!)
  t.after(()=>s.dispose())
  const surface=s.live.getObjectByName('The garden pond · silver over the fish')
  assert.ok(surface instanceof Water && surface.material.transparent && !surface.material.depthWrite)
  assert.ok(surface.material.uniforms.alpha.value<.5 && surface.receiveShadow)
  const lens=new Lens()
  const camera=new T.PerspectiveCamera(59,1.6,.04,420)
  const film=lens['response'](s,camera)
  const tile=film.uniforms.potterPaper.value
  assert.ok(tile instanceof T.DataTexture && tile.generateMipmaps)
  assert.equal(tile.image.width,512)
  assert.ok(new Set(tile.image.data).size>200)
  assert.equal(veneer.customProgramCacheKey(),key)
  const proof=assemble(new T.Mesh(new T.PlaneGeometry(),film),s.scene,false)
  assert.match(proof.frag,/edgeOfPage/)
  assert.match(proof.frag,/vec3 color = expose\(hdr,p\)/)
  assert.deepEqual(film.uniforms.potterClip.value.toArray(),[.04,420])
  const actor=s.live.getObjectByName('Peter')!, man=s.live.getObjectByName('Mr. McGregor')!
  const objects=[actor.getObjectByName('Face'),actor.getObjectByName('Blue jacket'),man.getObjectByName('Face'),
    s.fixed.getObjectByName('Kitchen garden · cabbage'),s.fixed.getObjectByName('Kitchen garden · newly forked beds'),
    s.fixed.getObjectByName('Sandstock · fired and chipped')]
  for (const hdr of [true,false]) {
    for (const [i,node] of objects.entries()) {
      assert.ok(node instanceof T.Mesh,`Missing painted subject ${i}`)
      const shader=assemble(node,s.scene,hdr)
      assert.equal(shader.uniforms.potterPaper.value,tile)
      assert.match(shader.frag,/vec3 sepia/)
      assert.equal(shader.frag.includes('#define TONE_MAPPING'),!hdr)
      if (i<3) assert.match(shader.vert,/#define USE_SKINNING/)
      if (i===3) {
        assert.match(shader.vert,/plantWind/)
        assert.ok(node.customDepthMaterial)
      }
      if (i>=3) assert.match(shader.frag,/texture2D\(etchMap, detailUv\)/)
    }
    const pool=assemble(surface,s.scene,hdr)
    assert.match(pool.frag,/getShadow\(directionalShadowMap/)
    assert.match(pool.frag,/getShadow\(spotShadowMap/)
    assert.match(pool.frag,/#define SHALLOW_WATER 1/)
    assert.match(pool.frag,/mix\(alpha,1\.,fresnel\)/)
  }
})
