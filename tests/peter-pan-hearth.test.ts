import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Mesh, SkinnedMesh, Vector3, type Group, type Object3D } from 'three'
import { looks } from '../src/cast/peter-pan'
import { volumes } from '../src/volumes/library'
import { point, vec } from '../src/volumes/peter-pan/direction'
import { settings, type Beat } from '../src/volumes/peter-pan/story'
import { at } from '../src/volumes/peter-pan/time'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import { checkEntrance, localStage } from './stage-environment'

const book = volumes.find(v=>v.id==='peter-pan')!.book
const order = ['curly','twin1','twin2','john','tootles','nibs','slightly','peter']
const near = (a: number,b: number,tolerance=.002) =>
  assert.ok(Math.abs(a-b)<tolerance,`${a} expected ${b} ± ${tolerance}`)
const meets = (a: Vector3,b: Vector3,tolerance=.005) =>
  assert.ok(a.distanceTo(b)<tolerance,`${a.toArray()} misses ${b.toArray()} by ${a.distanceTo(b)} m`)

/** Use the fitted company and the actual furniture. Enter at the contact
 * FIRST; no preliminary sample may have placed a prop or selected a look. */
async function open(t: TestContext, beat: Beat, paragraph: number, phrase: string) {
  localStage(t)
  const visit=settings.flat().find(v=>v.beat===beat)!
  const base = visit.chapter*10_000, first=at(visit.chapter,paragraph,phrase)
  const s = await buildStage(book.settings.flat().find(scene=>scene.id===visit.id)!,base+first)
  t.after(()=>s.dispose())
  s.scene.updateMatrixWorld()
  const players=s.live.children.filter(o=>o.userData.person) as Group[]
  function actor(person: string) {
    const pivot=players.find(o=>o.userData.person===person)
    assert.ok(pivot,`${beat}: absent ${person}`)
    return actorAt(pivot)!
  }
  const here = (name: string, parent:Object3D=s.live) => {
    const part = parent.getObjectByName(name)
    assert.ok(part,`${beat}: missing ${name}`)
    return part
  }
  const joint=(person:string,bone:string)=>point(here(bone,actor(person).root))
  const hand=(person:string,left=false)=>point(left?actor(person).leftHand:actor(person).rightHand)
  const mark=(p:number,key:string)=>at(visit.chapter,p,key)
  function seek(p:number,key?:string,dt=0) {
    s.tick(dt,base+(key?mark(p,key):p))
    s.scene.updateMatrixWorld()
  }
  function sample() {
    const data=[
      ...s.walls.flat(),
      ...point(s.focus.anchor).toArray(),
      ...players.flatMap(a=>[
        ...a.matrixWorld.elements,
        ...(here('Face',a) as SkinnedMesh).morphTargetInfluences!,
        ...['head','elbowL','elbowR','leftHand','rightHand','footL','footR'].flatMap(
          name=>point(here(name,a)).toArray()),
      ]),
      ...s.live.children.filter(o=>o.visible).flatMap(o=>o.matrix.elements),
      ...s.live.children.flatMap(o=>{
        if (!(o instanceof Mesh) || !o.visible || !/quilt|stitch|bias strip/.test(o.name)) return []
        const v=o.geometry.attributes.position
        return [0,Math.floor(v.count/2),v.count-1].flatMap(i=>[v.getX(i),v.getY(i),v.getZ(i)])
      }),
    ]
    assert.ok(data.every(Number.isFinite))
    return data
  }
  const direct=sample()
  function identical() {
    const back=sample()
    assert.equal(back.length,direct.length)
    const error=Math.max(...back.map((value,i)=>Math.abs(value-direct[i])))
    assert.ok(error<.00001,`${beat}: ${error} discrepancy on return to ${first}`)
  }
  seek(visit.start)
  const issues:string[]=[]
  checkEntrance(s,players.filter(a=>a.visible).map(a=>point(here('eyeL',a))),issues)
  assert.deepEqual(issues,[])
  assert.deepEqual(s.directions.map(m=>m.line),[visit.line,...(visit.turn?[visit.turn]:[])])
  assert.equal(s.script!.cues[0][0],visit.start)
  for (const [p] of s.script!.cues) if (p<first) seek(p)
  seek(first)
  identical()
  seek(first,undefined,3)
  identical()
  seek(visit.end-.00001)
  seek(first)
  identical()
  return {s,here,actor,joint,hand,mark,seek}
}

test('VII.4: both cuts, the door, eight exact berths, the one signal and the separate rocking cot',async t=>{
  const {s,here,actor,joint,hand,seek,mark}=await open(t,'furniture',4,'in a tin')
  const blanket=here('Sleeping in a row · one quilt') as Mesh
  assert.ok(blanket.visible)
  const cloth=blanket.geometry.attributes.position
  const spread=cloth.getZ(12)
  seek((mark(4,'6:30')+mark(4,'in a tin'))/2)
  assert.ok(cloth.getZ(12)<cloth.getZ(172)-.23)
  seek(4,'in a tin')
  near(cloth.getZ(12),spread)
  for (const [i,name] of order.entries()) {
    const eye=joint(name,'eyeL').lerp(joint(name,'eyeR'),.5)
    near(eye.x,i===7?1.82:-2.28+.55*i,.062)
    near(eye.z,-3.39,.13)
    near(eye.y,.732,.139)
    const foot=joint(name,'footR')
    assert.ok(foot.z>eye.z+.83 && foot.z< -1.5)
    const face=here('Face',actor(name).root) as SkinnedMesh
    assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.blink]>.9)
  }
  seek(4,'gave the signal')
  assert.ok(hand('peter').y>.884)
  seek(4,'Michael should')
  for (const name of order) assert.ok(joint(name,'armL').y<joint(name,'armR').y-.118,name)
  seek(5,'bird-cage')
  const michael=joint('michael','hips'), basket=point(here('Basket cradle'))
  near(michael.x,basket.x,.064)
  near(michael.y,basket.y+.219,.044)
  assert.equal(s.focus.label,'The little apartment')
  seek(5,'tiny curtain')
  const curtain=here('Portière · left').children[0] as Mesh
  near(curtain.morphTargetInfluences![0],0)
  seek(5,'carpet and rugs')
  near(curtain.morphTargetInfluences![0],1)
  near(here('Pie-crust · two-sided washstand').rotation.x,Math.PI)
  seek(4,'becoming a table')
  assert.equal(blanket.visible,false)
  near(point(here('A door at tea-time')).y,.68)
  meets(hand('tootles'),vec(-1.247,.695,-.49),.035)
  for (const [a,b] of [['every morning','By tea-time'],['sawed off','more room to play']]) {
    seek((mark(4,a)+mark(4,b))/2)
    const saw=here('Hearth · Morning and evening saw')
    assert.ok(saw.visible)
    meets(point(saw,-.455,.129,0),hand('tootles'),.04)
    meets(point(saw,.455,.129,0),hand('nibs'),.04)
  }
})

test('VII.6: real spoon, no pot, a working threaded needle, and both hands round the whelp',async t=>{
  const {here,seek,hand}=await open(t,'mending',7,'double pieces')
  const needle=here('needle')
  meets(point(needle),hand('wendy'))
  const seam=here('sewing')
  assert.equal(seam.children.filter(o=>o.visible&&o.name.endsWith('gold cross stitch')).length,5)
  const thread=here('Running stitch') as Mesh
  const pos=thread.geometry.attributes.position
  meets(new Vector3().fromBufferAttribute(pos,pos.count-1),point(here('eye',needle)),.001)
  seek(6,'nose to the pot')
  assert.equal(here('The pot Wendy watches').visible,true)
  meets(hand('wendy'),point(here('spoon')))
  seek(6,'no pot')
  assert.equal(here('The pot Wendy watches').visible,false)
  assert.equal(here('spoon').visible,false)
  seek(10,'other’s arms')
  const pup=point(here('withers'))
  for (const left of [true,false]) meets(hand('wendy',left),pup,.135)
})

test('VII.11: a passed question slate, unfinished chalk, ten crosses, and no pencil for Peter',async t=>{
  const {s,here,seek,hand}=await open(t,'slates',12,'even John')
  const answer=here('john · answer') as Mesh
  assert.equal(answer.geometry.drawRange.count,20*36)
  assert.equal(s.live.children.filter(o=>o.name.includes('slate pencil')).length,8)
  seek(12,'a cross')
  assert.ok(answer.geometry.drawRange.count<10*36)
  seek(11,'colour of Mother’s eyes')
  const master=here('The questions')
  meets(point(master,.114,.003,0),hand('nibs'),.028)
  seek(11,'blonde or brunette')
  meets(point(master,.114,.003,0),hand('john'),.032)
  const stone=here('Slate · rubbed writing surface',here('john · slate'))
  near(stone.position.z,0)
  seek(11,'made slates')
  assert.ok(stone.position.z>.05)
  seek(14,'was the colour')
  const past=here('The past tense') as Mesh
  assert.equal(past.geometry.drawRange.count,36)
  meets(point(here('pencil')),hand('wendy'),.012)
})

test('VII.15: three balls thrown and caught on the opposite side, then Peter sits still',async t=>{
  const {s,seek,mark,hand,actor,here}=await open(t,'ordinary',15,'in the air')
  const balls=s.live.children.filter(o=>o.name==='ball')
  assert.equal(balls.length,3)
  for (const ball of balls) assert.ok(ball.position.y>1.19)
  seek(15,'pushing')
  for (const [i,name] of ['peter','john','michael'].entries()) meets(point(balls[i]),hand(name,true))
  seek((mark(15,'pushing')+mark(15,'each other'))/2)
  assert.ok(hand('peter',true).y>.55)
  seek(15,'coming back')
  for (const name of ['peter','john','michael']) assert.ok(actor(name).root.parent!.position.x>4.35)
  seek(15,'solemn')
  const suit=here('Fabric',actor('peter').root) as SkinnedMesh
  near(suit.morphTargetInfluences![suit.morphTargetDictionary!.sit],1)
})

test('IX.24: the bedtime order and all nine supported arms after the change of day',async t=>{
  const {s,here,seek,joint}=await open(t,'bandages',24,'arms in slings')
  const slings=s.live.children.filter(o=>o.name.startsWith('Hearth · Sling'))
  assert.equal(slings.length,9)
  for (const [i,name] of [...order,'michael'].entries()) {
    assert.ok(slings[i].visible)
    const side=[1,3,4,8].includes(i)?'L':'R'
    meets(point(slings[i],0,.181,0),joint(name,`hand${side}`),.002)
  }
  seek(24,'obeyed')
  assert.ok(slings.every(o=>!o.visible))
  near(here('The six-thirty pivot').rotation.x,0)
  seek(24,'gave out')
  near(here('The six-thirty pivot').rotation.x,-Math.PI/2)
})

test('X.8: rim to lip on an empty cup; John gets in before Slightly; nobody claims the chair',async t=>{
  const {s,here,seek,joint,hand}=await open(t,'tea',9,'guzzling')
  const cups=s.live.children.filter(o=>o.name.startsWith('Empty china'))
  assert.equal(cups.length,8)
  assert.ok(!cups.some(o=>o.name.includes('slightly')))
  for (const cup of cups) assert.ok(!here('liquid',cup).visible)
  const cup=here('Empty china · nibs')
  meets(point(here('rim',cup)),joint('nibs','lips'),.023)
  meets(point(here('handle',cup)),hand('nibs',true),.009)
  seek(12,'interposed')
  assert.ok(hand('john').y>hand('slightly').y+.12)
  seek(13,'seized his chance')
  assert.ok(hand('slightly').y>joint('slightly','armR').y+.2)
  seek(17,'Peter’s chair')
  near(joint('john','hips').x,.975,.021)
  assert.equal(s.live.children.some(o=>o.userData.person==='peter'),false)
})

test('X.21: Tootles first; seven other right hands make the complaints in the recorded order',async t=>{
  const {seek,joint,hand}=await open(t,'complaints',26,'No, I won’t')
  assert.ok(joint('michael','hips').x< -3.32)
  for (const foot of ['footL','footR']) assert.ok(joint('michael',foot).y>.62)
  seek(21,'his hand')
  assert.ok(hand('tootles').y>joint('tootles','armR').y+.17)
  for (const [i,name] of ['nibs','john','twin1','slightly','michael','twin2','curly'].entries()) {
    seek(33.52+i)
    assert.ok(hand(name).y>joint(name,'armR').y+.14,name)
    assert.ok(hand('tootles').y<joint('tootles','armR').y)
  }
})

test('X.41: clear the dishes and the floor, stop the needle and unbar the tall door',async t=>{
  const {here,seek,hand}=await open(t,'returning',45,'step above')
  assert.ok(here('A door at tea-time').position.y>3.5)
  assert.ok(here('Empty china · nibs').position.y>3.55)
  meets(point(here('needle')),hand('wendy'))
  seek(46,'meet him')
  meets(vec(4.24,.91,-2.09),hand('john'),.043)
  seek(48,'Watch well')
  near(here('peter · hinge').rotation.y,-Math.PI/2)
  seek(41)
  near(here('peter · hinge').rotation.y,0)
})

test('X.49: two grips on Peter, the eight nuts, the gun, Michael’s whisper and the wave of nightshirts',async t=>{
  const {s,here,seek,hand,actor}=await open(t,'saturday',49,'dragged him')
  meets(hand('peter'),hand('john'),.026)
  meets(hand('peter',true),hand('nibs',true),.026)
  seek(50,'for the boys')
  assert.equal(s.live.children.filter(o=>o.name==='Hearth · Hazelnut'&&o.visible).length,8)
  seek(52,'hanging up')
  meets(point(here('pistol')),hand('peter'),.002)
  seek(53,'whispered')
  meets(point(here('pistol')),vec(4.15,1.258,-1.397))
  seek(68,'first')
  const night=actor('curly').rightHand
  assert.equal(actor('curly').root.name,looks.curlyNight.role)
  assert.equal(actor('john').root.name,looks.john.role)
  assert.equal(actor('michael').root.name,looks.michael.role)
  seek(53)
  assert.notEqual(actor('curly').rightHand,night)
  assert.equal(actor('curly').root.name,looks.curly.role)
  seek(68,'first')
  assert.equal(actor('curly').rightHand,night)
})

test('X.69: a hand stays on the moving shoulder through Peter’s unease',async t=>{
  const {seek,joint,hand,mark,here,actor}=await open(t,'fireside',72,'his shoulder')
  for (const cursor of [72.96,73.71,75.65,77.63,80.92,81.43]) {
    seek(cursor)
    meets(hand('wendy'),joint('peter','armL').add(vec(0,.031,.017)),.034)
  }
  const a=mark(75,'blinking'), b=mark(75,'awake or asleep')
  seek(a+.051*(b-a))
  const face=here('Face',actor('peter').root) as SkinnedMesh
  assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.blink]>.98)
  seek(69,'turning a heel')
  meets(point(here('needle')),hand('wendy'))
})

test('X.82: from the shoulder to the far end, Tink interrupts from her room and lights it',async t=>{
  const {s,seek,joint,hand,here}=await open(t,'answering',94,'silly ass')
  const curtain=here('Portière · left').children[0] as Mesh
  near(curtain.morphTargetInfluences![0],1)
  near(joint('wendy','hips').x,3.86,.018)
  near(joint('wendy','hips').z,3.05,.027)
  assert.ok(joint('tink','head').z< -3.78)
  assert.equal(s.focus.label,'The listener in the wall')
  seek(82,'sigh of relief')
  meets(hand('wendy'),joint('peter','armL').add(vec(0,.031,.017)),.036)
  near(curtain.morphTargetInfluences![0],0)
})

test('X.97: ring, sleeve contact, all eight pillow returns, seven bent knees, Peter apart',async t=>{
  const {s,seek,joint,hand,here}=await open(t,'pillows',97,'on the bed')
  const pillows=s.live.children.filter(o=>o.name.startsWith('Dance partner'))
  assert.equal(pillows.length,8)
  for (let i=0;i<8;i+=2) {
    const pillow=pillows[i]
    meets(point(here('corner',pillow)),hand(order[i]))
    assert.ok(pillow.scale.y<.69)
    meets(point(pillow),joint(order[i+1],'armL'),.236)
  }
  seek(97,'sang and danced')
  meets(hand('john',true),hand('tootles'),.028)
  seek(97,'pillow fight')
  for (let i=1;i<8;i+=2) meets(point(here('corner',pillows[i])),hand(order[i]))
  seek(99,'see what happened')
  for (const [i,name] of order.entries()) {
    const x=i===7?1.82:-2.28+i*.55
    meets(point(pillows[i]),vec(x,.534,-3.39))
    if (i===7) continue
    near(joint(name,'hips').x,x,.021)
    near(joint(name,'hips').z,-3.03,.019)
    assert.ok(joint(name,'footR').y>.48,name)
  }
  near(joint('peter','hips').x,1.59,.015)
  near(joint('wendy','hips').x,-.975,.015)
  near(joint('michael','hips').x,-.52,.015)
})
