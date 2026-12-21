import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  DirectionalLight, Group, InstancedMesh, Line3, Mesh, type Object3D, PointLight, SkinnedMesh, Vector3,
} from 'three'
import { volumes } from '../src/volumes/library'
import { point, vec } from '../src/volumes/peter-pan/direction'
import { at } from '../src/volumes/peter-pan/time'
import { actorAt } from '../src/world/acting'
import { walkable } from '../src/world/movement'
import { buildStage } from '../src/world/production'
import { paragraphs } from './reading-fixture'
import { localStage } from './stage-environment'

const word=(n:number,phrase:string)=>at(8,n,phrase)
const readings=paragraphs('peter-pan')[7]
const visits=volumes.find(v=>v.id==='peter-pan')!.book.settings[7]
const base=80000

function close(a:Vector3,b:Vector3,mm:number,action:string) {
  const distance=1000*a.distanceTo(b)
  assert.ok(distance<mm,`${action}: ${distance.toFixed(2)} mm apart; expected < ${mm}`)
}

// Jump into the real edition, not first to an entrance or a dummy pose.
async function scene(t:TestContext,start:number,action:number) {
  localStage(t)
  const visit=visits.find(v=>v.line===base+start)!
  const characters=(p:number)=>{
    const row=Math.floor(p)-1
    return readings.slice(0,row).join('').length+(p%1)*readings[row].length
  }
  const s=await buildStage(visit,base+action,characters(action))
  t.after(()=>s.dispose())
  s.scene.updateMatrixWorld()
  const seek=(p:number,elapsed=0)=>{
    s.tick(elapsed,base+p,characters(p))
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.anchor.visible && s.focus.label)
  }
  const cast=s.live.children.filter((p):p is Group=>p instanceof Group && !!actorAt(p))
  function item(name:string,root:Object3D=s.live) {
    const found=root.getObjectByName(name)
    assert.ok(found,`${s.id} missing ${name}`)
    return found
  }
  const actor=(who:string)=>{
    const pivot=cast.find(p=>p.userData.person===who)
    assert.ok(pivot,`missing ${who}`)
    const part=(key:string)=>item(key,actorAt(pivot)!.root)
    const at=(key:string)=>point(part(key))
    const eyes=()=>at('eyeL').lerp(at('eyeR'),.5)
    const shape=(key:string)=>{
      const face=part('Face') as SkinnedMesh
      return face.morphTargetInfluences![face.morphTargetDictionary![key]]
    }
    return {pivot,part,at,eyes,shape}
  }
  // Compare direct entry with a continuous passage through the mark
  // and a backwards seek from the other side, including a scene hold.
  function reversible(read:()=>unknown,after:number) {
    const direct=read()
    seek(start)
    seek(action-.001)
    seek(action)
    assert.deepEqual(read(),direct,'entry versus forward')
    seek(after)
    seek(action)
    assert.deepEqual(read(),direct,'entry versus rewind')
    seek(action,3)
    assert.deepEqual(read(),direct,'hold')
  }
  return {s,cast,actor,item,seek,reversible}
}

test('A fluke, a keeper’s hand, John’s header and the mermaids’ copy use actual posed sockets',async t=>{
  const {actor,seek,item,reversible}=await scene(t,1,word(4,'tails'))
  const jade=actor('mermaid'), silver=actor('mermaid3'), john=actor('john')
  const ball=item('Rainbow water · ball in play')
  const film=item('Film flying apart') as InstancedMesh
  const check=(pointOnActor:Vector3)=>{
    assert.ok(ball.visible)
    assert.ok(Math.abs(point(ball).distanceTo(pointOnActor)-.174)<.002)
  }
  check(jade.at('fluke'))
  assert.ok(jade.at('fluke').y>-.34)
  reversible(()=>[ball.matrixWorld.toArray(),jade.at('fluke'),film.count],5.92)
  seek(word(4,'hitting'))
  check(silver.at('fluke'))
  seek(word(4,'burst')+.004)
  assert.ok(!ball.visible && film.visible && film.count>20)
  seek(word(4,'hands'))
  check(silver.at('leftHand'))
  seek(word(5,'disappeared'))
  assert.ok(!jade.pivot.visible && !silver.pivot.visible)
  seek(word(5,'head'))
  check(john.eyes().add(vec(0,.091,.018)))
  assert.ok(point(ball).distanceTo(john.at('leftHand'))>.25)
  seek(word(5,'adopted'))
  check(silver.eyes().add(vec(0,.091,.018)))
  seek(word(3,'combs'))
  close(point(item('comb')),actor('wendy').at('rightHand'),1,'the gift')
})

test('On the rock: a real pinch and stitch; the sun and glints leave on the shiver',async t=>{
  const {s,actor,item,seek,reversible}=await scene(t,6,word(7,'stitching'))
  const needle=item('needle'), patch=item('sewing')
  const end=item('last end',item('Wendy · last stitch')),eye=item('eye',needle)
  const sun=s.scene.children.find(x=>x instanceof DirectionalLight && x.castShadow) as DirectionalLight
  const noon=sun.intensity
  close(point(item('tip',needle)),point(item('stitch',patch)),5,'needle and moving patch')
  close(point(end),point(eye),.1,'thread through the eye')
  const lens=item('Salt in the sun') as InstancedMesh
  reversible(()=>[needle.matrixWorld.toArray(),sun.intensity,lens.instanceMatrix.array.slice(0,16)],11.934)
  seek(word(7,'pinching'))
  close(actor('twin1').at('leftHand'),actor('twin2').at('elbowR'),12,'the pinch')
  seek(word(8,'thread her needle'))
  assert.ok(sun.intensity<.55*noon)
  assert.ok(point(end).distanceTo(point(eye))>.008)
  assert.ok(point(item('tip',needle)).distanceTo(point(item('stitch',patch)))>.026)
  seek(11.998)
  assert.ok(actor('wendy').eyes().y>.99 && !needle.visible && !patch.visible)
})

test('At the order ten children leave the rock and the last ring dies out',async t=>{
  const {actor,cast,seek,s,reversible}=await scene(t,12,word(16,'gleam of legs')+.081)
  const rings=()=>s.live.getObjectByName('Lagoon · wash at the waterline')!.children
    .filter(o=>o.name==='Lagoon · impact' && o.visible && Math.abs(o.position.x)<9)
  assert.ok(rings().length>0)
  reversible(()=>[actor('peter').at('footL'),rings().map(o=>o.matrixWorld.toArray())],16.99)
  seek(13.4)
  const peter=actor('peter')
  close(peter.at('rightHand'),point(peter.part('head'),-.119,.05,-.012),10,'listening hand')
  assert.equal(cast.filter(x=>x.visible).length,10)
  seek(16.94)
  assert.equal(cast.filter(x=>x.visible).length,0)
  assert.equal(rings().length,0)
})

test('Muffled sweeps carry four hands; the impact heels the hull and both men take Lily’s weight',async t=>{
  const crash=word(19,'crashed')
  const {s,actor,seek,item,reversible}=await scene(t,17,crash)
  const boat=item('Jolly Roger · pulling boat')
  const smee=actor('smee'),starkey=actor('starkey'),lily=actor('lily')
  const stemClearance=()=>{
    let clearance=Infinity
    const v=new Vector3()
    for(const o of boat.children) {
      if(!(o instanceof Mesh) || !o.name.startsWith('Clinker')) continue
      const vertices=o.geometry.attributes.position
      for(let i=0;i<vertices.count;i++) {
        if(vertices.getZ(i)<1.65) continue
        const {x,y,z}=v.fromBufferAttribute(vertices,i).applyMatrix4(o.matrixWorld)
        clearance=Math.min(clearance,y-s.heightAt(x,z))
      }
    }
    return clearance
  }
  assert.ok(Math.abs(point(item('Stem')).x+2.8)<.015)
  assert.ok(Math.abs(stemClearance())<.005,'raked stem strikes submerged slate')
  reversible(()=>[boat.matrixWorld.toArray(),smee.at('rightHand'),lily.at('hips'),s.walls.flat()],21.8)
  seek(crash+.033)
  assert.ok(Math.abs(boat.rotation.z)>.09 && boat.position.x<-5.08)
  let gap=0, wet=0, dry=0
  for(let i=0; i<=40; i++){
    seek(17+i*.009)
    for (const [a,lock] of [[smee,'Stroke'],[starkey,'Bow']] as const) {
      for (const side of ['left','right']) {
        const target=point(item(`${lock} · ${side} grip`))
        gap=Math.max(gap,target.distanceTo(a.at(`${side}Hand`)))
      }
      const blade=point(item(`${lock} · blade`))
      if(blade.y<-.51)wet++
      if(blade.y>-.31)dry++
    }
  }
  assert.ok(wet && dry)
  assert.ok(gap<.012,`largest oar grip error: ${gap*1000} mm`)
  seek(17)
  const overhang=point(item('Bow · blade'))
  assert.ok(!walkable(overhang.x,overhang.z,s.bounds,s.walls),'feathered blade blocks the shallows')
  seek(word(18,'knife'))
  const memory=item('Tiger Lily · boarding')
  assert.ok(memory.visible)
  close(point(item('lips',memory)),point(item('Tiger Lily · knife across the teeth')),30,'the boarding knife')
  seek(word(20,'leave her here'))
  assert.ok(stemClearance()>.01,'when the bow goes down the boat must be clear of the rock')
  seek(word(21,'moment'))
  assert.ok(!memory.visible)
  close(smee.at('rightHand'),lily.at('armL'),18,'Smee supports one sleeve')
  close(starkey.at('leftHand'),lily.at('armR'),18,'Starkey supports the other')
  assert.ok(lily.at('footR').y>.10)
  seek(21.94)
  assert.ok(walkable(overhang.x,overhang.z,s.bounds,s.walls),'the stroke has released that patch of ground')
  assert.ok(lily.pivot.position.x>-2 && lily.at('footR').y<.12)
})

test('The knife crosses the loose end before Lily passes under Starkey and into the sea',async t=>{
  const {actor,item,seek,reversible}=await scene(t,22,word(35,'cut'))
  const lily=actor('lily'), starkey=actor('starkey')
  const rope=item('Tiger Lily · sleeve cord'), end=item('last end',rope)
  const knife=item('Smee · the cut through the cords')
  const edge=new Line3(point(knife),point(item('tip',knife)))
  close(point(end),edge.closestPointToPoint(point(end),true,new Vector3()),8,'knife to slack bight')
  reversible(()=>[point(end),knife.matrixWorld.toArray(),lily.at('handL')],35.98)
  seek(word(35,'between'))
  assert.ok(point(end).y<.05 && lily.eyes().y<starkey.at('hips').y)
  const gate=new Line3(starkey.at('footR'),starkey.at('footL'))
  assert.ok(gate.distance()>.59)
  const nearest=gate.closestPointToPoint(lily.eyes(),true,new Vector3())
  const axis=lily.eyes().sub(lily.at('hips')).normalize()
  assert.ok(Math.abs(nearest.sub(starkey.at('hips')).dot(axis.clone().cross(vec(0,1,0))))<.18)
  seek(35.999)
  assert.equal(lily.pivot.visible,false)
  assert.ok(lily.eyes().y<-.44)
})

test('Hook boards on the real iron point; bail, beam, wet hair and belted knife travel with the actors',async t=>{
  const {actor,item,seek,reversible}=await scene(t,36,word(40,'hook grip'))
  const hook=actor('hook'), starkey=actor('starkey')
  const rail=item('Hook’s purchase'),lamp=item('Starkey · storm lantern')
  const flame=item('flame',lamp), light=item('light',lamp) as PointLight
  const drops=item('Hook · locks running with water') as InstancedMesh
  const knife=item('Hook · knife at the belt')
  const height=hook.eyes().y
  const caught=()=>close(hook.at('Hook point'),point(rail),10,'iron purchase')
  caught()
  assert.ok(flame.visible && light.intensity>1 && item('beam',lamp))
  close(point(lamp),starkey.at('leftHand'),1,'bail')
  close(point(knife),point(hook.part('waist'),-.196,-.042,.074),1,'belt knife')
  reversible(()=>[light.intensity,point(rail),hook.at('Hook point'),knife.matrixWorld.toArray(),drops.count],42.9)
  seek(word(40,'boat’s side'))
  caught()
  assert.ok(item('Jolly Roger · pulling boat').rotation.z>.108)
  seek(word(40,'dripping')+.02)
  assert.ok(hook.eyes().y>height+.57 && drops.visible && drops.count>0)
  seek(word(36,'stayed'))
  assert.ok(!flame.visible && !hook.pivot.visible && light.intensity===0)
  const gap=actor('wendy').at('rightHand').distanceTo(actor('peter').at('lips'))
  assert.ok(gap>.038 && gap<.106)
  seek(word(42,'melancholy'))
  close(hook.at('Hook point'),point(hook.part('lips'),-.049,-.053,-.041),12,'chin on iron')
})

test('The light finds the brooding bird after Peter takes Wendy below the surface',async t=>{
  const {actor,item,seek,reversible}=await scene(t,47,word(54,'Never bird'))
  const nest=item('Never bird · rush nest'), bird=item('never')
  const egg=item('Never bird · egg 1'),lamp=item('Starkey · storm lantern')
  const seen=point(nest), lantern=point(lamp)
  assert.ok(bird.visible && nest.visible && Math.abs(seen.y+.4)<.036)
  close(point(bird),point(nest,0,.12,0),1,'feet in the nest')
  close(point(egg),point(nest,-.044,.102,.02),1,'egg seat')
  reversible(()=>[point(lamp),point(bird),point(egg)],57.8)
  seek(word(53,'pulled'))
  const peter=actor('peter'), wendy=actor('wendy')
  close(peter.at('leftHand'),wendy.at('armR'),20,'the warning grip')
  seek(word(53,'water'))
  assert.ok(!nest.visible && !bird.visible && !wendy.pivot.visible && !peter.pivot.visible)
  seek(57.4)
  assert.ok(point(nest).x<seen.x-1.1 && point(lamp).distanceTo(lantern)>.08)
})

test('On the rock the two hands and the captain’s iron meet, then release together',async t=>{
  const {actor,item,seek,reversible}=await scene(t,59,word(67,'Swear'))
  const lower=()=>actor('smee').at('leftHand'), upper=()=>actor('starkey').at('rightHand')
  const hook=()=>actor('hook').at('Hook point')
  const lamp=item('Starkey · storm lantern')
  const touch=()=>{
    close(upper(),lower().add(vec(0,.049,0)),10,'two palms')
    close(hook(),upper().add(vec(0,.037,0)),10,'iron and hand')
  }
  touch()
  const at=lower()
  reversible(()=>[hook(),upper(),lower(),point(lamp)],68.96)
  seek(word(68,'swore'))
  touch()
  assert.ok(lower().y<at.y-.07)
  seek(68.98)
  assert.ok(lower().distanceTo(upper())>.35)
  assert.ok(point(item('base',lamp)).y<.01)
})

test('The captain changes from fury to pleading; the men cling, then edge away',async t=>{
  const {actor,seek,reversible}=await scene(t,69,word(80,'clung'))
  const hook=actor('hook'), a=actor('smee'), b=actor('starkey')
  close(a.at('rightHand'),b.at('armL'),16,'first clasp')
  close(b.at('rightHand'),a.at('armL'),16,'second clasp')
  reversible(()=>[a.at('rightHand'),b.at('rightHand'),hook.eyes()],89.92)
  seek(word(75,'black with rage'))
  assert.ok(hook.shape('brow')<-.66)
  seek(word(87,'blankly'))
  assert.ok(hook.shape('grief')<.13)
  seek(word(87,'draw back'))
  assert.ok(hook.shape('grief')>.65 && a.eyes().distanceTo(b.eyes())>1.15)
  seek(word(89,'desert me'))
  assert.ok(hook.at('leftHand').distanceTo(hook.at('lips'))<.145)
})

test('All guesses and answers, the painful yes, damp brow and the whole company at the handoff',async t=>{
  const {actor,seek,s,reversible}=await scene(t,90,word(108,'Yes'))
  const hook=actor('hook'),peter=actor('peter'),wendy=actor('wendy')
  const solution=peter.eyes().y
  assert.ok(wendy.shape('grief')>.7 && wendy.shape('blink')>.8)
  assert.ok(peter.shape('smile')>.58)
  reversible(()=>[peter.eyes(),wendy.shape('grief'),hook.at('leftHand')],114.8)
  for (let n=91;n<=115;n++) assert.ok(s.script!.cues.some(([p])=>Math.floor(p)===n),`missing exchange ${n}`)
  seek(word(101,'Man'))
  const man=hook.at('leftHand').y
  seek(word(103,'Boy'))
  assert.ok(hook.at('leftHand').y<man-.38)
  seek(word(112,'Yes'))
  assert.ok(peter.eyes().y<solution-.125)
  seek(word(113,'wiping'))
  assert.ok(hook.at('leftHand').distanceTo(hook.eyes())<.16)
  seek(115.998)
  for (const [who,x,z] of [['hook',-.35,.32],['smee',-1.34,.9],['starkey',-1.66,-.26]] as const) {
    const at=actor(who).pivot.position
    close(at,vec(x,s.heightAt(x,z),z),1,who)
  }
})
