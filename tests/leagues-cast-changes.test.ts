import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Box3, Group, Mesh, Raycaster, SkinnedMesh, Vector3, type MeshPhysicalMaterial, type Object3D } from 'three'
import type { Actor, Pose } from '../src/cast'
import { appearance, changes } from '../src/cast/leagues/company'
import { identity } from '../src/cast/leagues/watches'
import { isPortrait, portraitFor } from '../src/cast/portrait'
import { settings, type Motif, type Player } from '../src/volumes/leagues/story'
import { diving, extra, helmet, performer, roster, type Held } from '../src/volumes/leagues/wardrobe'
import { form } from '../src/volumes/leagues/yard'
import { volumes } from '../src/volumes/library'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const visits=settings.flat()
const bound=volumes.find(x=>x.id==='leagues')!.book.settings.flat()
const find=(m:Motif)=>visits.find(v=>v.motif===m)!
const set=(m:Motif)=>bound.find(v=>v.id===find(m).id)!
const point=(o:Object3D)=>o.getWorldPosition(new Vector3())
const skin=(o:Object3D,name:string)=>{
  const m=o.getObjectByName(name)
  assert.ok(m instanceof SkinnedMesh,`${o.name} · ${name}`)
  return m
}

// A small stage isolates the cast contract from the surrounding scenery.
// Exactly the same post-pose detail queue is driven before/after each seek.
async function fitting(m:Motif,people:Player[],work:(actor:(key:Player)=>Actor,seek:(p:number,pose?:Pose)=>void,s:Stage)=>void,
  held?:Held) {
  const v=find(m),s=new Stage(set(m))
  const company=new Map<Player,Group>()
  const actor=(key:Player)=>actorAt(company.get(key)!)!
  let pose:Pose='idle'
  const details:((t:number,line:number)=>void)[]=[]
  s.script={cues:[],details,sample(line){
    if(held)assert.ok(actor(people[0]).root.getObjectByName(`Nautilus · Property · ${held}`),'pose ran before fitting')
    for(const fn of details)fn(line%10000,line)
  }}
  for (const [i,key] of people.entries()) {
    company.set(key,performer(s,v,roster[key],[i*1.6,0],.272,()=>pose,
      {delay:0,suit:diving(v)&&key!=='Diver',prop:i?undefined:held}))
  }
  const seek=(p:number,posture:Pose='idle')=>{
    pose=posture
    s.tick(2.3,v.line-v.line%10000+p)
    s.scene.updateMatrixWorld(true)
  }
  try{
    await s.prepare()
    assert.equal(s.ticks.length,0,'costume escaped to the ambient clock')
    assert.equal(people.length,company.size)
    work(actor,seek,s)
  }finally{s.dispose()}
}

test('Leagues: every principal call has an appearance, with reliefs on other ships',()=>{
  const marks=new Set<string>(),roles=new Set<string>()
  let calls=0
  for(const v of visits)for(const who of v.players) {
    const id=identity(v,who), plan=changes(v,id,diving(v)&&who!=='Diver')
    const role=appearance(id,plan.from,plan.to)
    assert.ok(isPortrait(role)&&role.startsWith('leagues:'))
    if(id===who)assert.equal(portraitFor(role).name,roster[who][0])
    marks.add(who); roles.add(role); calls++
  }
  assert.equal(visits.length,263)
  assert.equal(calls,692)
  assert.equal(marks.size,27)
  assert.ok(roles.size>65)
  assert.equal(new Set((['geyser','moravian','bounty','convoy'] as const).map(m=>identity(find(m),'Watch'))).size,4)
  assert.equal(new Set((['moravian','triangle','log'] as const).map(m=>identity(find(m),'Engineer'))).size,3)
})

test('first walk: soles, copper bands, articulated fingers, screwed collar, lenses and breathing apparatus',async t=>{
  localStage(t)
  const shell=form('Test · hood with glass',helmet)
  for(const dir of [[0,0,1],[1,0,0],[-1,0,0]]) {
    const ray=new Raycaster(new Vector3(0,.025,-.015),new Vector3(...dir))
    const hits=ray.intersectObject(shell,true)
    assert.ok(hits.length&&hits.every(h=>((h.object as Mesh).material as MeshPhysicalMaterial).transparent),
      `no true pane on ${dir}`)
  }
  await fitting('boots',['Aronnax','Nemo','Conseil','Hercules','Land'],(get,seek)=>{
    const master=get('Aronnax'), first=master.root, original=skin(first,'Fabric')
    const grip=master.rightHand, helmet=first.getObjectByName('Nautilus · Copper diving hood')!
    const sole=first.getObjectByName('Nautilus · Weighted sole')!,air=first.getObjectByName('Nautilus · Rubber and copper harness')!
    const rubber=skin(first,'Change · Fabric'),gloves=skin(first,'Rubber gloves')
    const prop=grip.getObjectByName('Nautilus · Property · paper')!
    seek(10.448)
    assert.ok(original.visible&&!sole.visible&&!helmet.visible)
    seek(10.449)
    assert.ok(sole.visible&&!air.visible)
    seek(10.605)
    assert.ok(!original.visible&&rubber.parent!.visible&&!gloves.visible)
    seek(10.797)
    assert.ok(gloves.visible&&air.visible&&!helmet.visible)
    const influence=new Set<number>(gloves.geometry.attributes.skinIndex.array)
    assert.ok([...influence].filter(i=>gloves.skeleton.bones[i].name.startsWith('f')).length>=28)
    for(const posture of ['sit','kneel'] as const) {
      seek(12.6,posture)
      assert.equal(rubber.morphTargetInfluences![rubber.morphTargetDictionary![posture]],1)
    }
    seek(17.073)
    assert.ok(get('Nemo').root.getObjectByName(helmet.name)!.visible&&!helmet.visible)
    seek(17.379)
    assert.ok(helmet.visible)
    assert.ok(!get('Land').root.getObjectByName(helmet.name))
    assert.equal(helmet.parent!.name,'chest')
    assert.equal(air.parent!.name,'chest')
    assert.ok(sole.parent!.name.startsWith('foot'))
    const box=new Box3().setFromObject(sole,true)
    assert.ok(box.min.y>=-.003&&box.min.y<.014,`unplanted weight: ${box.min.y}`)
    for (const id of ['Nemo','Aronnax','Conseil','Hercules'] as const) {
      const a=get(id),hood=a.root.getObjectByName(helmet.name)!
      const eye=hood.worldToLocal(point(a.root.getObjectByName('eyeR')!))
      assert.ok(Math.hypot(eye.x,eye.y-.025)<.091&&eye.z>.019&&eye.z<.153,`${id}: eye outside hood`)
      const pack=a.root.getObjectByName(air.name)!
      assert.ok(pack.worldToLocal(point(hood)).z>.044,`${id}: tank on wrong side`)
    }
    seek(10.331)
    assert.equal(master.root,first)
    assert.equal(master.rightHand,grip)
    assert.equal(prop.parent,grip)
    assert.ok(point(prop).distanceTo(point(grip))<1e-7)
    assert.ok(original.visible&&!helmet.visible&&!air.visible&&!rubber.parent!.visible)
  },'paper')
})

test('two swimmers, three dry suits, the shoal, the airless night and the last flight seek both ways',async t=>{
  localStage(t)
  for(const [scene,who,cut,from,to] of [
    ['swimmer','Aronnax',24.733,'wet','linen'],['swimmer','Conseil',25.399,'wet','linen'],
    ['monogram','Aronnax',43.546,'linen','ordinary'],['monogram','Conseil',43.641,'linen','ordinary'],
    ['monogram','Land',43.69,'wet','ordinary'],['sharks','Nemo',25.22,'submerged','ordinary'],
    ['vermilion','Land',44.197,'ordinary','submerged'],['heat','Aronnax',82.552,'ordinary','sleeves'],
    ['delay','Aronnax',29.291,'ordinary','flight'],['noLight','Nemo',27.173,'ordinary','submerged'],
    ['notes','Aronnax',15.057,'ordinary','flight'],
  ] as const){
    await fitting(scene,[who],(get,seek)=>{
      const {root}=get(who)
      const visible=()=>{
        const clothing:SkinnedMesh[]=[]
        root.traverseVisible(o=>{if(o instanceof SkinnedMesh&&o.name.endsWith('Fabric'))clothing.push(o)})
        assert.equal(clothing.length,1,scene)
        return clothing[0]
      }
      seek(cut-.0001)
      const old=visible()
      assert.equal(root.userData.leaguesLook,from)
      const socket=point(get(who).rightHand)
      seek(cut)
      assert.equal(root.userData.leaguesLook,to)
      assert.notEqual(old.geometry,visible().geometry,scene)
      if(to==='flight')assert.ok(root.getObjectByName('Nautilus · Cap · otter'))
      seek(cut-.0001)
      assert.equal(visible(),old)
      assert.ok(point(get(who).rightHand).distanceTo(socket)<1e-7)
    })
  }
  await fitting('shallow',['Land','Conseil','Nemo','Aronnax'],(get,seek)=>{
    const hood=(key:Player)=>get(key).root.getObjectByName('Nautilus · Copper diving hood')!.visible
    seek(21)
    assert.ok(hood('Land')&&hood('Conseil')&&!hood('Nemo')&&!hood('Aronnax'))
    seek(26.4)
    assert.ok(hood('Land')&&hood('Conseil')&&hood('Nemo')&&hood('Aronnax'))
    assert.equal(get('Nemo').root.getObjectByName('Nautilus · Belt dynamo and lantern'),undefined)
  })
  await fitting('gift',['Diver','Nemo'],(get,seek)=>{
    seek(51.4)
    assert.ok(!get('Diver').root.getObjectByName('Rubber gloves'))
    assert.ok(get('Nemo').root.getObjectByName('Nautilus · Copper diving hood')!.visible)
  })
  await fitting('thanks',['Nemo'],(get,seek)=>{
    seek(54)
    const root=get('Nemo').root
    assert.ok(!root.getObjectByName('Nautilus · Copper diving hood')!.visible)
    assert.ok(root.getObjectByName('Nautilus · Rubber and copper harness')!.visible)
  })
  await fitting('loan',['Aronnax'],(get,seek)=>{
    const skinTone=(skin(get('Aronnax').root,'Face').material as MeshPhysicalMaterial).color
    seek(48.03)
    const blue=skinTone.clone()
    seek(48.99)
    assert.ok(skinTone.r>blue.r*1.7)
    seek(48.03)
    assert.ok(skinTone.equals(blue))
  })
})

test('Nemo’s eyes, Ned’s height, the second’s build and the post-pose telescope belong to the moving body',async t=>{
  localStage(t)
  await fitting('languages',['Nemo','Mate','Land','Aronnax'],(get,seek)=>{
    seek(16.5,'pull')
    const span=(key:Player)=>point(get(key).root.getObjectByName('eyeL')!).distanceTo(point(get(key).root.getObjectByName('eyeR')!))
    assert.ok(span('Nemo')>span('Land')+.005)
    const height=(key:Player)=>{
      const face=skin(get(key).root,'Face')
      face.geometry.computeBoundingBox()
      return face.geometry.boundingBox!.max.y*get(key).root.parent!.scale.y
    }
    assert.ok(height('Land')>1.83&&height('Nemo')>height('Mate')+.19)
    for(const pose of ['pull','talk','pull'] as const) {
      seek(19.336,pose)
      const a=get('Nemo'),scope=a.root.getObjectByName('Nautilus · Property · scope')!
      if(pose==='pull') {
        const end=scope.localToWorld(new Vector3(0,0,-.137))
        const distance=point(a.root.getObjectByName('eyeR')!).distanceTo(end)
        assert.ok(Math.abs(distance-.06*roster.Nemo[3])<.004,`eyepiece ${distance}`)
      }
      assert.equal(scope.parent,a.rightHand)
    }
  },'scope')
})

test('pressure dress, not the pilot or free diver, carries the breathing pack; the ice shift can be replayed',async t=>{
  localStage(t)
  await fitting('narrow',['Aronnax','Nemo'],(get,seek)=>{
    const a=get('Aronnax')
    const pack=a.root.getObjectByName('Nautilus · Rubber and copper harness')!
    const glove=skin(a.root,'Rubber gloves'), hand=a.rightHand
    for(const [p,worn] of [[17.02,true],[17.42,false],[19.12,true],[19.23,false],[19.71,true],
      [19.98,false],[17.02,true]] as const) {
      seek(p,'kneel')
      assert.equal(pack.visible,worn)
      assert.equal(glove.visible,worn)
      assert.equal(hand,a.rightHand)
    }
  })
  await fitting('patient',['Seaman'],(get,seek)=>{
    const a=get('Seaman'), linen=skin(a.root,'Nautilus · Outer dressing')
    const under=skin(a.root,'Nautilus · Cap · wrap')
    for(const [p,wrapped] of [[23,true],[23.296,false],[24.827,true],[23.4,false]] as const) {
      seek(p,'sit')
      assert.equal(linen.visible,wrapped)
      assert.ok(under.visible)
    }
  })
  await fitting('tunnel',['Pilot'],(get,seek)=>{
    seek(59,'drive')
    const a=get('Pilot')
    assert.ok(!a.root.getObjectByName('Nautilus · Rubber and copper harness'))
    const centers=point(a.leftHand).distanceTo(point(a.rightHand))
    assert.ok(Math.abs(centers-.34*roster.Pilot[3])<.002)
  })
  await fitting('summons',['Aronnax'],(get,seek)=>{
    const reader=get('Aronnax'), volume=reader.root.getObjectByName('Nautilus · Property · open')!
    for(const pose of ['read','sitTalk','read'] as const) {
      seek(22.3,pose)
      const left=volume.localToWorld(new Vector3(.12,0,0))
      assert.ok(point(reader.leftHand).distanceTo(left)<.009)
    }
  },'open')
})

test('the watch masks, slinger, ranked observer and later relief are physical fittings, not new labels',async t=>{
  localStage(t)
  for(const [m,kind,n] of [['knock','crew',8],['canoes','islander',5],['inkCloud','crew',8],['blackFlag','crew',14]] as const) {
    const s=new Stage(set(m)),v=find(m)
    const details:((t:number,line:number)=>void)[]=[]
    s.script={cues:[],details,sample(line){for(const fn of details)fn(0,line)}}
    for(let i=0;i<n;i++)extra(s,v,kind,i,0,0,'idle')
    for(const enter of s.company)enter()
    try{
      await s.prepare()
      const label=kind==='crew'?'Sailor':'Island elder'
      const actor=(j:number)=>actorAt(s.live.getObjectByName(`${label} ${j}`) as Group)!.root
      const people=Array.from({length:n},(_,i)=>actor(i+1))
      assert.equal(new Set(people.map(a=>skin(a,'Face').geometry)).size,n)
      if(m==='knock')for (const a of people)assert.ok(a.getObjectByName('Nautilus · Dark cloth of the hatch party'))
      if(m==='inkCloud')assert.match(actor(1).name,/Frenchman/)
      if(m==='blackFlag')assert.ok(!people.some(a=>a.name.includes('Frenchman')))
      if(m==='canoes') {
        const bracelet=skin(actor(2),'Nautilus · Amulet bracelet')
        assert.ok(skin(actor(3),'Glass collar · red and milk').geometry.index!.count>3200)
        s.tick(0,210043.91)
        assert.ok(bracelet.visible)
        s.scene.updateMatrixWorld(true)
        const middle=new Box3().setFromObject(bracelet,true).getCenter(new Vector3())
        assert.ok(middle.distanceTo(point(actor(2).getObjectByName('elbowL')!))<.058)
        s.tick(0,210043.92)
        assert.ok(!bracelet.visible)
        s.tick(0,210043.91)
        assert.ok(bracelet.visible)
      }
    }finally{s.dispose()}
  }
})

test('the wreck and family portrait are mounted on the actual set pieces',async t=>{
  localStage(t)
  const s=await buildStage(set('florida'))
  try{
    const deck=s.live.getObjectByName('Florida · at the wheel and rail')!
    assert.ok(!deck.visible)
    s.tick(0,170030)
    s.scene.updateMatrixWorld(true)
    assert.ok(deck.visible)
    assert.equal(deck.children.length,5)
    const helm=deck.getObjectByName('Florida · helmsman')!
    const wheel=helm.getObjectByName('Nautilus · Florida · held wheel')!
    const right=helm.getObjectByName('rightHand')!
    assert.ok(point(right).distanceTo(wheel.localToWorld(new Vector3(-.18,0,0)))<.008)
    const child=deck.getObjectByName('Nautilus · Florida · child in a striped shawl')!
    assert.ok(new Box3().setFromObject(child,true).max.y>point(child.parent!.getObjectByName('head')!).y)
    const still=point(right)
    s.tick(3,170031)
    assert.ok(point(right).distanceTo(still)<1e-8)
    s.tick(0,170026)
    assert.ok(!deck.visible)
  }finally{s.dispose()}
  const room=await buildStage(set('portrait'))
  try{
    const frame=room.fixed.getObjectByName('Nautilus · Gilt surround · family 2.616')!
    const cameos=frame.children.filter(o=>o.name.startsWith('Nautilus · Family portrait'))
    assert.equal(cameos.length,3)
    assert.equal(new Set(cameos.map(o=>o.position.x)).size,3)
    for(const face of cameos)assert.ok(face.position.z>.041)
  }finally{room.dispose()}
})
