import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Mesh, SkinnedMesh, Vector3 } from 'three'
import { settings, type GatsbySetting } from '../src/story/settings'
import { walkable } from '../src/world/movement'
import { buildStage } from '../src/world/production'
import { checkLighting } from './lighting'
import { localStage } from './stage-environment'

const N='Nick Carraway',G='Jay Gatsby',D='Daisy Buchanan',T='Tom Buchanan',J='Jordan Baker'
const M='Myrtle Wilson',W='George Wilson'

function scene(id:GatsbySetting['id'],description:string,check:(stage:Awaited<ReturnType<typeof buildStage>>,
    at:(line:number,dt?:number)=>void,point:(name:string,part?:string)=>Vector3)=>void) {
  test(`Gatsby · ${id}: ${description}`,async t=>{
    localStage(t)
    const s=await buildStage(settings.flat().find(v=>v.id===id)!)
    try {
      const at=(p:number,dt=0)=>{s.tick(dt,p);s.scene.updateMatrixWorld()}
      const point=(name:string,part?:string)=>{
        const pivot=s.live.getObjectByName(name)!
        return (part?pivot.getObjectByName(part)!:pivot).getWorldPosition(new Vector3())
      }
      at(s.setting.line)
      check(s,at,point)
    } finally {s.dispose()}
  })
}

scene('parlor','the rear casement shuts; Jordan gets off the divan', (s,at,point)=>{
  const window=s.live.getObjectByName('Right French window')!
  const open=window.rotation.y
  at(296)
  assert.ok(Math.abs(window.rotation.y-open)>1)
  const sitting=point(J,'hips')
  at(381)
  const up=point(J,'hips')
  assert.ok(up.y>sitting.y+.26 && up.z>sitting.z+.54)
  at(310.4)
  assert.ok(point(N,'rightHand').distanceTo(point(D,'leftHand'))<.035)
  at(276,12)
  assert.equal(window.rotation.y,open)
})

scene('supper','the chair vacates its footprint and the phone goes back on the hook', (s,at,point)=>{
  const initial=point('Hanging bell receiver')
  at(520)
  const chair=point('tom’s dining chair')
  at(525.931)
  const back=point('tom’s dining chair')
  assert.ok(back.x<chair.x-.42)
  assert.ok(s.walls.some(([left,right,z1,z2])=>left<back.x&&right>back.x&&z1<back.z&&z2>back.z))
  assert.ok(point('Hanging bell receiver').distanceTo(point(T,'rightHand'))<.001)
  at(567.994)
  assert.ok(point('Hanging bell receiver').distanceTo(initial)<.001)
  at(579)
  assert.ok(point('tom’s dining chair').distanceTo(chair)<.001)
})

scene('ashes','raise both spans for the lighterman before Tom springs up and takes Nick’s arm',(s,at,point)=>{
  const spans=s.live.getObjectByName('The road and railway lift spans')!
  const barge=s.live.getObjectByName('The Flushing scow')!
  const passage=()=>walkable(62.004,0,s.bounds,s.walls)
  assert.ok(passage()&&spans.position.y===0)
  at(805.363)
  const bow=point('A lighterman at the bow')
  assert.ok(!passage()&&Math.abs(bow.z)<4.2&&bow.y+2<spans.position.y)
  assert.equal(s.heightAt(53.5,0),spans.position.y)
  assert.ok(barge.worldToLocal(bow.clone()).distanceTo(new Vector3(0,1.156,-5.336))<1e-6)
  at(805.363,11)
  assert.ok(bow.distanceTo(point('A lighterman at the bow'))<1e-6)
  at(805.886)
  assert.ok(barge.position.z< -27&&passage()&&spans.position.y===0)
  at(811.741)
  const sitting=point(T,'hips')
  at(811.846)
  assert.ok(point(T,'hips').y>sitting.y+.206)
  at(811.965)
  assert.ok(point(T,'rightHand').distanceTo(point(N,'elbowL'))<.373)
  at(825.943)
  assert.ok(point(N).z<-4.3 && point(N).x>1)
  assert.ok(point('Clerestory coaches').x>20)
})

scene('taxi','the vendor raises the puppy before the transfer into Myrtle’s lap',(_,at,point)=>{
  at(934.226)
  const low=point('Myrtle’s puppy')
  at(937)
  assert.ok(point('Myrtle’s puppy').y>low.y+.363)
  at(950.428)
  assert.ok(point(M,'leftHand').distanceTo(point('The dog seller','rightHand'))<.146)
  at(962)
  const seated=point('Myrtle’s puppy')
  assert.ok(seated.distanceTo(point(M,'hips'))<.55)
  at(976.332)
  assert.ok(point('Myrtle’s puppy').x>seated.x+10)
})

scene('apartment','the costume, handkerchief and aftermath work on direct seeks',(s,at,point)=>{
  const muslin=s.live.getObjectByName('Myrtle in muslin')!,chiffon=s.live.getObjectByName(M)!
  assert.ok(muslin.visible&&!chiffon.visible)
  const cloth=point('Nick’s handkerchief')
  at(1012)
  assert.ok(!muslin.visible&&chiffon.visible)
  const lather=s.live.getObjectByName('McKee’s lather')
  at(1271.824)
  assert.ok(point('Nick’s handkerchief').distanceTo(point(N,'rightHand'))<.001)
  at(1288.501)
  if(lather)assert.ok(!lather.visible)
  assert.ok(point(T,'rightHand').distanceTo(point(M,'head'))<.164)
  at(1291.829)
  assert.ok(point(M,'hips').y<.76&&point(M).z<-1.44)
  at(1028.531)
  if(lather)assert.ok(lather.visible)
  at(985)
  assert.ok(cloth.distanceTo(point('Nick’s handkerchief'))<1e-6)
})

scene('singing','the singer slumps, both mascara trails following the falling head',(s,at,point)=>{
  const singer='The singer'
  const trails=s.live.getObjectsByProperty('name','A trail of mascara')
  assert.equal(trails.length,2)
  assert.ok(trails.every(t=>!t.visible))
  const standing=point(singer,'hips')
  at(1772)
  assert.ok(standing.y>point(singer,'hips').y+.33)
  for(const [i,t] of trails.entries()){
    assert.ok(t.visible&&t.scale.y>.98)
    assert.ok(t.getWorldPosition(new Vector3()).distanceTo(point(singer,i?'eyeL':'eyeR'))<.018)
  }
  at(1800.901)
  assert.ok(point('The first departing wife').y>.6&&point('The second departing wife').y>.6)
  at(1804)
  assert.ok(!s.live.getObjectByName('The first departing wife')!.visible)
  at(1758)
  assert.ok(trails.every(t=>!t.visible))
})

scene('ditch','the actual wheel shears off and the door opens only for the driver',(s,at,point)=>{
  const door=s.live.getObjectByName('Hinged coupé door')!
  const wheel=s.live.getObjectByName('Sheared wheel')!
  let triangles=0
  wheel.traverse(o=>{if(o instanceof Mesh)triangles+=o.geometry.index.count/3})
  assert.ok(triangles>2500)
  const hub=()=>s.live.getObjectByName('The wrecked coupé')!.localToWorld(new Vector3(-.76,.421,1.61))
  assert.ok(point(wheel.name).distanceTo(hub())<.001)
  const brick=s.live.getObjectByName('Struck brick')!
  at(1847.479)
  const tread=hub().add(new Vector3(.421*Math.sin(.86),0,.421*Math.cos(.86)))
  const corner=brick.getWorldPosition(new Vector3())
  assert.ok(Math.abs(tread.x-corner.x)<.03 && Math.abs(tread.y-corner.y)<.061 && Math.abs(tread.z-(corner.z-.0845))<.03)
  at(1894)
  assert.equal(door.rotation.y,0)
  assert.ok(point(wheel.name).distanceTo(hub())>.82)
  assert.ok(brick.getWorldPosition(new Vector3()).y<.1)
  at(1894.743)
  assert.ok(Math.abs(door.rotation.y)>1.2)
  at(1928,18)
  assert.ok(point(wheel.name).distanceTo(new Vector3(1.71,.107,1.13))<.001)
  at(1847)
  assert.ok(point(wheel.name).distanceTo(hub())<.001)
  assert.ok(brick.getWorldPosition(new Vector3()).equals(corner))
})

scene('ride','souvenirs pass hand to hand, the patrolman draws level and falls behind',(_,at,point)=>{
  const medal='The Montenegrin order', card='Commissioner’s white card'
  at(2248.393)
  assert.ok(point(medal).distanceTo(point(G,'leftHand'))<.001)
  at(2253)
  assert.ok(point(medal).distanceTo(point(N,'rightHand'))<.001)
  at(2308.715)
  assert.ok(point(card).distanceTo(point(G,'leftHand'))<.001)
  assert.ok(Math.abs(point('Patrol motorcycle').x)<1.1)
  at(2314.771)
  assert.ok(point('Patrol motorcycle').x<-3)
})

scene('bridal','one necklace changes hands and is fastened; the wet letter comes apart',(s,at,point)=>{
  const chain='The bridal pearls'
  const letter=s.live.getObjectByName('The wet letter')!,scraps=s.live.getObjectByName('Paper in the soap dish')!
  at(2627.523)
  assert.ok(point(chain).distanceTo(point(D,'rightHand'))<.001)
  at(2627.825)
  assert.ok(point(chain).distanceTo(point(J,'rightHand'))<.001)
  at(2632.698)
  assert.ok(letter.visible&&letter.scale.x<.37&&!scraps.visible)
  at(2638.72)
  assert.ok(!letter.visible&&scraps.visible)
  assert.ok(Math.abs(point(chain).distanceTo(point(D,'neck'))-.046)<.001)
  at(2615)
  assert.ok(letter.visible&&!scraps.visible&&letter.scale.x===1)
})

scene('tea','the same mantel clock tips, meets two hands and is set upright',(s,at,point)=>{
  const clock=s.live.getObjectByName('Ormolu and malachite mantel clock')!
  const start=clock.position.clone()
  at(2977.559)
  assert.ok(clock.rotation.z<-.51&&clock.position.z>start.z+.055)
  for(const k of [-1,1]) {
    const contact=clock.localToWorld(new Vector3(-k*.118,.144,.052))
    assert.ok(point(G,k<0?'rightHand':'leftHand').distanceTo(contact)<.036)
  }
  const catchPose=point(G,'rightHand')
  at(2977.559,17)
  assert.ok(catchPose.distanceTo(point(G,'rightHand'))<1e-6)
  at(2986)
  assert.ok(clock.position.distanceTo(start)<.001&&point(G,'hips').y<.64)
  at(2977.559)
  assert.ok(catchPose.distanceTo(point(G,'rightHand'))<1e-6)
})

scene('shirts','the cabinet opens; successive throws leave a permanent mound',(s,at,point)=>{
  const silk=s.live.getObjectsByProperty('name','English silk · monogrammed shirt')
  assert.equal(silk.length,8)
  assert.ok(silk.every(g=>!g.visible))
  at(3187)
  assert.ok(Math.abs(s.live.getObjectByName('Left cabinet doors')!.rotation.y)>1.5)
  at(3190.136)
  assert.ok(silk[0].position.y>1.63&&!silk[7].visible)
  at(3190.526)
  assert.ok(silk[0].position.y<.8&&silk[4].position.y>1.611)
  at(3199)
  assert.ok(silk.every(g=>g.visible&&g.position.x<0&&g.position.y<1.041))
  assert.ok(point(D,'head').y<1.307)
  const stack=silk.map(g=>g.position.clone())
  at(3284.927,71)
  assert.ok(stack.every((v,i)=>v.equals(silk[i].position)))
  at(3168)
  assert.ok(silk.every(g=>!g.visible))
})

scene('cody','the young oarsman changes clothes in the skiff and boards the moving yacht',(s,at,point)=>{
  const boy=s.live.getObjectByName('James Gatz')!,sailor=s.live.getObjectByName('Gatsby in yachting clothes')!
  const blade=s.live.getObjectByName('Starboard oar')!
  at(3360.802)
  const first=blade.getWorldPosition(new Vector3())
  at(3360.876)
  assert.ok(first.distanceTo(blade.getWorldPosition(new Vector3()))>5)
  at(3408.244)
  assert.ok(boy.visible&&!sailor.visible)
  const seat=point(boy.name)
  at(3420)
  assert.ok(!boy.visible&&sailor.visible&&point(sailor.name).distanceTo(seat)<.001)
  at(3420.844)
  const deck=point(sailor.name)
  at(3430)
  assert.ok(point(sailor.name).distanceTo(deck)>5&&point(sailor.name).distanceTo(point('Dan Cody'))<1.5)
  assert.ok(point('Cody’s glass').distanceTo(point('Dan Cody','rightHand'))<.001)
  assert.ok(point('Cody’s glass').distanceTo(point(sailor.name,'leftHand'))<.035)
  at(3430.189)
  assert.ok(point('Cody’s glass').distanceTo(point(sailor.name,'leftHand'))<.001)
  assert.ok(point('Cody’s glass').distanceTo(point('Dan Cody','rightHand'))<.035)
  at(3408.244)
  assert.ok(boy.visible&&!sailor.visible&&point(boy.name).distanceTo(seat)<.001)
})

scene('steps','riders leave on articulated animals before Gatsby comes out',(s,at,point)=>{
  const horse=s.live.getObjectByName('Saddled hunter 1')!,jay=s.live.getObjectByName(G)!
  at(3583.367)
  assert.ok(!jay.visible)
  assert.ok(Math.abs(horse.getObjectByName('Fore right leg')!.rotation.x)>.02)
  assert.ok(Math.abs(point(T).y-horse.position.y-1.292)<.1)
  at(3583.88)
  assert.ok(jay.visible&&!horse.visible&&horse.position.z>8)
  assert.ok(point('Gatsby’s waiting boater').distanceTo(point(G,'rightHand'))<.001)
})

scene('dance','the foxtrot keeps the partners linked and ends at supper',(_,at,point)=>{
  for(const p of [3651.056,3651.218,3651.323]){
    at(p)
    const spacing=point(G).distanceTo(point(D))
    assert.ok(spacing>.716&&spacing<.736)
    assert.ok(point(G,'rightHand').distanceTo(point(D,'leftHand'))<.019)
  }
  at(3657)
  const before=point(D,'hips').y
  at(3657.239)
  assert.ok(point(D).x< -5&&point(G).x< -5&&point(D,'hips').y<.636)
  assert.ok(before-point(D,'hips').y>.237)
})

scene('train','the purse falls before Nick bends to return it',(_,at,point)=>{
  const bag='The fallen pocketbook'
  const start=point(bag)
  at(3939)
  assert.ok(point(bag).y<.27&&point(bag).y<start.y-.334)
  at(3941.31)
  assert.ok(point(bag).distanceTo(point(N,'rightHand'))<.001)
  at(3941.719)
  assert.ok(point(bag).distanceTo(point('The woman in a shirtwaist','rightHand'))<.001)
  at(3949.339)
  assert.ok(point('Commutation ticket').distanceTo(point(N,'rightHand'))<.001)
})

scene('plaza','a real rise and landing; the match stays where Daisy throws it',(s,at,point)=>{
  at(4599)
  const seated=point(G,'hips')
  at(4604.324)
  assert.ok(point(G,'hips').y>seated.y+.559&&point(G).y>.33)
  at(4606)
  assert.ok(point(G).y<.02&&point(G).distanceTo(point(`${G} · Plaza chair`))>.863)
  const match=s.live.getObjectByName('A match on the carpet')!
  at(4679.536)
  assert.ok(match.position.distanceTo(point(D,'rightHand'))<.001)
  at(4684.218)
  const hit=match.position.clone()
  assert.ok(hit.y<.029)
  at(4798.866)
  assert.ok(match.position.equals(hit)&&!s.live.getObjectByName(G)!.visible&&!s.live.getObjectByName(D)!.visible)
  at(4443.539)
  assert.ok(point('Fallen directory').y<.032)
})

scene('accident','one physical crossing with moving lights and a lasting aftermath',(s,at,point)=>{
  const car=s.live.getObjectByName('The yellow car')!
  const light=checkLighting(s)!
  const initial=light.getWorldPosition(new Vector3())
  at(4868.829)
  const contact=point(M)
  const face=car.worldToLocal(contact.clone())
  assert.ok(Math.abs(face.x)<.923&&face.z>2.79&&face.z<2.95)
  assert.ok(light.getWorldPosition(new Vector3()).distanceTo(initial)>18)
  assert.ok(s.walls.some(([l,h,b,f])=>l<contact.x&&h>contact.x&&b<contact.z&&f>contact.z))
  at(4871.715)
  assert.ok(!car.visible&&point(M,'hips').y<.746)
  at(4880.816,24)
  assert.ok(s.live.getObjectByName('A coat against the dust')!.visible)
  assert.ok(point('Michaelis').distanceTo(point(M))<1&&point('The returning motorist').distanceTo(point(M))<1)
  at(4868)
  assert.ok(car.visible&&light.getWorldPosition(new Vector3()).equals(initial))
})

scene('crowd','Tom catches Wilson and carries him until the chair takes his weight',(s,at,point)=>{
  at(4999.891)
  const buckling=point(W,'hips')
  at(5030.338)
  assert.ok(point(W).y>.68&&point(W,'hips').y>buckling.y+.319)
  assert.ok(point(T).distanceTo(point(W))<1)
  at(5030.776)
  assert.ok(point(W,'hips').y<.78&&point(W).z< -11.87)
  at(5033.889)
  assert.ok(!s.live.getObjectByName(W)!.visible)
  at(4999.891,23.1)
  assert.ok(point(W,'hips').distanceTo(buckling)<1e-6)
})

scene('wilson','the drawer is opened and its leash physically removed',(_,at,point)=>{
  const drawer='Wilson’s drawer',leash='The silver dog leash'
  const rest=point(drawer)
  at(5604.781)
  assert.ok(point(drawer).z>rest.z+.249)
  at(5608)
  assert.ok(point(leash).distanceTo(point('Michaelis','rightHand'))<.16)
  at(5668)
  assert.ok(point(leash).distanceTo(point(drawer))>.793)
  at(5526)
  assert.ok(point(drawer).equals(rest))
})

scene('pool','pump, shoulder, float, drift and recovery use one air mattress',(s,at,point)=>{
  const raft=s.live.getObjectByName('Seamed rubber air mattress')!
  at(5716.322)
  assert.ok(raft.scale.y<.2)
  at(5716.724)
  assert.equal(raft.scale.y,1)
  at(5724.428)
  assert.ok(raft.position.y>1.32)
  assert.ok(raft.position.distanceTo(point(G,'head'))<.81)
  at(5729.531)
  assert.ok(raft.position.y<0&&point(G,'head').y<.48)
  at(5750.248)
  const start=raft.position.clone()
  at(5750.872)
  assert.ok(start.distanceTo(raft.position)>1.14&&raft.rotation.y>2)
  at(5759.774)
  assert.ok(raft.position.y>.681&&raft.position.z<-4.45)
  assert.ok(s.live.getObjectByName(W)!.visible)
  at(5750.248,31)
  assert.ok(raft.position.equals(start))
})

scene('father','Henry’s layers change by clause; the spilt milk stays on the floor',(s,at)=>{
  const names=['Henry Gatz','Henry without his ulster','Henry in shirtsleeves']
  const visible=()=>names.map(name=>s.live.getObjectByName(name)!.visible)
  at(5903.291);assert.deepEqual(visible(),[true,false,false])
  at(5903.761);assert.deepEqual(visible(),[false,true,false])
  at(5903.964);assert.ok(s.live.getObjectByName('A glass of milk')!.visible)
  at(5967.996);assert.deepEqual(visible(),[false,false,true])
  const face=s.live.getObjectByName(names[2])!.getObjectByName('Face') as SkinnedMesh
  assert.ok(face.morphTargetInfluences![face.morphTargetDictionary!.blink]>.9)
  at(5903.087);assert.deepEqual(visible(),[true,false,false])
})

scene('cemetery','canvas rolls back and Owl Eyes removes his spectacles twice',(s,at)=>{
  const cover=s.live.getObjectByName('Rain canvas over the grave')!.children[0]
  const specs=s.live.getObjectByName('Owl spectacles')
  assert.ok(cover.visible)
  at(6209.679)
  if(specs)assert.equal(specs.parent!.name,'rightHand')
  at(6214)
  assert.ok(!cover.visible)
  if(specs)assert.equal(specs.parent!.name,'head')
  at(6230.741)
  if(specs)assert.equal(specs.parent!.name,'rightHand')
  at(6198)
  assert.ok(cover.visible)
})

scene('winter','the dream party rounds the corner as one with the stretcher and the bracelet',(s,at,point)=>{
  const stretcher=s.live.getObjectByName('The dream stretcher')!
  const team=s.live.getObjectsByProperty('name','Four pallbearers')
  assert.ok(!stretcher.visible&&team.length===4)
  at(6268.796)
  const places=team.map(o=>o.getWorldPosition(new Vector3()))
  const angle=stretcher.rotation.y
  assert.ok(stretcher.visible&&point('The dangling bracelet').distanceTo(point('Woman on the stretcher','rightHand'))<.001)
  at(6268.907)
  assert.ok(angle-stretcher.rotation.y>1&&team.every((o,i)=>o.getWorldPosition(new Vector3()).distanceTo(places[i])>.9))
  at(6268.954)
  assert.ok(!stretcher.visible)
  at(6268.796,50)
  assert.ok(team.every((o,i)=>o.getWorldPosition(new Vector3()).distanceTo(places[i])<1e-6))
})
