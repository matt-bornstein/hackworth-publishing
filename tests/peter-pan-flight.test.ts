import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Mesh, Raycaster, ShaderMaterial, Vector3 } from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { flight, flightMarks } from '../src/volumes/peter-pan/flight'
import { river, shore } from '../src/volumes/peter-pan/flight/shores'
import { settings, type Beat } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
import { illuminate } from '../src/world/atmosphere'
import { mountCurio } from '../src/world/curios'
import { breeze } from '../src/world/garden'
import { surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { checkApproach } from './expansion'
import { floorPlan } from './floor-plan'
import { checkLighting } from './lighting'
import { budget } from './scene-budget'
import { checkHorizon } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

type XYZ = [number,number,number]

// Isolate the set from the performers so rays to the scripted marks test
// scenery, not a child passing between the observer and the landmark.
async function survey(t: TestContext, beat: Beat) {
  localStage(t)
  const v = settings.flat().find(v=>v.beat===beat)!
  const s = new Stage({...v,load:async()=>{throw new Error('Unexpected cast request')}})
  t.after(()=>s.dispose())
  const details: NonNullable<Stage['script']>['details'] = []
  s.script = { cues:[],details,sample(line){
    for (const f of details) f(phase(v.chapter,line-10000*v.chapter),line)
  } }
  assert.equal(flight(s,v),flightMarks)
  mountCurio(()=>({title:'A test plate',joke:''}))(s)
  breeze(s)
  illuminate(s)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  assert.equal(v.horizon,'custom')
  const sky = s.scene.getObjectByName('From silver to amber · the turning sky')
  assert.ok(sky instanceof Mesh && sky.material instanceof ShaderMaterial)
  assert.equal(sky.material.uniforms.source.value,s.sun)
  assert.ok(sky.material.uniforms.lightTint.value.r>0)
  const issues: string[] = []
  checkEntrance(s,[new Vector3(0,1.55,0)],issues)
  const lamp = checkLighting(s)!
  const floor = floorPlan(s)
  checkApproach(s,floor,issues)
  assert.deepEqual(issues,[])
  const cost = budget(s,false)
  t.diagnostic(`${v.beat}: ${floor.area} m², ${cost.total} triangles, ${cost.inView} at entrance`)
  const solids: Mesh[] = []
  s.fixed.traverseVisible(o=>{
    if (!(o instanceof Mesh)) return
    const n = o.geometry.attributes.normal, b = new Vector3()
    for (let i=0;i<n.count;i++) {
      if (!(Math.abs(b.fromBufferAttribute(n,i).lengthSq()-1)<1e-5)) assert.fail(`Bad normal: ${o.name} / ${i}`)
    }
    if (!o.material.transparent) solids.push(o)
  })
  function ray(a: XYZ,b: XYZ,near=.01) {
    const direction = new Vector3(...b).sub(new Vector3(...a))
    const far = direction.length()
    return new Raycaster(new Vector3(...a),direction.normalize(),near,far).intersectObjects(solids,false)[0]
  }
  const disk = s.sun.clone().multiplyScalar(212).toArray()
  assert.ok(floor.reaches(2.4,4.7) && !ray([2.4,1.588,4.7],disk),'open view of the sky light')
  const bulb = lamp.getWorldPosition(new Vector3()).toArray()
  assert.ok(lamp.name && lamp.castShadow)
  assert.ok(!ray(bulb,[0,1.29,3.4],lamp.shadow.camera.near))
  const behind = new Vector3(0,1.29,3.4).lerp(new Vector3(...bulb),-1.35)
  assert.ok(ray(bulb,behind.toArray(),lamp.shadow.camera.near)?.object.receiveShadow)
  return {s,floor,ray}
}

test('The church: an open lancet between dressed piers, clear circuit, accessible transit room',async t=>{
  const {s,floor,ray} = await survey(t,'spires')
  const [x,,z] = flightMarks.spire
  checkHorizon(s,new Set())
  assert.ok(floor.reaches(7.1,4.6),'through the observatory door')
  for (const h of [.41,1.588,1.94]) assert.ok(!ray([5.31,h,4.6],[7.163,h,4.6]))
  assert.ok(!ray([8.278,2.38,4.05],[8.278,5.46,.96]),'open meridian slot')
  assert.ok(ray([8.68,2.38,4.05],[8.68,5.46,.96]),'copper roof beside slot')
  assert.ok(floor.reaches(-10,6.7),'west roof walk')
  assert.ok(ray([x+.412,1.184,0],[x+.412,1.184,z])?.distance<1.62)
  assert.ok(!ray([x,1.184,0],[x,1.184,z]))
  for (let i=0;i<28;i++) {
    const u = x+3.25*Math.cos(i*Math.PI/14), v = z+3.25*Math.sin(i*Math.PI/14)
    assert.ok(floor.reaches(u,v))
    assert.ok(!ray([u,4.5,v],[u,1.45,v]))
  }
  const bell = s.live.getObjectByName('The great bell')!
  s.tick(0,40003.68)
  const swing = bell.rotation.x
  s.tick(2,40005.5)
  assert.ok(Math.abs(bell.rotation.x-swing)>.01)
  s.tick(4,40003.68)
  assert.equal(bell.rotation.x,swing)
})

test('The crossing: a clear fall to the sea, through the slip; shelter and chart room open',async t=>{
  const {s,floor,ray} = await survey(t,'plunge')
  const sea = s.live.children.find(o=>o instanceof Water)!
  assert.equal(sea.position.y,flightMarks.sea)
  assert.equal(sea.material.uniforms.sunDirection.value,s.sun)
  assert.match(sea.material.vertexShader,/\.041 \+ smoothstep/)
  assert.match(sea.material.fragmentShader,/backwash/)
  // The rocking cutters aren't part of the fixed-set survey. Exercise
  // the actual sail tips as well as the high-detail tower and slipway.
  const cutters = s.live.getObjectsByProperty('name','A cutter hove to in the offing')
  assert.equal(cutters.length,3)
  const normal = new Vector3()
  for (const cutter of cutters) {
    const cloth = cutter.children.find(o=>o instanceof Mesh && o.material.name==='woven_linen')
    assert.ok(cloth instanceof Mesh)
    const { position, normal:n } = cloth.geometry.attributes
    let head = false
    for (let i=0;i<n.count;i++) {
      assert.ok(Math.abs(normal.fromBufferAttribute(n,i).lengthSq()-1)<1e-5,`cutter sail normal ${i}`)
      if (position.getY(i)>3.4) head = true
    }
    assert.ok(head,'the jib reaches the forestay above the gaff')
  }
  const eye: XYZ = [0,1.588,4.7]
  assert.ok(!ray(eye,flightMarks.nadir),'the lip must not hide Michael')
  for (const x of [-4,-1.5,1,3.5]) {
    assert.ok(!ray(eye,[x,sea.position.y+.38,-13]),'visible tail')
    assert.ok(!ray([x,4,-13],[x,sea.position.y,-13]),'deep water below')
  }
  assert.ok(floor.reaches(3.9,9.1))
  assert.ok(floor.reaches(-4,10.1))
  for (const h of [.35,1.588,1.94]) {
    assert.ok(!ray([3.9,h,5.68],[3.9,h,9.17]))
    assert.ok(!ray([-4.51,h,7.15],[-4.51,h,10.32]))
  }
  const rotor = s.live.getObjectByName('Revolving Fresnel optic')!
  const flag = s.live.getObjectByName('The leech of the pennant') as Mesh
  const state = ()=>[rotor.rotation.y,flag.geometry.attributes.position.getZ(212),s.exposure]
  const start = state()
  s.tick(0,40007.86)
  assert.ok(state().every((p,i)=>p!==start[i]))
  s.tick(5.5,40006)
  assert.deepEqual(state(),start)
})

test('A real cloud at the obstruction, carried away by the time Peter returns',async t=>{
  const {s} = await survey(t,'remember')
  const cloud = s.live.getObjectByName('A cloud in the way')!.children[0] as Mesh
  assert.deepEqual(cloud.position.toArray(),flightMarks.cloud)
  assert.ok(cloud.material instanceof ShaderMaterial && cloud.material.uniforms.eddies.value.isData3DTexture)
  s.tick(0,40026.25)
  assert.equal(cloud.visible,false)
  s.tick(0,40025)
  assert.equal(cloud.visible,true)
  assert.deepEqual(cloud.position.toArray(),flightMarks.cloud)
})

test('Beyond the folded headland: open creek, working gun, connected cave and a real patch of sand',async t=>{
  const {s,floor,ray} = await survey(t,'resistance')
  const {muzzle,sand,brush,smoke,lagoon,canopy,sleeper,watch,gunner,tide} = flightMarks
  assert.ok(floor.reaches(0,14.4),'out through the cave')
  assert.ok(floor.reaches(-8.2,10.72),'under the leaf roof')
  assert.ok(floor.reaches(8,6.9),'inside the woven shelter')
  for (const h of [.33,1.588,1.94]) {
    assert.ok(!ray([0,h,6.1],[0,h,14.8]))
    assert.ok(!ray([-8.2,h,8.53],[-8.2,h,10.84]))
    assert.ok(!ray([8,h,4.71],[8,h,7.02]))
  }
  assert.equal(s.heightAt(sleeper[0],sleeper[2]),sleeper[1])
  for (const [x,y,z] of [sand,brush,smoke]) assert.equal(shore(x,z),y)
  assert.ok(shore(lagoon[0],lagoon[2])<tide)
  for (let z=-30;z>=-57;z--) assert.ok(shore(river(z),z)<tide,`river closed at ${z}`)
  for (let x=-21;x>=-42;x--) assert.ok(shore(x,x-9)<tide,`channel closed at ${x}`)
  const arc = ray([-12.73,-.437,-21.52],[-22,-2.72,-31]) ?? ray([-22,tide+.72,-31],[-35,tide+.72,-44])
  if (arc) assert.fail(`4:126 descent obstructed by ${arc.object.name} at ${arc.point.toArray()}`)
  for (const [x,y,z] of [sand,brush,watch,gunner]) {
    const hit = ray([x,y+.75,z],[x,y-.22,z])
    assert.ok(hit && Math.abs(hit.point.y-y)<.035,`feet at ${x},${z}: ${hit?.point.y}`)
  }
  // The fire is beyond the brig. Its plume must be visible from the
  // entrance and the fire itself from the elevated path to the west.
  const seen: string[] = []
  const visible = ([x,y,z]: XYZ,h: number,u=0,w=4.7)=>{
    assert.ok(floor.reaches(u,w))
    const hit = ray([u,s.heightAt(u,w)+1.588,w],[x,y+h,z])
    if (hit) seen.push(`${x},${z} from ${u},${w} hidden by ${hit.object.name} at ${hit.point.toArray().map(n=>n.toFixed(2))}`)
  }
  for (const spot of [muzzle,sand,brush,sleeper]) visible(spot,.193)
  visible(smoke,4.36)
  assert.ok(floor.reaches(-10.29,.72))
  const bank = ray([-10.29,s.heightAt(-10.29,.72)+1.588,.72],[smoke[0],smoke[1]+.39,smoke[2]])
  assert.equal(bank?.object.name,'Ash and embers')
  visible(flightMarks.cave,.44)
  visible(flightMarks.boat,.98)
  visible(lagoon,.11)
  visible(watch,1.58)
  visible(gunner,1.58)
  assert.deepEqual(seen,[])
  const tip = s.fixed.getObjectByName('Heel contact · 4:53') as Mesh
  const leaf = tip.geometry.attributes.position
  assert.ok(new Vector3(...canopy).distanceTo(new Vector3().fromBufferAttribute(leaf,leaf.count-1))<1e-5)
  const sun = s.live.getObjectByName('Sun arrows · all pointing at the island')!
  const warm = s.exposure
  assert.ok(sun.visible)
  s.tick(0,40051)
  assert.ok(!sun.visible && s.exposure>warm)
  s.tick(2,40049)
  assert.ok(sun.visible && s.exposure===warm)
})

test('The match touches the pan; Long Tom recoils after the report, not before it',async t=>{
  const {s} = await survey(t,'longTom')
  const gun = s.live.getObjectByName('Long Tom · recoil')!
  const muzzle = new Vector3(...flightMarks.muzzle), axis = new Vector3(0,2.15,0).sub(muzzle).normalize()
  const fire = 40000+at(4,120,'tremendous crash')
  const seek = (line: number)=>{
    s.tick(0,line)
    s.scene.updateMatrixWorld()
    return gun.getWorldPosition(new Vector3())
  }
  assert.ok(muzzle.distanceTo(seek(fire))<1e-6)
  const vent = muzzle.clone().addScaledVector(axis,-3.02)
  vent.y+=.17
  const hit = new Raycaster(vent.clone().add(new Vector3(0,.15,0)),new Vector3(0,-1,0),0,.21)
    .intersectObject(gun)[0]
  assert.ok(hit && hit.point.distanceTo(vent)<.004)
  const bore = new Raycaster(muzzle.clone().addScaledVector(axis,.1),axis.negate(),0,3.6).intersectObject(gun)[0]
  assert.ok(bore && bore.distance>3,'open bore')
  assert.ok(seek(fire+.08).distanceTo(muzzle)>.62)
  assert.ok(muzzle.distanceTo(seek(fire))<1e-6)
})

test('The island dreamed of at home has its own turning chart',async t=>{
  const {s} = await survey(t,'maps')
  const compass = s.live.getObjectByName('Three norths · the revolving chart')!
  const a = compass.rotation.y
  s.tick(0,10019)
  assert.notEqual(compass.rotation.y,a)
  s.tick(0,10018)
  assert.equal(compass.rotation.y,a)
})
