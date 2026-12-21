import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { Mesh, Raycaster, SkinnedMesh, type Object3D, type Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { point, vec } from '../src/volumes/peter-pan/direction'
import { trees } from '../src/volumes/peter-pan/forest'
import { settings } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
import { buildStage } from '../src/world/production'
import type { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const book = volumes.find(v=>v.id==='peter-pan')!.book
const boys = ['curly','nibs','tootles','slightly','twin1','twin2','john','michael']
const hands = ['leftHand','rightHand']
const { abs } = Math
function get(parent: Object3D, name: string) {
  const item = parent.getObjectByName(name)
  assert.ok(item,`Missing ${name} on ${parent.name}`)
  return item
}
function near(a: Vector3,b: Vector3,mm: number,label: string) {
  const gap = a.distanceTo(b)*1000
  assert.ok(gap<mm,`${label}: ${gap.toFixed(2)} mm apart, limit ${mm} mm`)
}

function marks(s: Stage, chapter: number) {
  const company = s.live.children.filter(o=>o.userData.person)
  const player = (name: string) => {
    const a = company.find(o=>o.userData.person===name)
    assert.ok(a,`${s.id}: ${name}`)
    return a
  }
  const part = (name: string) => get(s.live,name)
  const joint = (name:string,bone:string,x=0,y=0,z=0) => point(get(player(name),bone),x,y,z)
  const word = (n:number,phrase:string) => at(chapter,n,phrase)
  const seek = (p:number,dt=0) => {
    s.tick(dt,10000*chapter+p)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.anchor.visible && s.focus.label,`${s.id} ${p} lost its guide`)
  }
  const frame = () => {
    s.scene.updateMatrixWorld()
    const state = [...point(s.focus.anchor).toArray(),...s.walls.flat(),s.exposure]
    for (const a of company) if (a.visible) {
      const face = get(a,'Face')
      assert.ok(face instanceof SkinnedMesh)
      state.push(...a.matrixWorld.elements,...face.morphTargetInfluences!)
      for (const bone of face.skeleton.bones) state.push(...bone.matrixWorld.elements)
    }
    for (const o of s.live.children) {
      if (o.userData.species || /^(Hemp|John’s extra|Signal beater|The rich damp cake|Wendy’s little house|Cloak on|Hat of|Dagger at)/.test(o.name)) {
        if (o.visible) state.push(...o.matrixWorld.elements)
      }
    }
    assert.ok(state.every(Number.isFinite))
    return state
  }
  return {s,company,player,part,joint,word,seek,frame}
}
type Marks = ReturnType<typeof marks>

// The first sample is *inside* the event. Compare bone transforms,
// expressions, guides and collisions on a direct jump, forward playback,
// a reverse seek and the three-second hold.
async function take(t: TestContext, chapter: number, direct: number, check: (m: Marks)=>void) {
  localStage(t)
  const cuts = settings[chapter-1]
  const index = cuts.findIndex(v=>v.start<=direct && direct<v.end)
  const v = cuts[index], visit = book.settings[chapter-1][index]
  const s = await buildStage(visit,chapter*10000+direct)
  try {
    const m = marks(s,chapter)
    const start = m.frame()
    const same = () => {
      const now = m.frame()
      assert.equal(now.length,start.length,`${s.id}: different company or footprint`)
      const changed = start.findIndex((value,i)=>abs(value-now[i])>1e-6)
      assert.equal(changed,-1,`${s.id} sample ${direct}: #${changed} ${start[changed]} vs ${now[changed]}`)
    }
    m.seek(v.start)
    m.seek(direct-.0001)
    m.seek(direct)
    same()
    m.seek(v.end-.0001)
    m.seek(direct+.001)
    m.seek(direct)
    same()
    m.seek(direct,3)
    same()
    check(m)
  } finally { s.dispose() }
}

test('VII · three different measures; both ends meet the real hollow and John’s sleeve folds down', t=>
  take(t,7,at(7,1,'your tree fitted'),({part,joint,seek,word,player})=>{
    const tape = part('Peter’s measuring line')
    const end = (i:number) => point(get(tape,i ? 'last end' : 'first end'))
    for (const [i,hand] of ['rightHand','leftHand'].entries()) {
      near(joint('peter',hand),end(i),.01,hand)
      assert.ok(abs(end(i).x-trees.michael.x)>=trees.michael.radius-.014)
      assert.ok(abs(end(i).z-trees.michael.z+.388)<.03)
    }
    for (const [who,p] of [['wendy',word(1,'measure')],['john',word(2,'Peter measures')],
      ['michael',(word(1,'a tree apiece')+word(1,'ignorance'))*.5+.03*(word(1,'ignorance')-word(1,'a tree apiece'))]] as const) {
      seek(p)
      near(joint(who,'armL',.036,.024,.081),end(0),12,`${who} shoulder`)
    }
    seek(word(1,'down you went')+.033)
    assert.ok(!player('curly').visible && player('curly').position.y < -1.97)
    seek(3)
    for (const id of ['wendy','michael'] as const) {
      near(point(player(id)),vec(trees[id].x,0,trees[id].z),.01,id)
    }
    const cuff = part('John’s extra turn of sleeve')
    const before = cuff.scale.x
    seek(word(3,'altered'))
    assert.ok(!player('wendy').visible && !player('michael').visible && cuff.scale.x<before)
    near(joint('peter','rightHand'),point(cuff,0,-.046,-.065),14,'alteration')
  }))

test('VII · the sides really reverse; the rescue is hand to wrist over the opening',t=>
  take(t,7,at(7,17,'pulled'),({player,word,seek,joint})=>{
    const left = ['peter','tootles','nibs','curly','twin1','twin2','slightly']
    for (const [cue,sign] of [['Gulch',-1],['all went again',1]] as const) {
      seek(word(16,cue))
      assert.ok(left.every(id=>sign*player(id).position.x>0))
      assert.ok(sign*player('lily').position.x<0)
    }
    for (const [id,mate,delay] of [['leanWolf','scout',0],['sentinel','panther',.024]] as const) {
      const pull = word(17,'pulled')+delay
      const pop = word(17,'like corks')+(delay ? .031 : 0)
      seek(pull)
      assert.ok(player(id).position.y<-.61)
      for (const p of [pull,(pull+pop)/2,pop]) {
        seek(p)
        near(joint(id,'handL',0,.024,.017),joint(mate,'rightHand'),8,`${id} left wrist at ${p}`)
        near(joint(id,'handR',0,.024,.017),joint(mate,'leftHand'),8,`${id} right wrist at ${p}`)
      }
      seek(pop+.032)
      assert.ok(player(id).position.y>.12)
    }
  }))

test('VII · one cake is caught twice, hardens and stops the captain’s boot',t=>
  take(t,7,at(7,18,'snatched'),({part,joint,seek,word})=>{
    const cake = part('The rich damp cake')
    const sugar = get(cake,'Hand-crushed green sugar')
    assert.ok(sugar instanceof Mesh)
    const fresh = sugar.material.roughness
    for (const [who,phrase,x] of [['tootles','one cunning',-.147],['michael','snatched',.145]] as const) {
      seek(word(18,phrase))
      const hand = joint(who,'rightHand')
      near(hand,point(cake,x,-.036,who==='tootles' ? .084 : -.092),18,who)
      assert.ok(joint('wendy','leftHand').distanceTo(point(cake))<.211,'Wendy’s interception')
    }
    seek(word(18,'fell over'))
    assert.ok(cake.scale.y<.8 && sugar.material.roughness>fresh+.4)
    const toe = joint('hook','footR',0,-.041,.158)
    assert.ok(abs(toe.x-point(cake).x-.17)<.002 && toe.y<.163)
    seek(word(18,'dark'))
    assert.ok(joint('hook','head').y<.41)
    seek(word(18,'cake'))
    assert.equal(sugar.material.roughness,fresh)
  }))

test('X · two kinds of greeting; the watch bows, then meets the boys as equals',t=>
  take(t,10,at(10,1,'made the redskins their friends'),({joint,word,seek})=>{
    near(joint('peter','rightHand'),joint('lily','rightHand'),34,'Peter and Lily')
    const before = joint('panther','head').y
    seek(word(2,'prostrating'))
    assert.ok(joint('panther','head').y<before-.36)
    seek(word(6,'How-do'))
    near(joint('panther','rightHand'),joint('tootles','rightHand'),38,'informal greeting')
  }))

test('XII · the stockade is the imagined plan only; the scouts climb and Hook does not',t=>
  take(t,12,at(12,2,'treading on twigs'),({s,part,joint,word,seek,player})=>{
    const wall = part('The stockade Hook never made')
    const camp = part('Camp · dry branch 1'), branch = part('Landing · dry branch 1')
    assert.ok(wall.visible && joint('sailor','footR').y>1.63)
    assert.ok(camp.visible && !branch.visible)
    near(joint('sailor','footR',0,-.056,.14),point(camp,0,.019,0),7,'sentry’s foot')
    seek(word(4,'dry stick'))
    assert.ok(!wall.visible && player('hook').position.y<.02)
    assert.ok(!camp.visible && branch.visible)
    const before = point(branch)
    near(joint('sailor','footR',0,-.056,.14),point(branch,0,.019,0),7,'toe to stick')
    seek(word(4,'dry stick')+.005)
    assert.ok(point(branch).y>before.y+.055)
    seek(word(4,'no choice'))
    assert.ok(player('panther').position.y>1.6 && player('scout').position.y<.31)
    assert.equal(s.focus.line,120004)
  }))

test('XII · a dozen at watch, parry on the steel and a passage out',t=>
  take(t,12,at(12,7,'tomahawk'),({s,company,joint,word,seek,player})=>{
    const axes = s.live.children.filter(a=>a.name==='Island axe')
    const swords = s.live.children.filter(a=>a.name==='cutlass')
    const axe = axes.find(o=>point(o).distanceTo(joint('panther','rightHand'))<.001)!
    const blade = swords.find(o=>point(o).distanceTo(joint('turley','rightHand'))<.001)!
    assert.ok(axe && blade)
    near(point(get(axe,'bit')),point(get(blade,'tip')),19,'the counterstroke')
    seek(6)
    assert.equal(company.filter(a=>a.visible && /^(guard\d?|panther|leanWolf|scout|sentinel)$/.test(a.userData.person)).length,12)
    seek(word(7,'small remnant'))
    assert.ok(player('lily').position.x>3.5 && player('panther').position.x>3.5)
    assert.ok(joint('leanWolf','head').y<.41 && joint('alf','head').y<.41)
    seek(8.9)
    assert.ok(!player('turley').visible && !player('lily').visible)
  }))

test('XII · the thought that sets the claw twitching gives way to the search for a narrow man',t=>
  take(t,12,at(12,12,'iron claw twitch'),({player,word,seek,joint})=>{
    const iron = joint('hook','Hook point')
    assert.ok(player('peter').visible)
    seek(word(12,'iron claw twitch')-.026)
    assert.ok(joint('hook','Hook point').distanceTo(iron)>.18)
    const before = player('noodler').position.x
    seek(word(13,'poles'))
    assert.ok(!player('peter').visible && player('noodler').position.x<before-1.5)
  }))

test('XII · two physical strikes only; the silent order opens a two-yard line',t=>
  take(t,12,at(12,19,'instrument'),({part,joint,word,seek,player})=>{
    const skin = part('Striking surface'), head = part('felt'), stick = part('Signal beater')
    const gap = ()=>point(head).y-.034-point(skin).y
    const one = word(19,'beat'), two = word(19,'instrument')
    for (const p of [one,two,one]) {
      seek(p)
      near(point(stick),joint('smee','rightHand'),.1,'beater in the right hand')
      assert.ok(abs(gap())<.003,`head to skin: ${gap()*1000} mm`)
      assert.ok(point(head).distanceTo(point(skin))<.11)
    }
    for (const p of [19,(one+two)/2,word(19,'stopped')]) {
      seek(p)
      assert.ok(gap()>.18,'beater failed to rebound')
    }
    seek(21.999)
    const order = ['smee','starkey','bill','noodler','giant']
    assert.equal(player('starkey').getObjectByName('Tarpaulin'),undefined)
    for (const [i,id] of order.slice(1).entries()) {
      assert.ok(abs(point(player(id)).distanceTo(point(player(order[i])))-1.8288)<.002)
    }
  }))

test('XIII · Curly meets two real grips in order; seven further departures, Wendy last',t=>
  take(t,13,at(13,1,'Bill Jukes'),({player,joint,seek,word,part})=>{
    const events = [['arms of Cecco','cecco'],['Smee','smee'],['Starkey','starkey'],
      ['Bill Jukes','bill'],['Noodler','noodler']]
    for (const [i,[phrase,id]] of events.entries()) {
      const p = word(1,phrase)
      seek(p)
      for (const [k,hand] of hands.entries()) {
        const coat = !i ? joint('curly','waist',k ? -.15 : .15,0,-.04) : k ?
          joint('curly','hips',.121,-.054,-.063) : joint('curly','chest',.113,.024,-.064)
        near(joint(id,hand),coat,14,`${id} ${hand}`)
      }
      const at = joint('curly','waist')
      for (const dt of [-.00001,.00001]) {
        seek(p+dt)
        near(joint('curly','waist'),at,4,`${id} continuity`)
      }
    }
    seek(word(1,'feet of'))
    assert.ok(joint('curly','waist').distanceTo(joint('giant','footR'))<.72)
    let together = 0
    for (let p=1.692;p<1.958;p+=.004) {
      seek(p)
      together = Math.max(together,boys.filter(id=>joint(id,'waist').y>1.58).length)
    }
    assert.ok(together>=3,`only ${together} aloft`)
    seek(1.997)
    assert.ok(!player('wendy').visible && boys.every(id=>player(id).visible))
    seek(word(2,'hat to her'))
    assert.ok(!part('Hook hat').visible && part('Formal salute · loose hat').visible)
    near(point(get(part('Formal salute · loose hat'),'brim')),joint('hook','leftHand'),14,'brim')
    seek(word(2,'escorted'))
    near(joint('wendy','rightHand'),joint('hook','twistL',.028,0,.037),13,'the offered arm')
  }))

test('XIII · the short ends, the nine passengers and four loaded shoulders in the bog',t=>
  take(t,13,at(13,6,'jet of smoke'),({s,word,part,seek,joint,player})=>{
    const rope = s.live.children.filter(o=>o.name.startsWith('Hemp · '))
    assert.equal(rope.length,9)
    seek(4)
    for (const piece of rope) {
      const length = point(get(piece,'first end')).distanceTo(point(get(piece,'last end')))
      assert.ok(abs(length-1.475)<.001)
    }
    seek(word(4,'no tags'))
    const short = part('Hemp · slightly')
    assert.ok(point(get(short,'first end')).distanceTo(point(get(short,'last end')))>.21)
    near(joint('giant','rightHand'),point(get(short,'first end')),21,'short end')
    near(joint('giant','leftHand'),point(get(short,'last end')),21,'other short end')
    seek(word(4,'whittled'))
    assert.ok(point(player('slightly')).distanceTo(vec(trees.slightly.x,0,trees.slightly.z))<1.05)
    assert.ok(!short.visible && part('Whittling knife').visible)
    const h = part('Wendy’s little house'), door = part('Wendy’s door · inward swing')
    const smoke = part('A brave jet · the Sunday chimney')
    const poles: Object3D[] = []
    h.traverse(o=>{ if(o.name==='Shoulder · bottom of stave') poles.push(o) })
    assert.equal(poles.length,4)
    seek(word(6,'flung into it'))
    assert.ok(door.rotation.y>1.36 && !smoke.visible)
    const wall = s.walls.map(a=>[...a])
    for (const p of [word(6,'shoulders'),6.72,6.818,word(6,'jet of smoke'),6.73]) {
      seek(p)
      assert.ok(abs(door.rotation.y)<.001 && h.position.y>1.37)
      for (const [i,id] of ['cecco','mullins','bill','teynte'].entries()) {
        const underside = point(poles[i])
        const shoulder = joint(id,i<2 ? 'armL' : 'armR')
        // The local Y of the upper arm swings as the hand reaches up.
        // Probe the actual skinned cloth above the joint, at the point
        // of support, not a point rotating with the humerus.
        near(underside,shoulder.setY(underside.y),1,`${id} under stave`)
        const coat = get(player(id),'Fabric')
        const ray = new Raycaster(underside.clone().add(vec(0,.18,0)),vec(0,-1,0),0,.4)
        const hit = ray.intersectObject(coat,false)[0]
        assert.ok(hit,`${id}: missing sleeve`)
        near(hit.point,underside,4,`${id} sleeve contact at ${p}`)
        const pin = get(poles[i].parent!,'Hand · centre of stave')
        near(point(pin,-.14),joint(id,i<2 ? 'leftHand' : 'rightHand'),3,`${id} holding stave`)
      }
      for (const id of [...boys,'wendy']) {
        const waist = h.worldToLocal(joint(id,'waist'))
        assert.ok(abs(waist.x)<1.02 && abs(waist.z)<.74 && abs(waist.y-.31)<.001,id)
      }
      assert.equal(smoke.visible,p>6.9)
      if (smoke.visible) assert.ok(point(smoke).x< -10 && point(smoke).y>4)
    }
    assert.notDeepEqual(s.walls,wall)
    seek(4)
    assert.ok(!smoke.visible && short.visible && h.position.length()<.001)
  }))

test('XIII · Hook spans the real jambs, abandons two clothes and descends on the bore axis',t=>
  take(t,13,at(13,9,'wipe his brow'),({s,part,player,word,seek,joint})=>{
    const hat = part('Hat of ill omen'), coat = part('Cloak on the sward')
    const hole = trees.slightly
    assert.ok(hat.visible && coat.visible)
    const fixed: Mesh[] = []
    s.fixed.traverseVisible(o=>{if (o instanceof Mesh) fixed.push(o)})
    seek(word(8,'make sure'))
    for (const [bone,k] of [['leftHand',-1],['Hook point',1]] as const) {
      const hand = joint('hook',bone)
      const hit = new Raycaster(vec(hand.x,hand.y,hole.z),vec(0,0,k),0,.72).intersectObjects(fixed,false)[0]
      assert.ok(hit,'no solid cheek at the measuring hand')
      near(hand,hit.point,21,bone)
    }
    assert.ok(!hat.visible && !coat.visible)
    seek(word(8,'sward'))
    assert.ok(hat.visible && hat.position.y<.06 && !coat.visible)
    seek(word(9,'wipe his brow'))
    assert.ok(abs(player('hook').position.x-hole.x)<.01)
    assert.ok(joint('hook','leftHand').distanceTo(joint('hook','eyeL'))<.168)
    seek(9.998)
    assert.ok(!player('hook').visible && player('hook').position.y< -2)
    assert.ok(point(s.focus.anchor).y>0 && hat.visible && coat.visible)
  }))

test('XIII · a low crawl, a silent passing and the pad of one finger on the lip',t=>
  take(t,13,at(13,70,'one finger'),({s,player,part,joint,word,seek})=>{
    const nail = get(player('peter'),'f23L').position.clone().multiplyScalar(.71)
    near(joint('peter','f23L',nail.x,nail.y,nail.z),joint('peter','lips',.007,0,.012),8,'finger to lip')
    near(point(part('Dagger at the ready')),joint('peter','rightHand'),.1,'dagger')
    seek(word(70,'like a snake'))
    assert.ok(joint('peter','waist').y<.255)
    const beast = s.live.children.find(a=>a.userData.species==='crocodile')!
    seek(word(68,'not a sound'))
    assert.ok(beast.visible && get(beast,'barrel').rotation.z===0)
    seek(word(67,'her handkerchief'))
    assert.ok(player('wendy').visible && part('handkerchief').visible)
    seek(word(67,'morning was needed'))
    assert.ok(!player('wendy').visible && !part('handkerchief').visible)
  }))

test('XV · Peter supplies the clicks, the animal follows and his mouth clears the water',t=>
  take(t,15,at(15,3,'swam'),({s,player,word,seek,joint})=>{
    const beast = s.live.children.find(a=>a.userData.species==='crocodile')!
    const face = get(player('peter'),'Face') as SkinnedMesh
    const activity = ()=>face.morphTargetInfluences![face.morphTargetDictionary!.speak]
    const start = word(2,'decided to tick')
    const second = 1/(phase(15,3)-phase(15,2))
    seek(start+.029*second)
    const pulse = activity()
    seek(start+.29*second)
    assert.ok(pulse>activity()+.2)
    seek(start+.53*second)
    assert.ok(activity()>.19)
    for (const p of [word(3,'swam'),word(3,'without knowing'),3.985]) {
      seek(p)
      assert.ok(joint('peter','lips').y>-.15 && joint('peter','waist').y<-.15)
      assert.ok(beast.visible && beast.position.x<player('peter').position.x-3)
      assert.ok(abs(get(beast,'barrel').rotation.z)<.001)
    }
    seek(word(3,'encountering the water'))
    assert.ok(abs(player('peter').position.x-6)<.079)
  }))
