import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, InstancedMesh, PointLight, SkinnedMesh, SpotLight, Vector3, type Object3D } from 'three'
import { makeActor } from '../src/cast'
import { looks } from '../src/cast/peter-pan'
import { volumes } from '../src/volumes/library'
import { sheets } from '../src/volumes/peter-pan/audio'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { at, phase } from '../src/volumes/peter-pan/time'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import { checkCastPath, checkLighting } from './lighting'
import { paragraphs } from './reading-fixture'
import { checkEntrance, localStage } from './stage-environment'

const chapter=paragraphs('peter-pan')[14], base=150000
const visits=volumes.find(x=>x.id==='peter-pan')!.book.settings[14]
const word=(n:number,text:string,delay=0)=>at(15,n,text)+delay/(phase(15,n+1)-phase(15,n))
const captainLamp='The captain’s lantern', searchLamp='Slightly · search lantern'
const knife='The dagger brought aboard', cloak='Wendy’s travelling cloak · loose'
const boys=['john','michael','tootles','nibs','slightly','curly','twin1','twin2']
function near(a: Vector3,b: Vector3,mm:number,label:string) {
  const gap=a.distanceTo(b)*1000
  assert.ok(gap<mm,`${label}: ${gap.toFixed(2)} mm; expected <${mm}`)
}
function need(parent:Object3D,name:string) {
  const o=parent.getObjectByName(name)
  assert.ok(o,`missing ${name}`)
  return o
}

async function stage(start:number,direct:number) {
  const visit=visits.find(v=>v.line===base+start)!
  const index=Math.floor(direct)-1
  const offset=chapter.slice(0,index).join('').length+(direct%1)*chapter[index].length
  const s=await buildStage(visit,base+direct,offset)
  s.scene.updateMatrixWorld()
  const d=s.script
  assert.ok(d instanceof Direction)
  const end=d.end
  const cast=s.live.children.filter((a):a is Group=>a instanceof Group && !!actorAt(a))
  const prop=(name:string)=>need(s.live,name)
  const irons=s.live.children.filter(o=>o.name==='The prisoners · wrist irons')
  const role=(key:string)=>{
    const pivot=cast.find(a=>a.userData.person===key)
    assert.ok(pivot,`${s.id}: missing ${key}`)
    const actor=()=>actorAt(pivot)!
    const part=(name:string)=>need(actor().root,name)
    const joint=(name:string,x=0,y=0,z=0)=>point(part(name),x,y,z)
    const grip=(side:'left'|'right')=>point(actor()[`${side}Hand`])
    const mood=(name:string)=>{
      const face=part('Face') as SkinnedMesh
      return face.morphTargetInfluences![face.morphTargetDictionary![name]]
    }
    const pupil=()=>{
      const eyes=part('Eyes') as SkinnedMesh
      assert.ok(!Array.isArray(eyes.material))
      return eyes.material.userData.pupil.value as number
    }
    return {pivot,actor,part,joint,grip,mood,pupil}
  }
  function seek(p:number,dt=0) {
    assert.ok(start<=p&&p<end)
    s.tick(dt,base+p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.label&&s.focus.anchor.visible)
  }
  function capture() {
    const values=[s.exposure,...s.walls.flat(),s.focus.line,s.focus.y]
    const add=(o:Object3D)=>values.push(...o.matrixWorld.elements,+o.visible)
    add(s.focus.anchor)
    for (const a of cast) {
      const actor=actorAt(a)!, face=need(actor.root,'Face') as SkinnedMesh
      add(a)
      face.skeleton.bones.forEach(add)
      values.push(...face.morphTargetInfluences!)
      if (!Array.isArray(face.material)&&face.material.userData.pulse) values.push(...face.material.userData.pulse.value)
      add(actor.leftHand)
      add(actor.rightHand)
    }
    for (const item of s.live.children) {
      if (!(irons.includes(item)||[captainLamp,searchLamp,knife,cloak,'The cabin key','Smee · mast turns',
        'Captain’s cabin · moving door','Rio · the captain’s rapier'].includes(item.name)||
        item.name.startsWith('Boarding steel')||item.name.startsWith('Cutlass ·'))) continue
      item.traverse(o=>{
        add(o)
        if (o instanceof PointLight||o instanceof SpotLight) values.push(o.intensity)
        if (o instanceof InstancedMesh) values.push(...o.instanceMatrix.array)
      })
    }
    assert.ok(values.every(Number.isFinite))
    return values
  }
  return {s,d,role,prop,seek,capture,cast,irons}
}
type Scene=Awaited<ReturnType<typeof stage>>

function counted(role:Scene['role'],number:number) {
  const slightly=role('slightly')
  for (let i=0;i<4;i++) {
    const straight=Math.abs(slightly.part(`f${i+2}2R`).quaternion.w)>.999
    assert.equal(straight,i<number,`Slightly: wrong digit ${i+1} on ${number}`)
  }
}

function quartermaster({role,seek,prop}:Scene) {
  const ed=role('teynte'),john=role('john'),peter=role('peter')
  seek(word(6,'struck'))
  near(point(prop(knife)),peter.grip('right'),.1,'Peter’s dagger')
  near(point(need(prop(knife),'tip')),ed.joint('chest',-.102,-.097,.093),6,'checked thrust')
  for (const w of ['clapped','mouth']) {
    seek(word(6,w))
    for(const side of ['left','right'] as const) near(john.grip(side),ed.joint('lips'),55,`John’s ${side} palm`)
  }
  for (const w of ['caught him','thud','signal']) {
    seek(word(6,w))
    assert.ok(ed.joint('head').y>.51&&ed.joint('footL').y>.51,'a caught fall, not a fall on deck')
    for (const [k,flank,bone] of [['nibs',1,'chest'],['tootles',-1,'chest'],['twin1',-1,'hips'],['twin2',1,'hips']] as const) {
      for (const j of [-1,1]) {
        const pad=ed.joint(bone,-.13*flank,-.097*j*flank,.073)
        near(role(k).grip(j<0?'right':'left'),pad,41,`${k} taking the weight at ${w}`)
      }
    }
  }
  seek(word(6,'splash',-.53))
  assert.ok(ed.pivot.position.x>5.65&&ed.joint('footL').y>1.02)
  seek(word(6,'splash',.15))
  assert.ok(prop('The first splash').visible&&ed.joint('head').y< -1.65)
  seek(word(7,'One!'))
  assert.ok(!ed.pivot.visible&&role('slightly').grip('right').y>1)
  counted(role,1)
  seek(word(8,'vanished'))
  assert.ok(peter.pivot.position.z>7.6)
}

function song({role,seek,prop}:Scene) {
  const smee=role('smee'),hook=role('hook'),bill=role('bill')
  const glasses=smee.part('Smee spectacles')
  const fitted=glasses.position.clone()
  seek(word(9,'wiping'))
  assert.ok(glasses.position.distanceTo(fitted)>.19)
  near(point(prop('handkerchief')),smee.grip('right'),1,'wipe the lens')
  near(smee.grip('left'),point(glasses),91,'hold the temple')
  seek(word(10,'full height'))
  near(glasses.position,fitted,.01,'spectacles back on nose')
  const high=hook.joint('eyeL').y
  seek(word(12,'Davy Jones'))
  assert.ok(hook.joint('eyeL').y<high-.13)
  const standing=boys.map(k=>role(k).joint('head').y)
  seek(word(14,'piteously'))
  boys.forEach((k,i)=>assert.ok(role(k).joint('head').y<standing[i]-.18,k))
  seek(word(17,'their eyes'))
  assert.ok(bill.pivot.position.z>7.6)
  seek(word(19,'died away'))
  assert.ok(bill.joint('head').y<.37&&bill.mood('blink')>.95)
  seek(word(19,'crowing sound',.23))
  assert.ok(role('peter').mood('round')>.65)
  seek(word(21,'Two'))
  counted(role,2)
}

function twoEntrances({role,seek}:Scene) {
  const italian=role('cecco'),hook=role('hook')
  seek(word(22,'cabin'))
  assert.ok(italian.pivot.position.z>9.55)
  seek(word(22,'haggard'))
  assert.ok(italian.pivot.position.z<7.6)
  seek(word(29,'purring'))
  near(hook.joint('Hook point'),hook.joint('lips'),520,'the private consultation')
  seek(word(31,'flinging',.16))
  assert.ok(italian.grip('left').y>1.68&&italian.grip('right').y>1.68)
  seek(word(31,'listened'))
  assert.ok(italian.pivot.position.z>9.55)
  seek(word(32,'Three'))
  counted(role,3)
  assert.ok(italian.joint('head').y<.37&&italian.mood('blink')>.95)
  assert.ok(italian.joint('head').distanceTo(role('bill').joint('head'))>.58)
}

function refusal({role,seek,s}:Scene) {
  const hook=role('hook'),starkey=role('starkey')
  seek(word(41,'proffering'))
  assert.equal(starkey.actor().root.name,looks.starkeyBare.role)
  near(starkey.grip('right'),hook.joint('Hook point'),175,'the refused handshake')
  seek(word(42,'upon Long Tom'))
  near(starkey.pivot.position,vec(-4.22,1.06,-1.5),1,'both feet on Long Tom')
  seek(word(42,'into the sea',-.53))
  assert.ok(starkey.pivot.position.x< -5.5)
  seek(word(43,'Four'))
  counted(role,4)
  assert.ok(starkey.pivot.position.x< -7&&starkey.pivot.position.y< -1.65)
  assert.ok(s.focus.anchor.getWorldPosition(new Vector3()).x>1.3,'guide back on deck')
}

function snuff({s,role,prop,seek}:Scene) {
  const lamp=prop(captainLamp),light=need(lamp,'light'),beam=need(lamp,'beam')
  const smee=role('smee'),hook=role('hook')
  assert.ok(light instanceof PointLight&&beam instanceof SpotLight)
  const key=checkLighting(s)
  assert.ok(key instanceof SpotLight)
  checkCastPath(s,key)
  seek(44)
  near(point(lamp),smee.grip('right'),.1,'Smee has the light')
  seek(word(44,'Seizing'))
  near(smee.grip('right'),hook.grip('left'),19,'bail handoff')
  const old=point(light)
  for (const p of [word(44,'lantern'),word(44,'sped'),word(45,'wetted')]) {
    seek(p)
    near(point(lamp),hook.grip('left'),.1,'the captain’s good hand')
    near(point(lamp),point(light),280,'spill travels with the burner')
    assert.ok(light.intensity>1&&beam.intensity>5&&need(lamp,'flame').visible)
  }
  assert.ok(point(light).distanceTo(old)>7)
  near(point(light),role('peter').joint('lips'),286,'breath reaches wick')
  const inLight=role('peter').pupil()
  const puffs=sheets[14].cues.filter(cue=>cue.sound==='out')
  assert.deepEqual(puffs.map(cue=>cue.p),[word(45,'ready')])
  seek(puffs[0].p-.001)
  assert.ok(light.intensity>0 && beam.intensity>0)
  seek(puffs[0].p)
  assert.equal(light.intensity+beam.intensity,0)
  assert.ok(!need(lamp,'flame').visible)
  seek(word(46,'blew out'))
  assert.ok(point(lamp).z>9&&point(lamp).y<.15&&hook.pivot.position.z<7)
  assert.ok(role('peter').pupil()>inLight+1,'eyes adjust to the extinguished light')
  assert.equal(Math.abs(prop('Captain’s cabin · moving door').rotation.y),0)
}

function free({role,seek,prop,irons,s}:Scene) {
  const peter=role('peter'),wendy=role('wendy')
  const door=prop('Captain’s cabin · moving door')
  const lockNames=['In the cabin','found','for which','in search','key','free the','children','manacles']
  const order=['john','michael','twin2','curly','slightly','twin1','nibs','tootles']
  const key=prop('The cabin key')
  assert.equal(irons.length,8)
  seek(word(54,'Open the cabin door'))
  near(role('smee').grip('left'),point(door,1.38,1,-.11),6,'Smee on knob')
  const closed=s.walls.flat()
  for (const dt of [.32,.71,1.08,1.56]) {
    seek(word(54,'Open the cabin door',dt))
    near(role('smee').grip('left'),point(door,1.38,1,-.11),6,'follow the swinging knob')
  }
  seek(word(55,'pushed into'))
  near(role('mullins').grip('left'),role('john').joint('armL'),67,'last shove')
  assert.ok(door.rotation.y< -1.56)
  assert.notDeepEqual(s.walls.flat(),closed)
  seek(word(56,'Wendy'))
  assert.deepEqual(s.walls.flat(),closed)
  assert.ok(boys.every(k=>role(k).pivot.position.z>7.6))
  for(const [i,k] of order.entries()) {
    seek(word(57,lockNames[i]))
    const lock=need(irons[boys.indexOf(k)],'Iron · keyhole')
    near(point(lock),role(k).joint('handL'),85,`${k} cuff`)
    near(point(need(key,'bit')),point(lock),3,`${k} key in keyhole`)
    near(point(key),peter.grip('right'),.1,'key in Peter’s hand')
  }
  seek(word(57,'stole forth'))
  assert.ok(door.rotation.y< -1.56)
  assert.ok(irons.every(pair=>point(need(pair,'Iron · left')).y<.06))
  const knot=prop('Smee · knot')
  for (const w of ['cut Wendy’s bonds','bonds']) {
    seek(word(57,w))
    near(point(need(prop(knife),'tip')),point(knot),3,'point through the knot')
    near(peter.grip('right'),point(prop(knife)),.1,'cutting hand')
  }
  seek(word(57,'whispered'))
  assert.ok(point(knot).y<.1)
  assert.equal(wendy.actor().root.name,looks.wendyCloak.role)
  near(peter.joint('lips'),wendy.joint('head',.103,.045,.023),175,'whisper to Wendy')
  seek(word(57,'the others'))
  assert.ok(prop(cloak).visible)
  near(point(prop(cloak)),peter.grip('left'),.1,'Peter takes the cloak')
  seek(word(57,'pass for her'))
  assert.equal(peter.actor().root.name,looks.peterCloak.role)
  assert.equal(wendy.actor().root.name,looks.wendyIsland.role)
  assert.ok(!prop(cloak).visible)
  near(peter.pivot.position,vec(0,0,-3.08),.1,'the substituted figure')
  assert.ok(boys.every(k=>role(k).pivot.position.y>1.7))
}

function unmask({role,seek,prop}:Scene) {
  const peter=role('peter'),hook=role('hook')
  seek(word(64,'missy'))
  assert.equal(peter.actor().root.name,looks.peterCloak.role)
  near(role('mullins').grip('right'),peter.joint('neck',.064,-.053,.182),85,'Mullins at the clasp')
  seek(word(67,'flung off'))
  assert.equal(peter.actor().root.name,looks.peter.role)
  near(peter.grip('left'),point(prop(cloak)),.1,'loose fastening')
  seek(word(67,'all knew'))
  assert.ok(point(prop(cloak)).y<.05)
  for (const w of ['essayed','twice he failed']) {
    seek(word(67,w,.12))
    assert.ok(hook.mood('speak')>.25)
  }
  seek(word(67,'heart broke'))
  assert.ok(hook.mood('grief')>.62)
}

/** Use finite stations on the curved ground edge rather than unbounded
 * lines through the sword axes: a clash beyond either point is a miss. */
function crossing(a:Object3D,b:Object3D,curved:boolean) {
  let closest=Infinity
  const start=point(b,0,.063),axis=point(b,0,.60).sub(start).normalize()
  for(let i=0;i<=240;i++) {
    const u=i/240, h=curved ? .072+.688*u : .11+.85*u
    const pos=point(a,curved ? -.044*Math.sin(Math.PI*u)*(.61+.62*u) : 0,h)
    const span=Math.min(.537,Math.max(0,pos.clone().sub(start).dot(axis)))
    closest=Math.min(closest,pos.distanceTo(start.clone().addScaledVector(axis,span)))
  }
  assert.ok(closest<.038,`${a.name} / ${b.name} miss by ${closest.toFixed(4)} m`)
}

function fight({role,seek,prop,s}:Scene) {
  const hook=role('hook'),peter=role('peter'),michael=role('michael')
  const sword=prop('Boarding steel · peter'),rapier=prop('Rio · the captain’s rapier')
  const lamp=prop(searchLamp),light=need(lamp,'light'),beam=need(lamp,'beam')
  assert.ok(light instanceof PointLight&&beam instanceof SpotLight)
  seek(word(69,'at them'))
  assert.ok(boys.every(k=>role(k).pivot.position.y>1.4))
  seek(word(69,'clash of arms'))
  crossing(prop('Cutlass · mullins'),sword,true)
  near(peter.grip('right'),point(sword),.1,'Peter’s guard')
  near(hook.grip('left'),point(rapier),.1,'left-handed rapier')
  seek(word(69,'leapt into the sea',.29))
  assert.ok(prop('The starboard leap').visible&&role('sailor').pivot.position.x>6)
  for(const [w,k] of [['lantern','noodler'],['flashed','cookson'],['clang of weapons','giant']]) {
    seek(word(69,w))
    near(point(lamp),role('slightly').grip('right'),.1,'Slightly’s swinging bail')
    assert.ok(light.intensity>1.1&&beam.intensity>7)
    const axis=point(beam.target).sub(point(beam)).normalize()
    const eye=role(k).joint('eyeL').sub(point(beam))
    assert.ok(axis.dot(eye.normalize())>.998,`beam missed ${k}`)
  }
  seek(word(69,'easy prey'))
  near(role('cookson').pivot.position,vec(-.512,0,.692),.5,'the plank Michael shows Wendy at 100')
  seek(word(69,'eleven'))
  assert.ok(!role('sailor2').pivot.visible&&!role('smee').pivot.visible)
  seek(word(70,'circle of fire'))
  crossing(rapier,prop('Boarding steel · johnIsland'),false)
  seek(word(70,'hewed'))
  crossing(rapier,prop('Boarding steel · nibs'),false)
  for (const w of ['his hook','buckler','another']) {
    seek(word(70,w))
    near(hook.joint('Hook point'),michael.joint('chest',0,.171,-.143),.5,'Michael held by coat')
    assert.ok(michael.joint('footL').y>.26&&michael.joint('footR').y>.26)
    near(michael.grip('right'),point(prop('Boarding steel · michaelIsland')),.1,'the lifted dagger')
  }
  seek(word(70,'passed his sword'))
  near(point(need(sword,'tip')),role('mullins').joint('waist',-.068,.026,.154),12,'last touch outside the ring')
  seek(word(70,'sprang'))
  assert.ok(peter.pivot.position.y>1.31)
  seek(70.999999)
  near(hook.pivot.position,vec(-.84,0,-.04),.2,'handoff to 71: Hook')
  near(peter.pivot.position,vec(1.12,0,-.04),.2,'handoff to 71: Peter')
  assert.ok(s.focus.anchor===hook.pivot)
}

const cuts=[
  [68,word(70,'buckler'),fight],[54,word(57,'key'),free],[4,word(6,'thud'),quartermaster],
  [44,word(44,'sped'),snuff],[58,word(67,'flung off'),unmask],[33,word(42,'upon Long Tom'),refusal],
  [22,word(31,'death-screech'),twoEntrances],[9,word(9,'wiping'),song],
] as const

test('Barrie XV · the eight cuts from the ladder to the duel',async t=>{
  localStage(t)
  // Hold the common templates for this run. Only one ship is live, but an
  // entire crew exceeds the shared idle portrait cache between subtests.
  const warm=await Promise.all((['johnIsland','michaelIsland','tootles','nibs','slightly','curly',
    'twin1','twin2','smee','hook','peter'] as const).map(k=>makeActor(looks[k].role)))
  t.after(()=>warm.forEach(a=>a.dispose()))
  for(const [start,direct,verify] of cuts) await t.test(verify.name,async()=>{
    const set=await stage(start,direct)
    const {d,s,cast,seek,capture}=set
    try {
      const original=capture()
      const compare=()=>{
        const now=capture()
        assert.equal(now.length,original.length)
        const diff=now.findIndex((v,i)=>Math.abs(v-original[i])>1e-6)
        assert.equal(diff,-1,`${s.id} changed at ${diff}: ${original[diff]} → ${now[diff]}`)
      }
      seek(direct,3)
      compare()
      seek(start)
      const issues:string[]=[]
      checkEntrance(s,cast.filter(a=>a.visible).map(a=>point(need(a,'eyeL'))),issues)
      assert.deepEqual(issues,[])
      assert.equal(d.cues[0][0],start)
      assert.ok(d.cues.every(([p],i)=>p<d.end&&(!i||p>d.cues[i-1][0])))
      verify(set)
      seek(d.end-.0001)
      seek(direct)
      compare()
      for (const [p] of d.cues) if (p<=direct) seek(p)
      seek(direct)
      compare()
    } finally {s.dispose()}
  })
})
