import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  Box3, Group, InstancedMesh, Matrix4, Mesh, MeshPhysicalMaterial, Raycaster, SkinnedMesh, SpotLight,
  Vector3, type Object3D,
} from 'three'
import { point, vec } from '../src/cast/pose'
import { volumes } from '../src/volumes/library'
import { score } from '../src/volumes/peter-rabbit/audio'
import { at } from '../src/volumes/peter-rabbit/play'
import { shed } from '../src/volumes/peter-rabbit/shed'
import { canX, canZ, yaw } from '../src/volumes/peter-rabbit/shed/can'
import { strikes } from '../src/volumes/peter-rabbit/shed/marks'
import { floor } from '../src/volumes/peter-rabbit/shed/paint'
import { settings, type Beat } from '../src/volumes/peter-rabbit/story'
import { actorAt } from '../src/world/acting'
import { clearSegment, walkable } from '../src/world/movement'
import { buildStage } from '../src/world/production'
import { route } from '../src/world/routes'
import { Stage } from '../src/world/stage'
import { checkCastPath, checkLighting } from './lighting'
import { paragraphs } from './reading-fixture'
import { budget } from './scene-budget'
import { arrangements } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

const story = paragraphs('peter-rabbit')[0]
const visits = volumes.find(v => v.id === 'peter-rabbit')!.book.settings[0]
const page = (beat: Beat) => settings[0].find(v => v.beat === beat)!
const bound = (beat: Beat) => visits.find(v => v.line === page(beat).line)!
const can = vec(canX, floor, canZ), up = vec(0, 1, 0)
const names = ['Window geranium 1', 'Window geranium 2', 'Window geranium 3']

function find(root: Object3D, name: string) {
  const node = root.getObjectByName(name)
  assert.ok(node, name)
  return node
}

function skin(root: Object3D, name: string) {
  const node = find(root, name)
  assert.ok(node instanceof SkinnedMesh, name)
  return node
}

function seek(s: Stage, p: number, dt = 0) {
  const start = Math.floor(p) - 1
  const characters = story.slice(0, start).join('').length + (p % 1) * story[start].length
  s.tick(dt, 10000 + p, characters)
  s.scene.updateMatrixWorld(true)
}

// Include the fitted fingers, the liquid surface and just the drawn
// instances of airborne matter. Ignore unrelated garden wind and motes.
function record(s: Stage, subjects: Object3D[]) {
  const values = [...s.walls.flat(), s.focus.line]
  for (const o of subjects) o.traverse(node => {
    values.push(...node.matrixWorld.elements, Number(node.visible))
    if (node instanceof InstancedMesh) values.push(node.count, ...node.instanceMatrix.array.slice(0, node.count * 16))
    if (node instanceof SkinnedMesh) values.push(...node.morphTargetInfluences ?? [])
    if (node instanceof Mesh && node.name === 'The cold water') values.push(...node.geometry.attributes.position.array)
  })
  assert.ok(values.every(Number.isFinite))
  return values
}

function skinPoints(root: Object3D, visit: (p: Vector3) => void, stride = 1) {
  const p = new Vector3()
  root.traverseVisible(o => {
    if (!(o instanceof SkinnedMesh)) return
    for (let i = 0; i < o.geometry.attributes.position.count; i += stride) {
      visit(o.getVertexPosition(i, p).applyMatrix4(o.matrixWorld))
    }
  })
}

function plunge(s: Stage, peter: Object3D) {
  const coat = skin(peter, 'Pelt').material
  assert.ok(coat instanceof MeshPhysicalMaterial)
  const water = find(s.live, 'The cold water'), spray = find(s.live, 'Pearls from the can')
  assert.ok(spray instanceof InstancedMesh)
  const hit = at(18, 'can.')
  seek(s, 18)
  const dry = coat.roughness, level = point(water).y
  assert.ok(!find(peter, 'Blue jacket').visible && !find(peter, 'Shoe L').visible && !find(peter, 'Shoe R').visible)
  assert.ok(!spray.visible && point(peter).z < 9)
  seek(s, hit)
  const head = point(find(peter, 'head'))
  assert.ok(head.y < level + .05 && point(find(peter, 'tail')).y > head.y + .66, 'head-first entry')
  seek(s, hit + .064)
  assert.ok(spray.visible && spray.count > 39 && point(water).y > level)
  // Sweep the actual pelt, including the whiskers, past the rolled lip.
  for (const p of [hit, hit + .017, hit + .03, hit + .036, hit + .045, 18.459, 18.91, 19.22, 20.312, 20.39, 20.552]) {
    seek(s, p)
    let max = 0
    skinPoints(peter, q => {
      q.sub(can)
      if (q.y < 1.076) max = Math.max(max, Math.hypot(q.x, q.z))
    })
    assert.ok(max > .1 && max < .6, `Peter meets the metal at ${p}: ${max}`)
  }
  seek(s, 19.51)
  assert.ok(!spray.visible && coat.roughness < dry - .2)
  assert.ok(point(find(peter, 'head')).y < 1.1 && point(find(peter, 'earTipL')).y > 1.25)
  seek(s, 20)
  assert.equal(s.focus.line, 10020)
  const before = point(find(peter, 'nose'))
  const sneeze = at(20, 'Kertyschoo!')
  seek(s, sneeze - .023)
  assert.ok(point(find(peter, 'nose')).y > before.y + .117)
  seek(s, sneeze + .054)
  assert.ok(spray.visible && point(find(peter, 'nose')).y < before.y - .132)
  seek(s, 20.707)
  assert.ok(point(peter).y > 1.37)
  seek(s, 21)
  assert.ok(point(water).y < level - .096 && find(s.live, 'A little trail of water').visible)
}

// The shape of the fingers, not just the grip socket, must meet the
// curved wall. Find the nearest thumb vertex and raycast to the real pot.
function fingerClearance(face: SkinnedMesh, crock: Object3D, right: boolean) {
  const xform = crock.matrixWorld.clone().invert().multiply(face.matrixWorld)
  const { skinIndex } = face.geometry.attributes
  const h = right ? .765 : .731, r = right ? .351 : .336
  const v = new Vector3(), contact = new Vector3()
  let min = Infinity
  for (let i = 0; i < skinIndex.count; i++) {
    const bone = face.skeleton.bones[skinIndex.getX(i)].name
    if (!bone.startsWith('f1') || !bone.endsWith(right ? 'R' : 'L')) continue
    face.getVertexPosition(i, v).applyMatrix4(xform)
    const t = (v.y / h - .336) / .445
    if (t < 0 || t > 1) continue
    const gap = Math.hypot(v.x, v.z) - r * (.739 + .141 * t)
    if (gap < min) { min = gap; contact.copy(v) }
  }
  const axis = contact.clone().setY(0).normalize().transformDirection(crock.matrixWorld)
  const start = contact.applyMatrix4(crock.matrixWorld).addScaledVector(axis, .1)
  const hit = new Raycaster(start, axis.negate(), .01, .2).intersectObject(crock, true)[0]
  assert.ok(hit && Math.abs(hit.distance - .1) < .006, `${crock.name}: thumb gap ${hit?.distance - .1}`)
}

function turnPots(s: Stage, mr: Group) {
  const actor = actorAt(mr)!
  const taps = score.filter(([p, kind]) => Math.floor(p) === 19 && kind === 'clay')
  for (const [name, right, take, lift, lower] of [
    ['First flower-pot', true, at(19, 'began'), at(19, 'turn them'), taps[0][0]],
    ['Second flower-pot', false, at(19, 'carefully'), at(19, 'looking'), taps[1][0]],
  ] as const) {
    const pot = find(s.live, name), grip = find(pot, 'McGregor’s hold on the crock')
    const hand = right ? actor.rightHand : actor.leftHand
    seek(s, take - .08)
    const resting = s.walls.flat()
    assert.ok(point(hand).distanceTo(point(grip)) > .26 && point(pot).y > .721)
    for (const p of [take, (take + lift) / 2, lift, (lift + lower) / 2, lower]) {
      seek(s, p)
      assert.ok(point(hand).distanceTo(point(grip)) < .001, `${name}: grip at ${p}`)
      fingerClearance(skin(mr, 'Face'), pot, right)
      const base = new Box3().setFromObject(pot, true).min.y
      assert.ok(base >= floor - .002)
      if (p === lift) {
        assert.ok(base > .421)
        const eye = find(mr, 'eyeL')
        assert.ok(eye.getWorldDirection(new Vector3()).dot(point(pot).sub(point(eye)).normalize()) > .89)
        assert.notDeepEqual(s.walls.flat(), resting)
      }
    }
    assert.ok(Math.abs(point(pot).y - floor) < .001)
  }
}

function stamp(s: Stage, mr: Group, peter: Object3D) {
  const sole = find(mr, 'Right clog · ball of sole'), foot = find(mr, 'footR')
  const shoe = skin(mr, 'Beech soles and stacked heels'), studs = skin(mr, 'Hobnails and eyelets')
  const v = new Vector3(), box = new Box3()
  seek(s, at(21, 'foot'))
  const mark = point(peter)
  assert.ok(point(sole).y > .7 && point(sole).setY(floor).distanceTo(mark) < .21)
  // Even a box enclosing the entire moving right sole in the foot's
  // local frame should just miss Peter, including the little white tail.
  const local = foot.matrixWorld.clone().invert().multiply(shoe.matrixWorld)
  const { skinIndex } = shoe.geometry.attributes
  for (let i = 0; i < skinIndex.count; i++) {
    if (shoe.skeleton.bones[skinIndex.getX(i)] === foot) box.expandByPoint(shoe.getVertexPosition(i, v).applyMatrix4(local))
  }
  let gap = Infinity
  for (let i = 0; i <= 15; i++) {
    seek(s, 21.087 + i * .006)
    const toFoot = foot.matrixWorld.clone().invert()
    skinPoints(peter, p => { gap = Math.min(gap, box.distanceToPoint(p.applyMatrix4(toFoot))) }, 5)
  }
  assert.ok(gap > .013 && gap < .07, `closest pass ${gap}`)
  seek(s, at(21, 'who jumped'))
  assert.ok(point(sole).distanceTo(mark) < .162 && point(peter).distanceTo(mark) > 2)
  let bottom = Infinity
  for (let i = 0; i < studs.geometry.attributes.position.count; i++) {
    if (studs.skeleton.bones[studs.geometry.attributes.skinIndex.getX(i)] !== foot) continue
    bottom = Math.min(bottom, studs.getVertexPosition(i, v).applyMatrix4(studs.matrixWorld).y)
  }
  assert.ok(Math.abs(bottom - floor) < .001)
}

// A clear route for the gardener's feet isn't enough: his other hand
// passes over the loop, and the billowing shirtsleeves pass the rose.
function passTheCan(s: Stage, mr: Group) {
  const origin = vec(.538, .242, 0), axis = vec(0, 0, 1)
  for (const p of [20.67, 20.716, 21.168, 21.239, 21.441, 21.468, 21.484, 21.505, 21.791, 21.867]) {
    seek(s, p)
    assert.ok(walkable(mr.position.x, mr.position.z, s.bounds, s.walls))
    skinPoints(mr, q => {
      if (q.y > 1.66) return
      q.sub(can).applyAxisAngle(up, -yaw)
      if (q.y < 1.07 && Math.hypot(q.x, q.z) < .626) assert.fail(`inside the can at ${p}`)
      if (q.y > .67 && q.y < 1.06 && Math.abs(q.x + .77) < .183 && Math.abs(q.z) < .056) {
        assert.fail(`through the side handle at ${p}`)
      }
      q.sub(origin).applyAxisAngle(axis, .593)
      if (q.y > 0 && q.y < 1.348 && Math.hypot(q.x, q.z) < .215) assert.fail(`through the spout at ${p}`)
    }, 7)
  }
}

/** Test the brush of the foliage with a 14 mm spatial grid. A pot in
 * mid-fall alone doesn't show that the passing rabbit set it in motion. */
function catches(peter: Object3D, plant: Object3D) {
  const cell = (v: Vector3) => Math.floor(v.x * 72) + Math.floor(v.y * 72) * 1000 + Math.floor(v.z * 72) * 1e6
  const fur = new Set<number>()
  skinPoints(peter, p => fur.add(cell(p)), 5)
  let caught = false
  const v = new Vector3(), m = new Matrix4()
  plant.traverseVisible(o => {
    if (caught || !(o instanceof InstancedMesh)) return
    const xyz = o.geometry.attributes.position
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m)
      m.premultiply(o.matrixWorld)
      for (let j = 0; j < xyz.count; j++) {
        if (fur.has(cell(v.fromBufferAttribute(xyz, j).applyMatrix4(m)))) {
          caught = true
          return
        }
      }
    }
  })
  return caught
}

function escape(s: Stage, peter: Object3D, mr: Group) {
  const taps = score.filter(([p, kind]) => Math.floor(p) === 21 && kind === 'clay').reverse()
  assert.equal(taps.length, names.length)
  for (const [i, name] of names.entries()) {
    const g = find(s.live, name), crown = find(g, 'Stems at the soil line'), hit = strikes[i]
    seek(s, hit - .006)
    assert.ok(Math.abs(g.rotation.z) < 1e-5 && Math.abs(crown.rotation.z) < 1e-5)
    seek(s, hit + .004)
    assert.ok(catches(peter, g), name)
    assert.ok(crown.rotation.z < 0 && g.rotation.z === 0)
    seek(s, hit + .049)
    assert.ok(g.rotation.z < -.53 && g.position.y > .82)
    const ceramics = find(g, 'Potted geranium · saucer lip and loam')
    seek(s, taps[i][0] - .014)
    assert.ok(new Box3().setFromObject(ceramics, true).min.y > .084)
    seek(s, taps[i][0])
    assert.ok(g.rotation.z < -1.31 && g.position.x > -3)
    assert.ok(Math.abs(new Box3().setFromObject(ceramics, true).min.y) < .005)
  }
  seek(s, at(21, 'window,'))
  assert.ok(find(s.live, 'Water shaken off in flight').visible)
  assert.ok(point(find(peter, 'head')).x > -3.32 && point(find(peter, 'tail')).x < -3.32)
  seek(s, at(21, 'too small'))
  assert.ok(point(mr).x < -4 && point(find(mr, 'head')).y > 2.45)
  assert.ok(find(s.live, 'Petals').visible && find(s.live, 'Earth').visible)
  seek(s, 22)
  assert.ok(point(mr).z < 8 && point(peter).distanceTo(vec(-1.9, 0, 12)) < .001)
  assert.ok(walkable(-1.9, 12, s.bounds, s.walls))
  assert.equal(s.focus.anchor, find(peter, 'head'))
}

test('Potter 18–21 · a head-first dive, two turned crocks, a missed stamp and three fallen geraniums', async t => {
  localStage(t)
  const entry = at(21, 'upsetting')
  const s = await buildStage(bound('can'), 10000 + entry,
    story.slice(0, 20).join('').length + story[20].indexOf('upsetting'))
  t.after(() => s.dispose())
  s.scene.updateMatrixWorld(true)
  const peter = find(s.live, 'Peter'), mr = find(s.live, 'Mr. McGregor')
  assert.ok(mr instanceof Group && actorAt(mr))
  const subjects = [peter, mr, ...[...names, 'First flower-pot', 'Second flower-pot', 'The cold water',
    'Pearls from the can', 'Water shaken off in flight', 'A little trail of water', 'Fallen petals and scattered earth']
    .map(name => find(s.live, name))]
  const direct = record(s, subjects)
  assert.ok(s.inside && s.script)
  assert.deepEqual(s.directions.map(d => d.line), [10018, 10020])
  seek(s, 18)
  assert.equal(mr.visible, false)
  const issues: string[] = []
  checkEntrance(s, [point(find(peter, 'eyeL'))], issues)
  assert.deepEqual(issues, [])
  const lamp = checkLighting(s)
  assert.ok(lamp instanceof SpotLight)
  checkCastPath(s, lamp)
  const opening = record(s, subjects)
  plunge(s, peter)
  turnPots(s, mr)
  stamp(s, mr, peter)
  passTheCan(s, mr)
  escape(s, peter, mr)
  const held = record(s, subjects)
  seek(s, 22, 3)
  assert.deepEqual(record(s, subjects), held)
  seek(s, entry)
  assert.deepEqual(record(s, subjects), direct)
  seek(s, 18)
  assert.deepEqual(record(s, subjects), opening)
  const joints = [find(peter, 'head'), find(peter, 'tail'), find(mr, 'footR'), find(mr, 'handL'), find(mr, 'handR')]
  for (const [p] of s.script.cues.slice(1)) {
    seek(s, p - 1e-7)
    const old = joints.map(o => point(o))
    seek(s, p + 1e-7)
    joints.forEach((o, i) => assert.ok(point(o).distanceTo(old[i]) < .001, `${o.name} jumps at ${p}`))
  }
  seek(s, entry)
  assert.deepEqual(record(s, subjects), direct)
})

test('The same shed before and after: real openings, floor, turned pots, water and walkable return', async t => {
  localStage(t)
  for (const beat of ['net', 'rest'] as const) {
    const after = beat === 'rest'
    const s = new Stage(bound(beat))
    try {
      s.bounds = [-21, 21, -22, 21]
      s.view(-9, 8.41, -9, 12)
      s.point(10000, 'Outside', 0, 0)
      assert.equal(shed(s, page(beat)), undefined)
      assert.deepEqual(s.start, [-9, 8.41])
      assert.equal(s.directions.length, 1)
      assert.ok(!s.inside && !s.secret && !s.scene.children.some(o => o instanceof SpotLight))
      await s.prepare()
      s.scene.updateMatrixWorld(true)
      const b = new Box3().setFromObject(s.fixed)
      assert.ok(b.min.x >= -15 && b.max.x <= -3 && b.min.z >= 9 && b.max.z <= 20)
      assert.ok(arrangements(s) >= 9 && budget(s, false).total > 1_500_000)
      const v = new Vector3()
      s.scene.traverse(o => {
        if (!(o instanceof Mesh)) return
        const { normal, uv } = o.geometry.attributes
        assert.ok(normal && uv)
        for (let i = 0; i < normal.count; i++) {
          if (!(Math.abs(v.fromBufferAttribute(normal, i).lengthSq() - 1) < 1e-5)) assert.fail(`${o.name}: normal ${i}`)
        }
      })
      const cast = (from: Vector3, direction: Vector3, far: number) =>
        new Raycaster(from, direction, .001, far).intersectObject(s.fixed, true)
      assert.equal(cast(vec(-9, 2.85, 8.795), vec(0, 0, 1), 1).length, 0)
      for (const h of [.46, 1.683, 2.558]) {
        const hits = cast(vec(-3.92, h, 12), vec(1, 0, 0), 1.12)
        assert.equal(hits.length === 0, h === 1.683)
      }
      assert.ok(!walkable(-3.32, 12, s.bounds, s.walls))
      assert.ok(clearSegment([-9, 8.2], [-9, 11], s.walls))
      assert.deepEqual(route(s, [-8, 16], [-1.9, 12]).at(-1), [-1.9, 12])
      // The rose really is punched through. Compare a jet and solid metal.
      const rose = (x: number, h: number) => vec(x, h, 0).applyAxisAngle(vec(0, 0, 1), -.593)
        .add(vec(.538, .242, 0)).applyAxisAngle(up, yaw).add(can)
      const down = rose(0, 0).sub(rose(0, 1)).normalize()
      assert.equal(cast(rose(0, 1.405), down, .115).length, 0)
      assert.ok(cast(rose(.039, 1.405), down, .115).length > 0)
      assert.equal(point(find(s.live, 'The cold water')).y < .921, after)
      assert.equal(find(s.live, 'A little trail of water').visible, after)
      for (const name of names) assert.equal(point(find(s.live, name)).x > -3, after)
      for (const name of ['First flower-pot', 'Second flower-pot']) {
        assert.equal(point(find(s.live, name)).y < .024, after)
      }
    } finally { s.dispose() }
  }
})
