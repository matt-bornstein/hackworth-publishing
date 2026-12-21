import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, InstancedMesh, Mesh, SkinnedMesh, Vector3, type Object3D } from 'three'
import { volumes } from '../src/volumes/library'
import { homeBar, homeNotes } from '../src/volumes/peter-pan/audio/home'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { settings, type Visit } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import { paragraphs } from './reading-fixture'
import { rehearsalFor } from './rehearsal'
import { checkRoomAccess } from './set-dressing'
import { localStage } from './stage-environment'

const book = volumes.find(v => v.id === 'peter-pan')!.book
const source = paragraphs('peter-pan')
const visits = settings.flat().filter(v => v.venue === 'nursery' &&
  (v.chapter === 16 || v.chapter === 17 && v.start < 72))
const marks = {
  waiting: at(16, 7, 'embrace them first'), kennel: at(16, 13, 'into the kennel'),
  dream: at(16, 22, 'kennel was brought back'), punishment: at(16, 26, 'pressing her hand'),
  unbar: at(16, 49, 'unbarred') + .016, familiar: at(16, 58, 'good look'),
  surprisePlan: at(16, 71, 'never been away'), embrace: at(16, 80, 'went round'),
  adopt: at(17, 1, 'by the stair'), offer: at(17, 33, 'repulsed'),
  promiseSpring: at(17, 54, 'kiss with him'), forgotten: at(17, 61, 'Who is Tinker Bell'),
  missed: at(17, 71, 'toys'),
}

async function scene(v: Visit) {
  const mark = marks[v.beat as keyof typeof marks]
  const bound = book.settings[v.chapter - 1].find(b => b.id === v.id)!
  const chapter = source[v.chapter - 1], i = Math.floor(mark) - 1, prefix = v.chapter * 10000
  const characters = chapter.slice(0, i).join('').length + chapter[i].length * (mark % 1)
  const s = await buildStage(bound, prefix + mark, characters)
  s.scene.updateMatrixWorld()
  const script = s.script
  assert.ok(script instanceof Direction)
  const actors = s.live.children.filter((o): o is Group => o instanceof Group && !!actorAt(o))
  const seek = (p: number, dt = 0) => {
    assert.ok(p >= v.start && p < v.end, `${p} in ${v.id}`)
    s.tick(dt, prefix + p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.anchor.visible && s.focus.label)
  }
  function get(name: string) {
    const o = s.live.getObjectByName(name)
    assert.ok(o, `${v.id}: ${name} missing`)
    return o
  }
  function player(name: string) {
    const pivot = actors.find(a => a.userData.person === name)
    assert.ok(pivot, `${v.id}: ${name} missing`)
    const body = () => actorAt(pivot)!
    const part = (id: string) => body().root.getObjectByName(id)!
    const skin = () => part('Face') as SkinnedMesh
    const joint = (id: string, x = 0, y = 0, z = 0) => point(part(id), x, y, z)
    const mood = (id: string) => skin().morphTargetInfluences![skin().morphTargetDictionary![id]]
    const hand = (side: 'R' | 'L') => point(side === 'R' ? body().rightHand : body().leftHand)
    const eye = () => joint('eyeL').lerp(joint('eyeR'), .5)
    return { pivot, body, skin, part, joint, mood, hand, eye }
  }
  const fixtures: Object3D[] = []
  s.live.traverse(o => {
    if (/^(?:nana|paw[LR]|Oval link|Nana · travelling|The City hat|Outward casement|Sliding bar|In hand · |Embroidered counterpane|Ivories · |The toy-box|Drifting gold|General knowledge|Dovetailed drawer)/.test(o.name)) fixtures.push(o)
  })
  function snapshot() {
    const state: number[] = [s.exposure, ...s.walls.flat()]
    const names = [s.focus.label]
    const add = (o: Object3D) => state.push(+o.visible, ...o.matrixWorld.elements)
    add(s.focus.anchor)
    for (const pivot of actors) {
      const { root, leftHand, rightHand } = actorAt(pivot)!
      const face = root.getObjectByName('Face') as SkinnedMesh
      names.push(root.name)
      add(pivot)
      face.skeleton.bones.forEach(add)
      add(leftHand)
      add(rightHand)
      state.push(...face.morphTargetInfluences!)
      assert.ok(!Array.isArray(face.material))
      state.push(...(face.material.userData.pulse?.value ?? []))
    }
    for (const o of fixtures) {
      if (o.visible) add(o)
      if (o instanceof Mesh && o.morphTargetInfluences) state.push(...o.morphTargetInfluences)
      if (o instanceof InstancedMesh) state.push(...o.instanceMatrix.array)
    }
    assert.ok(state.every(Number.isFinite))
    return { names, state }
  }
  return { s, v, script, mark, get, player, seek, snapshot }
}
type Scene = Awaited<ReturnType<typeof scene>>
type Player = ReturnType<Scene['player']>

function near(a: Vector3, b: Vector3, mm: number, what: string) {
  const gap = 1000 * a.distanceTo(b)
  assert.ok(gap <= mm, `${what}: ${gap.toFixed(1)} mm > ${mm} mm`)
}

/** Use the fitted, moving skin, not the chart measurements. In particular
 * a nominal grip on an ivory still allows a hovering or penetrating finger. */
function closest(a: Player, mark: Vector3, joints: RegExp) {
  const face = a.skin(), { skinIndex } = face.geometry.attributes
  const p = new Vector3(), result = new Vector3(Infinity, 0, 0)
  for (const i of new Set(face.geometry.index!.array)) {
    if (!joints.test(face.skeleton.bones[skinIndex.getX(i)].name)) continue
    face.getVertexPosition(i, p).applyMatrix4(face.matrixWorld)
    if (p.distanceToSquared(mark) < result.distanceToSquared(mark)) result.copy(p)
  }
  return result
}

const house = 'Nana · travelling kennel with a pierced gable'
const bolt = 'Sliding bar · burnished thumb-rest'
const window = 'Outward casement · bolt'
const cover = (name: string) => 'Embroidered counterpane · ' + name
const kids = ['wendy', 'john', 'michael']

function parents({ seek, get, player, v }: Scene) {
  const mary = player('mary'), g = player('george')
  const kennel = get(house)
  if (v.beat === 'waiting') {
    assert.equal(kennel.visible, false)
    for (const name of kids) assert.equal(player(name).pivot.visible, true)
    assert.ok(point(get('nana')).y > .25)
    seek(9)
    for (const name of kids) assert.equal(player(name).pivot.visible, false)
    assert.equal(g.pivot.visible, false)
    seek(at(16, 12, 'window is open'))
    assert.ok(mary.pivot.position.z < -4 && get(window).rotation.y > 1.5)
    return
  }
  if (v.beat === 'kennel') {
    seek(13)
    assert.ok(!kennel.visible && !g.pivot.visible)
    seek(at(16, 13, 'all fours'))
    assert.ok(g.hand('R').y < .115 && g.hand('L').y < .115)
    seek(15)
    const hip = kennel.worldToLocal(g.joint('hips'))
    assert.ok(Math.abs(hip.x) < .27 && hip.y > .26 && hip.y < .44 && hip.z < .67)
    assert.ok(g.eye().y < 1.2)
    seek(16.988)
    near(g.hand('L'), point(get('pawL')), 92, 'deference to Nana')
    return
  }
  const hat = get('The City hat')
  if (v.beat === 'dream') {
    const carried = kennel.worldToLocal(g.joint('hips'))
    assert.ok(kennel.position.y > .29 && carried.z < .69 && carried.y > .29)
    for (const [role, k] of [['porter', 1], ['coachman', -1]] as const) {
      for (const end of [-1, 1]) near(player(role).hand(k === end ? 'L' : 'R'),
        point(kennel, k * .67, .502, end * .714 * .654), 18, `${role} bail`)
    }
    seek(at(16, 22, 'sitting together'))
    const paw = point(get('pawL'))
    assert.ok(paw.y > .5 && paw.distanceTo(mary.joint('hips')) < .382)
    near(mary.hand('R'), paw, 92, 'comforting paw')
    seek(at(16, 22, 'kiss his wife'))
    near(point(kennel), vec(-2.76, 0, 4.23), .01, 'set down')
    assert.ok(Math.abs(mary.pivot.position.y) < .001, 'kneeling on the floor')
    for (const knee of ['calfL', 'calfR']) assert.ok(Math.abs(mary.joint(knee).y - .065) < .011)
    near(closest(mary, g.joint('lips'), /^head$/), g.joint('lips'), 29, 'cheek greeting')
    seek(at(16, 23, 'scornfully'))
    near(player('liza').hand('R'), point(hat.getObjectByName('brim')!), .1, 'hat to Liza')
    return
  }
  near(mary.hand('R'), g.hand('L'), 34, 'reassuring pressure')
  seek(27)
  assert.ok(!hat.visible && !player('liza').pivot.visible)
  seek(at(16, 33, 'shut that window'))
  assert.ok(get(window).rotation.y > 1.6 && mary.pivot.position.x < 4.25)
  seek(35.74)
  assert.ok(g.mood('blink') > .93 && mary.pivot.position.x > 6)
}

function music({ seek, get, player }: Scene) {
  const peter = player('peter'), mary = player('mary')
  const keys = get('Cottage piano · natural key balance rail')
  const iron = get(bolt)
  near(peter.hand('R'), point(iron), 2, 'unbarring hand')
  seek(at(16, 38, 'That’s right'))
  near(peter.hand('R'), point(iron), 2, 'barring hand')
  near(point(iron), vec(-.06, 1.08, -4.48), .1, 'bar home')
  // The eighteenth bar lies inside paragraph 40; inspect both hands
  // during the actual attacks, not the silent intervals between them.
  const struck = new Set<number>()
  const bar = phase(16, at(16, 35, 'played')) + 17 * homeBar - phase(16, 40)
  const notes = homeNotes(17, false)
  for (const side of ['left', 'right'] as const) for (const note of notes[side]) {
    seek(40 + (bar + note.at + .091) / (phase(16, 41) - phase(16, 40)))
    const key = point(keys.children[side === 'left' ? 0 : 1])
    assert.ok(key.y < .741)
    const index = 7 * Math.floor(note.key / 12) + [0, 2, 4, 5, 7, 9, 11].indexOf(note.key % 12) - 12
    assert.ok(Math.abs(key.x - (6.7 + (index - 25.5) * .02356)) < .0001)
    struck.add(key.x)
    near(closest(mary, key, side === 'left' ? /^f2[23]L$/ : /^f2[23]R$/), key, 13, `${side} finger on ivory`)
  }
  assert.ok(struck.size >= 6)
  seek(at(16, 43, 'two tears'))
  assert.equal(point(keys.children[0]).y, .75)
  assert.equal(point(keys.children[1]).y, .75)
  assert.ok(mary.eye().y < 1.14 && mary.eye().z < -.279)
  near(mary.joint('hips'), vec(6.7, .575, .2), 105, 'Mary stays on the piano stool')
  const dry = peter.mood('smile')
  seek(at(16, 48, 'funny faces'))
  assert.ok(peter.mood('smile') > dry + .15)
  seek(at(16, 48, 'knocking'))
  assert.ok(peter.mood('grief') > .45 && iron.position.x > 1)
  seek(49.986)
  assert.ok(get(window).rotation.y > 1.67 && peter.pivot.position.z < -6)
}

function returns({ seek, get, player, v, s }: Scene) {
  const w = player('wendy'), j = player('john'), m = player('michael')
  const g = player('george'), mary = player('mary')
  if (v.beat === 'familiar') {
    assert.ok(m.pivot.position.x < j.pivot.position.x && g.mood('blink') === 1)
    seek(50)
    assert.ok(kids.every(name => player(name).pivot.position.z < -4.6))
    seek(51)
    assert.ok(kids.every(name => player(name).pivot.position.y === 0))
    seek(53)
    near(m.hand('L'), vec(-2.17, .906, 1.19), 33, 'bedpost')
    seek(55)
    assert.ok(j.pivot.position.z > 4 && j.eye().y < .93)
    return
  }
  if (v.beat === 'surprisePlan') {
    seek(71.999)
    for (const [i, name] of kids.entries()) {
      const a = player(name), body = get(cover(name))
      assert.ok(body.children.some(o => o instanceof Mesh && (o.morphTargetInfluences?.[0] ?? 0) > .98))
      assert.ok(a.eye().y > .66 && a.eye().y < .851)
      near(a.eye(), vec(i === 1 ? 3.72 : -3.72, .765, [-1.18, 2.1, .72][i]), 77, `${name} on pillow`)
    }
    seek(60)
    assert.ok(mary.eye().z < -.279)
    seek(66.28)
    assert.ok(w.pivot.position.x > 3 && j.pivot.position.x > 3 && m.pivot.position.x > 2.7)
    assert.ok(mary.eye().y > 1.07)
    return
  }
  const peter = player('peter')
  seek(75)
  assert.ok(mary.joint('hips').y < .64 && mary.joint('hips').y > .49 && !peter.pivot.visible)
  seek(at(16, 80, 'run to her'))
  near(mary.hand('R'), w.joint('chest'), 136, 'Wendy in the right arm')
  near(mary.hand('L'), j.joint('chest'), 136, 'John in the left')
  near(m.hand('R'), mary.joint('waist'), 231, 'Michael between them')
  assert.ok(!peter.pivot.visible && g.mood('blink') > .9)
  seek(at(16, 81, 'staring in'))
  assert.ok(g.pivot.position.x > 1 && get('nana').visible)
  assert.ok(peter.pivot.visible && peter.pivot.position.z < -4.83)
  assert.ok(point(s.focus.anchor).z < -4.6)
  near(peter.hand('L'), vec(-.256, .757, -4.764), 36, 'hand on the sill')
}

function adoption({ seek, player }: Scene) {
  const boys = ['nibs', 'tootles', 'curly', 'slightly', 'twin1', 'twin2'].map(player)
  const dad = player('george')
  for (const a of boys) {
    assert.ok(a.pivot.position.y < 0)
    assert.ok(['footL', 'footR'].some(id => {
      const foot = a.joint(id)
      const y = -.169 * Math.ceil((foot.z - 7.4) / .249) + .005
      return Math.abs(foot.y - y - .073 * a.pivot.scale.y) < .014
    }), `${a.pivot.name} has no weight on a tread`)
    const hand = a.part('In hand · ' + a.pivot.name)
    near(point(hand), a.eye(), 217, 'cap on the upper stair')
  }
  seek(1.92)
  for (const a of boys) {
    assert.ok(Math.abs(a.pivot.position.z - .907) < .01)
    assert.ok(!a.part('Sailor cap').visible)
    near(point(a.part('In hand · ' + a.pivot.name)), a.hand('R'), 1, 'cap in hand')
  }
  seek(6.52)
  assert.ok(boys[0].eye().y < .87)
  seek(9)
  assert.ok(dad.mood('grief') > .74)
  seek(14)
  assert.ok(dad.mood('smile') > .36)
  seek(16.992)
  assert.ok([dad, ...boys].every(a => a.pivot.position.z > 5.55))
}

function parting({ seek, player, v, get }: Scene) {
  const w = player('wendy'), peter = player('peter')
  if (v.beat === 'offer') {
    const mary = player('mary')
    near(mary.hand('R'), peter.hand('L'), 44, 'Peter pushes away the offered hands')
    near(mary.hand('L'), peter.hand('R'), 44, 'Peter pushes away the offered hands')
    seek(17)
    assert.equal(get(window).rotation.y, 0)
    seek(at(17, 17, 'open it'))
    const lever = get('Night fastening · drop handle')
    near(w.hand('R'), point(lever, 0, -.09, .045), 18, 'Wendy at the fastener')
    seek(18)
    assert.ok(get(window).rotation.y > 1.6)
    return
  }
  if (v.beat === 'promiseSpring') {
    const mary = player('mary')
    const corner = mary.joint('lips', -.024, .003, .008)
    near(closest(peter, corner, /^head$/), corner, 17, 'the kiss no one else could get')
    seek(at(17, 37, 'tightened her grip'))
    near(mary.hand('L'), w.joint('armR'), 84, 'hold on Wendy')
    seek(at(17, 54, 'promised'))
    near(w.hand('L'), peter.hand('R'), 46, 'the promise')
    seek(54.98)
    assert.ok(peter.pivot.position.z < -10)
    return
  }
  const michael = player('michael')
  if (v.beat === 'forgotten') {
    assert.match(w.body().root.name, /wendySpring/)
    assert.ok(w.pivot.position.z < -4.8 && peter.pivot.position.z < -4.8)
    assert.ok(michael.pivot.position.z > -4.4)
    seek(57)
    near(w.hand('R'), peter.hand('L'), 39, 'remembering')
    seek(56)
    assert.ok(!peter.pivot.visible && player('john').pivot.visible)
    return
  }
  assert.match(w.body().root.name, /wendyGrown/)
  assert.ok(get('Drifting gold').visible)
  seek(at(17, 71, 'general knowledge'))
  assert.match(w.body().root.name, /wendyLater/)
  near(w.hand('L'), point(get('General knowledge'), -.068, -.021, 0), 19, 'the prize')
  seek(66.92)
  assert.ok(!peter.pivot.visible && michael.pivot.visible)
  seek(at(17, 69, 'been crying'))
  assert.ok(michael.mood('grief') > w.mood('grief') + .38)
  near(closest(michael, w.hand('L'), /^head$/), w.hand('L'), 41, 'Wendy comforts Michael')
  seek(70.63)
  assert.ok(peter.pivot.visible && !michael.pivot.visible)
  seek(71.98)
  assert.match(w.body().root.name, /wendyGrown/)
  assert.ok(!peter.pivot.visible && !get('Drifting gold').visible)
  assert.equal(get('The toy-box lid').rotation.x, 0)
}

test('Barrie · the thirteen visits home: direct entry, contact, rehearsal, hold and reverse', async t => {
  localStage(t)
  const rehearsal = rehearsalFor(book)
  assert.equal(visits.length, 13)
  for (const visit of visits) await t.test(visit.beat, async () => {
    const shot = await scene(visit)
    const { s, script, mark, seek, snapshot } = shot
    try {
      const direct = snapshot()
      const compare = () => {
        const now = snapshot()
        assert.deepEqual(now.names, direct.names)
        assert.equal(now.state.length, direct.state.length)
        const wrong = now.state.findIndex((v, i) => Math.abs(v - direct.state[i]) > 1e-7)
        assert.equal(wrong, -1, `${visit.beat}: state ${wrong} differs after seeking`)
      }
      seek(mark, 3)
      compare()
      switch (visit.beat) {
        case 'waiting': case 'kennel': case 'dream': case 'punishment': parents(shot); break
        case 'unbar': music(shot); break
        case 'familiar': case 'surprisePlan': case 'embrace': returns(shot); break
        case 'adopt': adoption(shot); break
        default: parting(shot)
      }
      assert.deepEqual([...new Set(script.cues.map(([p]) => Math.floor(p)))],
        Array.from({ length: visit.end - visit.start }, (_, i) => visit.start + i))
      seek(visit.start)
      checkRoomAccess(s)
      rehearsal.run(s)
      if (visit.turn) {
        seek(visit.turn - visit.chapter * 10000)
        checkRoomAccess(s)
      }
      seek(visit.end - .0001)
      for (const [p] of script.cues.slice().reverse()) if (p > mark) seek(p)
      seek(mark)
      compare()
    } finally {
      s.dispose()
    }
  })
  assert.equal(rehearsal.count, visits.length)
  t.diagnostic(`${rehearsal.cues} directions tried on the fitted company`)
})
