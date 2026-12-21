import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, InstancedMesh, Mesh, PointLight, Raycaster, SkinnedMesh, Vector3, type Object3D } from 'three'
import { looks } from '../src/cast/peter-pan'
import { volumes } from '../src/volumes/library'
import { Direction, point, vec } from '../src/volumes/peter-pan/direction'
import { at } from '../src/volumes/peter-pan/time'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import { rewindPerformance } from './peter-pan-continuity'
import { paragraphs } from './reading-fixture'
import { checkEntrance, localStage } from './stage-environment'

const book=volumes.find(v=>v.id==='peter-pan')!.book
const text=paragraphs('peter-pan')
const word=(paragraph:number,phrase:string)=>at(14,paragraph,phrase)
const day=(paragraph:number,phrase:string)=>at(16,paragraph,phrase)

function near(a:Vector3,b:Vector3,mm:number,description:string) {
  const difference=a.distanceTo(b)*1000
  assert.ok(difference<mm,`${description}: gap ${difference.toFixed(3)} mm, ${a.toArray()} vs ${b.toArray()}`)
}

async function enter(c:number,start:number,p:number) {
  const v=book.settings[c-1].find(v=>v.line===c*10000+start)!
  const i=Math.floor(p)-1
  const offset=text[c-1].slice(0,i).join('').length+text[c-1][i].length*(p%1)
  const s=await buildStage(v,c*10000+p,offset)
  s.scene.updateMatrixWorld(true)
  const script=s.script
  assert.ok(script instanceof Direction)
  const cast=s.live.children.filter((o):o is Group=>o instanceof Group&&!!actorAt(o))
  // The glow sprites by the lamps are always camera-facing; only the
  // physical surfaces can stop a divider point or a hand.
  const surfaces:Mesh[]=[]
  s.fixed.traverseVisible(o=>{if(o instanceof Mesh) surfaces.push(o)})
  function item(name:string,parent:Object3D=s.live) {
    const g=parent.getObjectByName(name)
    assert.ok(g,`${s.id}: missing ${name}`)
    return g
  }
  function role(name:string) {
    const root=cast.find(g=>g.userData.person===name)
    assert.ok(root,`${s.id}: missing performer ${name}`)
    const part=(bone:string)=>item(bone,actorAt(root)!.root)
    const at=(bone:string)=>point(part(bone))
    const face=()=>part('Face') as SkinnedMesh
    const expression=(key:string)=>face().morphTargetInfluences![face().morphTargetDictionary![key]]
    const grip=(hand:'right'|'left')=>point(actorAt(root)![`${hand}Hand`])
    const costume=()=>actorAt(root)!.root.name
    return {root,part,at,face,expression,grip,costume}
  }
  function seek(p:number,dt=0) {
    s.tick(dt,c*10000+p)
    s.scene.updateMatrixWorld(true)
    assert.ok(s.focus.anchor.visible && s.focus.label)
  }
  function snapshot() {
    const positions=[s.exposure,...s.walls.flat(),s.focus.y]
    const record=(o:Object3D)=>positions.push(...o.matrixWorld.elements)
    for(const g of cast) {
      const a=actorAt(g)!
      const face=item('Face',a.root) as SkinnedMesh
      positions.push(+g.visible,...face.morphTargetInfluences!)
      record(g)
      face.skeleton.bones.forEach(record)
      record(a.leftHand)
      record(a.rightHand)
    }
    s.live.traverseVisible(o=>{
      if (o.name==='Iron · alternating eyes' && o instanceof InstancedMesh) positions.push(...o.instanceMatrix.array)
      if (/^(Sailmaker · |Good form · bead|Damp seam|Iron · |Smee · |Jukes · becket|Cecco · becket|Reckoning · |Peter · |The captain · empty|Wendy · |Soundings · |Smee spectacles|Hook point|Johnny Plank · moving|Helm · )/.test(o.name))
        record(o)
    })
    assert.ok(positions.every(Number.isFinite))
    return positions
  }
  return {s,script,seek,item,role,snapshot,cast,surfaces}
}
type Scene=Awaited<ReturnType<typeof enter>>

function sewing({seek,item,role}:Scene) {
  const smee=role('smee')
  assert.equal(role('starkey').costume(),looks.starkeyBare.role)
  const crank=item('Sailmaker · free-running handle'), guide=item('Sailmaker · guiding hand')
  const initial=point(crank)
  let span=0
  for(let i=0;i<37;i++) {
    seek(word(2,'whir')+.00103*i)
    near(smee.grip('right'),point(crank),.3,'crank in right fist')
    near(smee.grip('left'),point(guide),.3,'left palm following the hem')
    span=Math.max(span,initial.distanceTo(point(crank)))
  }
  assert.ok(span>.118)
  for (const [name,lag] of [['bill',.012],['teynte',.047],['cecco',.138],['mullins',.172]] as const) {
    const man=role(name)
    seek(3.125)
    const head=man.at('head')
    seek(word(3,'rolled')+lag+.051)
    assert.ok(Math.abs(man.at('head').x)>Math.abs(head.x)+.33,`${name} failed to roll clear`)
    assert.ok(man.expression('blink')>.98)
  }
}

function school({seek,item,role}:Scene) {
  const hook=role('hook'), water=item('Good form · bead 1')
  const start=word(15,'perspiration')
  seek(start+.041)
  const before=hook.part('head').worldToLocal(point(water))
  assert.ok(water.visible)
  seek(start+.137)
  const after=hook.part('head').worldToLocal(point(water))
  assert.ok(before.y-after.y>.027)
  seek(word(15,'sleeve'))
  assert.ok(hook.grip('left').distanceTo(hook.at('lips'))<.158)
  assert.ok(hook.expression('blink')>.55)
  assert.ok(item('Good form · streaked doublet').visible)
  seek(14.71)
  assert.ok(!item('Good form · perspiration').visible && !item('Good form · streaked doublet').visible)
}

function borrowed({seek,item,role}:Scene) {
  const michael=role('michael'), smee=role('smee'), glasses=item('Smee spectacles')
  const eyes=(a:typeof michael)=>a.at('eyeR').lerp(a.at('eyeL'),.5)
  seek(word(21,'tried on'))
  near(eyes(michael),point(glasses),32,'borrowed wire frames')
  near(michael.grip('left'),point(glasses,.067,0,-.011),1,'holding the left hinge')
  seek(22.6)
  near(eyes(smee),point(glasses),36,'same spectacles restored')
  assert.ok(!michael.root.visible)
}

function check({seek,item,role}:Scene) {
  const hook=role('hook'), smee=role('smee')
  seek(word(25,'head'))
  const pointOfIron=hook.at('Hook point'), gap=pointOfIron.clone().sub(smee.at('head'))
  assert.ok(gap.y>.203 && gap.y<.594 && Math.hypot(gap.x,gap.z)<.236,`stopped hand ${gap.toArray()}`)
  seek(26.34)
  near(pointOfIron,hook.at('Hook point'),75,'the withheld stroke')
  seek(word(28,'cut flower'))
  assert.ok(hook.at('head').y<1.024)
  const stopped=point(item('Sailmaker · free-running handle'))
  seek(word(29,'dance'))
  const dancer=role('cecco')
  assert.ok(dancer.at('head').y>1.43)
  seek(30.82)
  assert.ok(hook.at('head').y>1.57)
  near(point(item('Sailmaker · free-running handle')),stopped,.01,'deserted machine at top dead centre')
}

function cuffs({s,role,seek,item}:Scene) {
  seek(word(33,'fingering'))
  const hook=role('hook')
  near(hook.grip('left'),point(item('Hook · pack of cards'),0,.034,0),18,'pack under captain’s thumb')
  const lights=s.scene.children.filter(o=>o instanceof PointLight && o.name.startsWith('Hook ·')) as PointLight[]
  assert.equal(lights.length,2)
  for(const [i,name] of ['Right ember','Left ember'].entries()) near(point(lights[i]),hook.at(name),.1,'live ember')
  const irons=s.live.children.filter(o=>o.name==='The prisoners · wrist irons')
  assert.equal(irons.length,8)
  for(const [i,key] of ['tootles','slightly','twin1','nibs','john','michael','curly','twin2'].entries()) {
    const boy=role(key)
    const links=item('Iron · alternating eyes',irons[i])
    assert.ok(links instanceof InstancedMesh && links.count>=12)
    assert.equal(item('Iron · keyhole',irons[i]).parent,item('Iron · left',irons[i]))
    for(const k of ['L','R']) {
      const wrist=boy.at('hand'+k).lerp(boy.at('elbow'+k),.081)
      near(wrist,point(item(k==='L'?'Iron · left':'Iron · right',irons[i])),.01,`${key} ${k} cuff`)
    }
  }
  seek(33.004)
  assert.ok(!irons.at(-1)!.visible)
  seek(word(37,'winked'))
  assert.ok(role('tootles').expression('blink')>.95)
}

function refusal({surfaces,role,seek}:Scene) {
  const john=role('john')
  const bang=word(50,'banging')
  seek(bang)
  const face=john.face()
  const {position,skinIndex}=face.geometry.attributes
  const v=new Vector3(), touch=vec(0,2,0)
  for (let i=0;i<position.count;i++) {
    if (!/^f\d\dR$/.test(face.skeleton.bones[skinIndex.getX(i)].name)) continue
    face.getVertexPosition(i,v).applyMatrix4(face.matrixWorld)
    if(v.y<touch.y) touch.copy(v)
  }
  assert.ok(Math.hypot(touch.x-3.55,touch.z+.1)<.278)
  const hit=new Raycaster(touch.clone().add(vec(0,.05,0)),vec(0,-1,0),0,.06).intersectObjects(surfaces,false)[0]
  assert.ok(hit?.object instanceof Mesh)
  near(hit.point,touch,3,'skinned knuckles against barrel boards')
  const at=john.grip('right').y
  seek(bang-.084)
  assert.ok(john.grip('right').y>at+.169)
  seek(bang+.036)
  assert.ok(john.grip('right').y>at+.034)
}

function plank({s,seek,item,role}:Scene) {
  const start=word(54,'preparing'), stop=word(54,'plank')
  const board=item('Johnny Plank · moving tongue')
  for (const u of [0,.25,.5,.75,1]) {
    seek(start+(stop-start)*u)
    const x=2.85+2.12*u*u*(3-2*u)
    assert.ok(Math.abs(board.position.x-x)<1e-7)
    assert.ok(s.walls.some(w=>Math.abs(w[0]-x)<1e-7&&Math.abs(w[1]-x-2.8)<1e-7))
    near(point(item('Jukes · becket')),role('bill').grip('left'),1,'forward becket')
    near(point(item('Cecco · becket')),role('cecco').grip('right'),1,'after becket')
  }
  seek(word(57,'hasty gesture'))
  near(role('hook').at('neck'),role('hook').grip('left'),189,'covering the ruff')
  seek(53.976)
  assert.equal(board.position.x,2.85)
}

function tied({seek,item,role}:Scene) {
  const knot=item('Smee · knot')
  seek(word(66,'save you'))
  near(role('smee').grip('left'),point(knot),4,'knot caught in the left palm')
  seek(68.892)
  near(point(knot),vec(.21,.77,-2.9),.1,'lashing at the mast')
  near(point(role('wendy').root),vec(0,0,-3.08),.1,'cloak in front of mast')
  seek(64.82)
  assert.ok(!knot.visible && role('wendy').root.position.z>-1.57)
}

function crawl({seek,role,cast}:Scene) {
  const hook=role('hook')
  seek(word(71,'toward Hook'))
  const others=cast.filter(p=>p!==hook.root && p.visible)
  assert.equal(others.length,19)
  for(const pivot of others) {
    const eye=role(pivot.userData.person).part('eyeR')
    const line=hook.at('eyeL').sub(point(eye)).normalize()
    const away=eye.getWorldDirection(new Vector3()).dot(line)
    assert.ok(away>.801,`${pivot.name} not watching Hook (${away})`)
  }
  seek(word(72,'little heap'))
  assert.ok(hook.at('head').y<1.097)
  seek(word(74,'cleared a passage'))
  assert.ok(hook.root.position.x< -2.19 && hook.at('head').y<1.219)
  assert.ok(hook.grip('left').y<.258,`palm ${hook.grip('left').y}`)
  seek(74.996)
  near(point(hook.root),vec(-5.04,0,1),.1,'back to the bulwark')
}

function board({seek,item,role}:Scene) {
  const boy=role('peter')
  const climb=word(77,'curiosity')
  seek(climb)
  const hand=boy.grip('left')
  assert.ok(hand.x>5.84 && hand.x<6.043 && hand.y<0)
  seek(word(77,'strangest surprise'))
  assert.ok(boy.grip('right').y>.954)
  seek(word(78,'signed'))
  near(boy.at('f23L'),boy.at('lips'),24,'warning finger')
  near(boy.grip('right'),point(item('Peter · boarding dagger')),.01,'dagger clear of the boys')
  seek(78.992)
  near(point(boy.root),vec(4.88,0,-1.65),.01,'handover to the next chapter')
  near(point(role('smee').root),vec(-4.16,0,1.06),.01,'screening Hook')
  assert.ok(boy.at('f23L').distanceTo(boy.at('lips'))>.25)
}

function captain({item,role,seek}:Scene) {
  const peter=role('peter'), wheel=item('Helm · eight spokes and seized king spoke')
  const pipes=item('Peter · all hands')
  seek(1.181)
  assert.equal(role('john').costume(),looks.johnIsland.role)
  assert.equal(role('tootles').costume(),looks.tootles.role)
  near(role('tootles').grip('right'),point(item('Tootles · rope’s end')),.1,'bo’sun’s rope')
  seek(day(2,'piped'))
  near(point(item('mouth',pipes)),peter.at('lips'),14,'pipe to lip')
  near(point(pipes),peter.grip('right'),1,'pipes in the released hand')
  assert.equal(role('john').costume(),looks.johnSailor.role)
  assert.equal(role('tootles').costume(),looks.tootlesSailor.role)
  const right=vec(.635/Math.SQRT2,.635/Math.SQRT2,0)
  const angles=[]
  for (let i=0;i<=26;i++) {
    seek(2.789+i*.008)
    near(peter.grip('left'),point(wheel,0,.635,0),1,'contact on the king spoke')
    near(peter.grip('right'),wheel.localToWorld(right.clone()),1,'contact on the next spoke')
    angles.push(wheel.rotation.z)
  }
  assert.ok(Math.max(...angles)-Math.min(...angles)>.21)
}

function suit({item,role,surfaces,seek}:Scene) {
  const peter=role('peter'),wendy=role('wendy')
  seek(day(3,'Azores'))
  const hinge=item('Reckoning · dividers')
  near(peter.grip('right'),point(hinge,0,.021,0),4,'walking the dividers')
  for(const which of ['western','eastern']) {
    const toe=point(item(`Reckoning · ${which} toe`))
    const floor=new Raycaster(toe.clone().add(vec(0,.024,0)),vec(0,-1,0),0,.05).intersectObjects(surfaces,false)[0]
    assert.ok(floor)
    near(floor.point,toe,2,`${which} divider point on printed chart`)
  }
  seek(day(4,'general feeling'))
  const plumb=point(item('Soundings · lead'))
  assert.ok(plumb.x>5.72 && plumb.y< -1.57)
  seek(day(4,'new suit'))
  near(wendy.grip('right'),point(item('Sailmaker · free-running handle')),1,'Wendy takes the crank')
  seek(day(4,'wickedest'))
  near(wendy.grip('left'),point(item('Wendy · tailor’s shears')),1,'the moving shears')
  const lamp=item('Captain · cabin taper'), flame=item('flame',lamp), light=item('light',flame)
  assert.ok(light instanceof PointLight && !flame.visible)
  assert.equal(peter.costume(),looks.peter.role)
  seek(day(4,'forefinger'))
  assert.equal(peter.costume(),looks.peterCaptain.role)
  assert.ok(flame.visible && light.intensity>0)
  near(point(item('The captain · empty holder')),peter.at('lips'),9,'empty holder at the mouth')
  const curl=peter.part('f22R').quaternion.clone()
  seek(day(4,'like a hook'))
  assert.ok(curl.angleTo(peter.part('f22R').quaternion)>.91)
  assert.ok(peter.at('f23R').y>peter.at('lips').y)
  seek(3.722)
  assert.ok(!flame.visible && light.intensity===0)
  assert.equal(peter.costume(),looks.peter.role)
}

const cases:[number,number,number,(scene:Scene)=>void][]=[
  [14,1,word(2,'whir'),sewing],
  [14,4,word(15,'sleeve'),school],
  [14,17,word(21,'tried on'),borrowed],
  [14,25,word(25,'head'),check],
  [14,33,word(33,'fingering'),cuffs],
  [14,39,word(50,'banging'),refusal],
  [14,53,(word(54,'preparing')+word(54,'plank'))/2,plank],
  [14,59,word(66,'save you'),tied],
  [14,69,word(74,'cleared a passage'),crawl],
  [14,75,word(78,'signed'),board],
  [16,1,day(2,'turned the ship'),captain],
  [16,3,day(4,'like a hook'),suit],
]

for(const [c,start,direct,check] of cases) {
  test(`Barrie · ${c}:${start} · ${check.name} · direct contact, rewind and hold`,async t=>{
    localStage(t)
    const scene=await enter(c,start,direct)
    const {s,script,seek,snapshot}=scene
    try {
      const initial=snapshot()
      function unchanged(message:string) {
        const next=snapshot()
        assert.equal(next.length,initial.length)
        const i=initial.findIndex((x,i)=>Math.abs(x-next[i])>1e-6)
        assert.ok(i===-1,`${s.id} ${message}: value ${i} ${initial[i]} ≠ ${next[i]}`)
      }
      seek(direct,3)
      unchanged('three-second hold')
      seek(script.end-.0001)
      seek(direct)
      unchanged('backwards')
      for(const [a] of script.cues) if(a<direct) seek(a)
      seek(direct)
      unchanged('continuous')
      check(scene)
      rewindPerformance(s)
      const issues:string[]=[]
      const eyes=scene.cast.filter(g=>g.visible).map(g=>scene.role(g.userData.person).at('eyeL'))
      checkEntrance(s,eyes,issues)
      assert.deepEqual(issues,[])
    } finally { s.dispose() }
  })
}
