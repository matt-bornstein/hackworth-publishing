import { Vector3 } from 'three'
import { brass, bronze, tone } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type Workshop } from '../../../furniture/workshop'
import { Growth, leaves, plant, pose, radial as shoot } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { half, random } from '../../../world/workshop'
import type { Air } from './air'
import { offing } from './boats'
import { beacon } from './lights'
import { flightMarks } from './marks'
import { geology, rock, seaArch, shells } from './rocks'
import { ocean } from './sea'
import { seamanship } from './seamanship'
import { copper, flint, frame, hemp, iron, make, oak, origin, plank, station, stone } from './studio'
import { tower } from './tower'

const { sin,cos,abs,hypot,max } = Math
const tide = flightMarks.sea

/** The soundings end in an almost vertical cleft beneath the landing;
 * keep the entire descent, including the last metre, over deep water. */
function bed(x: number,z: number) {
  const d = hypot(max(0,abs(x)-7.43),max(0,abs(z-8.21)-5.06))
  const groove = .16*cos(3*x+2*z)+.078*sin(7*z-x*5)+.031*cos(15*x+9*z)
  return -.677-6.82*Math.min(1,max(0,(d-1.14+groove)*1.085))+.321*groove
}

function skerries(s: Stage) {
  const rng = random(1802), shore = station(s.fixed,'Tide line · rock pools and the wash of the sea')
  make(shore,'A sea stack · the undercut lip',m=>{
    m.patch(flint,138,106,(u,v)=>{
      const x = 23*(u-.5), z = 17-18*v
      return [x,bed(x,z),z,.771+.229*sin(x*1.7+z),x,z]
    })
  },undefined,{prism:['reef',2.3,.89]})
  const crags = [], distant = [], strata = []
  for (let i=0;i<152;i++) {
    const k = i%2===0?-1:1
    const side = i<68
    const x = side?k*(8.9+rng()*.75):17.7*(rng()-.5)
    const z = side?1.9+12.32*rng():8.2+6.27*k
    const r = .37+.524*rng()
    crags.push(rock(x,tide-.8,z,r,1.04+3.76*rng(),r*.93,2.4*i,.146*cos(i)))
    if (side || Math.abs(x)>5) {
      for (let j=0;j<3;j++) {
        const r1 = .23+.67*rng()
        strata.push(rock(x+(rng()-.5)*2.8,tide-.59,z+(rng()-.5)*2.8,r1,.31+rng(),r1*.56,rng(),.22))
      }
    }
  }
  geology(shore,'The rock below the light · wave-cut ledges',crags)
  geology(shore,'Teeth of the reef',strata,false)
  make(shore,'Water through the twin stacks',seaArch,[frame(29,tide,-41,-.511),frame(-44,tide,11,1.5)])
  for (const [cx,cz,r,h] of [[-32,-69,11,6],[41,-44,7,6],[84,-14,16,7],[83,39,11,4],
    [11,74,9,5],[-38,49,18,10],[-59,3,11,7],[-88,-37,7,14],[66,-109,17,12],[-14,-133,12,7]]) {
    for (let j=0;j<29;j++) {
      const t = j/29, x = r*(2*t-1), z = .37*r*sin(2*t+3.1*cx)+2*rng()
      const width = 1+2.12*rng()
      distant.push(rock(cx+x,tide-1,z+cz,width,1.84+h*sin(pi*t)*(.5+.66*rng()),
        width*(1+rng()),2.4*j,-.19+.29*rng()))
    }
  }
  geology(s.fixed,'Volcanic needles in the morning haze',distant,false)
}

function stanchion(m: Workshop) {
  m.block(iron,[0,.033,0],[.228,.067,.218],.011)
  for (const k of signs) for (const j of signs) screw(m,[k*.083,.069,j*.073],.014,brass)
  m.turn(iron,origin,[[.052,.081],[.084,.097],[.133,.089],[.194,.046],[.432,.046],
    [.438,.063],[.48,.061],[.511,.046],[.892,.041],[.931,.063],[1.036,.064],[1.069,.044]],20)
  m.bead(brass,[0,1.075,0],[.071,.057,.071],20,9)
  for (const y of [.108,.448,.938,1.037]) m.hoop(bronze,[0,y,0],y<.2?.091:.062,.007,22,8)
  m.at([0,.231,.066],front,()=>m.hoop(iron,origin,.057,.013,26,9))
  m.tube(hemp,sequence(194,i=>{
    const a = tau*6.25*i/193
    return [.069*sin(a),.921+.117*i/193,.069*cos(a)]
  }),.011,10,0,false,.116)
}

function cables(m: Workshop) {
  for (const y of [.471,1.017]) {
    m.tube(hemp,sequence(194,i=>{
      const u = i/193
      return [1.436*(u-.5),y-(y<.8?.179:.094)*sin(pi*u),.014*sin(tau*u)]
    }),y<.8?.021:.029,15,0,false,.163)
  }
}

function bollard(m: Workshop) {
  m.block(iron,[0,.045,0],[.527,.101,.547],.026,.056)
  m.turn(iron,origin,[[.098,.245],[.116,.216],[.164,.163],[.483,.157],[.522,.193],
    [.539,.239],[.614,.237],[.652,.233],[.694,.171],[.709,.102]],40)
  radial(8,a=>screw(m,[.234*sin(a),.101,.234*cos(a)],.019,bronze))
  m.hoop(copper,[0,.602,0],.239,.01,42,8)
  m.tube(hemp,sequence(452,i=>{
    const a = tau*4.77*i/451
    return [.193*sin(a),.222+.264*i/451,.193*cos(a)]
  }),.028,15,0,false,.164)
}

function pier(s: Stage) {
  const g = station(s.fixed,'The open slip · winch, bollards and rope walks')
  make(g,'Basalt cheeks to the slip',m=>{
    m.block(flint,[0,-.541,8.221],[17.838,.946,13.14])
    m.block(tone(iron,.57),[0,-.086,8.207],[17.703,.046,12.992])
    m.block(flint,[0,.064,1.692],[6.4,.218,.223],.018)
    m.rod(copper,[-3.181,.163,1.689],[3.181,.163,1.689],.017,.017,16)
    for (let i=-20;i<=20;i++) screw(m,[.15*i,.174,1.746],.009,brass)
  })
  const blocks = [], stonework = [], seaLife = []
  for (const k of signs) {
    const x = k*8.881
    for (let i=0;i<24;i++) {
      blocks.push(frame(x,0,8.166+.547*(i-11.5),half))
    }
    for (let i=0;i<33;i++) {
      const z = k===1?14.696:1.68
      blocks.push(frame(.546*i-8.735,0,z,0))
      if (i>9 && i<23 && k<0) continue
      stonework.push(frame(.546*i-8.735,0,z))
      seaLife.push(frame(.546*i-8.735,-.171,z))
    }
  }
  make(g,'Granite cornerstones · chisel and tool marks',m=>{
    m.block(flint,[0,-.211,0],[.539,.419,.375],.018)
    m.block(stone,[0,-.476,0],[.537,.132,.423],.014)
    m.block(flint,[0,-.773,0],[.538,.476,.369],.009)
  },blocks)
  make(g,'Bolt plates on the edge',m=>{
    m.block(iron,[0,.011,0],[.429,.024,.087],.006)
    for (const k of signs) screw(m,[k*.159,.022,0],.023)
  },stonework)
  for (const sf of seaLife) sf.multiply(frame(0,0,-.199,-pi,half))
  shells(g,seaLife)
  const spans = [], feet = []
  for (const [x,z,a,n,w] of [[0,14.688,pi,12,17.76],[5.976,1.676,0,4,5.806],
    [-5.976,1.676,0,4,5.806],[8.88,8.182,-half,9,13.012],[-8.88,8.182,half,9,13.012]]) {
    for (let j=0;j<n;j++) {
      const point = (i: number) => frame(x+w*(i/n-.5)*cos(a),0,z-w*(i/n-.5)*sin(a),a)
      feet.push(point(j))
      spans.push(point(j+.5).scale(new Vector3(w/n/1.436,1,1)))
      if (j===n-1 && a===0 && x<0) feet.push(point(j+1))
    }
  }
  make(g,'Close-laid cable, two heights',cables,spans)
  make(g,'Bronze caps and loose mooring rings',stanchion,feet)
  make(g,'Mooring bitts',bollard,signs.map(k=>frame(k*3.485,0,2.354)))
  for (const k of signs) s.block(3.485*k,2.354,.561,.581)
}

function floor(s: Stage) {
  const g = station(s.fixed,'Shivering timbers · the landing')
  const boards = [], cobbles = [], plugs = []
  const rng = random(4761)
  for (let i=0;i<60;i++) {
    const z = 1.724+.215*(i+.5), n = i<17?6:3
    for (let j=0;j<n;j++) {
      const x = -8.784+2.928*(j+.5)
      boards.push(frame(x,0,z))
      for (const k of signs) {
        plugs.push(frame(x+1.388*k,0,z+.046),frame(x+1.388*k,0,z-.046))
      }
    }
    if (n===6) continue
    for (let j=0;j<13;j++) cobbles.push(frame(.676*(j+.5),0,z))
  }
  make(g,'The upper deck · oak and black caulking',m=>{
    m.block(plank,[0,-.043,0],[2.922,.086,.211],.006)
    for (const k of signs) {
      m.rod(tone(iron,.36),[-1.462,-.009,k*.106],[1.462,-.009,k*.106],.004)
      for (let j=0;j<4;j++) {
        const x = k*(.19+1.08*rng()), z = -.07+.14*rng()
        m.tube(tone(oak,.37),[[x,0,z],[x+.044,.001,z+.002],[x+.137,0,z-.003]],.0012,4)
      }
    }
  },boards)
  make(g,'Dark spikes · clenched and plugged',m=>{
    m.disc(tone(iron,.28),origin,.014,.002)
    screw(m,[0,.001,0],.011,bronze)
  },plugs)
  make(g,'Salted flagstones of the tower apron',m=>{
    m.block(flint,[0,-.047,0],[.667,.094,.208],.009)
  },cobbles,{prism:['paving',1.69,.62]})
}

/** Pockets of wind-pruned thrift and scurvy grass set against the stone
 * apron. The same travel wave reaches the leaves and their shadows. */
function thrift(s: Stage) {
  const tuft = new Growth(p=>.14*Math.max(0,p.y)**1.24)
  const rng = random(141)
  for (let j=0;j<14;j++) {
    const a = j*2.4
    tuft.blade(shoot(a,.042),shoot(a,.11+rng()*.061,.11+.08*rng()),.016,.052,0x8d9942,5,2,a)
  }
  const top = new Vector3(.046,.328,0)
  tuft.sweep([new Vector3(),new Vector3(-.013,.11,.013),top],[.006,.004,.003],5,0xb1ae60)
  for (let i=0;i<15;i++) {
    const a = 2.4*i, t = i/15
    tuft.blade(top,shoot(a,.047*t+.002,.056-.045*t),.009,.014,i%2?0xf1a3ba:0xffe4dc,3,1,.37)
  }
  const tips = plant(s.fixed,tuft.finish('Thrift · the pink edge of an exposed headland'),leaves(),120)
  const rows = [[-7.886,5.927],[7.927,12.131]]
  rows.forEach(([x,z],j)=>{
    for (let i=0;i<60;i++) {
      const p = new Vector3(x+.484*(rng()-.5),.372,z+1.708*(rng()-.5))
      tips.setMatrixAt(j*60+i,pose(p,.3*rng(),.31*rng(),.61+rng()*.69))
    }
    s.block(x,z,.889,2.231)
  })
  make(s.fixed,'Sunken crevices of the apron',m=>{
    m.block(flint,[0,.187,0],[.677,.376,1.976],.037)
    for (const k of signs) {
      m.block(stone,[.319*k,.336,0],[.095,.213,2.021],.022)
      m.block(stone,[0,.336,.968*k],[.612,.213,.092],.021)
    }
  },rows.map(([x,z])=>frame(x,0,z)),{prism:['moss',1.36,.35]})
}

export function crossing(s: Stage, sky: Air) {
  s.bounds = [-8.6,8.6,1.95,14.4]
  s.heightAt = ()=>0
  ocean(s,sky,tide,bed)
  skerries(s)
  offing(s)
  pier(s)
  floor(s)
  tower(s,sky)
  seamanship(s)
  thrift(s)
  beacon(s,[-4.65,3.05,2.95],true)
  s.hideaway(-7,12.8,pi)
}
