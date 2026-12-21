import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, InstancedMesh, Mesh, SkinnedMesh, Vector3, type Object3D } from 'three'
import { volumes } from '../src/volumes/library'
import { point, score, type Score } from '../src/volumes/time-machine/blocking'
import { settings } from '../src/volumes/time-machine/story'
import text from '../src/volumes/time-machine/text.json' with { type:'json' }
import { buildStage } from '../src/world/production'
import { localStage } from './stage-environment'

const near=(a:number[],b:number[],tolerance=.051)=>{
  const distance=new Vector3(...a).distanceTo(new Vector3(...b))
  assert.ok(distance<tolerance,`contact missed by ${distance.toFixed(3)} m (limit ${tolerance})`)
}
const cursor=(r:Score,p:number,dt=0,characters?:number)=>{
  r.s.tick(dt,r.base+p,characters)
  r.s.scene.updateMatrixWorld()
}

// These are poses of the actual dressed rigs, not the input blocking keys.
// Include hidden people: a bad matrix on a walk-on can surface on a seek.
function snapshot(r:Score) {
  const values:number[]=[]
  for(const part of r.parts){
    values.push(+part.root.visible,...part.root.matrixWorld.elements)
    for(const name of ['head','hips','leftHand','rightHand','footL','footR'])
      values.push(...part.part(name).matrixWorld.elements)
  }
  for(const wall of r.s.walls)values.push(...wall)
  return values
}

function same(a:number[],b:number[],label:string) {
  assert.equal(a.length,b.length,label)
  const mismatch=a.findIndex((n,i)=>Math.abs(n-b[i])>1e-6)
  assert.equal(mismatch,-1,`${label}: ${a[mismatch]} became ${b[mismatch]} at ${mismatch}`)
}

function rehearse(r:Score) {
  const {s,cues,start,end}=r
  assert.ok(r.parts.length&&r.details.length>=r.parts.length)
  assert.ok(cues.length>=3&&cues[0][0]===start)
  const lines=text[r.base/10000-1]
  const points:number[]=[]
  for(const [i,[at,what]] of cues.entries()){
    const next=cues[i+1]?.[0]??end
    assert.ok(at>=start&&at<next&&at<end&&what.trim(),`bad cue at ${at}`)
    assert.ok(lines[Math.floor(at)-1].length>0)
    points.push(at,(at+next)/2)
  }
  cursor(r,start)
  const initial=snapshot(r)
  const transforms=new Map<Object3D,number[]>()
  let moving=false
  for(const at of points){
    cursor(r,at)
    assert.ok(s.walls.every(w=>w.every(Number.isFinite)),`invalid collision at ${at}`)
    s.live.traverseVisible(node=>{
      assert.ok(node.matrixWorld.elements.every(Number.isFinite),`${node.name} at ${at}`)
      if(node instanceof SkinnedMesh)assert.ok(node.morphTargetInfluences?.every(Number.isFinite)??true)
    })
    if(!moving)s.live.traverse(node=>{
      if(!(node instanceof Group||node instanceof Mesh)||node instanceof SkinnedMesh)return
      const now=[Number(node.visible),...node.matrix.elements]
      const previous=transforms.get(node)
      if(!previous)transforms.set(node,now)
      else if(now.some((value,i)=>Math.abs(value-previous[i])>.1))moving=true
    })
  }
  assert.ok(moving,'the text never moves a group, actor or prop')
  const last=snapshot(r)
  cursor(r,points.at(-1)!,13.7)
  same(last,snapshot(r),'paused at the last direction')
  cursor(r,start)
  same(initial,snapshot(r),'rewind')
  const at=points[points.length>>1],i=Math.floor(at)-1
  const characters=lines.slice(0,i).reduce((total,line)=>total+line.length,0)+(at-i-1)*lines[i].length
  cursor(r,at,0,characters)
  const mid=snapshot(r)
  cursor(r,at,11.3,characters)
  same(mid,snapshot(r),'paused with word timing')
  cursor(r,start)
  cursor(r,at,0,characters)
  same(mid,snapshot(r),'direct seek with word timing')
}

/** Inspect contact on either side of each event, including by a direct
 * backwards seek. All positions are in the printed division, not seconds. */
function examine(r:Score) {
  const {s,v}=r
  const at=(p:number)=>cursor(r,p)
  const props=(name:string)=>s.live.getObjectsByProperty('name',name)
  const prop=(name:string)=>{
    const object=s.live.getObjectByName(name)
    assert.ok(object,name)
    return object
  }
  const player=(name:string)=>{
    const actor=r.parts.find(p=>p.root.name===name)
    assert.ok(actor,name)
    return actor
  }
  const host=()=>player('The Time Traveller')
  const machine=()=>prop('The Time Machine')
  const levers=()=>props('Detachable ivory control')
  const grip=(i:number,h=.338)=>point(levers()[i],0,h,0)
  const floorBlocked=(x:number,z:number)=>s.walls.some(([l,r,b,f])=>x>l&&x<r&&z>b&&z<f)
  switch(v.beat){
    case 'cube':{
      at(10.68);assert.ok(prop('A solid with duration').position.y>1.12)
      at(11.872);assert.equal(prop('A solid with duration').position.y,.724)
      at(7.2);assert.equal(player('Filby').pose,'sitTalk');assert.equal(host().pose,'listen')
      break
    }
    case 'portrait':{
      at(17.319);const x=host().at('f23R')[0]
      at(17.562);assert.ok(host().at('f23R')[0]>x+.61)
      break
    }
    case 'demonstration':{
      at(1.12);const table=prop('Patent octagonal table'),start=table.position.z
      assert.ok(prop('Model Time Machine').position.y>1.14)
      at(1.45);assert.ok(table.position.z<start-.69)
      assert.equal(host().pose,'sit')
      assert.equal(prop('Model Time Machine').position.y,.724)
      at(4.32);assert.ok(player('The Medical Man').root.position.x< -5.16)
      break
    }
    case 'vanish':{
      const model=prop('Model Time Machine'),rig=model.children[0],taper=prop('The left taper')
      at(6.522);const lever=levers()[0].rotation.x
      near(player('The Psychologist').at('f23R'),grip(0,.391))
      at(6.558);assert.ok(levers()[0].rotation.x<lever-.621)
      at(6.70699);assert.ok(taper.visible)
      at(6.707);assert.ok(!taper.visible)
      at(6.843);assert.ok(rig.visible&&Math.abs(rig.rotation.y)>.34)
      at(6.92299);assert.ok(rig.visible)
      at(6.923);assert.ok(!rig.visible)
      at(8.287);assert.equal(player('The Psychologist').pose,'kneel')
      at(6.4);assert.ok(rig.visible&&taper.visible)
      break
    }
    case 'quartz':{
      at(22.781);const quartz=prop('Loose quartz spar'),y=quartz.position.y
      at(22.982);assert.ok(quartz.position.y>y+.267)
      near(point(quartz),player('The Narrator').at())
      break
    }
    case 'door':{
      at(6.807);assert.ok(!host().root.visible)
      at(6.808);assert.ok(host().root.visible)
      at(8.137);const glass=prop('Two draughts'),x=glass.position.x
      at(8.16);assert.ok(glass.position.x>x+.393)
      for(const p of [8.203,8.555]){at(p);near(point(glass),host().at(),.001)}
      break
    }
    case 'headlines':{
      at(10.56);assert.ok(!host().root.visible)
      at(12.906);assert.ok(host().root.visible)
      at(10.26);assert.equal(player('The Narrator').pose,'listen')
      break
    }
    case 'mutton':{
      at(19.03);const plate=prop('The last plate'),z=plate.position.z
      at(19.723);assert.ok(plate.position.z>z+.25)
      at(19.99);assert.ok(host().root.position.z<3.12)
      break
    }
    case 'start':{
      at(1.677);const clock=prop('Regulator hour hand'),angle=clock.rotation.z
      near(host().at(),grip(0),.02);near(host().at('leftHand'),grip(1),.02)
      at(1.77);assert.ok(Math.abs(clock.rotation.z-angle)>2.74)
      at(2.325);const maid=player('Mrs. Watchett')
      assert.ok(maid.root.visible&&maid.root.position.x>6&&maid.root.position.x<7)
      at(2.47);assert.ok(!maid.root.visible)
      break
    }
    case 'sunbow':{
      at(3.743);assert.ok(!prop('Orbits through blue twilight').visible)
      at(3.912);assert.ok(prop('Orbits through blue twilight').visible)
      at(4.87);assert.ok(prop('snow').visible)
      at(4.99);assert.ok(!prop('snow').visible)
      break
    }
    case 'centuries':{
      at(6.892);const rig=machine().children[0]
      assert.ok(Math.abs(rig.rotation.z)<.19)
      at(6.993);assert.ok(rig.rotation.z>1.33&&host().root.position.x< -1.44)
      at(6.92);assert.equal(host().pose,'drive')
      break
    }
    case 'greeting':{
      at(11.233);assert.ok(machine().children[0].rotation.z>1)
      at(11.888);near(host().at('head',0,-.063,.114),grip(0,.391),.066)
      at(11.938);near(host().at('leftHand'),grip(0),.031)
      at(14);assert.ok(player('An Eloi in violet').root.visible)
      break
    }
    case 'hands':{
      at(2.302);near(player('An Eloi in violet').at(),host().at('leftHand'))
      at(2.893);near(host().at(),grip(0,.243));near(host().at('leftHand'),grip(1,.243))
      at(2.942);assert.ok(levers().every(h=>!h.visible))
      at(2.46);assert.ok(levers().every(h=>h.visible&&h.scale.y===1))
      break
    }
    case 'thunder':{
      at(6.215);assert.ok(prop('An offering of flowers').visible)
      at(6.251);assert.ok(prop('A garland of living flowers').visible&&!prop('An offering of flowers').visible)
      at(6.491);assert.ok(prop('petals').visible)
      break
    }
    case 'fruit':{
      at(10.533);assert.ok(prop('Discarded peel').visible)
      at(10.601);assert.ok(!prop('Discarded peel').visible)
      at(10.817);assert.equal(host().pose,'sit')
      break
    }
    case 'griffins':{
      at(9.398);assert.equal(host().pose,'sit')
      near(point(host().root),[-.062,0,.062],.01)
      break
    }
    case 'moonrise':{
      at(1.633);const owl=prop('The silent owl')
      assert.ok(owl.visible);const x=owl.position.x
      at(1.826);assert.ok(owl.position.x>x+10)
      at(1.9);assert.ok(!owl.visible)
      break
    }
    case 'stolen':{
      at(4.319);assert.ok(Math.abs(host().root.rotation.x)>1.471)
      at(4.357);assert.equal(host().pose,'jump')
      assert.equal(props('The Time Machine').length,0)
      break
    }
    case 'bronze':{
      at(13.311);const coil=prop('Struck coil')
      assert.equal(coil.scale.z,1)
      at(13.423);assert.ok(coil.scale.z<.23)
      at(13.807);assert.equal(host().pose,'sit')
      break
    }
    case 'draft':{
      at(1.91);const scrap=prop('Paper in the draught')
      near(point(scrap),host().at('leftHand'),.001)
      at(1.989);assert.ok(scrap.position.y< -8)
      at(2);assert.ok(!scrap.visible)
      break
    }
    case 'rescue':{
      const w=player('Weena')
      at(7.492);assert.ok(w.root.position.y<0&&w.root.position.z< -3)
      for(const p of [7.663,7.677,7.704]){
        at(p);near(host().at(),w.at('armR'),.019);near(host().at('leftHand'),w.at('armL'),.019)
      }
      at(7.793);assert.ok(w.root.position.z> -1.71&&w.pose==='sit')
      break
    }
    case 'eyes':{
      at(16.523);const mor=player('A Morlock')
      near(host().at(),mor.at('armL'))
      at(16.829);assert.ok(mor.root.position.x>2.16)
      at(16.992);assert.ok(!mor.root.visible)
      break
    }
    case 'spider':{
      at(17.641);const mor=player('A Morlock'),y=mor.root.position.y
      at(17.89);assert.ok(mor.root.position.y<y-1.38)
      at(17.958);assert.ok(!mor.root.visible)
      break
    }
    case 'rail':{
      const train=prop('The Metropolitan Railway')
      at(23.12);assert.ok(train.position.x< -39)
      at(24.08);assert.equal(train.position.x,0)
      at(24.989);assert.ok(train.position.x>44)
      break
    }
    case 'descent':{
      at(5.312);const rung=prop('Buckling rung')
      assert.equal(Math.abs(rung.rotation.x),0)
      at(5.429);assert.ok(rung.rotation.x>.714)
      near(host().at('leftHand'),[1.316,2.366,-1.103],.061)
      at(6.79);assert.ok(host().root.rotation.x>1.4)
      break
    }
    case 'touch':{
      at(7.06);near(player('A Morlock').at(),host().at('head',.086,.021,.112))
      at(7.16699);assert.ok(!prop('Sulphur flame').visible)
      at(7.167);assert.ok(prop('Sulphur flame').visible)
      at(7.956);assert.ok(!prop('Sulphur flame').visible)
      break
    }
    case 'four':{
      at(11.324);near(player('A Morlock').at(),host().at('leftHand'))
      at(11.845);assert.ok(prop('Sulphur flame').visible)
      at(11.944);assert.ok(!prop('Sulphur flame').visible)
      break
    }
    case 'pockets':{
      at(4.883);const w=player('Weena')
      assert.ok(w.root.position.y>1)
      at(5.456);near(w.at(),host().at('waist',.162,.118,.149))
      assert.ok(prop('A useful pocket').visible)
      break
    }
    case 'pause':{
      at(6.2);const blooms=prop('Two unfamiliar flowers')
      assert.ok(!blooms.visible)
      at(6.702);near(host().at(),point(blooms))
      at(6.89);near(point(blooms),[-6.169,.751,-7.784],.002)
      break
    }
    case 'stars':{
      const coat=prop('A coat for a blanket')
      at(10.061);assert.ok(!coat.visible)
      at(10.117);assert.ok(coat.visible);near(point(coat),[.617,.217,-.264],.002)
      break
    }
    case 'bones':{
      at(4.819);const urchin=prop('An urchin on the case'),z=urchin.position.z
      at(4.902);assert.ok(urchin.position.z>z+.49&&urchin.rotation.x>5)
      break
    }
    case 'patter':{
      const lever=prop('Iron bar')
      at(8.209);near(host().at(),point(lever,0,.373,0))
      near(host().at('leftHand'),point(lever,0,.496,0))
      at(8.459);near(host().at(),point(lever),.001)
      at(8.129);near(point(lever),[-9.136,.973,-2.283],.001)
      break
    }
    case 'dance':{
      at(10.429);assert.ok(prop('Sulphur flame').visible)
      at(10.946);assert.ok(host().root.position.y>.181)
      at(11.344);assert.ok(!prop('Camphor jar').visible)
      at(11.794);assert.ok(!prop('A block of camphor').visible)
      break
    }
    case 'name':{
      at(12.896);assert.equal(props('A stroke on steatite').filter(o=>o.visible).length,1)
      at(12.991);assert.ok(props('A stroke on steatite').every(o=>o.visible))
      at(13.52);assert.ok(!prop('Model case glass').visible)
      at(13.648);assert.equal(props('Exhibition dummy').length,2)
      break
    }
    case 'kindling':case 'embers':case 'flight':{
      const front=prop('Fire front') as InstancedMesh
      const intensity=(p:number)=>{
        at(p);const m=front.instanceMatrix.array
        return Math.hypot(m[4],m[5],m[6])
      }
      if(v.beat==='kindling')assert.ok(intensity(3.906)>intensity(3.46)*4)
      if(v.beat==='embers')assert.ok(intensity(9.166)>intensity(9.391))
      if(v.beat==='flight'){
        at(11.511);const z=front.instanceMatrix.array[19*16+14]
        at(11.929);assert.ok(front.instanceMatrix.array[19*16+14]>z+4)
      }
      break
    }
    case 'pursuit':{
      const w=player('Weena')
      at(5.371);assert.ok(w.root.position.y>.61)
      at(6.622);assert.ok(Math.abs(w.root.rotation.x)>1.48)
      at(6.95);assert.ok(w.root.visible)
      break
    }
    case 'hawthorn':{
      at(12.83);assert.ok(r.parts.filter(p=>p.root.name==='A Morlock').length>=30)
      at(14.251);assert.equal(host().pose,'sit')
      break
    }
    case 'shut':{
      const door=prop('The rising valve')
      at(11.444);assert.ok(door.position.y< -3.9&&!floorBlocked(0,-3.433))
      at(11.703);assert.ok(door.position.y>-.01&&floorBlocked(0,-3.433))
      at(10.11);assert.ok(!floorBlocked(0,-3.433))
      break
    }
    case 'studs':{
      at(12.311);assert.ok(!prop('The unlit match').getObjectByName('Sulphur flame'))
      at(14.17);near(host().at(),grip(0));near(host().at('leftHand'),grip(1))
      at(14.737);assert.ok(r.parts.filter(p=>p.root.name==='A Morlock').every(p=>!p.root.visible))
      break
    }
    case 'antennae':{
      at(6.098);const tips=props('Antenna tip')
      near(point(tips[2]),host().at('head',-.098,.017,.069),.001)
      at(6.286);near(point(tips[3]),host().at(),.001)
      assert.equal(props('A moving rock').filter(o=>o.visible).length,2)
      at(6.932);assert.ok(props('A moving rock').filter(o=>o.visible).length>20)
      break
    }
    case 'eclipse':{
      at(10.18);const planet=prop('Transiting planet'),before=planet.position.x
      at(11.953);assert.ok(planet.position.x<before*.01&&s.exposure<.14)
      break
    }
    case 'last':{
      at(12.632);const life=prop('The last moving thing')
      assert.ok(life.visible&&life.position.y>.274&&host().root.position.x>1)
      at(12.99);assert.equal(host().pose,'drive')
      near(host().at(),grip(0))
      break
    }
    case 'watchett':{
      at(2.689);const maid=player('Mrs. Watchett'),x=maid.root.position.x
      at(2.811);assert.ok(maid.root.position.x<x-6&&maid.root.rotation.y>1.51)
      at(2.914);assert.ok(!maid.root.visible&&player('Hillyer').root.visible)
      break
    }
    case 'displaced':{
      at(3.682);assert.equal(host().pose,'sit')
      near(point(host().root),[4.412,0,-10.252],.004)
      near(point(machine()),[2.53,0,-9.828],.001)
      break
    }
    case 'lever':{
      const narrator=player('The Narrator')
      at(19.018)
      const cab=prop('The station cab'),wheel=prop('Brougham wheel 0.509')
      const start=cab.position.x,spin=wheel.rotation.y
      near(narrator.root.position.toArray(),point(cab,-.761,.581,-.153),.001)
      at(19.152)
      assert.ok(cab.position.x>start+5&&wheel.rotation.y<spin-7)
      near(narrator.root.position.toArray(),point(cab,-.761,.581,-.153),.001)
      assert.equal(r.parts.filter(person=>person.root.name==='The Narrator').length,1)
      at(19.506);near(narrator.at(),grip(1))
      at(19.581);assert.ok(Math.abs(machine().children[0].rotation.z)>.039)
      at(19.921);near(narrator.at(),host().at('elbowL'))
      break
    }
    case 'gone':{
      at(23.213);assert.ok(prop('Last pane of the skylight').visible)
      at(23.253);assert.ok(prop('Broken skylight').visible)
      at(23.498);assert.ok(machine().visible)
      at(23.788);assert.ok(!machine().visible)
      at(24.88);assert.ok(player('The manservant').root.visible)
      at(23);assert.ok(prop('Last pane of the skylight').visible&&!player('The manservant').root.visible)
      break
    }
    case 'mallow':{
      at(1.21);const blooms=prop('Botanical keepsakes')
      assert.ok(blooms.position.y<.87)
      at(1.978);near(player('The Narrator').at(),point(blooms),.003)
      break
    }
  }
}

test('Wells: rehearse every direction, including both sides of the cuts and the returns',async t=>{
  localStage(t)
  const selected=process.env.TIME_MACHINE_BEATS?.split(',')
  const visits=volumes.find(v=>v.id==='time-machine')!.book.settings.flat()
  const cuts=settings.flat()
  const scripts=new Set<string>(),issues:string[]=[]
  let total=0,count=0
  for(const [i,visit] of visits.entries()){
    const cut=cuts[i]
    if(selected&&!selected.includes(cut.beat))continue
    assert.equal(cut.id,visit.id)
    const s=await buildStage(visit)
    try{
      const r=score(s)
      scripts.add(JSON.stringify(r.cues.map(([,action])=>action)))
      count++;total+=r.cues.length
      rehearse(r)
      examine(r)
    }catch(error){
      issues.push(`${cut.beat}: ${error instanceof Error?error.stack:error}`)
    }finally{s.dispose()}
  }
  t.diagnostic(`${count} visits; ${scripts.size} scripts; ${total} cues plus midpoints`)
  assert.equal(count,selected?.length??105)
  assert.equal(scripts.size,count)
  assert.deepEqual(issues,[])
})
