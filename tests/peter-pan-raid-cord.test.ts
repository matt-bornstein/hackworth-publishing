import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, Mesh, Vector3 } from 'three'
import { cord } from '../src/volumes/peter-pan/raid/cord'
import { disposeScenery, resetWorkshop } from '../src/world/workshop'
import { localStage } from './stage-environment'

test('Unsampled and folded cords have finite rings before and after a hidden seek', t=>{
  localStage(t)
  resetWorkshop()
  const stage = new Group()
  t.after(()=>disposeScenery(stage))
  for (const [length,measure] of [[4.65,false],[.91,false],[.68,true]] as const) {
    const line = cord(stage,'Flax',.006,length,measure)
    const sleeve = line.root.children[0]
    assert.ok(sleeve instanceof Mesh)
    const {geometry} = sleeve
    const {position,normal} = geometry.attributes
    function rings() {
      const p = new Vector3()
      for (let i=0; i<position.count; i++) {
        assert.ok(Math.abs(p.fromBufferAttribute(normal,i).length()-1)<1e-6)
        assert.ok(p.fromBufferAttribute(position,i).toArray().every(Number.isFinite))
      }
      assert.ok(geometry.boundingSphere && geometry.boundingSphere.radius>0)
    }
    assert.ok(line.root.visible)
    assert.deepEqual(line.b.position.toArray(),[0,-length,0])
    rings()
    line.root.visible = false
    // A collapsed first span, exact reversal, then a collapsed last span.
    const fold = (u:number,p:Vector3)=>{p.set(Math.max(0,.3-Math.abs(u-.5)),0,0)}
    line.shape(fold)
    rings()
    const folded = normal.array.slice()
    line.shape((_,p)=>{p.set(0,0,0)})
    rings()
    const together = position.array.slice()
    line.shape((u,p)=>{p.set(0,0,u)})
    line.shape((_,p)=>{p.set(0,0,0)})
    assert.deepEqual(position.array,together)
    line.shape(fold)
    assert.deepEqual(normal.array,folded)
    assert.ok(!line.root.visible)
  }
})
