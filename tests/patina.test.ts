import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { settings } from '../src/story/settings'
import { Stage } from '../src/world/stage'
import { leaves } from '../src/world/botany/growth'
import { engraving, surfaceDetail } from '../src/world/patina'
import { box, surface } from '../src/world/workshop'
import { localStage } from './stage-environment'

test('the six etched stocks carry relief, polish and pigment at walk-up resolution', () => {
  const stocks = ['timber','stone','brushed','woven','glaze','leaf'] as const
  const tiles = stocks.map(engraving)
  assert.equal(new Set(tiles).size,stocks.length)
  for (const tile of tiles) {
    assert.equal(tile.image.width,512)
    assert.equal(tile.image.height,512)
    assert.ok(tile.generateMipmaps && tile.anisotropy >= 4)
    const pixels = tile.image.data!
    for (let k=0;k<4;k++) {
      const levels = new Set<number>()
      for (let j=k;j<pixels.length;j+=4) levels.add(Number(pixels[j]))
      assert.ok(levels.size>25,`${tile.name} · channel ${k}`)
    }
  }
})

test('detail complements rather than replaces existing rain, tile normals and foliage motion', t => {
  localStage(t)
  const stage = new Stage(settings[4][1])
  const wet = surface('pavement') as T.MeshStandardMaterial
  const plant = leaves('plant-veins') as T.MeshStandardMaterial
  box(stage.fixed,wet,2,.2,2,0,0,0)
  box(stage.fixed,plant,.1,.2,.1,0,0,0)
  const base = wet.normalMap
  for (let pass=0;pass<2;pass++) {
    const tiles = surfaceDetail(stage)
    assert.equal(tiles.size,2)
    for (const m of [wet,plant]) {
      const shader = { ...T.ShaderLib.physical, uniforms:{} } as Parameters<T.Material['onBeforeCompile']>[0]
      m.onBeforeCompile(shader,{} as T.WebGLRenderer)
      assert.equal(shader.fragmentShader.match(/uniform sampler2D etchMap/g)?.length,1)
      assert.ok(tiles.has(shader.uniforms.etchMap.value))
      assert.match(shader.vertexShader,/vEtchUv = uv/)
      assert.match(shader.fragmentShader,/#include <normal_fragment_maps>/)
      if (m === wet) {
        assert.equal(shader.uniforms.wetness.value,.91)
        assert.equal(m.normalMap,base)
      } else assert.match(shader.vertexShader,/plantWind/)
    }
  }
  stage.dispose()
})
