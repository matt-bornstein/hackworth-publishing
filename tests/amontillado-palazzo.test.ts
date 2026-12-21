import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Box3, InstancedMesh, Mesh, Raycaster, SpotLight, Vector3 } from 'three'
import { curio } from '../src/volumes/amontillado/curios'
import { palazzo, stairPath } from '../src/volumes/amontillado/palazzo'
import { at } from '../src/volumes/amontillado/phrasing'
import { settings } from '../src/volumes/amontillado/story'
import { illuminate } from '../src/world/atmosphere'
import { mountCurio } from '../src/world/curios'
import { clearSegment, walkable } from '../src/world/movement'
import { surfaceDetail } from '../src/world/patina'
import { route } from '../src/world/routes'
import { Stage, type Point } from '../src/world/stage'
import type { XYZ } from '../src/world/workshop'
import { checkApproach } from './expansion'
import { floorPlan } from './floor-plan'
import { checkLighting } from './lighting'
import { budget } from './scene-budget'
import { arrangements, checkHorizon } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

function close(n:number, expected:number, margin=.001) {
  assert.ok(Math.abs(n-expected)<margin,`${n} is not within ${margin} of ${expected}`)
}

// Rehearse the architecture without the moving hands or flambeaux. The
// same sightlines are tested with the fitted cast in volume-stages.test.ts.
async function survey(t:TestContext, beat:'vow'|'descent') {
  localStage(t)
  const v=settings[0].find(v=>v.beat===beat)!
  const s=new Stage({...v,async load(){ throw new Error('set workshop only') }})
  t.after(()=>s.dispose())
  s.script={cues:[],details:[],sample(line) {
    for(const detail of this.details) detail(0,line)
  }}
  if(beat==='vow') s.view(-.287,2.169,-.229,-.083,1.339)
  else s.view(.31,2.678,-.031,-.164,1.328)
  palazzo(s,v)
  const cost=budget(s,false)
  mountCurio((s,g)=>curio(s,g,v))(s)
  illuminate(s)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  const solids: {mesh:Mesh; box:Box3}[]=[]
  const names=new Set<string>()
  let unique=0, instances=0
  s.fixed.traverseVisible(o=>{
    if(!(o instanceof Mesh)) return
    if(!o.material.transparent) solids.push({mesh:o,box:new Box3().setFromObject(o)})
    if(o instanceof InstancedMesh) instances+=o.count
    const {geometry:g}=o
    if(names.has(g.uuid)) return
    names.add(g.uuid)
    unique+=(g.index?.count??g.attributes.position.count)/3
    const {normal:n,position:p,uv}=g.attributes
    for(let i=0;i<p.count;i++) {
      const len=n.getX(i)**2+n.getY(i)**2+n.getZ(i)**2
      if(Math.abs(len-1)<.0001 && Number.isFinite(p.getX(i)+p.getY(i)+p.getZ(i)+uv.getX(i)+uv.getY(i))) continue
      assert.fail(`${o.name}: non-finite vertex or non-unit normal at ${i}`)
    }
  })
  const cast=(from:XYZ,dir:XYZ,far:number,near=.0001)=>{
    const ray=new Raycaster(new Vector3(...from),new Vector3(...dir).normalize(),near,far)
    const end=ray.ray.at(far,new Vector3())
    const range=new Box3().setFromPoints([ray.ray.origin,end])
    const candidates=solids.filter(o=>range.intersectsBox(o.box)).map(o=>o.mesh)
    return ray.intersectObjects(candidates,false)[0]
  }
  function clear(a:XYZ,b:XYZ) {
    const d=new Vector3(...b).sub(new Vector3(...a))
    const hit=cast(a,d.toArray(),d.length())
    assert.ok(!hit,`${hit?.object.name}: obstruction at ${hit?.point.toArray()} from ${a} to ${b}`)
  }
  const floor=floorPlan(s)
  function support([x,z]:Point, tolerance=.022) {
    assert.ok(walkable(x,z,s.bounds,s.walls)&&floor.reaches(x,z),`cannot reach ${x}, ${z}`)
    const y=s.heightAt(x,z)
    const surface=cast([x,y+2.12,z],[0,-1,0],2.32)
    assert.ok(surface?.object.receiveShadow,`unsupported floor at ${x}, ${z}`)
    assert.ok(Math.abs(surface.point.y-y)<tolerance,
      `${surface.object.name} above or below walking grade at ${x}, ${z}: ${surface.point.y} vs ${y}`)
    return Math.abs(surface.point.y-y)
  }
  function access(to:Point) {
    support(to)
    for(const [a,b] of [[s.start,to],[to,s.start]]) {
      let previous=a
      for(const next of route(s,a,b)) {
        assert.ok(clearSegment(previous,next,s.walls),`blocked from ${previous} to ${next}`)
        previous=next
      }
      assert.ok(Math.hypot(previous[0]-b[0],previous[1]-b[1])<.06,`walk ends short of ${b}`)
    }
  }
  const issues:string[]=[]
  const key=checkLighting(s)
  assert.ok(key instanceof SpotLight && key.name.includes('oil cup'))
  const bulb=key.getWorldPosition(new Vector3())
  const eyes=beat==='vow'? [[-1.137,1.62,.13],[.57,1.61,.05]]:[[-.56,1.62,.1],[.66,1.61,.48]]
  checkEntrance(s,eyes.map(pt=>new Vector3(...pt)),issues)
  for(const point of eyes) {
    const eye=new Vector3(...point)
    assert.ok(key.shadow.getFrustum().containsPoint(eye))
    const d=eye.sub(bulb)
    const receiver=cast(bulb.toArray(),d.toArray(),key.distance,key.shadow.camera.near)
    assert.ok(receiver && receiver.distance>d.length() && receiver.object.receiveShadow,
      `no clear fixture → ${point} → shadow receiver`)
  }
  assert.equal(s.heightAt(0,0),0)
  assert.ok(s.inside && floor.area>110 && arrangements(s)>30)
  assert.ok(cost.sets>2_500_000 && unique<cost.sets*.62 && instances>600)
  checkApproach(s,floor,issues)
  checkHorizon(s,new Set())
  assert.deepEqual(issues,[])
  const {draws,inView}=budget(s,false)
  t.diagnostic(`${beat}: ${floor.area} m², ${cost.sets} fixed triangles before the discovery; `+
    `with discovery ${unique} unique fixed triangles, ${instances} impressions, ${draws} draws, ${inView} in view`)
  return {s,cast,clear,support,access}
}

test('The tasting: four working apartments, an open casement and one unobstructed datum for the glasses', async t=>{
  const {s,cast,clear,access}=await survey(t,'vow')
  for(const point of [[-7.9,-1.55],[-7.95,2.93],[7.82,-1.36],[8.052,3.758],[-2.42,-3.146],[3.84,.529]] as Point[])
    access(point)
  for(const x of [-1.149,-.673,0,.516,1.149]) {
    for(const z of [-.949,-.666,-.547]) close(cast([x,1.59,z],[0,-1,0],1).point.y,.82,.001)
    clear([x,1.49,3.41],[x,1.49,-.42])
  }
  assert.ok(!walkable(0,-1,s.bounds,s.walls))
  const canvas=cast([.44,1.63,-.139],[-3.44,1.09,-1.241],5)
  assert.match(canvas.object.name,/Veduta/)
  // A clear ray to the sun, and a different ray through the open
  // casements to an actual three-dimensional building across the water.
  assert.ok(!cast([.56,1.58,0],s.sun.toArray(),37))
  const far=cast([0,1.521,-3.209],[0,0,-1],24)
  assert.ok(far.point.z< -12 && far.point.z> -25)
  const lid=cast([0,1.588,0],[0,1,0],6)
  assert.match(lid.object.name,/Quadratura/)
  const ribbon=s.live.getObjectByName('At the easel · the dealer’s loose tie')!
  const angle=ribbon.rotation.x
  s.tick(0,10000+at(3,'painting'))
  const shift=ribbon.rotation.x
  assert.ok(shift>angle+.1)
  s.tick(3,10000+at(3,'painting'))
  assert.equal(ribbon.rotation.x,shift)
  s.tick(0,10001)
  assert.equal(ribbon.rotation.x,angle)
})

test('The empty palazzo: sockets, real steps, landing, overhead clearance and return from the catacombs',async t=>{
  const {s,cast,clear,support,access}=await survey(t,'descent')
  for(const point of [[-6.81,2.472],[1.036,-2.8],[-1.77,-6.5],[4.2,-6.7],[4.506,-7.904]] as Point[])
    access(point)
  // The east edge of the dry floor lies *beyond* the outer wall of the
  // salon and below river level. The canal must stop outside the vault.
  for(const z of [-8.27,-7.87,-6.47,-5.27]) support([5.52,z])
  for(const x of [-1.12,-.74]) {
    clear([x,1.28,.19],[x,1.28,-.48])
    close(cast([x,2,-.48],[0,-1,0],1.1).point.y,1.07)
  }
  for(const x of [-.53,.84]) {
    assert.ok(clearSegment([x,0],[x,-1.4],s.walls))
    for(const h of [.47,1.588,2.04]) clear([x,h,0],[x,h,-1.4])
  }
  const start=stairPath(0),end=stairPath(1)
  assert.deepEqual(start,[0,-.36])
  assert.deepEqual(stairPath(-.1),start)
  assert.deepEqual(stairPath(1.2),end)
  close(s.heightAt(...end),-4.896)
  let length=0, maxError=0, headroom=Infinity
  let prev=start,delta=new Vector3(0,0,-1)
  for(let i=1;i<=400;i++) {
    const next=stairPath(i/400), [x,z]=next
    assert.ok(clearSegment(prev,next,s.walls),`blocked on the centre line at ${next}`)
    const dy=s.heightAt(...prev)-s.heightAt(...next)
    assert.ok(dy>=0 && dy<.025,`discontinuous grade at ${next}: ${dy}`)
    const direction=new Vector3(x-prev[0],0,z-prev[1])
    const d=direction.length()
    close(d,21.817/400,.00005)
    length+=d
    direction.normalize()
    assert.ok(direction.dot(delta)>.9995,`sharp corner at ${next}`)
    delta=direction
    if(!(i%4)) maxError=Math.max(maxError,support(next,.04))
    if(i>152 && i<361 && !(i%8)) {
      for(const offset of [-.38,.38]) {
        maxError=Math.max(maxError,support([x-direction.z*offset,z+direction.x*offset],.04))
      }
      const ceiling=cast([x,s.heightAt(x,z)+.3,z],[0,1,0],5)
      assert.ok(ceiling,`no soffit over ${next}`)
      headroom=Math.min(headroom,ceiling.distance+.3)
    }
    prev=next
  }
  close(length,21.817,.002)
  assert.ok(headroom>2.57)
  // Sweep the knee, eye and high end of the torch, both on the actor's
  // line and on the guide's independent path round the inside rail.
  for(const path of [Array.from({length:51},(_,i)=>stairPath(i/50)),route(s,s.start,end)]) {
    let last=s.start
    for(const next of path) {
      const n=Math.ceil(Math.hypot(next[0]-last[0],next[1]-last[1])/.47)
      for(let j=0;j<n;j++) {
        const point=(u:number,h:number):XYZ=>{
          const x=last[0]+u*(next[0]-last[0]),z=last[1]+u*(next[1]-last[1])
          return [x,s.heightAt(x,z)+h,z]
        }
        for(const h of [.46,1.588,2.144]) clear(point(j/n,h),point((j+1)/n,h))
      }
      last=next
    }
  }
  const spindle=cast([0,.24,-9.7],[1,0,0],1.2)
  assert.match(spindle.object.name,/baluster/)
  clear([0,.17,-9.86],[1.2,.17,-9.86])
  // Fitted right-hand socket at “cautious”. Measure across the rail,
  // not vertically through its inclined (therefore elliptical) section.
  for(const k of [-1,1]) {
    const grip=cast([.7915-.084*k,-.0717,-11.194],[k,0,0],.16)
    close(grip.point.x,.7915-.029*k)
  }
  const bell=s.live.getObjectByName('The unanswered pull')!
  const home=bell.rotation.z
  s.tick(0,10000+at(24,'absconded'))
  assert.notEqual(bell.rotation.z,home)
  s.tick(0,10000+at(25,'damp ground')+.001)
  const ring=s.live.getObjectByName('A tremor in the basin')!
  assert.ok(ring.visible)
  const held=ring.scale.clone()
  s.tick(3,10000+at(25,'damp ground')+.001)
  assert.ok(ring.scale.equals(held))
  s.tick(0,10024)
  assert.equal(bell.rotation.z,home)
  t.diagnostic(`${length.toFixed(3)} m of path, 4.896 m fall; maximum sampled step error ${maxError.toFixed(3)} m; `+
    `minimum sampled headroom ${headroom.toFixed(3)} m`)
})
