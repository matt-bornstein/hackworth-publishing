import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, SkinnedMesh, Vector3 } from 'three'
import { actor, actorAt } from '../src/world/acting'
import { Stage } from '../src/world/stage'
import { installPortraits } from '../src/cast/gatsby/production'
import { book } from '../src/cast/gatsby/sitting'
import { isPortrait, portraitFor } from '../src/cast/portrait'
import type { Role } from '../src/cast'
import { settings, type GatsbySetting } from '../src/story/settings'
import { localStage } from './stage-environment'

type Mark = [role: Role, expected: string, name?: string]
type Visit = GatsbySetting['id']
const call = (name: string, person: string, role: Role = 'guest'): Mark => [role, `${person}:ordinary`, name]

// One representative real casting call for each cut, including the
// otherwise unnamed passengers, stage substitutes and memory scenes.
const marks: Record<Visit, Mark> = {
  west: ['henry', 'carraway:hardware', 'Nick’s father'],
  cottage: call('The stranger', 'newcomer'),
  east: ['tom', 'tom:polo'],
  parlor: ['jordan', 'jordan:june'],
  supper: call('The butler', 'silverman'),
  veranda: ['daisy', 'daisy:june'],
  crimson: ['tom', 'tom:polo'],
  light: ['gatsby', 'jay:sound'],

  ashes: call('A worker at the ash skip', 'skip'),
  garage: ['myrtle', 'myrtle:crepe'],
  taxi: call('The dog seller', 'dog-man', 'henry'),
  apartment: ['myrtle', 'myrtle:flat'],
  lift: ['guest', 'chester:lift', 'Mr. McKee'],
  mckee: ['guest', 'chester:portfolio', 'Mr. McKee'],
  penn: ['nick', 'nick:station'],

  party: ['nick', 'nick:first-party'],
  library: ['wolfshiem', 'owl:library', 'Owl Eyes'],
  meeting: ['lady', 'twin:turn', 'Lucille’s companion'],
  singing: ['lady', 'lucille:yellow', 'At the piano'],
  ditch: ['wolfshiem', 'owl:ditch', 'Owl Eyes'],
  bonds: call('The girl from Accounting', 'accounting', 'lady'),
  club: call('An old Yale man', 'alumnus'),
  avenue: call('A bonds clerk outside the bookshop', 'lonely'),
  driving: ['jordan', 'jordan:warwick'],

  guests: call('Clarence Endive', 'endive'),
  rolls: ['gatsby', 'jay:caramel'],
  ride: call('The motorcycle patrolman', 'patrol'),
  bridge: call('A fashionably dressed passenger', 'smart', 'lady'),
  cellar: ['wolfshiem', 'meyer:cellar'],
  plazaTea: ['jordan', 'jordan:tea'],
  roadster: ['jordan', 'jordan:school'],
  bridal: ['daisy', 'daisy:sauterne'],
  coast: ['daisy', 'daisy:barbara'],
  park: call('The Victoria driver', 'victoria'),

  invitation: ['nick', 'nick:bonds'],
  preparations: ['guest', 'gardener:mower', 'Gatsby’s groundsman'],
  arrival: ['guest', 'ferdie:ordinary'],
  tea: ['gatsby', 'jay:waiting'],
  kitchen: ['lady', 'finn:pantry', 'Nick’s Finnish housekeeper'],
  garden: call('The grocer’s man', 'grocer'),
  reunion: ['gatsby', 'jay:reunion'],
  tour: ['daisy', 'daisy:tour'],
  gallery: ['guest', 'ewing:exercises', 'Klipspringer doing his exercises'],
  shirts: ['guest', 'ewing:keys', 'Ewing Klipspringer'],
  piano: ['guest', 'ewing:keys', 'Klipspringer'],

  reporter: call('The reporter', 'newsman'),
  cody: ['gatsby', 'jay:gatz', 'James Gatz'],
  riders: ['guest', 'sloane:hunt', 'Mr. Sloane'],
  steps: ['lady', 'horsewoman:habit'],
  dance: call('The star', 'orchid', 'lady'),
  departure: ['daisy', 'daisy:fur'],
  past: ['gatsby', 'jay:host'],
  kiss: ['daisy', 'daisy:roadster'],

  silent: call('The new butler', 'edgar'),
  train: call('The woman in a shirtwaist', 'shirtwaist', 'lady'),
  salon: call('The nurse', 'nurse', 'lady'),
  sound: ['gatsby', 'jay:plaza'],
  lunch: ['daisy', 'daisy:lunch'],
  cars: ['daisy', 'daisy:drive'],
  pursuit: ['jordan', 'jordan:road'],
  fuel: ['george', 'george:sick'],
  astoria: ['tom', 'tom:lunch'],
  plaza: call('The waiter with ice and mint', 'ice'),
  homeward: ['nick', 'nick:train'],
  upstairs: ['guest', 'michaelis:coffee', 'Michaelis'],
  accident: ['myrtle', 'myrtle:shirtwaist'],
  crowd: ['guest', 'yellow-car:evidence', 'A witness'],
  vigil: ['gatsby', 'jay:vigil'],
  eastKitchen: ['daisy', 'daisy:mirror'],
  watch: call('The village taxi driver', 'village'),

  sleepless: ['nick', 'nick:dawn'],
  fay: ['gatsby', 'jay:lieutenant'],
  parting: ['daisy', 'daisy:farewell'],
  dawn: ['gatsby', 'jay:vigil'],
  louisville: ['gatsby', 'jay:major'],
  goodbye: ['guest', 'gardener:garden', 'The gardener'],
  phone: call('A telephone operator', 'telephone', 'lady'),
  wilson: ['guest', 'michaelis:coffee', 'Michaelis'],
  walk: ['george', 'george:vigil'],
  pool: ['gatsby', 'jay:pool'],

  reporters: ['lady', 'catherine:inquest', 'Catherine'],
  calls: call('The butler with Wolfshiem’s letter', 'edgar'),
  father: ['henry', 'henry:ulster'],
  office: ['lady', 'stella:broadway', 'Stella'],
  schedule: ['henry', 'henry:suit', 'Henry Gatz'],
  cemetery: ['wolfshiem', 'owl:funeral', 'Owl Eyes'],
  winter: ['nick', 'nick:college'],
  jordan: ['jordan', 'jordan:links'],
  october: ['tom', 'tom:october'],
  empty: call('The village taxi driver', 'village'),
  beach: ['nick', 'nick:leaving'],
}

function stage(setting: GatsbySetting) {
  const s = new Stage(setting)
  installPortraits(s)
  s.script = {
    cues: [[setting.line, 'Rehearsal mark']],
    details: [],
    sample(line) { for (const run of this.details) run(1.35, line) },
  }
  return s
}

test('Gatsby · the portrait inventory has individually measured hairlines and bearing', () => {
  const people = new Set<string>(), outlines = new Set<string>(), motion = new Set<string>()
  assert.equal(book.length, 279)
  for (const { id, role } of book) {
    assert.ok(role.startsWith(`gatsby:${id}:`))
    if (people.has(id)) continue
    people.add(id)
    const study = portraitFor(role)
    assert.ok(study.hair, id)
    outlines.add(study.hair.line.join(','))
    motion.add(study.motion.join(','))
  }
  assert.equal(people.size, 204)
  assert.equal(outlines.size, people.size)
  assert.equal(motion.size, people.size)
})

test('Gatsby · 91 visits resolve on the live actor path, without repainting the portrait', async t => {
  localStage(t)
  assert.equal(settings.flat().length, 91)
  assert.equal(book.length, new Set(book.map(r => r.role)).size)
  for (const setting of settings.flat()) {
    const s = stage(setting)
    try {
      const [role, id, name] = marks[setting.id]
      let fitted = 0
      const pivot = actor(s, role, 0, 0, .2, 'listen', { name, mark: setting.line, scale: .987,
        color: '#ff00ff', fit: person => {
          assert.equal(person.rightHand.name, 'rightHand')
          fitted++
        } })
      for (const enrol of s.company) enrol()
      await s.prepare()
      s.scene.updateMatrixWorld()
      const a = actorAt(pivot)!
      const key = a.root.name
      assert.equal(key, `gatsby:${id}`, setting.id)
      assert.ok(isPortrait(key))
      assert.equal(pivot.name, name ?? portraitFor(key).name)
      assert.equal(pivot.scale.x, .987)
      assert.equal(s.directions[0].anchor, pivot)
      assert.equal(fitted, 1)
      const coat = a.root.getObjectByName('Fabric') as SkinnedMesh
      assert.ok(coat.isSkinnedMesh && !Array.isArray(coat.material))
      assert.equal((coat.material as import('three').MeshPhysicalMaterial).color.getHex(), 0xffffff)
      assert.equal(coat.skeleton.bones.length, 54)
      const hand = a.rightHand.getWorldPosition(new Vector3())
      s.tick(1, setting.line + .7)
      s.tick(0, setting.line)
      assert.ok(a.rightHand.getWorldPosition(new Vector3()).distanceTo(hand) < 1e-6)
    } finally { s.dispose() }
  }
})

test('Gatsby · discrete changes and duplicate introductions are local to a single stage', t => {
  localStage(t)
  const at = (id: Visit) => {
    const s = stage(settings.flat().find(setting => setting.id === id)!)
    t.after(() => s.dispose())
    return s.portrait!
  }
  for (const [id, name, n] of [['party', 'Mr. Mumble', 3], ['ditch', 'A curious chauffeur', 6],
    ['upstairs', 'Two workmen', 2], ['walk', 'Boys by the road', 2], ['cars', 'A chauffeur', 2],
    ['reporters', 'A photographer', 2], ['reporters', 'Boys at the gate', 2], ['winter', 'Four pallbearers', 4]] as const) {
    const a = at(id), b = at(id)
    const batch = Array.from({ length: n }, () => a('guest', name))
    assert.ok(batch.every(isPortrait))
    assert.equal(new Set(batch).size, n)
    assert.equal(b('guest', name), batch[0])
  }
  assert.equal(at('apartment')('myrtle', 'Myrtle in muslin'), at('taxi')('myrtle'))
  assert.notEqual(at('apartment')('myrtle'), at('taxi')('myrtle'))
  assert.notEqual(at('wilson')('lady', 'Catherine'), at('reporters')('lady', 'Catherine'))
  assert.equal(at('steps')('guest'), at('riders')('guest', 'Mr. Sloane'))
  assert.equal(at('party')('lady', 'Lucille'), at('singing')('lady', 'At the piano'))
  assert.notEqual(at('party')('lady', 'Lucille'), at('apartment')('lady', 'Mrs. McKee'))
  assert.equal(at('pool')('guest', 'The butler'), at('silent')('guest', 'The new butler'))
  assert.notEqual(at('supper')('guest', 'The butler'), at('pool')('guest', 'The butler'))
  assert.notEqual(at('party')('guest', 'Gatsby’s chauffeur'), at('pool')('guest', 'The chauffeur'))
  assert.equal(at('cellar')('guest'), 'guest', 'anonymous diner still receives stock ensemble kit')
  const father = at('father')
  assert.equal(new Set([undefined, 'Henry without his ulster', 'Henry in shirtsleeves'].map(n => father('henry', n))).size, 3)
})

test('Gatsby · the last memories and Chapter IX newcomers receive their own live portraits', async t => {
  localStage(t)
  const marks: [Visit, Mark[]][] = [
    ['fay', [call('An officer on the Fay porch', 'porch-officer'), call('A young officer on leave', 'leave'),
      call('A guest on the wicker settee', 'settee', 'lady')]],
    ['louisville', [call('A Louisville traveller', 'day-coach', 'lady'), call('A Louisville clerk', 'streetcar')]],
    ['walk', [call('A man at the restaurant door', 'counter'), call('A motorist at the coffee counter', 'passing')]],
    ['reporters', [call('The coroner', 'coroner'), call('Boys at the gate', 'gate-cap'), call('Boys at the gate', 'gate-check')]],
    ['calls', [call('Slagle', 'slagle'), call('The information operator', 'information', 'lady')]],
    ['father', [call('Boys at the gate', 'gate-cap'), call('Boys at the gate', 'gate-check'), ['guest', 'ewing:greenwich', 'Klipspringer']]],
    ['office', [['gatsby', 'jay:major']]],
    ['winter', [call('Woman on the stretcher', 'stretcher', 'lady'),
      ...['one', 'two', 'three', 'four'].map(n => call('Four pallbearers', `bearer-${n}`))]],
  ]
  for (const [visit, calls] of marks) {
    const s = stage(settings.flat().find(v => v.id === visit)!)
    try {
      const actors = calls.map(([role, key, name], i) => ({
        pivot: actor(s, role, i, 0, 0, 'walk', { name, scale: name === 'Boys at the gate' ? .717 : 1 }), key,
      }))
      await s.prepare()
      s.scene.updateMatrixWorld()
      for (const { pivot, key } of actors) {
        const a = actorAt(pivot)!
        assert.equal(a.root.name, 'gatsby:' + key)
        const face = a.root.getObjectByName('Face') as SkinnedMesh
        assert.equal(face.skeleton.bones.length, 54)
        if (key.startsWith('gate-')) assert.equal(pivot.scale.x, .717)
        if (key === 'stretcher:ordinary') {
          const gems = a.root.getObjectByName('Stretcher · cold jewels') as SkinnedMesh
          const joints = gems.geometry.attributes.skinIndex
          const ids = new Set(Array.from({ length: joints.count }, (_, i) => face.skeleton.bones[joints.getX(i)].name))
          assert.deepEqual(ids, new Set(['f41L', 'f41R']))
        }
      }
    } finally { s.dispose() }
  }
})

test('Gatsby · turn costume, transferable frames, lather, hats and cuff links are real fittings', async t => {
  localStage(t)
  const extras: [Visit, Role, string | undefined, string][] = [
    ['meeting', 'lady', 'Lucille', 'Music hall ruff'],
    ['cemetery', 'wolfshiem', 'Owl Eyes', 'Owl spectacles'],
    ['apartment', 'guest', 'Mr. McKee', 'McKee’s lather'],
    ['arrival', 'daisy', undefined, 'Three-cornered lavender hat'],
    ['fuel', 'jordan', undefined, 'Metal cloth · silver'],
    ['cars', 'daisy', undefined, 'Metal cloth · gold'],
    ['cody', 'gatsby', 'Gatsby in yachting clothes', 'Yachting cap'],
    ['cellar', 'wolfshiem', undefined, 'Molar cuff links'],
    ['father', 'henry', undefined, 'Sparse grey chin whiskers'],
  ]
  for (const [id, role, name, item] of extras) {
    const s = stage(settings.flat().find(setting => setting.id === id)!)
    try {
      const pivot = actor(s, role, 0, 0, 0, 'idle', { name })
      for (const enrol of s.company) enrol()
      await s.prepare()
      const rig = actorAt(pivot)!, object = rig.root.getObjectByName(item)
      assert.ok(object, `${id} missing ${item}`)
      if (item === 'Owl spectacles') {
        assert.ok(object instanceof Group)
        assert.equal(object.parent!.name, 'head')
        rig.rightHand.add(object)
        object.position.set(0, 0, 0)
        rig.act('reach', 1)
        assert.equal(object.getWorldPosition(new Vector3()).distanceTo(rig.rightHand.getWorldPosition(new Vector3())), 0)
      } else {
        assert.ok(object instanceof SkinnedMesh && object.geometry.index!.count > 60)
        assert.equal(object.skeleton, (rig.root.getObjectByName('Face') as SkinnedMesh).skeleton)
      }
      if (id === 'meeting') {
        for (const line of [1591.66, 1591.661, 1591.768, 1591.706, 1589]) {
          s.tick(0, line)
          assert.equal(object.visible, line >= 1591.661 && line < 1591.768)
        }
      }
    } finally { s.dispose() }
  }
})
