import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import * as T from 'three'
import { settings } from '../src/story/settings'
import { tree } from '../src/world/botany/crown'
import { ashlar, brick } from '../src/world/estates/finishes'
import { Wall } from '../src/world/estates/joinery'
import { Mason, rect } from '../src/world/estates/mason'
import { rail } from '../src/world/grounds/colonnade'
import { gates } from '../src/world/grounds/gates'
import { pave } from '../src/world/grounds/paving'
import { walkable } from '../src/world/movement'
import { Stage } from '../src/world/stage'
import { material } from '../src/world/workshop'

function daylight(t: TestContext) {
  const stage = new Stage(settings[0][1])
  t.after(() => stage.dispose())
  // No images or canvas are needed for physical ray and depth tests.
  t.mock.method(T.ImageLoader.prototype, 'load', (_url: string, done?: (img: object) => void) => {
    const image = {width:1,height:1}
    done?.(image)
    return image
  })
  material('contact', () => new T.MeshBasicMaterial())
  return stage
}

function front(object: T.Object3D, x: number, y: number) {
  const ray = new T.Raycaster(new T.Vector3(x,y,1),new T.Vector3(0,0,-1))
  return ray.intersectObject(object)[0]?.point.z
}

test('relief courses stand proud of their mortar, but never fill the aperture', t => {
  const { fixed } = daylight(t)
  for (const stone of [brick, ashlar]) {
    const m = new Mason(false).closeUp()
    const wall = new Wall(m, 3.4, 3.2)
    wall.open(0,1.5,rect(.98,1.36))
    wall.close(stone)
    const panel = new T.Group()
    fixed.add(panel)
    m.assemble(panel)
    panel.updateMatrixWorld()
    for (const x of [-.48,0,.48]) for (const y of [.83,1.42,2.17]) {
      assert.equal(front(panel,x,y),undefined)
    }
    const depths = Array.from({length:121},(_,i)=>front(panel,.936,.942+i*.009))
    assert.ok(depths.every(Number.isFinite))
    assert.ok(Math.min(...depths) < .002, 'no recessed bed joint')
    assert.ok(Math.max(...depths) > .01, 'no projecting face')
  }
})

test('shaped gate and veranda rails keep the entrance and openwork clear', t => {
  const stage = daylight(t)
  gates(stage,0,0,0,3.212,7.136)
  const veranda = rail(stage.fixed,0,0,4,3.35,0,true)
  stage.fixed.updateMatrixWorld()
  const pickets = stage.fixed.getObjectByName('Twisted pickets and riveted ties')
  const stone = veranda.getObjectByName('Sculpted garden balusters')
  assert.ok(pickets instanceof T.InstancedMesh && pickets.count>1)
  assert.ok(stone instanceof T.InstancedMesh && stone.count>1)
  assert.ok(walkable(0,0,stage.bounds,stage.walls))
  assert.equal(front(pickets,0,1.58),undefined)
  const first = new T.Matrix4()
  const second = new T.Matrix4()
  pickets.getMatrixAt(0,first)
  pickets.getMatrixAt(1,second)
  const x = first.elements[12]
  assert.ok(!walkable(x,0,stage.bounds,stage.walls))
  assert.ok(front(pickets,x,1.58)>0)
  assert.equal(front(pickets,(x+second.elements[12])/2,1.58),undefined)
  const twist = Array.from({length:21},(_,j)=>front(pickets,x,.85+j*.022))
  assert.ok(Math.max(...twist)-Math.min(...twist)>.004, 'flat picket in place of forged twist')
  const spindle = new T.Mesh(stone.geometry,stone.material)
  assert.ok(front(spindle,0,.496)-front(spindle,0,.721)>.05, 'missing baluster undercut')
})

test('walking up to a tree switches from distant cutouts to opaque leaves and carved bark', t => {
  const stage = daylight(t)
  const oak = tree(stage.fixed,0,0,9.1)
  stage.scene.updateMatrixWorld()
  const lod = oak.children.find(o => o instanceof T.LOD)
  assert.ok(lod instanceof T.LOD)
  const camera = new T.PerspectiveCamera()
  const inspect = (distance: number) => {
    camera.position.set(0,1.588,distance)
    camera.updateMatrixWorld()
    lod.update(camera)
    let triangles=0, cutouts=0, wood=0
    lod.traverseVisible(part=>{
      if (!(part instanceof T.InstancedMesh)) return
      if (part.material.alphaTest) cutouts++
      const faces = part.geometry.index!.count/3
      triangles += part.count*faces
      if (!part.geometry.hasAttribute('bend')) wood+=faces
    })
    return {triangles,cutouts,wood}
  }
  const far = inspect(40), middle = inspect(10), near = inspect(2)
  assert.ok(far.cutouts>0)
  assert.equal(middle.cutouts+near.cutouts,0)
  assert.ok(near.wood>50000)
  assert.ok(near.triangles>middle.triangles && middle.triangles>far.triangles)
  assert.deepEqual(inspect(40),far)
  t.diagnostic(`Tree triangles by distance: ${near.triangles} near, ${middle.triangles} middle, ${far.triangles} far`)
})

test('a marble slab rolls down into a real gap between adjacent tiles', t => {
  const {fixed} = daylight(t)
  pave(fixed,'marble',2.4,2.4,.004)
  fixed.updateMatrixWorld()
  const ray = new T.Raycaster(new T.Vector3(0,1,.3), new T.Vector3(0,-1,0))
  const top = (x: number) => {
    ray.ray.origin.x=x
    return ray.intersectObject(fixed)[0]?.point.y
  }
  assert.equal(top(0),undefined)
  assert.ok(top(-.3)-top(-.0023)>.001)
  assert.ok(top(.3)-top(.0023)>.001)
})
