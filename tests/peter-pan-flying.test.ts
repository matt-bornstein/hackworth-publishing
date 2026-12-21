import assert from 'node:assert/strict'
import { test } from 'node:test'
import { InstancedMesh, Mesh, Object3D, PointLight, SkinnedMesh, Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { point, vec } from '../src/volumes/peter-pan/direction'
import { flightMarks } from '../src/volumes/peter-pan/flight/marks'
import { settings, type Visit } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
import { buildStage } from '../src/world/production'
import type { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const book=volumes.find(v=>v.id==='peter-pan')!.book
const word=(n:number,phrase:string)=>at(4,n,phrase)
const focus:Record<string,number>={
  maps:at(1,19,'lagoons flying'), spires:word(3,'church spires'), plunge:word(10,'catch Michael'),
  fins:word(14,'shark’s tail'), remember:word(31,'sleep thus'), arrows:word(36,'tip-toe'),
  resistance:word(59,'pressed her hand'), promise:word(85,'right hand'), halo:word(117,'took the hat'),
  longTom:word(120,'tremendous crash'), lure:word(128,'popped out'),
}
const visits=settings.flat().filter(v=>Object.hasOwn(focus,v.beat))

function near(a:Vector3,b:Vector3,mm:number,what:string) {
  const gap=a.distanceTo(b)*1000
  assert.ok(gap<mm,`${what}: ${gap.toFixed(3)} mm (limit ${mm})`)
}

function measure(s:Stage,v:Visit) {
  const base=v.chapter*10000
  function get(name:string,parent:Object3D=s.scene) {
    const o=parent.getObjectByName(name)
    assert.ok(o,`${s.id}: missing ${name}`)
    return o
  }
  function actor(who:string) {
    const pivot=s.live.children.find(o=>o.userData.person===who)
    assert.ok(pivot,`${v.beat}: no ${who}`)
    const part=(name:string)=>get(name,pivot)
    const joint=(name:string,x=0,y=0,z=0)=>point(part(name),x,y,z)
    return {pivot,part,joint}
  }
  function seek(p:number,dt=.081) {
    s.tick(dt,base+p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.anchor.visible && s.focus.label)
  }
  function state() {
    const values=[s.exposure]
    for (const o of s.live.children) {
      if (o.userData.person) {
        const face=get('Face',o)
        assert.ok(face instanceof SkinnedMesh)
        for (const b of face.skeleton.bones) values.push(...b.matrixWorld.elements)
        values.push(...face.morphTargetInfluences!,+o.visible)
      } else if (o.userData.species || ['topper','acorn','Buttered crust','Long Tom · round shot',
        'Long Tom · recoil','John’s Neverland','Michael’s Neverland','Wendy’s Neverland'].includes(o.name)) {
        values.push(...o.matrixWorld.elements,+o.visible)
      }
    }
    s.scene.traverse(o=>{
      if (o instanceof PointLight && ['Tinker Bell · living light','Long Tom · flash at the muzzle'].includes(o.name)) {
        values.push(...o.matrixWorld.elements,o.intensity)
      }
    })
    values.push(...s.focus.anchor.matrixWorld.elements)
    assert.ok(values.every(Number.isFinite))
    return values
  }
  return {get,actor,seek,state,s}
}
type Scene=ReturnType<typeof measure>

// Measure the actual lowest bit of footwear, not the floor mark or ankle.
function clearance(shoes:Object3D) {
  assert.ok(shoes instanceof SkinnedMesh)
  const p=vec(0,0,0)
  let low=Infinity
  for (let j=0;j<shoes.geometry.attributes.position.count;j++) {
    shoes.getVertexPosition(j,p).applyMatrix4(shoes.matrixWorld)
    low=Math.min(low,p.y)
  }
  return low-flightMarks.sea
}

// A hip socket in the crown does not preclude a heel below the felt or
// an unfolded wing through its side. Check the skin and the rigid wings.
function fits(hat:Object3D,fairy:Object3D) {
  const p=vec(0,0,0)
  let checked=0
  fairy.traverseVisible(o=>{
    if (!(o instanceof Mesh)) return
    const into=hat.matrixWorld.clone().invert().multiply(o.matrixWorld)
    for (let i=0;i<o.geometry.attributes.position.count;i++) {
      o.getVertexPosition(i,p).applyMatrix4(into)
      if (p.y<0 || p.y>.166 || Math.hypot(p.x/.083,p.z/.099)>1) {
        assert.fail(`${o.name} outside the topper: ${p.toArray().join(', ')}`)
      }
      checked++
    }
  })
  assert.ok(checked>10000,'fairy not aboard')
}

function flightTests({get,actor,seek,s}:Scene,v:Visit) {
  switch (v.beat) {
    case 'maps': {
      const islands=['John','Michael','Wendy'].map(n=>get(n+'’s Neverland'))
      seek(18.22)
      const axes=islands.map(o=>o.quaternion.clone())
      seek(18.29)
      assert.ok(islands.every((o,i)=>axes[i].angleTo(o.quaternion)>.32))
      seek(at(1,19,'in a row'))
      for (const map of islands.slice(1)) assert.ok(map.quaternion.angleTo(islands[0].quaternion)<1e-5)
      assert.equal(islands[0].children.filter(o=>o.userData.species==='flamingo').length,3)
      assert.equal(islands[1].children.filter(o=>o.name==='A lagoon in flight').length,3)
      break
    }
    case 'spires': {
      const [x,,z]=flightMarks.spire
      const bearings:number[]=[]
      const peter=actor('peter')
      const a=word(3,'delights'), b=word(3,'fancy')
      for (let i=0;i<=20;i++) {
        seek(a+(b-a)*i/20)
        const at=peter.joint('waist')
        const r=Math.hypot(at.x-x,at.z-z)
        assert.ok(r>2.7 && r<3.85,`tower radius ${r}`)
        bearings.push(Math.atan2(at.z-z,at.x-x))
      }
      const total=bearings.slice(1).reduce((sum,to,i)=>{
        const da=to-bearings[i]
        return sum+Math.atan2(Math.sin(da),Math.cos(da))
      },0)
      assert.ok(total>6.1)
      break
    }
    case 'plunge': {
      const peter=actor('peter'), m=actor('michael')
      const take=word(7,'snatch it from them'), back=word(7,'snatch it back')
      const crust=get('Buttered crust'), corner=get('Gull · crust end')
      const beak=get('jaw',get('gull'))
      seek(take)
      near(point(corner),point(beak),1,'gull releases')
      seek((take+back)/2)
      near(point(crust),peter.joint('leftHand'),1,'bread in palm')
      seek(back)
      near(point(corner),point(beak),1,'gull recovers')
      seek(word(9,'suddenly dropped'))
      const start=m.joint('hips').y
      const catchAt=word(10,'catch Michael'),low=word(10,'strike the sea')
      const dive=word(10,'dive through')
      for (let i=0;i<24;i++) {
        seek(dive+(catchAt-dive)*i/24)
        assert.ok(peter.joint('head').distanceTo(m.joint('head'))>.19,'heads cross on the approach')
      }
      seek(catchAt)
      assert.ok(start-m.joint('hips').y>6)
      for (const cue of [catchAt,(catchAt+low)*.5,low,word(10,'lovely')]) {
        seek(cue)
        for (const [hand,k] of [['rightHand','R'],['leftHand','L']]) {
          near(peter.joint(hand),m.joint('arm'+k).lerp(m.joint('elbow'+k),.29),8,`sleeve ${hand} at ${cue}`)
        }
        const gap=clearance(m.part('Jewels'))
        assert.ok(gap>.12 && (cue>low || gap<.46),`clearance ${gap} at ${cue}`)
        const flying=clearance(peter.part('Jewels'))
        assert.ok(flying>.12,`Peter grazes the wave: ${flying} at ${cue}`)
      }
      seek(word(10,'cleverness'))
      assert.ok(peter.joint('leftHand').distanceTo(m.joint('armL'))>.36)
      break
    }
    case 'fins': {
      const fish=s.live.children.filter(o=>o.userData.species==='shark')
      assert.equal(fish.length,4)
      const finger=actor('peter').part('f23R')
      for (const [i,text] of ['shark’s tail','in passing','finger along','iron railing'].entries()) {
        seek(word(14,text))
        const fin=point(get('tailTip',fish[i]))
        near(finger.localToWorld(finger.position.clone().setLength(.012)),fin,1,'index pad')
        assert.ok(fin.y>flightMarks.sea+.18)
        seek(word(14,text)+.006)
        assert.ok(fin.distanceTo(point(get('tailTip',fish[i])))>.09,'stationary fin')
      }
      seek(word(23,'eagle’s mouth'))
      near(point(get('Eagle · crust end')),point(get('jaw',get('eagle'))),1,'eagle releases')
      break
    }
    case 'remember': {
      const m=actor('michael'), peter=actor('peter')
      seek(word(25,'bump into it'))
      near(m.joint('head'),vec(...flightMarks.cloud),870,'collision')
      assert.ok(!peter.pivot.visible)
      seek(word(26,'mermaid scales'))
      assert.ok(peter.pivot.visible && get('Worn away from the lagoon').visible)
      seek(word(31,'sleep thus'))
      for (const name of ['peter','wendy','john','michael']) {
        const a=actor(name)
        const delta=a.joint('head').sub(a.joint('hips'))
        assert.ok(Math.abs(delta.normalize().y)<.31,`${name} not level`)
      }
      break
    }
    case 'arrows': {
      const foot=actor('john').part('footR')
      seek(word(35,'friend the sun'))
      const before=point(foot)
      seek(word(36,'tip-toe'))
      const rise=point(foot).y-before.y
      assert.ok(rise>.09,`John rose only ${rise} m`)
      assert.equal(s.live.children.filter(o=>o.userData.species==='whelp').length,2)
      break
    }
    case 'resistance': {
      const [x,y,z]=flightMarks.canopy
      seek(word(53,'tree grazed'))
      near(actor('michael').joint('footR',0,-.087,.071),vec(x,y,z),1,'foot brushes leaves')
      const light=get('Tinker Bell · living light')
      assert.ok(light instanceof PointLight && light.intensity===0)
      seek(word(56,'sent her'))
      assert.ok(light.intensity>.3)
      seek(word(59,'pressed her hand'))
      near(actor('michael').joint('rightHand'),actor('wendy').joint('leftHand'),35,'gratitude')
      break
    }
    case 'promise': {
      seek(word(85,'right hand'))
      const peter=actor('peter')
      near(peter.joint('leftHand'),peter.joint('handR'),44,'right wrist indicated')
      seek(word(94,'sir'))
      near(actor('john').joint('rightHand'),actor('john').joint('head'),150,'salute')
      break
    }
    case 'halo': {
      const tink=actor('tink'), john=actor('john'), wendy=actor('wendy')
      const hat=get('topper')
      seek(word(99,'a halo'))
      const ring=get('One turn of fairy light')
      assert.ok(ring.visible)
      for (const [p,who] of [[word(108,'loving little pinch'),'peter'],[word(114,'a pinch'),'john']] as const) {
        seek(p)
        assert.equal(ring.visible,false)
        const a=actor(who)
        const patch=a.joint('armR').lerp(a.joint('elbowR'),.32)
        near(tink.joint('rightHand'),patch,40,'pinch')
        near(tink.joint('rightHand'),tink.joint('leftHand'),12,'pinching hands')
      }
      seek(word(117,'John carried'))
      near(point(get('brim',hat)),john.joint('leftHand'),1,'John holds the front')
      near(point(get('inside',hat)),tink.joint('hips'),32,'first ride')
      fits(hat,tink.pivot)
      const light=get('Tinker Bell · living light')
      assert.ok(light instanceof PointLight && light.intensity===0)
      const take=word(117,'took the hat')
      seek(take-.98/(phase(4,118)-phase(4,117)))
      near(point(get('inside',hat)),john.joint('calfL'),79,'crown and knee')
      seek(take)
      near(point(get('brim',hat)),john.joint('leftHand'),1,'donor contact')
      near(point(get('Wendy’s hold · back welt')),wendy.joint('rightHand'),2,'receiver contact')
      seek(word(117,'obligation'))
      near(point(get('Wendy’s hold · back welt')),wendy.joint('rightHand'),1,'Wendy carries')
      near(point(get('inside',hat)),tink.joint('hips'),32,'second ride')
      fits(hat,tink.pivot)
      break
    }
    case 'longTom': {
      const time=word(120,'tremendous crash')
      const flash=get('Long Tom · flash at the muzzle'), shot=get('Long Tom · round shot')
      assert.ok(flash instanceof PointLight && flash.intensity>1000)
      near(point(shot),vec(...flightMarks.muzzle),1,'departure')
      const cannon=get('Long Tom · recoil')
      const vent=point(cannon).addScaledVector(vec(0,2.15,0).sub(point(cannon)).normalize(),-3.02)
      vent.y+=.17
      near(point(get('Slow match · glowing end'),0,1.27,0),vent,1,'touchhole')
      seek(time+.176/(phase(4,121)-phase(4,120)))
      assert.ok(point(cannon).z<flightMarks.muzzle[2]-.3)
      for (const who of ['peter','wendy','john','michael']) {
        const a=actor(who)
        assert.ok(point(shot).distanceTo(a.joint('head'))>.35)
      }
      const smoke=get('Long Tom · the hanging bank of powder smoke')
      assert.ok(smoke instanceof InstancedMesh && smoke.visible)
      seek(word(123,'steady again'))
      assert.ok(!actor('peter').pivot.visible && !actor('wendy').pivot.visible)
      assert.ok(actor('john').pivot.visible && actor('michael').pivot.visible)
      assert.equal(flash.intensity,0)
      break
    }
    case 'lure': {
      const tink=actor('tink'), hat=get('topper')
      seek(word(127,'dropped the hat'))
      near(tink.joint('hips'),point(get('inside',hat)),32,'still aboard')
      fits(hat,tink.pivot)
      seek(word(128,'popped out'))
      const head=hat.worldToLocal(tink.joint('head'))
      assert.ok(head.y<0 && Math.hypot(head.x,head.z)<.08,'Tink emerges through the opening')
      const light=get('Tinker Bell · living light')
      assert.ok(light instanceof PointLight && light.intensity>.2)
      seek(word(129,'back and forward'))
      assert.ok(tink.joint('head').distanceTo(point(hat))>.4)
      seek(word(130,'doom'))
      assert.ok(tink.joint('head').z<actor('wendy').joint('head').z-1)
      break
    }
  }
}

assert.equal(visits.length,11)
for (const v of visits) test(`${v.id} · ${v.beat}: bound flight, direct entrance, hold and reverse`,async t=>{
  localStage(t)
  const bound=book.settings[v.chapter-1].find(entry=>entry.id===v.id)!
  const p=focus[v.beat]
  const s=await buildStage(bound,v.chapter*10000+p)
  try {
    s.scene.updateMatrixWorld()
    const m=measure(s,v)
    const direct=m.state()
    flightTests(m,v)
    m.seek(v.start)
    m.seek(p-.0001)
    m.seek(p)
    const forward=m.state()
    m.seek(v.end-1e-4)
    m.seek(p+.0001)
    m.seek(p)
    const back=m.state()
    m.seek(p,3)
    const hold=m.state()
    for (const [i,a] of direct.entries()) {
      assert.ok([forward,back,hold].every(values=>Math.abs(a-values[i])<1e-5),`${v.id}: changed state ${i}`)
    }
  } finally {
    s.dispose()
  }
})
