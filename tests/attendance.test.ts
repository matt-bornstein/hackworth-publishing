import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Mesh, Raycaster, Vector3 } from 'three'
import { scriptPosition } from '../src/story/script-position'
import { settings } from '../src/story/settings'
import { readings } from '../src/story/timeline'
import { walkable } from '../src/world/movement'
import { buildStage } from '../src/world/production'
import { localStage } from './stage-environment'

test('the nursery entrance, visit and exit can be reached directly by seeking', async t => {
  localStage(t)
  const stage = await buildStage(settings.flat().find(v=>v.id==='salon')!)
  t.after(()=>stage.dispose())
  const nurse = stage.live.getObjectByName('The nurse')!
  const child = stage.live.getObjectByName('Pammy Buchanan')!
  const daisy = stage.live.getObjectByName('Daisy Buchanan')!
  assert.ok(!child.visible && !nurse.visible)
  stage.tick(.1,4022)
  assert.ok(child.visible && nurse.visible)
  assert.ok(child.position.distanceTo(nurse.position)<.8)
  stage.tick(.1,4029)
  const waiting = child.position.clone()
  stage.tick(2.2,4029)
  assert.ok(child.position.equals(waiting),'a pause cannot carry Pammy across the room')
  stage.tick(0,4029.363)
  assert.ok(child.position.x>waiting.x && child.position.distanceTo(daisy.position)>.9)
  stage.tick(0,4029.789)
  assert.ok(child.position.distanceTo(daisy.position)<.9)
  stage.tick(.1,4064.781)
  assert.ok(!child.visible && !nurse.visible)
  stage.tick(.1,4035)
  assert.ok(child.visible && child.position.distanceTo(daisy.position)<.9)
  assert.equal(stage.directions.findLast(mark=>mark.line<=4035)!.anchor,child)
  // A word late in the final greeting paragraph is still part of that cue.
  const track = readings[6]
  const moment = scriptPosition(track,track.cues.findLastIndex(([id])=>id===4042),.95)
  assert.ok(moment.line>4042 && moment.line<4043)
  const gatsby = stage.live.getObjectByName('Jay Gatsby')!
  const greeting = gatsby.rotation.y
  stage.tick(.1,moment.line,moment.characters)
  assert.equal(gatsby.rotation.y,greeting)
  stage.tick(.1,4046)
  assert.notEqual(gatsby.rotation.y,greeting)
})

test('the kitchen stays intimate: Tom can actually cover Daisy’s hand across the table', async t => {
  localStage(t)
  const stage = await buildStage(settings.flat().find(v=>v.id==='eastKitchen')!)
  t.after(()=>stage.dispose())
  const tom = stage.live.getObjectByName('Tom Buchanan')!
  const daisy = stage.live.getObjectByName('Daisy Buchanan')!
  assert.ok(tom.position.distanceTo(daisy.position)<1.5)
  for (const time of [0,1.3,2.4,4.8,7.2]) {
    stage.tick(time-stage.elapsed,5189)
    const a = tom.getObjectByName('rightHand')!.getWorldPosition(new Vector3())
    const b = daisy.getObjectByName('leftHand')!.getWorldPosition(new Vector3())
    assert.ok(b.y>.773 && a.y>b.y && a.distanceTo(b)<.045)
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<.01)
  }
})

test('the five travelers on the drive include the passengers who later stop at the garage', async t => {
  localStage(t)
  for (const id of ['cars','fuel','homeward','crowd']) {
    const stage = await buildStage(settings.flat().find(v=>v.id===id)!)
    try {
      const names = ['Tom Buchanan','Jordan Baker','Nick Carraway']
      if (id==='cars') names.push('Daisy Buchanan','Jay Gatsby')
      if (id==='crowd') names.push('Michaelis','George Wilson')
      const passengers = names.map(name=>stage.live.getObjectByName(name))
      assert.ok(passengers.every(p=>p?.visible),id)
      if (id==='homeward') {
        assert.equal(new Set(passengers.map(p=>p!.parent)).size,1)
        assert.equal(new Set(passengers.map(p=>p!.position.x)).size,3)
      }
      if (id==='fuel') {
        const myrtle = stage.live.getObjectByName('Myrtle Wilson')!
        assert.equal(myrtle.visible,false)
        stage.tick(1.9,4360)
        stage.scene.updateMatrixWorld()
        assert.ok(myrtle.visible)
        const eye = myrtle.getObjectByName('eyeL')!.getWorldPosition(new Vector3())
        const solids: Mesh[] = []
        stage.fixed.traverseVisible(o=>{ if (o instanceof Mesh && !o.material.transparent) solids.push(o) })
        for (const viewer of passengers.slice(1)) {
          const from = viewer!.getObjectByName('eyeL')!.getWorldPosition(new Vector3())
          const ray = new Raycaster(from,eye.clone().sub(from).normalize(),.01,eye.distanceTo(from))
          assert.equal(ray.intersectObjects(solids,false).length,0,'the sash must open through the brickwork')
        }
      }
    } finally { stage.dispose() }
  }
})

test('the garden parties seat the right people at each table, including after a seek', async t => {
  localStage(t)
  for (const id of ['party','meeting','dance']) {
    const s = await buildStage(settings.flat().find(v=>v.id===id)!)
    try {
      const who = (name: string) => s.live.getObjectByName(name)!
      const at = (name: string) => who(name).getWorldPosition(new Vector3())
      const distance = (a: string,b: string) => at(a).distanceTo(at(b))
      const nick = 'Nick Carraway', jordan = 'Jordan Baker', jay = 'Jay Gatsby'
      const daisy = 'Daisy Buchanan', butler = 'Gatsby’s butler'
      if (id==='party') {
        assert.equal(s.live.getObjectsByProperty('name','Mr. Mumble').length,3)
        assert.equal(s.live.children.filter(o=>o.name.startsWith('East Egg couple')).length,6)
        s.tick(2,1513)
        assert.ok(distance(jordan,'Jordan’s undergraduate escort')<1.5)
        assert.ok(distance(nick,jordan)<1 && distance(jordan,'Lucille')>10)
        s.tick(1,1487)
        assert.ok(distance(jordan,'Lucille')<1 && distance(nick,'Lucille’s companion')<1)
      } else if (id==='meeting') {
        assert.ok(distance('The laughing guest',jay)<2)
        s.tick(3,1665)
        assert.ok(distance(butler,jay)<1.5)
        s.tick(.1,1673)
        assert.ok(!who(jay).visible && !who(butler).visible)
        for (let i=0;i<18;i++) {
          s.tick(.5,1746)
          assert.ok(distance(jordan,butler)>.85 && distance(jordan,butler)<1.35)
          for (const role of [jay,jordan,butler]) {
            const { x,z } = at(role)
            assert.ok(walkable(x,z,s.bounds,s.walls),role)
          }
        }
      } else {
        s.tick(3,3703)
        assert.ok(distance(nick,daisy)<1.1 && distance(daisy,'The star')<3)
        s.tick(.1,3672)
        assert.ok(!who(jay).visible && distance(nick,'Miss Baedeker')<1)
        s.tick(.1,3651)
        assert.ok(who(jay).visible && distance(daisy,jay)<1)
      }
    } finally { s.dispose() }
  }
})
