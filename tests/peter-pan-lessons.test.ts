import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Box3, Group, InstancedMesh, Matrix4, PointLight, Quaternion, Raycaster, SkinnedMesh, type Object3D, type Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { play } from '../src/volumes/peter-pan/lessons'
import { nursery, type Nursery } from '../src/volumes/peter-pan/nursery'
import { settings } from '../src/volumes/peter-pan/story'
import { at } from '../src/volumes/peter-pan/time'
import { actorAt } from '../src/world/acting'
import { walkable } from '../src/world/movement'
import { Stage } from '../src/world/stage'
import { checkRoomAccess } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

const visits = settings[2].filter(v => v.venue === 'nursery' && v.start >= 48)
const chapter = volumes.find(v => v.id === 'peter-pan')!.book.settings[2]
const word = (n: number, phrase: string) => at(3, n, phrase)

function player(s: Stage, name: string) {
  const pivot = s.live.children.find(o => o.userData.person === name)
  assert.ok(pivot instanceof Group, name)
  const body = actorAt(pivot)!
  const skin = body.root.getObjectByName('Face') as SkinnedMesh
  const bone = (id: string) => skin.skeleton.getBoneByName(id)!
  const joint = (id: string, x = 0, y = 0, z = 0) => point(bone(id), x, y, z)
  const hand = (which: 'R' | 'L') => point(which === 'R' ? body.rightHand : body.leftHand)
  const eyes = () => joint('eyeR').lerp(joint('eyeL'), .5)
  const face = (id: string) => skin.morphTargetInfluences![skin.morphTargetDictionary![id]]
  const cheek = (k: number) => eyes().add(vec(k * .049, -.035, -.003)
    .applyQuaternion(bone('head').getWorldQuaternion(new Quaternion())))
  return { name, pivot, skin, bone, joint, hand, eyes, face, cheek }
}
type Player = ReturnType<typeof player>

function measure(d: Direction, n: Nursery) {
  const { s } = d
  const peter = player(s, 'peter'), wendy = player(s, 'wendy'), tink = player(s, 'tink')
  const john = player(s, 'john'), michael = player(s, 'michael')
  const people = [peter, wendy, tink, john, michael]
  if (d.start === 143) people.push(player(s, 'liza'))
  if (d.start === 188) people.push(player(s, 'mary'), player(s, 'george'))
  function object(name: string) {
    const o = s.live.getObjectByName(name)
    assert.ok(o, `${s.id} · ${name}`)
    return o
  }
  const silver = object('thimble'), brass = object('acorn'), hat = object('topper')
  function seek(p: number) {
    assert.ok(p >= d.start && p < d.end)
    s.tick(.137, 30000 + p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.anchor.visible && s.focus.label)
  }
  function snapshot() {
    const data = [s.exposure, ...s.walls.flat()]
    function record(o: Object3D) { data.push(...o.matrixWorld.elements, +o.visible) }
    for (const a of people) {
      record(a.pivot)
      data.push(...a.skin.morphTargetInfluences!)
      a.skin.skeleton.bones.forEach(record)
    }
    for (const o of [silver, brass, hat, n.john.cover, n.drawers[0], n.left, n.right, n.knob, n.tap, s.focus.anchor]) record(o)
    const dog = s.live.getObjectByName('nana')
    if (dog) {
      record(dog)
      record(dog.getObjectByName('collar')!)
      record(dog.getObjectByName('bonnet')!)
    }
    s.scene.traverse(o => { if (o instanceof PointLight) data.push(o.intensity) })
    for (const name of ['Gold on Peter’s palm', 'The pulled curl', 'The kitchen lead',
      'Seven broken links', 'One laugh · a thousand pieces', 'The little stars blow in']) {
      const cloud = s.live.getObjectByName(name)
      if (cloud instanceof InstancedMesh && cloud.visible) data.push(...cloud.instanceMatrix.array.slice(0, 16 * cloud.count))
    }
    assert.ok(data.every(Number.isFinite), s.id)
    return data
  }
  return { s, d, n, peter, wendy, tink, john, michael, people, object, silver, brass, hat, seek, snapshot }
}
type Marks = ReturnType<typeof measure>

function near(a: Vector3, b: Vector3, mm: number, label: string) {
  const gap = a.distanceTo(b) * 1000
  assert.ok(gap <= mm, `${label}: ${gap.toFixed(2)} mm (limit ${mm})`)
}

function instance(o: Object3D, i: number) {
  assert.ok(o instanceof InstancedMesh)
  const matrix = new Matrix4()
  o.getMatrixAt(i, matrix)
  return vec(0, 0, 0).setFromMatrixPosition(matrix.premultiply(o.matrixWorld))
}

// A perfectly repeatable handoff can still jump from one hand to another.
// Straddle the words that change supports, and inspect world positions
// rather than the animated parents' local transforms.
function continuous({ d, people, silver, brass, hat, n }: Marks) {
  const joints = ['hips', 'head', 'handL', 'handR', 'footL', 'footR']
  const objects = [silver, brass, hat, n.john.cover, n.handles[0], n.latch,
    ...people.flatMap(a => joints.map(a.bone))]
  for (const [p] of d.cues.slice(1)) {
    d.sample(30000 + p - 1e-7)
    const before = objects.map(o => point(o))
    d.sample(30000 + p + 1e-7)
    objects.forEach((o, i) => near(point(o), before[i], 2, `${o.name} jumps at ${p}`))
  }
}

// Probe vertices of the fitted thumbs and forefingers. A prop exactly on
// the grip socket can otherwise float between the fingers of an open hand.
function fingers(a: Player, side: string, item: Object3D) {
  const { skin } = a
  const transform = item.matrixWorld.clone().invert().multiply(skin.matrixWorld)
  const closest = [Infinity, Infinity]
  const v = vec(0, 0, 0), { skinIndex } = skin.geometry.attributes
  for (const i of new Set(skin.geometry.index!.array)) {
    const bone = skin.skeleton.bones[skinIndex.getX(i)].name
    if (!/^f[12][23]/.test(bone) || !bone.endsWith(side)) continue
    const finger = Number(bone[1]) - 1
    skin.getVertexPosition(i, v).applyMatrix4(transform)
    closest[finger] = Math.min(closest[finger], v.length())
  }
  for (const m of closest) assert.ok(m > .006 && m < .016,
    `${a.name} ${item.name}: thumb and index distances ${closest.map(x => (x * 1000).toFixed(2))} mm`)
}

function exchange({ seek, wendy, peter, silver, brass, object }: Marks) {
  seek(48)
  const pillow = wendy.eyes(), start = point(silver)
  near(point(object('needle')), start, 119, 'the needle and thimble lie together')
  seek(51.583)
  assert.ok(wendy.eyes().y > pillow.y + .267)
  assert.ok(Math.abs(wendy.joint('hips').y - .631) < .009)
  seek(53.761)
  near(point(silver), wendy.hand('R'), .5, 'Wendy lifts the silver')
  fingers(wendy, 'R', silver)
  seek(53.969)
  near(point(silver), peter.hand('R'), .5, 'Peter takes it')
  fingers(peter, 'R', silver)
  seek(word(54, 'dropped'))
  near(point(brass), peter.hand('R'), .5, 'acorn before release')
  fingers(peter, 'R', brass)
  const y = brass.position.y
  seek(54.461)
  assert.ok(brass.position.y < y - .021 && brass.position.y > wendy.hand('L').y + .012)
  seek(54.55)
  near(point(brass), wendy.hand('L'), .5, 'the catching hand')
  fingers(wendy, 'L', brass)
  seek(54.859)
  near(point(object('nape')), wendy.joint('neck', 0, -.008, -.035), .5, 'chain follows the neck')
  assert.ok(brass.position.distanceTo(wendy.hand('L')) > .038)
  seek(51)
  near(point(silver), start, .01, 'rewind returns the silver to the needle')
}

function drawer({ n, seek, peter, wendy, tink }: Marks) {
  seek(word(66, 'clutching'))
  near(wendy.hand('R'), peter.joint('elbowL').lerp(peter.joint('armL'), .32), 14, 'the sleeve')
  for (const p of [word(71, 'drawer'), 71.976, 72.023, 72.11, 72.47, 72.764]) {
    seek(p)
    near(peter.hand('R'), point(n.handles[0]), 4, `moving knob at ${p}`)
  }
  seek(72.11)
  assert.ok(n.drawers[0].position.z > -2.94 && tink.pivot.position.y < 1)
  seek(72.34)
  assert.ok(tink.pivot.position.y > 2.28)
  seek(word(74, 'lovely'))
  near(point(tink.pivot), point(n.clock), .01, 'cuckoo ledge')
  assert.ok(tink.face('brow') < 0 && wendy.face('smile') > .4)
  seek(80.492)
  assert.ok(tink.pivot.position.x < -4.25)
  seek(68)
  near(point(tink.pivot), point(n.drawers[0], 0, -.063, .17), .01, 'back inside the drawer')
}

function blankets({ s, n, seek, john, peter }: Marks) {
  const cover = n.john.cover
  seek(88)
  assert.ok(Math.abs(peter.joint('hips').y - .531) < .01)
  seek(word(93, 'out of bed'))
  const toe = peter.joint('footR', 0, -.037, .179)
  const cloth = new Raycaster(toe.clone().add(vec(0, 0, -.1)), vec(0, 0, 1), .001, .25).intersectObject(cover)[0]
  assert.ok(cloth, 'kick must land on the hanging hem')
  near(toe, cloth.point, 29, 'foot to the quilt')
  const head = john.eyes()
  seek(93.143)
  assert.ok(cover.position.z > 2.63 && cover.position.y > 0 && cover.position.y < .55)
  seek(93.618)
  near(cover.position, vec(3.1, 0, 3.24), .1, 'blankets land on the rug')
  assert.ok(john.eyes().y < .25 && john.eyes().z > head.z + 1.04 && john.face('blink') > .95)
  assert.ok(!walkable(3.1, 3.24, s.bounds, s.walls))
  seek(92)
  near(cover.position, vec(3.1, .55, 2.1), .1, 'rewind restores the bed')
  assert.ok(walkable(3.1, 3.24, s.bounds, s.walls))
}

function curl({ seek, silver, peter, wendy, tink, object }: Marks) {
  seek(94.956)
  near(point(silver), peter.hand('R'), .1, 'return offered')
  seek(word(97, 'kissed'))
  near(wendy.joint('lips'), peter.cheek(-1), 5, 'first cheek')
  seek(word(100, 'thimbled'))
  near(peter.joint('lips'), wendy.cheek(1), 5, 'other cheek')
  const lock = object('The pulled curl')
  seek(word(100, 'immediately'))
  assert.ok(lock.visible)
  near(instance(lock, 21), tink.hand('L'), 14, 'hair to fingers')
  assert.ok(instance(lock, 0).distanceTo(instance(lock, 21)) > .102)
  seek(101)
  assert.ok(!lock.visible)
}

function custody({ s, seek, n, john, wendy, michael, object }: Marks) {
  seek(143.441)
  near(wendy.hand('L'), john.joint('armL').lerp(john.joint('armR'), .5), 174, 'wake John')
  seek(143.755)
  near(wendy.hand('L'), michael.joint('armL').lerp(michael.joint('armR'), .5), 174, 'wake Michael')
  seek(144.08)
  near(john.hand('R'), john.joint('eyeR'), 43, 'rub the right eye')
  const liza = player(s, 'liza'), nana = object('nana')
  assert.ok(!liza.pivot.visible && !nana.visible)
  seek(147.438)
  assert.ok(liza.pivot.visible && nana.visible && liza.pivot.getObjectByName('Christmas pudding · raisin'))
  assert.ok(n.right.rotation.y === 0)
  const curtains = ['left', 'right'].map(side => object(`Curtain · ${side} hiding place`))
  const observer = liza.eyes()
  for (const child of [wendy, john, michael]) {
    const to = child.eyes().sub(observer)
    const distance = to.length()
    assert.ok(new Raycaster(observer, to.normalize(), .1, distance).intersectObjects(curtains).length,
      `${child.name} isn't hidden from Liza`)
  }
  const start = nana.position.z
  seek(word(149, 'drag'))
  assert.ok(nana.position.z < start - 1)
  const links = object('The kitchen lead')
  near(instance(links, 0), point(object('collar')), 27, 'chain to collar')
  near(instance(links, 20), liza.hand('R'), 27, 'chain to hand')
  seek(150.994)
  assert.ok(!nana.visible && !liza.pivot.visible && !links.visible)
}

function lessons({ seek, n, john, michael, peter, wendy }: Marks) {
  seek(word(155, 'room'))
  near(peter.hand('R'), point(n.tap), 3, 'gas cock')
  seek(word(155, 'mantelpiece'))
  near(peter.joint('footL'), point(n.mantel).add(vec(.091, .068, .027)), 4, 'toe on marble')
  const three = [john, michael, wendy]
  seek(159.353)
  assert.ok(three.every(a => a.pivot.position.y > .025))
  seek(159.659)
  assert.ok(three.every(a => a.pivot.position.y > .55))
  seek(159.943)
  assert.ok(three.every(a => a.pivot.position.y === 0))
  seek(word(160, 'rubbing'))
  near(john.hand('L'), john.joint('calfL'), 96, 'rubbing the bumped knee')
}

function firstFlight({ n, seek, wendy, michael, john, peter, object }: Marks) {
  const dust = object('Gold on Peter’s palm')
  seek(165.727)
  for (const i of [0, 114, 228]) near(instance(dust, i), peter.hand('L'), 49, 'all three helpings in one hand')
  seek(word(165, 'each') - .001)
  near(instance(dust, 17), wendy.joint('neck'), 415, 'first breath')
  near(instance(dust, 228), peter.hand('L'), 49, 'third helping still on the palm')
  seek(165.968)
  near(instance(dust, 121), michael.joint('neck'), 415, 'second breath')
  near(instance(dust, 234), john.joint('neck'), 415, 'third breath')
  seek(166.951)
  for (const [a, bed, side] of [[john, n.john, 'R'], [wendy, n.wendy, 'L'], [michael, n.michael, 'L']] as const) {
    near(a.hand(side), point(bed.post, 0, -.041, 0), 12, `${a.name} on the bedpost`)
  }
  seek(167.898)
  assert.ok(michael.pivot.position.x > 0 && michael.pivot.position.y > 1.2)
  assert.ok(wendy.pivot.position.y < .6 && john.pivot.position.y < .6)
  seek(word(169, 'Wendy'))
  near(john.hand('L'), wendy.joint('armL', 0, -.062, 0), 29, 'meeting by the bathroom')
  for (const [a, p] of [[john, word(175, 'bobbing')], [michael, word(175, 'ceiling') - .034],
    [wendy, word(175, 'ceiling') + .034]] as const) {
    seek(p)
    const top = new Box3().setFromObject(a.pivot.getObjectByName('Hair')!, true).max.y
    assert.ok(top > 3.72 && top < 3.761, `${a.name} crown ${top} m at the 3.75 m ceiling`)
  }
  seek(word(175, 'a hand'))
  near(peter.hand('L'), wendy.hand('R'), 28, 'flying hand in hand')
  seek(175.978)
  assert.ok(peter.hand('L').distanceTo(wendy.hand('R')) > .354)
  const dancers = [wendy, john, michael, peter]
  const courses = dancers.map(() => [] as Vector3[])
  for (let i = 0; i <= 24; i++) {
    seek(176 + i / 24.01)
    dancers.forEach((a, j) => courses[j].push(point(a.pivot)))
  }
  for (const course of courses) {
    assert.ok(course.every(q => q.y > 1))
    assert.ok(course[0].distanceTo(course[12]) > 3.18)
    near(course[0], course[24], 16, 'a full turn')
  }
}

function flightOut({ s, seek, n, tink, peter, john, michael, wendy, hat, object }: Marks) {
  // Hit the wood on both stiles and the two central glazing bars. The
  // exact centre of the bay is the narrow seam *between* the two leaves.
  const rays = [-.54, -.029, .029, .54].map(x => new Raycaster(vec(x, 1.68, -2.9), vec(0, 0, -1), .05, 2.44))
  const moon = s.scene.getObjectByName('The smallest star · light through the open casement')
  assert.ok(moon instanceof PointLight)
  seek(188.47)
  assert.equal(moon.intensity, 0)
  assert.ok(rays.every(ray => ray.intersectObjects([n.left, n.right]).length))
  seek(189.41)
  assert.ok(moon.intensity > 5)
  assert.ok(rays.every(ray => ray.intersectObjects([n.left, n.right]).length === 0))
  assert.ok(Math.abs(n.left.rotation.y) > Math.PI / 2)
  const exits = [tink, peter, john, michael, wendy]
  const passed = new Set<string>()
  for (let i = 0; i < 70; i++) {
    seek(190.35 + .011 * i)
    for (const a of exits) {
      if (!a.pivot.visible || passed.has(a.name) || a.pivot.position.z > -4.6) continue
      const box = new Box3().setFromObject(a.pivot, true)
      if (a === john) box.expandByObject(hat, true)
      assert.ok(box.min.x > -1.08 && box.max.x < 1.08 && box.min.y > .74 && box.max.y < 3.1,
        `${a.name} misses the aperture ${box.min.toArray()} … ${box.max.toArray()}`)
      passed.add(a.name)
    }
  }
  assert.deepEqual([...passed], exits.map(a => a.name))
  const mary = player(s, 'mary'), george = player(s, 'george')
  assert.ok(mary.pivot.position.z > 5.2 && george.pivot.position.z > 5.2)
  seek(191.981)
  assert.ok(exits.every(a => !a.pivot.visible) && !hat.visible)
  assert.ok(mary.pivot.position.z < 0 && george.pivot.position.z < 0 && object('nana').position.z < -2)
  assert.ok(s.focus.anchor.position.z > -4.6 && s.focus.anchor.position.z < -3.69)
  near(mary.hand('R'), george.hand('L'), 41, 'the parents at the empty window')
}

const cases: Record<number, [number, (m: Marks) => void]> = {
  48: [54.438, exchange],
  55: [60.681, ({ seek, object }) => {
    const laughter = object('One laugh · a thousand pieces')
    seek(60.387)
    assert.ok(!laughter.visible)
    seek(60.763)
    assert.ok(laughter.visible && laughter instanceof InstancedMesh && laughter.count === 1000)
    assert.ok(instance(laughter, 27).distanceTo(instance(laughter, 541)) > .17)
  }],
  65: [72.114, drawer],
  81: [93.143, blankets],
  94: [100.416, curl],
  107: [114.813, ({ seek, peter, wendy }) => {
    seek(112.98)
    assert.ok([peter, wendy].every(a => a.joint('hips').y < .115))
    seek(116)
    assert.ok(peter.pivot.position.z < -2.8 && wendy.pivot.position.z > -1.1)
  }],
  119: [120.863, ({ seek, peter, wendy }) => {
    for (const p of [120.617, 120.798, 120.901, 121.021]) {
      seek(p)
      near(peter.hand('L'), wendy.hand('R'), 28, `the resisted pull at ${p}`)
    }
    seek(122.046)
    assert.ok(peter.hand('L').distanceTo(wendy.hand('R')) > .2 && wendy.pivot.position.z < -2)
  }],
  143: [149.778, custody],
  153: [155.778, lessons],
  165: [165.794, firstFlight],
  177: [183.491, ({ seek, hat, john }) => {
    const rim = hat.getObjectByName('brim')!
    seek(182.492)
    const place = point(hat)
    for (const p of [word(183, 'seizing'), 183.441, 183.547, word(183, 'hat')]) {
      seek(p)
      near(point(rim), john.hand('R'), 12, `the brim at ${p}`)
    }
    seek(183.969)
    near(point(hat), john.eyes(), 99, 'the hat goes on')
    seek(181)
    near(point(hat), place, .01, 'rewind restores it to the chest')
  }],
  188: [190.881, flightOut],
}

test('Come away · the twelve nursery visits from the thimble to the open sky', async t => {
  localStage(t)
  assert.deepEqual(Object.keys(cases).map(Number), visits.map(v => v.start))
  for (const v of visits) await t.test(v.beat, async () => {
    const s = new Stage(chapter.find(c => c.id === v.id)!)
    try {
      const [p, check] = cases[v.start]
      const d = new Direction(s, v), n = nursery(s, v)
      play(d, n)
      await s.prepare(30000 + p)
      s.scene.updateMatrixWorld()
      const m = measure(d, n)
      const pose = m.snapshot()
      function compare(message: string) {
        const current = m.snapshot()
        assert.equal(current.length, pose.length, message)
        const i = current.findIndex((value, j) => !Object.is(value, pose[j]))
        if (i !== -1) assert.fail(`${message} · component ${i}: ${current[i]} vs ${pose[i]}`)
      }
      m.seek(p)
      compare('hold')
      m.seek(v.start)
      const issues: string[] = []
      checkEntrance(s, m.people.filter(a => a.pivot.visible).map(a => a.eyes()), issues)
      assert.deepEqual(issues, [])
      checkRoomAccess(s)
      assert.deepEqual([...new Set(d.cues.map(([line]) => Math.floor(line)))],
        Array.from({ length: v.end - v.start }, (_, i) => i + v.start), 'no missed source paragraph')
      for (const [cue] of d.cues) if (cue < p) d.sample(30000 + cue)
      m.seek(p)
      compare('direct entry agrees with continuous playback')
      m.seek(v.end - .001)
      m.seek(p)
      compare('reverse seek')
      check(m)
      continuous(m)
    } finally {
      s.dispose()
    }
  })
})
