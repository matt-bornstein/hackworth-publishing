import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Group, Mesh, Raycaster, Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { cabinet, curio } from '../src/volumes/peter-pan/curios'
import { type Beat, settings } from '../src/volumes/peter-pan/story'
import { mountCurio } from '../src/world/curios'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

type P=[number,number,number]
const visits=volumes.find(v=>v.id==='peter-pan')!.book.settings.flat()
const close=(x:number,y:number,e=.001)=>assert.ok(Math.abs(x-y)<e,`${x} ≠ ${y} (within ${e})`)

// Measures in mm, in the actual tabletop frame of a turned, raised stand.
// A ray into one part must not get an accidental hit from a neighbouring
// joint, even where e.g. a rider and horse are on the same rocking shaft.
function toy(t:TestContext,beat:Beat) {
  localStage(t)
  const v=settings.flat().find(v=>v.beat===beat)!
  const s=new Stage(visits.find(w=>w.id===v.id)!)
  t.after(()=>s.dispose())
  s.hideaway(1.3,-4.1,-.7,.34)
  mountCurio((s,g)=>curio(s,g,v))(s)
  const model=s.discovery!.model, root=model.children[0] as Group
  s.scene.updateMatrixWorld()
  const inverse=root.matrixWorld.clone().invert()
  const part=(name:string)=>{
    const g=name==='case'?root:root.getObjectByName(name)
    assert.ok(g instanceof Group,`${beat} · ${name}`)
    return g
  }
  const at=(name:string,p:P=[0,0,0])=>new Vector3(...p).applyMatrix4(part(name).matrixWorld).applyMatrix4(inverse)
  const sample=(u:number)=>{
    s.tick(u*cabinet[beat][4]-s.elapsed,v.line)
    model.updateMatrixWorld()
  }
  const ray=(name:string,from:P,dir:P)=>{
    const cast=new Raycaster(new Vector3(...from).applyMatrix4(root.matrixWorld),
      new Vector3(...dir).transformDirection(root.matrixWorld))
    const hit=cast.intersectObjects(part(name).children.filter(o=>o instanceof Mesh),false)[0]
    return hit?hit.distance*1000:Infinity
  }
  const shown=(name:string,target:P)=>{
    const eye=new Vector3(0,808,1450).applyMatrix4(root.matrixWorld)
    const point=new Vector3(...target).applyMatrix4(part(name).matrixWorld)
    const hit=new Raycaster(eye,point.sub(eye).normalize()).intersectObject(model)[0]
    assert.equal(hit?.object.parent?.name,name,`${beat} · obscured from the approach by ${hit?.object.name}`)
  }
  return {part,at,sample,ray,shown}
}

test('the rose opens on nine hinges; the pinion and wheel occupy opposite halves of the same pitch',t=>{
  const {at,sample,ray}=toy(t,'flower')
  const top=at('Sepal 1',[0,162,19]).y,bud=at('Her hand to her heart').y
  sample(.54)
  for(let i=1;i<=9;i++)assert.ok(at(`Sepal ${i}`,[0,162,19]).y<top-130)
  close(at('Her hand to her heart').y-bud,86)
  const p:P=[81*Math.cos(.67),142,-81*Math.sin(.67)]
  const hits=[0,0]
  for(let j=0;j<64;j++) {
    sample(j/(64*32))
    const contact=['Growing season','Growing season · crank'].map(name=>Number.isFinite(ray(name,p,[0,-1,0])))
    assert.ok(!(contact[0] && contact[1]),`tooth collision at pitch ${j}/64`)
    contact.forEach((v,i)=>{if(v)hits[i]++})
  }
  for(const n of hits)assert.ok(n>=28 && n<=33,`pitch contact ${n}/64`)
})

test('the cab rolls without slip; the brass ferrule actually reaches the bell before it rings',t=>{
  const {part,at,sample,ray}=toy(t,'cab')
  const separation=()=>at('The short cut',[184,52,91]).distanceTo(at('A single ring',[0,-69,0]))
  for(let j=0;j<=60;j++) {
    sample(j/60)
    const x=at('The short cut').x
    for(const side of [-1,1]) {
      close(-95*part(`Rubber tyre ${side}`).rotation.z,x+161)
      close(ray('case',[x,120,89*side],[0,-1,0]),15)
    }
    assert.ok(separation()>=16-1e-6)
  }
  sample(.448)
  close(separation(),16)
  sample(.51)
  assert.ok(separation()>50)
})

test('the sum carries exactly seven beads, then the cradle; the rack remains in mesh',t=>{
  const {sample,at,part,ray}=toy(t,'accounts')
  const gear='The eighth bead · pinion'
  const zero=part(gear).rotation.z
  for(let i=0;i<=60;i++) {
    sample(i/60)
    const beads=Array.from({length:7},(_,i)=>at(`Carry ${i+1}`))
    for(let j=0;j<7;j++) {
      close(beads[j].y,195)
      if(j)assert.ok(beads[j].x-beads[j-1].x>=37.999)
    }
    const carriage=at('The eighth bead')
    close(carriage.x+124,(zero-part(gear).rotation.z)*41)
    close(carriage.distanceTo(at('Mrs Darling’s guess')),0)
  }
  sample(.35)
  close(at('Carry 7').x,205)
  close(at('The eighth bead').x,-124)
  sample(.68)
  close(at('The eighth bead').x,124)
  const hits=[0,0]
  for(let i=0;i<100;i++) {
    sample(.36+.25*i/100)
    const contact=['The eighth bead',gear].map(g=>Number.isFinite(ray(g,[0,299,-103],[0,0,-1])))
    assert.ok(!contact.every(Boolean),`rack and pinion overlap at sample ${i}`)
    contact.forEach((v,i)=>{if(v)hits[i]++})
  }
  for(const n of hits)assert.ok(n>30 && n<70,`rack contact ${n}/100`)
})

test('Nana nudges the button on the smallest boot, which falls back into line',t=>{
  const {at,sample}=toy(t,'escort')
  const button=()=>at('School boot 3',[0,51,-16])
  const tip=()=>at('The school inspector',[Math.sqrt(164**2+186**2-75**2),-75,95])
  sample(.4)
  assert.ok(button().z<at('School boot 1').z-60)
  sample(.609)
  close(button().distanceTo(tip()),14)
  sample(.8)
  close(at('School boot 3').z,at('School boot 1').z)
  assert.ok(button().distanceTo(tip())>50)
})

test('both thoughts rise clear of their drawer fronts; the return spring stays seated',t=>{
  const {at,sample,shown}=toy(t,'tidying')
  shown('A little mischief',[0,10,20])
  for(let j=0;j<80;j++) {
    sample(j/80)
    close(at('Drawer spring',[0,0,179]).z,at('Thought 0',[0,0,-98]).z)
    if(at('Thought 0').z<115)assert.ok(at('A little mischief',[39,72,0]).y<193)
  }
  sample(.664)
  shown('Washed and aired',[0,0,6])
})

test('all thirty feet unwind at constant pitch; the plummet lands on a real paving stone',t=>{
  const {part,at,sample,ray}=toy(t,'tape')
  for(let j=0;j<=60;j++) {
    sample(j/60)
    const first=at('Foot 1')
    close(first.y-at('The plummet').y,28)
    close(first.y-408,part('The measuring wheel').rotation.z*79)
    let prev=first
    for(let i=2;i<=30;i++) {
      const p=at(`Foot ${i}`)
      close(p.distanceTo(prev),10,.008)
      if(p.y>429 || p.x<78.99)close(Math.hypot(p.y-429,p.x),79)
      prev=p
    }
  }
  sample(.5)
  close(139-ray('case',[79,139,66],[0,-1,0]),at('The plummet').y)
})

test('twenty first teeth, three distinct contacts, no overbite',t=>{
  const {sample,at,ray}=toy(t,'through')
  let touching=false,count=0
  for(let j=0;j<200;j++) {
    sample(j/200)
    const gap=at('Pearls above').y-at('Pearls below').y
    assert.ok(gap>=-1e-6)
    if(!touching && gap<1e-6)count++
    touching=gap<1e-6
  }
  assert.equal(count,3)
  sample(.24)
  for(let i=0;i<10;i++) {
    const a=.249*(i-4.5),x=174*Math.sin(a),z=136*Math.cos(a)
    close(ray('Pearls above',[x,300,z],[0,1,0]),10,.03)
    close(ray('Pearls below',[x,320,z],[0,-1,0]),10,.03)
  }
})

test('the sash leaves exactly enough space to trap the trail while the star escapes',t=>{
  const {sample,at,ray}=toy(t,'severed')
  const rail=()=>at('Closing rail',[0,-12,0]).y
  sample(.08)
  assert.ok(rail()>340)
  sample(.4)
  close(rail(),178.5)
  close(200-ray('case',[0,200,0],[0,-1,0]),rail())
  close(at('The last two feet').y,176.5)
  assert.ok(at('The unencumbered star').x>225)
})

test('a crank drives the brush through two cycles with its roller in the slot throughout',t=>{
  const {sample,part,at}=toy(t,'braid')
  const name='Thirty-one rows of bristle'
  const a=part(`${name} · key`).rotation.z
  for(let i=0;i<72;i++) {
    sample(i/72)
    const pin=at(`${name} · wheel`,[99,0,26])
    close(pin.y,at(name).y)
    assert.ok(Math.abs(pin.x)<=99.001)
    close(a-part(`${name} · key`).rotation.z,2*part(`${name} · wheel`).rotation.z)
  }
})

test('the medicine leaves the wardrobe, stays upright over the arc, and reaches the washstand',t=>{
  const {sample,at}=toy(t,'bottle')
  const x='Returned to sender'
  close(at(x).x,-135)
  close(at(x).y,389)
  for(let j=0;j<40;j++) {
    sample(j/40)
    const cork=at(x,[0,234,0])
    close(cork.x,at(x).x)
    close(cork.y-at(x).y,.83*234)
  }
  sample(.56)
  close(at(x).x,155,.2)
  close(at(x).y,251,.2)
})

test('the spoon tips in full view; the brave glass takes the long way behind the screen',t=>{
  const {sample,part,ray,at}=toy(t,'first')
  const probe=(name:string)=>ray(name,[153,264,240],[0,0,-1])
  assert.ok(probe('George first')<probe('case'))
  sample(.47)
  assert.ok(at('George first').x>285)
  sample(.63)
  assert.ok(probe('George first')>probe('case') && Number.isFinite(probe('George first')))
  assert.ok(part('Michael first').rotation.z>1)
})

test('the tongue reaches the dish and the wag stops; the tear is visible past the muzzle',t=>{
  const {at,part,sample,shown}=toy(t,'bowl')
  sample(.25)
  const tongue=at('The first taste',[0,-15,15])
  assert.ok(tongue.y<130 && Math.abs(tongue.z-159)<54)
  sample(.7)
  close(part('One last wag').rotation.z,0)
  shown('A red tear',[0,-12,10])
})

test('the hoist draws the bell through the open pitcher before the wings can spread',t=>{
  const {sample,part,at,ray}=toy(t,'jug')
  close(390-ray('case',[0,390,10],[0,-1,0]),92)
  assert.ok(at('The first guest').y<240)
  for(let i=0;i<=60;i++) {
    sample(i/60)
    close(at('The jug hoist · wheel',[89,0,26]).y,at('The first guest').y+141)
    if(at('The first guest').y<292)close(part('Bell wing 1').rotation.z,0)
  }
  sample(.5)
  assert.ok(at('The first guest').y>400 && Math.abs(part('Bell wing 1').rotation.z)>.81)
})

test('the needle clears an actual opening; both cut ends of the thread stay in its eye',t=>{
  const {sample,at,ray}=toy(t,'stitch')
  close(ray('case',[11,281,0],[0,-1,0]),25)
  assert.ok(ray('case',[0,281,0],[0,-1,0])>130)
  let low=false,passes=0
  for(let i=0;i<120;i++) {
    sample(i/120)
    const eye=at('A needle for a shadow',[0,-31,3])
    close(eye.distanceTo(at('Thread from spool',[159,0,0])),0)
    close(eye.distanceTo(at('Thread from eye')),0)
    close(at('Thread from eye',[5,-100,-4]).y,253)
    const through=at('A needle for a shadow',[0,-194,0]).y<250
    if(through && !low)passes++
    low=through
  }
  assert.equal(passes,3)
})

test('the timed doors clear the shelf; then the kettle boils over',t=>{
  const {sample,part,at,ray}=toy(t,'released')
  const view=(name:string)=>ray(name,[31,357,321],[0,0,-1])
  assert.ok(view('Cuckoo door 1')<view('A furious kettle'))
  sample(.51)
  close(part('Quarter past').rotation.z,-Math.PI/2)
  assert.ok(!Number.isFinite(view('Cuckoo door 1')) && view('A furious kettle')<104)
  sample(.57)
  assert.ok(at('A short temper').y-at('A furious kettle').y>68)
})

test('both pincers close before two tugs; the plait remains attached at both ends',t=>{
  const {sample,at,shown}=toy(t,'pinch')
  let previous=0,pulls=0
  for(let j=0;j<120;j++) {
    sample(j/120)
    const knot=at('A fraying ribbon')
    close(at('The disputed lock').y,497)
    close(at('The disputed lock',[0,-222,0]).y,knot.y)
    if(knot.y>300)for(const k of [-1,1])close(at(`Pincers ${k}`,[0,130,0]).distanceTo(knot),24)
    if(knot.y>300 && previous<=300)pulls++
    previous=knot.y
  }
  assert.equal(pulls,2)
  sample(.58)
  shown('A fraying ribbon',[0,0,0])
})

test('the two paws land on the rim together; the bell swings only after contact',t=>{
  const {sample,at,part}=toy(t,'alarm')
  sample(.32)
  close(part('Dinner gong').rotation.x,0)
  for(const k of [-1,1])close(at(`Paw ${k}`,[0,169,-86]).distanceTo(at('Dinner gong',[0,-34,-5])),146)
  sample(.36)
  assert.ok(Math.abs(part('Dinner gong').rotation.x)>.1)
})

test('four shadows travel on two independent arbors, and only three silhouettes show at first',t=>{
  const {sample,at}=toy(t,'shadows')
  const shadows=()=>[1,2,3,4].map(i=>at(`Shadow ${i}`))
  close(shadows()[0].distanceTo(shadows()[3]),48)
  sample(.57)
  const points=shadows()
  for(const [i,p] of points.entries()) {
    close(Math.hypot(p.x,p.y-330),134)
    for(const q of points.slice(i+1))assert.ok(p.distanceTo(q)>120)
  }
})
