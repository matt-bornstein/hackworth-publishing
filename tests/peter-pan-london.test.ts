import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { test, type TestContext } from 'node:test'
import * as T from 'three'
import { volumes } from '../src/volumes/library'
import { curio } from '../src/volumes/peter-pan/curios'
import { Direction } from '../src/volumes/peter-pan/direction'
import { london } from '../src/volumes/peter-pan/london'
import { settings, type Beat } from '../src/volumes/peter-pan/story'
import { at } from '../src/volumes/peter-pan/time'
import { illuminate } from '../src/world/atmosphere'
import { mountCurio } from '../src/world/curios'
import { breeze } from '../src/world/garden'
import { clearSegment, walkable } from '../src/world/movement'
import { surfaceDetail } from '../src/world/patina'
import { route } from '../src/world/routes'
import { Stage, type Point } from '../src/world/stage'
import { checkApproach } from './expansion'
import { floorPlan } from './floor-plan'
import { checkLighting } from './lighting'
import { budget } from './scene-budget'
import { arrangements, checkHorizon } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

type P = [number,number,number]
const down = new T.Vector3(0,-1,0)

// The volume tour includes the company, carriages and the visiting train.
// Inspect the set separately as well, with no actor hiding a bad joint.
async function square(t:TestContext,beat:Beat) {
  const {files}=localStage(t)
  const v=settings.flat().find(v=>v.beat===beat)!
  const bound=volumes.find(o=>o.id==='peter-pan')!.book.settings[v.chapter-1].find(o=>o.id===v.id)!
  const s=new Stage(bound)
  t.after(()=>s.dispose())
  new Direction(s,v)
  const set=london(s,v)
  mountCurio((s,g)=>curio(s,g,v))(s)
  breeze(s)
  illuminate(s)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  const cost=budget(s,false), floor=floorPlan(s)
  t.diagnostic(`${beat} · ${floor.area} m², ${cost.total} triangles, ${cost.inView} in view, ${cost.draws} draws`)
  const solid:T.Mesh[]=[]
  s.fixed.traverseVisible(o=>{
    if (o instanceof T.Mesh && !o.material.transparent && !o.material.alphaTest) solid.push(o)
  })
  // The reflection probe sees the entire square, not just the entrance.
  // Include invisible LODs, collapsed ends of tracery and foliage seams.
  const seen=new Set<T.BufferGeometry>(), invalid:string[]=[]
  const direction=new T.Vector3()
  s.fixed.traverse(o=>{
    if (!(o instanceof T.Mesh) || seen.has(o.geometry)) return
    seen.add(o.geometry)
    const {position,normal} = o.geometry.attributes
    for (let i=0;i<normal.count;i++) {
      const length=direction.fromBufferAttribute(normal,i).lengthSq()
      if (!Number.isFinite(length) || length<.00001) {
        invalid.push(`${o.name}, vertex ${i} at ${direction.fromBufferAttribute(position,i).toArray()}`)
        break
      }
    }
  })
  assert.deepEqual(invalid,[])
  const issues:string[]=[]
  checkApproach(s,floor,issues)
  checkHorizon(s,new Set())
  assert.deepEqual(issues,[])
  assert.ok(arrangements(s)>15)
  assert.ok(cost.sets>5e6 && floor.area>1100)
  for (const path of files) assert.ok(statSync(path).size>0,path)
  const lamp=checkLighting(s)
  assert.ok(lamp instanceof T.PointLight)
  const position=lamp.getWorldPosition(new T.Vector3())
  const mantles=solid.find(o=>o.name==='Gas · incandescent mantles')!
  assert.ok(mantles instanceof T.InstancedMesh)
  const at=new T.Matrix4()
  assert.ok(Array.from({length:mantles.count},(_,i)=>{
    mantles.getMatrixAt(i,at)
    return new T.Vector3().setFromMatrixPosition(at.premultiply(mantles.matrixWorld)).distanceTo(position)
  }).some(d=>d<.0001))
  return {s,set,solid,floor,cost,lamp,files}
}

function endpoints(s:Stage, points:P[]) {
  const issues:string[]=[]
  for (const point of points) checkEntrance(s,[new T.Vector3(...point)],issues)
  assert.deepEqual(issues,[])
}

function ray(from:P,to:P,meshes:T.Mesh[]) {
  const p=new T.Vector3(...from), d=new T.Vector3(...to).sub(p)
  const distance=d.length()
  return new T.Raycaster(p,d.normalize(),0,distance).intersectObjects(meshes,false)
}

function diningSurface(t:TestContext,solid:T.Mesh[]) {
  const probe=(x:number,z:number)=>new T.Raycaster(new T.Vector3(x,1.84,z),down,.001,1.3)
    .intersectObjects(solid,false)
  // Check a free corner against *all* drawing batches. Under the tray or
  // the china the linen must be present at the very same height, too.
  const open=probe(-3.87,10.172)[0]
  assert.ok(Math.abs(open.point.y-.775)<.001,`${open.object.name} at ${open.point.y}`)
  t.diagnostic(`No. 27 · clear surface (−3.87, 10.172) at ${open.point.y.toFixed(4)} m`)
  for (const [x,z] of [[-3.1,10.448],[-3.838,9.95],[-2.86,11.65]]) {
    const hits=probe(x,z)
    assert.ok(hits.some(h=>h.object===open.object && Math.abs(h.point.y-.775)<.001),`no linen at ${x},${z}`)
  }
}

test('The square · a child at the flowers, the mews, the six steps and the station',async t=>{
  const {s,set,floor,solid,cost,lamp,files}=await square(t,'flower')
  await t.test('Poppies, wrought pales, cast shadows and the way home through the gate',()=>{
    assert.ok(files.has('public/scene/peter-pan/bark.webp') && files.has('public/scene/peter-pan/earth-n.webp'))
    assert.ok(cost.shadow>4e6)
    const close=solid.find(o=>o.name.startsWith('Shirley poppies'))
    assert.ok(close instanceof T.InstancedMesh && close.customDepthMaterial && close.castShadow)
    const positions:P[]=[[-14.28,.783,12.48],[-12.18,1.544,12.13]]
    endpoints(s,positions)
    const hero:P=[s.start[0],1.588,s.start[1]]
    const camera=new T.PerspectiveCamera(59,1.6,.04,420)
    camera.position.set(...hero)
    camera.lookAt(s.look[0],s.lookHeight,s.look[1])
    camera.updateMatrixWorld()
    // Keep the address and a lit casement in the establishing composition.
    for (const mark of [[0,2.472,-6.907],[-2.69,10.157,-6.917]] as P[]) {
      const ndc=new T.Vector3(...mark).project(camera)
      assert.ok(Math.abs(ndc.x)<1 && Math.abs(ndc.y)<1,`lost ${mark} from the frame`)
      const hits=ray(hero,mark,solid)
      assert.equal(hits.length,0,`obstruction at ${mark}: ${hits[0]?.object.name}`)
    }
    for (const pos of positions) {
      const from=lamp.getWorldPosition(new T.Vector3()), dir=new T.Vector3(...pos).sub(from)
      const distance=dir.length()
      const hit=new T.Raycaster(from,dir.normalize(),lamp.shadow.camera.near,lamp.distance).intersectObjects(solid,false)[0]
      assert.ok(hit && hit.distance>distance && hit.object.receiveShadow,hit?.object.name)
    }
    const fence=solid.filter(o=>o.name.startsWith('Garden palings'))
    const first=fence[0]
    assert.ok(first instanceof T.InstancedMesh && first.count>190)
    const tr=new T.Matrix4()
    first.getMatrixAt(0,tr)
    const mark=new T.Vector3().setFromMatrixPosition(tr.premultiply(first.matrixWorld))
    const across=(x:number)=>ray([mark.x+x,.611,mark.z+.211],[mark.x+x,.611,mark.z-.211],fence)
    assert.ok(across(0).length)
    assert.equal(across(.058).length,0)
  })
  await t.test('Wheeled, pedestrian and indoor routes have solid floors and headroom',()=>{
    const lot=solid.find(o=>o.name.startsWith('Granite setts'))
    assert.ok(lot instanceof T.InstancedMesh && lot.count>1000)
    const die=new T.Mesh(lot.geometry,lot.material)
    const crest=(x:number)=>ray([x,0,.032],[x,0,-.053],[die])[0]?.point.z
    assert.ok(crest(0)-crest(.131)>.001)
    assert.equal(crest(.141),undefined)
    const paths:[Point,Point][]=[
      [[-31,-5.1],[26,-5.1]],[[-31,5.1],[26,5.1]],
      [[-31,-2.95],[26,-2.95]],[[-31,2.95],[26,2.95]],
      [[0,-14.534],[0,12.327]],[[3.75,-14.534],[3.75,-4.96]],
      [[-10,5.1],[-10,10.41]],[[12,-4.674],[12,-12.892]],
      [[16,-5.197],[16,-11.424]],[[8,5.186],[8,15.712]],[[15.5,4.967],[15.5,15.557]],
      [[23,5.038],[23,17.334]],[[2,0],[31.856,0]],[[31.31,-15.3],[31.31,15.3]],
    ]
    for (const [a,b] of paths) {
      assert.ok(clearSegment(a,b,s.walls),`${a} → ${b}`)
      assert.ok(floor.reaches(...a) && floor.reaches(...b))
    }
    for (const [x,z] of [[-14.93,12.02],[-12.18,12.13],[-.97,-15.35],[3.75,-14.61],
      [0,-6.073],[0,-11.36],[0,8.967],[-.35,10.4],[.361,2.963],[8,12.41],[15.5,12.07],
      [23,16.003],[16,-7.18],[16,-8.52],[15.8,-11.3],[12,-10.444],[31.53,.23]]) {
      assert.ok(walkable(x,z,s.bounds,s.walls) && floor.reaches(x,z),`blocked at ${x},${z}`)
      const y=s.heightAt(x,z)
      const hit=new T.Raycaster(new T.Vector3(x,y+2.1,z),down,0,2.34).intersectObjects(solid,false)[0]
      assert.ok(hit?.object.receiveShadow && Math.abs(hit.point.y-y)<.041,
        `no supporting surface at ${x},${z}: ${hit?.object.name}, height ${hit?.point.y}`)
    }
    const position=(x:number,z:number,y:number,parts=solid)=>
      new T.Raycaster(new T.Vector3(x,y,z),down,.001,1.3).intersectObjects(parts,false)[0].point.y
    assert.equal(s.heightAt(15.8,-11.3),-.9)
    for (const x of [14.8,16.8]) assert.ok(Math.abs(position(x,-12.45,.3)+.45)<.001)
    for (const x of [33.0475,34.5525]) assert.ok(Math.abs(position(x,0,0)+.85)<.001)
    diningSurface(t,solid)
    for (const [x,z,y] of [[1.668,-8.625,.331],[1.749,-9.52,.993],[1.821,-10.21,1.656]]) {
      assert.ok(Math.abs(position(x,z,y+.19)-y)<.021,`tread ${z}`)
    }
    assert.deepEqual(set.ring.toArray(),[-1.8,.48,-15.6])
    const iron=solid.filter(o=>o.name.startsWith('Back yard · swivel ring'))
    assert.ok(iron.length)
    const ring=(x:number)=>ray([x,.48,-15.528],[x,.48,-15.619],iron)
    assert.ok(ring(-1.748).length)
    assert.equal(ring(-1.772).length,0)
  })
  await t.test('The same two leaves, grips and swept footprints on reverse seeks',()=>{
    for (const k of [-1,1]) {
      const number=k<0?14:27, turn=k<0?set.door14:set.door27
      const panel=s.live.getObjectByName(`No. ${number} · street door`)!
      const axis=panel.children[0]
      const open=s.walls.map(r=>r.slice())
      for (const amount of [0,.34,.862,1,0]) {
        turn(amount)
        panel.updateMatrixWorld(true)
        const a=k*Math.PI*.5*amount
        const knob=new T.Vector3(0,1.1,.12).applyMatrix4(axis.matrixWorld)
        assert.equal(turn.pivot,panel)
        assert.ok(turn.knob('outside').distanceTo(knob)<1e-6)
        assert.ok(turn.knob('inside').distanceTo(new T.Vector3(0,1.1,-.12).applyMatrix4(axis.matrixWorld))<1e-6)
        assert.ok(Math.abs(knob.x-(.9-.9*Math.cos(a)-k*.12*Math.sin(a)))<1e-6)
        assert.ok(Math.abs(knob.z-(7*k+.9*Math.sin(a)-k*.12*Math.cos(a)))<1e-6)
        assert.ok(!walkable(knob.x,knob.z,s.bounds,s.walls))
        if (amount===0||amount===1) assert.equal(clearSegment([0,6.21*k],[0,9.427*k],s.walls),!!amount)
      }
      const detour=route(s,[0,k*5.2],[0,k*10.13])
      assert.deepEqual(detour.at(-1),[0,k*10.13])
      assert.ok(detour.some(([x])=>x>2.86))
      turn(1)
      assert.deepEqual(s.walls,open)
    }
  })
})

test('Snow at 27 · a commotion on the word, never on the wall clock',async t=>{
  const {s,solid}=await square(t,'stars')
  diningSurface(t,solid)
  const through=ray([-2.52,1.62,5.033],[-3.35,1.276,12.57],solid)
  assert.equal(through.length,0,`hostess hidden from street by ${through[0]?.object.name}`)
  endpoints(s,[[-.32,1.474,-5.23],[.5,1.622,-4.88]])
  assert.ok(solid.some(o=>o.name==='A slight fall · paired wheel ruts in powder'))
  assert.ok(solid.some(o=>o.name.includes('persistent fruit')))
  assert.ok(!solid.some(o=>o.name.startsWith('Shirley poppies')))
  const star=s.live.getObjectByName('The smallest star · a reflection in the pane') as T.Sprite
  const point=s.live.getObjectByName('The commotion in the firmament') as T.Points
  function seek(p:number,dt=0) {
    s.tick(dt,20000+p)
    return [star.scale.x,star.scale.y,star.material.opacity,star.material.rotation,
      (point.material as T.PointsMaterial).size,...point.geometry.attributes.color.array]
  }
  // The first character at 104 is the opening quote. The 'N' is *later*,
  // so check that the two frames differ, and each rewinds to itself.
  const now=at(2,104,'Now'), early=seek(103), quote=seek(104), fire=seek(now)
  assert.ok(fire[0]>early[0]*3)
  assert.ok(fire[0]>quote[0] && quote[0]>early[0])
  assert.deepEqual(seek(now,4),fire)
  assert.deepEqual(seek(104),quote)
  assert.deepEqual(seek(103),early)
  assert.deepEqual(seek(104,3),quote)
  assert.deepEqual(seek(now),fire)
})

test('Thirty feet to the pavement · the blind has real depth and clears the casements',async t=>{
  const {s,set,solid}=await square(t,'shadows')
  endpoints(s,[[-.656,1.42,2.93],[.364,1.56,3.359]])
  const centre=set.screen.getWorldPosition(new T.Vector3())
  assert.deepEqual(centre.toArray(),[-2,10.27,-7.16])
  const fabric:T.Mesh[]=[], leaves:T.Mesh[]=[]
  s.live.traverseVisible(o=>{
    if (!(o instanceof T.Mesh)) return
    if (o.name==='Backlit nursery muslin') {
      fabric.push(o)
      assert.ok(o.material.transparent && o.material.opacity<.5 && !o.material.depthWrite)
    }
    if (o.name==='Outward nursery casement') leaves.push(o)
  })
  assert.equal(fabric.length,2)
  const shoulder:P=[-.48,1.548,.166], target:P=[-2.69,10.27,-7.161]
  assert.equal(ray(shoulder,target,solid).length,0)
  assert.ok(ray(shoulder,target,fabric).length)
  const line=(items:T.Mesh[])=>ray([-2.27,10.181,-6.244],[-2.27,10.181,-7.304],items)
  for (const open of [0,1,0]) {
    set.window(open)
    s.scene.updateMatrixWorld()
    assert.equal(!!line(fabric).length,!open)
    assert.equal(!!line(leaves).length,!open)
  }
  const drop=new T.Raycaster(new T.Vector3(-2,9.144,-6.58),down,.01,10).intersectObjects(solid,false)[0]
  assert.ok(drop && Math.abs(drop.distance-9.144)<.039)
})
