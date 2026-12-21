import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Box3, DataTexture, Group, Matrix4, Mesh, MeshPhysicalMaterial, Raycaster, Vector3 } from 'three'
import { curio } from '../src/volumes/amontillado/curios'
import { settings, type Beat } from '../src/volumes/amontillado/story'
import { volumes } from '../src/volumes/library'
import { mountCurio } from '../src/world/curios'
import { tableHeight } from '../src/world/curios/stands'
import { surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

type P=[number,number,number]
const periods:Record<Beat,number>={
  vow:5.4,carnival:1.7,descent:7.2,nitre:10,arms:4.6,sign:6.4,trap:9.2,wall:4.8,midnight:11,
}
const visits=volumes.find(v=>v.id==='amontillado')!.book.settings[0]

function close(a:number,b:number,epsilon=.001) {
  assert.ok(Math.abs(a-b)<epsilon,`${a} ≠ ${b} (tolerance ${epsilon})`)
}

// Work in the maker's millimetres, including for ray distances. Exercise
// the actual stand, turned and raised off the origin, for every movement.
function assemble(beat:Beat) {
  const v=settings[0].find(v=>v.beat===beat)!
  const s=new Stage(visits.find(w=>w.id===v.id)!)
  s.hideaway(3,-1.7,.731,.43)
  mountCurio((s,g)=>curio(s,g,v))(s)
  const model=s.discovery!.model, root=model.children[0] as Group
  s.scene.updateMatrixWorld()
  const inverse=root.matrixWorld.clone().invert()
  const sample=(fraction:number)=>{
    s.tick(periods[beat]*fraction-s.elapsed,v.line)
    model.updateMatrixWorld()
  }
  const link=(name:string)=>{
    const part=root.getObjectByName(name)
    assert.ok(part instanceof Group,`${beat}: ${name}`)
    return part
  }
  const point=(name:string,p:P=[0,0,0])=>new Vector3(...p).applyMatrix4(link(name).matrixWorld).applyMatrix4(inverse)
  const ray=(name:string,p:P,d:P)=>{
    const hit=new Raycaster(new Vector3(...p).applyMatrix4(root.matrixWorld),
      new Vector3(...d).transformDirection(root.matrixWorld)).intersectObject(link(name))[0]
    return hit?hit.distance*1000:Infinity
  }
  return {s,model,root,link,point,sample,ray}
}

test('all nine mounted movements: textured relief, full-cycle clearance, repeatability and independent moving links',async t=>{
  localStage(t)
  assert.equal(visits.length,9)
  const titles=new Set(), jokes=new Set()
  const p=new Vector3(), relative=new Matrix4()
  for(const {beat} of settings[0]) {
    const {s,model,root,sample}=assemble(beat)
    try {
      await s.prepare()
      surfaceDetail(s)
      s.scene.updateMatrixWorld()
      const {title,joke}=s.discovery!
      assert.ok(title.length && joke.length && title===root.name)
      titles.add(title)
      jokes.add(joke)
      close(model.position.y,s.secret!.y+tableHeight)
      const undo=model.matrixWorld.clone().invert()
      const parts:Mesh[]=[]
      const stock=new Set(), n=new Vector3()
      let tris=0, fired=false
      model.traverseVisible(o=>{
        if(!(o instanceof Mesh))return
        const {material:m,geometry:g}=o
        assert.ok(o.castShadow && o.receiveShadow && g.index && g.attributes.uv && g.attributes.color)
        assert.ok(m.map instanceof DataTexture && m.normalMap instanceof DataTexture && m.roughnessMap instanceof DataTexture)
        assert.ok(m.vertexColors && m.customProgramCacheKey().startsWith('hand-finish:'))
        fired ||= m instanceof MeshPhysicalMaterial && m.clearcoat>.5
        stock.add(m)
        const normals=g.attributes.normal
        for(let i=0;i<normals.count;i++) {
          if(!(Math.abs(n.fromBufferAttribute(normals,i).lengthSq()-1)<1e-5))assert.fail(`${o.name}: normal ${i}`)
        }
        assert.ok(g.attributes.uv.array.every(Number.isFinite))
        tris+=g.index.count/3
        parts.push(o)
      })
      assert.ok(fired && stock.size>=2 && stock.size<=3)
      assert.ok(tris>35000 && parts.length<40,`${beat}: ${tris} triangles in ${parts.length} draws`)
      // Split the real lamp into its stem and overhanging shade. A single
      // combined AABB would include the empty space underneath the shade.
      const post=new Box3(),shade=new Box3()
      s.fixed.traverseVisible(o=>{
        if(!(o instanceof Mesh) || o.material.transparent)return
        const attr=o.geometry.attributes.position
        relative.multiplyMatrices(undo,o.matrixWorld)
        for(let i=0;i<attr.count;i++) {
          p.fromBufferAttribute(attr,i).applyMatrix4(relative)
          if(p.y>.012)(p.y<.66?post:shade).expandByPoint(p)
        }
      })
      assert.ok(!post.isEmpty() && !shade.isEmpty())
      const swept=new Box3()
      const initial=parts.map(o=>o.matrixWorld.clone()), moving=new Set()
      for(let j=0;j<=144;j++) {
        sample(j/144)
        parts.forEach((o,i)=>{
          if(!initial[i].equals(o.matrixWorld))moving.add(o.parent)
          relative.multiplyMatrices(undo,o.matrixWorld)
          const attr=o.geometry.attributes.position
          for(let k=0;k<attr.count;k++)swept.expandByPoint(p.fromBufferAttribute(attr,k).applyMatrix4(relative))
        })
      }
      assert.ok(moving.size>=3,`${beat}: ${moving.size} moving links`)
      close(swept.min.y,0,1e-7)
      assert.ok(swept.min.x>-.4235 && swept.max.x<.4235 && swept.min.z>-.366 && swept.max.z<.366)
      assert.ok(!swept.intersectsBox(post.expandByScalar(.01)) && !swept.intersectsBox(shade.expandByScalar(.01)))
      const world=swept.clone().applyMatrix4(model.matrixWorld)
      const [left,right,back,front]=s.secret!.footprint
      assert.ok(world.min.x>=left && world.max.x<=right && world.min.z>=back && world.max.z<=front)
      sample(.312)
      const direct=parts.map(o=>o.matrixWorld.clone())
      for(const at of [.87,.06,1.23,.312])sample(at)
      for(let i=0;i<parts.length;i++)parts[i].matrixWorld.elements.forEach((x,j)=>close(x,direct[i].elements[j],1e-10))
      t.diagnostic(`${beat}: ${tris} triangles, ${parts.length} draws, ${swept.getSize(p).multiplyScalar(1000).toArray().map(Math.round).join(' × ')} mm`)
    } finally { s.dispose() }
  }
  assert.equal(titles.size,9)
  assert.equal(jokes.size,9)
})

function mechanism(t:TestContext,beat:Beat) {
  localStage(t)
  const machine=assemble(beat)
  t.after(()=>machine.s.dispose())
  return machine
}

test('the M sinks until the feather lands; the pans remain level',t=>{
  const {point,sample,ray}=mechanism(t,'vow')
  const pan=()=>point('Insult pan',[0,-193,0])
  assert.ok(pan().y>point('M · injuries',[0,-193,0]).y)
  assert.ok(point('A light remark').y-pan().y>15)
  for(const phase of [.25,.4,.5,.67]) {
    sample(phase)
    close(point('A light remark').y,pan().y)
    close(point('Insult pan',[37,-193,0]).y,pan().y)
    close(ray('Insult pan',[166,pan().y+4,58],[0,-1,0]),4)
  }
})

test('the crank drives both sleeves through the clasp; neither wrist can pull free',t=>{
  const {sample,point,ray}=mechanism(t,'carnival')
  for(let i=0;i<=48;i++) {
    sample(i/48)
    close(point('Greeting crank',[68,0,26]).distanceTo(point('Handshake link')),0)
    close(point('Handshake link',[184,0,0]).distanceTo(point('Two right hands',[0,0,-94])),0)
    for(const k of [-1,1])close(point(`Sliding lace ${k}`).distanceTo(point('Two right hands',[81*k,0,-30*k])),0)
  }
  // Shoot through the pitch point as a tooth enters and leaves mesh.
  // Each wheel occupies nearly half a pitch, allowing for backlash.
  let crank=0,pinion=0
  for(let i=0;i<48;i++) {
    sample(i/(28*48))
    const a=Number.isFinite(ray('Greeting crank',[-102,190,-80],[0,0,-1]))
    const b=Number.isFinite(ray('Greeting pinion',[-102,190,-80],[0,0,-1]))
    assert.ok(!(a && b))
    if(a)crank++
    if(b)pinion++
  }
  assert.ok(crank>=22 && pinion>=22)
})

test('the empty shoes alternate; every tread stays on both cranks and at least one shoe is planted',t=>{
  const {sample,point}=mechanism(t,'descent')
  for(let j=0;j<96;j++) {
    sample(j/96)
    let planted=0
    for(let i=0;i<8;i++) {
      const name=`Tread ${i+1}`, step=point(name), a=i*Math.PI/4
      for(const k of [-1,1]) {
        const piv=point(k<0?'Step wheel':'Parallel crank',[-156*Math.sin(a),156*Math.cos(a),0])
        close(piv.distanceTo(point(name,[k*18,0,k*136])),0)
        const shoe=point(`Empty buckle ${k}`)
        if(Math.abs(shoe.x-step.x)<106)assert.ok(shoe.y>=step.y+4.999)
        if(Math.abs(shoe.y-step.y-5)<.001 && Math.abs(shoe.x-step.x)<.001)planted++
      }
    }
    assert.ok(planted===1 || planted===2)
  }
})

test('the bellows drive fifteen individual teeth in five triplets, with the click on the cut profile',t=>{
  const {sample,link,point,ray}=mechanism(t,'nitre')
  for(let i=0;i<5;i++) {
    for(let j=0;j<3;j++) {
      for(const u of [.174,.332,.474,.575]) {
        sample((i*4+j+u)/20)
        close(point('Piston').x,point('Fifteen coughs',[-112,0,0]).x)
        close(322-ray('Fifteen stops',[176,322,120],[0,-1,0]),point('Spring click').y,.02)
      }
      sample((i*4+j+.82)/20)
      close(link('Draft wheel').rotation.z,Math.PI/2-(3*i+j+1)*2*Math.PI/15)
    }
    sample((i*4+3.5)/20)
    close(point('Piston').x,-269)
  }
})

test('the coil meets the ball before both fangs reach the gilded heel',t=>{
  const {sample,point,ray}=mechanism(t,'arms')
  for(const u of [.38,.5,.62]) {
    sample(u)
    const roller=point('Serpent rampant',[103,42,0])
    close(roller.y+18,point('Foot of gold').y)
    for(const k of [-1,1]) {
      const tip=point('Serpent rampant',[-92,60,k*9])
      const gap=ray('Foot of gold',[tip.x,tip.y-2,tip.z],[0,1,0])-2
      if(u===.5)close(gap,0)
      else assert.ok(gap>5)
    }
  }
})

test('the dividers part, revealing the trowel lifted by the right rack',t=>{
  const {sample,link,point,ray}=mechanism(t,'sign')
  const sight=(name:string)=>ray(name,[26,302,350],[0,0,-1])
  assert.ok(sight('Right fold')<sight('Operative masonry'))
  sample(.5)
  close(link('Right fold').rotation.z,-link('Left fold').rotation.z)
  close(point('Operative masonry').y-171,63*link('Right fold').rotation.z)
  assert.ok(Number.isFinite(sight('Operative masonry')) && !Number.isFinite(sight('Right fold')))
})

test('the bit shifts the bolt, the shackle closes through the link, then the key alone withdraws',t=>{
  const {point,sample,ray}=mechanism(t,'trap')
  const tip=()=>point('Short leg',[-85,250,0])
  assert.ok(tip().y>370)
  sample(.27)
  const bit=point('The returning key',[-6,-50,-41])
  close(bit.x,point('Sliding bolt',[6,37,1]).x)
  assert.ok(bit.y>247 && bit.y<271)
  assert.ok(point('Sliding bolt',[-76,62,0]).x>tip().x+15)
  close(point('Bolt return').x,point('Sliding bolt',[40,34,-32]).x)
  close(point('Bolt return',[46,0,0]).x,118)
  sample(.625)
  close(tip().y,250)
  close(point('Key carriage').z,105)
  close(point('Sliding bolt',[-76,62,0]).x,tip().x+9)
  close(point('Bolt return',[46,0,0]).x,118)
  assert.ok(ray('Two staples and five links',[-53,360,-42],[0,0,1])<30)
  assert.equal(ray('Two staples and five links',[32,177,56],[0,0,-1]),Infinity)
})

test('a tap on the seventh course is answered twice, with no penetration',t=>{
  const {point,sample,ray}=mechanism(t,'wall')
  for(const [k,name] of [[-1,'One knock'],[1,'Two in answer']] as const) {
    let touching=false,hits=0
    for(let i=0;i<200;i++) {
      sample(i/200)
      const p=point(name,[133,133,0]), gap=p.x*k-83
      assert.ok(gap>-.0001)
      if(!touching && gap<.001) {
        hits++
        close(ray('Seven courses',[k*104,p.y,p.z],[-k,0,0]),21)
      }
      touching=gap<.001
    }
    assert.equal(hits,k<0?1:2)
  }
})

test('midnight: twelve to one, a moving clapper in a real opening, then a silent stone',t=>{
  const {sample,link,ray}=mechanism(t,'midnight')
  const through=(name:string)=>ray(name,[1,442,304],[0,0,-1])
  const offset=link('Hour wheel').rotation.z-link('Hours').rotation.z
  for(let i=0;i<=32;i++) {
    sample(i/32)
    close(link('Minutes').rotation.z,12*link('Hours').rotation.z)
    close(link('Hour wheel').rotation.z-offset,link('Hours').rotation.z)
  }
  sample(.35)
  close(link('Minutes').rotation.z,0)
  assert.ok(Math.abs(link('Last reply · tongue').rotation.z)>.1)
  assert.ok(!Number.isFinite(through('Eleven hours')) && !Number.isFinite(through('Twelfth hour')))
  assert.ok(Number.isFinite(through('Last reply')))
  sample(.66)
  assert.ok(through('Twelfth hour')<through('Last reply'))
  close(link('Last reply · tongue').rotation.z,0)
})
