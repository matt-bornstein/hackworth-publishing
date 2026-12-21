import assert from 'node:assert/strict'
import test from 'node:test'
import { Mesh, Raycaster, Vector3, type Object3D } from 'three'
import { volumes } from '../src/volumes/library'
import { dinghy } from '../src/volumes/peter-pan/oars/dinghy'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const point = (o: Object3D) => o.getWorldPosition(new Vector3())

test('The pulling boat: hollow, dry thwarts, lapped shell and working feathered sweeps', t => {
  localStage(t)
  const book = volumes.find(v => v.id === 'peter-pan')!.book
  const stage = new Stage(book.settings[7].find(v => v.line === 80017)!)
  t.after(() => stage.dispose())
  const b = dinghy(stage)
  assert.equal(b.root.parent, stage.live)
  b.root.updateMatrixWorld()
  let triangles = 0
  b.root.traverse(o => {
    if (!(o instanceof Mesh)) return
    assert.ok(o.castShadow && o.receiveShadow)
    const {normal,uv} = o.geometry.attributes
    assert.equal(uv.count, normal.count)
    for (let i=0; i<normal.count; i++) {
      const n = Math.hypot(normal.getX(i),normal.getY(i),normal.getZ(i))
      if (Math.abs(n-1) > 1e-4 || !Number.isFinite(n)) assert.fail(`${o.name}: normal ${i} has length ${n}`)
    }
    triangles += o.geometry.index.count / 3
  })
  assert.ok(triangles > 65_000, `only ${triangles} triangles in the working boat`)
  function down(x: number, z: number, y=1) {
    return new Raycaster(new Vector3(x,y,z),new Vector3(0,-1,0)).intersectObject(b.root)[0]
  }
  for (const z of [-1.52,-.51,.52,1.47]) assert.ok(Math.abs(down(0,z).point.y-.36)<.001)
  assert.ok(Math.abs(down(0,0).point.y-.045)<.001)
  assert.ok(down(.0485,0,.15).point.y<0,'narrow limber goes through the floor')
  // Real edge, shadow and relief: just below the next projecting lap versus just above.
  function side(y: number) {
    return new Raycaster(new Vector3(-1,y,.113),new Vector3(1,0,0)).intersectObject(b.root)[0].point.x
  }
  assert.ok(side(.317)-side(.334)>.012)
  const shipped = b.oars.map(o => point(o.blade))
  b.row(Math.PI/2,1)
  const catchPoints = b.oars.map(o => point(o.blade))
  for (const [i,o] of b.oars.entries()) {
    assert.ok(catchPoints[i].y<-.15)
    assert.ok(Math.abs(point(o.left).distanceTo(point(o.right))-.234)<1e-7)
    assert.ok(Math.abs(point(o.left).x)<.3 && Math.abs(point(o.right).x)<.3)
    assert.ok(Math.abs(shipped[i].x)<.91 && Math.abs(catchPoints[i].x)>2)
  }
  b.row(Math.PI*1.5,1)
  b.oars.forEach(o=>assert.ok(point(o.blade).y>.15))
  b.row(.21,0)
  b.oars.forEach((o,i)=>assert.ok(point(o.blade).distanceTo(shipped[i])<1e-7))
  b.root.position.set(-5,-.4,0)
  b.root.rotation.y=Math.PI/2
  assert.ok(Math.abs(point(b.bow).x+2.8)<1e-6)
})
