import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { test } from 'node:test'
import * as T from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { carnival } from '../src/volumes/amontillado/carnival'
import { curio } from '../src/volumes/amontillado/curios'
import { settings } from '../src/volumes/amontillado/story'
import { volumes } from '../src/volumes/library'
import { illuminate } from '../src/world/atmosphere'
import { mountCurio } from '../src/world/curios'
import { breeze } from '../src/world/garden'
import { clearSegment, walkable } from '../src/world/movement'
import { surfaceDetail } from '../src/world/patina'
import { route } from '../src/world/routes'
import { Stage, type Point } from '../src/world/stage'
import { checkApproach } from './expansion'
import { floorPlan } from './floor-plan'
import { checkLighting } from './lighting'
import { budget } from './scene-budget'
import { arrangements, checkHorizon } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

const marks: Point[] = [
  [0,3.25],[-.375,2.451],[-.55,.085],[1.32,-.84],[-.52,0],[.52,0],[-.33,-5.78],[.33,-6.08],
  [-7.25,-2],[-5.42,-2.8],[-5.4,-1.28],[5.3,-8.25],[4.35,-6.42],[6.18,-6.42],
  [7.25,-3.95],[7.56,-2.63],[7.23,-1.22],[4.35,-2.65],
  [-11.62,-3.95],[-11.48,-2.79],[-11.4,-1.63],[19.5,-2],[20.5,-1.45],
]
const walks: [Point,Point][] = [
  [[-3.3,3.8],[-3.3,-7.45]],[[2.85,.55],[7.55,.55]],[[-10.4,5.8],[1.55,5.8]],
  [[2.65,-5.52],[7.5,-5.52]],[[19.48,-5.23],[19.48,5.84]],[[-11.4,-2.8],[-16.28,-2.8]],
  [[0,3.25],[0,-20.6]],[[6.82,3.6],[18.26,3.6]],[[6.82,-12.15],[18.26,-12.15]],
]

function solids(root: T.Group) {
  const parts: T.Mesh[] = []
  root.traverseVisible(o=>{ if (o instanceof T.Mesh && !o.material.transparent) parts.push(o) })
  return parts
}

function close(a:number,b:number,tolerance=.001) {
  assert.ok(Math.abs(a-b)<tolerance,`${a} does not match ${b} to ${tolerance}`)
}

// The common tour checks the full company and script together. Test the
// set on its own as well: the moving crowd mustn't hide a blocked path.
test('Campo at dusk · unobstructed actors, working quays and two routes over the water',async t=>{
  const {files} = localStage(t)
  const v = settings[0].find(o=>o.beat==='carnival')!
  const bound = volumes.find(o=>o.id==='amontillado')!.book.settings[0].find(o=>o.id===v.id)!
  const s = new Stage(bound)
  t.after(()=>s.dispose())
  const opening = [-.375,2.451,.083,-.08,1.375] as const
  s.view(...opening)
  carnival(s,v)
  mountCurio((s,g)=>curio(s,g,v))(s)
  breeze(s)
  illuminate(s)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  const pieces = solids(s.fixed), floor = floorPlan(s)
  const down = new T.Vector3(0,-1,0)
  const probe = (x:number,z:number,h:number) =>
    new T.Raycaster(new T.Vector3(x,h,z),down,0,2.64).intersectObjects(pieces,false)[0]

  await t.test('both opening subjects are visible and both cast onto the damp ground',()=>{
    assert.ok(!s.inside && s.music)
    const lamps = s.scene.children.filter(o=>(o instanceof T.PointLight || o instanceof T.SpotLight) && o.castShadow)
    const key = checkLighting(s)
    assert.equal(lamps.length,1)
    assert.ok(key instanceof T.SpotLight && key.name)
    const at = key.getWorldPosition(new T.Vector3())
    const cage = pieces.find(o=>o.name.startsWith('Six panes'))
    assert.ok(cage instanceof T.InstancedMesh)
    const wick = new T.Matrix4()
    cage.getMatrixAt(0,wick)
    close(at.distanceTo(new T.Vector3().setFromMatrixPosition(wick.premultiply(cage.matrixWorld))),0)
    for (const eye of [new T.Vector3(-.55,1.61,.085),new T.Vector3(1.32,1.65,-.84)]) {
      const issues: string[] = []
      // Protect both the centre mark and the closer oblique opening.
      s.view(0,3.25)
      checkEntrance(s,[eye],issues)
      s.view(...opening)
      checkEntrance(s,[eye],issues)
      assert.deepEqual(issues,[])
      assert.ok(key.shadow.getFrustum().containsPoint(eye))
      const beam = new T.Raycaster(at,eye.clone().sub(at).normalize(),key.shadow.camera.near,key.distance)
      const surface = beam.intersectObjects(pieces,false)[0]
      assert.ok(surface && surface.distance>at.distanceTo(eye) && surface.object.receiveShadow)
      close(surface.point.y,0,.034)
    }
    const issues: string[] = []
    checkApproach(s,floor,issues)
    assert.deepEqual(issues,[])
    checkHorizon(s,new Set())
    assert.ok(arrangements(s)>15)
  })

  await t.test('all performers, both bridges, theatre and garden have connected supporting floors',()=>{
    assert.ok(floor.area>800)
    const standing = (x:number,z:number)=>{
      assert.ok(walkable(x,z,s.bounds,s.walls) && floor.reaches(x,z),`unreachable ${x},${z}`)
      const y = s.heightAt(x,z)
      const ground = probe(x,z,y+2.139)
      assert.ok(ground && ground.object.receiveShadow,`no surface at ${x},${z}`)
      assert.ok(Math.abs(ground.point.y-y)<.04,`${x},${z}: ${ground.object.name} at ${ground.point.y} for walk height ${y}`)
    }
    for (const [x,z] of marks) {
      close(s.heightAt(x,z),0)
      standing(x,z)
    }
    for (const [from,to] of walks) {
      assert.ok(clearSegment(from,to,s.walls),`${from} → ${to}`)
      assert.ok(floor.reaches(...from) && floor.reaches(...to))
    }
    for (let i=0;i<24;i++) {
      const a = i*Math.PI/12
      const edge: Point = [4.35+2*Math.cos(a),-2.65+2*Math.sin(a)]
      assert.ok(clearSegment([4.35,-2.65],edge,s.walls) && floor.reaches(...edge))
    }
    for (const x of [-2,-1,0,1,2]) {
      assert.ok(clearSegment([x,3.8],[x,-7],s.walls))
      const ray = new T.Raycaster(new T.Vector3(x,2.147,3.8),new T.Vector3(0,0,-1),0,10.8)
      assert.equal(ray.intersectObjects(pieces,false).length,0,`no hat clearance at x=${x}`)
    }
    for (const [x,z] of [[-15,-2.8],[0,-11.96],[4.2,-12.4],[0,-17.9],[8.12,-2.37],[8.84,-2.37],[16.17,-8.1]]) standing(x,z)
    assert.ok(s.heightAt(8.84,-2.37)<s.heightAt(8.12,-2.37) && s.heightAt(16.17,-8.1)<-.52)
    for (const z of [3.6,-12.15]) {
      for (const x of [7.434,9.025,11.692,12.5,15.324,17.519]) standing(x,z)
      assert.ok(s.heightAt(12.5,z)>1.16)
    }
    assert.ok(!walkable(12.5,-3,s.bounds,s.walls))
    const far: Point = [20.5,-1.45]
    const back = route(s,far,s.start)
    assert.deepEqual(back.at(-1),s.start)
    assert.ok(back.length>1 && back.every((p,i)=>clearSegment(i?back[i-1]:far,p,s.walls)))
    close(probe(-6.318,-2,1.53).point.y,.94)
    close(probe(5.35,-7.281,1.53).point.y,.94)
  })

  await t.test('sett crowns break into real joints; shutter blades and bridge openings admit air',()=>{
    const cobble = pieces.find(o=>o.name.startsWith('Damp trachyte'))
    assert.ok(cobble instanceof T.InstancedMesh)
    const stone = new T.Mesh(cobble.geometry,cobble.material)
    function surface(x:number) {
      return new T.Raycaster(new T.Vector3(x,.05,0),down).intersectObject(stone,false)[0]?.point.y
    }
    assert.equal(surface(.202),undefined)
    assert.ok(surface(.12)-surface(.191)>.001)
    const shutters = pieces.filter(o=>o.name.startsWith('Louvered scuri'))
    const shutter = shutters[0]
    assert.ok(shutter instanceof T.InstancedMesh)
    const where = new T.Matrix4()
    shutter.getMatrixAt(0,where)
    where.premultiply(shutter.matrixWorld)
    const slat = (y:number)=>new T.Raycaster(new T.Vector3(0,y,.11).applyMatrix4(where),
      new T.Vector3(0,0,-1).transformDirection(where),0,.22).intersectObjects(shutters,false).length
    assert.ok(slat(.541)>0)
    assert.equal(slat(.5745),0)
    const through = (y:number)=>new T.Raycaster(new T.Vector3(12.5,y,1.36),new T.Vector3(0,0,1),0,4.67)
      .intersectObjects(pieces,false).length
    assert.ok(through(.75)>0)
    assert.equal(through(-.36),0)
  })

  await t.test('open eyes in the masks, open stone balusters and four painted vaults',()=>{
    const masks = pieces.filter(o=>o.name==='Cartapesta · volto')
    const head = masks[0]
    assert.ok(head instanceof T.InstancedMesh && head.count>=7)
    const sample = new T.Matrix4()
    head.getMatrixAt(0,sample)
    sample.premultiply(head.matrixWorld)
    const relief = (x:number,y:number)=>{
      const start = new T.Vector3(x,y,.2).applyMatrix4(sample)
      return new T.Raycaster(start,new T.Vector3(0,0,-1).transformDirection(sample),0,.32)
        .intersectObjects(masks,false)[0]?.distance
    }
    assert.equal(relief(-.033,0),undefined)
    assert.equal(relief(.033,0),undefined)
    assert.ok(relief(.061,-.021)-relief(0,-.035)>.029)
    const bars = pieces.filter(o=>o.name==='Turned balusters · open stonework')
    const rail = bars[0]
    assert.ok(rail instanceof T.InstancedMesh && rail.count>42)
    const center = (i:number)=>{
      rail.getMatrixAt(i,sample)
      return new T.Vector3(0,.32,0).applyMatrix4(sample.premultiply(rail.matrixWorld))
    }
    const hits = (point:T.Vector3)=>new T.Raycaster(point.add(new T.Vector3(0,0,.33)),
      new T.Vector3(0,0,-1),0,.66).intersectObjects(bars,false).length
    assert.ok(hits(center(0))>0)
    assert.equal(hits(center(0).lerp(center(1),.5)),0)
    const vaults = pieces.filter(m=>m.name==='Loggia · frescoed barrel vault')
    const paintings = vaults.map(m=>{
      assert.ok(m.material instanceof T.MeshStandardMaterial && m.material.map)
      return m.material.map
    })
    assert.equal(new Set(paintings).size,4)
    const crown = new T.Raycaster(new T.Vector3(0,2,-11.89),new T.Vector3(0,1,0))
    close(crown.intersectObjects(vaults,false)[0].point.y,4.723)
  })

  await t.test('the reflective channel has live, tethered traffic and wind-blown pennants',()=>{
    const mirror = s.live.getObjectByName('Long water')
    assert.ok(mirror instanceof Water && mirror.receiveShadow)
    const boat = s.live.getObjectByName('Gondola · felze and ferro')!
    const ropes = solids(s.live).filter(m=>m.name==='Mooring · three-strand painter')
    assert.equal(ropes.length,8)
    const flags = s.live.getObjectByName('Festa · fork-tailed guidons')
    assert.ok(flags instanceof T.InstancedMesh)
    const flag = new T.Matrix4()
    flags.getMatrixAt(0,flag)
    const rope = ropes[0].geometry.attributes.position
    const post = new T.Vector3().fromBufferAttribute(rope,0)
    const end = ()=>new T.Vector3().fromBufferAttribute(rope,rope.count-1)
    const local = boat.worldToLocal(end()), frame = boat.matrixWorld.clone()
    for (const t of [.53,1.71,5.644]) {
      s.tick(t-s.elapsed,v.line)
      s.scene.updateMatrixWorld()
      const moved = new T.Matrix4()
      flags.getMatrixAt(0,moved)
      assert.ok(!moved.equals(flag) && !boat.matrixWorld.equals(frame))
      close(post.distanceTo(new T.Vector3().fromBufferAttribute(rope,0)),0)
      close(boat.worldToLocal(end()).distanceTo(local),0,.0015)
      close(mirror.material.uniforms.time.value,t)
    }
  })

  await t.test('all cuts, tapered parts and watercraft keep finite normals and scanned finishes',()=>{
    const seen = new Set<T.BufferGeometry>(), scans = new Set<string>()
    const n = new T.Vector3()
    for (const root of [s.fixed,s.live]) root.traverse(o=>{
      if (!(o instanceof T.Mesh)) return
      const p = o.material, g = o.geometry
      if (p.map?.name.startsWith('amontillado/')) {
        scans.add(p.map.name)
        assert.ok(p.normalMap && p.roughnessMap && p.roughnessMap===p.aoMap)
        assert.ok(p.customProgramCacheKey().startsWith('hand-finish:'))
      }
      if (seen.has(g)) return
      seen.add(g)
      const normals = g.attributes.normal
      // The local garden sculptures carry signed 8-bit quantized normals.
      const epsilon = normals.normalized ? .027 : .00001
      for (let i=0;i<normals.count;i++) {
        if (!(Math.abs(n.fromBufferAttribute(normals,i).lengthSq()-1)<epsilon)) {
          assert.fail(`${o.name}: invalid normal at vertex ${i}`)
        }
      }
    })
    assert.equal(scans.size,8)
    for (const file of files) assert.ok(statSync(file).size>0,file)
    const cost = budget(s,false)
    assert.ok(cost.sets>6_000_000 && cost.shadow>6_000_000)
    t.diagnostic(`Campo without cast: ${floor.area} m², ${cost.total} triangles, ${cost.inView} in view`)
  })
})
