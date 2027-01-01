import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  Box3, DataTexture, Group, Mesh, PerspectiveCamera, Raycaster, SkinnedMesh, Vector3, type Object3D,
} from 'three'
import { updateCastDetail } from '../src/cast'
import { measure } from '../src/cast/fitting/scalp'
import { baker, gardener, plantedDibber, type BakerPose, type GardenPose } from '../src/cast/peter-rabbit/gardener'
import { point, vec, type Hand } from '../src/cast/pose'
import { isPortrait, portraitFor } from '../src/cast/portrait'
import { refine, type Surface } from '../src/cast/refine'
import { settings } from '../src/volumes/peter-rabbit/story'
import { actorAt } from '../src/world/acting'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const visit = settings[0].find(v => v.beat === 'rake')!
const near = (a: Vector3, b: Vector3, epsilon = .00001) =>
  assert.ok(a.distanceTo(b) < epsilon, `${a.toArray()} ≠ ${b.toArray()}`)

// An isolated platform with the production's ordering: cue the marks, run
// the shared pose pass, then the director's arm, face and costume work.
async function platform(t: TestContext, first: GardenPose = { action: 'idle' }) {
  localStage(t)
  const s = new Stage({ ...visit, async load() { throw new Error('Unexpected set load') } })
  t.after(() => s.dispose())
  const actors: ((t: number, line: number) => void)[] = [], details: typeof actors = []
  let pose = first, offer: BakerPose = {}
  s.script = {
    actors, details, cues: [[11, 'Look up'], [12, 'Plant'], [12.5, 'Jump']],
    sample(line) {
      worker.pose(pose)
      shop.pose(offer)
      actors.forEach(solve => solve(line - visit.line, line))
      details.forEach(solve => solve(line - visit.line, line))
    },
  }
  const worker = gardener(s), shop = baker(s)
  shop.root.position.x = 2
  await s.prepare(visit.line + 1.44)
  s.scene.updateMatrixWorld(true)
  function sample(p: GardenPose, q: BakerPose = {}, line = .19) {
    pose = p
    offer = q
    s.tick(.007, visit.line + line)
    s.scene.updateMatrixWorld(true)
  }
  return { s, worker, shop, sample }
}

function skin(node: Object3D, name: string) {
  const part = node.getObjectByName(name)
  assert.ok(part instanceof SkinnedMesh, name)
  return part
}

function bind(part: SkinnedMesh, name: string) {
  const index = part.skeleton.bones.findIndex(b => b.name === name)
  return new Vector3().setFromMatrixPosition(part.skeleton.boneInverses[index]).negate()
}

function hairline(root: Object3D) {
  const head = skin(root, 'Face'), hair = skin(root, 'Hair')
  const centre = bind(head, 'head').setY(bind(head, 'eyeL').y)
  const surface = measure(head.geometry, centre)
  const { roots, hairline } = hair.geometry.userData
  assert.ok(roots.length > 180 && hairline.length >= 240)
  const q = new Vector3()
  for (const i of [...roots, ...hairline]) {
    q.fromBufferAttribute(hair.geometry.attributes.position, i).sub(centre)
    const length = q.length(), seat = surface(q.normalize()) - length
    assert.ok(seat > .0001 && seat < .001, `${root.name}: floating hair root ${i}`)
  }
}

function eyes(root: Object3D, readers: boolean) {
  const face = skin(root, 'Face'), eyes = skin(root, 'Eyes')
  const forward = root.getObjectByName('head')!.getWorldDirection(new Vector3())
  for (const name of ['eyeL', 'eyeR']) {
    const origin = point(root.getObjectByName(name)!).addScaledVector(forward, .49)
    const ray = new Raycaster(origin, forward.clone().negate(), 0, .53)
    const hit = ray.intersectObject(eyes, false)[0]
    assert.ok(hit)
    ray.far = hit.distance
    if (readers) {
      assert.ok(ray.intersectObject(skin(root, 'McGregor’s little convex lenses'), false).length)
      assert.equal(ray.intersectObject(skin(root, 'Halfpenny readers · bridge and hinges'), false).length, 0)
    }
    for (const blink of [0, 1, 0]) {
      face.morphTargetInfluences![face.morphTargetDictionary!.blink] = blink
      const shut = ray.intersectObject(face, false).some(h => face.geometry.attributes.color.getW(h.face!.a) < .95)
      assert.equal(shut, !!blink, `${root.name}: ${name}`)
    }
  }
}

function inventory(root: Object3D) {
  const face = skin(root, 'Face')
  assert.equal(face.skeleton.bones.length, 54)
  assert.deepEqual(Object.keys(face.morphTargetDictionary!), ['blink', 'speak', 'round', 'smile', 'brow', 'grief'])
  assert.deepEqual(Object.keys(skin(root, 'Fabric').morphTargetDictionary!), ['sit', 'kneel'])
  let triangles = 0
  root.traverse(o => {
    if (!(o instanceof SkinnedMesh)) return
    assert.equal(o.skeleton, face.skeleton)
    const { attributes: { position, normal, uv }, index } = o.geometry
    assert.ok(index?.array instanceof Uint16Array && position.count < 65535 && uv.count === position.count)
    assert.ok(position.array.every(Number.isFinite))
    for (const i of index.array) {
      if (!(normal.getX(i) || normal.getY(i) || normal.getZ(i))) assert.fail(`${o.name} normal ${i}`)
    }
    triangles += index.count / 3
  })
  return triangles
}

test('Two distinct fitted humans keep their eyes, grips and costumes through real buffer swaps', async t => {
  const prior = globalThis.Worker
  class DetailWorker {
    onmessage?: (e: { data: Surface[] }) => void
    postMessage(parts: Surface[]) { this.onmessage!({ data: parts.map(refine) }) }
    terminate() {}
  }
  Object.assign(globalThis, { Worker: DetailWorker })
  t.after(() => Object.assign(globalThis, { Worker: prior }))
  const { worker, shop, s } = await platform(t)
  const a = actorAt(worker.root)!, b = actorAt(shop.root)!
  const counts: number[] = []
  for (const [person, name] of [[a, 'Mr. McGregor'], [b, 'The baker']] as const) {
    const root = person.root
    assert.ok(isPortrait(root.name) && root.name.startsWith('peter-rabbit:'))
    assert.equal(portraitFor(root.name).donor, 'nick')
    assert.equal(portraitFor(root.name).name, name)
    counts.push(inventory(root))
    hairline(root)
    eyes(root, person === a)
    for (const key of ['Fabric', 'Hair', 'Face']) {
      assert.ok(skin(root, key).material.normalMap instanceof DataTexture)
    }
  }
  assert.ok(counts[0] > 340000 && counts[1] > 135000)
  const span = (root: Object3D, name: string, bone: string) => {
    const { geometry, skeleton } = skin(root, name), { skinIndex, position } = geometry.attributes
    let width = 0
    for (const i of geometry.index!.array) {
      if (skeleton.bones[skinIndex.getX(i)].name === bone) width = Math.max(width, Math.abs(position.getX(i)))
    }
    return width
  }
  for (const [name, joint] of [['Face', 'head'], ['Fabric', 'waist']]) {
    assert.ok(span(a.root, name, joint) - span(b.root, name, joint) > .01, name)
    assert.notEqual(skin(a.root, name).geometry, skin(b.root, name).geometry)
  }
  const hand = a.rightHand, before = worker.grip('right')
  const camera = new PerspectiveCamera(59, 1.6, .04, 220)
  camera.position.set(1, 1.59, 4.2)
  for (let i = 0; i < 4; i++) updateCastDetail(camera, s.scene)
  assert.ok(inventory(a.root) > 640000 && inventory(b.root) > 315000)
  eyes(a.root, true)
  assert.equal(hand, actorAt(worker.root)!.rightHand)
  near(worker.grip('right'), before)
  camera.position.z = 20
  updateCastDetail(camera, s.scene)
  assert.deepEqual([inventory(a.root), inventory(b.root)], counts)
})

function floorOf(m: SkinnedMesh, bone: RegExp) {
  const { position, skinIndex } = m.geometry.attributes
  let y = Infinity
  const v = new Vector3()
  for (let i = 0; i < position.count; i++) {
    if (!bone.test(m.skeleton.bones[skinIndex.getX(i)].name)) continue
    y = Math.min(y, m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld).y)
  }
  return y
}

// The grip socket alone cannot establish that the fingers actually close
// around the wood. Measure all five digits in the working shaft's frame.
function fingers(root: Object3D, tool: Object3D, side: Hand, low = .0155, high = .0196) {
  const face = skin(root, 'Face'), { skinIndex } = face.geometry.attributes
  const hand = side === 'left' ? 'L' : 'R', q = new Vector3()
  const toTool = tool.matrixWorld.clone().invert().multiply(face.matrixWorld)
  const radii = Array<number>(5).fill(Infinity)
  for (const i of new Set<number>(face.geometry.index!.array)) {
    const bone = face.skeleton.bones[skinIndex.getX(i)].name
    if (!/^f\d\d/.test(bone) || !bone.endsWith(hand)) continue
    face.getVertexPosition(i, q).applyMatrix4(toTool)
    const n = Number(bone[1]) - 1
    radii[n] = Math.min(radii[n], Math.hypot(q.x, q.z))
  }
  assert.ok(radii.every(r => r > low && r < high), `${tool.name}: ${radii}`)
}

// Check the swept volumes of the tools against the fitted cloth, not
// only their grip axes against the two hand sockets.
function clearance(m: SkinnedMesh, item: Object3D, start: number, end: number, limit: number) {
  const toTool = item.matrixWorld.clone().invert().multiply(m.matrixWorld), q = new Vector3()
  for (let i = 0; i < m.geometry.attributes.position.count; i++) {
    m.getVertexPosition(i, q).applyMatrix4(toTool)
    if (q.y >= start && q.y <= end && Math.hypot(q.x, q.z) < limit) {
      assert.fail(`${item.name} pierces ${m.name} at vertex ${i}`)
    }
  }
}

test('Hands and knees → rake → running stride; shout reaches the moustache and rewinds', async t => {
  const { worker, sample, s } = await platform(t, { action: 'plant', stroke: .5 })
  const { root, tools: { dibber, rake } } = worker
  const face = skin(root, 'Face'), whiskers = skin(root, 'Snow-white moustache')
  near(point(dibber), vec(-.33, 0, 1.4))
  const dropped = plantedDibber(s.live)
  dropped.position.copy(point(dibber))
  near(point(dropped.right), point(dibber.right))
  near(worker.grip('right'), point(dibber.right))
  fingers(root, dibber.right, 'right')
  assert.ok(Math.abs(floorOf(face, /^f\d\dL$/)) < .003)
  for (const joint of [/^calfL$/, /^calfR$/]) {
    assert.ok(Math.abs(floorOf(skin(root, 'Fustian wales and mended knees'), joint)) < .003)
  }
  assert.deepEqual(skin(root, 'Fabric').morphTargetInfluences, [0, 1])
  let last = worker.grip('right')
  for (let i = 0; i <= 120; i++) {
    const rise = i / 120
    sample({ action: 'plant', stroke: .5, rise })
    const grip = worker.grip('right')
    assert.ok(grip.distanceTo(last) < .084, `jump at ${rise}`)
    if (rise >= .31) near(grip, point(rake.right))
    if (rise >= .31 && i % 12 === 0) clearance(skin(root, 'Fabric'), rake, -.497, .991, .019)
    last = grip
  }
  sample({ action: 'rake', speak: 1 })
  near(worker.grip('right'), last)
  fingers(root, rake.right, 'right')
  assert.equal(dibber.visible, false)
  assert.ok(point(rake, 0, 1).y > 4)
  const voice = face.morphTargetDictionary!.speak
  assert.ok(face.morphTargetInfluences![voice] > .5)
  assert.equal(whiskers.morphTargetInfluences![voice], face.morphTargetInfluences![voice])
  const foot = (steps: number) => {
    root.position.z = 2.844 * steps
    sample({ action: 'rake', stroke: steps, steps, walk: 1 })
    near(worker.grip('right'), point(rake))
    assert.ok(Math.abs(floorOf(skin(root, 'Hobnails and eyelets'), /^footL$/)) < .001)
    return point(root.getObjectByName('footL')!)
  }
  near(foot(.047), foot(.358))
  sample({ action: 'rake', stroke: .75, walk: 1, steps: .75 })
  clearance(skin(root, 'Fabric'), rake, -.497, .991, .019)
  root.position.z = 0
  sample({ action: 'plant', stroke: .5 })
  assert.equal(whiskers.morphTargetInfluences![voice], 0)
  near(point(dibber), vec(-.33, 0, 1.4))
})

test('An open sieve weave, a swinging clog and a level cutting edge have real contact', async t => {
  const { worker, sample } = await platform(t)
  const { root, tools: { sieve, hoe } } = worker
  const check = (tool: typeof sieve) => {
    near(worker.grip('left'), point(tool.left!))
    near(worker.grip('right'), point(tool.right))
  }
  for (let i = 0; i <= 50; i++) {
    sample({ action: 'sieve', stroke: i / 50, walk: 1, steps: i / 13 })
    check(sieve)
    if (i % 5 === 0) clearance(skin(root, 'Trim'), sieve, 0, .126, .372)
  }
  near(point(sieve), vec(0, .035, 1.4))
  for (const side of ['right', 'left'] as const) fingers(root, sieve[side]!, side)
  const wires = sieve.getObjectByName('Sieve · interlaced wire')
  assert.ok(wires instanceof Mesh)
  const cast = (x: number) => new Raycaster(point(sieve, x, .3, .0145), vec(0, -1, 0), .1, .53)
    .intersectObject(wires, false)
  assert.ok(cast(0).length)
  assert.equal(cast(.0145).length, 0)
  sample({ action: 'stamp', stroke: .421 })
  assert.ok(point(worker.sole).y > .58)
  assert.equal(sieve.visible, false)
  sample({ action: 'stamp', stroke: .72 })
  near(point(worker.sole), vec(-.26, .018, 1.31), .003)
  assert.ok(Math.abs(floorOf(skin(root, 'Hobnails and eyelets'), /^footR$/)) < .001)
  sample({ action: 'hoe', stroke: 0 })
  assert.ok(point(worker.edge).y > .3)
  let depth = 2
  const blade = hoe.getObjectByName('Hoe · sharpened draw blade')!
  for (let i = 0; i <= 24; i++) {
    sample({ action: 'hoe', stroke: .24 + .02 * i })
    check(hoe)
    const edge = point(worker.edge)
    assert.ok(edge.z < depth && Math.abs(new Box3().setFromObject(blade, true).min.y) < .001)
    depth = edge.z
  }
  near(point(hoe), vec(0, 0, 1.2))
  for (const side of ['right', 'left'] as const) fingers(root, hoe[side]!, side)
  sample({ action: 'hoe', stroke: 1 })
  assert.ok(point(worker.edge).y > .3)
})

test('Rotated world-space handoffs and direct entry survive a reverse seek', async t => {
  const initial: GardenPose = { action: 'sieve', stroke: .671, turn: .3, pitch: .88 }
  const { worker, shop, sample } = await platform(t, initial)
  function capture() {
    const snapshot: number[] = []
    worker.root.traverse(o => {
      snapshot.push(...o.matrixWorld.elements, Number(o.visible))
      if (o instanceof SkinnedMesh) snapshot.push(...o.morphTargetInfluences ?? [])
    })
    assert.ok(snapshot.every(Number.isFinite))
    return snapshot
  }
  const direct = capture()
  worker.root.position.set(-4, 0, 7)
  worker.root.rotation.y = -1.18
  shop.root.rotation.y = .784
  const pot = point(worker.root, -.398, .214, .713)
  const tray = {
    left: point(shop.root, .195, .87, .71), right: point(shop.root, -.195, .87, .71), stroke: 1, trayTilt: .559,
  }
  sample({ action: 'search', right: pot }, tray)
  near(worker.grip('right'), pot)
  near(shop.grip('left'), tray.left)
  near(shop.grip('right'), tray.right)
  const rail = new Group()
  rail.rotation.set(Math.PI / 2 + tray.trayTilt, shop.root.rotation.y, 0, 'YXZ')
  for (const side of ['left', 'right'] as const) {
    rail.position.copy(tray[side])
    rail.updateMatrixWorld(true)
    fingers(shop.root, rail, side, .0185, .0235)
  }
  const sleeve = point(worker.root, .267, 1.31, .562)
  sample({ action: 'hang', stroke: .83, left: sleeve })
  near(worker.grip('left'), sleeve)
  near(worker.grip('right'), point(worker.root, -.38 / 1.8, 2.55 / 1.8, 1.05 / 1.8))
  sample({ action: 'hang', stroke: 1, left: sleeve, reach: 0 })
  const rest = worker.grip('left')
  sample({ action: 'idle' })
  near(worker.grip('left'), rest)
  worker.root.position.set(0, 0, 0)
  worker.root.rotation.y = 0
  sample({ action: 'rake', walk: 1, steps: 12.73, speak: .8 })
  sample(initial)
  assert.deepEqual(capture(), direct)
  sample(initial, {}, 1.95)
  assert.deepEqual(capture(), direct)
})
