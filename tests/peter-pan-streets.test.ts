import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Group, InstancedMesh, Mesh, Raycaster, SkinnedMesh, Vector3, type Object3D } from 'three'
import { volumes } from '../src/volumes/library'
import { Direction, point } from '../src/volumes/peter-pan/direction'
import { london } from '../src/volumes/peter-pan/london'
import { play } from '../src/volumes/peter-pan/streets'
import { settings, type Beat, type Visit } from '../src/volumes/peter-pan/story'
import { at } from '../src/volumes/peter-pan/time'
import { actorAt } from '../src/world/acting'
import { illuminate } from '../src/world/atmosphere'
import { route } from '../src/world/routes'
import { Stage } from '../src/world/stage'
import { checkEntrance, localStage } from './stage-environment'

const visits = settings.flat().filter(v=>v.venue==='london'||v.venue==='garden')
const bound = volumes.find(v=>v.id==='peter-pan')!.book.settings.flat()
const jumps = {
  flower:[1,'her heart'], cab:[3,'first'], escort:[13,'umbrella'], stars:[103,'closed on'],
  alarm:[151,'to heaven'], shadows:[186,'go softly'], future:[46,'London Station'], cheers:[18,'autograph'],
  practice:[55,'fly away'], grown:[73,'pink sash'],
} satisfies Partial<Record<Beat,[number,string]>>

function near(a:Vector3,b:Vector3,mm:number,message:string) {
  const gap=a.distanceTo(b)*1000
  assert.ok(gap<mm,`${message}: ${gap.toFixed(2)} mm apart`)
}

/** Read live rig sockets, even on the day/night changes. None of these
 * measurements consults the coordinates requested of the limb solver. */
async function load(t:TestContext,v:Visit) {
  localStage(t)
  const s=new Stage(bound.find(b=>b.id===v.id)!)
  t.after(()=>s.dispose())
  const d=new Direction(s,v)
  const square=london(s,v)
  play(d,square)
  illuminate(s)
  const offset=10000*v.chapter
  const jump=at(v.chapter,...jumps[v.beat as keyof typeof jumps])
  assert.equal(d.cues[0][0],v.start)
  assert.ok(d.cues.length>=10)
  assert.ok(d.cues.every(([p,note],i)=>p<v.end&&note&&(!i||p>d.cues[i-1][0])))
  await s.prepare(offset+jump)
  s.scene.updateMatrixWorld()
  const actors=s.live.children.filter((g):g is Group=>g instanceof Group && !!actorAt(g))
  const who=(name:string)=>{
    const pivot=actors.find(g=>g.userData.person===name)
    assert.ok(pivot,`No ${name} in ${v.id}`)
    const actor=()=>actorAt(pivot)!
    const part=(key:string)=>{
      const item=actor().root.getObjectByName(key)
      assert.ok(item,`Missing ${name}’s ${key}`)
      return item
    }
    return {pivot,part,actor,
      at:(key:string,x=0,y=0,z=0)=>point(part(key),x,y,z),
      grip:(hand:'right'|'left')=>point(actor()[`${hand}Hand`]),
    }
  }
  const get=(name:string,parent:Object3D=s.live)=>{
    const item=parent.getObjectByName(name)
    assert.ok(item,`${s.id} missing ${name}`)
    return item
  }
  function seek(p:number,dt=0) {
    s.tick(dt,offset+p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.anchor.visible && s.focus.label)
  }
  const word=(n:number,phrase:string)=>seek(d.at(n,phrase))
  function state() {
    const values=[...s.walls.flat(),...s.focus.anchor.matrixWorld.toArray()]
    for (const g of actors) {
      values.push(Number(g.visible))
      if (!g.visible) continue
      values.push(...g.matrixWorld.toArray())
      const skin=actorAt(g)!.root.getObjectByName('Face') as SkinnedMesh
      for (const bone of skin.skeleton.bones) values.push(...bone.matrixWorld.toArray())
      values.push(...skin.morphTargetInfluences!)
    }
    for (const item of s.live.children) {
      if (item instanceof Group && item.visible && !actorAt(item)) values.push(...item.matrix.toArray())
      if (item.name==='Chain at the post'||item.name==='Five links on Nana') {
        const mesh=item.children[0] as InstancedMesh
        values.push(...mesh.instanceMatrix.array)
      }
    }
    return values
  }
  const direct=state()
  seek(v.start)
  const issues:string[]=[]
  const eyes=actors.filter(a=>a.visible).map(g=>point(actorAt(g)!.root.getObjectByName('eyeL')!))
  checkEntrance(s,eyes,issues)
  assert.deepEqual(issues,[])
  assert.deepEqual(s.directions.map(x=>x.line),v.turn?[v.line,v.turn]:[v.line])
  const replay=(when:string)=>{
    const now=state()
    assert.equal(direct.length,now.length,when)
    const diff=now.findIndex((x,i)=>!Number.isFinite(x)||Math.abs(direct[i]-x)>1e-6)
    assert.equal(diff,-1,`${v.id} ${when} at ${diff}: ${direct[diff]} → ${now[diff]}`)
  }
  for (const [p] of d.cues) {
    if (p>jump) break
    seek(p)
  }
  seek(jump)
  replay('from the start')
  seek(jump,3)
  replay('hold')
  seek(v.end-.0001)
  seek(jump)
  replay('rewind')
  return {s,d,word,seek,who,get,actors,square}
}

type Show=Awaited<ReturnType<typeof load>>

function handOnHeart(m:ReturnType<Show['who']>) {
  const chest=m.part('chest')
  const normal=chest.getWorldDirection(new Vector3())
  const silk=new Raycaster(m.at('chest',.046,.138,.41),normal.clone().negate(),.01,.41)
    .intersectObject(m.part('Fabric'),false)[0]
  assert.ok(silk,'the actual bodice lies below the palm')
  const knuckle=m.at('f31R').sub(silk.point).dot(normal)
  assert.ok(knuckle>.009&&knuckle<.028,`palm bone above silk: ${knuckle}`)
  near(m.grip('right'),silk.point,18,'Mary’s hand over her heart')
}

function opening({d,who,get,word,seek}:Show) {
  const w=who('wendy'), m=who('mary')
  const bloom=get('Another flower'), stalk=get('End of stalk'), cut=get('Torn fibres')
  handOnHeart(m)
  near(m.grip('left'),w.grip('right'),43,'other palm cradles the offering')
  for (const [a,b] of [[m,w],[w,m]]) {
    const centre=b.at('eyeL').lerp(b.at('eyeR'),.5)
    for (const eye of ['eyeL','eyeR']) {
      const direction=centre.clone().sub(a.at(eye)).normalize()
      assert.ok(direction.dot(a.part(eye).getWorldDirection(new Vector3()))>.999,'meet the other pair of eyes')
    }
  }
  word(1,'plucked')
  const attached=point(stalk)
  near(point(cut),attached,.1,'stem before the pull')
  near(point(bloom),w.grip('right'),.25,'fingers closed on the live stem')
  word(1,'another flower')
  near(point(stalk),point(cut),.1,'break below the fingers')
  assert.ok(point(stalk).x-attached.x>.027)
  word(1,'flower and')
  assert.ok(point(stalk).distanceTo(point(cut))>.071,'root stays behind')
  const run=d.at(1,'ran with it'), mother=d.at(1,'mother.')
  const feet:number[]=[]
  for (let i=0;i<=20;i++) {
    seek(run+(mother-run)*i/20)
    near(point(bloom),w.grip('right'),.25,'same fist through the run')
    for (const key of ['f13R','f23R','f33R','f43R','f53R']) {
      const finger=bloom.worldToLocal(w.at(key))
      assert.ok(Math.hypot(finger.x,finger.z)<.011,`flared finger at ${key}`)
    }
    feet.push(w.pivot.position.x)
  }
  assert.ok(feet[12]-feet[8]>1.65*(feet[4]-feet[0]) && feet[20]-feet[0]>1.6)
  word(1,'looked rather')
  assert.ok(point(bloom).y>.565,'the offering rises')
  word(2,'right-hand corner')
  near(point(bloom),w.grip('right'),.25,'Wendy keeps it')
}

function wheels({who,get,word}:Show) {
  const carriage=get('The four-wheeler'), horse=get('horse'), george=who('george')
  assert.ok(george.pivot.position.z< -7,'the passenger beats the runners')
  for (const name of ['suitor','admirer','clerk']) assert.ok(who(name).pivot.position.z> -6.5)
  const axle=get('iron wheel · near',carriage)
  const end=point(axle), stopped=axle.rotation.x
  word(3,'many gentlemen')
  const distance=point(axle).distanceTo(end)
  assert.ok(distance>17)
  assert.ok(Math.abs((stopped-axle.rotation.x)*.584-distance)<.001)
  near(point(horse),point(carriage,0,0,3.521),.01,'horse travels with the shafts')
  word(3,'who took')
  assert.ok(get('Door of the cab').rotation.y< -1.2 && george.pivot.position.y>.19)
  word(3,'he got her')
  near(george.grip('right'),who('mary').grip('left'),9,'proposal in the hall')
  word(3,'the door.')
  assert.ok(who('wendy').pivot.visible && !who('mary').pivot.visible)
}

function escort({who,get,word}:Show) {
  const nana=get('nana'), jaw=get('jaw',nana)
  near(point(jaw),point(get('umbrella')),.01,'crook against Nana’s jaw')
  word(13,'Kensington Gardens')
  const pram=get('The Kensington perambulator')
  assert.ok(pram.visible)
  near(who('nurse').grip('left'),point(pram,.198,.948,-.954),17,'pram bar')
  word(13,'perambulators')
  assert.ok(point(nana).distanceTo(point(pram))<1)
  word(13,'butting them')
  const z=who('john').pivot.position.z
  word(13,'back into line')
  assert.ok(z-who('john').pivot.position.z>.55)
  word(13,'lay on the floor')
  assert.ok(point(nana).y<-.87 && point(nana).z< -10)
  assert.ok(point(get('umbrella')).y<-.81)
  word(13,'Michael’s pinafore')
  near(point(get('The plain pinafore')),point(jaw),.25,'take away the plain bib')
}

function stars({get,who,word,actors}:Show) {
  const door=get('No. 27 · street door')
  assert.equal(door.rotation.y,0)
  assert.ok(who('mary').pivot.position.z>8&&who('george').pivot.position.z>8)
  word(103,'picked their way')
  const street=actors.filter(a=>a.visible&&Math.abs(a.position.z)<7)
  assert.deepEqual(street.map(a=>a.userData.person),['mary','george'])
  word(103,'his side to-night')
  assert.ok(door.rotation.y>1.5)
  word(103,'closed on')
  assert.equal(door.rotation.y,0)
}

function alarm({get,who,word}:Show) {
  const nana=get('nana'), left=get('pawL',nana), right=get('pawR',nana)
  const throat=get('collar',nana), leash=get('Five links on Nana · end'), chain=get('Chain at the post · end')
  const links=get('Drawn iron · alternately turned links',get('Chain at the post')) as InstancedMesh
  const heights=()=>Array.from({length:links.count},(_,i)=>links.instanceMatrix.array[i*16+13])
  assert.ok(nana.position.z>9.5 && nana.position.z<11)
  assert.ok(Math.min(point(left).y,point(right).y)>.721,'two paws raised to the parents')
  assert.ok(point(chain).y<.08&&point(chain).z< -14)
  assert.ok(point(leash).distanceTo(point(throat))<.39)
  word(151,'up again')
  assert.ok(who('liza').pivot.visible)
  assert.ok(who('liza').part('Christmas pudding · raisin').visible)
  assert.ok(Math.min(...heights())<.061,'the loose chain lies on the ground')
  near(point(chain),point(leash),.12,'fastened tether')
  word(151,'broke it')
  near(point(chain),point(leash),.12,'one line up to the break')
  assert.ok(Math.min(...heights())>.47,'the whole chain is off the ground')
  word(151,'another moment')
  assert.ok(point(chain).distanceTo(point(leash))>.5)
  word(151,'the street')
  assert.ok(who('mary').pivot.position.z<7 && who('george').pivot.position.z<7)
}

function shadows({get,word,square,who,d,s,seek}:Show) {
  const silhouettes=()=>square.screen.children.filter(g=>g.name.includes('shadow')&&g.visible)
  word(184,'three little figures')
  assert.equal(silhouettes().length,3)
  assert.ok(!get('Peter · shadow').visible)
  const first=point(get('Michael · shadow'))
  word(184,'in the air')
  assert.ok(point(get('Michael · shadow')).distanceTo(first)>.4)
  word(185,'four')
  assert.equal(silhouettes().length,4)
  const door=get('No. 14 · street door')
  const george=who('george'), mary=who('mary')
  const tail=get('tailTip',get('nana'))
  const open=d.at(186,'opened'), latch=d.at(186,'street door')
  for (let i=0;i<=12;++i) {
    seek(open+(latch-open)*i/12)
    near(george.grip('right'),point(door,-.9,1.1,.12),11,'turning door knob')
  }
  assert.ok(door.rotation.y<-.831)
  const walls=s.walls.flat()
  const quiet=d.at(186,'signed him'), softly=d.at(186,'go softly')
  const skin=george.part('Face') as SkinnedMesh
  const vertex=new Vector3()
  for (const p of [d.at(186,'rushed upstairs'),quiet]) {
    seek(p)
    near(mary.grip('left'),george.at('elbowR'),12,'Mary checks George')
  }
  for (const p of [quiet-.07,quiet-.05,quiet-.04,quiet-.03,quiet-.01,quiet,(quiet+softly)/2,softly,softly+.03]) {
    seek(p)
    // Probe the skinned hand against the actual 78 mm thick latch stile,
    // not just the position requested from the arm solver.
    const into=door.matrixWorld.clone().invert().multiply(skin.matrixWorld)
    let gap=Infinity
    for (let i=0;i<skin.geometry.attributes.position.count;i++) {
      const {x,y,z}=skin.getVertexPosition(i,vertex).applyMatrix4(into)
      if (x< -1.7 && y>.8 && y<1.35) gap=Math.min(gap,Math.max(-1.798-x,Math.abs(z)-.039))
    }
    assert.ok(gap>-.002,`fingers through the door at ${p}: ${gap*1000} mm`)
    if (p>=quiet && p<=softly) assert.ok(gap<.006,`fingers off the edge at ${p}: ${gap*1000} mm`)
  }
  const end=d.at(187,'come right')
  for (let i=0;i<=56;i++) {
    seek(latch+(end-latch)*i/56)
    if (mary.pivot.position.z< -6.7 && mary.pivot.position.z> -8.5) {
      assert.ok(point(tail).z<mary.pivot.position.z-.3,'Nana clears the sill ahead of Mary')
    }
    for (const a of [george,mary]) for (const bone of ['head','chest','hips','armL','armR','footL','footR']) {
      const {x,z}=door.worldToLocal(a.at(bone))
      const gap=Math.hypot(Math.max(0,-1.8-x,x),z)
      assert.ok(gap>.14,`${a.pivot.userData.person} · ${bone} crossed the leaf at sample ${i}`)
    }
  }
  assert.ok(george.pivot.position.y>1.6 && mary.pivot.position.y>.98)
  const way=route(s,[0,-5],[0,-10])
  assert.deepEqual(way.at(-1),[0,-10])
  assert.ok(way.every(([x])=>Math.abs(x)<1),'follow them through the ajar front door')
  word(186,'her heart')
  handOnHeart(mary)
  seek(latch)
  assert.deepEqual(s.walls.flat(),walls)
}

function railway({get,who,word,d,seek}:Show) {
  const w=who('wendy'), train=get('London · stopping train')
  assert.equal(train.position.z,0)
  assert.ok(w.pivot.position.x<32 && w.pivot.position.y<.01)
  assert.ok(get('First-class door').rotation.y>1.42)
  word(46,'take a peep')
  assert.ok(train.position.z< -3 && get('First-class door').rotation.y===0)
  word(50,'They are')
  for (const name of ['wendy','john','michael']) assert.ok(who(name).pivot.position.x<27)
  const lift=d.at(52,'up they flew')
  seek(lift+.093)
  assert.ok(w.pivot.position.y>2)
  const flyers=['wendy','john','michael'].map(who)
  const through=new Set()
  const landed=d.at(52,'happy scene')
  for (let j=0;j<=60;j++) {
    seek(lift+(landed-lift)*j/60)
    for (const a of flyers) {
      const feet=a.pivot.position
      if (feet.z< -7.424||feet.z> -5.854) continue
      through.add(a)
      assert.ok(feet.y>9.16 && a.at('head').y<11.21,'clear sill and lintel')
      for (const key of ['handL','handR','armL','armR','footL','footR'])
        assert.ok(Math.abs(a.at(key).x+2)<1.05,`${key} catches an open casement`)
    }
  }
  assert.equal(through.size,3)
  word(52,'draw a veil')
  for (const name of ['wendy','john','michael']) {
    const a=who(name).pivot.position
    assert.ok(a.z< -7.5 && a.y>8 && a.y<9)
  }
  near(who('mary').grip('left'),w.at('armR'),16,'the imagined embrace')
}

function cheers({get,who,word}:Show) {
  const george=who('george'), kennel=get('Nana · travelling kennel with a pierced gable')
  const wet=get('The wet end of the signature'), nib=get('tip',get('pen'))
  near(point(nib),point(wet),12,'nib actually meets the album')
  word(17,'was carried')
  assert.ok(kennel.position.z< -3.5 && kennel.position.y>.4)
  near(who('porter').grip('left'),point(kennel,.67,.502,.467),21,'carrier grips the near bail')
  word(17,'his office')
  assert.ok(kennel.position.x>7)
  near(george.pivot.position,point(kennel,0,.105,.495),.25,'same passenger on the moving deck')
  word(17,'young criticised')
  const brim=get('brim',get('The City hat')), low=point(brim)
  word(17,'lifted his hat')
  assert.ok(point(brim).y>low.y+.21)
  near(point(brim),george.grip('left'),.2,'hat salute')
  word(18,'scaled it')
  assert.ok(who('girl').pivot.position.y>.35&&who('pupil').pivot.position.y>.35)
}

function practice({get,who,word}:Show) {
  const john=who('john'), michael=who('michael')
  const night=point(michael.pivot)
  word(55,'bed-posts')
  const bow=point(get('Night · michael'),.47,.821,.963)
  near(point(get('jaw',get('nana'))),bow,32,'Nana secures the second bow')
  word(55,'ceased to tug')
  assert.ok(night.y>point(michael.pivot).y+.26)
  word(55,'Class IV')
  const fourth=who('slightly').pivot.position.x
  word(55,'Class V')
  assert.ok(who('slightly').pivot.position.x>fourth+2.15)
  word(55,'Jenkins minor')
  assert.ok(john.pivot.position.z< -8)
  word(55,'diversions by day')
  const bus=get('Motor omnibus · open top')
  near(who('nibs').grip('right'),point(bus,1.02,1.417,-3.153),16,'holding the bus')
  word(55,'fall off buses')
  assert.ok(who('nibs').pivot.position.y>1.23)
  word(55,'In time')
  assert.ok(who('nibs').pivot.position.y<.02)
  word(55,'their hats')
  assert.ok(get('School cap in the wind').visible && !who('nibs').part('School cap').visible)
  assert.equal(get('School cap in the wind').children.length,2,'cap and hand-bound edges travel together')
  word(55,'Class V')
  assert.ok(!get('School cap in the wind').visible && who('nibs').part('School cap').visible)
}

function grown({get,who,word,s}:Show) {
  const wendy=who('wendy')
  assert.ok(wendy.pivot.visible)
  near(point(get('Wedding posy')),wendy.grip('right'),.1,'flowers in the bride’s hand')
  near(wendy.grip('left'),who('bridegroom').grip('right'),10,'joined hands')
  word(72,'the twins')
  assert.ok(!wendy.pivot.visible)
  for (const [i,id] of ['twin1','twin2','nibs','curly'].entries())
    near(point(get(`Little bag · ${i+1}`)),who(id).grip('right'),.1,id+' carries his own bag')
  assert.equal(s.live.children.filter(o=>o.name==='umbrella'&&o.visible).length,4)
  word(72,'engine-driver')
  near(who('michael').grip('left'),point(get('Steam regulator'),0,.373,-.19),15,'on the regulator')
  word(72,'Tootles')
  assert.ok(who('tootles').pivot.position.z<6)
  word(73,'the banns')
  assert.ok(wendy.pivot.position.z<7)
}

const checks={flower:opening,cab:wheels,escort,stars,alarm,shadows,future:railway,cheers,practice,grown}
test('ten different London cuts, including the garden and Wendy’s invented return',()=>{
  assert.deepEqual(visits.map(v=>v.beat),Object.keys(checks))
})

for (const v of visits) test(`${v.beat} · direct entrance, physical business, hold and rewind`,async t=>{
  const scene=await load(t,v)
  const name=v.beat as keyof typeof checks
  checks[name](scene)
  const seen = new Set()
  const vector=new Vector3()
  scene.s.live.traverse(o=>{
    if (!(o instanceof Mesh)||o instanceof SkinnedMesh||seen.has(o.geometry)) return
    seen.add(o.geometry)
    const normal=o.geometry.getAttribute('normal')
    if (!normal) return
    for (let i=0;i<normal.count;i++) {
      if (!(vector.fromBufferAttribute(normal,i).lengthSq()>1e-6)) assert.fail(`${o.name}: invalid normal at ${i}`)
    }
  })
  t.diagnostic(`${v.id} · ${scene.d.cues.length} directions, ${scene.actors.length} fitted performers`)
})
