import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import * as T from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { lagoon, lagoonGround, seaLevel } from '../src/volumes/peter-pan/lagoon'
import { float } from '../src/volumes/peter-pan/oars/company'
import { dinghy } from '../src/volumes/peter-pan/oars/dinghy'
import { settings, type Beat } from '../src/volumes/peter-pan/story'
import { nest } from '../src/volumes/peter-pan/tides/nest'
import { at, phase } from '../src/volumes/peter-pan/time'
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
import { checkHorizon } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

const visits = settings.flat().filter(v => v.venue === 'lagoon')
const close = (a: number, b: number, tolerance = 1e-8) =>
  assert.ok(Math.abs(a-b) < tolerance, `expected ${a} to be within ${tolerance} of ${b}`)

// Clear the cast for the sounding lines: otherwise a scout on the rock or
// a boat in the fairway can be mistaken for part of the ground. Use the
// real visit, stock, light, batching and first sample at the requested word.
async function set(t: TestContext, beat: Beat, p?: number) {
  localStage(t)
  const v = visits.find(visit => visit.beat === beat)!
  const s = new Stage({ ...v, async load() { throw new Error('Scenery rehearsal only') } })
  t.after(() => s.dispose())
  const base = 10000*v.chapter
  s.script = {
    cues:[], details:[],
    sample(line) {
      const clock = phase(v.chapter,line-base)
      for (const fit of this.details) fit(clock,line)
    },
  }
  const marks = lagoon(s,v)
  // Exercise the real plinth and lamp. The full production tour adds the
  // miniature, individual guide and cast at each of the twenty entrances.
  mountCurio(() => ({ title:v.title, joke:v.beat }))(s)
  breeze(s)
  illuminate(s)
  await s.prepare(base+(p ?? v.start))
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  const seek = (p: number, dt = 0) => {
    s.tick(dt,base+p)
    s.scene.updateMatrixWorld()
  }
  return { s, v, seek, ...marks }
}

function checkRelief(s: Stage) {
  const point = new T.Vector3(), transform = new T.Matrix4()
  const tested = new Set<T.BufferGeometry>()
  s.fixed.traverseVisible(o => {
    if (!(o instanceof T.Mesh)) return
    const { position, normal } = o.geometry.attributes
    if (!tested.has(o.geometry)) {
      tested.add(o.geometry)
      for (let i = 0; i < normal.count; i++) {
        if (!(Math.abs(point.fromBufferAttribute(normal,i).lengthSq()-1) < 1e-5)) {
          assert.fail(`bad normal in ${o.name}, vertex ${i}`)
        }
      }
    }
    // A branch or coral frond can cross the path well outside the base
    // of its parent. Check the real scales and rotation of every instance.
    for (let j = 0; j < (o instanceof T.InstancedMesh ? o.count : 1); j++) {
      if (o instanceof T.InstancedMesh) {
        o.getMatrixAt(j,transform)
        transform.premultiply(o.matrixWorld)
      } else transform.copy(o.matrixWorld)
      for (let i = 0; i < position.count; i++) {
        const { x,y,z } = point.fromBufferAttribute(position,i).applyMatrix4(transform)
        if (y < -.7 || y > 3 || !walkable(x,z,s.bounds,s.walls)) continue
        const h = y-s.heightAt(x,z)
        if (h > .21 && h < 1.95) assert.fail(`${o.name} blocks ${point.toArray()}`)
      }
    }
  })
}

test('Lagoon: the flood does not start in Wendy’s story or reset at a cut', () => {
  let level = -.4
  for (const v of visits) {
    close(seaLevel(v,v.start),level)
    for (let p = v.start; p <= v.end; p += .125) {
      const y = seaLevel(v,p)
      if (v.chapter === 7 || v.chapter === 8 && p <= 137) close(y,-.4)
      assert.ok(y >= level, `${v.chapter}:${p} ran backwards`)
      level = y
    }
  }
  close(level,.29)
  const tide = visits.find(v => v.beat === 'tide')!
  const alone = visits.find(v => v.beat === 'alone')!
  const paper = visits.find(v => v.beat === 'paper')!
  const lip = lagoonGround(2.35,0)
  assert.ok(seaLevel(tide,140) < lip && seaLevel(alone,162) > lip)
  assert.ok(seaLevel(paper,2) < 0 && seaLevel(paper,at(9,2,'nibbling')) > 0)
  close(lagoonGround(0,0),0)
  for (const side of [-1,1]) {
    close(lagoonGround(side*2.8,0),-.4)
    for (let x = 3.35; x <= (side < 0 ? 20 : 9.2); x += .15) {
      for (const z of [-2,-1,0,1,2]) assert.ok(lagoonGround(side*x,z) < -2.31)
    }
  }
})

test('Lagoon: the beach, both reef shoulders and three vaults have real return paths', async t => {
  const { s, ground } = await set(t,'tide',153.74)
  const floor = floorPlan(s)
  assert.ok(floor.area > 460)
  const issues: string[] = []
  checkEntrance(s,[new T.Vector3(0,.63,0)],issues)
  checkApproach(s,floor,issues)
  assert.deepEqual(issues,[])
  checkHorizon(s,new Set())
  const lamp = checkLighting(s)
  assert.ok(lamp instanceof T.SpotLight && lamp.name.includes('moonflower'))
  const cost = budget(s,false)
  t.diagnostic(`Walkable ${floor.area} m²; ${cost.sets} fixed triangles, ${cost.inView} in view before cast`)
  checkRelief(s)
  const fixed: T.Mesh[] = []
  s.fixed.traverseVisible(o => { if (o instanceof T.Mesh) fixed.push(o) })
  const land = fixed.filter(o => ['Marooners’ Rock','Lagoon · rippled sand','Lagoon · rock pools'].includes(o.name))
  assert.equal(land.length,3)
  for (const piece of land) {
    assert.ok(piece.castShadow && piece.receiveShadow)
    assert.ok(piece.material instanceof T.MeshStandardMaterial && piece.material.normalMap)
  }
  const eye = new T.Vector3(0,1.28,0)
  const beam = new T.Raycaster(lamp.position,eye.clone().sub(lamp.position).normalize(),lamp.shadow.camera.near,lamp.distance)
  const hit = beam.intersectObjects(fixed,false)[0]
  assert.ok(hit.object.receiveShadow && hit.distance > lamp.position.distanceTo(eye))
  assert.ok(lamp.shadow.getFrustum().containsPoint(eye))
  const front: Point = [-8.4,10.25]
  const points: Point[] = [s.start,[0,0],[-2.7,0],[2.7,0],[0,3.6],[0,-3.6],[-5.04,2.56],[6.2,2.56],
    [11.8,.5],[10.8,.5],[-4.66,7.7],[4.38,7.88],[-6,-11.5],[0,-11.5],[6,-11.5],front]
  for (const [x,z] of points) {
    assert.ok(floor.reaches(x,z) && walkable(x,z,s.bounds,s.walls),`${x},${z} out of reach`)
    const ray = new T.Raycaster(new T.Vector3(x,ground(x,z)+.15,z),new T.Vector3(0,-1,0),0,.31)
    close(ray.intersectObjects(land,false)[0].distance,.15,.018)
    let from: Point = [x,z]
    for (const to of route(s,from,[0,0])) {
      assert.ok(clearSegment(from,to,s.walls))
      from = to
    }
    assert.deepEqual(from,[0,0])
  }
  // The eye stays above the highest waves even in the deepest wade.
  for (let x = -14; x <= 14; x += .1) for (let z = -13; z <= 13; z += .1) {
    if (walkable(x,z,s.bounds,s.walls)) assert.ok(ground(x,z)+1.588 > .29+.32)
  }
  const { x,y,z } = s.secret!
  for (const a of [-.4,.4]) for (const b of [-.34,.34]) close(ground(x+a,z+b),y)
  close(ground(...front),y)
  assert.ok(y > .29 && Math.hypot(x-s.start[0],z-s.start[1]) > 2.72)
})

test('Lagoon: waves, shadows, wet slate, leaves and spray share the tide on a seek', async t => {
  const { s, v, sea, splash, wake, seek } = await set(t,'tide',152.25)
  assert.ok(sea instanceof Water && sea.receiveShadow && sea.material.transparent && sea.material.lights)
  const { uniforms:u, vertexShader, fragmentShader } = sea.material
  const { position,sounding } = sea.geometry.attributes
  for (let i = 0; i < position.count; i += 659) {
    close(sounding.getX(i),lagoonGround(position.getX(i),-position.getY(i)),.00002)
  }
  assert.ok(s.reflections.has(u.mirrorSampler.value))
  assert.equal(u.sunDirection.value,s.sun)
  assert.match(vertexShader,/worldPosition\.y \+= sea\.x;[\s\S]*#include <shadowmap_vertex>/)
  assert.match(fragmentShader,/getShadow\(directionalShadowMap/)
  assert.match(fragmentShader,/getShadow\(spotShadowMap/)
  assert.match(fragmentShader,/texture2D\(mirrorSampler/)
  const surface = s.fixed.getObjectByName('Marooners’ Rock') as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>
  const shader = { ...T.ShaderLib.physical, uniforms:{} } as T.WebGLProgramParametersWithUniforms
  surface.material.onBeforeCompile(shader,{} as T.WebGLRenderer)
  assert.equal(shader.uniforms.seaHeight,u.seaHeight)
  assert.equal(shader.uniforms.time,u.time)
  assert.ok(shader.uniforms.etchMap.value && shader.uniforms.panFinish.value)
  assert.match(shader.fragmentShader,/waterline = seaHeight \+ swell/)
  const kelp = s.live.getObjectByName('Lagoon · unfolding sea lettuce') as T.Mesh
  const tip = () => kelp.getVertexPosition(31*7+3,new T.Vector3())
  const initial = tip()
  const time = u.time.value
  close(sea.position.y,seaLevel(v,152.25))
  const hit = splash(), wash = wake()
  s.script!.details.push((_t,line) => {
    const p = line-80000
    hit(3.4,.5,p-152)
    wash(-5.2,0,Math.PI/2,p<152.75 ? .9 : 0,2.6)
  })
  const seaFoam = s.live.getObjectByName('Lagoon · wash at the waterline')!
  const [impact,trail] = seaFoam.children.slice(-2)
  const drops = impact.children.find(o => o instanceof T.InstancedMesh)!
  seek(152.25,13)
  assert.ok(impact.visible && trail.visible && drops.count > 30)
  const jet = new T.Matrix4()
  drops.getMatrixAt(0,jet)
  close(impact.getWorldPosition(new T.Vector3()).y,sea.position.y)
  close(trail.getWorldPosition(new T.Vector3()).y,sea.position.y)
  seek(153.62)
  assert.ok(!impact.visible && !trail.visible)
  seek(137)
  close(sea.position.y,-.4)
  assert.ok(initial.distanceTo(tip()) > .038)
  seek(152.25,8)
  const again = new T.Matrix4()
  drops.getMatrixAt(0,again)
  assert.ok(again.equals(jet) && initial.equals(tip()))
  close(u.time.value,time)
  close(sea.position.y,u.seaHeight.value)
})

test('Lagoon: rain throws the arch across both gullies after the first moon', async t => {
  const { s, seek, sea } = await set(t,'bubbles',4.72)
  const bow = s.live.getObjectByName('Lagoon · the goals of a rainbow')!
  assert.ok(bow.visible)
  const glass = bow.children[0]
  close(glass.localToWorld(new T.Vector3(-1,0,0)).x,-4.6)
  close(glass.localToWorld(new T.Vector3(1,0,0)).x,4.6)
  close(glass.localToWorld(new T.Vector3(0,1,0)).y,3.65+sea.position.y)
  const sun = s.scene.children.find(o => o instanceof T.DirectionalLight && o.castShadow) as T.DirectionalLight
  const day = sun.intensity
  seek(4.19)
  assert.ok(!bow.visible && sun.intensity < day*.4)
  seek(4.72)
  assert.equal(sun.intensity,day)
  assert.ok(bow.visible)
})

test('Lagoon: the sea shivers while Wendy is stitching, before the actual flood', async t => {
  const { s, seek, sea } = await set(t,'siesta')
  const lamp = checkLighting(s)!
  const opening = lamp.intensity
  seek(at(8,8,'sun went away'))
  assert.ok(sea.material.uniforms.squall.value > .74)
  seek(8.76)
  assert.ok(lamp.intensity > opening*1.5)
  assert.ok(s.film?.fragment.includes('shaft('))
  close(sea.position.y,-.4)
  seek(6)
  close(lamp.intensity,opening)
  close(sea.material.uniforms.squall.value,0)
})

test('Lagoon: moonlight crosses the rock west to east before the final shudder', async t => {
  const { seek, sea } = await set(t,'alone')
  const { lunarPath, squall } = sea.material.uniforms
  const first = lunarPath.value
  assert.ok(first < -5)
  seek(162.5)
  assert.ok(Math.abs(lunarPath.value) < 2)
  seek(163.43)
  assert.ok(lunarPath.value > 5 && squall.value > .8)
  seek(162)
  close(lunarPath.value,first)
  close(squall.value,0)
})

test('Lagoon: the fork physically supports the nest, parts for the fall and rewinds', async t => {
  const { s, seek, fork, sea } = await set(t,'leaf')
  const [x,y,z] = fork
  const { root } = nest(s)
  root.position.set(...fork)
  root.rotation.y = -Math.PI/2
  root.updateMatrixWorld()
  const arms = s.live.getObjectsByProperty('name','Never bird · yielding branch')
  assert.equal(arms.length,2)
  function bearing(side: number) {
    const ray = new T.Raycaster(new T.Vector3(x,y+.3,z+side*.258),new T.Vector3(0,-1,0),0,1)
    return ray.intersectObjects(arms,false)
  }
  for (const side of [-1,1]) {
    const ray = new T.Raycaster(new T.Vector3(x,y-.3,z+side*.258),new T.Vector3(0,1,0),0,1)
    const bottom = ray.intersectObject(root,true)[0]
    close(bearing(side)[0].point.y,bottom.point.y,.006)
  }
  seek(19.18)
  assert.equal(bearing(1).length+bearing(-1).length,0)
  assert.ok(lagoonGround(x,z) < sea.position.y-1.75)
  seek(19)
  for (const side of [-1,1]) assert.ok(bearing(side).length)
})

function keelClearance(root: T.Group, s: Stage) {
  const vertex = new T.Vector3()
  root.updateMatrixWorld()
  let clearance = Infinity
  root.traverse(o => {
    if (!(o instanceof T.Mesh)) return
    const p = o.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      const {x,y,z} = vertex.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
      if (y < .7) clearance = Math.min(clearance,y-s.heightAt(x,z))
    }
  })
  return clearance
}

test('Lagoon: the raked stem meets the ledge; the keel and blades clear the northern flats', async t => {
  const { s, sea } = await set(t,'dinghy')
  const boat = dinghy(s), clock = phase(8,at(8,19,'crashed'))
  float(boat,clock,sea.position.y,-5.12)
  assert.ok(keelClearance(boat.root,s) > .1)
  float(boat,clock,sea.position.y,-5)
  close(keelClearance(boat.root,s),0,.005)
  boat.row(Math.PI/2,1)
  for (const x of [-6,-3,0,3,6]) {
    float(boat,clock,sea.position.y,x,-5.609)
    assert.ok(keelClearance(boat.root,s) > .05)
  }
})

test('Lagoon: the lip of sand takes the load as the rushes pitch up at IX:23', async t => {
  const { s, sea } = await set(t,'sail',23.12)
  const { root } = nest(s)
  // Mean-water frames of the landing in tides/barque, without wind roll.
  for (const u of [0,.25,.5,.75,1]) {
    root.position.set(10.266+.18*u,sea.position.y-.017*(1-u)+.078*u,.52)
    root.rotation.set(.26*u,-Math.PI/2,0,'YXZ')
    close(keelClearance(root,s),0,.011)
  }
})

test('Lagoon: the three open coral doorways close and ring independently at IX:1', async t => {
  const { s, seek } = await set(t,'paper')
  const bells = s.live.getObjectsByProperty('name','Mermaids’ grotto · door bell')
  const valves = s.live.getObjectsByProperty('name','Mermaids’ grotto · scallop door')
  assert.equal(bells.length,3)
  assert.equal(valves.length,6)
  function closed() {
    return [-6,0,6].map(x => new T.Raycaster(new T.Vector3(x+.19,-1.36,-11.9),new T.Vector3(0,0,-1),0,1.1)
      .intersectObjects(valves,false).length > 0)
  }
  assert.deepEqual(closed(),[false,false,false])
  seek(1.33)
  assert.deepEqual(closed(),[true,false,false])
  assert.ok(Math.abs(bells[0].rotation.z) > .19 && bells[1].rotation.z === 0)
  seek(1.56)
  assert.deepEqual(closed(),[true,true,false])
  seek(2)
  assert.deepEqual(closed(),[true,true,true])
  assert.ok(bells.every(b => Math.abs(b.rotation.z) < .0001))
  seek(1)
  assert.deepEqual(closed(),[false,false,false])
})
