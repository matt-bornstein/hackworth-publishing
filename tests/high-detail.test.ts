import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { ImageLoader, Mesh, PerspectiveCamera, Scene, SkinnedMesh } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { makeActor, updateCastDetail, type Role } from '../src/cast'
import { refine, type Surface } from '../src/cast/refine'

function binary(file: string) {
  const bytes = readFileSync(file)
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
}

test('the Blender sculpture kit carries its baked light through compression', async () => {
  const { scene } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
    .parseAsync(binary('public/scene/grounds.glb'), '')
  let triangles = 0
  for (const name of ['Swan','Escallop','Basin','Armillary','Bench','Boater','Case','Trunk']) {
    const model = scene.getObjectByName(name)
    assert.ok(model, name)
    model.traverse(mesh => {
      if (!(mesh instanceof Mesh)) return
      const geo = mesh.geometry
      assert.ok(mesh.material.vertexColors)
      assert.equal(geo.attributes.color.count, geo.attributes.position.count)
      assert.equal(geo.attributes.normal.count, geo.attributes.position.count)
      triangles += geo.index!.count / 3
    })
  }
  assert.ok(triangles > 130000)
})

test('every close-up performer gains curved detail without losing the rig, then returns to the base mesh', async t => {
  // Run the worker calculation in this test process with the real quantized
  // geometry. Nothing is drawn and there are no browser or network calls.
  class InlineWorker {
    onmessage?: (event: {data: Surface[]}) => void
    postMessage(parts: Surface[]) { this.onmessage?.({ data: parts.map(refine) }) }
    terminate() {}
  }
  Object.assign(globalThis, { self: globalThis, Worker: InlineWorker })
  t.mock.method(GLTFLoader.prototype, 'loadAsync', function(this: GLTFLoader, url: string) {
    return this.parseAsync(binary(`public${url}`), '')
  })
  t.mock.method(ImageLoader.prototype, 'load', (_: string, loaded: (img: object) => void) => {
    const image = { width: 256, height: 256 }
    loaded(image)
    return image
  })
  const scene = new Scene()
  const camera = new PerspectiveCamera(59, 1.6, .04, 420)
  const roles: Role[] = ['nick','daisy','gatsby','tom','jordan','myrtle','george','wolfshiem','henry','guest','lady']
  const totals: number[] = []
  for (const role of roles) {
    const actor = await makeActor(role)
    scene.add(actor.root)
    camera.position.set(0,1.43,2.75)
    const parts = actor.root.children.filter((obj): obj is SkinnedMesh => obj instanceof SkinnedMesh)
    const original = parts.map(p => p.geometry)
    const triangleCount = () => parts.reduce((n, p) => n + p.geometry.index!.count / 3, 0)
    const base = triangleCount()
    updateCastDetail(camera, scene)
    updateCastDetail(camera, scene)
    const high = triangleCount()
    assert.ok(high > 2 * base, `${role}: ${base} → ${high}`)
    totals.push(high)
    actor.act('talk', 1.3)
    actor.root.updateMatrixWorld()
    for (const [i, mesh] of parts.entries()) {
      const g = mesh.geometry
      const v = g.attributes.position.count
      assert.equal(g.attributes.skinWeight.count, v)
      assert.equal(g.attributes.skinIndex.count, v)
      assert.ok(g.attributes.position.array.every(Number.isFinite))
      assert.ok(g.index!.array.every(n => n < v))
      assert.equal(g.morphAttributes.position?.length, original[i].morphAttributes.position?.length)
    }
    camera.position.z = 22
    updateCastDetail(camera, scene)
    parts.forEach((p,i) => assert.equal(p.geometry,original[i]))
    actor.dispose()
  }
  t.diagnostic(`Close-up cast: ${Math.min(...totals)}–${Math.max(...totals)} triangles per performer`)
})
