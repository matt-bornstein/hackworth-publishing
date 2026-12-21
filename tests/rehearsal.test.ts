import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, SkinnedMesh } from 'three'
import { score } from '../src/story/score'
import { settings } from '../src/story/settings'
import { actor, alternate, pace } from '../src/world/acting'
import { Stage } from '../src/world/stage'
import { rehearsalFor } from './rehearsal'
import { localStage } from './stage-environment'

const visits = [settings[0].slice(0, 2)]
const book = {
  id: 'gatsby' as const, settings: visits, chapters: [{ number: 'I', title: 'Example' }],
  readings: score([[[65, 'First'], [65, 'part'], [79, 'Door swings'], [137, 'Last scene.']]], visits),
}

function stageFor(index = 0) {
  const stage = new Stage(visits[0][index])
  const object = new Group()
  stage.live.add(object)
  stage.follow(stage.setting.line, 'Door', object)
  return { stage, object }
}

test('a rehearsal samples split captions and sparse lines, then holds and rewinds the real scene', () => {
  const { stage, object } = stageFor()
  const moments = new Map<number, number>()
  const rehearsal = rehearsalFor(book)
  stage.script = {
    cues: [[65, 'Approach'], [65.6, 'Turn handle'], [79, 'Open']],
    details: [],
    sample(line, characters) {
      assert.ok(characters !== undefined)
      moments.set(line, characters)
      object.rotation.y = line < 79 ? 0 : .86
    },
  }
  rehearsal.run(stage)
  assert.equal(rehearsal.count, 1)
  assert.equal(rehearsal.cues, 3)
  assert.equal(object.rotation.y, 0)
  assert.equal(moments.get(79), 10)
  assert.ok(Math.abs(moments.get(65.6)! - 6) < 1e-8)
  assert.deepEqual(new Set([...moments.keys()].map(Math.floor)), new Set([65, 79]))
  const { stage: next } = stageFor(1)
  next.script = { ...stage.script, cues: [[137, 'Approach'], [137.4, 'Turn handle'], [137.7, 'Open']] }
  assert.throws(() => rehearsal.run(next), /repeats/)
  stage.dispose()
  next.dispose()
})

test('the rehearsal rejects missing, misplaced, unordered, unplayed and nonfinite action', () => {
  const { stage, object } = stageFor()
  const rehearsal = rehearsalFor(book)
  const run = () => rehearsal.run(stage)
  assert.throws(run, /missing action/)
  const cues: [number, string][] = [[65, 'A'], [66, 'B'], [79, 'C']]
  stage.script = { cues, details: [], sample() {} }
  assert.throws(run, /no source paragraph/)
  cues[1][0] = 79.3
  assert.throws(run, /out of order/)
  cues[1][0] = 65.36
  stage.ticks.push(seconds => { object.rotation.y = seconds })
  assert.throws(run, /no physical action/)
  stage.script.sample = () => { object.position.x = NaN }
  assert.throws(run, /at 65/)
  assert.equal(rehearsal.count, 0)
  stage.dispose()
})

test('a moving parent must freeze with its passenger, even after rewinding', async t => {
  localStage(t)
  const { stage, object: car } = stageFor()
  t.after(() => stage.dispose())
  const rehearsal = rehearsalFor(book)
  const actors: ((phase: number, at: number) => void)[] = []
  stage.script = {
    cues: [[65, 'Board'], [65.55, 'Pull away'], [79, 'Stop']], actors, details: [],
    sample(line, characters = 0) {
      actors.forEach(act => act(characters / 16, line))
      car.position.x = line >= 79 ? 4 : 0
    },
  }
  actor(stage, 'guest', 0, 0, 0, 'sit', { parent: car })
  await stage.prepare()
  assert.equal(actors.length, 1)
  assert.equal(stage.script.details.length, 0)
  stage.ticks.push(time => { car.position.z = time })
  assert.throws(() => rehearsal.run(stage), /scene hold/)
  stage.ticks.pop()
  rehearsal.run(stage)
})

test('an errand and a reply in an adjoining room play once on the scene’s phrases', async t => {
  localStage(t)
  const { stage } = stageFor()
  t.after(() => stage.dispose())
  const cues: [number,string][] = [[65,'Enter'],[79,'Deliver'],[80,'Answer'],[102,'Leave']]
  stage.script = {
    cues, details: [],
    // Sparse lines: 65.5 is halfway to 79, not 1/28 of the distance.
    progress(p,a,b) {
      const offset=(line:number)=>Math.floor(line)===65?line-65:line-78
      return (offset(p)-offset(a))/(offset(b)-offset(a))
    },
    sample(line, chars = 0) {
      this.details.forEach(fn => fn(chars/16,line))
    },
  }
  const courier=actor(stage,'guest',0,0,0,pace([0,0],[2,0],[2,1],'idle'))
  const first=actor(stage,'nick',1,1,0,alternate())
  const second=actor(stage,'tom',2,1,0,alternate(5.7))
  const speaking=(pivot:Group)=>{
    const face=pivot.getObjectByName('Face')
    assert.ok(face instanceof SkinnedMesh)
    return face.morphTargetInfluences![face.morphTargetDictionary!.speak]>0
  }
  await stage.prepare()
  for (const chars of [10, 9000]) {
    stage.tick(4,65.5,chars)
    assert.equal(courier.position.x,1)
    assert.ok(speaking(first)&&!speaking(second))
    stage.tick(0,79.5,chars+3)
    assert.equal(courier.position.x,2)
    assert.ok(!speaking(first)&&speaking(second))
    stage.tick(30,102.7,chars+450)
    assert.equal(courier.position.x,2)
    assert.ok(!speaking(first)&&!speaking(second))
    stage.tick(0,65,0)
    assert.equal(courier.position.x,0)
  }
})
