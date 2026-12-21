import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import * as T from 'three'
import { catacombs } from '../src/volumes/amontillado/catacombs'
import { masonry, type MasonryState } from '../src/volumes/amontillado/masonry'
import { stock } from '../src/volumes/amontillado/materials'
import { at, ease } from '../src/volumes/amontillado/phrasing'
import { flambeau } from '../src/volumes/amontillado/props'
import { settings, type Beat } from '../src/volumes/amontillado/story'
import { clearSegment, walkable } from '../src/world/movement'
import { surfaceDetail } from '../src/world/patina'
import { route } from '../src/world/routes'
import { Stage, type Point } from '../src/world/stage'
import { budget } from './scene-budget'
import { localStage } from './stage-environment'

function setup(t: TestContext, beat: Beat, building = false) {
  localStage(t)
  const v = settings[0].find(v => v.beat === beat)!
  const s = new Stage({ ...v, async load() { throw new Error('Independent chamber rehearsal') } })
  t.after(() => s.dispose())
  if (building) catacombs(s, v)
  s.view(.823, 3.482, -.101, .032, 1.33)
  const ticks = s.ticks.length, first = s.live.children.length
  const current = masonry(s)
  assert.equal(s.ticks.length, ticks)
  assert.equal(s.script, undefined)
  const parts = s.live.children.slice(first)
  function sample(state: Partial<MasonryState> = {}) {
    current.sample({
      p: 75, waist: new T.Vector3(0, .985, -.854), enclosure: 1, lock: 1, key: 1, rattle: 0,
      uncover: 1, tiers: 0, slide: 0, plaster: 0, rampart: 0, years: 0, ...state,
    })
    s.scene.updateMatrixWorld()
  }
  return { s, current, parts, sample }
}

const close = (a: number, b: number, epsilon = .00001) =>
  assert.ok(Math.abs(a - b) < epsilon, `${a} vs ${b}`)
const point = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
const back = point(0, 0, -1)
function solids(...objects: T.Object3D[]) {
  const meshes: T.Mesh[] = []
  for (const root of objects) root.traverseVisible(o => {
    if (o instanceof T.Mesh && o.castShadow) meshes.push(o)
  })
  return meshes
}
function hit(meshes: T.Mesh[], at: T.Vector3, direction = back, far = 1.2) {
  return new T.Raycaster(at, direction, .00001, far).intersectObjects(meshes, false)[0]
}

// Recover the bar centreline from its round cross sections. Each adjacent
// eye must cross the plane once INSIDE the bore and once outside. A chain
// of disjoint, coplanar or merely overlapping loops fails this test.
function threading(links: T.InstancedMesh) {
  const vertices = links.geometry.attributes.position
  const wire = Array.from({ length: vertices.count / 16 - 1 }, (_, row) => {
    const centre = new T.Vector3(), v = new T.Vector3()
    for (let j = 0; j < 15; j++) centre.add(v.fromBufferAttribute(vertices, row * 16 + j))
    return centre.multiplyScalar(1 / 15)
  })
  const { max } = new T.Box3().setFromPoints(wire)
  assert.ok(max.x > .028 && max.y > .015)
  const prev = new T.Matrix4(), world = new T.Matrix4(), local = new T.Matrix4()
  const u = new T.Vector3(), v = new T.Vector3(), cross = new T.Vector3()
  return () => {
    links.getMatrixAt(0, prev)
    for (let i = 1; i < links.count; i++) {
      links.getMatrixAt(i, world)
      close(world.determinant(), 1)
      local.copy(prev).invert().multiply(world)
      v.copy(wire.at(-1)!).applyMatrix4(local)
      let inside = 0, outside = 0
      for (const p of wire) {
        u.copy(v)
        v.copy(p).applyMatrix4(local)
        if ((u.z > 0) === (v.z > 0)) continue
        cross.lerpVectors(u, v, u.z / (u.z - v.z))
        const d = Math.hypot(Math.max(0, Math.abs(cross.x) - max.x + max.y), cross.y)
        if (d < max.y - .003) inside++
        else outside++
      }
      assert.ok(inside === 1 && outside === 1, `unthreaded link ${i}`)
      prev.copy(world)
    }
    return v.setFromMatrixPosition(world)
  }
}

test('the bight pays out around the moving waist, catches the open bow and releases the key', async t => {
  const { s, current: c, sample } = setup(t, 'trap')
  await s.prepare()
  sample({ p: 68, enclosure: 0, lock: 0, key: 0, uncover: 0, waist: point(-.54, .98, 3.77) })
  const staples = s.fixed.children.filter(o => /staple · leaded/.test(o.name))
  assert.deepEqual(staples.map(o => o.position.x), [-.3048, .3048])
  for (const o of staples) {
    close(o.position.z, -1.2192)
    const x = o.position.x - .05, axis = point(1, 0, 0), fixed = solids(s.fixed)
    assert.ok(hit(fixed, point(x, 1, -1.156), axis, .10))
    assert.equal(hit(fixed, point(x, 1.049, -1.156), axis, .10), undefined)
  }
  const links = c.chain.children[0]
  assert.ok(links instanceof T.InstancedMesh && links.count === 27)
  const check = threading(links)
  const initial = links.instanceMatrix.array.slice()
  const low = new T.Box3().setFromObject(c.chain)
  assert.ok(low.min.y < .32 && low.max.x < -.25)
  assert.ok(c.key.visible)
  const raised = c.lock.position.y
  assert.ok(!hit(solids(c.lock), point(.3348, .917, -.98), back, .15))
  for (let i = 0; i <= 50; i++) {
    sample({ enclosure: i / 50, lock: 0, key: 0 })
    close(check().distanceTo(c.link), 0)
  }
  const at = new T.Matrix4()
  links.getMatrixAt(26, at)
  const leg = point(.3348, .978, -1.06).applyMatrix4(at.invert())
  assert.ok(Math.abs(leg.x) < .023 && Math.abs(leg.y) < .004 && Math.abs(leg.z) < .002)
  const seated = c.key.rotation.z
  sample({ key: 0 })
  assert.ok(c.lock.position.y > raised + .05 && c.key.rotation.z > seated + 1.4)
  assert.ok(hit(solids(c.lock), point(.3348, .917, -.98), back, .15))
  const bore = point(.3048, .91, -.5), withKey = hit(solids(c.lock, c.key), bore)
  const z = c.key.position.z
  sample({ key: .62 })
  assert.ok(c.key.visible && c.key.position.z > z + .2)
  sample()
  assert.equal(c.key.visible, false)
  assert.ok(hit(solids(c.lock, c.key), bore).distance > withKey.distance + .12)
  assert.ok(hit(solids(c.lock), bore.clone().add(point(.011, 0, 0))).distance < .54)
  const contact = (shake: number) => {
    const waist = point(.027 * shake, .985, -.854 + .025 * shake)
    sample({ waist, rattle: shake })
    check()
    links.getMatrixAt(13, at)
    const centre = new T.Vector3().setFromMatrixPosition(at)
    assert.ok(centre.z > waist.z + .176 && centre.z < waist.z + .202)
    return centre.y
  }
  assert.ok(contact(1) - contact(-1) > .026)
  sample({ enclosure: 0, lock: 0, key: 0, uncover: 0 })
  assert.deepEqual(links.instanceMatrix.array, initial)
})

test('twenty-three physical loads, reversible impacts and exactly eleven mortared courses', async t => {
  const { s, current: c, sample } = setup(t, 'wall')
  await s.prepare()
  sample()
  assert.equal(c.blocks.length, 23)
  assert.equal(c.blocks[22], c.slab)
  const stores = c.blocks.map(g => g.position.clone())
  assert.ok(stores.every(p => p.x < -.55 && p.z > 0))
  const mortar = s.live.getObjectByName('Eleven courses · lime and sand')!
  const mix = s.live.getObjectByName('Fresh mortar · trowel furrows')!
  const crumbs = s.live.getObjectByName('Dislodged chips · heel and bed')
  const puff = s.live.getObjectByName('Lime flour · puff at the joint')!
  assert.ok(crumbs instanceof T.InstancedMesh && !crumbs.visible && !puff.visible)
  assert.equal(solids(mortar).length, 0)
  const piles = s.walls.map(r => r.slice()), full = mix.position.y
  for (let i = 0; i < 22; i++) {
    const tier = (u: number) => i < 18 ? (i + u) / 2 : 9 + (i - 18 + u) / 4
    for (const u of [0, .36, .61, .89, .96]) {
      sample({ tiers: tier(u) })
      assert.equal(c.active, c.blocks[i])
      assert.equal(c.active.name, 'active')
      const normal = point(0, 0, 1).applyQuaternion(c.active.quaternion)
      const touch = hit(solids(c.active), c.grip.clone().addScaledVector(normal, .1), normal.negate())
      close(touch.distance, .1, .0001)
      if (u === 0) close(c.active.position.distanceTo(stores[i]), 0)
      if (u === .36) assert.ok(c.active.position.y > stores[i].y + .15)
      if (u === .89) assert.ok(crumbs.visible && puff.visible && crumbs.count >= 9 * i)
      if (u === .96) close(c.active.position.z, .04)
    }
  }
  sample({ tiers: 10 })
  assert.equal(c.active, c.slab)
  assert.ok(mix.position.y < full - .1)
  assert.notDeepEqual(s.walls, piles)
  assert.equal(s.walls.length, piles.length)
  assert.ok(!walkable(0, .04, s.bounds, s.walls))
  assert.ok(!walkable(0, -.88, s.bounds, s.walls))
  assert.ok(walkable(0, .86, s.bounds, s.walls))
  assert.equal(crumbs.count, 22 * 9)
  for (const u of [.18, .336, .5, .736, .939, 1]) {
    sample({ tiers: 10, slide: u })
    const normal = point(0, 0, 1).applyQuaternion(c.slab.quaternion)
    close(hit(solids(c.slab), c.grip.clone().addScaledVector(normal, .1), normal.negate()).distance, .1)
  }
  for (let i = 0; i < 11; i++) {
    const stones = c.blocks.filter(g => Math.abs(g.position.y - (i + .5) * .19) < .001)
    assert.equal(stones.length, i === 10 ? 3 : 2)
    const row = new T.Box3()
    for (const g of stones) row.expandByObject(g, true)
    close(row.min.x, -.4572, .013)
    close(row.max.x, .4572, .013)
    close(row.max.z - row.min.z, .25, .009)
    close(row.max.y - row.min.y, .175, .005)
    const wall = solids(...stones, mortar)
    for (const y of [i * .19 + .001, (i + .5) * .19]) {
      for (const x of [-.439, -.204, -.061, .013, .164, .42]) {
        const front = hit(wall, point(x, y, .5))
        assert.ok(front?.object.receiveShadow && front.point.z > .11, `unfilled joint at ${x}, ${y}`)
      }
    }
  }
  const edge = point(.126, 1.9, .5)
  const fresh = hit(solids(mortar), edge).point.z
  sample({ tiers: 10, slide: 1, plaster: 1 })
  assert.ok(hit(solids(mortar), edge).point.z > fresh + .01)
  sample({ tiers: 1.2 })
  assert.equal(c.active, c.blocks[2])
  assert.ok(c.blocks.slice(3).every((g, i) => g.position.distanceTo(stores[i + 3]) < .00001))
  sample()
  assert.deepEqual(s.walls, piles)
  assert.equal(crumbs.count, 0)
})

test('a live flambeau clears the seventh tier and the real opening left beside the canted slab', async t => {
  const { s, current: c, sample } = setup(t, 'midnight', true)
  const torch = flambeau(s, true)
  await s.prepare()
  const { x, z, yaw } = s.secret!
  const approach: Point = [x + 1.45 * Math.sin(yaw), z + 1.45 * Math.cos(yaw)]
  function access() {
    let p = s.start
    for (const next of route(s, p, approach)) {
      assert.ok(clearSegment(p, next, s.walls))
      p = next
    }
    assert.deepEqual(p, approach)
  }
  sample({ tiers: 7 })
  access()
  torch.root.position.set(.013, 1.51, .316)
  torch.root.quaternion.setFromUnitVectors(point(0, 1, 0), point(.216, .43, -.89).normalize())
  torch.burn(1.1, .314, 0)
  s.scene.updateMatrixWorld()
  const bulb = torch.light.getWorldPosition(new T.Vector3())
  const toward = point(0, 1.57, -.84).sub(bulb), actor = toward.length()
  const beam = new T.Raycaster(bulb, toward.normalize(), torch.light.shadow.camera.near, torch.light.distance)
  const receiver = beam.intersectObjects(solids(s.fixed, s.live), false)[0]
  assert.ok(torch.light.castShadow && receiver.distance > actor && receiver.object.receiveShadow)
  const ask = (slide: number) => sample({ p: 89.12, tiers: 10, slide })
  ask(.5)
  const b = new T.Box3().setFromObject(c.slab, true)
  assert.ok(b.max.x < .08 && b.min.z < .15 && b.max.z > .42)
  torch.root.position.set(.196, 1.991, .34)
  torch.root.quaternion.setFromUnitVectors(point(0, 1, 0), back)
  torch.burn(2.25, .24, 0)
  s.scene.updateMatrixWorld()
  const brand = new T.Box3()
  for (const m of solids(torch.root)) brand.expandByObject(m, true)
  assert.ok(brand.min.z < -.09 && brand.max.z > .17)
  assert.ok(brand.min.x > .10 && brand.max.x < .30 && brand.min.y > 1.92 && brand.max.y < 2.07)
  const aperture = () => solids(...c.blocks, s.live.getObjectByName('Eleven courses · lime and sand')!)
  const opening = aperture()
  for (const y of [1.92, 1.96, 1.991, 2.03, 2.07]) for (const u of [.10, .16, .196, .235, .30]) {
    assert.equal(hit(opening, point(u, y, .6)), undefined, `torch obstructed at ${u}, ${y}`)
  }
  for (const [u, y] of [[-.18, 1.991], [.38, 1.991], [.196, 1.867]]) {
    assert.ok(hit(opening, point(u, y, .6)))
  }
  ask(1)
  assert.ok(hit(aperture(), point(.196, 1.991, .6)))
  sample({ p: 89.98, tiers: 10, slide: 1, plaster: 1, rampart: 1, years: 1 })
  access()
  ask(.5)
  assert.equal(hit(aperture(), point(.196, 1.991, .6)), undefined)
})

test('the bearing, loose bones, salts, surface wear and footprints rewind together on direct seeks', async t => {
  const { s, current: c, sample, parts } = setup(t, 'midnight')
  const entry = { p: 89.763, tiers: 10, slide: 1, plaster: 1, rampart: .488 }
  const calls: number[] = []
  s.script = { cues: [], details: [], sample(line) { calls.push(line); sample(entry) } }
  await s.prepare(10000 + entry.p)
  assert.deepEqual(calls, [10000 + entry.p])
  const image = () => {
    const state: unknown[] = [c.grip.toArray(), c.link.toArray(), s.walls.map(r => r.slice())]
    for (const root of parts) root.traverse(o => {
      state.push(o.name, o.visible, o.matrixWorld.toArray())
      if (o instanceof T.InstancedMesh) state.push(o.count, o.instanceMatrix.array.slice())
      if (o instanceof T.Mesh) state.push(o.geometry.drawRange.count, o.material.color.toArray())
    })
    return state
  }
  const direct = image()
  const pile = s.live.getObjectByName('The displaced fourth wall · heap and rampart')!
  const seat = s.live.getObjectByName('Mound of bones · seat')!
  const frost = pile.getObjectByName('Half a century · efflorescence')
  assert.ok(frost instanceof T.InstancedMesh && !frost.visible)
  function cover(left: number, right: number, high: number) {
    const bones = solids(pile)
    let solid = 0, total = 0
    for (let i = 0; i < 16; i++) for (let j = 0; j < 10; j++) {
      if (hit(bones, point(left + (right - left) * (j + .5) / 10, high * (i + .5) / 16, 2), back, 1.82)) solid++
      total++
    }
    return solid / total
  }
  sample({ uncover: 0 })
  const hidden = cover(-1.595, -.615, .85)
  assert.ok(!walkable(-1.26, .85, s.bounds, s.walls))
  close(hit(solids(seat), point(-1.26, .72, .85), point(0, -1, 0)).point.y, .54, .001)
  const load = pile.getObjectByName('First bone lifted clear')!
  for (const [word, palm] of [
    ['pile of bones', point(-1.077, .532, .891)],
    ['Throwing', point(-1.232, .58, .823)],
    ['uncovered', point(-.771, .659, 1.05)],
  ] as const) {
    const p = at(75, word)
    sample({ p, uncover: ease(p, 75.157, 75.54) })
    close(load.getWorldPosition(new T.Vector3()).distanceTo(palm), 0, .001)
    const touch = hit(solids(load), palm.clone().add(point(0, 0, .1)), back, .14)
    assert.ok(touch && touch.point.distanceTo(palm) < .033)
  }
  sample({ tiers: 4 })
  assert.ok(hidden > .72 && cover(-1.595, -.615, .85) < hidden - .26)
  // Clearing the stones moves the low bank far enough into the aisle
  // to let the mason actually stand in front of the second pile.
  assert.ok(walkable(-1.26, .85, s.bounds, s.walls))
  assert.ok(!hit(solids(seat), point(-1.26, .72, .85), point(0, -1, 0)))
  const bearing = hit(solids(seat), point(-1.26, .72, 1.79), point(0, -1, 0))
  close(bearing.point.y, .54, .001)
  assert.ok(!walkable(-1.26, 1.79, s.bounds, s.walls))
  const finishes = surfaceDetail(s)
  assert.ok(finishes.size >= 3)
  const stone = solids(c.slab)[0].material as T.MeshStandardMaterial
  const shared = stock('limestone', 0xffffff, .91, .18)
  assert.ok(stone.map && stone.normalMap && stone.roughnessMap && stone.aoMap && stone.vertexColors)
  assert.notEqual(shared, stone)
  const shader = { ...T.ShaderLib.physical, uniforms: {} } as T.WebGLProgramParametersWithUniforms
  stone.onBeforeCompile(shader, {} as T.WebGLRenderer)
  assert.ok(shader.uniforms.etchMap.value instanceof T.Texture)
  close(shader.uniforms.stockWet.value, .18)
  const color = stone.color.getHex()
  for (const rampart of [0, .12, .323, entry.rampart]) sample({ ...entry, rampart })
  assert.deepEqual(image(), direct)
  sample({ ...entry, rampart: 1, years: 1 })
  assert.ok(frost.visible && frost.count > 40 && cover(-.44, .44, 2.09) > .85)
  assert.ok(!hit(solids(pile), point(-1.26, .72, .85), point(0, -1, 0)))
  assert.ok(!hit(solids(pile), point(-1.26, .72, 1.79), point(0, -1, 0)))
  assert.ok(shader.uniforms.stockWet.value > .9 && color !== stone.color.getHex())
  close(shared.userData.wet, .18)
  sample(entry)
  assert.deepEqual(image(), direct)
  close(shader.uniforms.stockWet.value, .18)
  const checked = new Set<T.BufferGeometry>()
  s.scene.traverse(mesh => {
    if (!(mesh instanceof T.Mesh) || !mesh.castShadow || checked.has(mesh.geometry)) return
    checked.add(mesh.geometry)
    const { position, normal, uv } = mesh.geometry.attributes
    assert.ok(mesh.geometry.index && uv && mesh.receiveShadow, mesh.name)
    for (let i = 0; i < position.count; i++) {
      const length = normal.getX(i) ** 2 + normal.getY(i) ** 2 + normal.getZ(i) ** 2
      if (Math.abs(length - 1) < 1e-5 && Number.isFinite(position.getX(i) + position.getY(i) +
        position.getZ(i) + uv.getX(i) + uv.getY(i))) continue
      assert.fail(`${mesh.name} · invalid surface vertex ${i}`)
    }
  })
  sample({ ...entry, rampart: 1, years: 1 })
  const cost = budget(s, false)
  t.diagnostic(`${cost.total} triangles in the aged assembly, ${cost.draws} draws in view`)
})
