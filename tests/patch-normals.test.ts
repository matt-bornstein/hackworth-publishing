import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Mesh, Vector3 } from 'three'
import { ivory, walnut } from '../src/furniture/finishes'
import { Workshop } from '../src/furniture/workshop'
import { settings } from '../src/story/settings'
import { shell } from '../src/volumes/leagues/ships'
import { awning } from '../src/world/coast/gardens'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

test('patches keep the correct face normal when either end tapers to a point', () => {
  for (const invert of [false,true]) {
    const m = new Workshop()
    m.patch(ivory,4,3,(u,v) => [u,v*u*(1-u),0],false,invert)
    m.patch(ivory,3,4,(u,v) => [u*v*(1-v),v,0],false,invert)
    const { normal } = m.batches.get(ivory.finish)!
    const expected = new Vector3(0,0,invert ? -1 : 1)
    for (let i=0; i<normal.length; i+=3) {
      assert.ok(new Vector3().fromArray(normal,i).distanceTo(expected)<1e-6, `vertex ${i/3}, invert=${invert}`)
    }
  }
})

// A single normalize(vec3(0)) in the fixed scenery can poison the entire
// filtered cubemap, even when that triangle is behind the observer.
test('the garden awning and steamer deck supply unit normals to the reflection probe', t => {
  localStage(t)
  const stage = new Stage(settings[0][0])
  t.after(()=>stage.dispose())
  awning(stage,0,0,0,0x547776,false)
  const hull = new Workshop()
  shell(hull,28,5.074,4.582,18,walnut)
  for (const [finish,batch] of hull.batches) stage.fixed.add(batch.mesh(finish))
  const invalid: string[] = []
  const vector = new Vector3()
  stage.fixed.traverse(mesh => {
    if (!(mesh instanceof Mesh)) return
    const { normal } = mesh.geometry.attributes
    for (let i=0; i<normal.count; i++) {
      if (!(Math.abs(vector.fromBufferAttribute(normal,i).lengthSq()-1)<1e-5)) {
        invalid.push(`${mesh.name}: vertex ${i}`)
        break
      }
    }
  })
  assert.deepEqual(invalid,[])
})
