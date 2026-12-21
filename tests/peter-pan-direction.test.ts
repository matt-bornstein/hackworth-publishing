import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { PointLight, SkinnedMesh, Vector3 } from 'three'
import { looks, speaker, type Role } from '../src/cast/peter-pan'
import { portraitFor } from '../src/cast/portrait'
import { Direction, vec, type Performer } from '../src/volumes/peter-pan/direction'
import { settings, type Beat } from '../src/volumes/peter-pan/story'
import { articulation } from '../src/volumes/peter-pan/voice'
import { dialogue } from '../src/volumes/peter-pan/voice/dialogue'
import { actorAt } from '../src/world/acting'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

function rehearsal(t:TestContext,beat:Beat) {
  localStage(t)
  const v = settings.flat().find(scene=>scene.beat===beat)!
  const s = new Stage({...v, async load() { throw new Error('Unneeded scenery') }})
  const d = new Direction(s,v)
  t.after(()=>s.dispose())
  d.cue(d.start,'Opening mark')
  return d
}

function capture(a:Performer) {
  const mesh = a.part('Face')
  assert.ok(mesh instanceof SkinnedMesh)
  return {
    joints: mesh.skeleton.bones.flatMap(joint=>joint.matrixWorld.toArray()),
    face: [...mesh.morphTargetInfluences!],
    left: a.grip('left').toArray(), right: a.grip('right').toArray(),
  }
}

test('every appearance belongs to a single character and every speaking part has a performer',()=>{
  const identities = new Map<string,string>()
  const registrations = new Set<string>()
  for (const key of Object.keys(looks) as Role[]) {
    const {role,scale} = looks[key]
    const person = speaker(key)
    const name = portraitFor(role).name
    assert.match(role,/^peter-pan:/)
    assert.ok(!registrations.has(role) && scale>0 && Number.isFinite(scale),key)
    registrations.add(role)
    assert.equal(identities.get(person) ?? name,name,`${key} wrongly takes the lines of ${person}`)
    identities.set(person,name)
  }
  assert.equal(registrations.size,114)
  assert.equal(identities.size,63)
  assert.equal(new Set(identities.values()).size,63)
  const spoken = new Set(dialogue.flatMap(chapter=>chapter.flatMap(p=>p.lines.flatMap(line=>line.who))))
  // The flashing star and the Never bird are the only parts without a
  // skinned face. Even a voice imitated from hiding needs an actual mouth.
  assert.deepEqual([...spoken].filter(id=>!identities.has(id)).sort(),['never','star'])
})

test('a direct age change keeps Wendy’s mark but resolves a newly fitted face, eyes, hands and pose',async t=>{
  const d = rehearsal(t,'again')
  const wendy = d.actor('wendyGrown',0,0).look('wendyOld')
  const daughter = d.actor('jane',0,1.3,Math.PI).look('janeGrown')
  const age = d.word(168,'becoming white','Silver in the hair')
  const mother = d.word(168,'common grown-up','Jane takes her place')
  d.follow(wendy)
  const samples:number[] = []
  d.block(p=>{
    samples.push(p)
    if (p>=age) wendy.wear('wendyOld')
    if (p>=mother) daughter.wear('janeGrown')
    wendy.watch(daughter)
  })
  const spot = vec(-.19,1,.43)
  d.contact(()=>wendy.hand('right',spot,1,.17,.12,vec(0,1,0),vec(0,0,1)))
  await d.s.prepare(170000+mother)
  d.s.scene.updateMatrixWorld()
  assert.deepEqual(samples,[mother])
  assert.equal(wendy.root.name,looks.wendyOld.role)
  assert.equal(daughter.root.name,looks.janeGrown.role)
  const then = capture(wendy), hand = wendy.actor.rightHand
  assert.ok(wendy.grip('right').distanceTo(spot)<.005)
  const silver = d.s.focus.y
  assert.ok(silver > wendy.at('eyeL').y)
  const eyeY = daughter.eye.y
  d.s.tick(0,d.v.line)
  assert.equal(wendy.root.name,looks.wendyGrown.role)
  assert.ok(eyeY > daughter.eye.y + .35)
  assert.notEqual(hand,actorAt(wendy.pivot)!.rightHand)
  assert.equal(d.s.focus.anchor,wendy.pivot)
  assert.ok(d.s.focus.y>silver+.05)
  assert.equal(wendy.pivot.children.length,1)
  d.s.tick(3,170000+mother)
  d.s.scene.updateMatrixWorld()
  assert.equal(actorAt(wendy.pivot)!.rightHand,hand)
  assert.equal(d.s.focus.y,silver)
  assert.deepEqual(capture(wendy),then)
})

test('the speaking mouth, stance foot and lifted heel follow the text rather than elapsed time',async t=>{
  const d = rehearsal(t,'stitch')
  const a = d.actor('wendy',0,-1)
  const b = d.actor('peter',0,1.8,Math.PI)
  d.follow(a,b)
  d.cue(31,'Another speaker')
  d.cue(39,'The needle')
  d.block(p=>{
    a.route(p,[30,0,-1,0],[31,0,.6,0])
    a.watch(b)
    b.watch(a)
  })
  await d.s.prepare()
  const mouths = [a,b].map(player=>player.part('Face') as SkinnedMesh)
  const jaw = (i:number)=>mouths[i].morphTargetInfluences![mouths[i].morphTargetDictionary!.speak]
  const last = new Vector3(), step = new Vector3()
  let support = 0, extent = 0, wendy = 0, peter = 0
  for (let i=0;i<200;i++) {
    const p=30+i/100
    d.s.tick(0,30000+p)
    const right=a.at('footR')
    if (i>0 && i<100 && last.distanceTo(right)<.00001 && step.distanceTo(a.at('footL'))>.004) support++
    last.copy(right)
    step.copy(a.at('footL'))
    extent=Math.max(extent,Math.abs(right.y-step.y))
    const j=Number(p>=31)
    const expected=articulation(3,p,j?'peter':'wendy')[0]
    assert.ok(Math.abs(jaw(j)-expected)<1e-6)
    assert.equal(jaw(1-j),0)
    wendy=Math.max(wendy,jaw(0))
    peter=Math.max(peter,jaw(1))
  }
  assert.ok(wendy>.25 && peter>.25)
  assert.ok(support>15,`${support} measured planted frames`)
  assert.ok(extent>.022)
})

test('hand-length flight banks both arms, holds exactly and carries its local light out of the scene',async t=>{
  const d = rehearsal(t,'released')
  const bell = d.actor('tink',0,0)
  d.follow(bell)
  d.cue(72,'Free of the drawer')
  d.cue(80,'Out')
  d.block((p,t)=>{
    bell.place(Math.cos(t),Math.sin(t),t,1.31+.15*Math.sin(4*t),.71,.43)
    bell.fly(1,.35)
    bell.visible=p>=72 && p<80
  })
  await d.s.prepare(30074.18)
  const key = d.s.scene.getObjectByName('Tinker Bell · living light')
  assert.ok(key instanceof PointLight && key.intensity>0)
  assert.ok(key.position.distanceTo(bell.at('chest'))<.03)
  d.s.scene.updateMatrixWorld()
  const held=capture(bell)
  d.s.tick(3,30074.18)
  d.s.scene.updateMatrixWorld()
  assert.deepEqual(capture(bell),held)
  d.s.tick(0,30080.21)
  assert.equal(key.intensity,0)
  d.s.tick(0,30074.18)
  d.s.scene.updateMatrixWorld()
  assert.deepEqual(capture(bell),held)
})
