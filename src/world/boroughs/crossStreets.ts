import * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { signs, tau } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { box, contact, group, half, material, PI, plane, random, sign, surface, texture } from '../workshop'
import { black, brass, Detail, glass, iron, lamp, matte, plates, trim } from './detail'
import { barrel, crate, lorry } from './freight'
import { cistern } from './skyline'

const { cos,sin }=Math
const bronze = iron(0x564637), copper=iron(0x507162), dark=iron(0x293f3b)
const masonry=[0xd9b689,0xd9c8ac,0xb5a18d,0xb37353]

/** Mid-rise offices and hotels set back behind the narrow retail strip.
 * Every corner has a return elevation; no blank end walls down the cross street. */
function block(parent:T.Object3D,x:number,z:number,w:number,d:number,floors:number,kind:number,night:boolean) {
  const g=group(parent,x,0,z)
  const m=new Detail(), rand=random(x*317+z*711)
  const wall=surface((['stone','ivory','gray','brick'] as const)[kind])
  const stone=matte(masonry[kind]), p=paint('damask')
  const h=4.601+floors*2.823
  box(g,wall,w,h,d,0,h*.5,0)
  for (let i=0;i<4;i++) {
    const width=i%2 ? d : w, depth=i%2 ? w : d
    const n=Math.floor(width/2.193)
    m.at([0,0,0],[0,half*i,0],()=>{
      for(let j=0;j<n;j++) {
        const x=width*((j+.5)/n-.5)
        m.panel(dark,[x,2.114,depth*.5+.026],1.639,3.637)
        m.panel(p,[x,2.081,depth*.5+.051],1.533,3.297,[4*(j%4),night ? 8 : 0,4,8])
        m.block(bronze,[x,2.413,depth*.5+.109],[1.594,.087,.074])
        const edge=x+width/(2*n)
        m.block(stone,[edge,2.103,depth*.5+.073],[.411,4.174,.412])
        m.block(trim,[edge,4.037,depth*.5+.097],[.537,.261,.468])
        if(kind%2) m.block(tone(stone,.76),[edge,h*.5,depth*.5+.126],[.232,h,.206])
        for(let r=0;r<floors;r++) {
          const y=5.612+2.823*r
          const lit=night && rand()<.48
          m.panel(p,[x,y,depth*.5+.038],1.287,1.967,[4*Math.floor(rand()*4),lit ? 8 : 0,4,8])
          if (i>1) continue
          m.block(stone,[x,y-.987,depth*.5+.144],[1.567,.106,.352])
          m.block(bronze,[x,y,depth*.5+.094],[.048,1.972,.091])
          if(r%3===0) m.block(trim,[x,y+1.154,depth*.5+.087],[1.566,.146,.313])
        }
      }
      for(const y of [4.301,h-.349,h]) m.block(stone,[0,y,depth/2+.147],[width+.559,.236,.711])
    })
  }
  m.block(dark,[0,h+.147,0],[w+.422,.188,d+.425])
  m.block(stone,[0,h+.703,0],[w-.38,1.011,d-.38])
  if(kind%2) cistern(m,[w*.21,h+1.143,-d*.217],1.393)
  if(kind===0) {
    // A lantern and ribbed bronze dome above the bank at the intersection.
    m.turn(stone,[0,h+.934,0],[[0,3.573],[.447,3.668],[.626,3.38],[1.095,3.31]],24)
    m.disc(dark,[0,h+3.458,0],2.678,3.771,24)
    for(let i=0;i<16;i++) {
      const a=i*tau/16
      m.turn(trim,[2.933*sin(a),h+1.917,2.933*cos(a)],[[0,.232],[.219,.146],[3.281,.15],[3.614,.233]],10)
      m.tube(copper,Array.from({length:9},(_,j)=>{
        const r=3.442*cos(j*PI/16)
        return [r*sin(a),h+6.161+3.614*sin(j*PI/16),r*cos(a)]
      }),.054,6)
    }
    m.disc(stone,[0,h+5.716,0],3.531,.547,24)
    m.turn(copper,[0,h+5.865,0],[[0,3.488],[.424,3.45],[1.719,3.047],[2.672,2.297],[3.482,1.217],[3.907,.25],[5.331,.087]],24)
    m.bead(brass,[0,h+11.228,0],.203)
  }
  const windows=material('cross-street lights '+night,()=>{
    const map=texture('city-windows')
    return night ? new T.MeshBasicMaterial({map,color:new T.Color(1.398,1.079,.831)}) :
      new T.MeshStandardMaterial({map,roughness:.33,metalness:.38})
  })
  m.mount(g,'hotel and bank elevations',{damask:windows})
}

function advert(m:Detail,x:number,y:number,z:number,kind:number) {
  m.at([x,y,z],[0,-half,0],()=>{
    for(const k of signs) {
      m.block(dark,[3.467*k,1.728,0],[.143,3.955,.14])
      m.beam(dark,[k*3.467,2.816,0],[k*3.473,.064,-2.866],.115)
      m.beam(dark,[k*3.41,.141,-.157],[-k*3.412,2.973,-.179],.097)
    }
    m.block(bronze,[0,2.537,0],[8.272,2.59,.267])
    m.print([8,kind,8,1],[0,2.534,.143],7.917,1.904)
    for(const k of signs) for(let j=-13;j<=13;j++) m.bead(lamp,[j*.292,2.543+k*1.118,.143],.059,6,3)
  })
}

function trafficTower(m:Detail,x:number) {
  m.at([x,0,0],[0,-half,0],()=>{
    // Elevated bronze traffic signal cabinet with an octagonal lantern.
    m.turn(dark,[0,0,0],[[0,.841],[.156,.879],[.264,.673],[.632,.631],[.726,.569],
      [2.091,.566],[2.162,.821],[2.311,.851]],8)
    m.turn(glass,[0,2.341,0],[[0,.775],[1.577,.772]],8)
    for(let i=0;i<8;i++) {
      const a=tau*i/8
      m.rod(bronze,[.77*sin(a),2.237,.77*cos(a)],[.77*sin(a),3.926,.77*cos(a)],.048)
    }
    m.turn(copper,[0,3.871,0],[[0,.89],[.152,.933],[.429,.783],[.729,.598],[1.063,.122]],8)
    m.bead(brass,[0,5.033,0],.128)
    for(let i=0;i<4;i++) m.at([0,3.972,0],[0,half*i,0],()=>{
      m.block(dark,[0,0,.832],[.929,.35,.261])
      for(let j=-1;j<=1;j++) {
        const active=j===(i%2 ? 1 : -1)
        const lens=active ? paint('filament',i%2 ? 0xa8db7c : 0xff5323) : black
        m.bead(lens,[.279*j,0,.968],[.108,.106,.061],10,6)
      }
    })
    m.dial(plates.clock,[0,1.465,.586],.411)
    m.beam(black,[0,1.466,.612],[.198,1.31,.612],.023)
    m.beam(black,[0,1.466,.612],[-.189,1.759,.612],.014)
  })
}

export function crossStreets(s:Stage) {
  for(const k of signs) {
    const g=group(s.fixed,0,0,0,k>0 ? 0 : PI),m=new Detail()
    for(const d of signs) {
      const avenue=group(g,42.491,0,d*27.972,half)
      plane(avenue,surface('street',0xc6b9a5),47.31,6.18,0,.002,0,true)
      for(const u of signs) box(avenue,surface('pavement'),47.314,.133,2.532,0,-.031,u*4.24)
      box(g,surface('pavement'),10.996,.144,4.19,52.377,-.026,6.38*d)
      block(g,52.027,d*15.247,9.581,13.613,5+(d===k ? 2 : 0),d===k ? 0 : 3,s.late)
      block(g,51.778,d*29.978,9.131,15.691,6,d>0 ? 1 : 2,s.late)
      block(g,29.557,d*25.741,14.122,15.658,8,d>0 ? 3 : 1,s.late)
      block(g,10.378,d*27.023,20.263,14.863,d>0 ? 9 : 7,2,s.late)
      m.at([47.113,3.051,d*13.461],[0,-half,0],()=>{
        m.block(bronze,[0,.087,0],[7.418,.757,.304])
        m.print([8,d>0 ? 3 : 5,8,1],[0,.089,.163],7.175,.642)
        m.at([0,-.547,.799],[.213,0,0],()=>m.block(dark,[0,0,0],[7.44,.137,1.617]))
      })
    }
    advert(m,32.73,k===1 ? 16.531 : 13.441,-13.287,k>0 ? 4 : 1)
    trafficTower(m,42.447)
    s.block(k*42.447,0,1.764,1.764)
    // The moving cab uses the other side of the street in both directions.
    m.at([30.328,.005,-3.113*k],[0,k>0 ? 0 : PI,0],()=>lorry(m,true))
    contact(g,30.328,.005,-3.113*k,6.433,2.64)
    s.block(k*30.328,-3.113,4.718,1.907)
    for(let j=0;j<4;j++) {
      const x=27.592-.696*j
      crate(m,[x,.057,-5.027*k],.663)
      if (!(j%2)) crate(m,[x,.601,-5.027*k],.559)
    }
    barrel(m,[28.605,.057,-4.973*k])
    s.block(26.545*k,-5.027,2.793,.671)
    s.block(28.605*k,-4.973,.684,.684)
    const marquee=group(g,46.978,6.371,-9.785,-half)
    sign(marquee,k>0 ? 'METROPOLITAN BANK' : 'HOTEL  •  CARLTON',5.387,.762,0,0,0)
    m.block(bronze,[47.087,6.371,-9.785],[.191,.931,5.543])
    m.mount(g,'the next intersection')
  }
}
