import type * as T from 'three'
import { paint } from '../../furniture/finishes'
import { oval, signs, type XY } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { group, half } from '../workshop'
import { black, brass, Detail, iron, lamp, matte, trim } from './detail'
import { barrel, crate, derrick } from './freight'
import { smoke } from './industrial'

const timber=paint('veneer',0x866240), ironwork=iron(0x454849), red=iron(0x8b3721)
const cream=matte(0xdec69c)

function lighter(m:Detail) {
  // Scow alongside the loading platform, its gunwale held by tire fenders.
  m.mould(ironwork,[0,0,0],[[-.41,oval(11.92,3.39,.358)],[.642,oval(12.99,3.895,.427)],
    [.867,oval(13.16,3.99,.443)]])
  m.block(timber,[0,.887,0],[12.677,.061,3.714])
  for (const k of signs) {
    m.block(black,[0,.983,k*1.869],[12.756,.291,.176])
    for (let i=-2;i<=2;i++) m.at([i*2.39,.6,k*2.028],[half,0,0],()=>m.hoop(black,[0,0,0],.249,.078,17))
  }
  for (let i=-4;i<=4;i++) {
    const x=1.344*i
    crate(m,[x,.92,-.813],1.167)
    if(i%3) crate(m,[x,1.874,-.813],1.141)
    if(i<0) for(const z of [.477,1.207]) barrel(m,[x,.921,z])
    else m.block(timber,[x,1.212,.841],[1.19,.571,1.368])
  }
}

export function freightSlips(bank:T.Object3D,manhattan:boolean) {
  const m=new Detail()
  const piers=manhattan ? [-28.175,5.635,39.445] : [-16.905,16.905]
  for(const [i,x] of piers.entries()) {
    m.at([x,-.641,0],[0,0,0],()=>{
      m.block(timber,[0,-.217,15.63],[5.992,.43,19.42])
      for(const k of signs) {
        m.block(ironwork,[k*2.411,.019,15.412],[.118,.071,18.973])
        for(let j=0;j<9;j++) {
          const z=7.814+2.109*j
          m.disc(timber,[k*2.831,-.833,z],.212,2.368,10)
          m.disc(ironwork,[k*2.831,.301,z],.227,.143,10)
          if (j<8) m.beam(timber,[k*2.89,-1.518,z],[k*2.89,-.224,z+2.109],.196)
        }
        m.block(black,[k*3.033,-.364,15.612],[.144,.264,19.188])
      }
      m.at([0,.029,20.329],[0,(i%2===0 ? -.836 : -2.233),0],()=>derrick(m))
      for(let j=0;j<5;j++) {
        const z=9.037+j*1.409
        for(const k of signs) crate(m,[k*1.118,.018,z],1.336)
        if(j%2===0) crate(m,[1.118,1.099,z],1.336)
        else barrel(m,[0,.018,z])
      }
    })
    m.at([x+(i%2===0 ? -5.412 : 5.412),-2.312,19.67],[0,half,0],()=>lighter(m))
  }
  m.mount(bank,'coaling wharves and loaded scows')
}

export function tug(s:Stage) {
  const boat=group(s.live,0,-11.03,-21.817)
  const m=new Detail()
  // A short East River tug passing in the gap between the bridge and the
  // piers. All rigging, plumes and deck fittings travel in the hull frame.
  const lines:XY[]=[[-8.273,0],[-7.815,1.032],[-6.616,1.884],[-4.31,2.29],
    [1.121,2.422],[5.939,2.168],[7.115,1.671],[7.582,.912],[7.613,0]]
  const contour=(r:number):XY[]=>[...lines,...lines.slice(1,-1).reverse().map(([x,z]):XY=>[x,-z])]
    .map(([x,z]):XY=>[r*x,r*z])
  m.mould(red,[0,0,0],[[-1.063,contour(.814)],[.12,contour(.943)]])
  m.mould(ironwork,[0,0,0],[[.12,contour(.943)],[1.27,contour(.998)],[1.452,contour(1)]])
  m.outline(black,[0,.987,0],contour(.995),.147,7)
  m.outline(trim,[0,1.456,0],contour(1),.068)
  m.mould(cream,[-.412,0,0],[[1.441,oval(9.138,3.642,.54)],[3.221,oval(8.872,3.314,.463)]])
  m.block(timber,[-.412,3.273,0],[9.329,.146,3.634],.056,.412)
  m.block(cream,[-2.711,4.144,0],[3.662,1.711,2.975],.107)
  m.block(ironwork,[-2.711,5.041,0],[4.179,.196,3.362],.082)
  for(let j=-2;j<=2;j++) m.block(matte(0x2b4347),[-4.548,4.312,.484*j],[.041,.844,.407])
  for(const k of signs) {
    for(let j=-3;j<=3;j++) {
      const x=j*1.076-.422
      m.at([x,2.502,1.726*k],[half,0,0],()=>{
        m.disc(black,[0,0,0],.219,.096,15)
        m.hoop(brass,[0,.04*k,0],.202,.027,15)
      })
    }
    for(let j=-2;j<=2;j++) m.block(matte(0x263740),[-2.71+j*.661,4.327,k*1.49],[.573,.817,.036])
    m.block(red,[-2.711,3.814,k*1.518],[3.592,.101,.062])
    m.bead(lamp,[-2.926,5.174,k*1.254],.131)
    for(let j=-3;j<=3;j++) {
      m.rod(trim,[-.44+j*1.391,3.296,k*1.699],[-.44+j*1.391,3.869,k*1.699],.024)
      m.at([2.084*j,1.062,k*(2.409-.05*j*j)],[half,0,0],()=>m.hoop(black,[0,0,0],.329,.097,18))
    }
    m.rod(trim,[-4.724,3.873,1.707*k],[3.799,3.873,1.707*k],.027)
    m.tube(cream,[[2.927,3.306,.911*k],[2.927,4.287,.911*k],[2.771,4.493,.911*k],
      [2.439,4.516,.911*k]],[.125,.125,.176,.261],10,9)
    m.rod(black,[-5.529,7.361,0],[-4.412,3.279,1.681*k],.024)
  }
  m.turn(black,[.932,3.281,0],[[0,.853],[.166,.784],[3.977,.617],[4.064,.739],[4.297,.727]],24)
  m.disc(red,[.932,6.119,0],.707,.817)
  m.disc(trim,[.932,6.136,0],.716,.147)
  m.rod(timber,[-5.543,1.417,0],[-5.543,7.914,0],.069,.037,9)
  m.rod(black,[-5.543,7.873,0],[.92,7.237,0],.017)
  m.rod(black,[-5.543,7.782,0],[-7.94,1.394,0],.017)
  m.mount(boat,'East River tug')
  smoke(s,[[.932,7.569,0]],false,boat)
  s.ticks.push(t=>{
    boat.position.x=91-(t*2.416+102)%182
    boat.position.y=-11.03+.073*Math.sin(t*1.12)
    boat.rotation.z=.012*Math.sin(t*.91)
  })
}
