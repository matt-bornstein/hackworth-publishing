import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  DataTexture, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, PointLight,
  Raycaster, SkinnedMesh, Vector3, type Intersection, type Object3D,
} from 'three'
import { volumes } from '../src/volumes/library'
import { parting } from '../src/volumes/peter-pan/audio/parting'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { at, phase } from '../src/volumes/peter-pan/time'
import { drops, ledge } from '../src/volumes/peter-pan/rescue/drops'
import { bar, low, onBed, weapon } from '../src/volumes/peter-pan/rescue/room'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import type { Stage } from '../src/world/stage'
import { includedReading } from './reading-fixture'
import { localStage } from './stage-environment'

const base=130000
const text=includedReading('peter-pan')[12]
const scenes=volumes.find(v=>v.id==='peter-pan')!.book.settings[12]
const word=(line:number,phrase:string)=>at(13,line,phrase)
const shift=(p:number,dt:number)=>{
  const k=Math.floor(p)
  return p+dt/(phase(13,k+1)-phase(13,k))
}
const mm=(a:Vector3,b:Vector3)=>1000*a.distanceTo(b)

function marks(s:Stage) {
  function obj(name:string,parent:Object3D=s.live) {
    const o=parent.getObjectByName(name)
    assert.ok(o,`missing ${name}`)
    return o
  }
  function actor(name:string) {
    const pivot=obj(name)
    assert.ok(pivot instanceof Group)
    const part=(name:string)=>obj(name,actorAt(pivot)!.root)
    const at=(name:string,x=0,y=0,z=0)=>point(part(name),x,y,z)
    const grip=(hand:'left'|'right')=>point(actorAt(pivot)![`${hand}Hand`])
    const model=(name='Face')=>{
      const m=part(name)
      assert.ok(m instanceof SkinnedMesh)
      return m
    }
    const expression=(key:string)=>{
      const face=model()
      return face.morphTargetInfluences![face.morphTargetDictionary![key]]
    }
    return {pivot,part,at,grip,model,expression}
  }
  function seek(p:number) {
    s.tick(0,base+p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.anchor.visible && s.focus.anchor.matrixWorld.elements.every(Number.isFinite))
  }
  function snapshot() {
    const values=[s.exposure,...s.walls.flat()]
    const row=(node:Object3D)=>values.push(...node.matrixWorld.elements,Number(node.visible))
    for(const name of ['The captain’s phial','Spring seal','Slightly · door below the gap','Peter · sliding oak bar',
      'Wendy’s medicine','dagger','sword','pipes','The sheath','Oil wick','First tear','Second tear',
      'Forewing L','Hindwing R','liquid',...drops.map((_,i)=>`Drop ${i+1} of five`)]) {
      const o=s.live.getObjectByName(name)
      if(o) row(o)
    }
    s.scene.traverse(o=>{
      if(o instanceof SkinnedMesh && o.name==='Face') {
        row(o)
        o.skeleton.bones.forEach(row)
        values.push(...o.morphTargetInfluences!)
      }
      if(o instanceof PointLight && /lamp above|living light|roots/.test(o.name)) {
        row(o)
        values.push(o.intensity)
      }
    })
    assert.ok(values.every(Number.isFinite))
    return {label:s.focus.label,values}
  }
  const boy=actor('Peter Pan'),cup=obj('Wendy’s medicine'),liquid=obj('liquid',cup)
  return {s,obj,actor,seek,boy,cup,liquid,snapshot}
}

type Marks=ReturnType<typeof marks>
type Cast=Marks['boy']
function close(a:Vector3,b:Vector3,limit:number,label:string) {
  const gap=mm(a,b)
  assert.ok(gap<limit,`${label}: ${gap.toFixed(3)} mm (limit ${limit})`)
}

// Measure skin, not just the socket. Use the deformed surface, including
// the current pose and facial expression. Vertices can share indices.
function probe(m:SkinnedMesh,selected:RegExp) {
  const {geometry:g,skeleton}=m
  const {skinIndex}=g.attributes
  const sample=[...new Set<number>(g.index!.array)].filter(i=>selected.test(skeleton.bones[skinIndex.getX(i)].name))
  assert.ok(sample.length,m.name)
  return (test:(v:Vector3,bone:string)=>void,frame?:Object3D)=>{
    const p=new Vector3(), transform=new Matrix4()
    if(frame) transform.copy(frame.matrixWorld).invert()
    transform.multiply(m.matrixWorld)
    for(const i of sample) {
      const bone=skeleton.bones[skinIndex.getX(i)].name
      test(m.getVertexPosition(i,p).applyMatrix4(transform),bone)
    }
  }
}
function front(a:Cast,side:'L'|'R') {
  return a.at('f31'+side).sub(a.at('hand'+side)).normalize()
}

// A perfectly repeatable pose can still jump at a handoff. Straddle the
// directions as well as landing on them. The one intentional cut in time
// is the blackout at the beginning of the pipes flashback.
function continuous(s:Stage,d:Direction) {
  const nodes=new Map<Object3D,Object3D>()
  for(const pivot of s.live.children) {
    if(!(pivot instanceof Group)) continue
    const actor=actorAt(pivot)
    if(actor) for(const name of ['head','lips','elbowL','elbowR','handL','handR','footL','footR','hips'])
      nodes.set(actor.root.getObjectByName(name)!,pivot)
    if(['Wendy’s medicine','The captain’s phial','pipes','sword','dagger'].includes(pivot.name))
      nodes.set(pivot,pivot)
  }
  for(const [p] of d.cues.slice(1)) {
    if(p===11) continue
    d.sample(base+p-1e-7)
    const before=new Map<Object3D,Vector3>()
    for(const [node,parent] of nodes) if(parent.visible) before.set(node,point(node))
    d.sample(base+p+1e-7)
    for(const [node,v] of before) if(nodes.get(node)!.visible)
      close(point(node),v,3,`${node.name} jumped at ${p}`)
  }
}

function sleeper({actor,boy,obj,seek}:Marks) {
  const w=actor('Wendy Darling'),h=actor('Captain Hook')
  const check=probe(boy.model(),/^f..L$/)
  seek(10)
  const boot=h.at('footL')
  assert.match(actorAt(h.pivot)!.root.name,/hookBare/)
  seek(word(10,'stood still'))
  assert.ok(boot.y>h.at('footL').y+.16)
  assert.ok(boy.expression('blink')>.99 && !w.pivot.visible)
  seek(word(11,'play gaily'))
  const pipes=obj('pipes')
  const pipeGap=Math.min(...Array.from({length:9},(_,i)=>mm(point(pipes,(i-4)*.016,.08,-.008),boy.at('lips'))))
  assert.ok(pipeGap<10)
  assert.ok(!h.pivot.visible)
  seek(word(12,'her lap'))
  assert.ok(w.pivot.visible && !h.pivot.visible)
  const high=boy.at('hips')
  close(w.grip('left'),boy.at('chest',.006,.097,-.105),1,'Wendy supports his back')
  seek(word(12,'showing'))
  assert.ok(h.pivot.visible && !w.pivot.visible)
  let least=Infinity
  check(v=>{least=Math.min(least,v.x)})
  assert.ok(least>2.1 && boy.at('handL').y<.48)
  assert.ok(high.y>boy.at('hips').y+.14)
  assert.ok(boy.at('calfR').y>boy.at('calfL').y+.112)
  assert.ok(boy.expression('speak')>.35 && boy.expression('smile')>.51)
}

function poison({s,actor,obj,cup,seek}:Marks) {
  const h=actor('Captain Hook'),door=obj('Slightly · door below the gap')
  const grip=h.grip
  const glass=obj('The captain’s phial'), lip=obj('Drawn neck')
  const waves=obj('Draught · capillary waves')
  assert.ok(waves instanceof Mesh)
  const field=waves.geometry.attributes.position
  const fingers=probe(h.model(),/^f..L$/),cloth=probe(h.model('Fabric'),/^(?:arm|elbow|twist)L$/)
  seek(word(15,'beyond his reach'))
  assert.ok(grip('left').distanceTo(low)>.24)
  assert.ok(grip('left').x<4.32 && grip('left').y<.8 && h.at('elbowL').y>1.02)
  const atRest=point(door)
  const shake=word(15,'rattled')
  const contact=word(15,'looking over')
  for(const p of [contact,word(15,'low down'),word(15,'beyond his reach'),
    shake,shift(shake,.07),word(15,'flung himself'),...Array.from({length:41},(_,i)=>15.22+i*.019)]) {
    seek(p)
    let inside=0
    const plane=(v:Vector3)=>{
      if(Math.abs(v.x)<.49 && v.y>.03 && v.y<.967 && Math.abs(v.z)<.031) inside++
    }
    fingers(plane,door)
    cloth(plane,door)
    assert.equal(inside,0,`inside the planks at ${p}`)
    if(p===shift(shake,.07)) assert.ok(mm(point(door),atRest)>5)
    if(p>=shake && p<=word(15,'flung himself')) close(point(door,.076,.994,.033),grip('left'),.01,'Hook holds the moving rail')
  }
  seek(17)
  assert.ok(!glass.visible)
  close(point(obj('base',cup)),vec(4.12,1.05,-.68),.01,'base on the medicine shelf')
  const sounds=parting.find(s=>s.chapter===13)!.cues.filter(c=>c.sound==='drop' && Math.floor(c.p)===18)
  assert.equal(sounds.length,5)
  const strikes:Vector3[]=[]
  for (const [i,bead] of drops.entries()) {
    const drop=obj(`Drop ${i+1} of five`)
    seek(shift(18,bead.leave))
    assert.ok(glass.visible && drop.visible)
    close(point(lip),point(drop,0,1),.01,'pinch-off')
    close(grip('left'),point(glass),.01,'left-hand grip')
    const axis=vec(-1,0,0).applyQuaternion(glass.quaternion)
    close(front(h,'L'),axis,.01,'forefinger frame follows the tilted phial')
    const radii=Array(5).fill(Infinity)
    fingers((p,bone)=>{
      const j=Number(bone[1])-1
      radii[j]=Math.min(radii[j],Math.hypot(p.x,p.z))
    },glass)
    assert.ok(radii.every(r=>r>.0188 && r<.0202),'fingers inside or clear of the bottle')
    const before=point(drop),volume=drop.scale.x*drop.scale.y*drop.scale.z
    seek(shift(18,bead.leave+.5*bead.flight))
    const fall=before.y-point(drop).y
    assert.ok(fall>.038 && fall<.057)
    assert.ok(Math.abs(drop.scale.x*drop.scale.y*drop.scale.z/volume-1)<1e-6)
    const strike=shift(18,bead.hit)
    assert.ok(Math.abs(sounds[i].p-strike)<1e-6)
    seek(strike)
    const bottom=point(drop,0,-1)
    const hit:Intersection=new Raycaster(bottom.clone().add(vec(0,.04,0)),vec(0,-1,0),0,.08).intersectObject(waves,false)[0]
    assert.ok(hit)
    close(hit.point,bottom,.6,'free surface')
    assert.ok(strikes.every(p=>Math.hypot(p.x-bottom.x,p.z-bottom.z)>.002))
    strikes.push(bottom)
    seek(shift(strike,.083))
    assert.ok(!drop.visible)
    let crest=0
    for(let j=0;j<field.count;j++) if(Math.hypot(field.getX(j),field.getZ(j))<.037)
      crest=Math.max(crest,Math.abs(field.getY(j)-.026))
    assert.ok(crest>.0012,`lost the wave from drop ${i+1}`)
  }
  assert.equal(strikes.length,5)
  const shaft=s.fixed.children.find(o=>o instanceof InstancedMesh &&
    o.material instanceof MeshStandardMaterial && o.material.lightMap?.name==='A shadow down Slightly’s tree')
  assert.ok(shaft instanceof InstancedMesh && shaft.geometry.attributes.uv1)
  const lamp=shaft.material.lightMap
  assert.ok(lamp instanceof DataTexture)
  const pixels=lamp.image.data
  assert.ok(pixels)
  const dressed=word(18,'holding one end')
  seek(dressed)
  assert.ok(!glass.visible && !h.pivot.visible)
  close(point(cup),ledge,.01,'the cup is not removed')
  const shadow=pixels.slice()
  assert.ok(shadow.some(v=>v>0 && v<255))
  seek(word(18,'Donning'))
  assert.notDeepEqual(pixels,shadow)
  seek(dressed)
  assert.deepEqual(pixels,shadow)
  seek(17)
  assert.ok(pixels.every(v=>v===0))
  assert.ok(h.pivot.visible && !glass.visible)
  assert.match(actorAt(h.pivot)!.root.name,/hookBare/)
}

function knocking({actor,boy,obj,seek,s}:Marks) {
  const tink=actor('Tinker Bell'), blade=obj('dagger')
  const fist=probe(tink.model(),/^f..R$/)
  seek(19)
  assert.ok(obj('Oil wick').visible)
  const lamp=()=>s.scene.getObjectByName('Oil lamp above the bed') as PointLight
  assert.ok(lamp().castShadow && lamp().intensity>0)
  seek(word(19,'went out'))
  assert.ok(!obj('Oil wick').visible && lamp().intensity===0)
  assert.ok(boy.expression('blink')>.99)
  for(const p of [word(19,'tapping'),word(22,'knock')]) {
    seek(p)
    const line=new Raycaster(vec(4.7,1.04,-2.3),vec(-1,0,0),0,.4)
    const gate=line.intersectObject(obj('Peter · the whole door'))[0]
    let skin=Infinity
    fist(v=>{skin=Math.min(skin,v.x)})
    assert.ok(Math.abs(skin-gate.point.x)<.0003)
    assert.ok(boy.at('eyeL').y>.94)
  }
  seek(word(20,'gripped'))
  close(point(blade),onBed,1,'at the moment of gripping')
  for (const p of [21,23,25.31,28]) {
    seek(p)
    close(boy.grip('right'),point(blade),.01,'the drawn dagger')
  }
}

function warning({s,actor,boy,obj,seek}:Marks) {
  const tink=actor('Tinker Bell'),slide=obj('Peter · sliding oak bar'),door=obj('Peter · the whole door')
  const latch=()=>point(slide,.128,.91,.116)
  const start=word(29,'unbarred'), open=word(29,'to her'), enter=word(29,'flew in')
  const body=[boy,tink].flatMap(a=>[probe(a.model('Fabric'),/^./),probe(a.model(),/^./)])
  seek(29)
  close(latch(),bar,.01,'bar in keeper')
  const shut=s.walls.flat()
  for(let j=0;j<=16;j++) {
    const p=start+(word(29,'excitedly')-start)*j/16
    seek(p)
    if(p<=open+.026) close(boy.grip('right'),latch(),.01,'hand on sliding loop')
    let unsafe=0
    for(const test of body) test(v=>{
      if(Math.abs(v.x)<.43 && Math.abs(v.z)<.031 && v.y<1.86 && v.y>0) unsafe++
    },door)
    assert.equal(unsafe,0,`through the leaf at ${p}`)
    if(p<open) assert.deepEqual(s.walls.flat(),shut)
  }
  seek(open)
  assert.ok(Math.abs(latch().z+2.28)<.002)
  seek(enter)
  assert.ok(tink.pivot.position.x>4.35)
  seek(word(29,'flushed'))
  assert.ok(tink.pivot.position.x<3.6)
  assert.ok(!s.walls.flat().every((x,i)=>x===shut[i]))
  const blade=obj('dagger')
  close(point(blade),point(obj('The sheath')),.01,'dagger sheathed')
  seek(word(33,'weapons'))
  close(boy.grip('right'),weapon,.01,'turn at the sword')
}

function holdTheLoop(boy:Cast,cup:Object3D) {
  const china=cup.getObjectByName('Draught · rolled edge, forget-me-nots and loop handle')
  assert.ok(china instanceof Mesh)
  const {position}=china.geometry.attributes
  const handle:Vector3[]=[]
  for(let i=0;i<position.count;i++) if(position.getX(i)>.046)
    handle.push(new Vector3().fromBufferAttribute(position,i))
  // Four digits bear on the loop; the little finger stays free.
  const gap=Array<number>(5).fill(Infinity)
  probe(boy.model(),/^f..L$/)((v,bone)=>{
    assert.ok(Math.hypot(v.x,v.z)>.045,'finger through the china')
    const j=Number(bone[1])-1
    for(const p of handle) gap[j]=Math.min(gap[j],mm(p,v))
  },cup)
  assert.ok(gap.slice(0,4).every(v=>v<2.5) && gap[4]>5,`loop clearance in mm: ${gap}`)
}

function draught({boy,actor,cup,liquid,obj,seek}:Marks) {
  assert.ok(liquid instanceof Mesh)
  const tink=actor('Tinker Bell'),rim=obj('rim',cup),handle=obj('handle',cup)
  const near=word(43,'his lips'), empty=word(43,'drained'), gone=word(43,'dregs')
  const head=probe(tink.model(),/^head$/),cuffs=probe(tink.model('Inset sleeves and cuff returns'),/^./)
  const fingertips=probe(tink.model(),/^f[1-5][123][LR]$/)
  for(const p of [word(34,'closed'),35,36.8,37.9,40.51,42.93,43.14,near,empty,(empty+gone)/2]) {
    seek(p)
    close(boy.grip('left'),point(handle),1,'china loop')
    close(front(boy,'L'),vec(0,0,1).applyQuaternion(cup.quaternion),.01,'world-space wrist direction')
    assert.ok(mm(point(rim),boy.at('lips'))>62)
    assert.ok(liquid.visible)
    if(p>=near) {
      close(tink.at('lips'),point(rim),.02,'Tink reaches the rim')
      for(const part of [head,cuffs]) part(v=>{
        if(v.y>-.04 && v.y<.044) assert.ok(Math.hypot(v.x,v.z)>.042,`in the cup at ${p}`)
      },cup)
      const gap=[Infinity,Infinity]
      fingertips((v,bone)=>{
        if(v.y<.038) return
        const j=Number(bone.endsWith('R'))
        const radial=Math.abs(Math.hypot(v.x,v.z)-.0428)-.00155
        gap[j]=Math.min(gap[j],Math.max(radial,v.y-.045))
      },cup)
      assert.ok(gap.every(v=>Math.abs(v)<.00035),`tiny hands off the rim at ${p}: ${gap}`)
    }
  }
  holdTheLoop(boy,cup)
  for(let i=0;i<10;i++) {
    seek(empty+(gone-empty)*i/10)
    const g=liquid.geometry,q=new Vector3()
    let top=-Infinity
    for(let j=0;j<g.drawRange.count;j++) {
      q.fromBufferAttribute(g.attributes.position,g.index!.getX(j)).applyMatrix4(liquid.matrixWorld)
      top=Math.max(top,q.y)
    }
    assert.ok(Math.abs(top-point(rim).y)<.0021,'the dose must stay at the drinking lip')
  }
  seek(gone)
  assert.ok(!liquid.visible)
  seek(42)
  assert.ok(liquid.visible)
}

function fading({s,actor,boy,cup,liquid,obj,seek}:Marks) {
  const tink=actor('Tinker Bell'),light=s.scene.getObjectByName('Tinker Bell · living light') as PointLight
  const surface=probe(boy.model('Fabric'),/armL|collarL|chest/)
  const face=probe(boy.model(),/^head$/)
  seek(44)
  assert.ok(!liquid.visible)
  const full=light.intensity
  seek(word(51,'alighted'))
  close(point(cup),ledge,.01,'the empty cup put down')
  const foot=tink.at('footR',0,-.069,.034)
  let tip=Infinity
  surface(p=>{tip=Math.min(tip,mm(p,foot))})
  assert.ok(tip<.2)
  for(const [target,mark] of [
    ['his nose',vec(.0006,-.0012,.1496)],['bite',vec(.0006,-.0012,.1496)],
    ['his ear',vec(.1191,.0353,-.0108)],['You silly ass',vec(.1191,.0353,-.0108)],
  ] as const) {
    seek(word(51,target))
    const lips=tink.at('lips'),world=mark.clone().applyMatrix4(boy.part('head').matrixWorld)
    let skin=Infinity
    face(v=>{skin=Math.min(skin,mm(v,lips))})
    close(lips,world,1.5,target)
    assert.ok(skin<.01,`missed Peter’s ${target}`)
    if(target==='his ear' || target==='You silly ass') {
      const sole=tink.at('footR',0,-.069,.034)
      let clearance=Infinity
      surface(p=>{clearance=Math.min(clearance,mm(p,sole))})
      assert.ok(clearance<.25,`lost the supporting shoulder at ${target}`)
    }
  }
  const arrived=light.intensity
  const tear=word(52,'let them run')
  for(const [i,key] of ['First tear','Second tear'].entries()) {
    const drop=obj(key)
    seek(shift(tear,.741*i-.06))
    const before=point(drop)
    seek(shift(tear,.741*i))
    const perch=tink.at('Tear perch')
    assert.ok(drop.visible)
    close(point(drop,0,-1),perch,.001,'tear over the nail')
    assert.ok(before.y>perch.y+.027 && Math.hypot(before.x-perch.x,before.z-perch.z)<.0025)
    seek(shift(tear,.741*i+.632))
    assert.ok(!drop.visible)
  }
  seek(53.9)
  assert.ok(full>arrived && light.intensity<.11*full)
  assert.ok(mm(tink.at('chest'),vec(3.04,.93,-4.115))<100)
}

function belief({s,boy,actor,obj,seek}:Marks) {
  const tink=actor('Tinker Bell'),light=s.scene.getObjectByName('Tinker Bell · living light') as PointLight
  seek(54)
  const low=tink.at('head').y
  const up=()=>boy.at('head',0,0,1).sub(boy.at('head')).normalize()
  seek(55.13)
  const first=up()
  assert.ok(boy.grip('left').distanceTo(boy.grip('right'))>.42)
  seek(57)
  assert.ok(tink.at('head').y>low+.059)
  seek(word(59,'shouted'))
  const second=up()
  assert.ok(first.x<-.22 && second.x>.22 && first.y>.3 && second.y>.3)
  const almost=light.intensity
  seek(word(63,'flashing'))
  assert.ok(light.intensity>almost*19 && tink.pivot.position.z>-3.9)
  let west=4
  for(let i=0;i<26;i++) {
    seek(63.54+.01*i)
    west=Math.min(west,tink.pivot.position.x)
    close(light.position,tink.at('chest',0,0,-.24),.01,'the returning light follows her flight')
  }
  assert.ok(west<-.9)
  seek(word(64,'Wendy'))
  close(boy.grip('left'),point(obj('sword')),.01,'sword drawn')
  close(boy.grip('right'),point(obj('dagger')),.01,'dagger drawn')
}

const cases=[
  [10,12.458,sleeper],[13,18.038,poison],[19,22.877,knocking],[29,29.315,warning],
  [34,43.914,draught],[44,word(52,'let them run'),fading],[54,63.66,belief],
] as const

for (const [start,direct,check] of cases) test(`XIII:${start} · ${check.name}, fitted contact and reverse seeks`,async t=>{
  localStage(t)
  const visit=scenes.find(v=>v.line===base+start)!
  const row=base+Math.floor(direct)
  const lines=text.cues.filter(c=>c[0]===row)
  const offset=text.cues.slice(0,lines[0][1]).reduce((n,[line,,cue],j)=>
    n+cue.length+Number(line===text.cues[j+1][0]),0)
  const width=lines.reduce((n,c)=>n+c[2].length+1,-1)
  const s=await buildStage(visit,base+direct,offset+(direct%1)*width)
  try {
    s.scene.updateMatrixWorld()
    const scene=marks(s), d=s.script
    assert.ok(d instanceof Direction)
    const then=scene.snapshot()
    scene.seek(direct)
    assert.deepEqual(scene.snapshot(),then)
    check(scene)
    scene.seek(d.end-.001)
    scene.seek(direct)
    assert.deepEqual(scene.snapshot(),then)
    for(const [p] of d.cues) if(p<direct) scene.seek(p)
    scene.seek(direct)
    assert.deepEqual(scene.snapshot(),then)
    continuous(s,d)
  } finally { s.dispose() }
})
