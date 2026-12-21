import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { InstancedMesh, Mesh, PointLight, Raycaster, Vector3, type Object3D } from 'three'
import { curio } from '../src/volumes/peter-pan/curios'
import { nursery } from '../src/volumes/peter-pan/nursery'
import { settings, type Beat } from '../src/volumes/peter-pan/story'
import { illuminate } from '../src/world/atmosphere'
import { mountCurio } from '../src/world/curios'
import { breeze } from '../src/world/garden'
import { clearSegment, walkable } from '../src/world/movement'
import { surfaceDetail } from '../src/world/patina'
import { Stage, type Point } from '../src/world/stage'
import { checkApproach } from './expansion'
import { floorPlan } from './floor-plan'
import { checkLighting } from './lighting'
import { budget } from './scene-budget'
import { arrangements, checkHorizon } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

type XYZ = [number, number, number]

// Test the unloaded machinery: the chapter suites exercise the same joints
// with the costumed actors. Use the actual visit, desk, batching and lights.
async function suite(t: TestContext, beat: Beat) {
  localStage(t)
  const visit = settings.flat().find(v => v.beat === beat)!
  const s = new Stage({ ...visit, load: async () => { throw new Error('Set-only rehearsal') } })
  t.after(() => s.dispose())
  s.script = {
    cues: [[visit.start, visit.title]], details: [],
    sample(line) { this.details.forEach(fn => fn(line - visit.line, line)) },
  }
  const n = nursery(s, visit)
  mountCurio((stage, root) => curio(stage, root, visit))(s)
  breeze(s)
  illuminate(s)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  return { s, n }
}

function near(a: number, b: number, tolerance = .00002) {
  assert.ok(Math.abs(a - b) < tolerance, `${a} is not within ${tolerance} of ${b}`)
}

function at(o: Object3D, ...xyz: XYZ) {
  const pos = o.getWorldPosition(new Vector3())
  near(pos.distanceTo(new Vector3(...xyz)), 0)
}

function cast(o: Object3D, from: XYZ, direction: XYZ, reach: number) {
  const meshes: Mesh[] = []
  o.updateWorldMatrix(true, true)
  o.traverseVisible(child => { if (child instanceof Mesh) meshes.push(child) })
  return new Raycaster(new Vector3(...from), new Vector3(...direction).normalize(), .0001, reach)
    .intersectObjects(meshes, false)
}

function checkNormals(root: Object3D) {
  const bad: string[] = []
  root.traverse(child => {
    if (!(child instanceof Mesh)) return
    const g = child.geometry
    assert.ok(g.attributes.uv, child.name)
    const v = new Vector3()
    for (const normal of [g.attributes.normal, ...(g.morphAttributes.normal ?? [])]) {
      for (let i = 0; i < normal.count; ++i) {
        if (!(Math.abs(v.fromBufferAttribute(normal, i).lengthSq() - 1) < .0001)) {
          bad.push(`${child.name} ${i}`)
          break
        }
      }
    }
  })
  assert.deepEqual(bad, [])
}

test('No. 14: rooms connect through real openings, including with the hall doors shut', async t => {
  const { s, n } = await suite(t, 'jug')
  const issues: string[] = []
  checkEntrance(s, [new Vector3(0, 1.23, -3.96)], issues)
  checkHorizon(s, new Set())
  assert.ok(arrangements(s) >= 12)
  assert.ok(clearSegment([0, 6.77], [0, -4.2], s.walls))
  // The procession reaches the landing by way of the day nursery.
  assert.ok(clearSegment([2.31, .35], [5.69, .35], s.walls))
  assert.ok(clearSegment([6, 1.18], [6, 6.395], s.walls))
  const plan = floorPlan(s), cost = budget(s, false)
  t.diagnostic(`Floor: ${plan.area} m² · ${cost.total} triangles, ${cost.inView} at entrance (${cost.draws} draws)`)
  assert.ok(plan.area > 110)
  checkApproach(s, plan, issues)
  assert.deepEqual(issues, [])
  const places: Point[] = [[0, -4.21], [-5.24, 2.4], [-5.73, -1.55], [-8.93, 3.33], [6, .72], [-2, 7.31], [8.33, 7]]
  n.door(0)
  at(n.knob, .12, 1.03, 5.112)
  assert.ok(!clearSegment([0, 6.77], [0, -4.2], s.walls))
  const shut = floorPlan(s)
  for (const [x, z] of places) {
    assert.ok(shut.reaches(x, z), `route to ${x}, ${z}`)
    const ground = cast(s.fixed, [x, 1.94, z], [0, -1, 0], 2).find(hit => (hit.object as Mesh).receiveShadow)
    assert.ok(ground && Math.abs(ground.point.y) < .035, `unobstructed floor at ${x}, ${z}`)
  }
  for (const [x, z, axis] of [[4.25, .25, 1], [-4.25, 2.45, 1], [-5.25, 1.1, 0]]) {
    for (const y of [.44, 1.588, 1.94]) {
      assert.equal(cast(s.fixed, [x - .34 * axis, y, z - .34 * (1 - axis)], [axis, 0, 1 - axis], .68).length, 0)
    }
  }
  n.door(1)
  assert.ok(clearSegment([0, 6.77], [0, -4.2], s.walls))
  for (const step of [1, 6, 17, 20]) {
    const z = 7.4 + (step - .5) * .249
    const y = s.heightAt(0, z)
    near(y, -.169 * step)
    const tread = cast(s.fixed, [0, y + .81, z], [0, -1, 0], .85)[0]
    near(tread.point.y, y, .009)
  }
  checkNormals(s.fixed)
  checkNormals(s.live)
})

test('Outward casements, latching bar and hiding folds all clear the flight lane', async t => {
  const { s, n } = await suite(t, 'unbar')
  const through = (x: number, y: number) => cast(s.live, [x, y, -2.92], [0, 0, -1], 3.32)
  n.window(0)
  at(n.latch, .06, 1.31, -4.51)
  at(n.bar, -.36, 1.08, -4.48)
  assert.ok(through(.31, 1.44).some(({ object }) => object instanceof Mesh && object.material.transparent))
  n.window(0, 1, 1)
  at(n.bar, -.06, 1.08, -4.48)
  assert.ok(through(.061, 1.08).some(hit => hit.point.z > -4.57))
  n.window(1)
  for (const x of [-.67, 0, .67]) for (const y of [.88, 1.46, 2.88]) {
    assert.equal(through(x, y).length, 0)
    assert.equal(cast(s.fixed, [x, y, -2.92], [0, 0, -1], 3.32).length, 0)
  }
  assert.ok(through(1.54, 1.3).some(hit => hit.point.z > -3.86))
  for (const gust of [0, .8, -.68]) {
    n.curtains(1, gust)
    for (const x of [-1.15, -.519, 0, .037, .81]) {
      assert.ok(through(x, 1.3).some(hit => hit.point.z > -3.975), `gap at ${x}, gust ${gust}`)
    }
  }
  assert.ok(!walkable(0, -3.54, s.bounds, s.walls))
  n.curtains(0)
  n.window(0)
  at(n.latch, .06, 1.31, -4.51)
  assert.ok(walkable(0, -3.54, s.bounds, s.walls))
  const sill = cast(s.fixed, [.138, .913, -4.46], [0, -1, 0], .61)[0]
  near(sill.point.y, .74)
  const street = cast(s.fixed, [.138, .74, -4.87], [0, -1, 0], 9.2)[0]
  near(sill.point.y - street.point.y, 30 * .3048)
  const beyond = cast(s.fixed, [.139, 2.19, -4.89], [0, 0, -1], 20)
  assert.ok(beyond.some(hit => hit.point.z < -18.4 && hit.point.z > -19), 'No. 27 needs a front elevation')
})

test('Close up: an open kennel, hollow pitcher, working drawers, stool and keyboard', async t => {
  const { s, n } = await suite(t, 'soap')
  const mouth = (y: number, z: number) => cast(n.kennel, [-1.53, y, z], [-1, 0, 0], 1.35)
  assert.equal(mouth(.51, 4.23).length, 0)
  assert.equal(mouth(1.121, 4.23).length, 0)
  assert.ok(mouth(1.26, 4.23).length)
  assert.ok(mouth(.54, 4.78).length)
  assert.equal(walkable(-2.76, 4.23, s.bounds, s.walls), false)
  n.moveKennel(0, .212, 5.87, Math.PI)
  assert.equal(walkable(-2.76, 4.23, s.bounds, s.walls), true)
  assert.equal(walkable(0, 5.87, s.bounds, s.walls), false)
  n.moveKennel(-2.76, 0, 4.23, Math.PI / 2)
  at(n.jug, -2.55, 1.36, -3.30)
  at(n.clock, -3.29, 2.08, -3.42)
  const bowl = cast(s.fixed, [-2.542, 1.573, -3.30], [0, -1, 0], .64)[0]
  near(bowl.point.y, 1.09, .003)
  assert.ok(walkable(-2.97, -2.75, s.bounds, s.walls))
  n.drawer(1)
  at(n.handles[0], -2.63, .88, -2.55)
  assert.ok(!walkable(-2.97, -2.75, s.bounds, s.walls))
  const bottom = cast(n.drawers[0], [-2.97, 1.46, -2.75], [0, -1, 0], .71)[0]
  near(bottom.point.y, .812)
  n.drawer(0)
  at(n.handles[0], -2.63, .88, -2.97)
  const ivories: InstancedMesh[] = []
  s.live.traverseVisible(o => { if (o instanceof InstancedMesh && o.name.startsWith('Ivories')) ivories.push(o) })
  assert.equal(ivories.reduce((count, mesh) => mesh.count + count, 0), 52)
  at(n.piano.bench, 6.7, .47, .2)
  at(n.mantel, 3.74, 1.33, -2.05)
  at(n.chair, 2.58, .45, -2.1)
  at(n.washstand, -4.79, .89, -.7)
  at(n.soap, -5.69, .64, 2.3)
  for (const [x, z] of [[2.40, -2.21], [2.76, -1.99]]) {
    const seat = cast(s.fixed, [x, 1.46, z], [0, -1, 0], 1.23)[0]
    near(seat.point.y, .45, .008)
  }
  // The grate is open to the coal and firebrick behind it.
  const grate = (z: number) => cast(s.fixed, [3.524, .323, z], [1, 0, 0], .661)[0]
  const bar = grate(-2.05), gap = grate(-2.019)
  assert.ok(bar.object instanceof Mesh && bar.object.material.name === 'iron')
  assert.ok(gap.object instanceof Mesh && gap.object.material.name === 'brick')
  assert.ok(gap.distance - bar.distance > .029)
  const door = [2.45, 4.074] as const
  assert.ok(walkable(...door, s.bounds, s.walls))
  at(n.wardrobeKnobs[0], 2.922, .888, 4.395)
  n.wardrobe(.84)
  assert.ok(!walkable(...door, s.bounds, s.walls))
  assert.ok(n.wardrobeKnobs[0].getWorldPosition(new Vector3()).z < 3.94)
  n.wardrobe(0)
  at(n.wardrobeKnobs[0], 2.922, .888, 4.395)
  assert.ok(walkable(...door, s.bounds, s.walls))
  for (const pressure of [0, 1, .37, 0]) {
    n.piano.play(6.493, 6.901, pressure)
    for (const contact of [n.piano.left, n.piano.right]) {
      const key = contact.getWorldPosition(new Vector3())
      const strike = cast(s.live, [key.x, .916, key.z], [0, -1, 0], .21)[0]
      near(strike.point.y, key.y)
      near(key.y, .75 - .00982 * pressure, .0001)
    }
  }
  n.bath(1, 1)
  at(n.spout, -6.1, .8, 1.9)
  near(n.bathTaps[1].rotation.y, 1.92)
  const water = s.live.getObjectByName('Bathwater · rising meniscus')!
  near(water.position.y, .53)
  assert.equal(water.visible, true)
  n.bath(0)
  near(n.bathTaps[1].rotation.y, 0)
  assert.equal(water.visible, false)
})

test('The third post, raised quilt, individual flames and gas cock follow the direction, even in reverse', async t => {
  const { s, n } = await suite(t, 'through')
  at(n.wendy.pillow, -3.72, .65, -1.18)
  at(n.john.pillow, 3.72, .65, 2.10)
  at(n.michael.post, -2.17, .94, 1.19)
  for (const b of [n.wendy, n.john, n.michael, n.parents]) {
    near(b.body.position.x, b.cover.position.x)
    near(b.body.position.z, b.cover.position.z)
  }
  at(n.tap, 4.01, 1.36, -.84)
  const above = () => cast(n.wendy.cover, [-3.722, 1.25, -1.18], [0, -1, 0], .951)
  n.wendy.tuck(1)
  assert.equal(above().length, 0)
  n.wendy.tuck(2)
  assert.ok(above()[0].point.y > .804)
  n.wendy.tuck(1)
  assert.equal(above().length, 0)
  const lamps: PointLight[] = []
  s.scene.traverse(o => { if (o instanceof PointLight && o.name.endsWith('night-light')) lamps.push(o) })
  n.nights(1, 0, .5)
  assert.deepEqual(lamps.map(lamp => lamp.intensity), [1.03, 0, .515])
  n.nights(0, 0, 0)
  assert.ok(lamps.every(light => !light.intensity))
  n.gas(0)
  n.fire(1)
  near(n.tap.rotation.z, 0)
  assert.match(checkLighting(s).name, /coal fire/)
  n.gas(1)
  near(n.tap.rotation.z, Math.PI / 2)
  const source = checkLighting(s)
  assert.match(source.name, /gas bracket/)
  const position = source.getWorldPosition(new Vector3())
  const subject = new Vector3(1.42, 1.36, -.38)
  const beam = subject.clone().sub(position).normalize()
  const receiver = cast(s.fixed, position.toArray(), beam.toArray(), source.distance)
    .find(h => h.distance > source.shadow.camera.near && h.object.receiveShadow)
  assert.ok(receiver && receiver.distance > subject.distanceTo(position))
  n.gas(0)
  assert.match(checkLighting(s).name, /coal fire/)
})

for (const beat of ['accounts', 'barred', 'jane'] as const) {
  test(`The actual furniture at the ${beat} cut`, async t => {
    const { n, s } = await suite(t, beat)
    const beds = [n.wendy, n.john, n.michael].filter(b => b.body.visible && b.cover.visible)
    assert.equal(beds.length, beat === 'accounts' ? 0 : beat === 'barred' ? 1 : 2)
    assert.ok(n.parents.body.visible && !n.kennel.visible)
    assert.ok(walkable(-2.76, 4.23, s.bounds, s.walls))
    assert.ok(walkable(3.1, 2.1, s.bounds, s.walls))
    checkLighting(s)
    if (beat === 'accounts') {
      const floor = floorPlan(s)
      assert.ok(floor.reaches(0, -4.12) && floor.reaches(6, .69))
      assert.ok(s.fixed.getObjectByName('The first expense · hooded cradle'))
    } else if (beat === 'barred') {
      assert.equal(s.setting.line, 110061)
      assert.equal(n.left.rotation.y, 0)
      at(n.bar, -.06, 1.08, -4.48)
      assert.equal(beds[0], n.wendy)
      assert.ok(!s.fixed.getObjectByName('Across the square · supper at No. 27'))
      assert.ok(s.fixed.getObjectByName('Walled garden · flint coping'))
    } else {
      assert.equal(s.setting.line, 170074)
      assert.equal(beds[1], n.michael)
      n.janeEra(false)
      assert.ok(n.kennel.visible && n.john.body.visible)
      assert.ok(!walkable(3.1, 2.1, s.bounds, s.walls))
      n.janeEra(true)
      assert.ok(!n.kennel.visible && !n.john.body.visible)
      assert.ok(walkable(3.1, 2.1, s.bounds, s.walls))
    }
  })
}
