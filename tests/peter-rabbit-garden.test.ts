import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Box3, Group, Mesh, Raycaster, SkinnedMesh, Vector3, type Object3D } from 'three'
import { volumes } from '../src/volumes/library'
import { gap, gateZ } from '../src/volumes/peter-rabbit/garden/walls'
import { release } from '../src/volumes/peter-rabbit/garden/net'
import { at, scrapes } from '../src/volumes/peter-rabbit/play'
import { actorAt } from '../src/world/acting'
import { clearSegment, walkable } from '../src/world/movement'
import { buildStage } from '../src/world/production'
import { route } from '../src/world/routes'
import { localStage } from './stage-environment'

const book=volumes.find(b=>b.id==='peter-rabbit')!.book
const pt=(o:Object3D,x=0,y=0,z=0)=>o.localToWorld(new Vector3(x,y,z))
const near=(a:Vector3,b:Vector3,e=.0001)=>assert.ok(a.distanceTo(b)<e,`${a.toArray()} vs ${b.toArray()}`)

/** Always arrive in the middle of the action. A captured opening pose,
 * one-shot handoff or stale socket after reverse play won't reproduce it. */
async function page(t:TestContext, direct:number) {
  localStage(t)
  const v=book.settings[0].findLast(v=>v.line<=10000+direct)!
  const s=await buildStage(v,10000+direct)
  t.after(()=>s.dispose())
  s.scene.updateMatrixWorld(true)
  const seek=(p:number)=>{
    s.tick(0,10000+p)
    s.scene.updateMatrixWorld(true)
  }
  const find=(name:string,root:Object3D=s.live)=>{
    const obj=root.getObjectByName(name)
    assert.ok(obj,`Missing ${name} on page ${v.id}`)
    return obj
  }
  function repeat(...nodes:Object3D[]) {
    const snapshot=()=>nodes.flatMap(o=>[...o.matrixWorld.elements,+o.visible])
    const original=snapshot(), walls=s.walls.flat()
    const compare=()=>{
      const state=snapshot()
      assert.ok(original.every((n,i)=>Math.abs(n-state[i])<1e-6),`${v.id}: lost pose at ${direct}`)
      assert.deepEqual(s.walls.flat(),walls)
    }
    seek(v.line-10000)
    for (const [p] of s.script!.cues) if (p<direct) seek(p)
    seek(direct)
    compare()
    seek(s.script!.cues.at(-1)![0])
    seek(direct)
    compare()
    // A reversible snap still looks like a snap. Cross the actual word
    // boundaries and the ends of the two grip releases in both directions.
    const peter=s.live.getObjectByName('Peter'), gardener=s.live.getObjectByName('Mr. McGregor')
    const joints=peter ? ['head','gripL','gripR','soleL','soleR'].map(name=>find(name,peter)) : []
    if (gardener instanceof Group) {
      const man=actorAt(gardener)!
      joints.push(man.leftHand,man.rightHand)
    }
    const edges=s.script!.cues.map(([p])=>p)
    if (v.line===10009) edges.push(10.55)
    if (v.line===10028) edges.push(28.289)
    for (const p of edges) {
      seek(p-1e-7)
      const before=joints.map(o=>pt(o))
      seek(p+1e-7)
      joints.forEach((o,i)=>assert.ok(pt(o).distanceTo(before[i])<.0002,`${v.id}: ${o.name} snaps at ${p}`))
    }
    seek(direct)
    s.tick(3,10000+direct)
    s.scene.updateMatrixWorld(true)
    compare()
  }
  return {s,seek,find,repeat}
}

function bounds(root:Object3D) {
  const box=new Box3(), p=new Vector3()
  root.traverseVisible(o=>{
    if (!(o instanceof SkinnedMesh)) return
    for (let i=0;i<o.geometry.attributes.position.count;i++) {
      box.expandByPoint(o.getVertexPosition(i,p).applyMatrix4(o.matrixWorld))
    }
  })
  return box
}

test('Potter · a real gap under the paling, a separate route for the observer, and both crossings',async t=>{
  const {s,seek,find,repeat}=await page(t,8.86)
  const boy=find('Peter'), button=find('button',boy)
  const through=bounds(boy)
  assert.ok(through.max.y<gap && through.min.z<gateZ && through.max.z>gateZ)
  assert.ok(find('Blue jacket',boy).visible && find('Shoe L',boy).visible && find('Shoe R',boy).visible)
  const gate: Mesh[]=[]
  s.fixed.traverseVisible(o=>{ if(o instanceof Mesh && !o.material.transparent) gate.push(o) })
  const cast=(x:number,y:number)=>new Raycaster(new Vector3(x,y,gateZ-.6),new Vector3(0,0,1),0,1.2)
    .intersectObjects(gate,false).length
  assert.ok(cast(0,.49)>0 && cast(0,.348)===0 && cast(.2,1.57)===0)
  assert.ok(!walkable(0,gateZ,s.bounds,s.walls))
  let last=s.start
  for (const mark of route(s,s.start,[-9,12])) {
    assert.ok(clearSegment(last,mark,s.walls))
    last=mark
  }
  assert.ok(Math.hypot(last[0]+9,last[1]-12)<.3)
  repeat(boy,button)
  seek(8.99)
  assert.ok(bounds(boy).min.z>gateZ)
})

test('Potter · leaf, pod and radish tips meet the moving mouth, with the stems in the paws',async t=>{
  const {find,seek,repeat}=await page(t,at(9,'French'))
  const boy=find('Peter')
  repeat(find('Picked bean'),find('mouth',boy),find('head',boy))
  for (const [phrase,kind,end] of [['ate','lettuce',.26],['French','bean',.23],['ate some radishes','radish',.24]] as const) {
    seek(at(9,phrase))
    const picked=find(`Picked ${kind}`)
    assert.ok(picked.visible)
    near(pt(picked),pt(find(kind==='bean'?'gripR':'gripL',boy)))
    near(pt(picked,0,end),pt(find('mouth',boy)))
  }
  seek(10.79)
  assert.ok(!find('Picked radish').visible && !find('Picked lettuce').visible && !find('Picked bean').visible)
})

test('Potter · the planting tool stays behind, the rake goes with the gardener',async t=>{
  const {find,seek,repeat}=await page(t,12.691)
  const man=find('Mr. McGregor')
  assert.ok(man instanceof Group)
  const rake=find('Waving rake'), leftBehind=find('The abandoned dibber')
  repeat(man,rake,leftBehind,actorAt(man)!.rightHand)
  near(pt(rake),pt(actorAt(man)!.rightHand))
  const planted=pt(leftBehind), tip=pt(leftBehind,0,.45)
  seek(12.576)
  const dibber=find('Cabbage dibber')
  assert.ok(dibber.visible && !leftBehind.visible)
  near(pt(dibber),planted)
  near(pt(dibber,0,.45),tip)
  seek(12.936)
  assert.ok(!dibber.visible && leftBehind.visible && rake.visible)
  near(pt(leftBehind),planted)
  near(pt(rake),pt(actorAt(man)!.rightHand))
})

test('Potter · shoes fly from the actual sole sockets into different beds',async t=>{
  const {find,seek,repeat}=await page(t,14.612)
  const boy=find('Peter')
  repeat(boy,find('Peter’s empty shoe L'),find('Shoe R',boy))
  for(const [side,p] of [['L',at(14,'shoes')],['R',at(14,'shoe amongst')]] as const) {
    const empty=find(`Peter’s empty shoe ${side}`), shoe=find(`Shoe ${side}`,boy)
    seek(p-.00001)
    assert.ok(shoe.visible && !empty.visible)
    seek(p)
    assert.ok(!shoe.visible && empty.visible)
    near(pt(empty),pt(find(`sole${side}`,boy)))
    seek(p+.096)
    assert.ok(pt(empty).y>.3)
    seek(14.999)
    assert.ok(pt(empty).y<.08 && (side==='L'?pt(empty).z<0:pt(empty).z>2))
  }
})

test('Potter · the net catches the button, not the rabbit; the landing sieve is empty',async t=>{
  const {s,seek,find,repeat}=await page(t,16.751)
  const boy=find('Peter'), loop=find('The snag'), left=find('Peter’s empty jacket')
  const worn=find('Blue jacket',boy), sieve=find('Inverted garden sieve'), man=find('Mr. McGregor')
  const twine=find('Gooseberry net · knotted diamonds').children[0] as Mesh
  const marks=()=>twine.geometry.attributes.position.array.slice()
  const bent=marks()
  repeat(boy,loop,worn,left,find('button',boy),sieve,man)
  near(pt(loop),pt(find('button',boy)))
  assert.ok(worn.visible && !left.visible && !man.visible)
  assert.ok(pt(find('head',boy)).y<pt(find('soleL',boy)).y)
  assert.ok(s.live.children.filter(c=>c.visible && c.name==='sparrow').length===3)
  seek(15)
  assert.notDeepEqual(marks(),bent)
  seek(16.751)
  assert.deepEqual(marks(),bent)
  seek(release-.00001)
  const before=pt(loop)
  near(before,pt(find('button',boy)))
  seek(release)
  near(pt(loop),before,.002)
  assert.ok(!worn.visible && left.visible && man.visible && sieve.visible)
  near(pt(loop),pt(find('button',left)))
  seek(17.803)
  assert.ok(pt(sieve).y<.041 && pt(sieve).distanceTo(pt(boy))>1.45)
  assert.ok(s.focus.anchor===find('head',boy))
  seek(15.763)
  assert.ok(worn.visible && !left.visible && !find('Shoe L',boy).visible)
  // On the sprint back to the shed, clear the diagonal brace of the net.
  for (let p=17.825;p<17.86;p+=.001) {
    seek(p)
    const {x,z}=pt(boy)
    assert.ok(walkable(x,z,s.bounds,s.walls),`brace clips Peter at ${p}`)
  }
})

test('Potter · wet ears throw off nine drops before the first hesitant steps',async t=>{
  const {s,find,seek,repeat}=await page(t,22.893)
  const peter=find('Peter'), head=find('head',peter)
  const drops=s.live.children.filter(o=>o.name.startsWith('Drops from the water-can'))
  assert.equal(drops.length,9)
  assert.ok(drops.every(o=>o.visible))
  repeat(head,...drops)
  const start=pt(peter)
  seek(22.41)
  assert.ok(drops.every(o=>!o.visible))
  near(pt(peter),start)
  seek(at(23,'looking'))
  assert.ok(drops.every(o=>!o.visible))
  assert.ok(pt(peter).distanceTo(start)>3)
  assert.equal(s.focus.anchor,head)
})

test('Potter · the mouse shakes her head without releasing the pea',async t=>{
  const {s,find,seek,repeat}=await page(t,25.864)
  const mouse=find('mouse'), pea=find('pea',mouse), head=find('head',mouse)
  repeat(mouse,head,pea,find('Key in the lock'))
  const relative=head.worldToLocal(pt(pea))
  assert.ok(s.focus.anchor===head && pea.scale.x===1)
  seek(25.812)
  const p=pt(pea)
  seek(25.877)
  assert.ok(p.distanceTo(pt(pea))>.013)
  near(head.worldToLocal(pt(pea)),relative)
  seek(24.888)
  assert.ok(!mouse.visible && s.focus.anchor===find('head',find('Peter')))
})

test('Potter · only the end of the tail moves on the fishing cat',async t=>{
  const {find,seek,repeat}=await page(t,at(26,'tail'))
  const cat=find('cat'), tip=find('tailTip',cat), head=find('head',cat), fish=find('goldfish')
  repeat(head,tip,fish,find('Peter'))
  const on=pt(tip), stare=head.matrixWorld.clone(), swimming=pt(fish)
  seek(26.52)
  assert.ok(head.matrixWorld.equals(stare))
  assert.ok(pt(tip).distanceTo(on)>.045 && pt(fish).distanceTo(swimming)>.1)
  assert.ok(pt(fish).y<-.326)
})

test('Potter · the edge lands at the four scrapes and the paws brace on the rocking tray',async t=>{
  const {find,seek,repeat}=await page(t,27.821)
  const boy=find('Peter'), tray=find('Barrow · floor'), edge=find('Onion hoe · cutting edge')
  repeat(boy,tray,edge,find('gripL',boy))
  near(pt(find('gripL',boy)),pt(tray,-.145,.543,-.984))
  near(pt(find('gripR',boy)),pt(tray,.145,.543,-.984))
  const rocked=pt(tray)
  for (const at of scrapes) {
    seek(at+.002)
    assert.ok(Math.abs(pt(edge).y)<.003)
  }
  assert.ok(pt(tray).distanceTo(rocked)>.044)
})

test('Potter · returning to the gate barefoot, with the abandoned clothes still on the set',async t=>{
  const {find,seek,repeat}=await page(t,29.57)
  const boy=find('Peter'), jacket=find('Peter’s empty jacket')
  const through=bounds(boy)
  assert.ok(through.min.z<gateZ && through.max.z>gateZ && through.max.y<gap)
  assert.ok(!find('Blue jacket',boy).visible && jacket.visible)
  near(pt(find('button',jacket)),pt(find('The snag')))
  repeat(boy,jacket,find('Barrow · axle'))
  seek(29.943)
  assert.ok(bounds(boy).max.z<gateZ)
})

test('Potter · the scarecrow inherits both shoes and the little jacket, and acquires a robin',async t=>{
  const {s,find,seek,repeat}=await page(t,30.366)
  const man=find('Mr. McGregor'), rack=find('The garden scare-crow'), jacket=find('Peter’s empty jacket')
  assert.ok(man instanceof Group && jacket.parent===rack)
  repeat(man,rack,jacket,find('Peter’s empty shoe L'),find('robin'))
  near(pt(actorAt(man)!.leftHand),pt(rack,.383,-.11,.014),.009)
  near(pt(actorAt(man)!.rightHand),pt(rack,-.383,-.11,.014),.009)
  seek(30.921)
  for(const side of ['L','R']) assert.ok(pt(find(`Peter’s empty shoe ${side}`)).y<pt(rack).y-.49)
  near(pt(find('robin')),pt(rack,-.476,-.081,0))
  assert.equal(s.live.children.filter(o=>o.name==='blackbird').length,3)
})
