import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BufferGeometry, InstancedMesh, Mesh, PointLight, Raycaster, Vector3 } from 'three'
import { catacombs } from '../src/volumes/amontillado/catacombs'
import { settings, type Visit } from '../src/volumes/amontillado/story'
import { clearSegment, walkable } from '../src/world/movement'
import { route } from '../src/world/routes'
import { Stage, type Point } from '../src/world/stage'
import type { XYZ } from '../src/world/workshop'
import { floorPlan } from './floor-plan'
import { budget } from './scene-budget'
import { arrangements } from './set-dressing'
import { localStage } from './stage-environment'

// Inspect the permanent building without the later chain, fallen remains
// or brickwork. In particular the fourth wall must be OPEN on arrival.
async function building(v: Visit) {
  const s = new Stage({...v,async load() { throw new Error('architecture only') }})
  s.script = {cues:[],details:[],sample(line) {
    for (const detail of this.details) detail(0,line)
  }}
  if (v.beat==='trap') s.view(1.81,5.87,0,3.414)
  else if (v.venue==='crypt') s.view(.86,3.51)
  else s.view(0,v.beat==='nitre'?3.28:3.15)
  catacombs(s,v)
  await s.prepare()
  s.scene.updateMatrixWorld()
  return s
}

function probe(s: Stage) {
  const solid: Mesh[] = []
  const geometries = new Set<BufferGeometry>()
  s.fixed.traverseVisible(o=>{
    if (!(o instanceof Mesh)) return
    if (!o.material.transparent) solid.push(o)
    const g = o.geometry
    if (geometries.has(g)) return
    geometries.add(g)
    const {position:p,normal:n,uv} = g.attributes
    for (let i=0;i<p.count;i++) {
      const length = n.getX(i)**2+n.getY(i)**2+n.getZ(i)**2
      if (length>.85 && length<1.15 && Number.isFinite(p.getX(i)+p.getY(i)+p.getZ(i)+uv.getX(i)+uv.getY(i))) continue
      assert.fail(`${s.id}: degenerate surface ${o.name}, vertex ${i}`)
    }
  })
  function cast(at: XYZ, direction: XYZ, far = 6) {
    const ray = new Raycaster(new Vector3(...at),new Vector3(...direction).normalize(),.001,far)
    return ray.intersectObjects(solid,false)[0]
  }
  function clear(a: XYZ, b: XYZ) {
    const d = new Vector3(...b).sub(new Vector3(...a))
    const obstruction = cast(a,d.toArray(),d.length())
    assert.ok(!obstruction,`${s.id} ${a} → ${b}: ${obstruction?.object.name} blocks the passage`)
  }
  function deck(x: number, z: number) {
    const y = s.heightAt(x,z)
    const hit = cast([x,y+1.588,z],[0,-1,0],1.66)
    assert.ok(hit && Math.abs(hit.point.y-y)<.038,`${s.id} ${x},${z}: floor ${hit?.point.y} vs ${y}`)
    assert.ok((hit.object as Mesh).receiveShadow)
  }
  // Test the principal sky-light direction as well as the floor, wall
  // and ceiling corners from the entrances of all four floor plans.
  const [x,z] = s.start, eye: XYZ = [x,s.heightAt(x,z)+1.588,z]
  assert.ok(cast(eye,[-7,7.8,-33],36)?.object.castShadow,`${s.id} unshielded sky light`)
  for (const u of s.bounds.slice(0,2)) for (const v of s.bounds.slice(2)) {
    for (const h of [.05,1.62,3.29]) {
      const hit = cast(eye,[u-x,s.heightAt(u,v)+h-eye[1],v-z],36)
      assert.ok(hit,`${s.id} open corner towards ${u},${h},${v}`)
    }
  }
  return {cast,clear,deck}
}

type Probe = ReturnType<typeof probe>
function access(s: Stage, {deck}: Probe, targets: Point[]) {
  const plan = floorPlan(s)
  assert.ok(plan.area>130,`${s.id}: only ${plan.area} m² connected`)
  const {x,z,yaw} = s.secret!
  const front: Point = [x+1.45*Math.sin(yaw),z+1.45*Math.cos(yaw)]
  for (const goal of [front,...targets]) {
    assert.ok(walkable(...goal,s.bounds,s.walls) && plan.reaches(...goal),`${s.id} cannot reach ${goal}`)
    deck(...goal)
    for (const [from,to] of [[s.start,goal],[goal,s.start]]) {
      let previous = from
      for (const point of route(s,from,to)) {
        assert.ok(clearSegment(previous,point,s.walls))
        previous = point
      }
      assert.ok(Math.hypot(previous[0]-to[0],previous[1]-to[1])<.06,`${s.id}: short of ${to}`)
    }
  }
}

function stairs(s: Stage, q: Probe) {
  access(s,q,[[-3.164,.238],[4.67,.04],[3.692,2.2],[0,-7],[-3.643,-13.49],[0,-11.71]])
  // Actual aperture through the open leaf; the other leaf is closed.
  assert.ok(!walkable(5.17,2.2,s.bounds,s.walls))
  q.clear([3.662,1.588,1.11],[3.662,1.588,3.746])
  for (const z of [-3,-8.36]) {
    const base = z===-3?0:-1.12
    for (let i=0;i<=8;i++) {
      const t = z-.33*i
      assert.ok(Math.abs(s.heightAt(0,t)-(base-.14*i))<1e-6)
      for (const x of [-.46,.46]) q.deck(x,t)
    }
  }
  for (const x of [-1.19,0,1.19]) {
    assert.ok(clearSegment([x,-1.37],[x,-11.72],s.walls))
    const ends = [-1.37,-3,-5.64,-8.36,-11,-11.72]
    for (let i=1;i<ends.length;i++) for (const height of [.47,1.588,1.942]) {
      const at = (z: number): XYZ => [x,s.heightAt(x,z)+height,z]
      q.clear(at(ends[i-1]),at(ends[i]))
    }
  }
  const tip = q.cast([.096,2,-1.71],[0,1,0])
  assert.ok(tip.point.y>2.97 && tip.point.y<3.12)
  assert.match(tip.object.name,/Nitre/)
}

function relief(s: Stage, q: Probe) {
  access(s,q,[[5.127,-5.135],[-4.93,-5.52],[-4.931,5.31],[4.526,6.681],[0,-7.184]])
  const crown = q.cast([0,2,.24],[0,1,0])
  const haunch = q.cast([1.838,2,.24],[0,1,0])
  assert.match(crown.object.name,/voussoirs/)
  assert.ok(crown.point.y-haunch.point.y>.45)
  assert.match(q.cast([1.3,2,-.885],[0,1,0]).object.name,/Groin rib/)
  const soffit = [.22,.265,.31].map(x=>q.cast([x,2,-.974],[0,1,0]))
  assert.ok(soffit.some(hit=>hit.object instanceof Mesh && hit.object.material.name==='brick' && hit.face!.normal.y<-.8),
    'the brick faces must be visible from below, not just the mortar bed')
  const face = (y: number) => q.cast([2.614,y,1.824],[0,0,-1]).point.z
  assert.ok(face(2.558)-face(1.533)>.08,'missing cornice overhang')
  const course = (y: number) => q.cast([.764,y,8.59],[0,0,1]).point.z
  assert.ok(course(4.19*4/14)-course(4.19*4.5/14)>.014,'no recessed mortar')
  // An actual shaft through a gap, and a second ray onto the twisted bar.
  const bar = s.fixed.getObjectByName('Twisted grille standards · 2.57')
  assert.ok(bar instanceof InstancedMesh && bar.count>2)
  const a = bar.instanceMatrix.array[12], b = bar.instanceMatrix.array[28]
  const between = (a+b)/2
  q.clear([between,1.33,-8.277],[between,1.33,-9.08])
  assert.match(q.cast([a,1.33,-8.277],[0,0,-1]).object.name,/grille standards/)
  assert.ok(!walkable(between,-8.76,s.bounds,s.walls))
}

function recess(s: Stage, q: Probe) {
  access(s,q,[[0,-.855],[0,7.434],[-4.47,13.654],[5.49,14.8]])
  // An oblique view into a setback can reveal sky even if a square-on
  // ray hits the correct plane. Sample the wall camera through the corner
  // and over the spandrels; not a single ray may leave the crypt.
  const camera: XYZ = [.863,1.588,3.51]
  for (const k of [-1,1]) {
    for (const y of [.765,1.653,2.134]) {
      const corner = q.cast(camera,[k*3.25-camera[0],y-camera[1],-camera[2]])
      assert.ok(corner && corner.point.z>-.207,`sky slit at corner ${k}, height ${y}`)
    }
    for (const x of [.08,1.41,2.352,2.801]) {
      const r = 2.54+1.224*Math.sqrt(1-(x/3.3)**2)
      const shoulder = q.cast(camera,[k*x-camera[0],r-.068-camera[1],-camera[2]])
      assert.ok(shoulder && shoulder.point.y<3.89,`unsealed shoulder at ${k*x}`)
    }
  }
  for (const x of [-.231,0,.231]) {
    assert.ok(clearSegment([x,10],[x,-.948],s.walls))
    for (const y of [.469,1.588,1.958]) q.clear([x,y,9.827],[x,y,-1.075])
    const end = q.cast([x,1.132,.388],[0,0,-1])
    assert.ok(Math.abs(end.point.z+1.2192)<.001)
    assert.ok(Math.abs(q.cast([x,1,-.5],[0,1,0]).point.y-2.09)<.001)
  }
  for (const k of [-1,1]) {
    const returnStone = q.cast([0,.774,-.721],[k,0,0])
    assert.ok(Math.abs(returnStone.distance-.4572)<.006)
    assert.ok(!walkable(k*.581,-.741,s.bounds,s.walls))
    for (const x of [.658,.982,1.844]) {
      const face = q.cast([k*x,1.311,.614],[0,0,-1])
      assert.ok(face.point.z<=0 && face.point.z>-.006,`${s.id} open joint at the hand`)
    }
    const side = q.cast([0,1.216,3.639],[k,0,0])
    assert.ok(side.distance>2.938 && side.distance<3.298)
    assert.match(side.object.name,/Ossuary/)
    assert.match(q.cast([k*2.407,1.326,5.904],[0,0,1]).object.name,/Ossuary/)
  }
  assert.ok(!walkable(0,-1.32,s.bounds,s.walls))
}

test('the vaults: real approaches, dressed arches, two flights and the four-foot recess',async t=>{
  localStage(t)
  const nooks = new Set<string>(), water: number[] = []
  for (const v of settings[0].filter(v=>v.horizon==='cave')) {
    const s = await building(v)
    try {
      const cost = budget(s,false)
      assert.ok(s.inside && arrangements(s)>=8)
      const q = probe(s)
      const lights = s.scene.children.filter(o=>o instanceof PointLight)
      assert.ok(lights.length>=3 && lights.length<=4 && lights.every(o=>!o.castShadow && o.intensity>0))
      const {x,z} = s.secret!
      nooks.add(`${x},${z}`)
      const pools = s.live.getObjectsByProperty('name','Groundwater · spreading ripples')
      const drop = s.live.getObjectByName('Groundwater · falling bead')!
      const y = drop.position.y
      s.tick(.716,v.line)
      assert.notEqual(drop.position.y,y)
      if (v.beat==='nitre' || v.beat==='sign') {
        assert.ok(walkable(-.89,.531,s.bounds,s.walls))
        const support = q.cast([-1.33,1.18,.24],[0,-1,0])
        assert.ok(Math.abs(support.point.y-.9)<.006,'obstructed bottle socket')
      }
      if (v.beat==='nitre') relief(s,q)
      else if (v.beat==='sign') stairs(s,q)
      else if (v.beat==='arms') {
        access(s,q,[[0,-10.642],[-4.24,-7.43],[4.725,4.12],[-5.721,.317]])
        const crest = q.cast([0,1.588,3.15],[1.65,.082,-3.75])
        assert.ok(crest.point.z>-.599 && crest.point.z<-.412,'arms not visible from the entrance')
      } else {
        recess(s,q)
        water.push(pools.length)
        if (v.beat==='midnight') {
          const granite = q.cast([0,1,-.504],[0,0,-1]).object
          assert.ok(granite instanceof Mesh && granite.material.name==='granite')
          const colour = granite.material.color.clone()
          s.tick(0,10089.997)
          assert.ok(lights.every(o=>o.intensity===0))
          assert.ok(!colour.equals(granite.material.color))
          s.tick(0,v.line)
          assert.ok(lights.every(o=>o.intensity>0))
          assert.ok(colour.equals(granite.material.color))
        }
      }
      t.diagnostic(`${v.beat}: ${cost.sets} fixed triangles, ${cost.inView} in view`)
    } finally { s.dispose() }
  }
  assert.equal(nooks.size,6)
  assert.ok(water[0]<water[1] && water[1]<water[2])
})
