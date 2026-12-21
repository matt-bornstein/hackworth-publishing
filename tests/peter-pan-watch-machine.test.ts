import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Mesh, Raycaster, Vector3, type Object3D } from 'three'
import { Stage } from '../src/world/stage'
import { settings } from '../src/volumes/peter-pan/story'
import { machine } from '../src/volumes/peter-pan/watch/machine'
import { localStage } from './stage-environment'

test('Sailmaker · one turn of the handle, three strokes, no feed on the downstroke',async t=>{
  localStage(t)
  const s = new Stage({
    ...settings[13][0],
    async load() { throw new Error('An isolated drive must not load the whole ship') },
  })
  t.after(()=>s.dispose())
  const drive = machine(s)
  await s.prepare()
  const part=(name: string)=>drive.root.getObjectByName(`Sailmaker · ${name}`)!
  const pt=(o: Object3D,y=0)=>o.localToWorld(new Vector3(0,y,0))
  const needle = part('needle point'), yoke = part('connecting rod'), bar=part('needle bar')
  const cloth = part('hem'), reel=part('reel')
  const hand=pt(drive.grip)
  let up=0, previous=Infinity, paid=0
  for(let i=0;i<=96;i++) {
    drive.sew(i/96)
    const tip = pt(needle)
    if(previous<.796 && tip.y>=.796) up++
    assert.ok(pt(yoke).distanceTo(pt(drive.pin))<1e-7)
    assert.ok(pt(yoke,-.076).distanceTo(pt(bar))<1e-7)
    assert.ok(Math.abs(tip.x+3.306)<1e-7 && Math.abs(tip.z-3.164)<1e-7)
    if (tip.y<.796 && previous<.796) assert.equal(reel.rotation.y,paid)
    if(i===48) assert.ok(Math.abs(pt(drive.grip).distanceTo(hand)-.122)<1e-7)
    previous=tip.y
    paid=reel.rotation.y
  }
  assert.equal(up,3)
  assert.ok(pt(drive.grip).distanceTo(hand)<1e-7)
  drive.sew(.053)
  const saved=[pt(needle),pt(drive.grip),pt(cloth),pt(drive.pin),reel.rotation.y]
  drive.sew(247.119)
  drive.sew(.053)
  assert.deepEqual([pt(needle),pt(drive.grip),pt(cloth),pt(drive.pin),reel.rotation.y],saved)
  s.scene.updateMatrixWorld()
  let triangles=0
  s.scene.traverse(o=>{
    if (!(o instanceof Mesh)) return
    triangles+=o.geometry.index!.count/3
    const normals = o.geometry.attributes.normal, v = new Vector3()
    for (let j=0;j<normals.count;j++) assert.ok(v.fromBufferAttribute(normals,j).lengthSq()>.99,o.name)
  })
  assert.ok(triangles>50000)
  // The flywheel is open between spokes. Probe both rim and through-gap
  // from the handle side on the actual rotating mesh.
  const hits=(r:number,angle:number)=>{
    const origin=drive.wheel.localToWorld(new Vector3(-.27,r*Math.cos(angle),r*Math.sin(angle)))
    return new Raycaster(origin,new Vector3(1,0,0),0,.05).intersectObject(drive.wheel)
  }
  assert.ok(hits(.089,0).length)
  assert.ok(hits(.02,0).length)
  assert.ok(Array.from({length:36},(_,i)=>hits(.061,i*.17)).some(h=>!h.length))
  // The point has a real hole in the plate, not a black spot. The
  // feed teeth are up on the advance and below the bed on the return.
  const plate=(x:number)=>new Raycaster(new Vector3(-3.306+x,.81,3.164),
    new Vector3(0,-1,0),0,.033).intersectObject(s.fixed)
  assert.equal(plate(0).length,0)
  assert.ok(plate(.015).length)
  drive.sew(0)
  assert.ok(pt(part('feed dogs')).y>.794)
  drive.sew(1/6)
  assert.ok(pt(part('feed dogs')).y<.794 && pt(needle).y<.794)
})
