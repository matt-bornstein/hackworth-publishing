import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { Group, SkinnedMesh, Vector3, type Object3D } from 'three'
import { isPortrait, portraitFor } from '../src/cast/portrait'
import { collection } from '../src/collection'
import type { SpokenTitle } from '../src/story/voices'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import { localStage } from './stage-environment'

// All six performers start from the same GLB. Exercise the live casting
// path: a different color, scale, accessory or role key cannot pass.
const appearances: Record<SpokenTitle, [visit: string, performer: string]> = {
  gatsby: ['west', 'Nick Carraway'],
  leagues: ['leagues-2-1', 'Professor Pierre Aronnax'],
  'time-machine': ['time-machine-1-1', 'The Time Traveller'],
  amontillado: ['amontillado-1-1', 'Montresor'],
  'peter-pan': ['peter-pan-1-50', 'Peter Pan'],
  'peter-rabbit': ['peter-rabbit-1-11', 'Mr. McGregor'],
}

function surface(root: Object3D, name: string) {
  const part = root.getObjectByName(name)
  assert.ok(part instanceof SkinnedMesh, `${root.name}: missing ${name}`)
  return part
}

const library = collection(() => {}, () => {})

test('the same base mesh yields distinct faces, builds and rooted hairstyles across books', async t => {
  localStage(t)
  assert.deepEqual(library.map(({ book }) => book.id), Object.keys(appearances))
  const geometries = new Map<string, string>()
  for (const { book } of library) {
    const [visit, name] = appearances[book.id]
    const stage = await buildStage(book.settings.flat().find(v => v.id === visit)!)
    try {
      const subject = stage.live.getObjectByName(name)
      assert.ok(subject instanceof Group, `${visit}: missing ${name}`)
      const { root } = actorAt(subject)!
      const role = root.name
      assert.ok(isPortrait(role) && role.startsWith(`${book.id}:`), `${visit}: ${role}`)
      assert.equal(root.userData.appearance, role)
      assert.equal(portraitFor(role).donor, 'nick')
      assert.equal(portraitFor(role).name, name)
      const face = surface(subject, 'Face')
      const fabric = surface(subject, 'Fabric')
      const hair = surface(subject, 'Hair')
      assert.equal(face.skeleton.bones.length, 54, name)
      assert.ok(surface(subject, 'Eyes').skeleton === face.skeleton, `${name}: detached eyes`)
      for (const expression of ['blink', 'speak', 'round', 'smile', 'brow', 'grief']) {
        assert.ok(Number.isInteger(face.morphTargetDictionary?.[expression]), `${name}: missing ${expression}`)
      }
      assert.ok(face.skeleton === fabric.skeleton, `${name}: detached costume`)
      assert.ok(hair.skeleton === face.skeleton, `${name}: detached hair`)
      assert.ok(hair.geometry.userData.roots?.length > 0, `${name}: unrooted hair`)
      for (const part of [face, fabric, hair]) {
        const signature = createHash('sha256').update(part.geometry.attributes.position.array).digest('hex')
        const prior = geometries.get(signature)
        assert.ok(!prior, `${name}: ${part.name} was already used by ${prior}`)
        geometries.set(signature, name)
      }
    } finally {
      stage.dispose()
    }
  }
})

test('Aronnax keeps the same grip through a diving-suit change and a handoff in either direction', async t => {
  localStage(t)
  const book = library.find(e => e.book.id === 'leagues')!.book
  const visit = book.settings.flat().find(v => v.id === 'leagues-15-10')!
  const inspect = 150012.545
  const stage = await buildStage(visit, inspect)
  t.after(() => stage.dispose())
  const pivot = stage.live.getObjectByName('Professor Pierre Aronnax')
  const sailor = stage.live.getObjectByName('The strong sailor')
  assert.ok(pivot instanceof Group && sailor instanceof Group)
  const { root, rightHand } = actorAt(pivot)!
  const original = surface(root, 'Fabric'), suit = surface(root, 'Change · Fabric')
  const glove = surface(root, 'Rubber gloves')
  const tool = stage.live.getObjectByName('Nautilus · Tool · gun')!
  const point = (o: Object3D) => o.getWorldPosition(new Vector3())
  const inHand = () => {
    assert.ok(actorAt(pivot)!.root === root && root.parent === pivot)
    assert.ok(pivot.getObjectByName('rightHand') === rightHand)
    assert.ok(!original.visible && suit.parent!.visible && glove.visible)
    assert.ok(suit.skeleton === glove.skeleton && suit.skeleton === original.skeleton)
    const grip = point(rightHand)
    assert.ok(tool.visible && grip.distanceTo(point(tool)) < 1e-5)
    return grip
  }
  const direct = inHand()
  stage.tick(3, 150017.379)
  assert.ok(root.getObjectByName('Nautilus · Copper diving hood')!.visible)
  stage.tick(0, inspect)
  assert.ok(inHand().distanceTo(direct) < 1e-5)
  stage.tick(0, visit.line)
  assert.ok(original.visible && !suit.parent!.visible && !glove.visible && !tool.visible)
  stage.tick(0, 150011.862)
  assert.ok(tool.visible && point(actorAt(sailor)!.rightHand).distanceTo(point(tool)) < 1e-5)
  stage.tick(0, inspect)
  assert.ok(inHand().distanceTo(direct) < 1e-5)
})
