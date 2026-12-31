import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { InstancedMesh, Matrix4, Mesh, Points, Raycaster, SkinnedMesh, Vector3, type Intersection, type Object3D } from 'three'
import { volumes } from '../src/volumes/library'
import { at } from '../src/volumes/peter-rabbit/play'
import { buildStage } from '../src/world/production'
import type { Stage } from '../src/world/stage'
import { floorPlan } from './floor-plan'
import { budget } from './scene-budget'
import { arrangements } from './set-dressing'
import { localStage } from './stage-environment'

const book=volumes.find(v=>v.id==='peter-rabbit')!.book
const mother='Mrs. Rabbit', little=['Flopsy','Mopsy','Cotton-tail']
const xyz=(x=0,y=0,z=0)=>new Vector3(x,y,z)
const point=(o:Object3D)=>o.getWorldPosition(xyz())

function get(o:Object3D,name:string) {
  const part=o.getObjectByName(name)
  assert.ok(part,`Missing ${name} on ${o.name}`)
  return part
}

function near(a:Vector3,b:Vector3,mm:number,name:string) {
  const gap=a.distanceTo(b)*1000
  assert.ok(gap<mm,`${name} is ${gap.toFixed(2)} mm away`)
}

/** All moving joints, the food, the sand grains and the cloth must enter
 * on the requested word. Only the hidden clockwork and atmospheric motes
 * are allowed to run independently. */
function state(s:Stage) {
  const values=[...s.walls.flat(),...s.focus.anchor.matrixWorld.elements]
  for(const root of s.live.children) {
    if(root===s.discovery?.model || root instanceof Points) continue
    root.traverse(o=>{
      values.push(...o.matrixWorld.elements,Number(o.visible))
      if (o instanceof Mesh && o.morphTargetInfluences) values.push(...o.morphTargetInfluences)
      if (o instanceof InstancedMesh) values.push(...o.instanceMatrix.array)
    })
  }
  assert.ok(values.every(Number.isFinite))
  return values
}

async function visit(t:TestContext,cut:number,direct:number) {
  localStage(t)
  const v=book.settings[0].find(v=>v.line===10000+cut)!
  const s=await buildStage(v,10000+direct)
  t.after(()=>s.dispose())
  s.scene.updateMatrixWorld()
  const prop=(name:string)=>get(s.live,name)
  const bone=(id:string,name:string)=>get(prop(id),name)
  const joint=(id:string,name:string)=>point(bone(id,name))
  const paw=(id:string,side:string,name:string)=>{
    const target=point(prop(name))
    near(joint(id,'grip'+side),target,.01,name)
    const layer=bone(id,'Pelt')
    assert.ok(layer instanceof SkinnedMesh)
    const fingers=layer.geometry.userData.sections.find((row:{name:string})=>row.name==='Fingers and dewclaw '+side)
    const v=xyz()
    let gap=Infinity
    for(let i=fingers.start;i<fingers.end;++i){
      layer.getVertexPosition(i,v).applyMatrix4(layer.matrixWorld)
      gap=Math.min(gap,target.distanceTo(v))
    }
    assert.ok(gap<.006,`${id} misses ${name} with the fitted paw`)
  }
  const seek=(p:number,dt=0)=>{
    s.tick(dt,10000+p)
    s.scene.updateMatrixWorld()
  }
  const first=state(s)
  const same=()=>{
    const values=state(s)
    assert.equal(values.length,first.length)
    assert.equal(values.findIndex((n,i)=>Math.abs(n-first[i])>1e-6),-1,`Different pose at ${direct}`)
  }
  for (const from of [cut,cut===32?32.9999:cut===33?35.9999:36.9999]) {
    seek(from)
    seek(direct)
    same()
  }
  seek(direct,3)
  same()
  // Both sides of every authored cue, including interrupted gestures.
  const joints=['Peter',mother,...little].flatMap(id=>['head','gripL','gripR','soleL','soleR'].map(n=>bone(id,n)))
  for(const [p] of s.script!.cues) {
    seek(p-1e-7)
    const before=joints.map(point)
    seek(p+1e-7)
    joints.forEach((o,i)=>near(point(o),before[i],.2,`${p} · ${o.name}`))
  }
  seek(cut)
  assert.equal(s.live.children.filter(o=>o.userData.rabbit).length,5)
  assert.equal(bone('Peter','Blue jacket').visible,false)
  assert.equal(bone('Peter','Shoe L').visible,false)
  assert.equal(bone('Peter','Shoe R').visible,false)
  assert.ok(bone(mother,'House dress').visible && bone(mother,'Apron').visible)
  for (const name of little) assert.equal(bone(name,'Red cloak').visible,false)
  const floor=floorPlan(s)
  assert.ok(s.inside && floor.area>=170 && arrangements(s)>=28)
  for(const [x,z] of [[0,.54],[0,-10.72],[-11.96,.17],[12.21,.663],[22.48,.24],[.17,11.77]])
    assert.ok(floor.reaches(x,z),`${s.id} does not connect to ${x},${z}`)
  const b=budget(s,false)
  assert.ok(b.sets>5_000_000 && b.shadow>b.sets)
  t.diagnostic(`${s.id}: ${floor.area} m², ${b.sets} set triangles, ${b.total} with the company`)
  return {s,prop,bone,joint,paw,seek}
}

test('The sandbank · six real vaults, five open passages, the skid, lids and stirring spoon',async t=>{
  const {s,prop,bone,joint,paw,seek}=await visit(t,32,32.166)
  const scenery:Mesh[]=[]
  const checked=new Set()
  const v=xyz()
  s.fixed.traverseVisible(o=>{
    if(!(o instanceof Mesh)) return
    if(!o.material.transparent) scenery.push(o)
    if(checked.has(o.geometry)) return
    checked.add(o.geometry)
    const n=o.geometry.attributes.normal
    for(let i=0;i<n.count;++i) {
      if(!(Math.abs(v.fromBufferAttribute(n,i).lengthSq()-1)<1e-5)) assert.fail(`${o.name}: bad normal ${i}`)
    }
  })
  // Look both through and up into the passage, not just at its collision
  // plan. A missing roof or a sealed mouth fails a different ray.
  for(const [x,z,a,b] of [[0,-3.3,0,-8.1],[0,3.3,0,8.3],[3.8,0,8.3,0],
    [-3.8,0,-8.4,0],[15.5,0,19.96,0]]) {
    const axis=xyz(a-x,0,b-z)
    for(const y of [.51,1.588,1.935]) {
      const ray=new Raycaster(xyz(x,y,z),axis.clone().normalize(),0,axis.length())
      assert.equal(ray.intersectObjects(scenery,false).length,0,`blocked passage from ${x},${z} at ${y}`)
    }
    const middle=xyz((x+a)*.5,0,(z+b)*.5)
    const roof=new Raycaster(middle,xyz(0,1),1.96,3.6).intersectObjects(scenery,false)[0]
    assert.ok(roof && roof.object.receiveShadow,`open sky above ${x},${z}`)
  }
  const start=point(prop('Peter')), grit=prop('Two fans of flying sand')
  assert.ok(joint('Peter','head').y>.34)
  assert.ok(grit instanceof InstancedMesh && !grit.visible)
  const grain=new Matrix4()
  seek(32.166)
  assert.ok(grit.visible)
  grit.getMatrixAt(15,grain)
  assert.ok(grain.elements[13]>.057)
  seek(at(32,'soft sand'))
  assert.ok(point(prop('Peter')).distanceTo(start)>3)
  for(const side of ['L','R']){
    assert.ok(joint('Peter','sole'+side).y<.002)
    assert.ok(joint('Peter','grip'+side).y<.04)
    assert.ok(bone('Peter','upperLid'+side).quaternion.w>.99)
  }
  seek(at(32,'eyes.'))
  assert.ok(joint('Peter','head').y<.209)
  assert.ok(bone('Peter','upperLidL').quaternion.w<.93)
  grit.getMatrixAt(15,grain)
  assert.ok(grain.elements[13]<.004)
  const pan=prop('The tilted copper saucepan'), spoon=prop('The wooden stirring spoon')
  for (const p of [32.081,32.261,32.507,32.644,32.814,32.985]) {
    seek(p)
    paw(mother,'L','Left paw · the wooden bail')
    paw(mother,'R','Right paw · the stirring spoon')
    const tip=pan.worldToLocal(point(spoon))
    if(p<32.4 || p>32.98) assert.ok(tip.y<.17 && Math.hypot(tip.x,tip.z)<.164)
    else assert.ok(tip.y>.225 || Math.hypot(tip.x,tip.z)>.263)
    // The family passes through without ever sealing the curio route.
    assert.ok(floorPlan(s).reaches(1.21,-11.05))
  }
})

test('The night hearth · lifting Peter, taking up the quilt, pouring and giving one dose',async t=>{
  const {s,prop,bone,joint,paw,seek}=await visit(t,33,34.952)
  const quilt=prop('The rising white counterpane').children[0]
  assert.ok(quilt instanceof Mesh)
  assert.equal(s.focus.line,10033)
  assert.deepEqual(quilt.morphTargetInfluences,[1,0,0])
  seek(34.128)
  assert.ok(joint('Peter','soleL').y>.739)
  assert.equal(s.focus.line,10034)
  assert.equal(s.focus.anchor,bone(mother,'gripL'))
  // A real vertex on the morphing upper hem meets the grip throughout
  // the tuck, not just in the two extreme cuts.
  for(const p of [34.199,34.228,34.26,34.293]) {
    seek(p)
    const hem=quilt.getVertexPosition(123*98+123*21+14,xyz()).applyMatrix4(quilt.matrixWorld)
    near(hem,joint(mother,'gripL'),2,`hem at ${p}`)
  }
  const f=prop('Kettle · the amber stream'), level=prop('Camomile · tea level')
  const hook=point(prop('Kettle · wooden bail'))
  assert.ok(!f.visible && !level.visible)
  let last=0
  for(const p of [34.473,34.497,34.529]) {
    seek(p)
    assert.ok(f.visible && level.visible)
    near(point(f),point(prop('Kettle · pouring lip')),.01,'stream start')
    near(f.localToWorld(xyz(0,1)),point(level),.01,'stream end')
    assert.ok(point(f).y>point(level).y+.062)
    assert.ok(level.position.y>last)
    last=level.position.y
    paw(mother,'L','Kettle · wooden bail')
    paw(mother,'R','Cup · ear')
  }
  seek(34.713)
  near(point(prop('Kettle · wooden bail')),hook,.01,'kettle on its hook')
  assert.ok(!f.visible && prop('The single dose').visible)
  for (const p of [at(34,'Peter!'),34.966,35.008]) {
    seek(p)
    paw(mother,'L','Medicine · chased handle')
    paw(mother,'R','Cup · ear')
    const lip=point(prop('Medicine · silver lip')), shank=point(prop('Medicine · chased handle'))
    near(lip,joint('Peter','mouth'),.01,'spoon to the moving lips')
    const ray=new Raycaster(shank,lip.clone().sub(shank).normalize(),0,lip.distanceTo(shank)-.006)
    assert.deepEqual(ray.intersectObjects([quilt,bone('Peter','Pelt')],false),[])
    for(const k of ['L','R']) {
      const foot=joint('Peter','grip'+k)
      const covered:Intersection[]=new Raycaster(foot,xyz(0,-1,0),0,.046).intersectObject(quilt,false)
      assert.ok(covered.length && covered[0].distance>.012,'paw should rest on the quilt')
    }
  }
  seek(at(35,'bed-time'))
  assert.ok(!prop('The single dose').visible)
  assert.ok(bone('Peter','upperLidL').quaternion.w<.93)
  assert.deepEqual(quilt.morphTargetInfluences,[0,1,0])
})

test('The sharing bowl · three different bites and the quiet bedside beyond',async t=>{
  const {prop,bone,joint,paw,seek}=await visit(t,36,36.612)
  const crust=prop('Cotton-tail · the last crust'), berry=prop('The darkest berry')
  for(const id of little) assert.ok(bone(id,`${id} · supper bib`).visible)
  const from=point(berry)
  assert.ok(crust.visible && point(crust).y<.34)
  seek(at(36,'bread')+.005)
  near(joint('Cotton-tail','mouth'),point(prop('Crust · the soft corner')),.01,'bread')
  near(joint('Cotton-tail','gripL'),crust.localToWorld(xyz(0,-.035)),.01,'crust')
  seek(36.549)
  const height=point(prop('The falling crumb')).y
  seek(at(36,'milk')+.046)
  assert.ok(!crust.visible && height-point(prop('The falling crumb')).y>.214)
  paw('Mopsy','R','Silver · chisel handle')
  near(joint('Mopsy','mouth'),point(prop('Silver · the sipping edge')),.01,'milk')
  seek(at(36,'blackberries'))
  near(point(berry),from,.01,'cluster in the basket')
  seek(36.85)
  assert.ok(point(berry).y>from.y+.26 && berry.parent!.visible)
  near(joint('Flopsy','mouth'),point(berry),.01,'berry')
  near(joint('Flopsy','gripR'),point(berry.parent!),.01,'stem')
  seek(36.992)
  assert.ok(!berry.parent!.visible && !crust.visible)
  assert.ok(bone('Peter','upperLidL').quaternion.w<.93 && joint('Peter','head').x>12)
  assert.ok(point(prop('The pink-rimmed cup')).distanceTo(joint(mother,'gripR'))>.236)
  seek(36)
  assert.ok(berry.parent!.visible && prop('Cotton-tail · the last crust').visible)
})
