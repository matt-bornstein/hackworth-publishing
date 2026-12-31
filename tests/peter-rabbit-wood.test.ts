import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Group, Mesh, PerspectiveCamera, Points, Raycaster, SkinnedMesh, Vector3, type Object3D } from 'three'
import { volumes } from '../src/volumes/library'
import { at } from '../src/volumes/peter-rabbit/play'
import { actorAt } from '../src/world/acting'
import { walkable } from '../src/world/movement'
import { buildStage } from '../src/world/production'
import { floorPlan } from './floor-plan'
import { budget } from './scene-budget'
import { localStage } from './stage-environment'

const book = volumes.find(({ id }) => id === 'peter-rabbit')!.book
const mother = 'Mrs. Rabbit', girls = ['Flopsy', 'Mopsy', 'Cotton-tail']
const position = (o: Object3D) => o.getWorldPosition(new Vector3())
function part(root: Object3D, name: string) {
  const o = root.getObjectByName(name)
  assert.ok(o, `Missing ${name} in ${root.name}`)
  return o
}
function near(a: Object3D, b: Object3D, tolerance = .00001) {
  const d = position(a).distanceTo(position(b))
  assert.ok(d < tolerance, `${a.name} is ${d} m from ${b.name}`)
}

async function visit(t: TestContext, start: number, into: number, last: number) {
  localStage(t)
  const setting = book.settings[0].find(v => v.line === 10000 + start)!
  const s = await buildStage(setting, 10000 + into)
  t.after(() => s.dispose())
  const prop = (name: string) => part(s.live, name)
  const joint = (role: string, name: string) => part(prop(role), name)
  const cast = s.live.children.filter(o => o.userData.rabbit)
  const seek = (p: number, dt = 0) => {
    s.tick(dt, 10000 + p)
    s.scene.updateMatrixWorld()
    for (const kit of cast) {
      const { x, z } = kit.position
      assert.ok(walkable(x, z, s.bounds, s.walls), `${kit.name} inside scenery at ${p}`)
    }
  }
  // Compare the actual cast AND the severed fruit, tray, bindings, paper
  // tableaux etc. against a direct load on a word in mid-action.
  function state() {
    const result = [...s.walls.flat(), ...s.focus.anchor.matrixWorld.elements]
    for (const o of s.live.children) {
      if (o === s.discovery?.model || o instanceof Points) continue
      o.traverse(n => result.push(...n.matrixWorld.elements, Number(n.visible)))
    }
    assert.ok(result.every(Number.isFinite))
    return result
  }
  s.scene.updateMatrixWorld()
  const first = state()
  for (const p of [start, last]) {
    seek(p)
    seek(into, 3)
    const replay = state()
    assert.equal(replay.length, first.length)
    assert.equal(first.findIndex((n, i) => Math.abs(n - replay[i]) > 1e-6), -1, `Jump to ${into}`)
  }
  const bones = cast.flatMap(o => ['head', 'gripL', 'gripR', 'soleL', 'soleR'].map(name => part(o, name)))
  for (const [p] of s.script!.cues) {
    seek(p - 1e-7)
    const before = bones.map(position)
    seek(p + 1e-7)
    bones.forEach((o, i) => assert.ok(position(o).distanceTo(before[i]) < .0002, `${o.name} jumps at ${p}`))
  }
  seek(start)
  const floor = floorPlan(s)
  assert.ok(floor.area >= 500)
  for (const [x, z] of [[-9.6, 12.22], [6.8, 12.22], [-9.7, -.42], [10.88, -8.18], [-6.94, -9.63]]) {
    assert.ok(floor.reaches(x, z), `No path to ${x}, ${z}`)
  }
  const cost = budget(s, false)
  assert.ok(cost.sets > 10_000_000 && cost.shadow > 8_000_000)
  t.diagnostic(`${s.id}: ${floor.area} m², ${cost.sets} scenery triangles, ${cost.total} with the company`)
  const camera = new PerspectiveCamera(81, .46, .04, 420)
  camera.position.set(s.start[0], 1.588 + s.heightAt(...s.start), s.start[1])
  camera.lookAt(s.look[0], s.lookHeight, s.look[1])
  camera.updateMatrixWorld()
  for (const root of cast) {
    const eye = position(part(root, 'eyeL')).project(camera)
    assert.ok(Math.abs(eye.x) < .95 && Math.abs(eye.y) < .88, `${root.name} off the portrait page`)
  }
  return { s, cast, prop, joint, seek, floor, camera }
}

test('Four little Rabbits · the four faces, the name sequence and an open bank', async t => {
  const { s, prop, joint, seek, floor, camera, cast } = await visit(t, 1, 2.873, 3.999)
  assert.ok(floor.reaches(0, -3.37))
  const solids: Mesh[] = [], checked = new Set()
  s.fixed.traverseVisible(o => {
    if (!(o instanceof Mesh) || o.material.transparent) return
    solids.push(o)
    if (checked.has(o.geometry)) return
    checked.add(o.geometry)
    const n = o.geometry.attributes.normal, a = new Vector3()
    for (let i = 0; i < n.count; i++) {
      if (!(Math.abs(a.fromBufferAttribute(n, i).lengthSq() - 1) < 1e-5)) assert.fail(`${o.name} normal ${i}`)
    }
  })
  for (const y of [.41, 1.588, 1.92]) {
    const ray = new Raycaster(new Vector3(0, y, 2.1), new Vector3(0, 0, -1), 0, 5.71)
    assert.equal(ray.intersectObjects(solids, false).length, 0, `Sealed earth at ${y}`)
  }
  const roof = new Raycaster(new Vector3(0, 0, -.6), new Vector3(0, 1, 0), 1.94, 2.7)
  assert.ok(roof.intersectObjects(solids, false)[0]?.object.receiveShadow)
  for (const name of [...girls, 'Peter']) {
    const blockers = [...solids]
    for (const kit of cast) if (kit.name !== name) {
      kit.traverseVisible(o => { if (o instanceof SkinnedMesh) blockers.push(o) })
    }
    const view = position(joint(name, 'eyeL')).sub(camera.position)
    const line = new Raycaster(camera.position, view.clone().normalize(), 0, view.length() - .02)
    assert.equal(line.intersectObjects(blockers, false).length, 0, `Hidden at entry: ${name}`)
  }
  const butterfly = prop('A small tortoiseshell')
  for (const name of [...girls, 'Peter']) {
    seek(at(2, name))
    near(butterfly, joint(name, 'noseTip'))
    assert.ok(position(s.focus.anchor).setY(0).distanceTo(position(butterfly).setY(0)) < .14)
  }
  const back = position(prop(mother))
  seek(3.569)
  assert.ok(position(prop(mother)).z - back.z > 3)
  assert.equal(s.focus.line, 10003)
  assert.ok(s.focus.label.includes('fir'))
})

test('The warning · a trug changes paws, the paper leaf folds, the brass stud fastens', async t => {
  const { s, prop, joint, seek } = await visit(t, 4, 5.481, 5.998)
  const bow = prop('Flopsy’s little basket · hand rest')
  for (const girl of girls) assert.ok(joint(girl, 'Red cloak').visible)
  seek(4.164)
  near(bow, joint(mother, 'gripR'), .027)
  near(bow, joint('Flopsy', 'gripR'), .027)
  const leaf = prop('Father · a warning in cut paper')
  assert.ok(!leaf.visible)
  seek(4.69)
  assert.ok(leaf.visible && prop('A paper rabbit on the path').visible)
  const open = s.walls.flat()
  seek(4.959)
  assert.ok(!prop('A paper rabbit on the path').visible && prop('The blue pie dish').visible)
  assert.notDeepEqual(s.walls.flat(), open)
  seek(4.69)
  assert.deepEqual(s.walls.flat(), open)
  for (const p of [5.335, 5.431, 5.566, 5.389]) {
    seek(p)
    assert.ok(!leaf.visible && s.focus.anchor === prop('Peter'))
    near(joint('Peter', 'button'), joint(mother, 'gripL'))
    near(bow, joint('Flopsy', 'gripR'), .027)
  }
  seek(5.979)
  assert.ok(prop('Peter').position.x > 3 && girls.every(name => prop(name).position.x < -4))
  assert.ok(joint('Peter', 'Blue jacket').visible && joint('Peter', 'Shoe L').visible && joint('Peter', 'Shoe R').visible)
})

test('The baker · both hands on the tray, one loaf and precisely five currant buns', async t => {
  const { prop, joint, seek, floor, camera } = await visit(t, 6, 6.924, 6.999)
  assert.ok(floor.reaches(5.3, -2.65) && floor.reaches(2.88, -4.1))
  const basket = prop('Mrs. Rabbit’s market basket'), rest = part(basket, `${basket.name} · hand rest`)
  const umbrella = prop('Folded green umbrella'), baker = prop('The baker')
  assert.ok(baker instanceof Group)
  const board = prop('The baker’s serving board')
  const loaves = [prop('Brown loaf'), ...Array.from({ length: 5 }, (_, i) => prop(`Currant bun ${i + 1}`))]
  const packed = () => loaves.filter(piece => {
    const { x, y, z } = basket.worldToLocal(position(piece))
    return Math.abs(x) < .26 && Math.abs(z) < .18 && y > .052 && y < .247
  }).length
  assert.ok(Math.abs(position(basket).y) < .006)
  assert.ok(joint(mother, 'Outing').visible && joint(mother, 'Apron').visible)
  for (const item of loaves) assert.ok(board.worldToLocal(position(item)).y < .11)
  const skin = part(baker, 'Face')
  assert.ok(skin instanceof SkinnedMesh)
  const fingers = new Map<string, number[]>()
  for (const i of new Set<number>(skin.geometry.index!.array)) {
    const bone = skin.skeleton.bones[skin.geometry.attributes.skinIndex.getX(i)].name
    const digit = /^f(\d)\d([LR])$/.exec(bone)
    if (!digit) continue
    const key = digit[2] + digit[1]
    if (!fingers.has(key)) fingers.set(key, [])
    fingers.get(key)!.push(i)
  }
  assert.equal(fingers.size, 10)
  for (const p of [6.29, 6.485, 6.621, 6.71, 6.77, 6.924, 6.998]) {
    seek(p)
    near(joint(mother, 'gripL'), rest)
    near(joint(mother, 'gripR'), umbrella)
    near(actorAt(baker)!.leftHand, prop('Left tray grip'))
    near(actorAt(baker)!.rightHand, prop('Right tray grip'))
    // The fingers wrap the 20 mm rails along the board's local Z axis.
    // Both wrist centres can still match while a thumb cuts through a rail.
    for (const [digit, vertices] of fingers) {
      const grip = prop(digit[0] === 'L' ? 'Left tray grip' : 'Right tray grip')
      const toRail = grip.matrixWorld.clone().invert().multiply(skin.matrixWorld)
      const q = new Vector3()
      let radius = Infinity
      for (const i of vertices) {
        skin.getVertexPosition(i, q).applyMatrix4(toRail)
        radius = Math.min(radius, Math.hypot(q.x, q.y))
      }
      assert.ok(radius > .0185 && radius < .0235, `${digit} misses tray at ${p}: ${radius}`)
    }
    assert.ok(position(umbrella).y > .8)
  }
  assert.equal(packed(), 6)
  const bodice: Mesh[] = []
  prop(mother).traverseVisible(m => { if (m instanceof SkinnedMesh) bodice.push(m) })
  const line = position(loaves[0]).sub(camera.position)
  const ray = new Raycaster(camera.position, line.clone().normalize(), 0, line.length())
  assert.equal(ray.intersectObjects(bodice, false).length, 0, 'Mother hides the purchase at entry')
  seek(6.816)
  assert.equal(packed(), 1)
  seek(6.51)
  assert.equal(packed(), 0)
})

test('The lane · blackbird at the trug, cane to paw to fruit basket on all three sisters', async t => {
  const { s, cast, prop, joint, seek } = await visit(t, 7, 7.829, 7.9999)
  assert.deepEqual(cast.map(kit => kit.name), girls)
  const birds = s.live.children.filter(o => o.userData.species === 'blackbird')
  assert.equal(birds.length, 2)
  const first = prop('The first berry basket'), shared = prop('The sisters’ shared trug')
  seek(7.314)
  const bill = first.worldToLocal(position(part(birds.find(b => b.userData.variant === 1)!, 'mouth')))
  assert.ok(bill.y < .293 && Math.hypot(bill.x, bill.z) < .2)
  girls.forEach((id, i) => {
    assert.ok(!joint(id, 'Red cloak').visible)
    const fruit = prop(`${id} · picked blackberries`), tip = prop(`${id} · fruit spur`)
    const release = [7.718, 7.793, 7.863][i]
    seek(release)
    near(fruit, tip)
    const pulled = position(tip)
    for (const p of [release, release + .043, release + .084]) {
      seek(p)
      near(fruit, joint(id, i === 2 ? 'gripR' : 'gripL'))
    }
    assert.ok(position(tip).distanceTo(pulled) > .075)
    seek(7.99999)
    const { x, y, z } = (i ? shared : first).worldToLocal(position(fruit))
    assert.ok(y < .293 && Math.hypot(x, z) < .19)
    seek(7.1)
    near(fruit, tip)
  })
})

test('Home · a continuous forward run on four bare feet with no look back', async t => {
  const { s, prop, joint, seek } = await visit(t, 31, 31.491, 31.999)
  const peter = prop('Peter'), head = joint('Peter', 'head')
  for (const garment of ['Blue jacket', 'Shoe L', 'Shoe R']) assert.ok(!joint('Peter', garment).visible)
  let last = position(peter)
  for (let i = 1; i <= 42; i++) {
    seek(31 + i / 50)
    const next = position(peter), motion = next.clone().sub(last)
    assert.ok(motion.length() > .043 && motion.dot(head.getWorldDirection(new Vector3())) > 0)
    assert.ok(s.focus.anchor === head && position(head).y < .59)
    last = next
  }
  seek(31.96)
  assert.ok(position(peter).z < -.24 && Math.abs(position(peter).x) < .1)
})
