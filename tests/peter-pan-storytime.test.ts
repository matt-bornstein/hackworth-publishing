import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, Mesh, PointLight, SkinnedMesh, type Object3D, type Vector3 } from 'three'
import { looks } from '../src/cast/peter-pan'
import { volumes } from '../src/volumes/library'
import { Direction, point, vec, type Hand } from '../src/volumes/peter-pan/direction'
import { settings } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import type { Stage } from '../src/world/stage'
import { includedReading } from './reading-fixture'
import { localStage } from './stage-environment'

const book = volumes.find(v => v.id === 'peter-pan')!.book
const readings = includedReading('peter-pan')
const bed = ['curly', 'twin1', 'twin2', 'john', 'tootles', 'nibs', 'slightly'] as const
const boys = [...bed, 'michael'] as const
const all = [...boys, 'wendy', 'peter', 'tink'] as const
const word = (n: number, phrase: string) => at(11, n, phrase)
type Person = typeof all[number]

function near(a: Vector3, b: Vector3, mm: number, message: string) {
  const distance = 1000 * a.distanceTo(b)
  assert.ok(distance <= mm, `${message}: ${distance.toFixed(2)} mm (limit ${mm})`)
}

function observer(s: Stage, base: number) {
  function obj(name: string, root: Object3D = s.live) {
    const o = root.getObjectByName(name)
    assert.ok(o, `${s.id} · missing ${name}`)
    return o
  }
  function pivot(name: Person) {
    const g = s.live.children.find(node => node.userData.person === name)
    assert.ok(g instanceof Group, `${s.id}: missing ${name}`)
    return g
  }
  const body = (name: Person) => actorAt(pivot(name))!
  const part = (name: Person, bone: string, x = 0, y = 0, z = 0) =>
    point(obj(bone, body(name).root), x, y, z)
  const hand = (name: Person, side: Hand = 'right') => point(body(name)[`${side}Hand`])
  const face = (name: Person) => obj('Face', body(name).root) as SkinnedMesh
  function mood(name: Person, shape: string) {
    const head = face(name)
    return head.morphTargetInfluences![head.morphTargetDictionary![shape]]
  }
  function seek(p: number, dt = 0) {
    s.tick(dt, base + p)
    s.scene.updateMatrixWorld(true)
    assert.ok(s.focus.label && s.focus.anchor.visible)
  }
  function state() {
    const data = [s.exposure, ...s.walls.flat(), ...s.focus.anchor.matrixWorld.elements]
    const add = (o: Object3D) => data.push(...o.matrixWorld.elements, Number(o.visible))
    for (const name of all) {
      add(pivot(name))
      const f = face(name)
      f.skeleton.bones.forEach(add)
      data.push(...f.morphTargetInfluences!)
    }
    for (const name of ['The lamp swings', 'Peter · sliding oak bar', 'Wendy’s medicine', 'The family bottle',
      'Tootles’s hanger', 'Peter’s sword · Barbecue', 'The heartless pipes', 'Tootles’s pillow', 'Nibs’s pillow',
      'Wendy’s count · 1', 'Wendy’s count · 2', 'cork', ...boys.map(boy => `Hazel stick · ${boy}`)]) {
      const item = s.live.getObjectByName(name)
      if (item) {
        add(item)
        const child = item.getObjectByName('bundle') ?? item.getObjectByName('liquid')
        if (child) add(child)
      }
    }
    for (const mesh of obj('Portière · right').children)
      if (mesh instanceof Mesh) data.push(...mesh.morphTargetInfluences!)
    const fairy = s.scene.getObjectByName('Tinker Bell · living light')
    assert.ok(fairy instanceof PointLight)
    add(fairy)
    data.push(fairy.intensity)
    assert.ok(data.every(Number.isFinite))
    return data
  }
  return { s, obj, pivot, body, part, hand, face, mood, seek, state }
}
type Scene = ReturnType<typeof observer>

// Check the deformed skin, including fingers, rather than inferring contact
// from the distance between two pivots or the existence of an IK target.
function skin(mesh: SkinnedMesh, bones: RegExp) {
  const weights = mesh.geometry.attributes.skinIndex
  const points: Vector3[] = []
  for (const j of new Set<number>(mesh.geometry.index!.array)) {
    if (!bones.test(mesh.skeleton.bones[weights.getX(j)].name)) continue
    points.push(mesh.getVertexPosition(j, vec(0, 0, 0)).applyMatrix4(mesh.matrixWorld))
  }
  assert.ok(points.length > 20)
  return points
}

function descendants({ body, part, hand, seek, mood }: Scene) {
  near(hand('twin1', 'left'), hand('twin2'), 23, 'the twins join hands')
  seek(1)
  for (const [i, name] of bed.entries()) {
    const night = name === 'john' ? 'john' : `${name}Night` as const
    assert.equal(body(name).root.name, looks[night].role)
    const hip = part(name, 'hips')
    assert.ok(Math.abs(hip.x - (-2.28 + .55 * i)) < .012 && hip.y > .53 && hip.y < .61, `${name} off the bed`)
    for (const side of ['L', 'R']) {
      const foot = part(name, 'foot' + side)
      assert.ok(foot.y > .49 && foot.y < .56 && foot.z > hip.z + .36 && foot.z < -1.55)
    }
  }
  assert.ok(part('michael', 'hips').y < .097 && part('michael', 'footL').y < .067)
  assert.ok(part('michael', 'hips').distanceTo(part('wendy', 'footR')) < .464)
  assert.ok(part('peter', 'hips').y < .49)
  seek(word(3, 'white rat'))
  near(hand('nibs'), part('nibs', 'lips'), 139, 'Nibs’s whiskers')
  seek(word(7, 'Are you glad'))
  near(hand('tootles'), part('john', 'armL', .072, -.013, .027), 8, 'Tootles nudges John')
  seek(word(18, 'married'))
  near(hand('wendy'), hand('wendy', 'left'), 44, 'the two story hands meet')
  seek(word(22, 'three descendants'))
  const straight = (finger: number) => objAngle(body('wendy').root.getObjectByName(`f${finger}2R`)!)
  assert.ok(straight(2) < .1 && straight(3) < .1 && straight(4) < .1 && straight(5) > .6)
  seek(word(25, 'I am'))
  assert.ok(mood('twin2', 'smile') > .57)
}

function objAngle(o: Object3D) {
  return o.quaternion.angleTo(o.quaternion.clone().identity())
}

function hurray({ obj, body, part, hand, seek, mood }: Scene) {
  for (const [giver, side, other, line, phrase] of [
    ['tootles', 'left', 'nibs', 42, 'pillow'], ['nibs', 'right', 'tootles', 43, 'back'],
  ] as const) {
    const pillow = obj(giver === 'tootles' ? 'Tootles’s pillow' : 'Nibs’s pillow')
    seek(word(line, phrase))
    near(hand(giver, side), point(obj('corner', pillow)), .02, `${giver} holds the piping`)
    assert.ok(pillow.scale.y < .75 && mood(other, 'blink') > .98)
    const cloth = obj('Fabric', body(other).root)
    assert.ok(cloth instanceof SkinnedMesh)
    // The cap of a set-in sleeve is bound to the collar and upper arm.
    // Measure their pressed surfaces, not a proxy point above the arm.
    const sleeve = skin(cloth, side === 'left' ? /^(arm|collar)R$/ : /^(arm|collar)L$/)
    const ticking = pillow.children.find(o => o instanceof Mesh)
    assert.ok(ticking instanceof Mesh)
    const { position } = ticking.geometry.attributes
    const v = vec(0, 0, 0), sign = side === 'left' ? 1 : -1
    let gap = Infinity
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i)
      if (sign * v.y < .042 || Math.abs(v.z) > .064 || Math.abs(v.x) > .132) continue
      v.applyMatrix4(ticking.matrixWorld)
      for (const p of sleeve) gap = Math.min(gap, p.distanceToSquared(v))
    }
    assert.ok(Math.sqrt(gap) < .006, `${giver} missed the flannel by ${Math.sqrt(gap) * 1000} mm`)
    const travel = line === 42 ? [42.304, 42.416, 42.733, 42.849] : [43.174, 43.613, 44.019, 44.133]
    for (const p of travel) {
      seek(p)
      near(hand(giver, side), point(obj('corner', pillow)), .1, `${giver} loses the pillow at ${p}`)
    }
    seek(41)
    near(point(pillow), vec(part(giver, 'hips').x, .534, -3.39), .1, 'pillow restored')
  }
  seek(word(41, 'Peter hated'))
  assert.ok(mood('peter', 'grief') > .24 && mood('wendy', 'smile') > 0)
  seek(45)
  assert.ok(mood('peter', 'grief') > .5)
}

function groan({ obj, part, hand, seek, mood }: Scene) {
  near(hand('wendy'), part('peter', 'waist', -.022, -.006, .154), .1, 'below Peter’s ribs')
  assert.ok(hand('wendy').y < part('peter', 'chest').y)
  const quilt = obj('The seven gables · turned-back quilt') as Mesh
  const hem = quilt.geometry.attributes.position.getZ(91)
  seek(word(55, 'hollow groan'))
  assert.ok(mood('peter', 'speak') > .78 && mood('peter', 'grief') > .5)
  seek(60.957)
  for (const name of bed) {
    assert.ok(part(name, 'footR').y < .119 && part(name, 'hips').z > -1.41)
  }
  assert.ok(quilt.geometry.attributes.position.getZ(91) > hem + .811)
  assert.equal(obj('Mushroom seat 0').visible, false)
  seek(53)
  assert.equal(quilt.geometry.attributes.position.getZ(91), hem)
  assert.equal(obj('Mushroom seat 0').visible, true)
}

function arrangements({ obj, hand, part, seek, mood }: Scene) {
  near(hand('wendy'), part('john', 'armR', -.032, -.048, .027), 2, 'clutch John')
  near(hand('wendy', 'left'), part('michael', 'armL', .052, -.032, .019), 2, 'clutch Michael')
  const bar = obj('Peter · sliding oak bar')
  const closed = point(bar)
  seek(word(73, 'grown-ups'))
  near(hand('peter'), point(bar, .128, .91, .111), .2, 'hand on sliding bar')
  assert.ok(point(bar).distanceTo(closed) > .184)
  assert.equal(obj('Mushroom seat 9').visible, false)
  const perSecond = 1 / (phase(11, 74) - phase(11, 73))
  const breaths: number[] = []
  for (let i = 0; i <= 30; i++) {
    seek(73.56 + perSecond * i / 30)
    breaths.push(mood('peter', 'speak'))
    assert.ok(part('peter', 'hips').x > 4.42)
  }
  assert.equal(breaths.slice(1).filter((v, i) => v > .42 && breaths[i] <= .42).length, 5)
  seek(64)
  near(point(bar), closed, .01, 'bar home again')
  assert.equal(obj('Mushroom seat 9').visible, true)
}

function defender({ obj, hand, part, seek, pivot }: Scene) {
  const hanger = obj('Tootles’s hanger')
  near(point(hanger), hand('tootles'), .01, 'guard drawn back')
  assert.ok(point(obj('tip', hanger)).y > 1.41)
  assert.equal(pivot('peter').visible, false)
  const arm = hand('tootles')
  const space = part('nibs', 'hips').distanceTo(part('wendy', 'hips'))
  seek(word(84, 'held back'))
  assert.ok(part('nibs', 'hips').distanceTo(part('wendy', 'hips')) > space + .114)
  seek(84.934)
  assert.ok(pivot('peter').visible)
  seek(word(83, 'blood him'))
  near(hand('tootles'), point(hanger), .1, 'warning grip')
  assert.ok(arm.distanceTo(hand('tootles')) > .236)
  seek(80)
  near(point(hanger), vec(.91, .516, -1.633), .01, 'hanger on bed')
  assert.ok(hand('tootles').distanceTo(point(hanger)) > .36)
}

function courier({ obj, face, part, hand, seek, mood, body }: Scene) {
  const curtain = obj('Portière · right').children[0] as Mesh
  const opening = () => curtain.morphTargetInfluences![0]
  const taps = [word(88, 'knock'), word(88, 'twice')]
  for (const tap of taps) {
    seek(tap)
    near(hand('nibs', 'left'), vec(2.74, 1.06, -3.88), 19, 'jamb contact')
    const knuckles = skin(face('nibs'), /^f..L$/)
    const gap = Math.min(...knuckles.map(p => Math.hypot(Math.max(0, Math.abs(p.x - 2.74) - .023), p.z + 3.88)))
    assert.ok(gap < .008, `knuckles missed the jamb by ${gap}`)
  }
  seek((taps[0] + taps[1]) / 2)
  assert.ok(hand('nibs', 'left').z > -3.756)
  seek(word(88, 'sitting up'))
  const sitting = part('tink', 'head').y
  assert.ok(opening() > .27 && mood('tink', 'blink') < 1)
  seek(word(91, 'asleep'))
  assert.ok(opening() < .02 && mood('tink', 'blink') > .98)
  assert.ok(part('tink', 'head').y < sitting - .041)
  seek(word(93, 'curtains'))
  near(hand('peter'), vec(3.071, 1.069, -3.882), 1, 'braid at the curtain')
  seek(94.82)
  assert.ok(opening() > .1 && Math.abs(part('tink', 'footL').y - .828) < .009)
  assert.equal(body('wendy').root.name, looks.wendyCloak.role)
  seek(87)
  assert.equal(body('wendy').root.name, looks.wendyIsland.role)
}

function invitation({ pivot, mood, part, seek, obj }: Scene) {
  const high = part('nibs', 'hips').y
  assert.ok(pivot('nibs').position.y > .29 && part('nibs', 'footL').y > .3)
  assert.ok(pivot('peter').position.y === 0 && part('curly', 'footL').y < .13)
  seek(word(98, 'jumped'))
  for (const name of ['curly', 'slightly', 'twin1'] as const) assert.ok(pivot(name).position.y > .034)
  seek(word(100, 'screens'))
  assert.ok(part('nibs', 'hips').y < high - .14)
  assert.ok(Math.abs(part('wendy', 'handL').y - part('wendy', 'handR').y) < .118)
  seek(word(102, 'bitter smile'))
  assert.ok(mood('peter', 'smile') > .21)
  const roll = point(obj('Hazel stick · nibs'))
  const before = roll.distanceTo(part('nibs', 'hips'))
  seek(102.99)
  assert.ok(roll.distanceTo(part('nibs', 'hips')) < before - 2)
}

const staffHand = (boy: Person) => ['curly', 'michael', 'twin1', 'twin2'].includes(boy) ? 'left' : 'right'

function medicine({ obj, hand, part, body, seek, pivot }: Scene) {
  const cup = obj('Wendy’s medicine'), bottle = obj('The family bottle')
  const held = obj('cork', bottle)
  const water = obj('liquid', cup) as Mesh
  const ml = word(103, 'counted')
  near(hand('wendy', 'left'), point(bottle), .1, 'bottle')
  near(hand('wendy'), point(held), .1, 'stopper')
  assert.ok(water.visible && water.geometry.drawRange.count > 0)
  for (const [i, hit] of [ml, word(103, 'the drops')].entries()) {
    const drop = obj(`Wendy’s count · ${i + 1}`)
    seek(hit)
    assert.ok(drop.visible)
    near(point(drop, 0, -1, 0), vec(4.114, 1.121, -.688), .04, 'drop at waterline')
    seek(hit - .003)
    assert.ok(drop.visible && point(drop).y > 1.179)
    const origin = point(obj('mouth', bottle), .005)
    near(origin, vec(4.114, 1.213, -.688), 1.5, 'moistened lip')
    seek(hit + .004)
    assert.ok(!drop.visible && obj(`Wendy’s ripple · ${i + 1}`).visible)
  }
  seek(103)
  assert.ok(!water.visible && obj('Far too much · pour').visible === false)
  near(point(held), point(obj('mouth', bottle)), .05, 'replaced stopper')
  assert.equal(body('nibs').root.name, looks.nibsNight.role)
  for (const [name, take] of [
    ['curly', 103.196], ['twin1', 103.254], ['twin2', 103.229],
    ['tootles', 103.298], ['nibs', 103.163], ['slightly', 103.339],
  ] as const) {
    seek(take)
    assert.equal(body(name).root.name, looks[name].role)
    near(hand(name, staffHand(name)), point(obj(`Hazel stick · ${name}`)), .1, 'take the hazel')
  }
  seek(103.416)
  const stream = obj('Far too much · pour')
  assert.ok(stream.visible)
  near(point(stream, 0, .5), point(obj('mouth', bottle), .005), 1, 'pour continuous with glass')
  seek(103.829)
  near(hand('wendy', 'left'), point(obj('handle', cup)), 1, 'the interrupted offer')
  assert.ok(point(obj('base', cup)).y > 1.12)
  seek(word(103, 'prepared it'))
  near(point(obj('base', cup)), vec(4.12, 1.05, -.68), .01, 'cup seated on the ledge')
  const pipes = obj('The heartless pipes')
  const notes = new Set<number>()
  for (const p of [word(108, 'playing gaily'), word(108, 'heartless pipes'), word(108, 'run about'),
    word(108, 'undignified'), 109, word(109, 'mother')]) {
    seek(p)
    const mouth = part('peter', 'lips')
    const gaps = Array.from({ length: 9 }, (_, i) => point(pipes, (i - 4) * .016, .08, -.008).distanceTo(mouth))
    assert.ok(Math.min(...gaps) < .012)
    notes.add(gaps.indexOf(Math.min(...gaps)))
    near(hand('peter'), point(pipes, -.058, .02, .003), .1, 'right reed binding')
    near(hand('peter', 'left'), point(pipes, .054, .004, .003), .1, 'left reed binding')
    assert.ok(pivot('peter').position.distanceTo(pivot('wendy').position) > .38)
  }
  assert.ok(notes.size >= 3)
  seek(113)
  assert.ok(point(pipes).distanceTo(part('peter', 'lips')) > .29)
  near(point(obj('base', cup)), vec(4.12, 1.05, -.68), .01, 'the cup was never taken')
}

function party({ obj, hand }: Scene) {
  for (const name of boys) {
    const stick = obj(`Hazel stick · ${name}`), parcel = obj('bundle', stick)
    near(hand(name, staffHand(name)), point(stick), .03, `stick in ${name}’s hand`)
    const down = point(parcel, 0, -.22).sub(point(parcel)).normalize()
    assert.ok(down.y < -.98, `${name}’s belongings are not hanging from the knot`)
  }
}

function parting(scene: Scene) {
  const { obj, face, hand, part, seek } = scene
  const take = word(120, 'take his hand')
  party(scene)
  seek(word(116, 'sticks over'))
  const ends = ['twin1', 'twin2'].map(boy => point(obj(`Hazel stick · ${boy}`), 0, -.14, 0))
  assert.ok(Math.abs(ends[0].distanceTo(ends[1]) - .024) < .002, 'the stick ends should just touch')
  seek(word(119, 'hand cheerily'))
  assert.ok(hand('peter').distanceTo(hand('wendy')) > .176)
  const high = take + .047
  seek(high)
  const first = hand('peter')
  near(first, hand('wendy'), 25, 'shake hands')
  const fingers = (a: Person) => skin(face(a), /^(hand|f..)[R]$/)
  const guest = fingers('wendy')
  const palms = fingers('peter')
  let gap = Infinity
  for (const a of palms) for (const b of guest) gap = Math.min(gap, a.distanceToSquared(b))
  assert.ok(Math.sqrt(gap) < .004, `the fitted hands missed each other by ${Math.sqrt(gap)}`)
  seek(take + .116)
  assert.ok(first.y - hand('peter').y > .078, 'the joined hands never moved')
  near(hand('peter'), hand('wendy'), 25, 'downstroke')
  seek(word(121, 'flannels'))
  near(hand('peter'), hand('wendy'), 25, 'lingering grip')
  assert.ok(hand('wendy', 'left').distanceTo(part('peter', 'handR')) < .136)
  seek(123)
  assert.ok(hand('peter').distanceTo(hand('wendy')) > .42)
}

function tableau(scene: Scene) {
  const { part, hand, pivot, mood, obj } = scene
  assert.ok(!pivot('tink').visible)
  for (const name of [...boys, 'wendy'] as const) {
    assert.ok(mood(name, 'speak') > .52, `${name} didn't open their mouth`)
    for (const side of ['right', 'left'] as const) {
      const shoulder = part(name, side === 'left' ? 'armL' : 'armR')
      const toPeter = part('peter', 'chest').sub(shoulder).normalize()
      assert.ok(hand(name, side).sub(shoulder).dot(toPeter) > .193, `${name}’s ${side} arm isn't extended`)
    }
  }
  for (const k of ['L', 'R']) assert.ok(part('wendy', `calf${k}`).y < .091, 'both knees down')
  const sword = obj('Peter’s sword · Barbecue')
  near(point(sword), hand('peter'), .1, 'sword in hand')
  assert.ok(point(obj('tip', sword)).y > 1.411)
  party(scene)
}

function clang(scene: Scene) {
  const { seek, obj, hand, pivot, s } = scene
  const sword = obj('Peter’s sword · Barbecue')
  near(point(sword), hand('peter'), 2, 'Peter seizes the hilt before drawing')
  seek(128.998)
  tableau(scene)
  seek(word(128, 'nearest tree'))
  const lamp = s.scene.getObjectByName('Tinker Bell · living light')
  assert.ok(lamp instanceof PointLight && lamp.intensity > .2 && pivot('tink').visible)
  assert.ok(pivot('tink').position.x > 4.35 && pivot('tink').position.y > .97)
  const clang = word(128, 'clash of steel')
  seek(clang + .007)
  assert.ok(Math.abs(obj('The lamp swings').rotation.z) > .048)
  assert.ok(lamp.intensity === 0 && !pivot('tink').visible)
  assert.ok(obj('The first clang · earth from the cross-roots').visible)
  seek(125)
  assert.equal(obj('The first clang · earth from the cross-roots').visible, false)
  near(point(sword), vec(4.15, .825, -1.48), .01, 'both horn rests')
  assert.ok(hand('peter').distanceTo(point(sword)) > 1)
}

function signal(scene: Scene) {
  const { seek, obj, part, hand, mood, pivot } = scene
  seek(14)
  tableau(scene)
  const high = hand('michael')
  seek(at(12, 14, 'ceased'))
  assert.ok(hand('michael').y < high.y - .249)
  for (const boy of boys) assert.ok(mood(boy, 'speak') < .01)
  seek(at(12, 16, 'mouths of the trees'))
  assert.ok(pivot('john').position.x > 3.53)
  seek(at(12, 17, 'beat the tom-tom') + .168)
  const low = hand('peter', 'left').y
  seek(at(12, 17, 'have won'))
  assert.ok(hand('peter', 'left').y > low + .198)
  seek(17.99)
  near(point(obj('Peter’s sword · Barbecue')), hand('peter'), .1, 'Peter still on guard')
  assert.ok(part('wendy', 'hips').y < .41)
}

const cases = [
  [11, 1, 12.21, descendants], [11, 27, word(42, 'pillow'), hurray],
  [11, 53, word(56, 'lower down'), groan], [11, 63, word(67, 'clutching'), arrangements],
  [11, 74, word(84, 'hanger'), defender], [11, 85, word(88, 'twice'), courier],
  [11, 95, 99.13, invitation], [11, 103, word(103, 'counted'), medicine],
  [11, 114, word(120, 'take his hand'), parting], [11, 125, word(128, 'seized his sword'), clang],
  [12, 14, at(12, 14, 'outstretched'), signal],
] as const

test('Only the burrow cuts in XI and XII belong to this company', () => {
  const ours = settings.flat().filter(v => (v.chapter === 11 || v.chapter === 12) && v.venue === 'burrow')
  assert.deepEqual(ours.map(v => [v.chapter, v.start, v.beat]), cases.map(([ch, start, , check]) => [ch, start, check.name]))
})

for (const [chapter, start, direct, check] of cases) test(`${chapter}:${start} · ${check.name}, direct seek, hold and reversal`, async t => {
  localStage(t)
  const base = chapter * 10000, row = base + Math.floor(direct)
  const visit = book.settings[chapter - 1].find(v => v.line === base + start)!
  const { cues } = readings[chapter - 1]
  const lines = cues.filter(([line]) => line === row)
  const offset = cues.slice(0, lines[0][1]).reduce((n, [line, , text], j) => n + text.length + Number(line === cues[j + 1][0]), 0)
  const width = lines.reduce((n, c) => n + c[2].length + 1, -1)
  const s = await buildStage(visit, base + direct, offset + (direct % 1) * width)
  try {
    s.scene.updateMatrixWorld(true)
    const d = s.script
    assert.ok(d instanceof Direction)
    assert.deepEqual([...new Set(d.cues.map(([p]) => Math.floor(p)))], Array.from({ length: d.end - start }, (_, i) => start + i))
    assert.ok(d.cues.every(([p], i) => p < d.end && (i === 0 ? p === start : p > d.cues[i - 1][0])))
    const scene = observer(s, base)
    const entered = scene.state(), guide = s.focus
    const checkState = () => {
      const after = scene.state()
      assert.equal(guide, s.focus)
      assert.equal(after.length, entered.length)
      const mismatch = entered.findIndex((v, i) => Math.abs(after[i] - v) > 1e-6)
      assert.equal(mismatch, -1, `${check.name}: changed pose or property at component ${mismatch}`)
    }
    scene.seek(direct, 3)
    checkState()
    check(scene)
    scene.seek(d.end - .0001)
    scene.seek(direct)
    checkState()
    for (const [at] of d.cues) if (at < direct) scene.seek(at)
    scene.seek(direct)
    checkState()
  } finally { s.dispose() }
})
