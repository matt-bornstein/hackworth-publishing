import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Box3, Group, Mesh, PointLight, Quaternion, Raycaster, SkinnedMesh, Vector3, type Object3D } from 'three'
import { looks } from '../src/cast/peter-pan'
import { volumes } from '../src/volumes/library'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { at, phase } from '../src/volumes/peter-pan/time'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import { paragraphs } from './reading-fixture'
import { checkEntrance, localStage } from './stage-environment'

const chapter = paragraphs('peter-pan')[14]
const visits = volumes.find(v=>v.id==='peter-pan')!.book.settings[14]
const base = 150000
const word = (n:number,s:string,delay=0,occurrence=1) =>
  at(15,n,s,occurrence)+delay/(phase(15,n+1)-phase(15,n))
const rapier = 'Rio · the captain’s rapier', sword = 'Barbecue · Peter’s sword'
const dagger = 'The dagger brought aboard'

async function rehearsal(start:number,direct:number) {
  const i = Math.floor(direct)-1
  const chars = chapter.slice(0,i).join('').length+(direct%1)*chapter[i].length
  const visit = visits.find(v=>v.line===base+start)!
  const s = await buildStage(visit,base+direct,chars)
  s.scene.updateMatrixWorld()
  const d = s.script
  assert.ok(d instanceof Direction)
  const end = d.end
  const cast = s.live.children.filter((o):o is Group=>o instanceof Group && !!actorAt(o))
  function item(name:string) {
    const o = s.live.getObjectByName(name)
    assert.ok(o,`${s.id}: missing ${name}`)
    return o
  }
  function role(name:string) {
    const pivot = cast.find(o=>o.userData.person===name)
    assert.ok(pivot,`${s.id}: no ${name}`)
    const actor = actorAt(pivot)!
    const part = (id:string) => {
      const o = actor.root.getObjectByName(id)
      assert.ok(o,`${name}: no ${id}`)
      return o
    }
    const head = part('Face') as SkinnedMesh
    const joint = (id:string,x=0,y=0,z=0) => point(part(id),x,y,z)
    const mood = (id:string) => head.morphTargetInfluences![head.morphTargetDictionary![id]]
    const grip = (side:'left'|'right')=>point(actor[`${side}Hand`])
    const pulse = (i:number) => {
      assert.ok(!Array.isArray(head.material))
      return head.material.userData.pulse.value[i] as number
    }
    return {pivot,actor,head,part,joint,mood,grip,pulse}
  }
  function seek(p:number,dt=0) {
    assert.ok(p>=start && p<end)
    s.tick(dt,base+p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.label && s.focus.anchor.visible)
  }
  function capture() {
    const q = [s.exposure,...s.walls.flat()]
    const add = (o:Object3D) => q.push(...o.matrixWorld.elements,Number(o.visible))
    for(const a of cast) {
      const actor = actorAt(a)!, skin = actor.root.getObjectByName('Face') as SkinnedMesh
      add(a)
      skin.skeleton.bones.forEach(add)
      q.push(...skin.morphTargetInfluences!)
      if (!Array.isArray(skin.material) && skin.material.userData.pulse) q.push(...skin.material.userData.pulse.value)
      add(actor.leftHand)
      add(actor.rightHand)
    }
    for(const name of [rapier,sword,dagger,'The live shell','The last point of light','The engagement',
      'Shell · ember spill','Hook point','jaw','Starkey’s new charge','Slightly’s battle lantern']) {
      const o = s.live.getObjectByName(name)
      if (!o) continue
      add(o)
      if (o instanceof PointLight) q.push(o.intensity)
    }
    add(s.focus.anchor)
    assert.ok(q.every(Number.isFinite),s.id)
    return q
  }
  return {s,d,item,role,seek,capture,cast}
}
type Scene = Awaited<ReturnType<typeof rehearsal>>
type Player = ReturnType<Scene['role']>
const mm = (v:Vector3) => v.toArray().map(x=>Math.round(1000*x))
const near = (v:Vector3,w:Vector3,limit:number,message:string) => {
  const gap = v.distanceTo(w)*1000
  assert.ok(gap<limit,`${message}: ${gap.toFixed(3)}mm ${mm(v)} vs ${mm(w)}`)
}

// Infinite centre lines alone could intersect a metre beyond the point.
// Resolve the two closest *blade* stations, measured from the real grip.
function crossing(a:Object3D,b:Object3D) {
  const u = point(a,0,1).sub(point(a)), v = point(b,0,1).sub(point(b))
  const n = u.clone().cross(v), gap = point(b).sub(point(a))
  const i = gap.clone().cross(v).dot(n)/n.lengthSq()
  const j = gap.cross(u).dot(n)/n.lengthSq()
  const x = point(a,0,i), y = point(b,0,j)
  return {i,j,gap:x.distanceTo(y),angle:n.length(),x,y}
}

function fingerRadii(a: Player, blade:Object3D, side:'L'|'R') {
  const face = a.head
  const toHilt = blade.matrixWorld.clone().invert().multiply(face.matrixWorld)
  const radii = Array(5).fill(Infinity)
  const {skinIndex} = face.geometry.attributes, v = new Vector3()
  for (const i of new Set(face.geometry.index!.array)) {
    const bone = face.skeleton.bones[skinIndex.getX(i)].name
    if (!/^f[1-5][1-3]/.test(bone) || !bone.endsWith(side)) continue
    face.getVertexPosition(i,v).applyMatrix4(toHilt)
    const finger = Number(bone[1])-1
    radii[finger] = Math.min(radii[finger],Math.hypot(v.x,v.z/.84)*1000)
  }
  return radii
}

// Measure the support of the actual ground facets, including the flutes.
// A mathematical intersection of the two axes would bury both edges.
function steel(o:Object3D, station:number, normal:Vector3) {
  const edge = o.children.find(c=>c.name.includes('edge, fuller'))
  assert.ok(edge instanceof Mesh)
  const p = edge.geometry.attributes.position
  const n = normal.clone().transformDirection(edge.matrixWorld.clone().invert())
  let r = 0
  for(let i=0;i<p.count;i++) if(Math.abs(p.getY(i)-station)<.016) {
    r = Math.max(r,p.getX(i)*n.x+p.getZ(i)*n.z)
  }
  assert.ok(r>0)
  return r
}

function engagement(l:Object3D,r:Object3D) {
  const {i,j,x,y,gap,angle} = crossing(l,r)
  assert.ok(i>.112 && i<.945 && j>.062 && j<.582,`stations ${i} and ${j}`)
  assert.ok(angle>.24,`parallel blades: ${angle}`)
  const n = y.clone().sub(x).normalize()
  const air = gap-steel(l,i,n)-steel(r,j,n.negate())
  assert.ok(Math.abs(air)<.00135,`gap at ${mm(x)}: ${(air*1000).toFixed(3)}mm`)
  return y
}

function handoff(scene: Scene) {
  const {d,s,cast} = scene
  const parts = cast.filter(a=>['hook','peter','wendy'].includes(a.userData.person))
    .flatMap(a=>['hips','head','footL','footR','handL','handR'].map(name=>a.getObjectByName(name)!))
  for(const name of [sword,rapier,dagger,'The live shell','Hook point']) {
    const p = s.live.getObjectByName(name)
    if (p) parts.push(p)
  }
  const jumps = new Set<string>()
  for (const [p] of d.cues.slice(1)) {
    d.sample(base+p-1e-7)
    const old = parts.map(o=>({v:point(o),q:o.getWorldQuaternion(new Quaternion())}))
    d.sample(base+p+1e-7)
    for (const [i,o] of parts.entries()) {
      const gap = point(o).distanceTo(old[i].v)*1000
      const spin = o.getWorldQuaternion(new Quaternion()).angleTo(old[i].q)
      if (gap>1 || spin>.01) jumps.add(`${p.toFixed(5)} ${o.name} ${gap.toFixed(2)}mm ${spin.toFixed(2)}rad`)
    }
  }
  assert.deepEqual([...jumps],[],`${s.id}: jumps across a text mark`)
}

// Cast across the finished, posed layers. A skeleton target on the far
// side of the doublet or several centimetres off the surface must fail.
function coat(a: Player, at: Vector3, direction: Vector3) {
  const axis = direction.normalize()
  const layers = [a.part('Fabric'),a.part('Storm mantle')]
  const distances = [-1,1].flatMap(k=>{
    const beam = new Raycaster(at.clone().addScaledVector(axis,.117*k),axis.clone().multiplyScalar(-k),0,.234)
    return beam.intersectObjects(layers,false).map(hit=>hit.point.sub(at).dot(axis)*1000)
  })
  const nearest = Math.min(...distances)
  assert.ok(Math.abs(nearest)<2.8,`contact ${mm(at)} off the clothing by ${nearest.toFixed(2)}mm`)
}

const company = ['john','michael','tootles','nibs','slightly','curly','twin1','twin2']
function duel({d,item,seek,role}: Scene) {
  const h = role('hook'), b = role('peter'), m = role('michael')
  const l = item(rapier), r = item(sword)
  seek(71)
  near(h.joint('Hook point'),m.joint('chest',0,.171,-.143),1,'Michael’s coat')
  assert.equal(h.actor.root.name,looks.hook.role)
  assert.equal(b.actor.root.name,looks.peter.role)
  assert.ok(m.pivot.position.y>.31)
  seek(73)
  assert.ok(m.pivot.position.y===0 && m.joint('head').distanceTo(h.joint('Hook point'))>1)
  seek(word(73,'smile'))
  assert.ok(b.mood('smile')>.65)
  for (const [a,other] of [[h,b],[b,h]]) for (const eye of ['eyeL','eyeR']) {
    const gaze = a.part(eye).getWorldDirection(new Vector3())
    assert.ok(gaze.dot(other.joint('eyeL').sub(a.joint(eye)).normalize())>.96)
  }
  assert.ok(Math.abs(point(l).distanceTo(point(l.getObjectByName('tip')!))-.96)<1e-8)
  assert.ok(Math.abs(point(r).distanceTo(point(r.getObjectByName('tip')!))-.60)<1e-8)
  const marks = ['fell to','space','advantage','either blade','superb','parried','a lunge','ill stead',
    'scarcely','brilliancy','nimble','forced him back','weight','onset','Rio','turned aside','again and again','and again']
  const collisions = [...marks.map(m=>word(78,m)),...[.247,.61,1.16].map(t=>word(78,'parried',t))]
  const contacts = []
  for(const [p] of d.cues) {
    seek(p)
    near(b.grip('right'),point(r),.01,'boy’s grip')
    if (p<78.93) near(h.grip('left'),point(l),.01,'captain’s grip')
    if (!collisions.includes(p)) continue
    contacts.push(engagement(l,r))
  }
  assert.equal(contacts.length,21)
  assert.ok(contacts.some(p=>p.y>1.24) && contacts.some(p=>p.y<.917),contacts.map(mm).join('; '))
  const turns: Vector3[] = []
  for(const s of ['Rio','turned aside','again and again','and again']) {
    seek(word(78,s))
    const before = point(l,0,.96)
    const room = b.joint('head').distanceTo(before)
    assert.ok(room>.143 && room<.332,`${s}: Peter must just clear the long point: ${room}`)
    const fingers = [...fingerRadii(h,l,'L'),...fingerRadii(b,r,'R')]
    assert.ok(fingers.every((r,i)=>i<5 ? r>13 && r<15.4 : r>11 && r<13),`${s}: ${fingers}`)
    seek(word(78,s,.112))
    engagement(l,r)
    const delta = point(l,0,.96).sub(before)
    turns.push(delta)
  }
  assert.ok(turns[0].y>.064 && turns[1].z>.167 && turns[2].y<-.221 && turns[3].z<-.138,
    `expected up, aft, down, and out to the bow; got ${turns.map(mm).join('; ')}`)
  const lunge = word(78,'past')
  seek(lunge-.005)
  const rear = b.joint('footL'), lead = b.joint('footR'), shoulder = b.joint('armR')
  seek(lunge)
  near(b.joint('footL'),rear,.01,'back heel carrying the lunge')
  assert.ok(b.joint('footR').distanceTo(lead)>.17 && b.joint('armR').distanceTo(shoulder)>.09)
  assert.ok(h.joint('chest').distanceTo(point(r,0,.60))>.26)
  seek(word(78,'iron hook'))
  const head = b.joint('head'), claw = h.joint('Hook point')
  assert.ok(h.pulse(0)>.9)
  seek(word(78,'doubled'))
  const over = h.joint('Hook point'), underneath = b.joint('head')
  assert.ok(head.y-underneath.y>.23 && over.y-underneath.y>.23)
  assert.ok(Math.hypot(underneath.x-over.x,underneath.z-over.z)<.13)
  seek(78.78)
  assert.ok(h.joint('Hook point').z<claw.z-.43)
  seek(word(78,'pierced'))
  coat(h,point(r,0,.6),point(r,0,1).sub(point(r)))
  near(point(r,0,.6),h.joint('chest'),255,'riposte to the ribs')
  seek(word(78,'sword fell',-.21))
  assert.ok(point(l).y>.52 && point(l).y<.97 && h.grip('left').distanceTo(point(l))>.136)
  seek(word(78,'sword fell'))
  assert.ok(point(l).y<.072)
  seek(word(78,'sword fell',.089))
  assert.ok(point(l).y>.099)
  seek(78.999)
  const under = new Raycaster(point(l,0,.582).add(vec(0,-.03,0)),vec(0,1,0),0,.1)
  const sole = under.intersectObject(b.part('Jewels'),false)[0]
  assert.ok(sole && Math.abs(sole.distance-.032)<.004,'front shoe does not pin the steel')
  assert.ok(h.pulse(0)<.1 && h.grip('left').distanceTo(point(l))>.86)
}

function mercy({seek,role,item}: Scene) {
  const h = role('hook'), b = role('peter')
  const l = item(rapier), r = item(sword)
  seek(79)
  const floor = point(l), foot = b.joint('footR')
  const ring = company.map(name=>point(role(name).pivot))
  assert.ok(new Box3().setFromObject(l,true).min.y<.002)
  seek(79.084)
  assert.ok(ring.every((v,i)=>v.length()>point(role(company[i]).pivot).length()+.099))
  seek(79.33)
  assert.ok(foot.distanceTo(b.joint('footR'))>.328)
  for(const delay of [-.09,-.03,0]) {
    seek(word(79,'Hook did so',delay))
    near(floor,point(l),.1,'the blade must wait for the hand')
    near(floor,h.grip('left'),.5,'Hook’s fingers inside the bow')
  }
  for (const delay of [.031,.117,.21,.42,.67,.984,1.43,2.97]) {
    seek(word(79,'Hook did so',delay))
    near(h.grip('left'),point(l),.01,'shaft lifts with the hand')
    assert.ok(new Box3().setFromObject(l,true).min.y>-.002)
  }
  seek(word(82,'broken out'))
  assert.ok(b.joint('footR').y>.52)
  seek(word(85,'human flail'))
  const start = point(l,0,.96)
  seek(85.184)
  assert.ok(point(l,0,.96).distanceTo(start)>1.55)
  assert.ok(b.joint('hips').y>2)
  for (const p of [word(85,'again'),word(85,'again',0,2),word(85,'pricked')]) {
    seek(p)
    coat(h,point(r,0,.6),point(r,0,1).sub(point(r)))
  }
  for(const dt of [0,.247,.61,1.16]) {
    seek(word(85,'darted in',dt))
    engagement(l,r)
  }
}

function shell({seek,role,item}: Scene) {
  const h = role('hook'), b = role('peter'), orb = item('The live shell')
  const hot = item('The last point of light')
  const lamp = item('Shell · ember spill')
  assert.ok(lamp instanceof PointLight)
  seek(86)
  near(point(orb),vec(3,.948,10.972),.1,'charge shelf')
  assert.ok(!hot.visible && !lamp.intensity)
  seek(word(87,'fired it'))
  near(h.joint('Hook point'),point(hot),.6,'flash on the iron')
  assert.ok(lamp.intensity>0)
  const first = point(orb).distanceTo(point(hot))
  for (const o of [item(rapier),item(sword)]) {
    const box = new Box3().setFromObject(o,true)
    assert.ok(box.min.y>-.001 && box.max.y<.15)
  }
  for(const p of [word(89,'true form'),89.766,89.82,89.946,word(90,'issued'),word(90,'shell'),
    word(90,'hands'),word(90,'flung')]) {
    seek(p)
    assert.ok(hot.visible && lamp.intensity>.5 && point(orb).distanceTo(point(hot))<first)
    for (const side of ['left','right'] as const) {
      near(b.grip(side),point(orb,side==='left' ? .104 : -.104,-.031),1,'both hands at shell')
    }
  }
  seek(90.831)
  assert.ok(point(orb).x>5.65 && point(orb).y>1.35)
  seek(90.883)
  assert.ok(b.grip('right').distanceTo(point(orb))>1 && lamp.intensity>.5)
  seek(90.996)
  assert.ok(!orb.visible && !hot.visible && !lamp.intensity && point(orb).y< -1.65)
  assert.ok(item('Shell · one splash and no report').visible)
}

function farewell({seek,role,item}: Scene) {
  const h = role('hook'), b = role('peter')
  const knife = item(dagger), jaw = item('jaw')
  seek(word(91,'striking up'))
  assert.ok(company.every(name=>role(name).pivot.position.y>1))
  const first = point(jaw)
  seek(word(94,'waiting'))
  assert.ok(first.distanceTo(point(jaw))>10 && point(jaw).x< -6)
  for (const p of [94.33,94.86,95.21,95.724,word(95,'kick'),97.042]) {
    seek(p)
    near(h.joint('footL',0,-.087,.11),vec(-5.691,1.02,1.153),1,'port rail')
    near(b.grip('right'),point(knife),.01,'raised dagger')
  }
  seek(word(95,'kick'))
  const sole = b.joint('footR',0,-.079,.114)
  coat(h,sole,vec(-1,0,0))
  assert.ok(point(knife,0,.29).distanceTo(sole)>.72)
  seek(word(97,'Bad form'))
  assert.ok(h.mood('smile')>.42)
  seek(word(97,'went content'))
  const boots = h.joint('footR',0,-.087).lerp(h.joint('footL',0,-.087),.5)
  near(boots,point(jaw),22,'the waiting jaw at the waterline')
  assert.ok(item('A last circle off the port rail').visible)
  seek(98.98)
  assert.ok(!h.pivot.visible && point(knife).y<.025 && b.grip('right').distanceTo(point(knife))>.5)
}

function bunks({seek,role,item,s}: Scene) {
  const w = role('wendy'), b = role('peter')
  seek(word(99,'nurse',1.1))
  const basket = item('Starkey’s new charge')
  assert.ok(point(basket).x>20 && point(role('smee').pivot).x>20)
  assert.equal(role('starkey').actor.root.name,looks.starkeyBare.role)
  near(role('starkey').grip('left'),point(basket,0,-.081,-.144),33,'cradle in Starkey’s arms')
  seek(word(100,'glistening'))
  assert.ok(w.pulse(3)>.68)
  seek(word(100,'his watch'))
  const finger = w.joint('f23R'), axis = finger.clone().sub(w.joint('f22R')).normalize()
  const watch = item('Half-past one · watch on a nail')
  const hit = new Raycaster(finger,axis,.001,.55).intersectObject(watch,true)[0]
  assert.ok(hit && hit.distance>.04,'pointing hand missed the dial')
  near(hit.point,point(watch,0,-.028,.012),17,'minute hand')
  seek(word(100,'hanging'))
  for (const name of company) assert.ok(role(name).pivot.position.z>9.65)
  seek(101.488)
  const berths = new Set<string>()
  for (const name of company) {
    const player = role(name), head = player.joint('head')
    const [x,y,z] = [head.x<0?-2.14:2.14,head.y>1.45?1.48:.46,head.z< -11.5?-12.45:-10.05]
    near(head,vec(x,y+.186,z-.756),125,`${name}: temple on bolster`)
    assert.ok(player.mood('blink')>.98)
    berths.add(`${x}/${y}/${z}`)
  }
  assert.equal(berths.size,8)
  assert.ok(b.pivot.position.z>0 && b.joint('head').y>1.01)
  seek(word(101,'Long Tom'))
  near(b.joint('head'),vec(-4.412,.11,-.31),30,'sleeping beside the gun')
  assert.ok(s.fixed.getObjectByName('Long Tom · run out to port'))
  seek(word(101,'sleep for'))
  assert.ok(b.mood('grief')>.82 && b.mood('blink')>.999 && b.pulse(3)>.91)
  for (const p of [word(101,'held him'),101.973,101.999]) {
    seek(p)
    const behind = b.joint('head',.061,-.073,-.086), over = b.joint('chest',.108,.082,.121)
    near(w.grip('left'),behind,1,'Wendy cups his head')
    near(w.grip('right'),over,1,'Wendy gathers him in')
    assert.ok(b.joint('head').y>.28 && b.mood('blink')>.999)
  }
}

const visitsToTest = [
  [71,word(78,'turned aside'),duel],
  [79,word(79,'Hook did so'),mercy],
  [86,word(90,'shell'),shell],
  [91,word(95,'kick'),farewell],
  [99,word(101,'held him'),bunks],
] as const
test('Barrie XV · duel, mercy, shell, farewell and bunks on the fitted company',async t=>{
  localStage(t)
  for (const [start,p,check] of visitsToTest) await t.test(check.name,async ()=>{
    const stage = await rehearsal(start,p)
    try {
      const {s,seek,capture,d,cast} = stage
      const direct = capture()
      seek(p,3)
      assert.deepEqual(capture(),direct)
      seek(start)
      const issues:string[] = []
      checkEntrance(s,cast.map(a=>point(a.getObjectByName('eyeL')!)),issues)
      assert.deepEqual(issues,[])
      handoff(stage)
      check(stage)
      seek(d.end-.0001)
      seek(p)
      assert.deepEqual(capture(),direct)
      seek(d.start)
      for (const [q] of d.cues) if (q<p) seek(q)
      seek(p)
      assert.deepEqual(capture(),direct)
    } finally { stage.s.dispose() }
  })
})
