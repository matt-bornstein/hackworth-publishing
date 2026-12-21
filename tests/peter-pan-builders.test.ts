import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Mesh, PointLight, Raycaster, SkinnedMesh, type Object3D, type Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { point, vec, type Direction } from '../src/volumes/peter-pan/direction'
import { at } from '../src/volumes/peter-pan/time'
import { clearSegment } from '../src/world/movement'
import { buildStage } from '../src/world/production'
import type { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const book = volumes.find(v => v.id === 'peter-pan')!.book
const poses = ['head', 'hips', 'footL', 'footR', 'leftHand', 'rightHand']
const word = (line:number, text:string) => at(6, line, text)
const lost = ['tootles', 'nibs', 'slightly', 'curly', 'twin1', 'twin2']

function near(a:Vector3, b:Vector3, mm = 1) {
  const gap = 1000 * a.distanceTo(b)
  assert.ok(gap < mm, `missed by ${gap.toFixed(2)} mm (limit ${mm} mm)`)
}

function get(root:Object3D, name:string) {
  const o = root.getObjectByName(name)
  assert.ok(o, `missing ${name}`)
  return o
}

// A zero normal on a twig or on the tapered edge of the axe can poison
// the filtered reflection probe. Check the actual indexed workshop pieces.
function finish(root:Object3D) {
  let pieces = 0
  const v = vec(0, 0, 0)
  root.traverse(o => {
    if (!(o instanceof Mesh)) return
    const { geometry } = o
    const { position, uv, normal } = geometry.attributes
    assert.ok(geometry.index && position.count === normal.count && uv.count === position.count, o.name)
    for (let i = 0; i < position.count; i++) {
      const n = v.fromBufferAttribute(normal, i).lengthSq()
      if (!Number.isFinite(n + v.fromBufferAttribute(position, i).lengthSq()) || n < 1e-8) {
        assert.fail(`${o.name} · invalid vertex ${i}`)
      }
    }
    pieces++
  })
  assert.ok(pieces >= 2)
}

function rig(s:Stage) {
  const d = s.script as Direction
  function object(name:string) { return get(s.live, name) }
  const cast = s.live.children.filter(o => o.userData.person)
  function who(person:string) {
    const pivot = cast.find(o => o.userData.person === person)
    assert.ok(pivot, `missing ${person}`)
    return pivot
  }
  function bone(person:string, name:string, x = 0, y = 0, z = 0) {
    return point(get(who(person), name), x, y, z)
  }
  function mood(person:string, name:string) {
    const face = get(who(person), 'Face')
    assert.ok(face instanceof SkinnedMesh)
    return face.morphTargetInfluences![face.morphTargetDictionary![name]]
  }
  function seek(p:number) {
    assert.ok(p >= d.start && p < d.end)
    s.tick(.07, d.chapter * 10000 + p)
    s.scene.updateMatrixWorld(true)
    assert.ok(s.focus.label && s.focus.anchor.visible)
  }
  // A direct jump must not leave a passenger, prop, cap, shutter or
  // collision behind. Exclude the independent sky, breeze and discovery.
  function snapshot() {
    const sample = [...s.walls.flat(), ...point(s.focus.anchor).toArray(), s.focus.y]
    for (const a of cast) {
      sample.push(Number(a.visible))
      if (!a.visible) continue
      for (const name of poses) sample.push(...get(a, name).matrixWorld.elements)
      const face = get(a, 'Face') as SkinnedMesh
      sample.push(...face.morphTargetInfluences!)
    }
    for (const name of ['arrow', 'acorn', 'topper', 'sword', 'Kindling', 'Saplings', 'Hewing axe',
      'The spring broom', 'Wendy · a single coverlet', 'Wendy’s door · inward swing', 'John’s hat · the brim centre',
      'Shoe · tap here', 'Tuck in · binding', 'Fairy path · tip of the nose']) {
      const obj = s.live.getObjectByName(name)
      if (obj) sample.push(Number(obj.visible), ...obj.matrixWorld.elements)
    }
    assert.ok(sample.every(Number.isFinite), s.id)
    return sample
  }
  return { object, who, bone, mood, seek, snapshot, s }
}

type Room = ReturnType<typeof rig>

function visit(start:number, direct:number, title:string, check:(r:Room) => void, chapter = 6) {
  test(`Little house ${chapter}:${start} · ${title}`, async t => {
    localStage(t)
    const v = book.settings[chapter - 1].find(setting => setting.id === `peter-pan-${chapter}-${start}`)!
    const s = await buildStage(v, chapter * 10000 + direct)
    try {
      s.scene.updateMatrixWorld(true)
      const r = rig(s), before = r.snapshot()
      check(r)
      r.seek((s.script as Direction).end - .0001)
      r.seek(start)
      r.seek(direct)
      const after = r.snapshot()
      assert.equal(after.length, before.length)
      const first = after.findIndex((x, i) => Math.abs(x - before[i]) > 1e-6)
      assert.equal(first, -1, `direct pose differs after rewind at ${first}: ${after[first]} vs ${before[first]}`)
    } finally {
      s.dispose()
    }
  })
}

visit(1, 7.94, 'six separate shafts, the white bird and the caps', ({ who, object, bone, seek, mood }) => {
  const cap = get(who('tootles'), 'Bearskin cap')
  assert.ok(cap instanceof SkinnedMesh)
  const edge = () => cap.localToWorld(cap.getVertexPosition(0, vec(0, 0, 0)))
  assert.ok(edge().y < bone('tootles', 'head').y - .36)
  seek(1)
  assert.ok(edge().y > bone('tootles', 'head').y)
  assert.deepEqual(lost.filter(id => who(id).visible), ['tootles'])
  near(point(who('wendy')), vec(.62, .12, 0))
  assert.equal(mood('wendy', 'blink'), 1)
  near(point(get(object('arrow'), 'tip')), point(get(object('acorn'), 'face')))
  seek(2.91)
  assert.ok(lost.every(id => who(id).visible))
  assert.ok(who('tink').visible && mood('tootles', 'smile') > .5)
  seek(9.52)
  assert.ok(!who('tink').visible && mood('tootles', 'grief') > .6)
  assert.ok(bone('curly', 'hips').y < .42)
})

visit(16, 24.89, 'the screen, a salute and the failed cheer', ({ who, bone, seek, mood }) => {
  assert.ok(bone('tootles', 'hips').y < .42)
  seek(18.93)
  assert.ok(!who('peter').visible)
  seek(word(19, 'saluted'))
  assert.ok(who('peter').visible)
  near(bone('twin1', 'rightHand'), bone('twin1', 'eyeR', -.061, .052, .018), 6)
  seek(22.23)
  assert.ok(mood('curly', 'speak') > .23)
  seek(22.91)
  assert.ok(mood('curly', 'speak') < .05)
})

function checkShaft(peter:Object3D, shaft:Object3D) {
  const skin = get(peter, 'Face')
  assert.ok(skin instanceof SkinnedMesh)
  const { skinIndex } = skin.geometry.attributes
  const toShaft = shaft.matrixWorld.clone().invert().multiply(skin.matrixWorld)
  const radius = Array<number>(5).fill(Infinity)
  const p = vec(0, 0, 0)
  for (let i = 0; i < skinIndex.count; i++) {
    const name = skin.skeleton.bones[skinIndex.getX(i)].name
    if (!/^f[1-5][1-3]R$/.test(name)) continue
    const finger = Number(name[1]) - 1
    skin.getVertexPosition(i, p).applyMatrix4(toShaft)
    radius[finger] = Math.min(radius[finger], Math.hypot(p.x, p.z))
  }
  // The shaft is 4.24 mm in radius. A socket alone is not enough: no
  // finger through the wood and no open-fisted hover on the raised arm.
  for (const r of radius) assert.ok(r > .0037 && r < .0053, `loose grip · ${r * 1000} mm`)
}

visit(27, 34.92, 'the arrow leaves brass, never touches Tootles, and drops twice', ({ object, who, bone, seek }) => {
  const shaft = object('arrow'), tip = get(shaft, 'tip'), button = get(object('acorn'), 'face')
  seek(word(31, 'took'))
  near(point(tip), point(button))
  for (const p of [31.4, 31.52, 32.2, 34.92, 35.63, word(36, 'raise'), 36.78]) {
    seek(p)
    near(point(shaft), bone('peter', 'rightHand'))
    assert.ok(point(tip).distanceTo(bone('tootles', 'chest')) > .48)
    checkShaft(who('peter'), shaft)
  }
  const height = (p:number) => { seek(p); return point(shaft).y }
  assert.ok(height(34.92) > height(word(35, 'true')) + .45)
  assert.ok(height(word(36, 'raise')) > height(36.89) + .45)
  assert.ok(bone('wendy', 'rightHand').y > .46)
})

visit(37, 43.41, 'the listening ear and the chain’s one fixed end', ({ object, who, bone, mood, seek }) => {
  const button = object('acorn'), clasp = get(button, 'nape')
  const chest = get(who('wendy'), 'chest')
  seek(37)
  const nape = chest.worldToLocal(point(clasp))
  for (const p of [word(42, 'found'), 42.55, 43.17, 43.64, 44.17]) {
    seek(p)
    near(bone('peter', 'rightHand'), point(button), 19)
    near(point(clasp), chest.localToWorld(nape.clone()), .01)
  }
  assert.ok(point(button).y > .28)
  seek(39.54)
  near(bone('nibs', 'head', .09, 0, 0), bone('wendy', 'lips'), 112)
  assert.ok(mood('tootles', 'grief') > .55)
  seek(41.96)
  assert.ok(mood('tootles', 'grief') < .06 && point(button).y < .245)
})

visit(45, word(49, 'pleaded'), 'a hand-sized visitor on a moving shoulder', ({ who, bone, seek }) => {
  near(bone('tink', 'leftHand'), bone('peter', 'head', .103, -.009, .013), 13)
  near(point(who('tink')), bone('peter', 'armL'), 99)
  seek(word(49, 'off'))
  assert.ok(point(who('tink')).distanceTo(bone('peter', 'armL')) > .7)
  seek(word(49, 'relent'))
  assert.ok(bone('wendy', 'rightHand').y > .46)
  seek(50.99)
  assert.equal(who('tink').visible, false)
})

visit(51, 60.71, 'bedding, kindling, two sleeping boys and eight foot-lengths', ({ object, who, bone, mood, seek }) => {
  assert.ok(object('pillow').visible && object('Kindling').visible)
  near(bone('tootles', 'rightHand'), point(get(object('Kindling'), 'right')))
  seek(60.27)
  assert.equal(who('john').visible, false)
  assert.ok(point(who('nibs')).y < -1.85)
  seek(word(60, 'stopped'))
  assert.equal(mood('michael', 'blink'), 1)
  seek(word(60, 'woke up'))
  assert.ok(mood('michael', 'blink') < .25)
  seek(64.4)
  near(point(object('topper')), bone('john', 'head'), 132)
  const a = word(65, 'measuring'), b = word(65, 'room')
  for (let i = 1; i < 7; i++) {
    const stance = i % 2 ? 'footR' : 'footL'
    seek(a + (b - a) * (i + .24) / 8)
    const fixed = bone('peter', stance)
    seek(a + (b - a) * (i + .76) / 8)
    near(bone('peter', stance), fixed, 6)
  }
})

visit(68, 77.72, 'both real rails and the fender move in before the walls', ({ s, object, bone, seek }) => {
  for (const name of ['Hewing axe', 'The cutting horse', 'Saplings', 'Kindling']) finish(object(name))
  const grips = s.live.getObjectsByProperty('name', 'Hand · bent top rail')
  assert.equal(grips.length, 2)
  const fender = object('Hand · fender rail')
  for (const p of [77.6, 77.69, 77.77, 77.84]) {
    seek(p)
    near(bone('twin1', 'leftHand'), point(grips[0]), 2)
    near(bone('twin2', 'rightHand'), point(grips[1]), 2)
    near(bone('nibs', 'rightHand'), point(fender), 3)
  }
  assert.ok(!object('Forked corner · 1').visible)
  seek(78.67)
  near(point(fender), vec(0, .23, -.72))
  seek(word(77, 'hack'))
  near(point(object('notch')), point(get(object('Hewing axe'), 'edge')), 4)
  near(point(object('Hewing axe')), bone('tootles', 'rightHand'))
  seek(77.31)
  assert.ok(object('Chip').visible)
  seek(76.95)
  near(bone('curly', 'rightHand'), bone('michael', 'handL'), 32)
  near(bone('slightly', 'rightHand'), bone('john', 'handL'), 32)
})

visit(79, 89.53, 'one borrowed hat, imaginary thermometer, real breaths', ({ object, who, bone, mood, seek }) => {
  const hat = object('topper')
  near(point(hat), bone('slightly', 'head'), 125)
  near(bone('slightly', 'rightHand'), bone('wendy', 'lips', 0, 0, 0), 102)
  assert.equal(mood('wendy', 'blink'), 1)
  seek(90.1)
  assert.ok(bone('slightly', 'rightHand').distanceTo(bone('wendy', 'lips')) > .25)
  seek(93.61)
  near(point(get(hat, 'brim')), bone('slightly', 'rightHand'), 2)
  seek(93.739)
  near(point(hat), bone('john', 'head'), 127)
  assert.ok(mood('slightly', 'round') > .7)
  seek(80.49)
  assert.ok(!who('slightly').visible)
  near(point(hat), bone('john', 'head'), 127)
})

visit(94, 101.835, 'the four corners, five real blows and flowering wall', ({ s, object, mood, bone, seek }) => {
  const posts = s.live.getObjectsByProperty('name', 'Raise · at the bark')
  const blows = s.live.getObjectsByProperty('name', 'Strike the wattle')
  assert.equal(posts.length, 4)
  assert.equal(blows.length, 5)
  for (const p of [101.71, 101.8, 101.839, 101.91]) {
    seek(p)
    ;['twin1', 'twin2', 'nibs', 'slightly'].forEach((person, i) =>
      near(point(posts[i]), bone(person, i === 1 || i === 2 ? 'leftHand' : 'rightHand'), 5))
  }
  seek(100.41)
  assert.equal(mood('wendy', 'blink'), 1)
  assert.ok(!object('Hanging the door').visible)
  seek(word(105, 'blow'))
  ;['nibs', 'slightly', 'twin1', 'twin2', 'curly'].forEach((person, i) =>
    near(point(blows[i]), bone(person, 'rightHand'), 2))
  const wicket = object('Top wicket · header hinge')
  assert.ok(wicket.rotation.x < .01)
  seek(105.93)
  assert.ok(wicket.rotation.x > 3 && object('Yellow leaves · lift cords').visible)
  const petals = object('Climbing roses · unfurling petals')
  assert.ok(!petals.parent!.visible)
  seek(108.3)
  assert.ok(petals.parent!.visible && object('Hanging the door').visible)
})

visit(111, 116.54, 'the sole moves from the right foot, the hat from John to the flue', ({ who, bone, object, seek }) => {
  const oversole = get(who('tootles'), 'Knocker sole')
  const toe = object('Shoe · tap here'), hat = object('topper'), chimney = object('John’s hat · the brim centre')
  seek(113.36)
  assert.ok(oversole.visible && !toe.parent!.parent!.visible)
  for (const p of [113.69, 113.77, 113.82, 113.9]) {
    seek(p)
    assert.ok(!oversole.visible && toe.parent!.parent!.visible)
    near(bone('tootles', 'rightHand'), point(toe), 3)
  }
  const puff = object('A brave jet · the Sunday chimney')
  for (const p of [word(116, 'snatched'), 116.31, 116.43, 116.5, 116.54, 116.62]) {
    seek(p)
    assert.notEqual(hat.visible, chimney.visible)
    near(bone('peter', 'rightHand'), point(get(hat.visible ? hat : chimney, 'brim')), 3)
    assert.ok(!puff.visible)
  }
  seek(116.971)
  near(point(chimney), vec(0, 2.77, -.8))
  assert.ok(puff.visible && !get(chimney, 'crown').visible)
  const light = object('Warmth behind the fender')
  assert.ok(light instanceof PointLight && light.intensity > 1)
  seek(115.99)
  assert.ok(!puff.visible && light.intensity === 0 && !chimney.visible)
  assert.equal(oversole.visible, false)
})

visit(117, 122.17, 'the leather knocks, the latch stays in her hand and a person can pass', ({ s, object, bone, who, seek }) => {
  const open = () => clearSegment([.09, .44], [.09, 1.91], s.walls)
  const toe = object('Shoe · tap here'), pull = object('Wendy · inside pull')
  const door = object('Wendy’s door · inward swing')
  const sight = () => {
    const panels:Mesh[] = []
    door.traverseVisible(o => { if (o instanceof Mesh) panels.push(o) })
    return new Raycaster(vec(.1, 1.21, 2.41), vec(0, 0, -1), .01, 2).intersectObjects(panels, false)
  }
  seek(word(120, 'knocked'))
  near(bone('peter', 'rightHand'), point(toe))
  assert.ok(point(toe).z > 1.45 && !open() && sight().length)
  seek(word(120, 'politely'))
  near(point(toe), vec(0, .94, 1.33))
  for (const p of [122.11, 122.15, 122.2, 122.26, 122.32]) {
    seek(p)
    near(point(pull), bone('wendy', 'rightHand'), 2)
    assert.ok(point(who('wendy')).z < 1.05)
  }
  seek(123.31)
  assert.ok(open() && !sight().length && point(who('wendy')).z > 1.5)
  seek(119)
  assert.ok(!open() && sight().length)
})

visit(129, word(135, 'nose'), 'the last person through, the great bed, the sword and the fairy path', ({ s, who, bone, object, seek }) => {
  const nose = object('Fairy path · tip of the nose')
  finish(object('By the jamb · scabbard'))
  for (const tiny of ['mab', 'cobweb']) near(bone(tiny, 'rightHand'), point(nose), 8)
  near(point(object('sword')), bone('peter', 'rightHand'))
  assert.ok(!who('tootles').visible && s.focus.anchor.position.distanceTo(point(nose)) < .01)
  seek(135.147)
  for (const boy of [...lost, 'john', 'michael']) assert.ok(who(boy).visible && point(who(boy)).z < 1.19)
  seek(135.24)
  assert.ok(get(who('tootles'), 'Face').parent!.name.includes('night'))
  near(bone('wendy', 'rightHand'), point(object('Tuck in · binding')), 10)
  seek(135.43)
  assert.ok(!who('mab').visible && !who('cobweb').visible)
  near(bone('peter', 'rightHand'), point(object('sword')))
  assert.ok(!clearSegment([.09, .5], [.09, 1.9], s.walls))
  seek(135.795)
  assert.ok(who('mab').visible && who('cobweb').visible && point(who('mab')).y > .1)
  seek(135.998)
  assert.ok(bone('mab', 'rightHand').distanceTo(point(nose)) > .48)
})

visit(65, 65.82, 'the same house, an older Wendy and last year’s leaves', ({ who, bone, s, object, seek }) => {
  const leaf = object('Last year’s leaf · 1'), toggle = object('Draw the blinds · nut')
  finish(object('The spring broom'))
  const location = point(leaf)
  assert.ok(clearSegment([.09, .4], [.09, 1.93], s.walls))
  assert.ok(get(who('wendy'), 'Face').parent!.name.includes('Spring'))
  for (const p of [65.76, 65.82, 65.88, 65.98]) {
    seek(p)
    near(bone('wendy', 'leftHand'), point(object('Upper grip')), 3)
    near(bone('wendy', 'rightHand'), point(object('Lower grip')), 6)
  }
  assert.ok(location.distanceTo(point(leaf)) > .57)
  const high = point(toggle).y
  seek(65.52)
  near(bone('peter', 'rightHand'), point(toggle), 3)
  seek(65.04)
  assert.ok(point(toggle).y < high - .36)
}, 17)
