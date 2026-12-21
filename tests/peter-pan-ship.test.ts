import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { InstancedMesh, Mesh, MeshStandardMaterial, PointLight, Raycaster, SpotLight, Vector3, type Object3D } from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { curio } from '../src/volumes/peter-pan/curios'
import { ship } from '../src/volumes/peter-pan/ship'
import { settings, type Beat } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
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

const close = (n: number, want: number, tolerance = .00001) =>
  assert.ok(Math.abs(n-want)<tolerance, `${n} is not within ${tolerance} of ${want}`)

/** Clear the crew to test actual surfaces, holes and walking clearance. */
async function fitOut(t: TestContext, beat: Beat) {
  localStage(t)
  const v=settings.flat().find(v=>v.beat===beat)!
  const s=new Stage({...v, async load(){throw new Error('Set rehearsal only')}})
  t.after(()=>s.dispose())
  s.script={cues:[],details:[],sample(line){
    for(const f of this.details) f(phase(v.chapter,line-10000*v.chapter),line)
  }}
  const rig=ship(s,v)
  if (beat==='captain') mountCurio((s,g)=>curio(s,g,v))(s)
  breeze(s)
  illuminate(s)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  const sea=s.live.children.find(o=>o instanceof Water)!
  const wood:Mesh[]=[]
  s.fixed.traverseVisible(o=>{if(o instanceof Mesh && o.receiveShadow) wood.push(o)})
  function probe(x:number,y:number,z:number, direction:Vector3, distance:number, pieces:Object3D[]=wood) {
    return new Raycaster(new Vector3(x,y,z),direction,.0001,distance).intersectObjects(pieces,false)
  }
  return { s,rig,wood,sea,probe }
}

const down=new Vector3(0,-1,0)
const aft=new Vector3(0,0,1)
const stbd=new Vector3(1,0,0)

function reach(s: Stage, from: Point, goal: Point) {
  assert.ok(walkable(...goal,s.bounds,s.walls),`blocked at ${goal}`)
  let p=from
  for(const q of route(s,from,goal)) {
    assert.ok(clearSegment(p,q,s.walls),`wall on the way from ${p} to ${q}`)
    p=q
  }
  assert.deepEqual(p,goal)
}

function normals(s: Stage) {
  const failures:string[]=[],n=new Vector3()
  for(const part of [s.fixed,s.live]) part.traverse(o=>{
    if(!(o instanceof Mesh)) return
    const g=o.geometry.attributes
    for(let i=0;i<g.normal.count;i++) {
      if(!(Math.abs(n.fromBufferAttribute(g.normal,i).lengthSq()-1)<1e-5)) {
        failures.push(`${o.name}: vertex ${i} at ${n.fromBufferAttribute(g.position,i).toArray()}`)
        break
      }
    }
  })
  assert.deepEqual(failures,[])
}

test('Jolly Roger · the eight berths, gallery, hold, powder room and dark cabin are connected', async t=>{
  const {s,rig,probe,wood}=await fitOut(t,'creek')
  const issues:string[]=[]
  checkEntrance(s,[new Vector3(0,1.43,0)],issues)
  assert.deepEqual(issues,[])
  checkHorizon(s,new Set())
  const floor=floorPlan(s), cost=budget(s,false)
  t.diagnostic(`${floor.area} m² connected; ${cost.sets} fixed, ${cost.total} total, ${cost.inView} in view before cast`)
  assert.ok(floor.area>225 && arrangements(s)>20)
  normals(s)
  const targets:Point[]=[
    [0,0],[-5.23,1],[5.23,-1.65],[-2.45,5.96],[-2.45,5.14],[1.85,4.8],[3,10.48],
    [0,7.6],[-.9,12.86],[-4.2,11.4],[4.89,10.88],[0,14.5],
    [-3.82,-7.55],[-3.5,-13.67],[3.5,-13.67],[1.18,-12.45],[-1.18,-10.05],[.71,-19.21],
    [0,-10.8],[0,-8.5],[1.17,-5.39],
  ]
  for(const p of targets) {
    assert.ok(floor.reaches(...p),`${p} missed on the connected flood`)
    reach(s,s.start,p)
    const [x,z]=p, h=s.heightAt(x,z)
    const hits=probe(x,h+1.87,z,down,2.01)
    assert.ok(hits.length && hits[0].distance>1.766,`${p} floor support and head clearance`)
  }
  for(const z of [-3.48,-4.33,-5.511,-6.54]) {
    const y=s.heightAt(-3.82,z)
    close(probe(-3.82,y+.3,z,down,.5)[0].distance,.3,.082)
  }
  for(const x of [-2.14,2.14]) for(const y of [.46,1.48]) for(const z of [-10.05,-12.45]) {
    close(probe(x,y+.31,z,down,.4)[0].distance,.31,.014)
  }
  close(probe(3,1.15,11.1,down,.6)[0].distance,.31)
  close(probe(3.55,1.05,-.1,down,.3)[0].distance,.23,.005)
  close(probe(-2.4,.79,12.85,down,.5)[0].distance,.34,.01)
  assert.deepEqual(rig.watch.position.toArray(),[-.9,1.45,13.55])
  assert.equal(probe(-.9,1.45,12.45,aft,1.09).length,0)
  assert.equal(probe(0,1.588,14.5,new Vector3(0,-.498,1.45).normalize(),1.5).length,0)
  assert.deepEqual([s.secret!.x,s.secret!.z],[0,15.95])
  // The portholes have circular through-openings and projecting bronze rims.
  assert.equal(probe(-1.77,1.47,-8.85,aft,.71).length,0)
  assert.ok(probe(-1.77,1.729,-8.85,aft,.71).length)
  assert.ok(wood.some(o=>o.material instanceof MeshStandardMaterial && o.material.map?.name==='peter-pan/plank' &&
    o.material.normalMap && o.material.roughnessMap && o.material.customProgramCacheKey().startsWith('hand-finish:')))
  const lamp=checkLighting(s)
  assert.ok(lamp instanceof SpotLight)
  const eye=new Vector3(.366,1.41,.077), at=lamp.getWorldPosition(new Vector3())
  assert.ok(lamp.shadow.getFrustum().containsPoint(eye))
  const beam=new Raycaster(at,eye.clone().sub(at).normalize(),lamp.shadow.camera.near,lamp.distance)
  const hit=beam.intersectObjects(wood,false)[0]
  assert.ok(hit?.object.receiveShadow && hit.distance>eye.distanceTo(at))
})

test('Jolly Roger · the door, helm, light and plank reverse, with real openings and landing marks', async t=>{
  const {s,rig,probe,sea}=await fitOut(t,'rescue')
  const light=(name:string)=>{
    let lamp: PointLight|undefined
    s.live.traverse(o=>{if(o instanceof PointLight && o.name.includes(name)) lamp=o})
    assert.ok(lamp)
    return lamp
  }
  const cabin=light('Cabin lamp')
  assert.equal(cabin.intensity,0)
  assert.ok(light('green light').intensity>0)
  const rudder=s.live.getObjectByName('Rudder · tiller and pintles')!
  const pose=(u:number)=>{
    rig.plank(u); rig.door(u); rig.wheel(u*Math.PI/2); rig.cabin(u)
    s.scene.updateMatrixWorld()
    return [rig.leaf.matrixWorld.toArray(),rig.board.matrixWorld.toArray(),rig.helm.matrixWorld.toArray(),
      rudder.matrixWorld.toArray(),[cabin.intensity],...s.walls.map(rect=>[...rect])]
  }
  const shut=pose(0)
  const handle=rig.leaf.getObjectByName('Outside knob')!
  close(handle.getWorldPosition(new Vector3()).distanceTo(new Vector3(.6,1,7.49)),0)
  assert.ok(!clearSegment([0,6.65],[0,8.89],s.walls))
  assert.ok(new Raycaster(new Vector3(.12,1,7),aft,0,1).intersectObject(rig.leaf).length)
  reach(s,s.start,[-.9,12.86]) // side passage, even when the prisoners are shut in
  assert.ok(!walkable(3.48,2.7,s.bounds,s.walls))
  const half=pose(.5)
  assert.ok(!walkable(-.222,8.15,s.bounds,s.walls))
  const open=pose(1)
  assert.ok(cabin.intensity>0 && clearSegment([0,6.65],[0,8.89],s.walls))
  assert.equal(new Raycaster(new Vector3(.12,1,7),aft,0,1).intersectObject(rig.leaf).length,0)
  assert.ok(walkable(3.48,2.7,s.bounds,s.walls))
  close(rig.board.localToWorld(new Vector3(2.8,0,0)).x,7.77)
  close(new Raycaster(new Vector3(7.52,.74,2.7),down,0,1).intersectObject(rig.board)[0].distance,.6)
  const grip=rig.helm.localToWorld(new Vector3(0,.65,0))
  close(grip.distanceTo(new Vector3(-3.1,.96,5.55)),0)
  close(rudder.rotation.y*1.74,-Math.PI/2*.094)
  const spoke=(a:number)=>{
    const x=-2.45+.37*Math.sin(a), y=.96+.37*Math.cos(a)
    return new Raycaster(new Vector3(x,y,5.22),aft,0,.58).intersectObject(rig.helm)
  }
  assert.ok(spoke(0).length)
  assert.equal(spoke(Math.PI/8).length,0)
  assert.deepEqual(pose(.5),half)
  assert.deepEqual(pose(0),shut)
  assert.deepEqual(pose(1),open)
  close(probe(-4.22,1.51,-1.5,down,.6)[0].distance,.45,.002)
  // Sight through the gunport into Long Tom's bore; at the very same
  // height but 13 cm across, the ray instead strikes the muzzle lip.
  assert.ok(probe(-6.48,.844,-1.5,stbd,4)[0].distance>2.9)
  assert.ok(probe(-6.48,.844,-1.37,stbd,.66).length)
  for(const [x,z] of [[-5.65,1],[5.65,-1.65]]) close(probe(x,1.49,z,down,.6)[0].distance,.47,.003)
  for(let i=0;i<8;i++) close(probe(5.89,-1.28+.30*i,-1.65,down,.2)[0].distance,.1,.002)
  assert.ok(sea instanceof Water && sea.receiveShadow && sea.material.lights)
  assert.ok(s.reflections.has(sea.material.uniforms.mirrorSampler.value))
  assert.equal(sea.material.uniforms.underWay.value,0)
  close(sea.position.y,-1.65)
  assert.equal(probe(-3.82,0,-7.2,down,3,[sea]).length,0)
  assert.ok(probe(-7.25,0,1,down,3,[sea]).length)
  assert.equal(probe(6.31,-1.45,-1.65,stbd,13.4).length,0)
  close(probe(22,0,-1.65,down,2)[0].distance,1.23,.005)
  assert.ok(s.live.getObjectByName('Main course · brailed canvas'))
  assert.equal(sea.material.uniforms.sunDirection.value,s.sun)
  assert.match(sea.material.vertexShader,/worldPosition\.xyz = surface;[\s\S]*<shadowmap_vertex>/)
  assert.match(sea.material.fragmentShader,/getShadow\(directionalShadowMap/)
  assert.match(sea.material.fragmentShader,/getShadow\(spotShadowMap/)
  assert.match(sea.material.fragmentShader,/texture2D\(mirrorSampler/)
})

test('Three bells · the island falls astern, crests break and the sails draw from their fixed heads',async t=>{
  const {s,sea}=await fitOut(t,'captain')
  const issues:string[]=[]
  checkApproach(s,floorPlan(s),issues)
  assert.deepEqual(issues,[])
  checkHorizon(s,new Set())
  assert.ok(checkLighting(s)?.castShadow)
  normals(s)
  const cost=budget(s,false)
  t.diagnostic(`At sea: ${cost.total} triangles before the cast; ${cost.inView} in view`)
  const island=s.live.getObjectByName('Neverland · falling astern')!
  const canvas=s.live.getObjectByName('Main course · drawing canvas')
  const hanks=s.live.getObjectByName('Hanks on the pins')
  const spray=s.live.getObjectByName('Spindrift · the bows meeting a crest')
  assert.ok(hanks instanceof InstancedMesh && spray instanceof InstancedMesh)
  assert.ok(canvas instanceof Mesh && canvas.castShadow && canvas.receiveShadow)
  assert.equal(canvas.material.map.name,'peter-pan/linen')
  assert.equal(canvas.geometry.morphAttributes.normal.length,4)
  const point=(i:number)=>canvas.getVertexPosition(i,new Vector3())
  const head=point(0), belly=point(Math.floor(canvas.geometry.attributes.position.count*.53))
  const lines=hanks.instanceMatrix.array.slice(), start=island.rotation.y
  assert.equal(sea.material.uniforms.underWay.value,1)
  close(start,Math.PI)
  const wheel=at(16,2,'turned the ship round')
  s.tick(1.187,160000+(wheel+2.99)/2)
  close(head.distanceTo(point(0)),0)
  assert.ok(belly.distanceTo(point(Math.floor(canvas.geometry.attributes.position.count*.53)))>.036)
  assert.notDeepEqual(hanks.instanceMatrix.array,lines)
  assert.ok(spray.count>0 && spray.instanceMatrix.array.every(Number.isFinite))
  close(sea.material.uniforms.time.value,1.187)
  close(island.rotation.y,Math.PI/2)
  s.tick(0,160002.994)
  close(island.rotation.y,0)
  s.tick(0,160001)
  close(island.rotation.y,start)
})
