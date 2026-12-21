import assert from 'node:assert/strict'
import { test } from 'node:test'
import { InstancedMesh, Matrix4, Mesh, Raycaster, SkinnedMesh, Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { at } from '../src/volumes/peter-pan/time'
import { buildStage } from '../src/world/production'
import { checkApproach } from './expansion'
import { floorPlan } from './floor-plan'
import { checkLighting } from './lighting'
import { budget } from './scene-budget'
import { checkRoomAccess } from './set-dressing'
import { localStage } from './stage-environment'

test('Home, Sweet Home · the two rooms keep one text position on entry, release and rewind', async t => {
  localStage(t)
  const volume = volumes.find(v => v.id === 'peter-pan')!
  const visit = volume.book.settings[15].find(v => v.line === 160036)!
  const tears = 160000 + at(16, 43, 'two tears')
  const s = await buildStage(visit, tears)
  t.after(() => s.dispose())
  s.scene.updateMatrixWorld()
  const left = s.live.getObjectByName('Outward casement · bolt')!
  const right = s.live.getObjectByName('Outward casement · fastener')!
  const bolt = s.live.getObjectByName('Sliding bar · burnished thumb-rest')!
  const keys: InstancedMesh[] = []
  s.live.traverseVisible(o => {
    if (o instanceof InstancedMesh && o.name.startsWith('Ivories · ')) keys.push(o)
  })
  const matrix = new Matrix4()
  const keyboard = () => keys.flatMap(m => Array.from(m.instanceMatrix.array))
  const snapshot = () => [left.rotation.y, right.rotation.y, ...bolt.matrixWorld.elements, ...keyboard(), ...s.walls.flat()]
  const seek = (line: number) => {
    s.tick(.24, line)
    s.scene.updateMatrixWorld()
  }
  assert.equal(keys.reduce((n, m) => n + m.count, 0), 52)
  assert.ok(bolt.getWorldPosition(new Vector3()).distanceTo(new Vector3(-.06, 1.08, -4.48)) < .0001)
  const closed = snapshot()
  checkLighting(s)
  checkRoomAccess(s)
  const issues: string[] = []
  const floor = floorPlan(s)
  checkApproach(s, floor, issues)
  assert.deepEqual(issues, [])

  // The upright and the listeners are in different rooms. Check the line
  // through the east doorway to the actual seated performer's near eye.
  const heads: Vector3[] = [], solids: Mesh[] = []
  s.live.traverseVisible(o => {
    if (o instanceof SkinnedMesh && o.name === 'Face') heads.push(o.skeleton.getBoneByName('eyeR')!.getWorldPosition(new Vector3()))
  })
  const mother = heads.find(eye => eye.x > 6.3 && eye.x < 7.1)!
  const listener = heads.find(eye => eye.x > 3.6 && eye.x < 4.13 && eye.z < -.22)!
  assert.ok(mother && listener, 'the pianist and the boy at the jamb')
  s.fixed.traverseVisible(o => { if (o instanceof Mesh && !o.material.transparent) solids.push(o) })
  const view = new Raycaster(listener, mother.clone().sub(listener).normalize(), .025, listener.distanceTo(mother) - .04)
  assert.equal(view.intersectObjects(solids, false).length, 0, 'blocked sightline into the day nursery')

  seek(160036)
  assert.ok(left.rotation.y > Math.PI / 2 && right.rotation.y < -Math.PI / 2)
  const struck = new Set<number>()
  for (let j = 0; j < 16; j++) {
    seek(160042 + j / 16)
    for (const m of keys) for (let i = 0; i < m.count; i++) {
      m.getMatrixAt(i, matrix)
      if (matrix.elements[6] > .02) struck.add(matrix.elements[12])
    }
  }
  assert.ok(struck.size > 2, 'the player must sound different notes on the upright')
  seek(tears)
  assert.deepEqual(snapshot(), closed)
  seek(160049.97)
  assert.ok(left.rotation.y > Math.PI / 2 && right.rotation.y < -Math.PI / 2)
  seek(tears)
  assert.deepEqual(snapshot(), closed)
  const cost = budget(s, false)
  t.diagnostic(`${visit.id} · ${floor.area} m², ${cost.total} triangles with the company`)
})
