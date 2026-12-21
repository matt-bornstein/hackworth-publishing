import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SkinnedMesh, Vector3, type Group, type MeshPhysicalMaterial } from 'three'
import { actorAt } from '../src/world/acting'
import { Stage } from '../src/world/stage'
import { buildStage } from '../src/world/production'
import { volumes } from '../src/volumes/library'
import { play, type Player } from '../src/volumes/time-machine/company'
import { settings, type Beat } from '../src/volumes/time-machine/story'
import { company } from '../src/cast/time-machine/studies'
import { localStage } from './stage-environment'

const visits = settings.flat()
const bound = volumes.find(v => v.id === 'time-machine')!.book.settings.flat()
const v = (beat: Beat) => visits.find(v => v.beat === beat)!
const key = (beat: Beat) => bound.find(entry => entry.id === v(beat).id)!
type Options = NonNullable<Parameters<typeof play>[6]>

// Exercise the company interface in isolation, including the script's
// own post-costume fit and the same ordering as the production score.
function studio(beat: Beat) {
  const visit = v(beat), s = new Stage(key(beat))
  const base = Math.floor(visit.line / 10000) * 10000
  s.script = {
    cues: [], details: [],
    sample(line, characters) {
      for (const detail of this.details) detail(characters ?? line - base, line)
    },
  }
  function seek(p: number, dt = 0) {
    s.tick(dt, base + p, p * 1.61)
    s.scene.updateMatrixWorld(true)
  }
  function put(who: Player, options: Options = {}) {
    const pivot = play(s, visit, who, [.236, -.613], .33, () => 'sitTalk', {
      ...options, fit(a) {
        assert.ok(a.root.userData.appearance.startsWith('time-machine:'))
        const [,,,,w,h] = company[who]
        assert.equal(a.root.scale.x, w / h)
        assert.equal(a.root.scale.z, Math.sqrt(w / h))
        options.fit?.(a)
        const act = a.act
        a.act = (pose, t, intensity) => act(pose, t, intensity, { snap: true, steps: .37, stroke: .22 })
      },
    })
    assert.equal(pivot.name, company[who][0])
    assert.equal(pivot.scale.y, company[who][5])
    return pivot
  }
  return { s, put, seek }
}

function capture(pivot: Group) {
  const actor = actorAt(pivot)!, root = actor.root
  const visible: string[] = []
  root.traverseVisible(node => {
    if (node instanceof SkinnedMesh) visible.push(node.name)
  })
  const face = root.getObjectByName('Face') as SkinnedMesh
  const material = face.material as MeshPhysicalMaterial
  return {
    visible, look: root.userData.look, colour: material.color.getHex(), beard: material.userData.stubble.value,
    face: face.morphTargetInfluences!.slice(),
    pose: face.skeleton.bones.flatMap(b => b.matrixWorld.elements),
  }
}

test('seven costume changes hold, rewind and retain the exact same grips and lap folds', async t => {
  localStage(t)
  for (const [beat, who, cut, first, after, check] of [
    ['headlines', 'traveller', 12.906, 'home', 'tale', 'Thickets on the sleeve'],
    ['rescue', 'traveller', 7.594, 'brambles', 'sleeves', 'Thickets on the sleeve'],
    ['stars', 'traveller', 10.063, 'loose', 'sleeves', 'Thickets on the sleeve'],
    ['dawn', 'traveller', 12.956, 'loose', 'stockings', 'Nail in the loose heel'],
    ['ashes', 'traveller', 16.542, 'smoke', 'bound', 'Grass bound round the feet'],
    ['cab', 'editor', 18.202, 'evening', 'outside', 'Millinery · editor'],
    ['waiting', 'narrator', 27.819, 'day', 'later', 'The watch chain'],
  ] as const) {
    const { s, seek, put } = studio(beat)
    try {
      const pivot = put(who, { hat: who === 'editor' })
      await s.prepare()
      seek(cut - .00001)
      const { root, rightHand, leftHand } = actorAt(pivot)!
      const before = capture(pivot)
      assert.equal(before.look, first)
      assert.ok(before.visible.includes('Fabric') && !before.visible.includes('Change · Fabric'))
      assert.equal(before.visible.includes(check), beat !== 'ashes', beat)
      seek(cut)
      const entered = capture(pivot)
      assert.equal(entered.look, after)
      assert.equal(entered.visible.includes(check), beat === 'ashes' || beat === 'cab', beat)
      const coat = beat === 'dawn' || beat === 'ashes' ? 'Fabric' : 'Change · Fabric'
      assert.deepEqual(entered.visible.filter(name => name.endsWith('Fabric')), [coat])
      assert.deepEqual((root.getObjectByName(coat) as SkinnedMesh).morphTargetInfluences, [1, 0])
      if (beat === 'stars') assert.ok(entered.visible.includes('Nail in the loose heel'))
      if (beat === 'dawn') assert.ok(entered.visible.includes('Change · Jewels') && !entered.visible.includes('Shoe eyelets'))
      assert.equal(root.getObjectByName('rightHand'), rightHand)
      assert.equal(root.getObjectByName('leftHand'), leftHand)
      assert.equal(entered.visible.filter(n => n.endsWith('Hair')).length, 1)
      assert.ok(entered.pose.every(Number.isFinite))
      seek(cut, .39)
      assert.deepEqual(capture(pivot), entered)
      if (beat === 'rescue') {
        seek(7.861)
        assert.equal(capture(pivot).look, first)
      }
      seek(cut - .00001)
      assert.deepEqual(capture(pivot), before)
      seek(cut)
      assert.deepEqual(capture(pivot), entered)
    } finally { s.dispose() }
  }
})

test('the overnight interval fits three outfits on one narrator in a single paragraph', async t => {
  localStage(t)
  const { s, put, seek } = studio('lever')
  try {
    const pivot = put('narrator')
    await s.prepare()
    const grip = actorAt(pivot)!.rightHand
    for (const [p, coat, look] of [
      [19.19, 'Fabric', 'outside'], [19.191, 'Change · Fabric', 'nightshirt'],
      [19.299, 'Morning · Fabric', 'day'], [19.234, 'Change · Fabric', 'nightshirt'], [19, 'Fabric', 'outside'],
    ] as const) {
      seek(p)
      const now = capture(pivot)
      assert.equal(now.look, look)
      assert.deepEqual(now.visible.filter(key => key.endsWith('Fabric')), [coat])
      assert.equal(now.visible.includes('Millinery · narrator'), look === 'outside')
      assert.equal(pivot.getObjectByName('rightHand'), grip)
      assert.deepEqual((pivot.getObjectByName(coat) as SkinnedMesh).morphTargetInfluences, [1, 0])
    }
  } finally { s.dispose() }
})

test('the cut, the two garlands and the pocketful of flowers belong to the passage, not elapsed time', async t => {
  localStage(t)
  for (const [beat, cut, label] of [
    ['greeting', 11.888, 'Half-healed cut'],
    ['stolen', 4.293, 'Mark on the cheek'],
    ['search', 7.367, 'Scars on the knuckles'],
    ['thunder', 6.251, 'A garland of living flowers'],
    ['pockets', 5.456, 'A useful pocket'],
  ] as const) {
    const { s, put, seek } = studio(beat)
    try {
      const pivot = put('traveller', { flowers: beat === 'thunder' })
      await s.prepare()
      const piece = pivot.getObjectByName(label)!
      assert.ok(piece, label)
      seek(cut - .001)
      assert.ok(!piece.visible)
      seek(cut)
      assert.ok(piece.visible)
      const matrix = piece.matrixWorld.clone()
      seek(cut, 12)
      assert.ok(piece.visible && piece.matrixWorld.equals(matrix))
      seek(cut - .001)
      assert.ok(!piece.visible)
    } finally { s.dispose() }
  }
  const { s, put, seek } = studio('friend')
  try {
    const weena = put('weena', { prop: 'garland' })
    await s.prepare()
    seek(8.4)
    assert.equal(weena.getObjectByName('In hand · garland')!.parent, actorAt(weena)!.rightHand)
  } finally { s.dispose() }
})

test('scale, articulation, eye treatment and build separate future families on the same floor', async t => {
  localStage(t)
  const { s, put } = studio('terrace')
  try {
    const visitor = put('traveller')
    const first = put('purple')
    const small = put('eloi', { variant: 5 })
    const guest = put('eloi', { variant: 3, sleeping: true })
    const worker = put('morlock', { variant: 5 })
    await s.prepare()
    const stand = (pivot: Group) => actorAt(pivot)!.act('idle', 0, 1, { snap: true, stroke: 0, steps: 0 })
    const face = guest.getObjectByName('Face') as SkinnedMesh
    assert.equal(face.morphTargetInfluences![face.morphTargetDictionary!.blink], 1)
    for (const actor of [first, visitor, small, guest, worker]) stand(actor)
    s.scene.updateMatrixWorld(true)
    const at = (pivot: Group, name: string) => pivot.getObjectByName(name)!.getWorldPosition(new Vector3())
    const height = (pivot: Group) => at(pivot, 'head').y
    assert.ok(height(first) > 1.08 && height(first) < 1.18)
    assert.ok(height(small) + .085 < height(guest))
    assert.ok(height(worker) < height(visitor) - .28)
    const ratio = (pivot: Group) => (at(pivot, 'leftHand').y - pivot.position.y) / height(pivot)
    assert.ok(ratio(worker) < ratio(visitor) - .066)
    assert.ok(worker.getObjectByName('Flax down the back'))
    const eyes = worker.getObjectByName('Eyes') as SkinnedMesh
    assert.ok((eyes.material as MeshPhysicalMaterial).clearcoat > .8)
    const fit = first.getObjectByName('Fabric') as SkinnedMesh
    assert.ok((fit.material as MeshPhysicalMaterial).sheen > .6)
    const p = fit.geometry.attributes.position
    const below = Array.from({ length: p.count }, (_, i) => p.getY(i)).filter(y => y < .61)
    assert.ok(below.length > 100 && Math.min(...below) > .43, 'knee-length violet silk')
  } finally { s.dispose() }
})

test('real encounter, return and departure sets carry the right company, props and observer scale', async t => {
  localStage(t)
  for (const [beat, names] of [
    ['cube', ['traveller', 'filby', 'narrator', 'doctor', 'psychologist', 'mayor', 'youth']],
    ['note', ['narrator', 'doctor', 'psychologist', 'silent', 'editor', 'journalist']],
    ['hands', ['traveller', 'purple', 'check']],
    ['tracks', ['traveller', 'saffron', 'apricot', 'porcelain']],
    ['watchett', ['traveller', 'watchett', 'hillyer']],
    ['promise', ['traveller', 'narrator']],
    ['mallow', ['narrator']],
  ] as const) {
    const visit = key(beat)
    const stage = await buildStage(visit)
    try {
      const cast = new Set<string>()
      stage.live.traverse(node => {
        if (node instanceof SkinnedMesh && node.name === 'Face') {
          assert.match(node.parent!.userData.appearance, /^time-machine:/)
          cast.add(node.parent!.userData.sitter)
        }
      })
      for (const id of names) assert.ok(cast.has(id), `${beat}: ${id}`)
      for (const line of [v(beat).turn ?? visit.line + .3, visit.line, visit.line + .1]) {
        stage.tick(.31, line)
        stage.scene.updateMatrixWorld(true)
        stage.live.traverse(node => {
          if (node instanceof SkinnedMesh && node.name === 'Face') {
            assert.ok(node.skeleton.bones.every(b => b.matrixWorld.elements.every(Number.isFinite)))
          }
        })
      }
      if (beat === 'promise') {
        const pivot = stage.live.getObjectByName('The Time Traveller') as Group
        const traveller = actorAt(pivot)!
        for (const [name, grip] of [['A packed knapsack', traveller.leftHand], ['In hand · camera', traveller.rightHand]] as const) {
          const item = pivot.getObjectByName(name)!
          assert.equal(item.parent, grip)
          assert.ok(item.getWorldPosition(new Vector3()).distanceTo(grip.getWorldPosition(new Vector3())) < .001)
        }
      }
    } finally { stage.dispose() }
  }
})
