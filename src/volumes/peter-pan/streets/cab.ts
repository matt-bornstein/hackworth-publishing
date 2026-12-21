import { brass, bronze, gilt, paint, tone, walnut } from '../../../furniture/finishes'
import { garland, rosette, screw } from '../../../furniture/ornament'
import { oval, pi, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { point, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import { build, letters } from '../london/atelier'
import { aboard } from './crossings'
import { blueSteel, hinge, indiaRubber, leather, obstacle, origin, pane, span } from './joinery'
import { bench, carriageLamp, runningGear } from './wheels'

const {sin,cos} = Math
const enamel = paint('lacquer',0x123c38), silk = paint('damask',0x7e2f38)
const lampBlack = paint('lacquer',0x2a2828), russet = paint('veneer',0xaa5230)

function glasshouse(m:Workshop) {
  // The floor drops in the centre, between the two axles.
  m.block(enamel,[0,.451,-.012],[1.374,.088,1.284],.017)
  for (let j=-5;j<=5;++j) m.block(walnut,[.113*j,.499,-.012],[.11,.008,1.18],.002)
  m.block(enamel,[0,.743,-.779],[1.41,.398,.431],.044)
  m.at([0,.96,-.534],origin,()=>bench(m,1.294,silk))
  for (const k of signs) {
    const z=k>0 ? .666 : -.944
    m.block(enamel,[0,1.07,z],[1.39,.572,.067],.014)
    m.block(pane,[0,1.659,z],[1.39,.612,.009])
    m.block(brass,[0,1.351,z],[1.405,.011,.073],.002)
    m.block(lampBlack,[0,1.659,z],[.043,.62,.039],.003)
    m.block(enamel,[0,1.987,z],[1.39,.103,.064],.008)
    const x=.68*k
    for (const [a,b] of [[-.97,-.341],[.353,.69]]) {
      m.block(enamel,[x,.969,(a+b)/2],[.063,.761,b-a],.017)
      m.block(pane,[x,1.658,(a+b)/2],[.009,.632,b-a])
      m.block(lampBlack,[x,1.998,(a+b)/2],[.069,.098,b-a],.014)
      m.block(gilt,[x,1.345,(a+b)/2],[.076,.013,b-a],.002)
      for (const v of [a+.029,b-.029]) {
        m.block(enamel,[x,1.479,v],[.071,1.123,.054],.006)
        m.rod(brass,[x+.034*k,1.342,v],[x+.034*k,1.969,v],.0041)
      }
    }
    // Leather splash boards follow the wheel, with a free edge on both sides.
    const arc = (t:number,x:number,r:number):P => [x,.584+r*sin(.24+2.67*t),-.942+r*cos(.24+2.67*t)]
    m.patch(lampBlack,5,33,(u,t)=>arc(t,(.679+.273*u)*k,.676),false,k<0)
    for (const v of [.683,.947]) m.tube(brass,sequence(36,i=>arc(i/35,v*k,.674)),.0087,7)
    m.block(blueSteel,[.828*k,.224,0],[.469,.034,.613],.016,.059)
    for (let j=-6;j<=6;++j) m.block(indiaRubber,[.885*k,.246,j*.044],[.329,.013,.027],.005)
    for (const j of signs) m.tube(blueSteel,[[.58*k,.467,.21*j],[.626*k,.242,.21*j],[k,.219,.21*j]],.02,8,8)
    m.at([0,1.098,z+.041*k],[0,k>0 ? 0 : pi,0],()=>garland(m,origin,.46,brass))
  }
  m.mould(lampBlack,[0,2.016,-.144],[
    [-.029,oval(1.46,1.724,.142)],[0,oval(1.564,1.793,.158)],
    [.046,oval(1.568,1.798,.151)],[.097,oval(1.494,1.771,.188)],[.136,oval(1.235,1.51,.24)],
  ])
  m.outline(brass,[0,2.059,-.144],oval(1.569,1.8,.154),.0062)
  for (const k of signs) {
    m.tube(blueSteel,[[-.6,2.114,k*.617-.144],[-.6,2.27,k*.617-.144],
      [.6,2.27,k*.617-.144],[.6,2.114,k*.617-.144]],.011)
    for (const i of [-.51,0,.51]) m.rod(gilt,[.592*k,2.137,i-.144],[.592*k,2.277,i-.144],.0089)
    m.rod(blueSteel,[.596*k,2.266,-.761],[.596*k,2.266,.473],.0091)
  }
}

function cabDoor(m: Workshop) {
  m.block(enamel,[0,.384,-.347],[.061,.757,.691],.016,.018)
  for (const k of signs) {
    m.block(enamel,[0,1.109,k>0 ? -.027 : -.665],[.062,.787,.051],.008)
    m.at([.032*k,.39,-.347],[0,k*pi/2,0],()=>{
      m.block(tone(enamel,.87),origin,[.586,.597,.027],.013)
      m.at([0,0,.015],[pi/2,0,0],()=>m.outline(brass,origin,oval(.559,.567,.037),.004))
      rosette(m,[0,.019,.016],.061)
      garland(m,[0,-.034,.018],.214,gilt)
    })
    m.bead(brass,[k*.056,.72,-.598],[.042,.022,.023])
    m.rod(brass,[k*.082,.72,-.598],[k*.082,.72,-.511],.009)
  }
  m.block(gilt,[0,.764,-.346],[.068,.011,.677],.003)
  m.block(lampBlack,[0,1.441,-.346],[.068,.059,.677],.003)
  // Lowered glass, so that the passenger can be seen over the door.
  m.block(pane,[0,.978,-.346],[.012,.406,.61])
  m.rod(brass,[0,1.18,-.665],[0,1.18,-.028],.008)
  for (const y of [.092,.63]) m.disc(bronze,[0,y,0],.019,.098,14)
}

function dray(m:Workshop) {
  for (let j=-7;j<=7;++j) {
    const x=j*.122
    m.block(tone(walnut,.86+.145*sin(j*6.81)),[x,.695,-.186],[.12,.068,1.973],.005)
    for (const z of [-1.029,.672]) screw(m,[x,.731,z],.009,blueSteel)
  }
  for (const k of signs) {
    const x = k*.895
    m.block(enamel,[x,.613,-.186],[.07,.119,1.97],.011)
    m.block(gilt,[x+.036*k,.641,-.186],[.003,.007,1.97])
    for (const z of [-1.104,.719]) {
      m.disc(blueSteel,[x,.764,z],.025,.52)
      m.bead(brass,[x,1.023,z],.032)
      m.at([x,.682,z],[0,0,pi/2],()=>m.hoop(bronze,origin,.043,.009,22))
    }
    // Two longitudinal rails, low enough that a passenger can climb up.
    m.rod(brass,[x,.801,-1.104],[x,.801,.719],.015)
    m.block(blueSteel,[k*1.114,.353,-.192],[.431,.037,.782],.008)
    for (let i=-7;i<=7;++i) m.block(indiaRubber,[k*1.173,.377,-.192+i*.047],[.286,.016,.023],.004)
    for (const i of signs) m.rod(blueSteel,[k*.76,.622,i*.305-.18],[k*1.15,.333,i*.305-.18],.021)
    m.rod(blueSteel,[-.895,.897,k*.904-.18],[.895,.897,k*.904-.18],.012)
  }
}

function shafts(m:Workshop) {
  m.block(enamel,[0,1.016,1.061],[1.39,.486,.616],.041)
  m.at([0,1.395,1.091],origin,()=>bench(m,1.318,leather))
  m.block(walnut,[0,.926,1.551],[1.369,.058,.377],.009)
  for (let j=-6;j<=6;++j) m.block(blueSteel,[j*.093,.963,1.551],[.031,.011,.329],.003)
  m.at([0,1.094,1.712],[-.21,0,0],()=>{
    m.block(enamel,origin,[1.463,.347,.05],.026)
    m.rod(brass,[-.737,.17,0],[.737,.17,0],.014)
  })
  for (const k of signs) {
    m.block(walnut,[k*.596,.673,.128],[.087,.14,2.561],.011)
    m.rod(bronze,[k*.596,.567,-1.12],[k*.596,.567,1.447],.018)
    m.tube(russet,[[k*.615,.754,.91],[k*.639,.829,1.61],[k*.522,1,2.49],
      [k*.429,1.121,3.406],[k*.434,1.104,3.967]], [.039,.036,.033,.028],11,36)
    m.rod(brass,[k*.434,1.105,3.929],[k*.434,1.104,3.998],.034,.022,14)
    m.rod(leather,[k*.41,1.108,3.828],[k*.64,.753,1.727],.014)
    m.rod(blueSteel,[k*.616,1.12,1.288],[k*.799,1.311,1.366],.021)
    m.at([k*.781,1.43,1.388],origin,()=>carriageLamp(m))
    m.tube(brass,[[k*.573,1.37,1.16],[k*.643,1.568,1.1],[k*.643,1.568,.924],[k*.626,1.37,.919]],.012,9,16)
  }
}

/** Same hire yard, two different bodies. Short Clarence for a courting
 * passenger; a luggage cab with an open platform for the travelling kennel.
 * The driver's hands and the horse's bit, not an estimated head position,
 * determine both ends of the leather lines. */
export function cab(d:Direction, cargo=false) {
  const {s} = d
  const root = hinge(s.live,cargo ? 'Luggage cab' : 'The four-wheeler')
  build(root,'Shafts, splashboard and driving box',shafts)
  const wheels = runningGear(root,'iron',russet,cargo ? 1.032 : .851,
    [cargo ? -1.011 : -.942,cargo ? .516 : .584],[1.063,.459])
  build(root,cargo?'Slatted carry deck':'Clarence · glass and green coachwork',cargo?dray:glasshouse)
  letters(root,'421',[0,1.114,1.749],.271,.122,'#ffe1a4','#151515')
  const door = cargo ? undefined : hinge(root,'Door of the cab',[.68,.581,.351],cabDoor)
  if (door) {
    const far = door.clone()
    far.position.x = -.68
    root.add(far)
  }
  const coachman = d.actor('coachman',0,0,0,'sit')
  const horse = animal(s,'horse')
  const body = obstacle(s,root,cargo?2.23:1.904,3.101,0,.223)
  const horses = obstacle(s,root,1.074,3.307,0,3.365)
  const wing = door && obstacle(s,door,.097,.68,0,-.346)
  const reins = signs.map(k=>{
    const master = hinge(s.live,'Rein',[0,0,0],m=>{
      m.rod(leather,[0,-.052,0],[0,.052,0],.0064,.0063,6)
    })
    const links = sequence(22,i=>{
      if (!i) return master
      const g = master.clone()
      s.live.add(g)
      return g
    })
    return () => {
      const a = coachman.hand(k>0?'left':'right',point(root,k*.194,1.943,1.481),1,.91,.86)
      const bit = point(horse.jaw,k*.108,0,0)
      let start = a
      links.forEach((g,i)=>{
        const u=(i+1)/links.length
        const b = a.clone().lerp(bit,u).addScaledVector(
          vec(k*.206*cos(u*1.3),-.129,0).applyQuaternion(root.quaternion),sin(pi*u))
        g.visible = root.visible
        span(g,start,b,.102)
        start=b
      })
    }
  })
  d.contact(()=>{ for (const line of reins) line() })
  function drive(x:number,z:number,yaw:number,distance:number,speed:number,t:number,open=0) {
    root.position.set(x,0,z)
    root.rotation.y = yaw
    wheels(distance)
    if (door) door.rotation.y = -open*1.5
    horse.root.position.copy(point(root,0,0,3.521))
    horse.root.rotation.y = yaw
    horse.sample({phase:t,walk:speed,stride:distance/1.87,tail:.3+.42*speed,
      pitch:.058+.077*speed*cos(distance*6.75),turn:.051*sin(t*.71)*(1-speed)})
    aboard(coachman,root,0,.934,1.114)
    coachman.mood.bend = .061*speed
    coachman.watch(point(root,0,1.41,6.8))
    body(); horses(); wing?.()
  }
  return {root, drive, door, coachman, horse}
}
