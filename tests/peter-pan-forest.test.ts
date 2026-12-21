import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import * as T from 'three'
import { volumes } from '../src/volumes/library'
import { curio } from '../src/volumes/peter-pan/curios'
import { forest, trees } from '../src/volumes/peter-pan/forest'
import { settings, type Beat } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
import { illuminate } from '../src/world/atmosphere'
import { mountCurio } from '../src/world/curios'
import { breeze } from '../src/world/garden'
import { clearSegment, walkable } from '../src/world/movement'
import { surfaceDetail } from '../src/world/patina'
import { buildStage } from '../src/world/production'
import { Stage } from '../src/world/stage'
import { checkApproach } from './expansion'
import { floorPlan } from './floor-plan'
import { checkCastPath, checkLighting } from './lighting'
import { budget } from './scene-budget'
import { checkHorizon } from './set-dressing'
import { localStage } from './stage-environment'

const book = volumes.find(v => v.id === 'peter-pan')!.book

// Include the normally hidden leaf tiers in the probe check. One bad
// tangent on a tapered blade can spoil the whole reflection at a later cut.
function healthy(s: Stage) {
  const seen = new Set<T.BufferGeometry>()
  s.scene.traverse(o => {
    if (!(o instanceof T.Mesh) || seen.has(o.geometry)) return
    seen.add(o.geometry)
    // Allow Three to discard a long limb or a whole fern bed before it
    // traces the many individual clearance rays through the trunks.
    o.geometry.computeBoundingBox()
    const { position: p, normal: n } = o.geometry.attributes
    if (!n) return
    for (let i = 0; i < n.count; i++) {
      const q = n.getX(i) ** 2 + n.getY(i) ** 2 + n.getZ(i) ** 2
      if (!(q > .98 && q < 1.02 && Number.isFinite(p.getX(i) + p.getY(i) + p.getZ(i)))) {
        assert.fail(`${s.id}: ${o.name} vertex ${i}: squared normal ${q}`)
      }
    }
  })
}

// Isolate the set so that a passing actor cannot plug an otherwise clear
// aperture, or a costume or the portable house contribute to the budget.
async function studio(t: TestContext, beat: Beat) {
  const v = settings.flat().find(v => v.beat === beat)!
  const s = new Stage(book.settings[v.chapter - 1].find(b => b.id === v.id)!)
  t.after(() => s.dispose())
  s.script = { cues: [], details: [], sample(line) {
    const time = phase(v.chapter, line - v.chapter * 10000)
    for (const detail of this.details) detail(time, line)
  } }
  const set = forest(s, v)
  mountCurio((stage, root) => curio(stage, root, v))(s)
  breeze(s)
  illuminate(s)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  healthy(s)
  const cost = budget(s, false)
  const plan = floorPlan(s)
  const issues: string[] = []
  checkApproach(s, plan, issues)
  assert.deepEqual(issues, [])
  checkHorizon(s, new Set())
  assert.ok(checkLighting(s)?.name.includes('flower'))
  assert.ok(plan.area > (beat === 'treetops' ? 130 : 556), 'lost an outlying trail')
  t.diagnostic(`${beat}: ${plan.area} m², ${cost.sets} stationary triangles; ${cost.inView} in view, ${cost.draws} draws`)
  const fixed: T.Mesh[] = []
  s.fixed.traverseVisible(o => { if (o instanceof T.Mesh && !o.material.transparent) fixed.push(o) })
  return { s, set, fixed, plan }
}

const down = new T.Vector3(0, -1, 0)

test('seven walk-up trunks, a working vent with a solid seat, an empty throat and a reversible plume', async t => {
  localStage(t)
  const { s, set, fixed } = await studio(t, 'chimney')
  assert.equal(s.fixed.children.filter(o => o.name.startsWith('Hollow tree')).length, 7)
  const seat = set.mushroom!
  const shaft = new T.Raycaster(new T.Vector3(2.85, 1, .55), down, .001, 2)
  const top = () => shaft.intersectObject(seat.root, true)[0]?.point.y
  assert.ok(Math.abs(top() - .48) < .001, 'real seat height')
  const flue = shaft.intersectObjects(fixed, false)[0]
  assert.ok(flue.point.y < -.67, 'no earth closes off the vent')
  const branch = new T.Raycaster(new T.Vector3(...set.perch).setY(2.88), down, 0, .2)
  const perch = branch.intersectObjects(fixed, false)[0]
  assert.ok(Math.abs(perch.point.y - set.perch[1]) < .012)
  for (const sign of [-1, 1]) {
    const p = new T.Vector3(2.85 + .39 * sign, .34, .55)
    const rim = new T.Raycaster(p.clone().addScaledVector(down, -.06), down, 0, .11)
    assert.ok(rim.intersectObject(seat.root, true).some(h => h.point.distanceTo(p) < .027))
  }
  const cloud = s.live.getObjectByName('Smoke from the home below') as T.Mesh<T.BufferGeometry, T.ShaderMaterial>
  const light = s.scene.children.find(o => o instanceof T.PointLight && o.position.x === 2.85) as T.PointLight
  assert.equal(cloud.visible, false)
  const start = light.intensity
  s.tick(0, 50051.7)
  assert.ok(light.intensity > start)
  assert.ok(walkable(3.61, .55, s.bounds, s.walls))
  seat.pose(3.25, .84, .55, -.3, 1)
  s.scene.updateMatrixWorld()
  assert.equal(cloud.visible, true)
  assert.equal(top(), undefined)
  assert.ok(!walkable(3.61, .55, s.bounds, s.walls))
  const phase = cloud.material.uniforms.phase.value
  s.tick(1, 50051.7)
  assert.equal(cloud.material.uniforms.phase.value, phase)
  s.tick(0, s.setting.line)
  seat.pose(2.85, 0, .55)
  s.scene.updateMatrixWorld()
  assert.equal(cloud.visible, false)
  assert.equal(light.intensity, start)
  assert.ok(walkable(3.61, .55, s.bounds, s.walls))
  assert.ok(Math.abs(top() - .48) < .001)
})

test('the real lift keeps the plume on the flue and the light on the performers, including direct entry', async t => {
  localStage(t)
  const visit = book.settings[4].find(v => v.line === 50048)!
  const lifted = 50000 + at(5, 52, 'smoke began')
  const s = await buildStage(visit, lifted)
  t.after(() => s.dispose())
  s.scene.updateMatrixWorld()
  const lamp = checkLighting(s)
  assert.ok(lamp instanceof T.SpotLight)
  checkCastPath(s, lamp)
  const cap = s.live.getObjectByName('The rootless mushroom')!
  const plume = s.live.getObjectByName('Smoke from the home below') as T.Mesh<T.BufferGeometry, T.ShaderMaterial>
  const moth = s.live.getObjectByName('Hawkmoth · pools of light')!
  const vent = plume.material.uniforms.vent.value as T.Vector3
  assert.ok(vent.distanceTo(new T.Vector3(2.85, 0, .55)) < 1e-5)
  assert.ok(plume.visible && cap.position.distanceTo(vent) > .65)
  const snap = () => [plume.material.uniforms.phase.value, plume.material.uniforms.draw.value,
    lamp.intensity, ...s.walls.flat(), ...cap.matrixWorld.elements, ...moth.matrixWorld.elements]
  const state = snap()
  for (const line of [lifted, 50048, 50054.99, lifted]) {
    s.tick(3, line)
    s.scene.updateMatrixWorld()
    if (line === lifted) assert.deepEqual(snap(), state)
    else assert.ok(!plume.visible && cap.position.equals(vent))
  }
})

test('ten fitted entrances admit the marked bodies in both axes; the observer stops on the lip', async t => {
  localStage(t)
  const { s, fixed } = await studio(t, 'shaft')
  assert.equal(s.fixed.children.filter(o => o.name.startsWith('Hollow tree')).length, 10)
  for (const [id, { x, z, yaw, radius }] of Object.entries(trees)) {
    const out = new T.Vector3(Math.sin(yaw), 0, Math.cos(yaw))
    const side = new T.Vector3(out.z, 0, -out.x)
    const foot = new T.Vector3(x, 0, z)
    const entry = foot.clone().addScaledVector(out, 1.45)
    assert.ok(walkable(entry.x, entry.z, s.bounds, s.walls), `${id} approach`)
    assert.ok(!walkable(x, z, s.bounds, s.walls), `${id} drop`)
    for (const y of [.16, .96, id === 'slightly' ? 2.05 : 1.7]) for (const u of [-.85, 0, .85]) {
      const eye = entry.clone().addScaledVector(side, radius * u).setY(y)
      const hit = new T.Raycaster(eye, out.clone().negate(), .001, 2.45).intersectObjects(fixed, false)[0]
      assert.ok(hit && hit.distance > 1.45, `${id} ${u} through jamb at ${y}m: ${hit?.object.name} ${hit?.distance}`)
    }
    for (const u of [-.91, 0, .91]) {
      const shoulder = foot.clone().setY(1.4).addScaledVector(side, radius * u)
      const hit = new T.Raycaster(shoulder, down, 0, 5.8).intersectObjects(fixed, false)[0]
      assert.ok(hit && hit.point.y < -3.5, `${id} through turf: ${hit?.object.name} ${hit?.point.y}`)
    }
    const broad = new T.Raycaster(entry.clone().setY(1.27).addScaledVector(side, .444), out.negate(), .001, 1.45)
    assert.equal(broad.intersectObjects(fixed, false).length === 0, id === 'slightly', `${id} shoulder clearance`)
  }
  for (const [height, sign] of [[1.435, -1], [1.487, 1]]) {
    const cheek = new T.Raycaster(new T.Vector3(5.45 - .353, height, 5.4), new T.Vector3(0, 0, sign), 0, .6)
    const cut = cheek.intersectObjects(fixed, false)[0]
    assert.ok(Math.abs(cut.distance - .539) < .005, 'distance to the cut where Hook gauges the tree')
  }
  for (const z of [-2.25, -1.41, 0, 1.41, 2.25]) {
    assert.ok(clearSegment([0, z], [-17, z], s.walls))
    for (const y of [.4, 1.45, 3.13, 4.71, 5]) {
      const beam = new T.Raycaster(new T.Vector3(0, y, z), new T.Vector3(-1, 0, 0), 0, 17)
      assert.deepEqual(beam.intersectObjects(fixed, false).map(h => h.object.name), [], 'room to carry the house')
    }
  }
  const key = checkLighting(s)
  assert.ok(key instanceof T.SpotLight)
  const beam = new T.Raycaster(key.position, new T.Vector3(0, 1.13, 1.8).sub(key.position).normalize(), key.shadow.camera.near, key.distance)
  const receiver = beam.intersectObjects(fixed, false)[0]
  assert.ok(receiver.point.y < .1 && receiver.object.receiveShadow)
  assert.match(s.film!.fragment, /sampler2DShadow sunMap/)
  // A window of sky and a belt of shadow are both needed for actual
  // beams, even if the medium is present and both shadow maps are live.
  const clear = new Set<boolean>()
  for (const x of [-4, -2, 0, 2, 4]) for (const z of [-1.5, 2.85]) {
    const sunray = new T.Raycaster(new T.Vector3(x, 1.2, z), s.sun, 0, 28)
    clear.add(sunray.intersectObjects(fixed, false).length === 0)
  }
  assert.equal(clear.size, 2, 'no dappled light reaches the clearing')
})

test('sugar-cane beside the full procession, not in the chariot or animal tracks', async t => {
  localStage(t)
  const { s, fixed } = await studio(t, 'cane')
  assert.ok(fixed.some(o => o.name.includes('Sugar-cane')))
  for (const z of [-2, 0, 2]) {
    assert.ok(clearSegment([-17, z], [17, z], s.walls))
    for (const y of [.29, 1.63, 2.35, 3.41, 4.5]) {
      const beam = new T.Raycaster(new T.Vector3(-17, y, z), new T.Vector3(1, 0, 0), 0, 34)
      assert.deepEqual(beam.intersectObjects(fixed, false).map(h => h.object.name), [])
    }
  }
})

test('the imagined stockade and its footprint vanish together; the crossing meets both banks', async t => {
  localStage(t)
  const { s, fixed, plan } = await studio(t, 'hillock')
  const camp = s.live.getObjectByName('The stockade Hook never made')!
  assert.equal(s.heightAt(0, -10), 1.65)
  assert.equal(s.reflections.size, 1)
  assert.ok(plan.reaches(0, -10) && clearSegment([0, -3], [0, -10], s.walls))
  for (const z of [-4.21, -5.33, -6.45, -7.12]) {
    const beam = new T.Raycaster(new T.Vector3(0, 1.27, z), down, 0, 2)
    const deck = beam.intersectObjects(fixed, false)[0]
    assert.ok(Math.abs(deck.point.y - s.heightAt(0, z)) < .013)
  }
  const cue = at(12, 2, 'made a rude stockade')
  for (const [p, seen] of [[cue - .001, false], [cue, true], [3, false], [2.7, true], [1, false]] as const) {
    s.tick(0, 120000 + p)
    assert.equal(camp.visible, seen)
    assert.equal(walkable(2.57, -10, s.bounds, s.walls), !seen)
  }
})

test('Slightly Gulch has a traversable rock overhang behind the reflecting pool', async t => {
  localStage(t)
  const { s, fixed, plan } = await studio(t, 'sides')
  assert.equal(s.reflections.size, 1)
  assert.ok(plan.reaches(11.4, -11.74) && plan.reaches(11.4, -12.43))
  assert.equal(s.secret!.z, -13.19)
  const ceiling = new T.Raycaster(new T.Vector3(11.4, .2, -12.43), new T.Vector3(0, 1, 0), 0, 3)
  const rock = ceiling.intersectObjects(fixed, false)[0]
  assert.ok(rock.point.y > 2.3 && rock.object.name.includes('overhang'))
  const sun = s.scene.children.find(o => o instanceof T.DirectionalLight && o.castShadow) as T.DirectionalLight
  const dusk = sun.intensity
  const fog = s.scene.fog!.color.clone()
  s.tick(1, 70017.4)
  assert.ok(sun.intensity < dusk * .6 && !s.scene.fog!.color.equals(fog))
  s.tick(0, 70016)
  assert.equal(sun.intensity, dusk)
  assert.ok(s.scene.fog!.color.equals(fog))
})

test('snow ends in a continuous beach, wash and swimming lane', async t => {
  localStage(t)
  const { s, fixed } = await studio(t, 'snow')
  assert.ok(s.fixed.getObjectByName('Hollow tree · peter'))
  const moon = s.scene.getObjectByName('Moon · above the winter avenue')!
  assert.ok(moon.getWorldPosition(new T.Vector3()).normalize().distanceTo(s.sun) < 1e-6)
  const brig = s.fixed.getObjectByName('Kidd’s Creek · the anchored brig')!
  assert.ok(brig.localToWorld(new T.Vector3(5.89, -1.65, -1.65)).distanceTo(new T.Vector3(20.11, -.15, 0)) < .01)
  assert.equal(s.reflections.size, 1)
  assert.equal(s.heightAt(5, 0), 0)
  assert.equal(s.heightAt(6, 0), -.15)
  assert.ok(walkable(7.71, 0, s.bounds, s.walls) && !walkable(10, 0, s.bounds, s.walls))
  for (const z of [-1.63, 0, 1.63]) {
    for (const x of [6, 8.5, 12]) {
      const bed = new T.Raycaster(new T.Vector3(x, .13, z), down, 0, 3).intersectObjects(fixed, false)[0]
      assert.ok(Math.abs(bed.point.y + .15 + .3 * (x - 6)) < .005)
    }
  }
})

test('the sky walks reach all three ledges with an actual drop to the wood below', async t => {
  localStage(t)
  const { s, fixed, plan } = await studio(t, 'treetops')
  assert.ok(plan.reaches(-7.15, 3.4) && plan.reaches(8.5, -1.6) && plan.reaches(0, -7.48))
  assert.ok(fixed.filter(o => o.name.startsWith('Fairy nest')).length > 3)
  assert.ok(s.secret && s.secret.y === 0)
  for (const [x, z] of [[0, 0], [-7.15, 3.4], [8.5, -1.6], [0, -7.4]]) {
    const step = new T.Raycaster(new T.Vector3(x, .5, z), down, 0, 1).intersectObjects(fixed, false)[0]
    assert.ok(Math.abs(step.point.y) < .01)
  }
  const drop = new T.Raycaster(new T.Vector3(0, -1, 0), down, 0, 20)
  assert.ok(drop.intersectObjects(fixed, false).some(h => h.point.y <= -17.9))
})
