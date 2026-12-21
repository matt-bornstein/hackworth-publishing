import { road } from '../gatsby/score'
import type { Group } from 'three'
import { paint } from '../../furniture/finishes'
import { signs, type P } from '../../furniture/workshop'
import { actor, alternate, pace } from '../acting'
import { black, brass, Detail, iron, matte, nickel, plates, trim } from '../boroughs/detail'
import { barrel, crate } from '../boroughs/freight'
import { board, bolt, panel, rivet } from '../boroughs/relief'
import type { Stage } from '../stage'
import { group, half, PI, random, sign } from '../workshop'
import { hat } from './millinery'

const { sin,cos }=Math
const green=iron(0x304b3e),steel=iron(0x454445),cherry=paint('veneer',0x663621)
const straw=paint('veneer',0xb1894c)

/** Pedestrians and roadside activities move in the street's frame. Wrap a
 * complete group on a *double* pitch, behind the observer's furthest walk,
 * so we see a different cast at the next instance of the same building. */
function pass(s:Stage,period:number,x:number,y:number,z:number) {
  const g=group(s.live,x,y,z)
  road(s,d=>{g.position.x=period/2-(period*1.5-x+d)%period})
  return g
}

function roadsideMarket(m:Detail,fruit:boolean) {
  const blue=paint('batiste',fruit ? 0xb13128 : 0x234662)
  m.block(cherry,[0,.09,.051],[6.27,.246,3.659])
  for(let i=-8;i<=8;i++) m.at([0,.213,i*.211],[-half,0,0],()=>board(m,straw,6.21,.206,.029,i))
  for(const d of signs) {
    for(const k of signs) {
      m.block(green,[d*2.944,1.59,k*1.52],[.147,3.174,.144])
      m.beam(green,[2.944*d,2.028,k*1.52],[2.196*d,2.909,k*1.52],.131)
      m.beam(green,[2.944*d,2.122,k*1.52],[2.944*d,2.947,k*.666],.111)
    }
    m.block(green,[0,2.93,1.516*d],[6.329,.224,.141])
    m.at([0,3.236,d*1.026],[d*.287,0,0],()=>m.block(steel,[0,0,0],[6.804,.118,2.409]))
    m.block(cherry,[d*2.93,.626,-.42],[.144,.961,2.16])
  }
  for(let j=-10;j<=10;j++) {
    const p=j%2 ? blue : trim, x=j*.321
    m.patch(p,7,5,(u,v)=>[x+.321*(u-.5),2.736+v*.861+.037*sin(u*PI),2.488-v*2.461,.781+.217*sin(u*PI),u,v])
    m.patch(p,10,2,(u,v)=>[x+.321*(u-.5),2.741-(1-v)*(.159+.111*sin(PI*u)),2.483+.041*sin(u*PI)])
  }
  m.block(green,[0,3.493,1.839],[4.81,.646,.153],.033)
  m.block(cherry,[0,.561,1.227],[5.179,.741,.747],.023)
  for(let i=-3;i<=3;i++) {
    const x=.711*i
    panel(m,straw,cherry,[x,.604,1.619],.656,.594,.052)
    m.at([x,1.008,1.16],[.192,0,0],()=>{
      m.block(straw,[0,0,0],[.691,.07,.753])
      for(const k of signs) m.block(cherry,[.327*k,.086,0],[.033,.174,.762])
      m.block(cherry,[0,.079,.346],[.691,.158,.066])
      if(fruit) {
        const p=matte([0xaf3f24,0xe0a844,0x8b953e][(i+3)%3])
        for(let j=-1;j<=1;j++) for(let n=-1;n<=1;n++) {
          m.bead(p,[.184*n,.141+.019*cos(j+n),j*.182],[.092,.087,.093],10,6)
          m.rod(green,[.184*n,.209,j*.18],[.184*n+.016,.266,j*.18],.009)
        }
      } else for(let j=-1;j<=1;j++) {
        const u=j*.187
        m.turn(iron(i%2 ? 0xaa381d : 0x837331),[u,.043,.044],[[0,.079],[.29,.079],[.321,.057],[.381,.044]],14)
        m.disc(nickel,[u,.442,.044],.051,.049,14)
        m.print(plates.oil,[u,.218,.129],.138,.218)
      }
    })
    for(const k of signs) bolt(m,brass,[x+k*.236,.556,1.677],.023)
  }
  for(let i=-2;i<=2;i++) {
    crate(m,[i*1.102,.239,-1.124],.886)
    if(i%2) crate(m,[i*1.108,.96,-1.11],.843)
    else barrel(m,[i*1.103,.963,-1.116])
  }
}

export function produce(s:Stage,root:Group,pitch:number,copies:P[]) {
  const m=new Detail()
  m.at([20.336,0,11.317],[0,PI,0],()=>roadsideMarket(m,true))
  m.at([-8.442,0,-10.931],[0,0,0],()=>roadsideMarket(m,false))
  m.mount(root,'fruit stand and country oil depot',{},copies)
  const rand=random(482)
  for(const k of signs) {
    for(let i=0;i<82;i++) {
      const x=(i+.5)*pitch/82-pitch*.5,z=5.177*k
      m.block(matte(i%3 ? 0xb9aa92 : 0x92836e),[x,-.026,6.226*k],[pitch/82-.009,.099,.202],.008)
      for(let j=0;j<13;j++) {
        const u=x+.994*rand()-.497
        m.bead(matte(j%2 ? 0x887963 : 0xd2bea3),[u,-.01,z+.732-rand()*1.46],[.023,.021+rand()*.011,.034],6,3)
      }
      if(i%9) continue
      m.block(black,[x,.013,6.007*k],[.561,.018,.233])
      for(let j=-6;j<=6;j++) m.block(steel,[x+j*.042,.023,6.007*k],[.023,.013,.231])
    }
  }
  m.mount(root,'culverts and crushed stone',{},copies)
  for (const [x] of copies) {
    sign(root,'MOTOR OILS   •   AIR',4.427,.537,x-8.442,3.493,-9.008,'#26394e')
    const g=group(root,x+20.336,3.493,9.396,PI)
    sign(g,s.id==='driving' ? 'BERRIES    •    CREAM' : 'LONG ISLAND PEACHES',4.437,.537,0,0,0,'#7d241e')
  }
  s.company.push(()=>{
    const market=pass(s,pitch*2,20.336,.239,11.317)
    const workshop=pass(s,pitch*2,-8.442,.239,-10.931)
    actor(s,'lady',0,0,0,pace([-1.87,-.264],[1.766,-.264],[2.021,-1.268],'reach',4.7,.53),
      {parent:market,name:'A fruit seller',color:'#b9684c',fit:hat(s,'straw',0x416b44)})
    actor(s,'guest',1.318,.116,[1.371,1.347],alternate(4.9,'reach','idle'),
      {parent:workshop,name:'The oil merchant',color:'#74745c',fit:hat(s,'cloth',0x665b42)})
  })
}

/** Walkway outside the main bridge lattice, with the girder toe under the
 * decking. It runs outboard of the deep cantilever supports at each pier. */
export function catwalk(m:Detail,pitch:number,close:boolean) {
  const n=8
  for(let j=0;j<10;j++) m.block(cherry,[0,.114,-.547-.267*j],[pitch,.141,.264])
  for(const k of signs) m.block(steel,[0,.026,-1.794+1.224*k],[pitch,.187,.143])
  for(let i=0;i<n;i++) {
    const x=pitch*(i/n-.5)
    m.beam(steel,[x,-1.831,-.23],[x,.009,-2.896],.147)
    m.block(steel,[x,-.663,-.31],[.18,2.103,.177])
    m.turn(green,[x,0,-3.012],[[.176,.094],[.368,.082],[.432,.046],[1.177,.052],[1.246,.081]],12)
    if(close) {
      m.bead(brass,[x,1.277,-3.012],.067)
      for(let j=-1;j<=1;j++) rivet(m,nickel,[x,.276+j*.047,-2.935],.019)
      for(let j=1;j<6;j++) m.block(steel,[x+pitch*j/(6*n),.73,-3.013],[.028,.914,.039])
    }
  }
  for(const y of [.316,.847,1.172]) m.block(green,[0,y,-3.012],[pitch,.063,.063])
  if(close) m.rod(brass,[-pitch/2,1.209,-3.012],[pitch/2,1.209,-3.012],.024)
}

export function footTraffic(s:Stage,pitch:number,elevated:boolean) {
  s.company.push(()=>{
    const south=pass(s,pitch*24,14.711,elevated ? .051 : .185,elevated ? 7.731 : 8.471)
    const north=pass(s,pitch*24,elevated ? 3.715 : -12.947,elevated ? .051 : .185,elevated ? -8.463 : -8.521)
    actor(s,'lady',0,0,0,pace([0,0],[5.421,0],[0,-3],'listen',3.49),
      {parent:south,name:elevated ? 'A shopper in Astoria' : 'A walker above the East River',color:'#a35d54',fit:hat(s,'cloche',0x682e39)})
    actor(s,'guest',0,0,0,pace([-.876,0],[-6.72,0],[0,0],'listen',3.76,2.1),
      {parent:north,name:'A Queens compositor',color:'#53483a',fit:hat(s,'cloth',0x63492d)})
    actor(s,'guest',.483,0,elevated ? 0 : PI,'idle',
      {parent:north,name:elevated ? 'A man by the elevated' : 'A man watching the river',color:'#835d42'})
    if(elevated) {
      const vendor=pass(s,pitch*24,31.216,.052,-8.132)
      actor(s,'lady',-.697,0,[.866,.334],alternate(),{parent:vendor,name:'A neighbour in Astoria',color:'#2c4a43'})
      actor(s,'guest',.866,.334,[-.697,0],alternate(5.7,'reach'),{parent:vendor,name:'A man asking directions',color:'#93765a',prop:'letter'})
    }
  })
}
