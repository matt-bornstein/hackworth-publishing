import assert from 'node:assert/strict'
import {test} from 'node:test'
import {Box3, SkinnedMesh, Vector3} from 'three'
import {volumes} from '../src/volumes/library'
import {A,C,F,L,N,S,Log} from '../src/volumes/leagues/log'
import type {Motif} from '../src/volumes/leagues/story'
import {buildStage} from '../src/world/production'
import {localStage} from './stage-environment'

const {settings}=volumes.find(v=>v.id==='leagues')!.book
const selected=process.env.LEAGUES_SCRIPT?.split(',')
const visits=settings.flat().filter(v=>!selected||selected.includes(String(Math.floor(v.line/10000)))||selected.includes(v.id))

const position=(r:Log,name:string)=>r.item(name).getWorldPosition(new Vector3())
function seek(r:Log,p:number,dt=0,characters?:number) {
  r.s.tick(dt,r.base+p,characters)
  r.s.scene.updateMatrixWorld()
}

function delivery(r:Log,from:number,to:number) {
  const porter=r.s.live.children.find(o=>o.name.startsWith('Porter '))
  assert.ok(porter)
  const x=(p:number,characters:number)=>{
    seek(r,p,0,characters)
    return porter.position.x
  }
  const start=x(from,100), middle=x((from+to)/2,132), end=x(to,161)
  assert.ok(middle>start+1 && end>middle+1)
  assert.equal(x(r.end-.02,1043),end,'the porter must not start another trip')
  assert.equal(x((from+to)/2,467),middle,'crossing must follow the dispatch, not the gesture clock')
  assert.equal(x(r.start,0),start)
}

/** Physical regressions, measured on the decoded actors and live scenery. */
const business:Partial<Record<Motif,(r:Log)=>void>>={
  papers:r=>delivery(r,8,9.055),
  unicorn:r=>delivery(r,10,11.118),
  geyser(r) {
    seek(r,4.48)
    assert.equal(r.item('Exhalation').visible,false)
    seek(r,4.63)
    assert.ok(r.item('Exhalation').scale.y>15)
    seek(r,5)
    assert.equal(r.item('Exhalation').visible,false)
  },
  welcome(r) {
    seek(r,29.41,0,453)
    const palm=(id:typeof A|typeof F)=>r.part(id,'rightHand').getWorldPosition(new Vector3())
    assert.ok(palm(A).distanceTo(palm(F))<.065,'The professor misses Farragut’s hand')
  },
  pressure(r) {
    const speaking=(id:typeof L|typeof A)=>{
      const face=r.part(id,'Face') as SkinnedMesh
      return face.morphTargetInfluences![face.morphTargetDictionary!.speak]
    }
    seek(r,16.751,0,1827)
    assert.equal(speaking(L),0,'Land should collect himself before answering')
    seek(r,16.921,0,1832)
    assert.ok(speaking(L)>0&&speaking(A)===0)
    seek(r,17.336,0,1842)
    assert.ok(speaking(L)===0&&speaking(A)>0)
    assert.equal(r.state(A).pose,'sitTalk')
  },
  electric(r) {
    seek(r,11.61)
    assert.equal(r.item('The moving reef').visible,false)
    seek(r,11.766)
    assert.ok(position(r,'The moving reef').z>5)
    seek(r,11.561)
    assert.ok(position(r,'The moving reef').z< -5)
  },
  ricochet(r) {
    seek(r,66.291)
    const hit=position(r,'Conical shot')
    assert.ok(Math.abs(hit.y-position(r,'The moving reef').y-.494)<.01)
    seek(r,66.488)
    assert.ok(position(r,'Conical shot').y>hit.y)
    seek(r,67)
    assert.equal(r.item('Conical shot').visible,false)
  },
  spouts(r) {
    seek(r,76.22)
    const shaft='Nautilus · Tool · harpoon'
    assert.ok(position(r,shaft).distanceTo(r.part(L,'rightHand').getWorldPosition(new Vector3()))<.01)
    seek(r,76.447)
    assert.ok(position(r,shaft).z< -6)
    seek(r,76.556)
    assert.equal(r.item('Electric oval').visible,false)
    seek(r,76.996)
    assert.ok(r.pivot(A).position.y< -3)
  },
  swimmer(r) {
    const head=()=>r.part(A,'eyeR').getWorldPosition(new Vector3()).y
    seek(r,1.21);assert.ok(head()< -1.4)
    seek(r,1.72);assert.ok(head()>-.22)
    seek(r,7.3);assert.equal(r.pivot(C).visible,false)
    seek(r,7.78);assert.ok(r.pivot(C).visible&&head()>-.26)
    seek(r,24.52)
    const blade='Nautilus · Tool · knife'
    assert.ok(position(r,blade).distanceTo(r.part(C,'rightHand').getWorldPosition(new Vector3()))<.001)
    seek(r,25.25)
    assert.ok(position(r,blade).distanceTo(r.part(A,'rightHand').getWorldPosition(new Vector3()))<.001)
  },
  moon(r) {
    seek(r,26.61);assert.ok(r.pivot(A).rotation.x< -1.32)
    seek(r,26.85);assert.ok(r.pivot(C).rotation.x< -1.32)
    seek(r,38.572);assert.ok(r.part(C,'eyeL').getWorldPosition(new Vector3()).y>.32)
  },
  knock(r) {
    seek(r,67.73);assert.ok(r.item('Hatch hinge').rotation.x< -1.5)
    seek(r,68.995);assert.equal(r.s.directions.at(-1)!.anchor,r.item('Hatch hinge'))
    seek(r,67);assert.equal(r.item('Hatch hinge').rotation.x,0)
  },
  voice(r) {
    seek(r,24.2);assert.ok(!r.pivot(S).visible)
    seek(r,25.81);assert.ok(r.pivot(S).rotation.x< -1.4&&!r.pivot(N).visible)
    seek(r,27);assert.ok(r.pivot(N).visible)
  },
  oceans(r) {
    seek(r,6.1)
    const pressure=r.item('Live index').rotation.z
    assert.ok(r.item('Electric plunger').position.z<-.01)
    seek(r,7);assert.ok(r.item('Live index').rotation.z<pressure-2.5)
  },
  shoals(r) {
    seek(r,28);const closed=r.item('Shutter -1 · 1').position.x
    seek(r,35.512);assert.ok(r.item('Shutter -1 · 1').position.x>closed+2)
    assert.ok(r.item('At the glass · bonito').visible)
    seek(r,37.5);assert.equal(r.item('Shutter -1 · 1').position.x,closed)
  },
  footprints(r) {
    seek(r,20.2);const low=position(r,'Lock waterline').y
    seek(r,20.67);assert.ok(position(r,'Lock waterline').y>low+1)
    seek(r,20.84);assert.ok(position(r,'Nautilus · Outer sliding valve').x>2)
  },
  spider(r) {
    const name='Nautilus · Sea spider'
    seek(r,10.9);assert.ok(!r.item(name).visible)
    seek(r,12.48);assert.ok(r.item(name).visible&&r.item(name).rotation.z>2.9)
    seek(r,12.22);assert.ok(r.item(name).rotation.z===0)
  },
  otter(r) {
    const bird=r.item('Albatross'),wing=r.item('albatross left wing')
    seek(r,19.33);assert.ok(bird.position.y>4.7)
    const height=wing.rotation.z
    seek(r,19.42);assert.ok(Math.abs(wing.rotation.z-height)>.07)
    seek(r,19.83)
    assert.ok(bird.position.distanceTo(r.part('Hercules','leftHand').getWorldPosition(new Vector3()))<.01)
    const pet=r.item('Nautilus · Creature · otter')
    assert.ok(pet.position.distanceTo(r.part('Hercules','chest').getWorldPosition(new Vector3()))<.55)
  },
  sharks(r) {
    seek(r,21.94)
    for(const {pivot} of r.players.values())assert.ok(pivot.rotation.x>1.4)
    seek(r,23.2);assert.ok(r.item('Second shark').visible)
    seek(r,24.76);assert.ok(!r.item('Second shark').visible)
    const level=position(r,'Lock waterline').y
    seek(r,24.88);assert.ok(position(r,'Lock waterline').y<level)
  },
  nets(r) {
    const name='Nautilus · Knotted trawl'
    seek(r,2.79);assert.ok(position(r,name).z< -5)
    seek(r,3.846);assert.ok(position(r,name).y===0)
    seek(r,4.98);assert.ok(!r.item(name).visible)
  },
  perouse(r) {
    const mark=r.s.directions.at(-1)!
    seek(r,28.28)
    assert.ok([...r.players.values()].every(({pivot})=>!pivot.visible))
    const first=mark.anchor.getWorldPosition(new Vector3())
    seek(r,29.231)
    assert.ok(mark.anchor.visible&&mark.anchor.getWorldPosition(new Vector3()).distanceTo(first)>4)
  },
  christmas(r) {
    seek(r,12);const seat=position(r,'Chart chair')
    assert.equal(r.state(A).pose,'sit')
    seek(r,13.851)
    assert.ok(r.pivot(A).position.y>.1&&position(r,'Chart chair').distanceTo(seat)>.72)
  },
  tin(r) {
    seek(r,50.46);assert.ok(r.item('Nautilus · Tin dispatch lid').rotation.x>1.5)
    seek(r,50.86);assert.ok(r.item('Nautilus · Tin dispatch lid').rotation.x<.14)
  },
  straits(r) {
    seek(r,17.79);assert.ok(r.pivot(A).rotation.x>1.42)
    assert.ok(position(r,'Torres grounding').z> -4.61)
    seek(r,16);assert.ok(position(r,'Torres grounding').z< -10)
  },
  hunger(r) {
    for(const id of [A,C] as const) {
      const oar=r.item(`Oar of ${id}`)
      for(const p of [42,42.117,42.234,42.351]){
        seek(r,p)
        for(const side of ['rightHand','leftHand']) {
          const hand=oar.worldToLocal(r.part(id,side).getWorldPosition(new Vector3()))
          assert.ok(Math.hypot(hand.x,hand.y)<.049&&hand.z< -1.2,`${id} ${side} off the oar at ${p}`)
        }
        const blade=oar.localToWorld(new Vector3(0,0,4.317))
        if(p===42)assert.ok(blade.y<-.72)
        if(p===42.234)assert.ok(blade.y>0)
      }
    }
  },
  blackKeys(r) {
    seek(r,14.5)
    const palm=r.part(A,'rightHand').getWorldPosition(new Vector3())
    assert.ok(r.part(N,'leftHand').getWorldPosition(new Vector3()).distanceTo(palm)<.072)
    seek(r,24.06)
    assert.ok(position(r,'Ebony 19').y<position(r,'Ebony 18').y)
  },
  left(r) {
    const shell=r.part(A,'Nautilus · Property · shell')
    seek(r,42.8);assert.equal(shell.parent,r.part(C,'rightHand'))
    seek(r,38);assert.equal(shell.parent,r.part(A,'rightHand'))
    seek(r,33.2);assert.equal(shell.visible,false)
  },
  afloat(r) {
    seek(r,101.66)
    for(const side of ['leftHand','rightHand']){
      const hand=r.part(L,side).getWorldPosition(new Vector3())
      assert.ok(Math.abs(hand.x-2.733)<.06,'Contact with the charged stair-rail')
    }
    seek(r,102);assert.ok(r.pivot(L).rotation.x< -1.41)
  },
  glass(r) {
    const tube=r.part(A,'Nautilus · Property · scope')
    seek(r,21.45);assert.equal(tube.parent,r.part(A,'rightHand'))
    seek(r,21.76);assert.equal(tube.parent,r.part(N,'leftHand'))
    seek(r,22.98);assert.ok(tube.parent===r.s.live&&tube.position.y<.06)
    seek(r,21.45);assert.equal(tube.parent,r.part(A,'rightHand'))
  },
  patient(r) {
    seek(r,24.56)
    const wrist=r.part('Seaman','rightHand').getWorldPosition(new Vector3())
    assert.ok(r.part(A,'rightHand').getWorldPosition(new Vector3()).distanceTo(wrist)<.084)
  },
  vermilion(r) {
    seek(r,46.65);assert.equal(r.item('White coral flowers').scale.y,1)
    seek(r,46.82);assert.ok(r.item('White coral flowers').scale.y<.025)
  },
  cross(r) {
    const litter=r.item('Nautilus · White linen litter')
    seek(r,54.53);assert.ok(litter.visible&&litter.position.y>1.43)
    seek(r,54.81);assert.ok(litter.position.y<.68)
    seek(r,55.45);assert.ok(!litter.visible&&r.state(N).pose==='kneel')
  },
  argonauts(r) {
    const fleet=r.item('Argonaut flotilla')
    seek(r,19);assert.ok(fleet.visible&&fleet.position.y> -1)
    seek(r,20.85);assert.ok(fleet.rotation.z>3&&fleet.position.y< -2)
  },
  pearl(r) {
    const hinge=r.item('Tridacna hinge'),gem=r.item('Living pearl')
    seek(r,33.42);assert.ok(hinge.rotation.x<-.88&&gem.visible)
    seek(r,33.685)
    const wrist=r.part(A,'rightHand').getWorldPosition(new Vector3())
    assert.ok(r.part(N,'leftHand').getWorldPosition(new Vector3()).distanceTo(wrist)<.09)
    seek(r,33.75);assert.ok(Math.abs(hinge.rotation.x)<.01&&!gem.visible)
  },
  fisher(r) {
    seek(r,34);assert.ok(!r.pivot('Diver').visible)
    seek(r,36.878);assert.ok(r.pivot('Diver').position.y>3)
    seek(r,37.462);assert.ok(r.state('Diver').pose==='kneel')
    seek(r,39.32);assert.ok(r.item('Nautilus · Creature · shark').visible)
    seek(r,40.9);assert.ok(r.pivot('Diver').rotation.x< -1)
    seek(r,46.412);assert.ok(r.pivot(N).rotation.x< -1)
    seek(r,47.91);assert.ok(r.pivot(C).rotation.x>1)
  },
  gift(r) {
    const bag=r.part(N,'Nautilus · Property · pearl')
    seek(r,48.45);assert.ok(r.item('Nautilus · Line · Severed cord').visible)
    seek(r,48.55);assert.ok(!r.item('Nautilus · Line · Severed cord').visible)
    seek(r,51.601);assert.equal(bag.parent,r.part(N,'rightHand'))
    const before=bag.getWorldPosition(new Vector3())
    seek(r,51.608);assert.equal(bag.parent,r.part('Diver','rightHand'))
    assert.ok(bag.getWorldPosition(new Vector3()).distanceTo(before)<.08)
  },
  pursuit(r) {
    const beast=r.item('Nautilus · Creature · dugong')
    seek(r,29.8);assert.ok(beast.position.y< -2)
    seek(r,42.61)
    assert.ok(beast.position.z> -7.4&&r.item('Nautilus · The pinnace').rotation.x>.16)
    seek(r,43.59)
    assert.ok(beast.rotation.x>3&&r.item('Nautilus · The pinnace').rotation.x<.01)
  },
  tunnel(r) {
    const axle=r.item('The pilot’s wheel axle')
    for(const [at,id] of [[58.56,'Pilot'],[64.291,N],[65,N]] as const){
      seek(r,at)
      for(const side of ['leftHand','rightHand']){
        const local=axle.worldToLocal(r.part(id,side).getWorldPosition(new Vector3()))
        assert.ok(Math.abs(local.length()-.181)<.022&&Math.abs(local.z)<.025,`${id} missed the rim`)
      }
    }
    assert.ok(Math.abs(axle.rotation.z)>.43)
    seek(r,67)
    assert.ok(!r.item('Tunnel walls').visible)
  },
  pesca(r) {
    seek(r,60.7)
    const face=r.part('Pesca','eyeL').getWorldPosition(new Vector3())
    assert.ok(face.z< -3.79&&face.z> -4.19&&r.pivot('Pesca').visible)
    seek(r,61.89);assert.ok(!r.pivot('Pesca').visible)
  },
  ingots(r) {
    const chest=r.item('The Greek chest')
    seek(r,68.276)
    const bar=r.item('Bullion 0')
    assert.ok(bar.position.distanceTo(r.part(N,'rightHand').getWorldPosition(new Vector3()))<.001)
    seek(r,70.1);assert.ok(chest.visible&&chest.position.x===0)
    seek(r,70.93);assert.ok(chest.position.x>5&&chest.position.y>1)
    assert.ok(bar.position.distanceTo(chest.position)<.62)
    seek(r,71);assert.ok(!chest.visible)
  },
  convoy(r) {
    const ship=r.item('Silver fleet 0')
    seek(r,48.93);assert.ok(ship.position.y< -7)
    seek(r,48.5);assert.ok(ship.position.y> -2)
  },
  atlantis(r) {
    const strokes=r.item('Chalk strokes').children
    seek(r,48.23);assert.ok(strokes.every(o=>!o.visible))
    seek(r,48.927);assert.ok(strokes.some(o=>o.visible)&&strokes.some(o=>!o.visible))
    seek(r,49);assert.ok(strokes.every(o=>o.visible))
  },
  camera(r) {
    const camera=r.item('Nautilus · Wet plate camera')
    seek(r,10);assert.ok(!camera.visible)
    seek(r,11.929);assert.ok(camera.visible&&r.item('Shutter flash').visible)
    seek(r,15.51);assert.ok(!r.item('Shutter flash').visible&&r.pivot(A).rotation.x>1.4)
  },
  cachalots(r) {
    const ram=r.item('Nautilus · Submerged spur')
    seek(r,65.566)
    assert.ok(ram.visible&&ram.position.distanceTo(position(r,'Cetacean 1'))<2.21)
    seek(r,65.93)
    assert.ok(!ram.visible&&r.item('Cetacean 1').rotation.x>3)
  },
  berg(r) {
    seek(r,3.483)
    const contact=position(r,'Pack 1').x
    seek(r,3.581)
    assert.ok(position(r,'Pack 1').x>contact+4&&position(r,'Spray 6 1').y>4)
  },
  landing(r) {
    const first=r.item('First footprint')
    seek(r,9.044);assert.ok(!first.visible&&r.pivot(N).position.y>.3)
    seek(r,9.137);assert.ok(first.visible&&r.pivot(N).position.y===0)
  },
  pole(r) {
    const banner=r.item('Nemo’s standard'),lens=r.part(N,'Nautilus · Property · scope')
    seek(r,44.53);assert.equal(lens.parent,r.part(N,'rightHand'))
    seek(r,45.57);assert.equal(lens.parent,r.part(A,'leftHand'))
    seek(r,50.16);assert.ok(!banner.visible)
    seek(r,50.72);assert.ok(banner.visible&&banner.position.y>4)
  },
  list(r) {
    const seat=r.item('Upset chair')
    seek(r,1.451);assert.equal(seat.rotation.z,0)
    seek(r,1.936)
    assert.ok(seat.rotation.z>1.4&&r.item('Plumb bob').rotation.z>.33)
  },
  cutters(r) {
    const block=r.item('Excavated ice')
    seek(r,15.47);assert.ok(block.position.y===0)
    seek(r,15.657);assert.ok(block.position.y>7&&r.pivot(A).visible&&!r.pivot(L).visible)
  },
  lastWatch(r) {
    const ship=r.item('Nautilus · The Nautilus below water')
    seek(r,44.255);const first=ship.position.clone()
    seek(r,44.869)
    assert.ok(ship.position.x<first.x-3&&ship.position.y<first.y-4)
  },
  loan(r) {
    seek(r,48.469)
    const mask=position(r,'Last mouthful of air')
    assert.ok(mask.distanceTo(r.part(A,'lips').getWorldPosition(new Vector3()))<.093)
    seek(r,48.906)
    const plate=r.item('Surface plate 1')
    assert.ok(plate.position.x<4)
    seek(r,48.961);assert.ok(plate.position.x>=7)
  },
  ray(r) {
    seek(r,17.888)
    const body=position(r,'Nautilus · Blue-eyed cramp-fish')
    for(const side of ['rightHand','leftHand']){
      const hand=r.part(C,side).getWorldPosition(new Vector3())
      assert.ok(hand.distanceTo(body)<.39)
    }
    seek(r,17.927)
    assert.ok(r.pivot(C).position.y>1&&r.pivot(C).rotation.x< -2)
  },
  stopped(r) {
    const screw=r.item('Fouled screw')
    seek(r,43.827);const rolling=screw.rotation.z
    seek(r,43.942);const jam=screw.rotation.z
    assert.ok(jam>rolling)
    seek(r,51.63);assert.equal(screw.rotation.z,jam)
  },
  inkCloud(r) {
    const sailor=r.item('Sailor 1')
    seek(r,60.2)
    assert.ok(sailor.position.y>1.7&&sailor.visible)
    const chest=sailor.getObjectByName('chest')!.getWorldPosition(new Vector3())
    assert.ok(chest.distanceTo(position(r,'Suction coil'))<.001)
    seek(r,61.407)
    assert.ok(r.item('Ink discharge').scale.x>5)
    seek(r,61.592);assert.ok(!sailor.visible)
    seek(r,62.41);assert.ok(r.pivot(L).rotation.x< -1.44)
    seek(r,62.89);assert.ok(r.pivot(L).rotation.x>-.116)
    seek(r,64.83);assert.ok(r.state(N).pose==='weep')
  },
  hurricane(r) {
    seek(r,40.578);assert.equal(r.s.live.children.filter(g=>g.name==='Nautilus · Line · Safety line'&&g.visible).length,2)
    seek(r,40.855);assert.ok(r.item('Nautilus · Discharge at the spur').visible)
  },
  thirdHour(r) {
    const lantern=r.item('Retracting lantern')
    const {x,z}=lantern.position
    const blocked=()=>r.s.walls.some(([left,right,back,front])=>x>=left&&x<=right&&z>=back&&z<=front)
    seek(r,46);assert.ok(blocked()&&lantern.position.y===0)
    seek(r,46.71);assert.ok(!blocked()&&lantern.position.y< -1.91)
    assert.ok(r.item('Retracting balustrade').position.y< -1)
    seek(r,45);assert.ok(blocked())
  },
  closed(r) {
    const plates=r.item('Ram plates'),ram=r.item('Penetrating spur')
    seek(r,50.683)
    const bounds=new Box3().setFromObject(plates,true)
    assert.ok(bounds.max.z<ram.position.z)
    seek(r,50.724);assert.ok(new Box3().setFromObject(plates,true).containsPoint(ram.position))
    seek(r,50.916);assert.ok(!plates.visible&&ram.position.z<bounds.min.z)
    seek(r,50.614);assert.ok(plates.visible&&plates.position.z===0)
  },
  sinking(r) {
    const vessel=r.item('Sinking warship')
    seek(r,51.74);assert.ok(!r.item('Ram plates').visible&&vessel.position.y>2)
    seek(r,52.687);assert.ok(r.item('Lifted deck').position.y>3)
    seek(r,52.95);assert.ok(vessel.position.y< -12&&!r.item('Sailor 1').visible)
  },
  enough(r) {
    seek(r,23.13);assert.equal(r.state(N).pose,'piano')
    seek(r,24.747)
    assert.ok(r.pivot(N).position.x< -2&&r.state(N).pose!=='piano')
  },
  escape(r) {
    const blade=r.item('Nautilus · Tool · knife')
    seek(r,30.883)
    const handle=r.item('Nautilus · Pinnace bolt spanner').localToWorld(new Vector3(.135,.093,0))
    assert.ok(handle.distanceTo(r.part(L,'rightHand').getWorldPosition(new Vector3()))<.056)
    seek(r,31.81)
    assert.ok(blade.position.distanceTo(r.part(L,'rightHand').getWorldPosition(new Vector3()))<.001)
    seek(r,32)
    assert.ok(blade.position.distanceTo(r.part(A,'rightHand').getWorldPosition(new Vector3()))<.001)
  },
  maelstrom(r) {
    const boat=r.item('Escape boat'),bolt=r.item('Pinnace bolt 1')
    seek(r,40.2);assert.ok(bolt.visible&&boat.position.z> -1)
    seek(r,41.112)
    assert.ok(!bolt.visible&&boat.position.z< -10)
    const bar=position(r,'Iron crosspiece')
    assert.ok(r.part(A,'head').getWorldPosition(new Vector3()).distanceTo(bar)<.044)
    seek(r,40.2);assert.ok(bolt.visible&&boat.position.z> -1)
  },
  loffoden(r) {
    seek(r,2.64)
    const left=r.part(A,'leftHand').getWorldPosition(new Vector3())
    const right=r.part(A,'rightHand').getWorldPosition(new Vector3())
    assert.ok(left.distanceTo(r.part(L,'rightHand').getWorldPosition(new Vector3()))<.098)
    assert.ok(right.distanceTo(r.part(C,'rightHand').getWorldPosition(new Vector3()))<.098)
    seek(r,2.93);assert.ok(r.state(A).pose==='embrace')
  },
}

test('Leagues · play every cue and interval on the actual ship, shores and seabed',async t=>{
  localStage(t)
  assert.ok(visits.length)
  if(!selected)assert.equal(visits.length,263)
  const scripts=new Set<string>(),issues:string[]=[]
  let count=0
  for(const v of visits){
    let stage
    try{
      stage=await buildStage(v)
      const r=stage.script
      assert.ok(r instanceof Log)
      const {start,end,cues}=r
      count+=cues.length
      assert.ok(cues.length>=3)
      assert.equal(cues[0][0],start)
      const notes=cues.map(([,d])=>d)
      assert.equal(new Set(notes).size,notes.length)
      scripts.add(notes.join('\n'))
      const poses=()=>[...r.players].map(([id,{pivot,pose}])=>[id,pose,pivot.visible,...pivot.matrix.elements,
        ...['rightHand','leftHand','head','footL','footR'].flatMap(name=>r.part(id,name).matrixWorld.elements)])
      const gear=()=>{
        const items=new Map<number,number[]>()
        r.s.live.traverseVisible(node=>{
          if(/^Nautilus · (?:Property|Tool|Cargo|Line) · /.test(node.name))items.set(node.id,node.matrixWorld.toArray())
        })
        return items
      }
      seek(r,start)
      const opening=poses(),preset=gear()
      let changed=false
      for(const [i,[at,text]] of cues.entries()) {
        const next=cues[i+1]?.[0]??end
        assert.ok(at>=start&&at<next&&text.trim(),`${at} · ${text}`)
        for(const p of [at,(at+next)/2]){
          seek(r,p)
          r.s.live.traverseVisible(node=>{
            assert.ok(node.matrixWorld.elements.every(Number.isFinite),`${p} · ${node.name}`)
            if(node instanceof SkinnedMesh)assert.ok(node.morphTargetInfluences?.every(Number.isFinite)??true)
          })
          assert.ok(r.s.walls.every(w=>w.every(Number.isFinite)))
          if(!changed)changed=poses().some((row,j)=>row.slice(1,19).some((v,i)=>v!==opening[j][i+1]))
        }
      }
      assert.ok(changed,'static blocking')
      const middle=cues[Math.floor(cues.length/2)][0]
      seek(r,middle,0,777)
      const held=poses(),grips=gear()
      seek(r,middle,19,777)
      assert.deepEqual(poses(),held,'elapsed time moved the cast')
      assert.deepEqual(gear(),grips,'loose properties drifted during pause')
      seek(r,start)
      assert.deepEqual(poses(),opening,'return to opening missed the mark')
      assert.deepEqual(gear(),preset,'rewind failed to restore preset properties')
      seek(r,middle,0,777)
      assert.deepEqual(poses(),held,'seek lost grip or gait')
      assert.deepEqual(gear(),grips,'seek failed to restore property transforms')
      business[r.v.motif]?.(r)
    } catch(e) {
      issues.push(`${v.id}: ${e instanceof Error?e.message.slice(0,340):e}`)
    } finally {stage?.dispose()}
  }
  t.diagnostic(`${visits.length} visits, ${scripts.size} distinct sequences, ${count} cues`)
  assert.deepEqual(issues,[])
  assert.equal(scripts.size,visits.length)
})
