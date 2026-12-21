import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Mesh, ShaderMaterial, SkinnedMesh, type Object3D, type Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { point, vec } from '../src/volumes/peter-pan/direction'
import { trees } from '../src/volumes/peter-pan/forest'
import { boys, type Boy } from '../src/volumes/peter-pan/procession/steps'
import { settings } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
import { buildStage } from '../src/world/production'
import type { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const visits = volumes.find(v => v.id === 'peter-pan')!.book.settings[4]
const word = (n: number, phrase: string) => at(5, n, phrase)
const sec = (p: number) => phase(5, p)

function part(o: Object3D, name: string) {
  const node = o.getObjectByName(name)
  assert.ok(node, `${o.name}: missing ${name}`)
  return node
}

function near(a: Vector3, b: Vector3, mm: number, label: string) {
  const distance = 1000 * a.distanceTo(b)
  assert.ok(distance <= mm, `${label}: ${distance.toFixed(2)} mm apart (limit ${mm} mm)`)
}

// A socket match alone does not prove contact with a costume or prop.
function surface(mesh: Object3D, world: Vector3, mm: number) {
  assert.ok(mesh instanceof Mesh)
  const at = vec(0, 0, 0)
  let gap = Infinity
  for (let i = 0; i < mesh.geometry.attributes.position.count; ++i) {
    mesh.getVertexPosition(i, at).applyMatrix4(mesh.matrixWorld)
    gap = Math.min(gap, at.distanceToSquared(world))
  }
  assert.ok(Math.sqrt(gap) * 1000 < mm, `${mesh.name} misses by ${(1000 * Math.sqrt(gap)).toFixed(2)} mm`)
}

function marks(s: Stage) {
  const get = (name: string) => part(s.live, name)
  const company = s.live.children.filter(o => o.userData.person)
  const player = (role: string) => {
    const a = company.find(o => o.userData.person === role)
    assert.ok(a, `${s.id}: missing ${role}`)
    return a
  }
  const joint = (role: string, name: string, x = 0, y = 0, z = 0) => point(part(player(role), name), x, y, z)
  const seek = (p: number, dt = 0) => {
    s.tick(dt, 50000 + p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.anchor.visible && s.focus.label)
  }
  const snapshot = () => {
    s.scene.updateMatrixWorld()
    const state = [...s.walls.flat(), ...point(s.focus.anchor).toArray()]
    for (const a of company) {
      const face = part(a, 'Face')
      assert.ok(face instanceof SkinnedMesh)
      state.push(Number(a.visible), ...a.matrixWorld.elements, ...face.morphTargetInfluences!)
      for (const bone of face.skeleton.bones) state.push(...bone.matrixWorld.elements)
    }
    s.live.children.forEach(obj => {
      if (obj.userData.species || /^(arrow|bow|acorn|topper|pistol|cutlass|handkerchief|dagger|Jas\.|The rootless|Smoke from|Two columns)/.test(obj.name)) {
        obj.traverse(o => {
          state.push(Number(o.visible), ...o.matrixWorld.elements)
          if (o instanceof Mesh) state.push(...o.morphTargetInfluences ?? [])
        })
      }
    })
    assert.ok(state.every(Number.isFinite), s.id)
    return state
  }
  return { get, player, joint, seek, snapshot, company, s }
}
type Marks = ReturnType<typeof marks>

/** The very first sample is a direct jump into the event. Walk back to
 * the opening and into it, then come backwards through it and hold. */
async function take(t: TestContext, direct: number, check: (m: Marks) => void) {
  localStage(t)
  const index = settings[4].findIndex(v => v.start <= direct && direct < v.end)
  const visit = settings[4][index]
  const s = await buildStage(visits[index], 50000 + direct)
  try {
    const m = marks(s)
    const state = m.snapshot()
    const repeat = () => {
      const replay = m.snapshot()
      assert.equal(replay.length, state.length, visit.id)
      const bad = replay.findIndex((v, i) => Math.abs(v - state[i]) > 1e-6)
      assert.equal(bad, -1, `${visit.id} changed at ${bad} on repeated entry: ${state[bad]} → ${replay[bad]}`)
    }
    m.seek(visit.start)
    m.seek(direct - .003)
    m.seek(direct)
    repeat()
    m.seek(visit.end - .0001)
    m.seek(direct + .003)
    m.seek(direct)
    repeat()
    m.seek(direct, 3)
    repeat()
    check(m)
  } finally {
    s.dispose()
  }
}

test('V:1 · single file, six real hilts, the knuckles and the tree whistle', t =>
  take(t, word(4, 'hand on his dagger'), ({ s, player, joint, seek, get }) => {
    const daggers = s.live.children.filter(o => o.name === 'dagger')
    assert.equal(daggers.length, 6)
    boys.forEach((boy, i) => {
      assert.ok(player(boy).visible)
      if (i) assert.ok(player(boy).position.x < player(boys[i - 1]).position.x)
      near(joint(boy, 'rightHand'), point(daggers[i]), 6, `${boy} at his dagger`)
    })
    const gait = boys.map(boy => joint(boy, 'footR').y)
    seek(word(4, 'steal by in single file') + .034)
    assert.ok(boys.some((name, i) => Math.abs(joint(name, 'footR').y - gait[i]) > .019))
    seek(word(7, 'biting his knuckles'))
    near(joint('tootles', 'leftHand'), joint('tootles', 'lips'), 54, 'knuckles')
    seek(word(8, 'dances ecstatically'))
    near(joint('slightly', 'lips'), point(part(get('flute'), 'mouth')), 15, 'whistle at lips')
    near(joint('slightly', 'leftHand'), point(get('flute')), 5, 'whistle in hand')
    const bell = point(get('flute'), 0, -.133)
    seek(word(8, 'cuts whistles'))
    const edge = daggers[2].worldToLocal(point(get('Last curl of sapwood')))
    assert.ok(edge.y > .072 && edge.y < .29 && Math.hypot(edge.x, edge.z) < .002)
    seek(word(8, 'dances ecstatically'))
    near(point(get('flute'), 0, -.133), bell, .01, 'direct or after carving')
  }))

test('V:9 · four carriers, working seat and boot, two cigars and the caught tab', t =>
  take(t, word(13, 'tearing sound'), ({ get, joint, seek, player }) => {
    const chair = get('Jas. Hook’s travelling chair')
    const bearers = ['foggerty', 'turley', 'scourie', 'teynte']
    const frame = () => {
      bearers.forEach((name, i) => {
        for (const h of [-1, 1]) {
          const handle = part(chair, `Grip ${i % 2 ? 1 : -1}/${i < 2 ? -1 : 1}/${h}`)
          near(joint(name, h > 0 ? 'leftHand' : 'rightHand'), point(handle), 6, name + ' on the stave')
        }
      })
      near(joint('hook', 'hips'), point(part(chair, 'Seat')).add(vec(0, .125, 0)), 12, 'seat')
      assert.ok(get('Hook holder').visible)
      near(joint('hook', 'lips'), point(get('Hook holder')), .1, 'holder at mouth')
      const smoke = get('Two columns of cigar smoke')
      assert.ok(smoke instanceof Mesh && smoke.material instanceof ShaderMaterial && smoke.visible)
      for (const [ember, tip] of [['Right ember', 'tipA'], ['Left ember', 'tipB']]) {
        near(point(get(ember)), smoke.material.uniforms[tip].value, .1, ember)
      }
    }
    frame()
    near(point(get('Hook point')), point(get('Skylights’s shoulder tab'), 0, .008), 5, 'the real iron catches cloth')
    seek(word(13, 'ruffling'))
    surface(part(player('hook'), 'Collar picots'), joint('skylights', 'leftHand'), 5)
    seek(word(13, 'kicked aside'))
    near(joint('hook', 'footR', 0, -.039, .164), joint('skylights', 'hips', .126, .016, .027), 9, 'boot sweeps sailor aside')
    seek(word(12, 'reclined'))
    surface(part(player('hook'), 'Storm mantle'), point(part(chair, 'Bolster')), 15)
    surface(part(player('hook'), 'Trim'), point(part(chair, 'Seat')), 9)
    for (const side of ['L', 'R']) assert.ok(Math.abs(joint('hook', 'foot' + side).y - point(part(chair, 'Footboard')).y - .096) < .026)
    const before = chair.position.x
    frame()
    seek(word(12, 'encouraged them') + .007)
    frame()
    assert.ok(chair.position.x > before + .23)
    seek(14.4)
    assert.ok(player('skylights').visible && joint('skylights', 'head').y < .32)
    assert.ok(chair.position.x > player('skylights').position.x + 1)
  }))

test('V:15 · palms on the path, Lily bringing up the rear, predators, clock and another circuit', t =>
  take(t, word(15, 'on all fours'), ({ s, seek, get, player, joint }) => {
    const file = ['panther', 'scout', 'leanWolf', 'sentinel', 'guard', 'lily']
    for (let i = 1; i < file.length; ++i) assert.ok(player(file[i]).position.x < player(file[i - 1]).position.x)
    assert.ok(Math.min(joint('panther', 'leftHand').y, joint('panther', 'rightHand').y) < .071)
    assert.ok(joint('panther', 'hips').y < .57)
    seek(word(15, 'Tiger Lily'))
    near(point(get('Lily’s axe')), joint('lily', 'leftHand'), 1, 'axe')
    seek(word(16, 'bears'))
    const train = s.live.children.filter(o => o.visible && o.userData.species).map(o => o.userData.species)
    assert.deepEqual(train, ['whelp', 'wolf', 'whelp', 'lion', 'lion', 'tiger', 'tiger', 'bear', 'bear'])
    assert.ok(!get('crocodile').visible)
    seek(word(17, 'gigantic crocodile'))
    assert.ok(get('crocodile').visible && !player('tootles').visible)
    seek(word(18, 'boys appear again'))
    assert.ok(player('tootles').visible && player('tootles').position.x < get('crocodile').position.x)
  }))

function shafts({ player, seek }: Marks, from: number, until: number, except: Boy) {
  const waiting = new Set<string>(boys.filter(name => name !== except))
  const descent = new Set<string>()
  for (let i = 0; i <= 48; ++i) {
    seek(from + (until - from) * i / 48)
    assert.ok(player(except).visible)
    for (const name of boys) {
      if (name === except) continue
      const a = player(name)
      const { x, y, z } = a.position
      if (y < -.01) {
        const tree = trees[name]
        assert.ok(Math.hypot(x - tree.x, z - tree.z) < .001, `${name} missed the shaft`)
        if (a.visible && y > -1.51) descent.add(name)
        if (y < -2.06 && !a.visible) waiting.delete(name)
      }
    }
  }
  assert.equal(descent.size, 5)
  assert.deepEqual([...waiting], [])
}

test('V:20 · five real descents on hearing the song; Nibs scouts alone', t =>
  take(t, 28.34, m => {
    shafts(m, word(27, 'Davy Jones'), word(28, 'no longer there'), 'nibs')
    m.seek(29.91)
    assert.deepEqual(m.company.filter(a => a.visible).map(a => a.userData.person), ['nibs'])
    assert.ok(m.player('nibs').position.x > 5)
  }))

test('V:30 · a drawn but unfired pistol, iron on the moving shoulder, polishing the spectacles', t =>
  take(t, word(31, 'writhing'), ({ seek, player, get, joint }) => {
    const gun = get('pistol')
    for (const p of [word(30, 'gripped'), word(31, 'let go'), word(31, 'writhing'), word(32, 'voice of Hook')]) {
      seek(p)
      near(point(get('Hook point')), joint('starkey', 'armR').add(vec(-.041, .043, .012)), 6, `iron at ${p}`)
      near(point(gun), joint('starkey', 'rightHand'), 1, 'pistol')
      assert.ok(point(part(gun, 'muzzle')).x > gun.position.x + .21)
    }
    seek(word(32, 'pistol first'))
    surface(part(gun, 'Pistol · chequered oak wrist and fore-end'), point(get('Hook point')), 3)
    seek(33)
    assert.ok(!player('nibs').visible && part(gun, 'hammer').rotation.x === 0)
    assert.ok(point(part(gun, 'muzzle')).y < gun.position.y - .23)
    seek(word(35, 'wiggled it'))
    const johnny = get('cutlass').parent!.children.filter(o => o.name === 'cutlass').at(-1)!
    near(point(johnny), joint('smee', 'rightHand'), 1, 'Johnny')
    seek(word(35, 'spectacles'))
    near(point(get('Smee spectacles'), .062, .006, -.006), joint('smee', 'leftHand'), 4, 'spectacle hinge')
    near(point(get('handkerchief')), joint('smee', 'rightHand'), 1, 'clean cloth')
    surface(part(get('handkerchief'), 'Handkerchief · lawn and two drawn threads'),
      point(get('Smee spectacles'), .031, 0, .002), 8)
    seek(36.5)
    assert.ok(!get('handkerchief').visible)
    assert.ok(point(get('Smee spectacles')).distanceTo(joint('smee', 'eyeL')) < .069)
  }))

test('V:38 · the iron and the ordinary hand, after the search moves out of earshot', t =>
  take(t, word(41, 'combing'), ({ seek, company, joint, get }) => {
    const iron = () => point(get('Hook point'))
    near(iron(), joint('hook', 'head', -.135, 0, -.036), 60, 'the point combing the curl')
    assert.deepEqual(company.filter(o => o.visible).map(o => o.userData.person), ['hook', 'smee'])
    seek(38)
    assert.ok(company.filter(a => a.visible).length > 9)
    seek(word(40, 'brandished'))
    assert.ok(iron().y > joint('hook', 'armR').y + .29)
    seek(word(40, 'shake his hand'))
    assert.ok(iron().distanceTo(joint('hook', 'leftHand')) > .44)
  }))

test('V:48 · seat, spring, four live grips through the lift, smoke and reseal', t =>
  take(t, word(52, 'smoke began'), ({ get, seek, joint, s }) => {
    const cap = get('The rootless mushroom'), cloud = get('Smoke from the home below')
    assert.ok(cap.position.y > .62 && cloud.visible)
    const lifted = s.walls.flat()
    for (const p of [word(52, 'pull it up'), word(52, 'came away'), word(52, 'their hands'), word(52, 'no root'),
      word(52, 'smoke began'), word(53, 'enemies'), word(54, 'listened'), word(54, 'replaced')]) {
      seek(p)
      near(joint('smee', 'leftHand'), point(cap, -.383, .34, -.074), 9, `Smee left at ${p}`)
      near(joint('smee', 'rightHand'), point(cap, -.383, .34, .074), 9, `Smee right at ${p}`)
      near(joint('hook', 'leftHand'), point(cap, .383, .34, .074), 9, `captain left at ${p}`)
      near(point(get('Hook point')), point(cap, .383, .34, -.074), 9, `the crook at ${p}`)
    }
    near(cap.position, vec(2.85, 0, .55), .01, 'chimney replaced')
    assert.ok(!cloud.visible)
    assert.notDeepEqual(s.walls.flat(), lifted)
    seek(word(48, 'tick tick'))
    near(joint('hook', 'hips'), point(cap, 0, .6), 5, 'the hot seat')
    seek(word(51, 'jumped up'))
    assert.ok(Math.min(joint('hook', 'footL').y, joint('hook', 'footR').y) > .29)
  }))

test('V:55 · the unfinished turn, suspended boot and clock in pursuit', t =>
  take(t, word(63, 'shuddering'), ({ seek, player, get, joint }) => {
    const foot = () => joint('hook', 'footR').y - joint('hook', 'footL').y
    const croc = get('crocodile')
    assert.ok(croc.visible && foot() > .23)
    const behind = croc.position.x
    seek(word(60, 'when you'))
    assert.ok(!croc.visible && foot() > .23)
    seek(word(64, 'bounded away'))
    assert.ok(croc.position.x > behind && player('hook').position.x > player('smee').position.x + .5)
    seek(65.88)
    assert.ok(!player('hook').visible && !player('smee').visible && croc.visible)
  }))

test('V:66 · five upside-down faces and a fallen sixth; the whole pack turns', t =>
  take(t, word(73, 'looked through'), ({ s, seek, player, joint }) => {
    const pack = s.live.children.filter(o => o.userData.species === 'wolf')
    assert.equal(pack.filter(o => o.visible).length, 6)
    const tails = pack.map(o => point(part(o, 'tailTip')).y)
    for (const boy of boys) {
      if (boy === 'nibs') continue
      const eye = joint(boy, 'eyeL'), gaze = joint(boy, 'eyeL', 0, 0, 1).sub(eye)
      assert.ok(eye.y > .03 && eye.y < joint(boy, 'hips').y - .16, `${boy} eye ${eye.y}`)
      assert.ok(gaze.x > .43, `${boy} faces the pack`)
      assert.ok(eye.z > joint(boy, 'footR').z && eye.z < joint(boy, 'footL').z)
    }
    assert.ok(joint('nibs', 'chest').y < .28)
    const before = player('curly').position.x
    seek(word(73, 'dropped their tails') + .04)
    assert.ok(player('curly').position.x > before + .7)
    assert.ok(pack.every((o, i) => point(part(o, 'tailTip')).y < tails[i] - .19))
    seek(73.9999)
    assert.ok(pack.every(o => !o.visible))
  }))

test('V:74 · the false order, five shafts, nock, release and the button that stops the arrow', t => {
  const fire = word(87, 'he fired'), hit = fire + .613 / (sec(88) - sec(87))
  return take(t, hit, m => {
    const { seek, get, player, joint } = m
    const arrow = get('arrow'), bow = get('bow'), nut = get('acorn'), hat = get('topper')
    const face = () => point(part(nut, 'face'))
    const tip = () => point(part(arrow, 'tip'))
    near(tip(), face(), .05, 'a direct jump to the brass')
    for (const [phrase, side, where] of [['darting at', 'L', .16], ['pinching', 'R', .74], ['touched', 'L', .74]] as const) {
      seek(word(81, phrase))
      const arm = joint('wendy', 'arm' + side).lerp(joint('wendy', 'elbow' + side), where)
      near(joint('tink', 'rightHand'), arm, 48, 'sleeve')
    }
    near(joint('wendy', 'rightHand'), point(part(hat, 'brim')), .05, 'John’s topper')
    shafts(m, word(84, 'Quick, bows'), word(85, 'He had a bow'), 'tootles')
    const ready = word(87, 'to his bow')
    for (let i = 0; i <= 10; ++i) {
      seek(ready + (fire - ready) * i / 10)
      const nock = point(part(bow, 'nock'))
      near(point(bow), joint('tootles', 'leftHand'), .1, 'bow grip')
      near(point(part(arrow, 'nock')), nock, 3, `nock at draw ${i}`)
      near(joint('tootles', 'rightHand'), nock, 3, `string at draw ${i}`)
    }
    let gap = tip().distanceTo(face())
    assert.ok(gap > 1.5)
    seek(fire + .032 / (sec(88) - sec(87)))
    near(point(part(arrow, 'nock')), point(part(bow, 'nock')), .05, 'leaving the string')
    for (let i = 1; i <= 12; i++) {
      seek(fire + (hit - fire) * i / 12)
      const next = tip().distanceTo(face())
      assert.ok(next < gap)
      gap = next
    }
    for (const p of [hit, (hit + word(87, 'ground')) / 2, word(87, 'ground'), 87.9999]) {
      seek(p)
      near(tip(), face(), .05, 'no penetration')
      assert.ok(part(nut, 'chain').visible)
    }
    near(player('wendy').position, vec(.62, .12, 0), .01, 'feet ready for VI')
    near(point(player('wendy'), 0, 1.72), vec(-.65, .12, 0), .01, 'crown ready for VI')
    surface(part(player('wendy'), 'Fabric'), point(nut), 18)
    near(hat.position, vec(1.78, .012, -1.55), .01, 'spent hat')
    near(player('tootles').position, vec(-.88, 0, -.95), .01, 'the conqueror')
    assert.ok(tip().y < .31 && tip().y > .16 && point(part(arrow, 'nock')).y > .7)
  })
})
