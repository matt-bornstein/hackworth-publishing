import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  Box3, Group, InstancedMesh, Matrix4, Mesh, PointLight, Raycaster, SkinnedMesh, Vector3, type Intersection, type Object3D,
} from 'three'
import { looks } from '../src/cast/peter-pan'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { settings, type Visit } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
import { volumes } from '../src/volumes/library'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import type { Stage } from '../src/world/stage'
import { checkRoomAccess } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'
import { paragraphs } from './reading-fixture'

const chapter = paragraphs('peter-pan')[16]
const bound = volumes.find(v => v.id === 'peter-pan')!.book.settings[16]
const visits = settings[16].filter(v => v.start >= 74)
const offset = 170000

function word(n: number, phrase: string, delay = 0, occurrence = 1) {
  const p = at(17, n, phrase, occurrence)
  return p + delay / (phase(17, n + 1) - phase(17, n))
}

// Jump *into* a phrase, including phrases that are not in the first caption.
const direct = new Map([
  [74, word(77, 'awful darkness')], [91, word(96, 'missed a bit')],
  [106, word(108, 'she did it', .75)], [113, word(113, 'window blew open', .54)],
  [128, word(138, 'turned up', .26)], [139, word(147, 'dagger upraised', .26)],
  [148, word(150, 'bowed', .49, 2)], [157, word(167, 'fly away together', .74)],
  [168, word(168, 'takes her')],
])

function near(a: Vector3, b: Vector3, mm: number, name: string) {
  const gap = a.distanceTo(b) * 1000
  assert.ok(gap < mm, `${name}: ${gap.toFixed(2)} mm (limit ${mm} mm)`)
}

async function rehearse(v: Visit) {
  const mark = direct.get(v.start)!, i = Math.floor(mark) - 1
  const chars = chapter.slice(0, i).join('').length + (mark % 1) * chapter[i].length
  const s = await buildStage(bound.find(b => b.id === v.id)!, offset + mark, chars)
  const d = s.script
  assert.ok(d instanceof Direction)
  s.scene.updateMatrixWorld()
  function seek(p: number, dt = 0) {
    assert.ok(v.start <= p && p < v.end, `${p} not in ${s.id}`)
    s.tick(dt, offset + p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.label && s.focus.anchor.visible)
  }
  function item(name: string) {
    const found = s.live.getObjectByName(name)
    assert.ok(found, `Missing ${name} in ${s.id}`)
    return found
  }
  const cast = s.live.children.filter((x): x is Group => x instanceof Group && !!actorAt(x))
  function performer(name: string) {
    const pivot = cast.find(a => a.userData.person === name)
    assert.ok(pivot, `No ${name} in ${s.id}`)
    const actor = () => actorAt(pivot)!
    function part(key: string) {
      const found = actor().root.getObjectByName(key)
      assert.ok(found, `${name} missing ${key}`)
      return found
    }
    function skin(key = 'Face') {
      const o = part(key)
      assert.ok(o instanceof SkinnedMesh)
      return o
    }
    function mood(key: string) {
      const mesh = skin()
      return mesh.morphTargetInfluences![mesh.morphTargetDictionary![key]]
    }
    const joint = (key: string) => point(part(key))
    return { pivot, part, actor, skin, mood, joint, eye: () => joint('eyeL').lerp(joint('eyeR'), .5),
      hand: (k: 'left' | 'right') => point(actor()[`${k}Hand`]) }
  }
  function snapshot() {
    const values = [s.exposure, ...s.walls.flat()]
    const add = (obj: Object3D) => values.push(...obj.matrixWorld.elements, Number(obj.visible))
    const roles: string[] = []
    for (const pivot of cast) {
      add(pivot)
      const root = actorAt(pivot)!.root
      roles.push(root.name)
      const face = root.getObjectByName('Face') as SkinnedMesh
      face.skeleton.bones.forEach(add)
      assert.ok(!Array.isArray(face.material))
      values.push(...face.morphTargetInfluences!, ...face.material.userData.pulse.value)
      const hair = root.getObjectByName('Hair')
      if (hair instanceof SkinnedMesh) values.push(...hair.material.color.toArray())
      add(actorAt(pivot)!.leftHand)
      add(actorAt(pivot)!.rightHand)
    }
    for (const key of ['sewing', 'needle', 'dagger', 'The gas cock',
      'Wendy · the wedding band', 'Peter · the stitched sheath', 'Unused fairy dust',
      'Jane · as small as a star', 'Margaret · as small as a star', 'Peter Pan · as small as a star',
      'Outward casement · fastener', 'Embroidered counterpane · michael']) {
      const o = s.live.getObjectByName(key)
      if (o) add(o)
    }
    for (const key of ['Jane · the tent of sheets', 'Claret silk · last stitch']) {
      const o = s.live.getObjectByName(key)
      if (!(o instanceof Mesh)) continue
      const pos = o.geometry.attributes.position
      for (let i = 0; i < pos.count; i += 17) values.push(pos.getX(i), pos.getY(i), pos.getZ(i))
    }
    s.scene.traverseVisible(o => {
      if (o instanceof PointLight && o.castShadow) {
        add(o)
        values.push(o.intensity)
      }
    })
    assert.ok(values.every(Number.isFinite), `${s.id}: invalid body or fitting`)
    return { roles, values, label: s.focus.label }
  }
  return { s, v, d, mark, cast, item, performer, seek, snapshot }
}
type Shot = Awaited<ReturnType<typeof rehearse>>
type Player = ReturnType<Shot['performer']>

function checkTent({ performer, item, seek }: Shot) {
  const w = performer('wendy'), j = performer('jane')
  const letter = item('Jane · the golden splash')
  assert.ok(letter instanceof InstancedMesh)
  seek(word(74, 'golden splash'))
  assert.ok(letter.visible)
  const stroke = new Matrix4()
  letter.getMatrixAt(letter.count - 1, stroke)
  const loop = new Vector3().setFromMatrixPosition(stroke)
  const tip = w.part('f23R')
  near(loop, tip.localToWorld(tip.position.clone().setLength(.015)), 10, 'finger at the hook of the J')
  near(loop, j.joint('handL'), 43, 'written on the palm')
  const mark = letter.instanceMatrix.array.slice()
  seek(word(74, 'golden splash', .53))
  assert.notDeepEqual(letter.instanceMatrix.array, mark)
  seek(word(74, 'golden splash'))
  assert.deepEqual(letter.instanceMatrix.array, mark)
  const sheet = item('Jane · the tent of sheets')
  assert.ok(sheet instanceof Mesh && sheet.castShadow && sheet.receiveShadow)
  const p = sheet.geometry.attributes.position
  const hem = (column: number) => new Vector3().fromBufferAttribute(p, column)
  seek(word(77, 'Jane’s invention'))
  assert.ok(!letter.visible)
  const low = hem(36).y
  assert.ok(low < .93)
  for (const wordAt of [word(77, 'over her'), word(77, 'making a tent'), 78, 83, 88, 90.83]) {
    seek(wordAt)
    near(hem(36), j.hand('right'), .01, 'Jane’s corner')
    near(hem(108), w.hand('left'), .01, 'Wendy’s corner')
    if (wordAt < 78) continue
    for (const a of [w, j]) {
      const ray = new Raycaster(a.eye(), vec(0, 1, 0), 0, .49)
      const hit: Intersection | undefined = ray.intersectObject(sheet, false)[0]
      assert.ok(hit && hit.distance > .128, `sheet over ${a.pivot.name} at ${wordAt}: ${hit?.distance}`)
    }
  }
  seek(77)
  assert.ok(hem(36).y < low + .04)
}

function checkTelling({ s, performer, item, seek }: Shot) {
  const w = performer('wendy'), j = performer('jane')
  const tent = item('Jane · the tent of sheets') as Mesh
  seek(word(92, 'this nursery'))
  const eye = vec(s.start[0], 1.588, s.start[1])
  for (const a of [w, j]) {
    const to = a.eye().sub(eye)
    const ray = new Raycaster(eye, to.clone().normalize(), .03, to.length())
    assert.ok(!ray.intersectObject(tent, false).length, `${a.pivot.name} hidden by the lifted sheet`)
  }
  seek(word(96, 'missed a bit'))
  near(j.hand('left'), w.joint('handR'), 41, 'Jane stops the sewing wrist')
  assert.ok(tent.geometry.attributes.position.getY(72) > 1.24)
  seek(word(98, 'big breath', .17))
  assert.ok(j.mood('speak') > .2)
  seek(word(105, 'smile'))
  assert.ok(w.mood('smile') > .5)
  assert.ok(tent.geometry.attributes.position.getY(72) < 1)
}

function shank(wendy: Player, needle: Object3D) {
  const face = wendy.skin(), { skinIndex } = face.geometry.attributes
  const p = new Vector3(), map = needle.matrixWorld.clone().invert().multiply(face.matrixWorld)
  const fingers = [Infinity, Infinity]
  for (const i of new Set<number>(face.geometry.index!.array)) {
    const name = face.skeleton.bones[skinIndex.getX(i)].name
    if (!/^f[12][23]R$/.test(name)) continue
    const which = Number(name[1]) - 1
    face.getVertexPosition(i, p).applyMatrix4(map)
    if (Math.abs(p.y) < .016) fingers[which] = Math.min(fingers[which], Math.hypot(p.x, p.z))
  }
  assert.ok(fingers.every(gap => gap < .011),
    `fingertips at the needle: ${fingers.map(gap => (1000 * gap).toFixed(2))} mm`)
}

function heelsOnRug(a: Player) {
  const shoe = a.skin('Jewels'), p = new Vector3()
  const lowest = [Infinity, Infinity]
  for (let i = 0; i < shoe.geometry.attributes.position.count; i++) {
    const foot = Number(shoe.geometry.attributes.position.getX(i) > 0)
    shoe.getVertexPosition(i, p).applyMatrix4(shoe.matrixWorld)
    lowest[foot] = Math.min(lowest[foot], p.y)
  }
  assert.ok(lowest.every(y => Math.abs(y) < .017), `${a.pivot.name} heel heights: ${lowest}`)
}

function checkCrows({ performer, seek }: Shot) {
  const w = performer('wendy'), j = performer('jane')
  seek(word(107, 'imitate', .55))
  const failed = w.mood('speak'), seat = j.eye().y
  seek(word(108, 'she did it', .76))
  assert.ok(failed < .33 && j.mood('speak') > .89 && j.mood('round') > .6)
  assert.ok(j.eye().y > seat + .38)
  seek(word(110, 'sleeping'))
  assert.ok(j.mood('blink') > .98)
  seek(112.99)
  assert.ok(j.eye().y < seat + .1)
}

function checkDarn({ s, performer, item, seek }: Shot) {
  const w = performer('wendy'), boy = performer('peter')
  const needle = item('needle'), stitch = item('stitch'), tip = needle.getObjectByName('tip')!
  seek(word(113, 'no other light'))
  near(point(tip), point(stitch), 6, 'point in cloth')
  near(point(needle), w.hand('right'), .01, 'needle in grip')
  shank(w, needle)
  heelsOnRug(w)
  assert.ok(!boy.pivot.visible)
  const source = s.scene.children.find(o => o instanceof PointLight && o.castShadow)
  assert.equal(source?.name, 'Nursery · coal fire')
  seek(word(113, 'heard a crow'))
  assert.ok(point(tip).distanceTo(point(stitch)) > .15)
  shank(w, needle)
  const thread = item('Claret silk · last stitch') as Mesh
  near(new Vector3().fromBufferAttribute(thread.geometry.attributes.position, 0),
    point(needle.getObjectByName('eye')!), .62, 'silk passes through the eye')
  const casement = item('Outward casement · fastener')
  assert.ok(boy.pivot.visible && boy.pivot.position.z < -4.83 && casement.rotation.y === 0)
  seek(word(113, 'Peter dropped'))
  assert.ok(casement.rotation.y < -1.56 && boy.pivot.position.y > .1)
  seek(word(114, 'first teeth'))
  assert.equal(boy.pivot.position.y, 0)
  assert.equal(boy.part('Twenty first teeth').userData.crowns, 20)
  assert.ok(boy.mood('smile') > .64)
  seek(word(117, 'Woman, Woman'))
  assert.equal(w.mood('speak'), 0)
  near(point(tip), point(stitch), .01, 'pinned needle')
}

function nearestHair(boy: Player, point: Vector3) {
  let nearest = Infinity
  const p = new Vector3()
  boy.actor().root.traverseVisible(o => {
    if (!(o instanceof SkinnedMesh) || !/^(Hawthorn tangles|Hair$)/.test(o.name)) return
    for (let i = 0; i < o.geometry.attributes.position.count; i++) {
      o.getVertexPosition(i, p).applyMatrix4(o.matrixWorld)
      nearest = Math.min(nearest, point.distanceTo(p))
    }
  })
  return nearest
}

function checkLight({ s, performer, item, seek }: Shot) {
  const w = performer('wendy'), boy = performer('peter')
  const source = s.scene.children.find(o => o instanceof PointLight && o.castShadow)
  const pupil = () => boy.skin('Eyes').material.userData.pupil.value
  const tap = item('The gas cock')
  seek(word(133, 'don’t waste'))
  assert.equal(source?.name, 'Nursery · coal fire')
  assert.ok(item('Unused fairy dust').visible)
  near(w.hand('right'), boy.joint('handL'), 34, 'the hand stops his wrist')
  const low = w.eye().y
  seek(word(134, 'risen', .2))
  assert.ok(!item('Unused fairy dust').visible && w.eye().y > low + .66 && w.eye().y > boy.eye().y + .35)
  near(point(item('needle').getObjectByName('tip')!), point(item('stitch')), .02, 'work left by the rug')
  assert.ok(Math.abs(new Box3().setFromObject(item('sewing'), true).min.y) < .0005)
  for (const t of [word(137, 'hair', .38), word(137, 'heart-broken')]) {
    seek(t)
    for (const hand of ['left', 'right'] as const) {
      const gap = nearestHair(boy, w.hand(hand))
      assert.ok(gap < .022, `Wendy's ${hand} hand at ${t}: ${Math.round(1000 * gap)} mm from the hair`)
    }
  }
  seek(word(137, 'wet-eyed'))
  assert.ok(w.skin().material.userData.pulse.value[3] > .85 && w.mood('smile') > .32)
  const open = pupil()
  seek(word(138, 'turned up', .23))
  near(point(tap), w.hand('right'), 3, 'the gas cock under the palm')
  assert.ok(tap.rotation.z > .53 && tap.rotation.z < 1)
  assert.equal(source?.name, 'Nursery · gas bracket')
  seek(word(138, 'cry of pain'))
  assert.ok(open - pupil() > 1.35 && boy.mood('speak') > .62)
  assert.ok(source instanceof PointLight && source.intensity > 0 && boy.skin().castShadow)
  const origin = point(source)
  const beam = new Raycaster(origin, boy.eye().sub(origin).normalize(), source.shadow.camera.near, source.distance)
  const actor = beam.intersectObject(boy.skin(), false)[0]
  const solids: Mesh[] = []
  s.fixed.traverseVisible(o => { if (o instanceof Mesh && (o.castShadow || o.receiveShadow)) solids.push(o) })
  const wall = beam.intersectObjects(solids, false)[0]
  assert.ok(actor && wall && wall.object.receiveShadow && actor.distance < wall.distance,
    'clear path from the gas mantle through Peter to the shadow receiver')
  seek(word(138, 'lift him'))
  near(w.hand('left'), boy.joint('armR'), 63, 'left palm to sleeve')
  near(w.hand('right'), boy.joint('armL'), 63, 'right palm to sleeve')
  seek(138.9999)
  assert.ok(w.hand('left').distanceTo(boy.joint('armR')) > .72)
  seek(137)
  assert.equal(source?.name, 'Nursery · coal fire')
  assert.equal(tap.rotation.z, 0)
}

function checkTruth({ s, performer, item, seek }: Shot) {
  const w = performer('wendy'), boy = performer('peter'), j = performer('jane')
  const knife = item('dagger'), tip = knife.getObjectByName('tip')!
  seek(word(143, 'married woman'))
  const band = item('Wendy · the wedding band').position
  const index = w.part('f23R')
  near(band, w.joint('f41L').lerp(w.joint('f42L'), .43), .012, 'marriage hand')
  near(band, index.localToWorld(index.position.clone().setLength(.015)), 19, 'opposite hand touches the ring')
  seek(word(147, 'dagger upraised'))
  near(knife.position, boy.hand('right'), .01, 'dagger raised')
  assert.ok(point(tip).y > boy.eye().y && point(tip).distanceTo(j.eye()) > 2.5)
  assert.ok(j.mood('blink') === 1)
  seek(word(147, 'sobbed'))
  assert.ok(boy.joint('hips').y < .112 && boy.mood('grief') > .7)
  heelsOnRug(boy)
  assert.ok(boy.joint('footL').y > .025 && boy.joint('footR').y > .025)
  near(knife.position, item('Peter · the stitched sheath').position, .02, 'blade put away')
  seek(147.999)
  assert.ok(!w.pivot.visible && w.pivot.position.z > 5.3)
  assert.equal(s.focus.label, 'Jane')
  seek(146)
  assert.ok(w.pivot.visible && point(tip).y < .63)
}

function checkBows({ performer, seek }: Shot) {
  const boy = performer('peter'), j = performer('jane')
  seek(148)
  const feet = j.joint('footR'), low = boy.eye().y
  assert.ok(j.mood('blink') === 1 && j.eye().x < -3.56)
  seek(word(149, 'why'))
  assert.ok(j.eye().y > 1.005 && j.mood('blink') < .7)
  near(j.joint('footR'), feet, 82, 'feet remain on the bed')
  seek(word(150, 'bowed', .407))
  const head = boy.eye().y
  assert.ok(head > low + .3 && boy.part('chest').rotation.x > .29)
  seek(word(150, 'bowed', .49, 2))
  assert.ok(boy.eye().y > head + .08 && j.part('chest').rotation.x > .22)
  seek(153.71)
  assert.ok(Math.abs(boy.eye().y - j.eye().y) < .132)
  seek(156.9999)
  near(boy.hand('left'), j.hand('right'), 53, 'hand offered by the bed')
}

function throughBay(boy: Player, girl: Player, seek: Shot['seek'], from: number, to: number) {
  let crossed = 0
  for (let i = 0; i <= 18; i++) {
    seek(from + (to - from) * i / 18)
    for (const a of [boy, girl]) for (const joint of a.skin().skeleton.bones) {
      const { x, y, z } = point(joint)
      if (z < -4.88 || z > -4.35) continue
      crossed++
      assert.ok(Math.abs(x) < 1.066 && y > .76 && y < 3.053, `${a.pivot.name} ${joint.name}: ${x},${y},${z}`)
    }
  }
  assert.ok(crossed > 55)
}

// Even a perfectly aligned flight through the casements can disappear
// behind the ridge of No. 27. Check both lines of sight through the bay.
function stars(s: Stage, w: Player, glints: Object3D[]) {
  const solids: Mesh[] = []
  s.fixed.traverseVisible(o => {
    if (o instanceof Mesh && !Array.isArray(o.material) && !o.material.transparent && !o.material.alphaTest)
      solids.push(o)
  })
  for (const from of [w.eye(), vec(s.start[0], 1.588, s.start[1])]) for (const glint of glints) {
    const to = point(glint).sub(from)
    const ray = new Raycaster(from, to.clone().normalize(), .03, to.length())
    const block = ray.intersectObjects(solids, false)[0]
    assert.ok(!block, `from ${from.toArray()}: ${glint.name} blocked at ${block?.point.toArray()}`)
  }
}

function checkFlight({ s, performer, seek, item }: Shot) {
  const w = performer('wendy'), boy = performer('peter'), j = performer('jane')
  seek(word(157, 'bed-post'))
  near(boy.joint('hips'), vec(-2.17, .94 + .11 * boy.pivot.scale.y, 1.19), .1, 'weight on finial')
  seek(word(157, 'crowing', .75))
  assert.ok(boy.mood('speak') > .89 && j.pivot.position.y > 1)
  seek(word(158, 'gazed'))
  assert.equal(j.pivot.position.y, 0)
  seek(word(165, 'If only'))
  near(w.hand('left'), j.hand('right'), 38, 'Wendy and Jane')
  near(j.hand('left'), boy.hand('right'), 32, 'Jane and Peter')
  assert.equal(w.pivot.position.y, 0)
  throughBay(boy, j, seek, 167.217, 167.361)
  seek(word(167, 'last glimpse'))
  assert.ok(j.pivot.position.z < -6 && boy.pivot.position.z < -6 && w.pivot.position.z > -4.4)
  assert.equal(s.focus.label, 'Wendy Darling')
  seek(word(167, 'small as stars', .22))
  const pointOfLight = item('Jane · as small as a star')
  assert.ok(pointOfLight.visible && !boy.pivot.visible && !j.pivot.visible)
  stars(s, w, [pointOfLight, item('Peter Pan · as small as a star')])
  const peak = pointOfLight.scale.y
  seek(167.9999)
  assert.ok(pointOfLight.scale.y < .075 * peak && w.pivot.visible)
  near(w.hand('right'), vec(1.08, 1.245, -4.517), 4, 'fingers on the jamb')
  seek(157)
  assert.ok(!pointOfLight.visible && boy.pivot.visible && j.pivot.visible)
}

function checkAges({ s, performer, item, seek }: Shot) {
  const w = performer('wendy'), j = performer('jane'), m = performer('margaret'), boy = performer('peter')
  const white = word(168, 'becoming white'), mother = word(168, 'common grown-up')
  seek(white - .0001)
  const hand = w.actor().rightHand, fixed = w.hand('right'), tall = w.eye().y
  const colour = w.skin('Hair').material.color.clone()
  assert.equal(w.actor().root.name, looks.wendyGrown.role)
  const sameBoy = boy.actor(), height = boy.pivot.scale.y
  seek(white)
  assert.equal(w.actor().root.name, looks.wendyOld.role)
  assert.notEqual(w.actor().rightHand, hand)
  near(w.hand('right'), fixed, 2, 'Wendy ages at the same window')
  const dark = w.skin('Hair').material.color.g
  seek(word(168, 'white', .028))
  const turning = w.skin('Hair').material.color.g
  seek(mother - .0001)
  assert.ok(dark + .12 < turning && turning + .12 < w.skin('Hair').material.color.g)
  assert.ok(w.eye().y < tall - .09)
  assert.equal(j.actor().root.name, looks.jane.role)
  const small = j.eye().y
  seek(mother)
  assert.equal(j.actor().root.name, looks.janeGrown.role)
  assert.ok(j.eye().y > small + .382)
  seek(word(168, 'every spring'))
  assert.ok(m.pivot.visible && !boy.pivot.visible)
  near(m.hand('left'), j.hand('left'), 35, 'Jane holds Margaret')
  seek(word(168, 'takes her'))
  near(m.hand('left'), boy.hand('right'), 35, 'Peter holds Margaret')
  assert.ok(m.hand('left').distanceTo(j.hand('left')) > .33)
  throughBay(boy, m, seek, 168.512, 168.573)
  seek(word(168, 'listens eagerly'))
  assert.equal(boy.actor(), sameBoy)
  assert.equal(boy.pivot.scale.y, height)
  assert.ok(boy.pivot.visible && m.pivot.visible && boy.mood('brow') > .36)
  seek(word(168, 'children', .33))
  stars(s, w, [item('Margaret · as small as a star'), item('Peter Pan · as small as a star')])
  seek(168.9999)
  assert.ok(!boy.pivot.visible && !m.pivot.visible && w.pivot.visible && j.pivot.visible)
  assert.ok(!item('Margaret · as small as a star').visible)
  near(w.hand('left'), j.hand('right'), 35, 'two generations left at the window')
  seek(168)
  assert.equal(j.actor().root.name, looks.jane.role)
  assert.equal(w.actor().rightHand, hand)
  assert.ok(w.skin('Hair').material.color.equals(colour))
  near(w.hand('right'), fixed, 2, 'young hand restored')
}

test('XVII · Jane’s nursery: all nine visits, direct entrances, contact, holds and reverse seeks', async t => {
  localStage(t)
  const checks = [checkTent, checkTelling, checkCrows, checkDarn, checkLight, checkTruth,
    checkBows, checkFlight, checkAges]
  assert.equal(visits.length, checks.length)
  let count = 0
  for (const [index, v] of visits.entries()) await t.test(v.beat, async () => {
    const shot = await rehearse(v)
    const { s, d, mark, item, cast, seek, snapshot } = shot
    try {
      const pose = snapshot()
      seek(mark, 3)
      assert.deepEqual(snapshot(), pose)
      seek(v.start)
      const issues: string[] = []
      checkEntrance(s, cast.filter(x => x.visible).map(o => point(o.getObjectByName('eyeL')!)), issues)
      assert.deepEqual(issues, [])
      checkRoomAccess(s)
      assert.ok(!item('Bedstead · john').visible && !item('Nana · travelling kennel with a pierced gable').visible)
      assert.deepEqual(Array.from(new Set(d.cues.map(([p]) => Math.floor(p)))),
        Array.from({length: v.end - v.start}, (_, i) => v.start + i))
      count += d.cues.length
      for (const [p] of d.cues) seek(p)
      seek(mark)
      assert.deepEqual(snapshot(), pose)
      checks[index](shot)
      seek(v.end - .0001)
      seek(mark)
      assert.deepEqual(snapshot(), pose)
    } finally {
      s.dispose()
    }
  })
  t.diagnostic(`${count} actions across the final ${chapter.length - 73} paragraphs`)
})
