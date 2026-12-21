import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  DataTexture, DoubleSide, Mesh, MeshBasicMaterial, PerspectiveCamera, Raycaster,
  Scene, SkinnedMesh, Vector3, type BufferGeometry, type MeshPhysicalMaterial, type Object3D,
} from 'three'
import { makeActor, updateCastDetail, type Actor } from '../src/cast'
import { appearance, changes } from '../src/cast/leagues/company'
import { cards, identity, type Identity } from '../src/cast/leagues/watches'
import { refine, type Surface } from '../src/cast/refine'
import { settings } from '../src/volumes/leagues/story'
import { diving, roster } from '../src/volumes/leagues/wardrobe'
import { localStage } from './stage-environment'

const V = () => new Vector3()
const snap = { steps: .271, stroke: .417, snap: true }
const identities=Object.keys(cards) as Identity[]
const main=new Map(identities.map(id=>[appearance(id),id]))
const cuts=new Set(main.keys())
for(const visit of settings.flat())for(const key of visit.players){
  const id=identity(visit,key), {from,to}=changes(visit,id,diving(visit)&&id!=='Diver')
  cuts.add(appearance(id,from,to))
}
cuts.add(appearance('Frenchman','masked'))
cuts.add(appearance('Caulker','submerged'))
cuts.add(appearance('Bonnet','period'))
cuts.add(appearance('Rigger','period'))

function part(root:Object3D,name:string) {
  const mesh=root.getObjectByName(name)
  assert.ok(mesh instanceof SkinnedMesh,`${root.name}: missing ${name}`)
  return mesh as SkinnedMesh<BufferGeometry, MeshPhysicalMaterial>
}
function rest(m:SkinnedMesh,name:string){
  const {bones,boneInverses}=m.skeleton
  return V().setFromMatrixPosition(boneInverses[bones.findIndex(b=>b.name===name)]).negate()
}
function streams(m:SkinnedMesh) {
  const {attributes:a,index,morphAttributes:targets}=m.geometry
  const n=a.position.count
  assert.ok(n>0&&n<65535&&index?.count&&index.array instanceof Uint16Array,m.name)
  assert.ok(a.position.array.every(Number.isFinite),`${m.name}: non-finite vertex`)
  assert.equal(a.normal.array.length,4*n,m.name)
  assert.equal(a.uv.count,n,m.name)
  for(const [j,delta] of (targets.position??[]).entries()) {
    assert.ok(delta.count===n&&delta.array.every(Number.isFinite))
    assert.equal(targets.normal![j].array.length,4*n)
  }
  const weights=a.skinWeight.array, normal=a.normal.array
  for(let i=0;i<weights.length;i+=4)if(weights[i]+weights[i+1]+weights[i+2]+weights[i+3]!==255)
    assert.fail(`${m.name}: weights ${i/4}`)
  for(const i of index.array) {
    if(i>=n||!(normal[i*4]||normal[i*4+1]||normal[i*4+2]))assert.fail(`${m.name}: bad index or normal ${i}`)
  }
}

// Independent ray intersections with the decoded skin, not the fitter's
// own radius or the bounding box of a cap. Sample perimeters AND lock roots.
function roots(face:SkinnedMesh,hair:SkinnedMesh) {
  const c=rest(face,'eyeL').lerp(rest(face,'eyeR'),.5).setZ(rest(face,'head').z)
  const surface=new Mesh(face.geometry,new MeshBasicMaterial({side:DoubleSide}))
  const a=hair.geometry.attributes.position
  for (const key of ['hairline','roots']) {
    const ring:number[]=hair.geometry.userData[key]
    assert.ok(ring.length>100)
    for (let j=0;j<ring.length;j+=27) {
      const d=V().fromBufferAttribute(a,ring[j]).sub(c), length=d.length()
      const hit=new Raycaster(c,d.normalize()).intersectObject(surface,false).at(-1)
      assert.ok(hit&&hit.distance>length&&hit.distance<length+.0012,`${key} ${j}: ${hit?.distance} vs ${length}`)
    }
  }
  surface.material.dispose()
}

function blink(actor:Actor) {
  const {root}=actor, face=part(root,'Face'), eyes=part(root,'Eyes'), hair=part(root,'Hair')
  const forward=new Vector3(0,0,1).transformDirection(root.getObjectByName('head')!.matrixWorld)
  const key=face.morphTargetDictionary!.blink, lids=face.morphTargetInfluences!
  for (const side of ['eyeL','eyeR']) {
    const from=root.getObjectByName(side)!.getWorldPosition(V()).addScaledVector(forward,.287)
    const ray=new Raycaster(from,forward.clone().negate())
    const hit=ray.intersectObject(eyes,false)[0]
    assert.ok(hit,`${side} misses pupil`)
    ray.far=hit.distance
    const covered=()=>ray.intersectObject(face,false).some(x=>face.geometry.attributes.color.getW(x.face!.a)<.95)
    lids[key]=0
    assert.ok(!covered(),`${side} is buried`)
    assert.equal(ray.intersectObject(hair,false).length,0,`${side} covered by hair`)
    lids[key]=1
    assert.ok(covered(),`${side} blink misses cornea`)
    lids[key]=0
  }
}

// Intersections of actual triangle edges with fixed planes, ignoring the
// root scale, the arms, beards, hats, jewellery and the texture atlases.
function slice(m:SkinnedMesh,heights:number[],head:boolean) {
  const {index,attributes:a}=m.geometry, p=a.position
  const points=heights.map(()=>[0,0,0])
  const eligible=Array.from({length:p.count},(_,j)=>head
    ?a.color.getW(j)<.95&&Math.abs(p.getX(j))<.137
    :/^(hips|chest|waist|neck|collar[LR])$/.test(m.skeleton.bones[a.skinIndex.getX(j)].name))
  const edges=index!.array
  for(let j=0;j<edges.length;j++) {
    const u=edges[j],w=edges[j%3===2?j-2:j+1]
    if(!eligible[u]||!eligible[w])continue
    const lo=p.getY(u),hi=p.getY(w)
    for(let n=0;n<heights.length;n++) {
      if(lo>heights[n]||hi<=heights[n])continue
      const t=(heights[n]-lo)/(hi-lo)
      const x=Math.abs(p.getX(u)*(1-t)+p.getX(w)*t), z=p.getZ(u)*(1-t)+p.getZ(w)*t
      const cross=points[n]
      cross[0]=Math.max(x,cross[0]);cross[1]=Math.max(z,cross[1]);cross[2]=Math.min(z,cross[2])
    }
  }
  assert.ok(points.every(row=>row[0]>0&&row[1]>0),`incomplete ${m.name}: ${points}`)
  return points.flat()
}
function separation(data:Map<Identity,number[]>) {
  let min=Infinity, pair=''
  const close:string[]=[]
  for(const [a,x] of data)for(const [b,y] of data){
    if(a===b)continue
    const rms=Math.sqrt(x.reduce((s,e,j)=>s+(e-y[j])**2,0)/x.length)*1000
    if(rms<min){ min=rms; pair=`${a}/${b}` }
    if(a<b&&rms<=(x.length===27?2:4))close.push(`${a}/${b} ${rms.toFixed(2)}`)
  }
  return {min,pair,close}
}

test('Leagues: every measured portrait retains live eyes, hair, hands and folds after refinement',async t=>{
  localStage(t)
  const old=globalThis.Worker
  const errors:string[]=[], refined:string[]=[]
  class DetailWorker {
    onmessage?: (message:{data:Surface[]})=>void
    postMessage(data:Surface[]) {
      try{this.onmessage?.({data:data.map(refine)})}
      catch(e){errors.push(`${refined.at(-1)}: ${e}`); throw e}
    }
    terminate(){}
  }
  Object.assign(globalThis,{Worker:DetailWorker})
  t.after(()=>Object.assign(globalThis,{Worker:old}))
  const scene=new Scene(), camera=new PerspectiveCamera(58,1.6,.05,330)
  const heads=new Map<Identity,number[]>(),bodies=new Map<Identity,number[]>()
  const base:number[]=[],fine:number[]=[]
  assert.equal(Object.keys(roster).length,27)
  assert.equal(identities.length,87)
  assert.equal(new Set(identities.map(id=>cards[id].hair.line.join())).size,identities.length)
  for(const role of cuts) {
    let actor:Actor|undefined
    try{
      actor=await makeActor(role)
      const {root}=actor
      scene.add(root)
      const face=part(root,'Face'),cloth=part(root,'Fabric'),hair=part(root,'Hair')
      assert.equal(face.skeleton.bones.length,54)
      assert.deepEqual(Object.keys(face.morphTargetDictionary!),['blink','speak','round','smile','brow','grief'])
      assert.deepEqual(Object.keys(cloth.morphTargetDictionary!),['sit','kneel'])
      assert.ok(part(root,'Eyes').material.map instanceof DataTexture)
      const all:SkinnedMesh[]=[]
      root.traverse(o=>{if(o instanceof SkinnedMesh)all.push(o)})
      for(const m of all) {
        assert.equal(m.skeleton,face.skeleton)
        streams(m)
      }
      const id=main.get(role)
      if(id) {
        const eyeline=rest(face,'eyeL').y, waist=rest(face,'waist').y, shoulder=rest(face,'armL').y
        heads.set(id,slice(face,[-.09,-.076,-.061,-.04,-.022,0,.018,.042,.061].map(y=>eyeline+y),true))
        bodies.set(id,slice(cloth,[.05,.21,.39,.54,.74,.91].map(t=>waist+(shoulder-waist)*t),false))
        roots(face,hair)
      }
      const before=all.map(m=>m.geometry)
      const triangles=()=>{
        let n=0
        root.traverseVisible(o=>{if(o instanceof SkinnedMesh)n+=o.geometry.index!.count/3})
        return n
      }
      base.push(triangles())
      actor.act('idle',0,1,snap)
      root.updateMatrixWorld(true)
      blink(actor)
      const wrist=actor.rightHand.getWorldPosition(V())
      camera.position.set(0,1.46,3.21)
      refined.push(role)
      updateCastDetail(camera,scene)
      updateCastDetail(camera,scene)
      assert.ok(face.geometry!==before[all.indexOf(face)],'no detail swap')
      for(const m of all)streams(m)
      fine.push(triangles())
      assert.ok(fine.at(-1)!>base.at(-1)!*2)
      blink(actor)
      assert.ok(actor.rightHand.getWorldPosition(V()).distanceTo(wrist)<1e-7)
      for(const pose of ['walk','kneel','sit','talk','brace','drive'] as const) {
        actor.act(pose,.84,1,snap)
        root.updateMatrixWorld(true)
        assert.ok(face.skeleton.bones.every(b=>b.matrixWorld.elements.every(Number.isFinite)))
        if(pose==='sit'||pose==='kneel')assert.equal(cloth.morphTargetInfluences![cloth.morphTargetDictionary![pose]],1)
        if(pose==='talk')assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.speak]>0)
      }
      const right=new Vector3(-.257,1.223,.356)
      actor.act('reach',.41,1,{...snap,right})
      assert.ok(actor.rightHand.getWorldPosition(V()).distanceTo(right)<.0001,'grip missed')
      camera.position.z=26
      updateCastDetail(camera,scene)
      assert.ok(all.every((m,i)=>m.geometry===before[i]))
    }catch(e){errors.push(`${role}: ${e}`)}
    finally{actor?.dispose()}
  }
  const h=separation(heads),b=separation(bodies)
  if(h.close.length)t.diagnostic(`Heads: ${h.close.join('; ')}`)
  if(b.close.length)t.diagnostic(`Bodies: ${b.close.join('; ')}`)
  const range=(values:number[])=>`${Math.min(...values)}–${Math.max(...values)}`
  t.diagnostic(`${heads.size} identities, ${cuts.size} looks; nearest head ${h.pair} ${h.min.toFixed(2)} mm, `+
    `torso ${b.pair} ${b.min.toFixed(2)} mm RMS; ${range(base)} → ${range(fine)} triangles including fitted parts`)
  assert.deepEqual(errors,[])
  assert.equal(heads.size,identities.length)
  assert.ok(h.min>2,h.pair)
  assert.ok(b.min>4,b.pair)
})

test('Leagues: concurrent disguises and costume disposal cannot modify the donor or a fellow player',async t=>{
  localStage(t)
  const donor=await makeActor('nick')
  const original=part(donor.root,'Face')
  const vertex=original.geometry.attributes.position.array.slice()
  const inverses=original.skeleton.boneInverses.map(m=>m.clone())
  const a=await makeActor(appearance('Aronnax')), b=await makeActor(appearance('Aronnax'))
  const diver=await makeActor(appearance('Aronnax','submerged'))
  const first=part(a.root,'Face'),again=part(b.root,'Face'), wet=part(diver.root,'Face')
  assert.equal(first.geometry,again.geometry)
  assert.notEqual(first.skeleton,again.skeleton)
  assert.notEqual(first.geometry,original.geometry)
  assert.notEqual(first.material,again.material)
  assert.notEqual(first.material.map,original.material.map)
  assert.notEqual(part(a.root,'Fabric').geometry,part(diver.root,'Fabric').geometry)
  assert.deepEqual(first.geometry.attributes.position.array,wet.geometry.attributes.position.array)
  const tone=again.material.color.clone()
  first.material.color.setHex(0x795776)
  assert.ok(again.material.color.equals(tone))
  a.dispose();diver.dispose()
  b.act('talk',1.674,1,snap)
  assert.ok(again.morphTargetInfluences![1]>0)
  b.dispose()
  assert.deepEqual(original.geometry.attributes.position.array,vertex)
  original.skeleton.boneInverses.forEach((m,i)=>assert.ok(m.equals(inverses[i])))
  donor.dispose()
})
