import assert from 'node:assert/strict'
import { test } from 'node:test'
import { InstancedMesh, Matrix4, Mesh, PointLight, Raycaster, SkinnedMesh, Vector3, type Object3D } from 'three'
import { volumes } from '../src/volumes/library'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { stitches } from '../src/volumes/peter-pan/friday/stitch'
import { settings, type Visit } from '../src/volumes/peter-pan/story'
import { buildStage } from '../src/world/production'
import { localStage } from './stage-environment'

const book = volumes.find(v => v.id === 'peter-pan')!.book
const checks = {
  bottle: 52.426, first: 62.124, bowl: 83.555, banished: 93.478, danger: 102.574,
  jug: 4.581, soap: 8.757, bows: 11.615, address: 21.696, stitch: 41.502, crow: 47.261,
}
const visits = settings.flat().filter(v => Object.hasOwn(checks, v.beat))

/** Sample real bound visits, including the very first frame. Looking up
 * the live rig at every mark also exercises the two changes of costume. */
function inspector(d: Direction) {
  const { s, chapter } = d
  const problems: string[] = []
  let at = 0
  function seek(p: number, dt = 0) {
    at = p
    s.tick(dt, chapter * 10000 + p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.label && s.focus.anchor.visible)
    assert.ok(s.focus.anchor.matrixWorld.elements.every(Number.isFinite))
  }
  function part(name: string, root: Object3D = s.live) {
    const o = root.getObjectByName(name)
    assert.ok(o, `${d.v.beat}: missing ${name}`)
    return o
  }
  function player(name: string) {
    const a = s.live.children.find(o => o.userData.person === name)
    assert.ok(a, `no ${name}`)
    return a
  }
  function joint(name: string, bone: string, x = 0, y = 0, z = 0) {
    return point(part(bone, player(name)), x, y, z)
  }
  function expression(name: string, shape: string) {
    const head = part('Face', player(name)) as SkinnedMesh
    return head.morphTargetInfluences![head.morphTargetDictionary![shape]]
  }
  function near(a: Vector3, b: Vector3, mm: number, what: string) {
    const distance = a.distanceTo(b) * 1000
    if (!(distance < mm)) problems.push(`${at} · ${what}: ${distance.toFixed(2)} mm > ${mm} mm`)
  }
  function expect(ok: boolean, why: string) {
    if (!ok) problems.push(`${at} · ${why}`)
  }
  function compare() {
    const values = [s.exposure, ...s.walls.flat()]
    const add = (o: Object3D) => values.push(...o.matrixWorld.elements, Number(o.visible))
    for (const a of s.live.children) {
      if (!a.userData.person) continue
      const face = part('Face', a) as SkinnedMesh
      add(a)
      face.skeleton.bones.forEach(add)
      values.push(...face.morphTargetInfluences!)
    }
    for (const name of ['nana', 'The nurse’s bottle', 'The bottle nobody lost', 'Michael’s spoon',
      'Father’s measuring glass', 'Nana’s bowl', 'One taper for three glasses', 'Dovetailed drawer · 1',
      'The spring hook', 'The joke · milk-white stream', 'Peter’s shadow', 'Thread · heel to eye',
      'Thread · loose end through the eye', 'Wendy’s housewife', 'needle', 'Soap from the bathroom',
      'Night fastening · drop handle', 'Embroidered counterpane · wendy']) {
      s.live.getObjectByName(name)?.traverse(o => {
        add(o)
        if (o instanceof Mesh) values.push(...o.morphTargetInfluences ?? [])
      })
    }
    const links = s.live.getObjectByName('Thirty-five interlocked eyes')
    if (links instanceof InstancedMesh) values.push(...links.instanceMatrix.array)
    for (const name of ['Rhubarb · a spoonful', 'The joke · milk-white stream', 'Thread · heel to eye',
      'Not milk · ripples in the bowl', 'The frayed edge']) {
      const o = s.live.getObjectByName(name)
      if (o instanceof Mesh) {
        const x = o.geometry.attributes.position
        for (let i = 0; i < x.count; i += 17) values.push(x.getX(i), x.getY(i), x.getZ(i))
      }
    }
    s.scene.traverse(o => {
      if (o instanceof PointLight && /night-light|living light|^light$/.test(o.name)) values.push(o.intensity)
    })
    assert.ok(values.every(Number.isFinite))
    return values
  }
  return { d, seek, part, joint, player, expression, near, expect, compare, problems }
}
type Marks = ReturnType<typeof inspector>

/** Centres of the first and last physical rings in a deforming tube. */
function ring(o: Object3D, sides: number, fraction = 0) {
  assert.ok(o instanceof Mesh)
  const positions = o.geometry.attributes.position
  const row = Math.round((positions.count / (sides + 1) - 1) * fraction) * (sides + 1)
  const here = vec(0, 0, 0)
  for (let i = 0; i < sides; i++) here.add(new Vector3().fromBufferAttribute(positions, row + i))
  return o.localToWorld(here.divideScalar(sides))
}

function medicine({ seek, part, joint, near, expect }: Marks) {
  const bottle = part('The nurse’s bottle'), father = part('The bottle nobody lost')
  const spoon = part('Michael’s spoon'), jaw = part('jaw', part('nana'))
  const glass = part('Father’s measuring glass')
  seek(51.54)
  near(point(bottle), point(jaw), .1, 'bottle in the nurse’s teeth')
  seek(51.932)
  near(point(bottle), joint('mary', 'rightHand'), .1, 'bottle into Mary’s hand')
  seek(52.426)
  near(point(spoon), point(jaw), .1, 'handle in the nurse’s mouth')
  const pour = part('Rhubarb · a spoonful')
  near(ring(pour, 12), point(part('mouth', bottle)), .1, 'syrup leaves throat')
  near(ring(pour, 12, 1), point(part('dose', spoon)), .1, 'syrup enters spoon')
  seek(52.736)
  expect(point(part('tip', spoon)).distanceTo(joint('michael', 'lips')) > .166, 'Michael did not dodge')
  seek(57.59)
  near(point(part('base', father)), vec(3.069, 2.1935, 4.558), .1, 'hidden on cornice')
  seek(57.78)
  near(point(father), joint('liza', 'rightHand'), .1, 'Liza holds it')
  seek(58.211)
  near(point(part('base', father)), vec(-4.79, .89, -.79), .1, 'restored to wash-stand')
  seek(59.414)
  const white = part('The measure · white medicine')
  near(ring(white, 12), point(part('mouth', father)), .1, 'white mixture leaves bottle')
  near(ring(white, 12, 1), point(part('mouth', glass)), .1, 'white mixture enters glass')
  seek(60.971)
  near(point(part('base', glass)), joint('wendy', 'rightHand'), 6, 'Wendy’s palm under the measure')
}

// A socket match alone doesn't test the grip: with the ordinary curl
// George's thumb passes almost through the axis of the 65 mm tumbler.
function measureGrip(face: Object3D, glass: Object3D, expect: Marks['expect']) {
  assert.ok(face instanceof SkinnedMesh)
  const { skinIndex } = face.geometry.attributes
  const frame = glass.matrixWorld.clone().invert().multiply(face.matrixWorld)
  const radius = Array(5).fill(Infinity)
  const p = new Vector3()
  for (const i of new Set<number>(face.geometry.index!.array)) {
    const bone = face.skeleton.bones[skinIndex.getX(i)].name
    if (!/^f[1-5][1-3]R$/.test(bone)) continue
    face.getVertexPosition(i, p).applyMatrix4(frame)
    if (Math.abs(p.y) > .044) continue
    const k = Number(bone[1]) - 1
    radius[k] = Math.min(radius[k], Math.hypot(p.x, p.z))
  }
  expect(radius.every(r => r > .029 && r < .038), `fingers through/off the glass: ${radius.join(',')}`)
}

function handoffs({ seek, part, player, joint, near, expect }: Marks) {
  const glass = part('Father’s measuring glass'), spoon = part('Michael’s spoon')
  seek(62.124)
  near(point(part('grip', glass)), joint('george', 'rightHand'), 1, 'fingers on glass before Wendy lets go')
  near(point(part('base', glass)), joint('wendy', 'rightHand'), 6, 'Wendy still supports the dose')
  measureGrip(part('Face', player('george')), glass, expect)
  seek(62.876)
  near(point(spoon), point(part('jaw', part('nana'))), .1, 'shared spoon · mouth')
  near(point(spoon, 0, .045, 0), joint('michael', 'rightHand'), 1, 'shared spoon · hand')
  seek(68.41)
  near(point(spoon), joint('michael', 'rightHand'), .1, 'Michael alone')
  near(point(part('grip', glass)), joint('george', 'rightHand'), .1, 'George alone')
  expect(point(glass).distanceTo(point(part('dose', spoon))) < .24, 'two charges not compared')
  expect(!player('mary').visible, 'mother should be out')
}

function joke({ d, seek, part, player, joint, near, expect }: Marks) {
  const glass = part('Father’s measuring glass'), spoon = part('Michael’s spoon')
  const dog = part('nana'), bowl = part('Nana’s bowl')
  seek(79.493)
  near(point(part('tip', spoon)), joint('michael', 'lips'), 11, 'tip and lips')
  near(point(spoon), joint('michael', 'rightHand'), .1, 'spoon still held')
  seek(79.927)
  expect(player('george').worldToLocal(point(glass)).z < -.195, 'glass not hidden behind back')
  near(point(part('grip', glass)), joint('george', 'rightHand'), .1, 'hidden glass still held')
  measureGrip(part('Face', player('george')), glass, expect)
  expect(!part('liquid', spoon).visible && part('liquid', glass).visible, 'exactly one emptied dose')
  seek(83.55)
  const stream = part('The joke · milk-white stream')
  expect(stream.visible && part('Not milk · ripples in the bowl').visible, 'missing stream or receiving surface')
  measureGrip(part('Face', player('george')), glass, expect)
  near(ring(stream, 12), point(part('rim', glass)), .1, 'stream leaves the moving lip')
  near(ring(stream, 12, 1), point(bowl, 0, .028, 0), 4, 'stream strikes the white pool')
  expect(part('First impact · rebound').visible, 'no splash')
  seek(83.806)
  expect(!part('liquid', glass).visible && !stream.visible, 'second dose did not finish pouring')
  near(point(part('base', glass)), vec(-1.254, 0, 3.017), .1, 'the glass set down')
  seek(d.at(84, 'patting'))
  near(joint('george', 'rightHand'), point(part('bonnet', dog), .019, .143, -.041), 6, 'pat on bonnet')
  const tongue = part('tongueTip', dog)
  let low = Infinity, high = -Infinity, centre = Infinity
  for (let i = 0; i <= 22; i++) {
    seek(85.243 + .0026 * i)
    const { x, y, z } = bowl.worldToLocal(point(tongue))
    if (y < low) centre = Math.hypot(x, z)
    low = Math.min(low, y); high = Math.max(high, y)
  }
  expect(low < .031 && high > .052 && centre < .07, `laps miss pool: ${low}..${high} m, radius ${centre}`)
  const tear = part('tearL', dog)
  expect(tear.scale.x < .01, 'red tear appeared too soon')
  seek(d.at(85, 'red tear'))
  expect(tear.scale.x > .96, 'no red tear')
  seek(86.667)
  near(joint('mary', 'rightHand'), point(bowl, -.133, .046, 0), 3, 'right rim on lifting')
  near(joint('mary', 'leftHand'), point(bowl, .133, .046, 0), 3, 'left rim on lifting')
  near(joint('mary', 'lips'), point(bowl, 0, .07, -.116), 77, 'bowl brought up to smell')
  expect(dog.position.x < -2.4 && dog.position.y > .10, 'Nana did not return to her kennel')
}

function punishment({ d, seek, part, joint, near, expect }: Marks) {
  const dog = part('nana'), collar = part('collar', dog), hook = part('The spring hook')
  const links = part('Thirty-five interlocked eyes')
  assert.ok(links instanceof InstancedMesh)
  const last = () => {
    const m = new Matrix4()
    links.getMatrixAt(links.count - 1, m)
    return links.localToWorld(new Vector3().setFromMatrixPosition(m))
  }
  seek(87.465)
  for (const k of [-1, 1]) near(joint('wendy', k < 0 ? 'rightHand' : 'leftHand'),
    point(part('head', dog), -.147 * k, -.05 + .04 * k, .116), 49, 'Wendy hugs the ruff')
  seek(d.at(91, 'beseechingly'))
  near(joint('george', 'rightHand'), point(part('nose', dog)), 60, 'imploring nose')
  expect(!links.parent!.visible, 'premature chain')
  seek(d.at(93, 'seizing her'))
  near(point(hook), point(collar), .1, 'hook meets collar')
  near(joint('george', 'rightHand'), point(collar), 5, 'thumb-slide operated at the collar')
  for (const p of [93.401, 93.443, 93.523, 93.587]) {
    seek(p)
    near(point(hook), point(collar), .1, 'clip follows D')
    near(joint('george', 'leftHand'), last(), .1, 'hold last link')
  }
  seek(93.802)
  near(last(), point(part('Yard · sliding pin')), .1, 'last link threaded on pin')
  seek(93.981)
  near(joint('george', 'rightHand'), joint('george', 'eyeR'), 78, 'right knuckle')
  near(joint('george', 'leftHand'), joint('george', 'eyeL'), 78, 'left knuckle')
  expect(d.s.focus.anchor.getWorldPosition(new Vector3()).z > 7, 'gaze should end on the father')
}

function lamps({ d, seek, part, joint, near, expect }: Marks) {
  const taper = part('One taper for three glasses'), flame = part('flame', taper)
  const burning = () => d.s.scene.children.filter(o => o instanceof PointLight &&
    o.name.endsWith(' · night-light') && o.intensity > .2).length
  seek(94)
  expect(burning() === 0 && flame.visible, 'one taper only')
  for (const [i, [word, x, z]] of ([
    ['Mrs. Darling', 3.79, 1.32], ['unwonted silence', -3.79, -.06], ['night-lights', -3.79, -1.96],
  ] as const).entries()) {
    seek(d.at(94, word))
    near(point(flame), vec(x, .873, z), 15, 'individual wick contact')
    near(joint('mary', 'rightHand'), point(taper), .1, 'carried taper')
    expect(burning() === i, 'wrong order of ignition')
  }
  seek(94.711)
  expect(!flame.visible && burning() === 3 && (part('light', flame) as PointLight).intensity === 0, 'taper not out')
  seek(d.at(99, 'securely fastened'))
  near(joint('mary', 'rightHand'), point(part('Night fastening · drop handle'), 0, -.09, .045), 4, 'testing the latch')
  seek(102.57)
  near(joint('michael', 'rightHand'), joint('mary', 'neck', .085, -.056, .027), 9, 'Michael’s right arm')
  near(joint('michael', 'leftHand'), joint('mary', 'neck', -.085, -.056, .027), 9, 'Michael’s left arm')
}

function invasion({ d, seek, part, player, joint, near, expect }: Marks) {
  seek(1.31)
  expect(!player('tink').visible && !player('peter').visible, 'intruders before the lights go out')
  seek(2.122)
  expect(player('tink').visible && !player('peter').visible, 'wrong order of arrivals')
  const bulb = d.s.scene.getObjectByName('Tinker Bell · living light') as PointLight
  expect(bulb.intensity > 1, 'missing fairy light')
  seek(2.125)
  near(joint('tink', 'rightHand'), point(part('Dovetailed drawer · 1'), .34, 0, .37), 4, 'fairy drawing handle')
  seek(3.52)
  expect(player('peter').visible && part('Dust in the palm of his left hand').visible, 'missing golden palm')
  seek(4.617)
  const eye = joint('tink', 'eyeL')
  expect(Math.hypot(eye.x + 2.55, eye.z + 3.3) < .079 && eye.y > 1.096 && eye.y < 1.36, 'not in the jug')
}

function washing({ d, seek, part, player, joint, near, expect }: Marks) {
  const drawer = part('Dovetailed drawer · 1'), shadow = part('Peter’s shadow')
  const soap = part('Soap from the bathroom')
  seek(7.314)
  near(joint('peter', 'rightHand'), point(drawer, .34, 0, .37), 3, 'opening tray')
  seek(7.819)
  near(joint('peter', 'leftHand'), point(part('fold', shadow)), 1, 'finding the roll')
  seek(7.997)
  near(point(player('tink')), point(drawer, 0, -.044, .17), 1, 'Tink in closed drawer')
  expect(Math.abs(drawer.position.z + 3.34) < .001 && part('Its mate').position.y < .051, 'tray or linen')
  seek(8.414)
  near(point(part('heelL', shadow)), joint('peter', 'footL', .017, -.05, -.028), 2, 'first failed join')
  seek(d.at(8, 'soap'))
  near(point(soap), vec(-5.69, .663, 2.3), 7, 'grasp the soap on the rack')
  seek(8.67)
  expect(soap.position.y < .507, 'soap did not dip into bath')
  seek(8.752)
  near(point(soap), joint('peter', 'rightHand'), 1, 'the wet cake in his hand')
  near(point(soap), joint('peter', 'footL'), 70, 'rub it against shoe')
  expect(part('Foam · wet heels').visible, 'no foam')
  seek(8.997)
  expect(point(part('heelL', shadow)).distanceTo(joint('peter', 'footL')) > .26, 'unsuccessful soap did not let go')
}

function names({ seek, expression, joint, expect }: Marks) {
  seek(9)
  const pillow = joint('wendy', 'eyeL'), sobs = expression('peter', 'grief')
  seek(11.607)
  const bow = joint('peter', 'eyeL').y
  expect(joint('wendy', 'eyeL').y > pillow.y + .22 && expression('peter', 'grief') < sobs - .41, 'Wendy wakes; Peter recovers')
  seek(11.854)
  const answer = joint('wendy', 'eyeL').y
  seek(12.521)
  expect(joint('wendy', 'eyeL').y > answer + .04 && joint('peter', 'eyeL').y > bow + .09, 'missed one of the bows')
  seek(17.106)
  expect(expression('peter', 'brow') < -.37, 'the reply needs an edge')
}

function letters({ d, seek, joint, expression, expect }: Marks) {
  seek(d.at(21, 'straight on'))
  const point = joint('peter', 'f23R').sub(joint('peter', 'handR')).normalize()
  expect(point.z < -.58 && point.y > .11, 'Peter does not point out the window')
  seek(25.659)
  expect(joint('wendy', 'leftHand').distanceTo(joint('wendy', 'rightHand')) < .089, 'address not written')
  seek(29.976)
  expect(expression('wendy', 'grief') > .45 && expression('peter', 'grief') < .1, 'wrong child moved to grief')
}

function sewing({ d, seek, part, player, joint, near, expect }: Marks) {
  const pin = part('needle'), tip = part('tip', pin), eye = part('eye', pin)
  const thread = part('Thread · heel to eye')
  const heel = part('heelL', part('Peter’s shadow'))
  seek(34.24)
  expect(!pin.visible, 'no implements until she knows what to do')
  const cord = part('Waxed welt and instep cord', player('peter')) as SkinnedMesh
  const v = new Vector3(), strokes = stitches(d)
  const points: Vector3[] = []
  for (const [i, p] of strokes.entries()) {
    seek(p)
    const loop = part(`Buttonhole stitch ${i + 1}`)
    const prick = point(tip)
    points.push(prick)
    near(point(pin), joint('wendy', 'rightHand'), .1, 'pinch on shank')
    near(point(eye), ring(thread, 15), .01, 'thread through eye')
    near(prick, ring(loop, 15), 1, `bite ${i + 1}`)
    let gap = Infinity
    for (let j = 0; j < cord.geometry.attributes.position.count; j++) {
      cord.getVertexPosition(j, v).applyMatrix4(cord.matrixWorld)
      gap = Math.min(gap, v.distanceTo(prick))
    }
    expect(gap < .001, `needle missed the skinned welt by ${gap * 1000} mm`)
    expect(loop.visible && (i === strokes.length - 1 || !part(`Buttonhole stitch ${i + 2}`).visible), 'future stitch appeared early')
  }
  expect(points[0].distanceTo(points.at(-1)!) > .023, 'all seven stitches through one point')
  near(point(heel), points[3], 1, 'shadow on shoe')
  const above = point(heel)
  seek(41.966)
  expect(point(heel).y < above.y - .08, 'cloth failed to come down with the shoe')
  near(point(pin), point(part('Wendy’s housewife'), -.017, .038, .014), .1, 'parked needle')
  seek(40.182)
  expect(point(tip).y > above.y + .105 && point(eye).y > ring(thread, 15, .5).y, 'no pull and swing')
}

function blanket({ d, seek, part, player, joint, near, expect }: Marks) {
  const cloth = part('Peter’s shadow'), cover = part('Embroidered counterpane · wendy')
  seek(42.464)
  expect(player('peter').position.y > .2 && point(part('heelL', cloth)).y < .014, 'shadow failed to stay on rug')
  seek(46.984)
  const up = new Raycaster(joint('wendy', 'eyeL'), vec(0, 1, 0), 0, .4)
  expect(up.intersectObject(cover).length > 0, 'blankets have not covered her eyes')
  seek(d.at(47, 'tapped'))
  const toe = joint('peter', 'footR', -.003, -.079, .113)
  const ray = new Raycaster(toe.clone().add(vec(0, .03, 0)), vec(0, -1, 0), 0, .06)
  const hit = ray.intersectObject(cover)[0]
  expect(!!hit, 'tap missed the moving quilt')
  if (hit) near(toe, hit.point, 5, 'toe on counterpane')
  seek(47.631)
  expect(joint('peter', 'footR').distanceTo(toe) > .17, 'foot failed to swing free')
  near(point(part('Wendy’s housewife')), vec(-3.22, .604, -.81), 1, 'housewife ready for thimble')
}

const rehearse = { bottle: medicine, first: handoffs, bowl: joke, banished: punishment, danger: lamps,
  jug: invasion, soap: washing, bows: names, address: letters, stitch: sewing, crow: blanket }

async function perform(v: Visit) {
  const beat = v.beat as keyof typeof checks
  const bound = book.settings[v.chapter - 1].find(o => o.id === v.id)!
  const direct = checks[beat], stage = await buildStage(bound, v.chapter * 10000 + direct)
  try {
    const d = stage.script
    assert.ok(d instanceof Direction)
    const check = inspector(d)
    stage.scene.updateMatrixWorld()
    const entry = check.compare()
    function matches(event: string) {
      const pose = check.compare()
      assert.equal(entry.length, pose.length, event)
      const i = pose.findIndex((n, k) => Math.abs(n - entry[k]) >= 1e-6)
      if (i >= 0) assert.fail(`${beat} · ${event}: sample ${i} (${pose[i]} vs ${entry[i]})`)
    }
    check.seek(direct, 3)
    matches('hold')
    const paragraphs = new Set(d.cues.map(([p]) => Math.floor(p)))
    assert.equal(paragraphs.size, v.end - v.start)
    rehearse[beat](check)
    check.seek(v.end - .0001)
    check.seek(direct)
    matches('reverse seek')
    check.seek(v.start)
    for (const [p] of d.cues) if (p < direct) check.seek(p)
    check.seek(direct)
    matches('direct entry vs continuous playback')
    assert.deepEqual(check.problems, [])
  } finally {
    stage.dispose()
  }
}

test('Friday evening · two doses, three lights and seven stitches', () => {
  assert.deepEqual(visits.map(v => `${v.chapter}:${v.start}`), [
    '2:51', '2:61', '2:79', '2:87', '2:94', '3:1', '3:7', '3:9', '3:20', '3:30', '3:42',
  ])
})
for (const v of visits) test(`Barrie · ${v.beat} · contacts, direct entry, hold and rewind`, async t => {
  localStage(t)
  await perform(v)
})
