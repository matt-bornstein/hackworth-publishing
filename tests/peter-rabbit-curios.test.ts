import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  Box3, DataTexture, Group, Matrix4, Mesh, MeshStandardMaterial, Raycaster, SRGBColorSpace, Vector3,
} from 'three'
import { cabinet, curio } from '../src/volumes/peter-rabbit/curios'
import { settings, type Beat, type Visit } from '../src/volumes/peter-rabbit/story'
import tale from '../src/volumes/peter-rabbit/text.json'
import { watercolour } from '../src/volumes/peter-rabbit/watercolour'
import { mountCurio } from '../src/world/curios'
import { tableHeight } from '../src/world/curios/stands'
import { surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

type P = [number,number,number]
const close = (x: number,y: number,e = .001) => assert.ok(Math.abs(x-y)<e,`${x} ≠ ${y} within ${e}`)

test('Potter · twenty different toys, each prompted by words in its own cut',()=>{
  const visits = settings[0]
  assert.equal(visits.length,20)
  assert.deepEqual(Object.keys(cabinet),visits.map(v=>v.beat))
  const labels = new Set(), notes = new Set(), builders = new Set()
  for (const v of visits) {
    const [p,words,title,note,period,draw] = cabinet[v.beat]
    assert.ok(p>=v.start && p<v.end && words && tale[0][p-1].includes(words),v.beat)
    assert.ok(title && title!==v.title && note && period>0)
    labels.add(title.toLowerCase())
    notes.add(note.toLowerCase())
    builders.add(draw)
  }
  for (const set of [labels,notes,builders]) assert.equal(set.size,visits.length)
})

async function mount(v: Visit) {
  const s = new Stage({...v, async load() { throw new Error('Miniature only') }})
  s.hideaway(-3.2,1.41,.742,.28)
  watercolour(s)
  mountCurio((s,root)=>curio(s,root,v))(s)
  const {model,title,joke} = s.discovery!
  const [,,label,note,period] = cabinet[v.beat]
  const root = model.children[0] as Group
  assert.deepEqual([title,root.name,joke],[label,label,note])
  assert.equal(s.directions.length,0)
  assert.equal(s.ticks.length,1)
  close(model.position.y,s.secret!.y+tableHeight)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  const local = root.matrixWorld.clone().invert()
  const sample = (u: number)=>{
    s.tick(u*period-s.elapsed,v.line)
    model.updateMatrixWorld()
  }
  const link = (name: string)=>{
    const g = name==='case' ? root : root.getObjectByName(name)
    assert.ok(g instanceof Group,`${v.beat} · ${name}`)
    return g
  }
  const at = (name: string,p: P=[0,0,0]) =>
    new Vector3(...p).applyMatrix4(link(name).matrixWorld).applyMatrix4(local)
  const ray = (name: string,p: P,d: P)=>{
    const cast = new Raycaster(new Vector3(...p).applyMatrix4(root.matrixWorld),
      new Vector3(...d).transformDirection(root.matrixWorld))
    const hit = cast.intersectObjects(link(name).children.filter(o=>o instanceof Mesh),false)[0]
    return hit ? hit.distance*1000 : Infinity
  }
  const shown = (name: string,p: P=[0,0,0])=>{
    const from = new Vector3(0,808,1450).applyMatrix4(root.matrixWorld)
    const point = new Vector3(...p).applyMatrix4(link(name).matrixWorld)
    const hit = new Raycaster(from,point.sub(from).normalize()).intersectObject(model)[0]
    assert.equal(hit?.object.parent?.name,name,`${v.beat} · ${name} hidden by ${hit?.object.name}`)
  }
  return {s,root,local,sample,at,link,ray,shown}
}
type Toy = Awaited<ReturnType<typeof mount>>

// Measure the actual stand, including its overhang and lamp, in the local
// frame of the mounted press (millimetres). A box around the whole lamp
// would wrongly exclude anything travelling beneath the shade.
function survey({s,root,local,sample}: Toy) {
  const p = new Vector3(), transform = new Matrix4()
  const stem = new Box3(), shade = new Box3(), swept = new Box3()
  function vertices(o: Mesh, visit: (v: Vector3)=>void) {
    transform.multiplyMatrices(local,o.matrixWorld)
    const a = o.geometry.attributes.position
    for (let i=0; i<a.count; i++) visit(p.fromBufferAttribute(a,i).applyMatrix4(transform))
  }
  s.fixed.traverseVisible(o=>{
    if (o instanceof Mesh && !o.material.transparent) vertices(o,q=>{
      if (q.y>12) (q.y<660 ? stem : shade).expandByPoint(q)
    })
  })
  assert.ok(!stem.isEmpty() && !shade.isEmpty())
  const parts: Mesh[] = [], joints = new Set<Group>(), stocks = new Set()
  let tris = 0
  root.traverseVisible(o=>{
    if (!(o instanceof Mesh)) return
    const {geometry:g, material:m} = o
    assert.ok(o.castShadow && o.receiveShadow && g.index && o.parent instanceof Group)
    assert.ok(m instanceof MeshStandardMaterial && m.vertexColors && !m.transparent)
    assert.ok(m.map instanceof DataTexture && m.map.colorSpace===SRGBColorSpace)
    assert.ok(m.normalMap instanceof DataTexture && m.roughnessMap instanceof DataTexture && m.aoMap)
    assert.match(m.customProgramCacheKey(),/^hand-finish:watercolour:/)
    for (const key of ['position','color','uv']) assert.ok(g.attributes[key].array.every(Number.isFinite))
    for (let j=0; j<g.attributes.normal.count; j++) {
      const normal = p.fromBufferAttribute(g.attributes.normal,j)
      if (!(Math.abs(normal.lengthSq()-1)<1e-5)) assert.fail(`${o.name} · bad normal ${j}`)
    }
    tris += g.index.count/3
    stocks.add(m)
    joints.add(o.parent)
    parts.push(o)
  })
  assert.ok(stocks.size<=4 && tris>=30000 && tris<=125000,`${s.id} · ${tris} triangles`)
  const links = [...joints]
  for (const g of links) {
    const meshes = g.children.filter(o=>o instanceof Mesh)
    assert.equal(meshes.length,new Set(meshes.map(o=>o.material)).size,`unbatched ${g.name}`)
  }
  const pose = ()=>links.map(g=>g.matrix.clone())
  const initial = pose(), moved = new Set()
  const check = (saved: Matrix4[])=>links.forEach((g,i)=>{
    g.matrix.elements.forEach((x,k)=>close(x,saved[i].elements[k],.0001))
  })
  for (let j=0; j<=120; j++) {
    sample(j/120)
    links.forEach((g,i)=>{
      if (g.matrix.elements.some((x,k)=>Math.abs(x-initial[i].elements[k])>.001)) moved.add(g)
    })
    for (const o of parts) {
      if (j && o.parent===root) continue
      const floor = o.parent===root ? 0 : 60
      vertices(o,q=>{
        if (q.y<floor-.001) assert.fail(`${o.name} · below ${floor} at ${j}/120`)
        swept.expandByPoint(q)
      })
    }
  }
  close(swept.min.y,0)
  assert.ok(swept.min.x> -423.5 && swept.max.x<423.5 && swept.min.z> -366 && swept.max.z<366)
  assert.ok(!swept.intersectsBox(stem.expandByScalar(10)) && !swept.intersectsBox(shade.expandByScalar(10)))
  assert.ok(moved.size>=3,`${s.id} · ${moved.size} independently moving joints`)
  sample(1-1e-9)
  check(initial)
  sample(.381)
  const direct = pose()
  for (const u of [.89,.044,1.95,.381]) sample(u)
  check(direct)
  return {tris,draws:parts.length,links:moved.size}
}

// Check the visual joke before any caption can explain it. Probe only the
// named joint when measuring contact, but the whole toy for the sightline.
const action: Record<Beat,(toy: Toy)=>void> = {
  family({sample,ray,at,shown}) {
    sample(.46)
    for (const name of ['Flopsy','Mopsy','Cotton-tail','Peter']) assert.ok(at(name).y>302)
    close(ray('case',[-231,310,10],[0,-1,0]),249)
    close(ray('case',[0,310,10],[0,-1,0]),40)
    shown('Peter',[0,23,35])
  },
  warning({sample,ray,at,shown}) {
    sample(.04)
    assert.ok(ray('Pocket flap',[82,350,55],[0,-1,0])<70)
    sample(.36)
    assert.equal(ray('Pocket flap',[82,350,55],[0,-1,0]),Infinity)
    close(at('Pocket spring',[0,180,0]).y,at('Mischief',[0,-33,0]).y)
    shown('Mischief')
  },
  baker({sample,at,shown}) {
    for (let i=1; i<=5; i++) {
      sample((i-1+.178)/5)
      close(at(`Bun tin ${i}`).y,523)
      close(at(`Bun tin ${i}`,[42,0,0]).y,523)
      close(at(`Currant bun ${i}`).y,550)
      shown(`Currant bun ${i}`)
    }
  },
  berries({sample,at,shown}) {
    sample(0)
    close(at('Bramble 1',[63,-250,0]).distanceTo(at('Bramble 2',[-63,-250,0])),0)
    sample(.25)
    assert.ok(at('Bramble 1',[0,-250,0]).x< -250)
    shown('Bramble 2',[0,-250,0])
    sample(.75)
    assert.ok(at('Bramble 3',[0,-250,0]).x>250)
  },
  gate({sample,at,ray,shown}) {
    sample(.304)
    close(ray('case',[0,110,0],[0,1,0]),38)
    close(at('Runaway key',[0,132,0]).y,82)
    sample(.558)
    assert.ok(at('Runaway key',[0,132,0]).z>100)
    shown('Runaway key',[0,65,0])
  },
  feast({sample,at,shown}) {
    sample(.137)
    close(at('Greens').y,at('Radishes').y)
    sample(.612)
    assert.ok(at('Greens').y-at('Radishes').y>120)
    for (const pan of ['Greens','Radishes']) close(at(pan,[-116,-197,0]).y,at(pan,[116,-197,0]).y)
    shown('Last sprig',[0,117,0])
  },
  rake({sample,at,shown}) {
    sample(.256)
    const height = (i: number)=>at(`Cabbage ${i} · hand 1`,[0,119,15]).y
    assert.ok(height(1)-height(3)>100)
    sample(.48)
    assert.ok(height(3)>292)
    shown('Stop thief',[0,380,0])
  },
  shoes({sample,at,shown}) {
    sample(.189)
    assert.ok(at('Left step').y>at('Right step').y+60)
    sample(.689)
    assert.ok(at('Right step').y>at('Left step').y+60)
    shown('Potato',[0,62,0])
  },
  net({sample,at,ray,shown}) {
    sample(.182)
    close(300-ray('Gooseberry trampoline',[0,300,0],[0,-1,0]),at('First flight',[0,-.192*76,0]).y)
    assert.equal(ray('First flight',[18.7,300,18.7],[0,-1,0]),Infinity)
    sample(.5455)
    assert.ok(at('First flight').y>470)
    shown('First flight')
  },
  can({sample,at,shown}) {
    sample(.288)
    const low = at('Wet ear 1').y
    sample(.381)
    assert.ok(at('Wet ear 1').y>low+130)
    sample(.586)
    for (const k of [-1,0,1]) assert.ok(at(`Flower ${k}`).distanceTo(at(`Spray ${k}`))>100)
    shown('Flower 0')
  },
  rest({sample,at,link,shown}) {
    sample(.274001)
    assert.ok(at('Damp ear',[0,182,-7.28]).distanceTo(at('Drip 1'))<.4)
    sample(.41)
    close(link('Personal umbrella').scale.x,1)
    shown('Drip 1',[0,17,0])
  },
  door({sample,at,shown}) {
    sample(.63)
    assert.ok(at('Just in case 1',[0,174,0]).x< -170 && at('Just in case -1',[0,174,0]).x>170)
    shown('No directions',[0,-83,123])
  },
  pond({sample,at,shown}) {
    for (const k of [-1,1]) {
      sample(k<0 ? .207 : .707)
      const lip = at(`Angler ${k}`,[0,56,0]), tip = at('Only the tip',[0,-122,0])
      close(lip.distanceTo(tip),14)
      shown('Only the tip',[0,-84,0])
    }
  },
  hoe({sample,at,ray,shown}) {
    for (const [i,u] of [.112,.354,.508,.735].entries()) {
      sample(u)
      const edge = at('Hoe edge')
      close(360-ray(`Note ${i+1}`,[edge.x,360,edge.z],[0,-1,0]),edge.y)
      shown('Hoe edge',[0,19,0])
    }
  },
  dash({sample,at,shown}) {
    sample(.493)
    assert.ok(at('First across').x>230 && at('Second across').x<0)
    shown('First across')
    sample(.705)
    close(at('First across').x-at('Second across').x,89)
  },
  scarecrow({sample,at,shown}) {
    for (const k of [-1,1]) {
      sample(k<0 ? .142 : .459)
      const r = Math.hypot(78,27)/Math.hypot(1.83,1.56)
      const beak = at(`Blackbird ${k}`,[1.83*r,1.56*r,0])
      close(beak.distanceTo(at(`Breakfast bowl ${k}`,[-41,-218,0])),0)
      shown(`Blackbird ${k}`,[0,36,0])
    }
  },
  home({sample,at,link,ray}) {
    for (const t of [.11,.241,.375,.48]) {
      sample(t)
      close(-42*link('Fir wheel 1 · 1').rotation.z,at('The travelling bank').x+172)
    }
    const doorway = ()=>ray('Welcome home',[172,225,280],[0,0,-1])
    assert.equal(doorway(),Infinity)
    sample(.375)
    assert.ok(doorway()<230)
  },
  sand({sample,at,shown}) {
    sample(.028)
    const beads = ['Lost coat 1','Lost coat -1',...[1,2,3,4].map(i=>`Lost shoe ${i}`)]
    const first = beads.map(name=>at(name).x)
    sample(.831)
    beads.forEach((name,i)=>assert.ok(at(name).x-first[i]>120))
    shown('Beyond counting')
  },
  tea({sample,at,ray,shown}) {
    const tucked = ()=>ray('Tucked in',[94,340,0],[0,-1,0])
    sample(.143)
    assert.equal(tucked(),Infinity)
    shown('One tablespoon',[0,315,0])
    sample(.65)
    close(at('One tablespoon').y,at('One tablespoon',[0,318,0]).y)
    assert.ok(tucked()<120)
  },
  supper({sample,at,shown}) {
    for (let i=0; i<3; i++) {
      sample(i/3)
      const boat = `Blackberry sailor ${[1,3,2][i]}`
      close(at(boat).z,136)
      shown(boat,[-24,55,0])
    }
  },
}

test('Potter · the twenty mounted presses clear the lamp, work in close-up and rewind',async t=>{
  localStage(t)
  const costs = []
  for (const visit of settings[0]) {
    const toy = await mount(visit)
    try {
      costs.push(survey(toy))
      action[visit.beat](toy)
    } finally { toy.s.dispose() }
  }
  const range = (xs: number[])=>`${Math.min(...xs)}–${Math.max(...xs)}`
  t.diagnostic(`${range(costs.map(c=>c.tris))} triangles, ${range(costs.map(c=>c.draws))} draws, ${range(costs.map(c=>c.links))} independent moving joints`)
})
