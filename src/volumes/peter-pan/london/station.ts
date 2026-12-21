import * as T from 'three'
import { brass, ivory, tone } from '../../../furniture/finishes'
import { rosette, screw } from '../../../furniture/ornament'
import { front, pi, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { scroll } from '../../../world/grounds/forge'
import { bench, luggage } from '../../../world/grounds/sculpture'
import { postbox } from '../../../world/interiors/collections/voyage'
import { floor, parcel } from '../../../world/interiors/collections/shop'
import { dial } from '../../../world/interiors/heirlooms/bench'
import type { Stage } from '../../../world/stage'
import { box, half, surface } from '../../../world/workshop'
import { stock } from '../materials'
import type { Visit } from '../story'
import { ash, bronze, build, enamel, frame, glass, iron, letters, oak, origin, station, stone } from './atelier'
import { wall } from './courses'
import { arch } from './joinery'

/** British standard gauge. The rail head and the edge of the platform
 * are independent surfaces: there is room for the carriage footboard. */
function permanentWay(g:T.Group) {
  box(g,stock('granite',0x797369,1.53,.52),14,.374,112,36,-1.311,0)
  box(g,stock('limestone',0x756960,1.43,.39),.229,1.167,84,32.052,-.589,0)
  box(g,stock('limestone',0xa49686,1.34,.38),4.147,1.156,85,41.199,-.581,0)
  for (const centre of [33.8,37.5]) {
    const sleepers=sequence(105,i=>frame(centre,-1.067,(i-52)*.724))
    build(g,'Creosoted oak, cast chairs and square-headed dogs',m=>{
      m.block(tone(oak,.42),origin,[2.593,.14,.244],.014)
      for (const k of signs) {
        const x=k*.7525
        m.block(iron,[x,.08,0],[.352,.059,.204],.007)
        for (const j of signs) {
          m.block(iron,[x+.061*j,.137,0],[.067,.059,.144],.007)
          m.disc(bronze,[x+.132*j,.124,0],.023,.043,6)
        }
      }
    },sleepers)
    build(g,'Bullhead rail · 4 ft 8½ in between the faces',m=>{
      for (const k of signs) {
        const x=centre+.7525*k
        m.block(iron,[x,-.94,0],[.022,.143,93])
        m.block(iron,[x,-.991,0],[.08,.034,93],.005)
        m.block(tone(iron,1.819),[x,-.873,0],[.07,.046,93],.008)
      }
    })
  }
  build(g,'The platform face and the coping stones',m=>{
    for (let j=-25;j<26;j++) {
      m.block(stone,[32.094,-.076,j*1.341],[.186,.152,1.337],.009)
      m.block(iron,[32.154,-.263,j*1.341],[.041,.079,.679],.009)
    }
  })
}

function rib(m:Workshop) {
  for (const k of signs) {
    const x=k*6.831
    m.turn(iron,[x,0,0],[[0,.213],[.154,.192],[.216,.138],[.311,.142],[.367,.116],
      [4.372,.078],[4.457,.106],[4.539,.096],[4.656,.187],[4.768,.179]],22)
    m.hoop(brass,[x,4.421,0],.103,.009)
    m.at([x,3.487,0],origin,()=>{
      scroll(m,iron,[[0,0],[-.253*k,.735],[-.635*k,1.113],[-1.436*k,1.338],
        [-1.882*k,1.318],[-2.09*k,1.139],[-1.977*k,.948],[-1.736*k,1.022]],0,.064,.111,31)
    })
    rosette(m,[x-.576*k,4.746,.047],.124,bronze)
  }
  m.block(iron,[0,4.783,0],[13.961,.116,.127],.006)
  const curve=(u:number, lift:number):P=>[6.85*Math.cos(pi*u),4.94+2.048*Math.sin(pi*u)+lift,0]
  for (const h of [0,.304]) {
    m.tube(iron,sequence(54,i=>curve(i/53,h)),.066,8)
  }
  for (let j=0;j<34;j++) {
    m.rod(iron,curve(j/34,(j%2)*.304),curve((j+1)/34,(1-j%2)*.304),.018)
    m.bead(bronze,curve(j/34,.005),.061,8)
  }
  for (let j=1;j<14;j++) {
    const p=curve(j/14,0)
    m.rod(iron,[p[0],4.79,0],p,.019)
  }
}

function arcade(s:Stage,g:T.Group) {
  // Supports clear of the centre opening: the platform and the square
  // remain one continuous walk under the spring of the brick arch.
  wall(s,'The railway company · station wall',27.32,2,half,44,8.86,[[2,0,10,7.32]],0xbd9281)
  build(g,'Station arch · stone springers',m=>{
    arch(m,5,5,2.32)
    for (const k of signs) {
      m.block(stone,[k*5.28,2.507,.07],[.581,5.014,.318],.017)
      m.block(stone,[k*5.28,4.954,.143],[.753,.214,.421],.009)
    }
    m.block(enamel(0x25443f),[0,8.126,.17],[9.631,.911,.274],.041)
  },[frame(27.061,0,0,-half)])
  letters(g,'L O N D O N    S T A T I O N',[26.746,8.126,0],9.526,.806,'#173834','#edd49c',-half)
  const places=sequence(12,i=>frame(34.75,0,(i-5)*4.196+2.1))
  build(g,'Wrought-iron roof ribs · twin bows and lattice web',rib,places)
  build(g,'Red-lead glazing bars and the panes of the train shed',m=>{
    m.at([34.75,0,0],origin,()=>{
      const bend=(u:number,z:number):P=>[6.85*Math.cos(pi*u),5.261+2.048*Math.sin(pi*u),z]
      m.patch(glass,60,1,(u,v)=>bend(u,51*v-22),false,true)
      for (let j=0;j<=30;j++) m.rod(iron,bend(j/30,-22),bend(j/30,29),.027,.027,6)
      for (let j=-10;j<14;j++) m.tube(iron,sequence(42,i=>bend(i/41,j*2.098)),.024,5)
    })
  })
  for (const t of places) {
    const z=t.elements[14]
    s.block(27.919,z,.49,.49)
  }
}

function bookingOffice(s:Stage,g:T.Group) {
  const base=station(g,'The booking clerk’s window',28.205,-9.15,half)
  s.block(28.156,-9.15,1.446,3.588)
  build(base,'Ticket bureaux · oak and etched glass',m=>{
    m.block(oak,[0,1.338,-.506],[3.472,2.676,.099],.024)
    m.block(ash,[0,.527,0],[3.47,1.054,.916],.025)
    m.block(stone,[0,1.074,.049],[3.525,.079,1.086],.014)
    for (let i=-2;i<=2;i++) {
      const x=.83*i
      m.turn(oak,[x,0,.389],[[1.113,.073],[1.241,.066],[1.302,.076],[1.349,.053],
        [2.102,.041],[2.155,.061],[2.223,.051],[2.31,.087]],14)
      m.hoop(brass,[x,1.319,.389],.074,.008)
    }
    for (let j=0;j<4;j++) {
      const x=(j-1.5)*.83
      m.block(glass,[x,1.733,.371],[.738,1.121,.011])
      for (let i=-5;i<=5;i++) {
        const y=1.105+.139*(1-Math.abs(i)/5)
        m.rod(brass,[x+.059*i,y,.413],[x+.059*i,2.291,.413],.009)
      }
      m.block(oak,[x,.503,.497],[.717,.818,.052],.024)
      m.at([x,1.712,.439],front,()=>{
        m.disc(bronze,origin,.146,.036,24)
        m.hoop(brass,[0,.017,0],.147,.012,24)
        for (const k of signs) screw(m,[k*.114,.019,0],.013)
      })
    }
    m.block(oak,[0,2.512,.012],[3.561,.514,1.051],.029)
    for (let i=-14;i<=14;i++) m.block(bronze,[.118*i,2.812,.437],[.071,.102,.205],.009)
  })
  letters(base,'BOOKING   OFFICE',[0,2.521,.541],3.241,.363,'#643729')
  floor(s,'Tickets and outgoing mail',28.09,-12.356,1.026,.626,half,postbox)
  floor(s,'Brown paper and parcel string',28.091,-13.539,1.247,.866,half,m=>{
    parcel(m,[0,0,0],.931,.318,.676)
    parcel(m,[.134,.32,-.097],.437,.209,.369,ivory,.117)
    parcel(m,[.112,.531,-.081],.396,.283,.271,oak,-.124)
  })
}

export function railway(s:Stage,v:Visit) {
  const g=station(s.fixed,'London Station · beneath the iron roof')
  permanentWay(g)
  arcade(s,g)
  bookingOffice(s,g)
  bench(s,28.827,7.672,half)
  bench(s,28.827,12.298,half)
  luggage(s,29.315,10.371,half+.14)
  build(g,'The platform clock · railway time',m=>{
    m.rod(iron,[0,.485,0],[0,1.447,0],.026)
    m.disc(iron,[0,1.374,0],.086,.146,18)
    for (const k of signs) m.at([0,0,k*.107],[0,k<0?pi:0,0],()=>{
      dial(m,origin,.501,s.late?7:v.beat==='future'?10:8,s.late?21:42)
    })
    m.at(origin,front,()=>m.disc(iron,origin,.519,.211,40))
  },[frame(30.717,3.428,-6.292),frame(30.717,3.428,14.688)])
  letters(g,'PLATFORM    1',[27.36,3.421,7.849],3.068,.554,'#1e2c3d','#f3edda',half)
  box(g,surface('pavers'),5.164,.11,93,29.573,-.119,0)
}
