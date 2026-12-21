import assert from 'node:assert/strict'
import test from 'node:test'
import { Group, Mesh, PointLight, SkinnedMesh, type Object3D, type Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { play } from '../src/volumes/peter-pan/firsts'
import { nursery, type Nursery } from '../src/volumes/peter-pan/nursery'
import { settings, type Visit } from '../src/volumes/peter-pan/story'
import { actorAt } from '../src/world/acting'
import { Stage } from '../src/world/stage'
import { checkRoomAccess } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

const edition = volumes.find(v => v.id === 'peter-pan')!.book
const visits = settings.flat().filter(v => v.venue === 'nursery' &&
  (v.chapter === 1 || (v.chapter === 2 && v.start < 51) || v.chapter === 11))

function near(a: Vector3, b: Vector3, mm: number, label: string) {
  const error = 1000 * a.distanceTo(b)
  assert.ok(error <= mm, `${label}: ${error.toFixed(2)} mm > ${mm} mm`)
}

function look(d: Direction, n: Nursery) {
  const { s } = d, base = d.chapter * 10000
  const object = (name: string, parent: Object3D = s.live) => {
    const part = parent.getObjectByName(name)
    assert.ok(part, `${s.id} · ${name}`)
    return part
  }
  const player = (role: string) => {
    const pivot = s.live.children.find(o => o.userData.person === role)
    assert.ok(pivot instanceof Group, role)
    // The current body changes with the clothing and the age of a memory.
    const part = (name: string) => object(name, actorAt(pivot)!.root)
    const joint = (key: string, x = 0, y = 0, z = 0) => point(part(key), x, y, z)
    const hand = (which: 'R' | 'L') => point(which === 'R' ? actorAt(pivot)!.rightHand : actorAt(pivot)!.leftHand)
    const face = (shape: string) => {
      const mesh = part('Face') as SkinnedMesh
      return mesh.morphTargetInfluences![mesh.morphTargetDictionary![shape]]
    }
    return { pivot, part, joint, hand, face }
  }
  function seek(p: number) {
    assert.ok(p >= d.start && p < d.end, `outside ${s.id}: ${p}`)
    s.tick(.041, base + p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.label && s.focus.anchor.visible)
  }
  const at = (line: number, words: string) => d.at(line, words)
  function snapshot() {
    const pose = [s.exposure, ...s.walls.flat(), ...s.focus.anchor.matrixWorld.elements]
    s.live.traverseVisible(o => {
      pose.push(...o.matrix.elements)
      if (o instanceof Mesh && o.morphTargetInfluences) pose.push(...o.morphTargetInfluences)
      if (o instanceof Mesh && (o.name === 'The frayed edge' || o.name.startsWith('Silk · '))) {
        for (const v of o.geometry.attributes.position.array) pose.push(v)
      }
      if (o instanceof Mesh && Number.isFinite(o.geometry.drawRange.count)) pose.push(o.geometry.drawRange.count)
    })
    assert.ok(pose.every(Number.isFinite), `${s.id}: non-finite sample`)
    return pose
  }
  return { s, n, object, player, seek, at, snapshot }
}
type Rehearsal = ReturnType<typeof look>

function writing({ s, player, object, seek, at }: Rehearsal) {
  const mary = player('mary'), george = player('george')
  const testPencil = (owner: typeof mary, name: string) => {
    const pencil = object(`${name} · pencil`)
    near(owner.hand('R'), point(pencil), 2, `${name}: pencil in hand`)
    near(point(object('tip', pencil)), point(object(`${name} · last figure`)), 1, `${name}: point on the stroke`)
    // A grip socket alone does not imply that any skin meets the wood.
    // Compare the three pads with the actual 4.27 mm hexagonal barrel.
    const skin = owner.part('Face') as SkinnedMesh
    const { skinIndex } = skin.geometry.attributes
    const v = vec(0, 0, 0)
    for (const key of ['f13R', 'f23R', 'f33R']) {
      const index = skin.skeleton.bones.findIndex(b => b.name === key)
      let closest = Infinity
      for (let i = 0; i < skinIndex.count; i++) {
        if (skinIndex.getX(i) !== index) continue
        pencil.worldToLocal(skin.localToWorld(skin.getVertexPosition(i, v)))
        if (v.y > -.1 && v.y < .026) closest = Math.min(closest, Math.hypot(v.x, v.z))
      }
      assert.ok(closest < .0075, `${name}: ${key} misses barrel, ${1000 * closest} mm to axis`)
    }
  }
  seek(5)
  const open = mary.part('f22R').quaternion.clone()
  const first = at(5, 'pictures of babies'), end = at(5, 'She drew them')
  seek(first)
  const drawing = object('Household accounts · 4') as Mesh
  assert.equal(drawing.geometry.drawRange.count, 0)
  seek(.5 * (first + end))
  testPencil(mary, 'Household accounts')
  assert.ok(mary.part('f22R').quaternion.angleTo(open) > .5)
  const partly = drawing.geometry.drawRange.count
  seek(end)
  assert.ok(partly > 0 && drawing.geometry.drawRange.count > partly)
  seek(7.95)
  assert.equal(object('Household accounts').visible, false)
  assert.ok(object('Wendy · christening bundle').visible)
  seek(at(9, 'eighteen and three'))
  testPencil(george, 'A year on nine nine seven')
  near(george.hand('L'), mary.hand('L'), 26, 'the hand beside the blotter')
  const solved = object('A year on nine nine seven · 25') as Mesh
  assert.equal(solved.geometry.drawRange.count, 0)
  seek(11.996)
  assert.ok(solved.geometry.drawRange.count > 0)
  assert.ok(s.focus.label.includes('George'))
  seek(5)
  assert.ok(!object('Wendy · christening bundle').visible && !george.pivot.visible)
}

function counting({ s, player, object, seek, at, n }: Rehearsal) {
  const mary = player('mary'), john = player('john'), michael = player('michael'), wendy = player('wendy')
  seek(46.312)
  near(john.hand('R'), mary.hand('R'), 24, 'John holds on')
  seek(at(47, 'sung to them'))
  near(wendy.hand('R'), mary.hand('R'), 24, 'Wendy holds on')
  near(michael.hand('L'), mary.hand('L'), 24, 'Michael holds on')
  seek(47.799)
  assert.ok(wendy.hand('R').distanceTo(mary.hand('R')) > .09)
  near(michael.hand('L'), mary.hand('L'), 24, 'the last hand still closed')
  seek(49.147)
  const needle = object('needle')
  near(point(needle), mary.hand('R'), 4, 'needle grip')
  const thread = object('A length of beeswaxed silk')
  near(point(thread, 0, .5, 0), point(object('eye', needle)), 1, 'thread to the needle eye')
  assert.ok(point(needle).distanceTo(point(n.chair)) < .87)
  seek(49.89)
  for (const a of [mary, john, michael, wendy]) assert.equal(a.face('blink'), 1)
  const lights = s.scene.children.filter(o => o instanceof PointLight && o.name.endsWith(' · night-light') && o.intensity > 0)
  assert.deepEqual(lights.map(o => o.name), ['Wendy · night-light', 'John · night-light', 'Michael · night-light'])
}

function escape({ player, object, seek, at, n }: Rehearsal) {
  const peter = player('peter'), mary = player('mary')
  const dog = object('nana'), jaw = object('jaw', dog), dark = object('Peter’s shadow')
  seek(1)
  assert.ok(peter.pivot.visible && n.left.rotation.y > 1.5)
  near(point(dark), peter.joint('footL').lerp(peter.joint('footR'), .5), 81, 'attached at the heels')
  seek(at(1, 'window'))
  near(point(jaw), point(object('Nana · return ring')), 1, 'the draw cord')
  seek(1.81)
  assert.ok(!peter.pivot.visible && mary.pivot.position.y < -8)
  near(point(jaw), point(dark), 1, 'Nana picks up the severed shadow')
  seek(at(2, 'leapt'))
  assert.ok(peter.pivot.visible && n.left.rotation.y > 1.5)
  seek(at(2, 'slam'))
  assert.ok(n.left.rotation.y < .001 && peter.pivot.position.z < -5)
  assert.ok(object('Heel thread').visible)
  seek(at(2, 'snapped'))
  assert.ok(!object('Heel thread').visible)
  seek(at(3, 'examined'))
  near(point(jaw), point(dark), 1, 'still held in the mouth')
  near(mary.hand('L'), point(object('shadow finger', dark)), 1, 'lifting one finger of the shadow')
  seek(at(2, 'in her mouth'))
  near(point(jaw), point(dark), 1, 'same trophy before the explanation')
}

function washday({ player, object, seek, at, n }: Rehearsal) {
  const shadow = object('Peter’s shadow'), mary = player('mary')
  seek(4.04)
  near(point(shadow), point(object('jaw', object('nana'))), 1, 'in the teeth')
  seek(4.72)
  near(point(shadow), point(object('Nana · return ring')), 1, 'hung by the heels')
  assert.ok(shadow.position.z < -4.83 && point(object('forehead', shadow)).y < .15)
  assert.ok(point(object('jaw', object('nana'))).distanceTo(point(shadow)) > .7)
  seek(at(5, 'wet towel'))
  near(point(object('George · a wet towel')), player('george').joint('eyeL'), 166, 'towel is on his head')
  seek(6.22)
  const edge = object('fold', shadow)
  near(mary.hand('R'), point(edge, .102), 14, 'rolling hand')
  const midway = point(edge)
  seek(6.26)
  assert.ok(point(edge).x < midway.x - .14)
  seek(at(6, 'a drawer'))
  near(mary.hand('R'), point(n.handles[0]), 16, 'draw the actual drawer')
  assert.ok(n.drawers[0].position.z > -3)
  seek(6.955)
  assert.ok(n.drawers[0].position.z < -3.32)
  near(point(shadow), point(n.drawers[0], 0, -.04, .17), 1, 'same mark as chapter III')
}

function friday({ object, player, seek, at, n }: Rehearsal) {
  const mary = player('mary'), michael = player('michael')
  const dog = object('nana')
  seek(19)
  assert.ok(!michael.pivot.visible && player('george').pivot.visible)
  seek(at(20, 'six o’clock'))
  near(michael.joint('hips'), point(object('back', dog)).add(vec(0, .052, 0)), 2, 'riding Nana')
  assert.ok(object('Bathwater · brass nozzle').visible)
  assert.ok(michael.pivot.position.x < -4.25)
  seek(at(21, 'loan of it'))
  assert.ok(mary.part('Wendy’s borrowed bracelet').visible)
  near(player('wendy').hand('R'), mary.joint('handL').lerp(mary.joint('elbowL'), .2), 14, 'the bangle')
  assert.ok(!object('Bathwater · brass nozzle').visible && point(n.spout).y > .7)
  seek(26.3)
  assert.ok(michael.face('grief') > .3)
  seek(30.63)
  near(michael.joint('hips'), mary.joint('chest', -.13, -.128, .294), 2, 'claimed and caught')
  near(michael.hand('R'), mary.joint('armL', -.032, .023, .042), 10, 'Michael embraces Mary')
}

function collar({ object, player, seek, at, n }: Rehearsal) {
  const george = player('george'), mary = player('mary'), michael = player('michael')
  const tie = object('Unmanageable silk')
  seek(33.68)
  assert.ok(tie.visible && !george.part('George tie').visible)
  near(george.hand('R'), point(object('Silk · right pinch')), 5, 'trying the tie on the post')
  near(george.hand('R'), point(n.parents.post), 243, 'at the actual bedpost')
  seek(at(38, 'nice cool hands'))
  near(mary.hand('L'), point(object('Silk · right pinch')), 7, 'near end')
  near(mary.hand('R'), point(object('Silk · left pinch')), 7, 'far end')
  seek(at(38, 'children stood'))
  assert.ok(!tie.visible && george.part('George tie').visible)
  near(mary.hand('L'), george.joint('George tie', -.036, .004), 5, 'the last pull')
  for (const p of [38.91, 38.948, 38.988]) {
    seek(p)
    near(michael.joint('hips'), george.joint('chest', 0, -.117, -.236), 2, 'astride the turning coat')
    near(michael.hand('L'), george.joint('armL', -.018, .035, -.026), 4, `left shoulder at ${p}`)
    near(michael.hand('R'), george.joint('armR', .018, .035, -.026), 4, `right shoulder at ${p}`)
    near(george.hand('L'), michael.joint('calfL', .023, -.061, -.057), 4, `support the rider at ${p}`)
    assert.ok(michael.joint('lips').distanceTo(george.joint('head')) > .154)
  }
}

function brush({ object, player, seek, at, n }: Rehearsal) {
  const hair = object('Newfoundland hair · 0'), shadow = object('Peter’s shadow')
  seek(45)
  assert.ok(!hair.visible)
  seek(at(45, 'collided'))
  const nose = point(object('nose', object('nana')))
  const thigh = player('george').joint('thighL', .102 - .018 * .32, -.081 - .298 * .32, .007)
  near(nose, thigh, 3, 'the collision')
  seek(at(45, 'with braid'))
  assert.ok(hair.visible)
  seek(at(45, 'brushed him'))
  near(player('mary').hand('R'), point(object('A gentleman’s clothes brush')), 12, 'brush held by its back')
  seek(46)
  assert.ok(!hair.visible)
  seek(49.61)
  assert.ok(n.drawers[0].position.z > -3 && point(shadow).y > 1)
  seek(at(50, 'examining it'))
  near(player('george').hand('R'), point(object('heelL', shadow)), 11, 'George examines a heel')
  near(player('mary').hand('L'), point(object('heelR', shadow)), 11, 'Mary holds the other')
  seek(50.998)
  near(point(shadow), point(n.drawers[0], 0, -.04, .17), 1, 'the shadow has been put back')
  assert.ok(n.drawers[0].position.z < -3.336)
}

type Case = [direct: number, test: (m: Rehearsal) => void]
const cases: Partial<Record<Visit['beat'], Case>> = {
  accounts: [9.325, writing],
  romp: [16.53, ({ player, seek, at }) => {
    seek(at(16, 'never see ten'))
    near(player('wendy').hand('L'), player('george').hand('R'), 24, 'a closed ring')
    assert.ok(player('liza').pivot.visible)
    seek(14)
    assert.ok(!player('liza').pivot.visible)
  }],
  tidying: [17.69, ({ object, seek, at, player }) => {
    const cub = object('Wendy · a woollen cub')
    seek(at(17, 'nice as a kitten'))
    near(point(cub), player('mary').joint('lips', -.073, .01, .002), 2, 'wool against the cheek')
    seek(at(17, 'folded up small'))
    assert.ok(object('Wendy · hidden').position.z > .14)
    seek(at(17, 'prettier thoughts'))
    assert.ok(object('Wendy · hidden').position.z < .002)
    assert.ok(object('Wendy · aired').position.z > .14)
  }],
  scrawl: [21.905, ({ object, player, seek, at }) => {
    seek(21.999)
    for (let i = 0; i < 6; i++) assert.ok(object(`A name above the pillow · ${i}`).visible)
    assert.ok(!object('The table-cloth island').visible)
    seek(at(27, 'just my size'))
    near(player('mary').hand('R'), player('wendy').joint('head', .014, .164, .031), 18, 'not a grown-up')
    seek(20)
    assert.ok(object('The table-cloth island').visible)
  }],
  leaves: [34.686, ({ object, player, seek, at }) => {
    seek(at(30, 'not there'))
    const leaf = object('Skeleton leaf · 1')
    assert.ok(point(leaf).y < .03)
    near(player('mary').hand('R'), point(leaf), 2, 'lift the leaf by the stem')
    seek(at(34, 'played on his pipes'))
    near(point(object('mouth', object('pipes'))), player('peter').joint('lips'), 37, 'reed at the lip')
    assert.equal(player('wendy').face('blink'), 1)
    seek(43.996)
    assert.ok(!player('wendy').pivot.visible && !player('peter').pivot.visible)
  }],
  tape: [44.88, ({ object, player, seek, at, n }) => {
    seek(at(44, 'rattled'))
    near(point(object('The nursery poker')), player('mary').hand('R'), 2, 'poker held')
    near(point(object('Poker · point')), vec(4.033, .965, -2.05), 76, 'up the flue')
    seek(at(44, 'thirty feet'))
    near(point(object('Measure · brass shoe')), vec(.138, -8.404, -4.87), 1, 'thirty feet')
    assert.ok(n.left.rotation.y > 1.5)
    seek(45.99)
    assert.ok(!object('Thirty feet of holland').visible && n.left.rotation.y === 0)
  }],
  nightlights: [47.664, counting],
  through: [51.53, ({ object, player, seek, at, n }) => {
    const { position } = (object('Dream silk') as Mesh).geometry.attributes
    const gap = () => {
      let width = Infinity
      for (let i = 0; i < position.count; i++) if (Math.abs(position.getY(i) - 1.35) < .08)
        width = Math.min(width, Math.abs(position.getX(i)))
      return width
    }
    seek(at(50, 'come too near'))
    assert.ok(gap() < .01)
    seek(at(50, 'peeping through'))
    assert.ok(object('The film that obscures the Neverland').visible)
    assert.ok(gap() > .83)
    assert.ok(player('wendy').pivot.position.z < -2.61)
    assert.equal(n.left.rotation.y, 0)
    seek(at(51, 'drop on the floor'))
    assert.ok(n.left.rotation.y > 1.5 && player('peter').pivot.position.y < .01)
    assert.ok(player('tink').pivot.visible && !object('The film that obscures the Neverland').visible)
    assert.equal(player('mary').face('blink'), 1)
    seek(at(52, 'gnashed'))
    assert.ok(player('peter').face('speak') > .5)
  }],
  severed: [2.895, escape],
  washing: [6.217, washday],
  regrets: [17.902, ({ object, player, seek, at, s }) => {
    const nana = object('nana')
    seek(9.072)
    near(player('mary').hand('R'), point(object('pawL', nana)), 32, 'hand and paw')
    seek(at(17, 'Nana’s eyes'))
    near(point(object('handkerchief')), point(object('eyeL', nana)), 36, 'a little square for the tears')
    assert.ok(!s.live.children.some(o => ['wendy', 'john', 'michael'].includes(o.userData.person)))
  }],
  bath: [20.438, friday],
  tie: [38.342, collar],
  lastRomp: [41.723, ({ player, seek }) => {
    seek(44.73)
    near(player('mary').hand('L'), player('george').hand('R'), 27, 'their hands come down together')
    assert.ok(player('george').face('grief') > .3)
  }],
  braid: [49.97, brush],
  barred: [61.731, ({ player, seek, at, n }) => {
    seek(at(61, 'open for me'))
    assert.ok(n.left.rotation.y > 1.5)
    seek(at(61, 'window was barred'))
    assert.equal(n.left.rotation.y, 0)
    assert.ok(point(n.bar).x > -.07 && player('peter').hand('L').z < -4.64)
    assert.equal(player('boy').face('blink'), 1)
  }],
}

assert.deepEqual(Object.keys(cases), visits.map(v => v.beat))
for (const visit of visits) test(`No. 14 · ${visit.beat} · direct entry, rewind and contact`, async t => {
  localStage(t)
  const [p, check] = cases[visit.beat]!
  const s = new Stage(edition.settings[visit.chapter - 1].find(v => v.id === visit.id)!)
  t.after(() => s.dispose())
  const d = new Direction(s, visit), n = nursery(s, visit)
  play(d, n)
  await s.prepare(10000 * visit.chapter + p)
  s.scene.updateMatrixWorld()
  const m = look(d, n)
  const direct = m.snapshot()
  function compare(label: string) {
    m.seek(p)
    const current = m.snapshot()
    assert.equal(current.length, direct.length, label)
    const i = direct.findIndex((value, i) => Math.abs(value - current[i]) > 1e-6)
    assert.ok(i < 0, `${label}: component ${i} changed from ${direct[i]} to ${current[i]}`)
  }
  compare('hold')
  m.seek(visit.start)
  const issues: string[] = [], faces: Vector3[] = []
  s.live.traverseVisible(o => {
    if (o instanceof SkinnedMesh && o.name === 'Face') faces.push(point(o.skeleton.getBoneByName('eyeL')!))
  })
  checkEntrance(s, faces, issues)
  assert.deepEqual(issues, [])
  checkRoomAccess(s)
  assert.deepEqual([...new Set(d.cues.map(([position]) => Math.floor(position)))],
    Array.from({ length: visit.end - visit.start }, (_, i) => visit.start + i))
  for (const [cue] of d.cues) if (cue < p) m.seek(cue)
  compare('forward playback')
  m.seek(visit.end - .00001)
  compare('reverse seek')
  check(m)
})
