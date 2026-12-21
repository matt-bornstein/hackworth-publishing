import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Box3, Group, Mesh, SkinnedMesh, type Object3D, Raycaster, SpotLight, Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { settings } from '../src/volumes/peter-pan/story'
import { nest } from '../src/volumes/peter-pan/tides/nest'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import { Stage } from '../src/world/stage'
import { checkCastPath, checkLighting } from './lighting'
import { checkEntrance, localStage } from './stage-environment'

const production = volumes.find(v=>v.id==='peter-pan')!.book.settings.flat()

function inspect(stage: Stage, chapter: number) {
  function get(name: string, parent: Object3D = stage.live) {
    const obj = parent.getObjectByName(name)
    assert.ok(obj,`${stage.id}: missing ${name}`)
    return obj
  }
  function player(who: string) {
    const g = stage.live.children.find(o=>o.userData.person===who)
    assert.ok(g instanceof Group,who)
    const actor = () => actorAt(g)!
    const at = (part: string,x=0,y=0,z=0) => point(get(part,actor().root),x,y,z)
    const hand = (side: 'left'|'right') => point(actor()[`${side}Hand`])
    return { g,at,hand }
  }
  function seek(p: number) {
    stage.tick(.51,chapter*10000+p)
    stage.scene.updateMatrixWorld()
  }
  function measure(...names: string[]) {
    const values = new Map<string,number[]>()
    values.set('footprints',stage.walls.flat())
    for (const name of names) {
      const node = get(name)
      values.set(name,[Number(node.visible), ...node.matrixWorld.elements])
    }
    stage.live.traverseVisible(node=>{
      if (node instanceof SkinnedMesh && node.name==='Face') {
        const role = `${node.parent!.name} #${node.id}`
        for (const bone of node.skeleton.bones) values.set(`${role} ${bone.name}`,nodeMatrix(bone))
        values.set(`${role} expression`,node.morphTargetInfluences!.slice())
      }
    })
    for (const [key,valuesAt] of values) assert.ok(valuesAt.every(Number.isFinite),key)
    return values
  }
  function nodeMatrix(o: Object3D) { return o.matrixWorld.elements.slice() }
  return { get,player,seek,measure }
}

type Marks = ReturnType<typeof inspect>
const mm = (a: Vector3,b: Vector3) => a.distanceTo(b)*1000
const xyz = (p: Vector3) => p.toArray().map(v=>v.toFixed(3)).join(',')

function near(a: Vector3, b: Vector3, tolerance: number) {
  assert.ok(mm(a,b)<tolerance,`${mm(a,b).toFixed(2)} mm gap (${tolerance} allowed): ${xyz(a)} to ${xyz(b)}`)
}

test('Barrie · waterline, shell clearance and the nested rushes',t=>{
  localStage(t)
  const s = new Stage(production.find(v=>v.id==='peter-pan-9-18')!)
  t.after(()=>s.dispose())
  const {root,eggs,bundles} = nest(s)
  s.scene.updateMatrixWorld()
  assert.equal(root.parent,s.live)
  const size = new Box3().setFromObject(root,true)
  assert.ok(size.min.y<-.05 && size.max.y>.16)
  assert.ok(size.max.x>.38 && size.max.x<.43 && size.max.z>.45 && size.max.z<.52)
  const parts: Mesh[] = []
  for (const bundle of bundles) bundle.traverse(node=>{
    if (!(node instanceof Mesh)) return
    parts.push(node)
    assert.ok(node.castShadow && node.receiveShadow)
    const {normal,position,uv} = node.geometry.attributes
    const v = new Vector3()
    for (let i=0;i<normal.count;i++) {
      if (!(v.fromBufferAttribute(normal,i).lengthSq()>.97 && Number.isFinite(uv.getX(i)+uv.getY(i)) &&
        v.fromBufferAttribute(position,i).lengthSq()<.38)) assert.fail(`${bundle.name} vertex ${i}`)
    }
  })
  for (const egg of eggs) {
    const shell = new Box3().setFromObject(egg,true)
    near(shell.getSize(new Vector3()),vec(.079,.104,.079),2)
    const hit = new Raycaster(point(egg),vec(0,-1,0),.01,.2).intersectObjects(parts,false)[0]
    assert.ok(hit)
    assert.ok(Math.abs(hit.point.y-shell.min.y)<.003)
  }
  assert.ok(!new Box3().setFromObject(eggs[0],true).intersectsBox(new Box3().setFromObject(eggs[1],true)))
})

function study({get,player,seek}: Marks, beat: string, d: Direction) {
  const peter = player('peter')
  if (beat==='leaf') {
    const root = get('Never bird · rush nest'), bird = get('never')
    const egg = get('Never bird · egg 1')
    seek(19.11)
    near(point(root),vec(6.2,2.6,-1.35),.01)
    const carried = root.worldToLocal(point(egg))
    seek(19.152)
    assert.ok(root.position.y>0 && root.position.y<2.52)
    seek(19.196)
    assert.ok(root.position.y<-.33)
    near(point(bird),point(root,0,.12),.01)
    near(root.worldToLocal(point(egg)),carried,.001)
    const lobe = get('Leaf · port lobe')
    seek(19.62)
    const bed = point(player('wendy').g)
    assert.ok(get('Tink · the great floating leaf').visible)
    seek(19.674)
    assert.ok(Math.abs(lobe.rotation.z)>.85)
    seek(19.735)
    assert.ok(player('wendy').at('head').distanceTo(bed)>1.2)
    const tool = get('The challenge · arrow'), line = get('The challenge · line in the sand')
    assert.ok(line instanceof Mesh)
    const start = d.at(19,'drew a circle'), finish = d.at(19,'arrow')
    let drawn = -1
    for (let i=0;i<=20;i++) {
      seek(start+(finish-start)*i/20)
      const tip = point(get('tip',tool)), scored: number = line.geometry.drawRange.count
      assert.ok(scored>drawn)
      drawn = scored
      near(peter.hand('right'),point(tool),.001)
      assert.ok(Math.abs(tip.y-d.s.heightAt(tip.x,tip.z))<.014,xyz(tip))
      assert.ok(Math.abs(Math.hypot(tip.x-.59,tip.z-.52)-.462)<.012)
    }
    assert.equal(drawn,line.geometry.index!.count)
    seek(19.94)
    for (const who of ['john','michael','wendy','tootles','curly','nibs','slightly','twin1','twin2'])
      assert.ok(player(who).at('hips').y>2.5)
    const coin = get('The toss · ship and waves')
    const toss = d.at(20,'toss')
    seek(toss)
    near(point(coin),point(get('jaw',get('gull'))),.01)
    seek((toss+21)/2)
    const high = point(coin).y
    assert.ok(high>.8)
    seek(20.966)
    assert.ok(point(coin).y<high && point(coin).y>.5)
    seek(21.92)
    assert.ok(point(coin).y<.017)
    seek(19.1)
    assert.ok(!coin.visible && !tool.visible)
  }
  if (beat==='skirmish') {
    const john = player('john'), starkey = player('starkey')
    const rail = get('Jolly Roger · pulling boat')
    const sword = get('Starkey · cutlass'), hat = get('Starkey · tarpaulin')
    // The seated brim must not slide back into his forehead as the
    // skinned costume piece gives way to the prop, in either direction.
    for (const p of [120.999999,121,120.999999,121]) {
      seek(p)
      assert.equal(hat.visible,p>=121)
      assert.equal(!!starkey.g.getObjectByName('Tarpaulin')?.visible,p<121)
      if (hat.visible) near(point(hat),starkey.at('head',0,.087,-.006),.01)
    }
    seek(123.7)
    near(point(hat),vec(.52,.98,-.6),.01)
    assert.equal(starkey.g.getObjectByName('Tarpaulin'),undefined)
    seek(126.165)
    // Probe the actual inner edge of the gunwale below each hand.
    const rails: Mesh[] = []
    rail.traverseVisible(o=>{ if (o instanceof Mesh) rails.push(o) })
    for (const hand of ['left','right'] as const) {
      const grip = john.hand(hand)
      const probe = new Raycaster(grip.clone().add(vec(0,.089,0)),vec(0,-1,0),.001,.15)
      const hit = probe.intersectObjects(rails,false)[0]
      assert.ok(hit)
      near(grip,hit.point,35)
    }
    for (const p of [126.4,126.48,126.58,126.621]) {
      seek(p)
      near(john.hand('left'),point(sword),1)
      near(starkey.hand('right'),point(sword),1)
    }
    seek(126.672)
    near(john.hand('left'),point(sword),1)
    assert.ok(mm(starkey.hand('right'),point(sword))>120)
    seek(127.399)
    const tip = (blade: string) => point(get('tip',get(blade)))
    near(tip('Michael Darling · short sword'),tip('Nibs · short sword'),3)
    seek(127.562)
    near(tip('Smee · Johnny Corkscrew'),player('tootles').at('chest',-.108,-.011,.126),12)
    seek(127.704)
    near(tip('Curly · short sword'),player('smee').at('armL',.01,-.091,.041),12)
    assert.ok(!sword.visible)
    seek(126.41)
    assert.ok(sword.visible)
    near(starkey.hand('right'),point(sword),1)
  }
  if (beat==='fairness') {
    const hook = player('hook')
    const knife = get('Hook · knife at the belt')
    const lantern = get('Starkey · storm lantern')
    const beam = get('beam',lantern)
    assert.ok(beam instanceof SpotLight)
    // Jump out of a toppled, extinguished state into the middle of the
    // fall. The rising flame and the light axis must return immediately,
    // not one sample after the cage.
    const roll = (136+d.at(136,'in the water'))/2
    seek(roll)
    const source = point(beam), aim = point(beam.target)
    assert.ok(lantern.visible && beam.intensity>0 && Math.abs(lantern.rotation.z)>1)
    seek(136.9)
    assert.ok(!lantern.visible && beam.intensity===0)
    seek(roll)
    near(point(beam),source,.001)
    near(point(beam.target),aim,.001)
    seek(131.38)
    assert.ok(peter.g.position.x>3 && hook.g.position.x< -3)
    seek(131.777)
    near(peter.hand('right'),hook.at('handL').lerp(hook.at('elbowL'),.27),16)
    seek(131.967)
    const faces = mm(peter.at('lips'),hook.at('lips'))
    assert.ok(faces>70 && faces<99)
    seek(d.at(132,'snatched'))
    near(point(knife),hook.at('waist',-.196,-.042,.074),.01)
    near(peter.hand('left'),point(knife),5)
    seek(132.72)
    near(point(knife),peter.hand('left'),.01)
    assert.ok(knife.position.y>1.13)
    seek(132.99)
    near(peter.hand('right'),hook.hand('left'),33)
    assert.ok(mm(peter.hand('right'),hook.at('lips'))>210)
    seek(133.75)
    near(peter.hand('right'),hook.at('lips'),31)
    for (const word of ['Twice','clawed']) {
      seek(d.at(135,word))
      near(peter.at('armL',.048,-.083,.027),hook.at('Hook point'),3)
    }
    seek(136.234)
    const croc = get('crocodile')
    assert.ok(croc.visible && croc.position.x>hook.g.position.x)
    for (const p of [136.607,136.691,136.767,136.873]) {
      seek(p)
      for (const [who,name] of [['john','Bow'],['nibs','Stroke']]) {
        const oar = player(who)
        for (const k of ['left','right'] as const) near(oar.hand(k),point(get(`${name} · ${k} grip`)),9)
      }
    }
    seek(131.7)
    assert.equal(croc.visible,false)
    near(point(knife),hook.at('waist',-.196,-.042,.074),.01)
  }
  if (beat==='tide') {
    const w = player('wendy'), m = player('mermaid')
    const water = get('Lagoon · flood over Marooners’ Rock')
    seek(137)
    const ebb = water.position.y
    for (const p of [137,139.32,139.442,140.61,140.74,140.817]) {
      seek(p)
      near(peter.hand('left'),w.at('armL',.01,-.034,.002),9)
    }
    seek(140.229)
    const feet = w.at('footL')
    for (const p of [140.23,140.46,140.61]) {
      seek(p)
      near(w.at('footL',0,.026),m.hand('right'),1)
      near(w.at('footR',0,.026),m.hand('left'),1)
    }
    assert.ok(w.at('footL').x>feet.x+.73)
    seek(140.838)
    assert.ok(w.at('footL').x<feet.x)
    seek(153.92)
    assert.ok(!m.g.visible && water.position.y>ebb+.3)
    seek(140.229)
    near(w.at('footL'),feet,.01)
  }
  if (beat==='kite') {
    const w = player('wendy'), flax = get('Kite · flax tail')
    const tail = get('last end',flax), head = get('first end',flax)
    const knot = get('Wendy · the knot')
    seek(154.81)
    near(point(tail),peter.at('head',-.099,.021,.102),.01)
    seek(156.57)
    near(point(tail),peter.hand('right'),.01)
    for (const p of [161.3,161.55]) {
      seek(p)
      near(w.hand('left'),peter.at('armR',0,.036),3)
      near(peter.hand('left'),w.at('armR',0,-.064),3)
    }
    for (const p of [161.31,161.62,161.731,161.826]) {
      seek(p)
      near(point(tail),w.at('waist',.22,.063),.01)
      near(point(knot),point(tail),.01)
      near(point(head),point(get('Kite · tail toggle')),.01)
      assert.ok(point(head).y>point(tail).y+1.25)
      if (p>161.7) assert.ok(Math.abs(mm(point(head),point(tail))-3040)<.1)
    }
    assert.ok(w.g.position.x< -20 && w.g.position.y>7)
    seek(161.96)
    assert.ok(!w.g.visible && !get('Michael’s kite').visible)
    seek(157.1)
    assert.ok(w.g.visible && !knot.visible)
    near(point(tail),peter.hand('right'),.01)
  }
  if (beat==='alone') {
    const singers = ['mermaid','mermaid2','mermaid3'].map(who=>player(who).g)
    seek(162.08)
    assert.ok(singers.every(g=>!g.visible))
    seek(162.92)
    assert.ok(singers.every(g=>g.visible))
    const head = peter.at('head')
    seek(163.8)
    assert.ok(peter.at('head').y>head.y+.21)
    near(peter.hand('right'),peter.at('chest',.063,.093,.15),18)
  }
  if (beat==='paper') {
    const bird = get('never'), boat = get('Never bird · rush nest')
    seek(1.32)
    assert.ok(!player('mermaid').g.visible && player('mermaid2').g.visible)
    seek(1.56)
    assert.ok(!player('mermaid2').g.visible && player('mermaid3').g.visible)
    seek(1.81)
    assert.ok(!player('mermaid3').g.visible)
    seek(2.75)
    const offing = boat.position.x
    seek(d.at(3,'clapping'))
    near(peter.hand('left'),peter.hand('right'),37)
    seek(4.502)
    assert.ok(boat.position.x<offing-4)
    near(point(bird),point(boat,0,.12),.01)
  }
  if (beat==='quack') {
    const bird = get('never')
    const jaw = get('jaw',bird)
    // Local motion of the cargo socket, not a moving head, marks speech.
    seek(7.06)
    const quiet = jaw.position.clone()
    const change = (p: number) => { seek(p); return mm(quiet,jaw.position) }
    assert.ok(Math.max(...Array.from({length:34},(_,i)=>change(6.016+i*.004)))>1)
    assert.ok(change(10.24)<.01)
    assert.ok(Math.max(...Array.from({length:15},(_,i)=>change(16.01+i*.054)))>1)
    assert.ok(change(17.33)<.01)
  }
  if (beat==='eggs') {
    const hat = get('Starkey · tarpaulin'), boat = get('Never bird · rush nest')
    const a = get('Never bird · egg 1'), b = get('Never bird · egg 2')
    const mother = get('never')
    seek(18.16)
    near(point(mother),point(boat,0,.12),.01)
    assert.ok(boat.position.x>3)
    seek(19.35)
    assert.ok(point(mother).y>1.5 && boat.position.x<1.1)
    near(peter.hand('left'),point(boat,-.136,.153,.38),12)
    seek(20.16)
    assert.equal(a.parent,boat)
    assert.equal(b.parent,boat)
    const before = point(a)
    for (const p of [20.231,20.25,20.31,21.3,21.676]) {
      seek(p)
      near(point(a),peter.hand('left'),32)
      near(point(b),peter.hand('right'),32)
      assert.ok(mm(point(a),point(b))>78)
    }
    seek(20.53)
    const wing = get('wristR',mother)
    const cover = wing.quaternion.clone()
    seek(20.86)
    assert.ok(wing.quaternion.angleTo(cover)>.06)
    seek(21.74)
    assert.equal(a.parent,boat)
    assert.notEqual(b.parent,boat)
    for (const p of [21.762,21.8,21.843,21.873,21.885,21.901,21.92,21.944]) {
      seek(p)
      near(peter.hand('left'),point(hat,0,0,.208),1)
    }
    seek(21.891)
    assert.equal(a.parent,boat)
    assert.equal(b.parent,hat)
    seek(21.908)
    near(point(a),peter.hand('right'),32)
    seek(21.98)
    for (const egg of [a,b]) {
      assert.equal(egg.parent,hat)
      assert.ok(egg.position.y>.09 && egg.position.y<.10)
      assert.ok(Math.abs(egg.position.x)+.039<.104)
    }
    assert.ok(mm(point(a),point(b))>79)
    assert.ok(point(hat).y>point(b).y)
    seek(20.16)
    assert.equal(a.parent,boat)
    assert.equal(b.parent,boat)
    near(point(a),before,.001)
    near(point(hat),vec(.52,.98,-.60),.001)
  }
  if (beat==='sail') {
    const pole = get('Treasure stave'), cloth = get('Peter · linen overshirt and sail')
    const boat = get('Never bird · rush nest'), hat = get('Starkey · tarpaulin')
    const mother = get('never')
    assert.ok(cloth instanceof Mesh)
    const stitch = () => cloth.localToWorld(vec(0,0,0).fromBufferAttribute(cloth.geometry.attributes.position,0))
    seek(22.19)
    const worn = stitch()
    near(worn,peter.at('neck'),155)
    seek(22.389)
    near(peter.hand('right'),point(pole,0,.947,0),12)
    for (const p of [22.56,22.684,22.771,22.903,22.985]) {
      seek(p)
      near(stitch(),point(pole,.013,1.034,.05),.01)
      near(point(pole),point(boat,.12,.042,-.15),.01)
      near(peter.hand('right'),point(pole,0,.724),2)
      assert.ok(get('Fabric',peter.g).visible)
      if (p>22.76) near(point(mother),point(hat,0,.012),.01)
    }
    assert.ok(boat.position.x-hat.position.x>7)
    seek(23.19)
    assert.ok(boat.position.x>10 && pole.position.x>10 && peter.g.position.x>boat.position.x)
    seek(23.63)
    assert.ok(!peter.g.visible && player('starkey').g.visible)
    assert.equal(player('starkey').g.getObjectByName('Tarpaulin'),undefined)
    assert.ok(get('Never bird · bundle 3').position.length()>.41)
    assert.ok(!get('Next spring · the broad brim').visible)
    seek(23.99)
    assert.ok(get('Next spring · the broad brim').visible)
    seek(22.19)
    near(point(pole),vec(.52,0,-.6),.01)
    near(stitch(),worn,.01)
    assert.ok(get('Never bird · bundle 3').position.length()<.01)
  }
}

const direct = { quack:6.153,paper:3.82,eggs:21.887,sail:22.63,kite:161.718,tide:140.362,
  alone:163.164,leaf:19.659,skirmish:126.482,fairness:133.735 }
const props = {
  skirmish:['Starkey · cutlass','Starkey · tarpaulin'], fairness:['Hook · knife at the belt','Hook point'],
  tide:['Lagoon · flood over Marooners’ Rock'], kite:['Wendy · the knot','Kite · tail toggle'],
  alone:['Treasure stave'], paper:['never','Never bird · rush nest'], quack:['never','jaw'],
  eggs:['Never bird · egg 1','Never bird · egg 2','Starkey · tarpaulin'],
  sail:['Treasure stave','Never bird · rush nest','Peter · linen overshirt and sail'],
  leaf:['Tink · the great floating leaf','Leaf · port lobe'],
}

for (const beat of Object.keys(direct) as (keyof typeof direct)[]) {
  const v = settings.flat().find(v=>v.beat===beat)!
  test(`Barrie · ${beat}: ${v.title} · contacts and reverse seeks`,async t=>{
    localStage(t)
    const visit = production.find(visit=>visit.id===v.id)!
    const s = await buildStage(visit,10000*v.chapter+direct[beat])
    t.after(()=>s.dispose())
    const d = s.script
    assert.ok(d instanceof Direction)
    assert.deepEqual([...new Set(d.cues.map(([p])=>Math.floor(p)))],
      Array.from({length:v.end-v.start},(_,i)=>v.start+i))
    s.scene.updateMatrixWorld()
    assert.deepEqual(s.directions.map(g=>g.line),[v.line,v.turn])
    const m = inspect(s,v.chapter), start = m.measure(...props[beat])
    m.seek(v.start)
    const eyes: Vector3[] = []
    s.live.traverseVisible(o=>{
      if (o instanceof SkinnedMesh && o.name==='Face') eyes.push(point(o.skeleton.getBoneByName('eyeL')!))
    })
    const errors: string[] = []
    checkEntrance(s,eyes,errors)
    const light = checkLighting(s)
    if (light instanceof SpotLight) checkCastPath(s,light)
    m.seek(v.end-.001)
    m.seek(direct[beat])
    const rewind = m.measure(...props[beat])
    assert.equal(rewind.size,start.size)
    for (const [key,values] of start) {
      const repeated = rewind.get(key)
      assert.ok(repeated,key)
      const difference = Math.max(...values.map((x,i)=>Math.abs(x-repeated[i])))
      assert.ok(difference<1e-8,`${key}: ${difference} after rewind`)
    }
    assert.deepEqual(errors,[])
    study(m,beat,d)
  })
}
