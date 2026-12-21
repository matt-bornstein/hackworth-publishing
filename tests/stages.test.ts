import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { test } from 'node:test'
import { PointLight, SkinnedMesh, Vector3 } from 'three'
import { gatsby } from '../src/story/books'
import { settings } from '../src/story/settings'
import { buildStage } from '../src/world/production'
import { survey } from './expansion'
import { rehearsalFor } from './rehearsal'
import { budget } from './scene-budget'
import { checkLighting } from './lighting'
import { arrangements, checkHorizon, checkRoomAccess } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

test('all Gatsby productions have a valid entrance, a live company and a guide', async t => {
  const { files, roles } = localStage(t)
  const issues: string[] = []
  const expansion = survey(t,issues)
  const performances = rehearsalFor(gatsby)
  const plates = new Set<string>()
  const dressing: number[] = []
  let localShadows = 0
  for (const setting of settings.flat()) {
    const stage = await buildStage(setting)
    stage.scene.updateMatrixWorld()
    checkHorizon(stage, plates)
    if (stage.inside && !stage.shelter) {
      const count = arrangements(stage)
      if (count < 3) issues.push(`${stage.id}: only ${count} extra prop groups`)
      dressing.push(count)
      checkRoomAccess(stage)
    }
    const cost = budget(stage, false)
    expansion.check(stage,cost.total)
    const lamp = checkLighting(stage)
    if (lamp) localShadows++
    const initialLight = lamp?.getWorldPosition(new Vector3())
    assert.ok(Number.isSafeInteger(cost.total) && cost.inView > 0, setting.id)
    if (process.env.SCENE_BUDGET?.split(',').includes(setting.id)) {
      t.diagnostic(`${setting.id}: ${JSON.stringify(cost)}`)
    }
    assert.ok(stage.directions.length && stage.ticks.length, setting.id)
    const positions: Vector3[] = []
    for (const [i,time] of [0, 1.2, 5.7, 7.1, 12.4].entries()) {
      const line = setting.id==='supper' ? [412,421.288,582.362,582.516,412][i]
        : setting.id==='accident' ? [4868,4868.829,4871.162,4871.162,4868][i] : setting.line
      stage.tick(time - stage.elapsed, line)
      stage.scene.updateMatrixWorld()
      if (setting.id === 'supper') {
        const candles = stage.scene.getObjectsByProperty('name','Candle')
        assert.equal(candles.length, 4)
        assert.ok(candles.every(c=>c instanceof PointLight))
        assert.equal(candles.filter(c=>c instanceof PointLight&&c.intensity>0).length,[4,0,2,4,4][i])
      }
      if (setting.id === 'accident' && i === 1) {
        assert.ok(initialLight && lamp.getWorldPosition(new Vector3()).distanceTo(initialLight) > 10)
      }
      if (setting.id==='accident' && i===4) {
        assert.ok(initialLight && lamp.getWorldPosition(new Vector3()).distanceTo(initialLight)<1e-6)
      }
      if (setting.id==='ashes') {
        const nick = stage.live.getObjectByName('Nick Carraway')!
        const tom = stage.live.getObjectByName('Tom Buchanan')!
        const distance = nick.position.distanceTo(tom.position)
        assert.ok(distance>1 && distance<1.6)
      }
      if (time===0) stage.live.traverseVisible(obj=>{
        if (obj instanceof SkinnedMesh && obj.name==='Face') {
          positions.push(obj.skeleton.getBoneByName('eyeL')!.getWorldPosition(new Vector3()))
        }
      })
      let actors = 0
      stage.live.traverse(obj => {
        if (obj instanceof SkinnedMesh && obj.name === 'Face') {
          actors++
          assert.ok(obj.skeleton.bones.every(bone => bone.matrixWorld.elements.every(Number.isFinite)), setting.id)
        }
      })
      assert.ok(actors > 0, setting.id)
    }
    checkEntrance(stage,positions,issues)
    if (setting.id==='watch') {
      const nick = stage.live.getObjectByName('Nick Carraway')!
      assert.ok(nick.visible && nick.position.distanceTo(stage.live.getObjectByName('Jay Gatsby')!.position)<2)
      stage.tick(0,5207)
      assert.ok(nick.visible)
      stage.tick(0,5207.984)
      assert.ok(!nick.visible)
    }
    if (setting.id==='pool') {
      const nick = stage.live.getObjectByName('Nick Carraway')!
      const wilson = stage.live.getObjectByName('George Wilson')!
      assert.ok(!nick.visible && !wilson.visible)
      stage.tick(0,5742)
      assert.ok(wilson.visible && !nick.visible,'Nick arrives only after the shots')
      stage.tick(0,5742.755)
      for (const name of ['Nick Carraway','The chauffeur','The gardener','The butler']) {
        assert.ok(stage.live.getObjectByName(name)!.visible)
      }
      stage.tick(0,5759)
      assert.ok(wilson.visible)
    }
    // Rehearse with the same chapter cursor as the other books.
    // Gutenberg IDs are sparse: sample in the actual printed words.
    try {
      performances.run(stage)
    } catch (error) {
      issues.push(`${setting.id}: ${error instanceof Error ? error.message : error}`)
    } finally {
      stage.dispose()
    }
  }
  for (const file of files) assert.ok(statSync(file).size > 0, file)
  assert.equal(roles.size, 11)
  assert.equal(plates.size, 10)
  assert.equal(dressing.length, 34)
  t.diagnostic(`${localShadows} settings with a local shadow caster in addition to sky shadows`)
  t.diagnostic(`${dressing.length} room visits with ${dressing.reduce((sum,n)=>sum+n,0)} prop group placements`)
  t.diagnostic(`${performances.count} scripts, ${performances.cues} action cues`)
  expansion.report()
  assert.deepEqual(issues, [])
  assert.equal(performances.count, settings.flat().length)
})
