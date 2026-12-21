import { road } from '../gatsby/score'
import * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P, type XY } from '../../furniture/workshop'
import { water } from '../atmosphere'
import { catwalk, footTraffic } from '../journeys/wayside'
import type { Stage } from '../stage'
import { batch, box, group, half, PI, random, surface } from '../workshop'
import { black, brass, Detail, iron, lamp, matte, nickel, plates, sash, stain, trim } from './detail'
import { warehouse } from './freight'
import { smoke } from './industrial'
import { bolt, rivet as button } from './relief'
import { cistern, skyline } from './skyline'
import { freightSlips, tug } from './wharf'

const { sin, cos }=Math
// Two asphalt repeats per panel; eight panels between the great piers.
const pitch=9.4
const steel=iron(0x596361), dark=iron(0x384748), bright=iron(0x78827d), weather=iron(0x6b4938)
const stone=matte(0x94816e), wood=paint('veneer',0x61442d), tar=matte(0x39332f)

function rivet(m:Detail,x:number,y:number,z:number,close=false) {
  const r=.033
  if(close) return button(m,bright,[x,y,z],r,10)
  m.patch(bright,7,1,(u,v)=>[x+r*(1-v)*cos(tau*u),y+r*(1-v)*sin(tau*u),z+.71*v*r],true)
}

function girder(m:Detail, [x,y]:XY,[u,v]:XY,z:number,w:number,depth:number,count=0,close=false) {
  const length=Math.hypot(x-u,y-v)
  m.at([(x+u)*.5,(y+v)*.5,z],[0,0,Math.atan2(x-u,v-y)],()=>{
    // Rolled flanges either side of an open lattice web or a solid I-web.
    for (const k of signs) {
      m.block(steel,[w*k*.5,0,0],[.048,length,depth],close ? .008 : 0)
      m.block(bright,[w*k*.5,0,depth*.5],[.083,length,.027],close ? .007 : 0)
      if(close) {
        m.block(dark,[w*k*.5,0,-depth*.5],[.083,length,.035],.006)
        m.block(dark,[k*(w*.5-.037),0,depth*.5-.051],[.037,length,.081],.009)
      }
    }
    if (!count) m.block(dark,[0,0,0],[w,length,.068])
    else for (let i=0;i<count;i++) {
      const h=length/count
      const d=i%2 ? -1 : 1
      const y=i*h-length*.5
      m.beam(steel,[-.5*w*d,y,0],[.5*w*d,y+h,0],.082,.074)
      rivet(m,.5*w*d,y+h,depth*.5+.016,close)
    }
    for(const k of signs) {
      const q=k*(length/2-.337)
      m.block(steel,[0,q,depth*.5+.018],[w+.117,.641,.043],close ? .009 : 0)
      for (const d of signs) for(let i=-1;i<=1;i++) rivet(m,d*w*.458,q+i*.216,depth*.5+.041,close)
    }
  })
}

function bearing(m:Detail,x:number) {
  // A built-up angle shoe bears on the masonry. The central pin goes
  // through both cheek plates and terminates in a castellated keeper.
  m.at([x,2.032,.278],[half,0,0],()=>{
    m.turn(dark,[0,0,0],[[0,.194],[.027,.211],[.051,.2],[.063,.153],[.091,.141],[.103,.113]],24)
    m.disc(weather,[0,.111,0],.109,.034,12)
    m.disc(bright,[0,.14,0],.074,.036,8)
    for(let i=0;i<8;i++) {
      m.at([0,0,0],[0,i*tau/8,0],()=>m.block(steel,[0,.147,.093],[.043,.071,.037],.004))
    }
  })
  for(const d of signs) {
    for(const y of [1.924,2.141]) bolt(m,bright,[x+d*.258,y,.288],.034)
    m.block(dark,[x+.297*d,.443,.317],[.087,.627,.093],.007)
    m.beam(bright,[x+.297*d,.706,.328],[x+.297*d,.181,.457],.061,.092,.008)
    for(let j=0;j<4;j++) rivet(m,x+.296*d,.24+.136*j,.373,true)
    m.at([x+d*.369,.449,0],[0,d*half,0],()=>{
      m.block(dark,[0,0,0],[.583,.482,.081],.011)
      for(let j=-1;j<=1;j++) for(const k of signs) bolt(m,steel,[j*.201,.176*k,.047],.039)
    })
  }
  m.block(bright,[x,.819,0],[.802,.039,.783],.009)
  m.block(dark,[x,.716,.333],[.679,.077,.065],.008)
  m.block(weather,[x,.391,.339],[.476,.359,.046],.006)
  for(let i=-2;i<=2;i++) for(const d of signs) button(m,bright,[x+i*.092,.391+.113*d,.364],.021,8)
}

function parapet(m:Detail) {
  const cell=pitch/25
  // Rolled steel handrail with bolted straps, not a flat bar. Each bay of
  // the lower web has a real opening with a lozenge of flat strap iron.
  m.block(bright,[0,1.043,.194],[pitch,.042,.123],.012)
  m.rod(steel,[-pitch/2,1.069,.206],[pitch/2,1.069,.206],.028,.028,12)
  m.block(bright,[0,.284,.264],[pitch,.046,.326],.009)
  m.block(dark,[0,.202,.403],[pitch,.098,.026],.005)
  for(let i=0;i<25;i++) {
    const a=cell*(i-12.5)
    const x=a+.5*cell
    for(const k of signs) {
      m.beam(bright,[a,.496,.194],[x,.496+k*.157,.194],.023,.034)
      m.beam(bright,[a+cell,.496,.194],[x,.496+k*.157,.194],.023,.034)
    }
    m.block(steel,[a,.692,.226],[.062,.132,.034],.004)
    button(m,bright,[a,.69,.244],.019,8)
    button(m,bright,[x,.202,.418],.017,8)
    if(i%5) continue
    m.turn(steel,[a,.29,.194],[[0,.079],[.05,.084],[.077,.061],[.159,.047],
      [.563,.043],[.613,.069],[.666,.063],[.743,.071]],10)
    m.block(dark,[a,.387,.241],[.154,.186,.083],.012)
    for(const k of signs) bolt(m,bright,[a,.388+.046*k,.286],.019)
  }
}

function side(m:Detail,elevated:boolean,close:boolean) {
  const x=pitch/2
  girder(m,[-x,-.103],[-x,7.431],0,.482,.443,13,close)
  girder(m,[-x,7.154],[x,7.154],0,.448,.521,11,close)
  m.block(weather,[-x,.398,0],[.694,.813,.634],.026)
  m.block(steel,[-x,.827,0],[.744,.088,.704])
  m.block(steel,[-x,.111,0],[.814,.13,.772])
  m.block(steel,[-x,2.032,0],[.654,.424,.567])
  if(close) bearing(m,-x)
  if (elevated) {
    for(const k of signs) girder(m,[x*k,4.974],[2.663*k,6.987],0,.214,.247,5,close)
    m.block(steel,[0,7.732,0],[pitch,.881,.39])
    for(let i=0;i<9;i++) m.block(dark,[-4.18+i*1.046,7.732,.25],[.06,.943,.129])
    return
  }
  for (const k of signs) {
    girder(m,[x*k,.73],[-x*k,7.417],k*.105,.237,.197,19,close)
    m.rod(black,[-x,6.41+.087*k,.128],[x,6.41+.087*k,.128],.029,.029,6)
  }
  // Splice plate and hot-riveted cover at the crossing.
  m.block(steel,[0,4.067,.211],[.981,.419,.076],.022)
  for(let i=-2;i<=2;i++) for (const k of signs) rivet(m,i*.171,4.067+.109*k,.251,close)
  if(close) parapet(m)
  catwalk(m,pitch,close)
  m.block(dark,[0,.141,.229],[pitch,.283,.329])
  for (const y of [.321,.687,1.009]) m.block(steel,[0,y,.194],[pitch,.06,.088])
  for (let j=0;j<25;j++) {
    const a=-x+j*pitch/25
    m.block(steel,[a,.66,.194],[j%5 ? .031 : .092,.761,.061])
    if (!(j%5)) m.block(bright,[a,1.061,.193],[.116,.046,.112])
  }
  for (const y of [-.643,-.176]) m.block(bright,[0,y,-.047],[pitch,.107,.912])
  m.block(dark,[0,-.36,-.047],[pitch,.472,.517])
}

function span(m:Detail,elevated:boolean,close:boolean) {
  for (const k of signs) m.at([0,0,5.971*k],[0,k<0 ? 0 : PI,0],()=>side(m,elevated,close))
  m.at([-pitch/2,0,0],[0,half,0],()=>{
    girder(m,[-6.227,7.24],[6.227,7.24],0,.462,.53,16,close)
    for(const k of signs) {
      const p=(a:number):P=>[k*(2.857+3.04*sin(a)),3.945+3.011*cos(a),0]
      for (let i=0;i<8;i++) {
        const a=i*PI/16
        const u=p(a),v=p(a+PI/16)
        m.beam(steel,u,v,.241,.283)
        if (i>0) {
          m.beam(dark,u,[k*5.936,6.926,0],.064,.11)
          rivet(m,u[0],u[1],.145,close)
        }
      }
      m.block(steel,[k*5.893,5.864,0],[.236,2.106,.682])
    }
  })
  for (const k of signs) {
    m.beam(steel,[-4.65,7.518,k*5.479],[4.65,7.518,-k*5.479],.125)
    m.block(steel,[0,7.353,3.01*k],[pitch,.381,.094])
    m.block(bright,[0,7.174,3.01*k],[pitch,.046,.241])
    for(const i of signs) {
      m.block(dark,[0,.002,3.454*k+i*.734],[pitch,.016,.121])
      m.block(nickel,[0,.011,3.454*k+i*.734],[pitch,.013,.064])
      if(close) m.block(steel,[0,.006,3.454*k+i*.734+.057],[pitch,.011,.011],.003)
    }
    // Running cables and porcelain trolley wire suspension.
    m.rod(black,[-4.7,5.303,3.494*k],[4.7,5.303,3.494*k],.017)
    m.rod(steel,[-4.7,7.112,3.494*k],[-4.7,5.304,3.494*k],.026)
    for (const y of [5.426,5.49,5.55]) m.disc(trim,[-4.7,y,3.494*k],.052,.034,8)
  }
  if (elevated) {
    for (let j=-5;j<=5;j++) m.block(wood,[.848*j,7.834,0],[.443,.263,12.144])
    for (const k of signs) m.block(steel,[0,7.885,k*2.16],[pitch,.428,3.217])
  }
  m.block(steel,[-4.59,.004,0],[.139,.011,11.42])
  if(close) {
    for(let j=-43;j<=43;j++) {
      const z=j*.13
      m.at([-4.59,.01,z],[-half,0,0],()=>{
        button(m,dark,[0,0,0],.018,7)
        m.block(dark,[j%2 ? .08 : -.08,0,0],[.107,.047,.013],.003)
      })
    }
  }
}

function cantilever(g:T.Object3D) {
  const m=new Detail(), distance=pitch*8
  // The upper chord rises in straight panels to stone piers with integral
  // towers, leaving an open central view across the river.
  for(const k of signs) m.at([0,0,k*6.292],[0,k>0 ? PI : 0,0],()=>{
    const at=(j:number):XY=>[j*pitch,10.54+.918*j*j]
    for(let i=-4;i<4;i++) {
      const p=at(i), q=at(i+1), a:XY=[p[0],7.669], b:XY=[q[0],7.669]
      girder(m,p,q,-.11,.578,.446,8)
      girder(m,p,a,0,.343,.326)
      girder(m,i<0 ? p : q,i<0 ? b : a,-.291,.275,.238)
    }
    m.block(stone,[-distance/2,-6.934,0],[6.586,13.534,5.714],.273,.416)
    m.block(trim,[-distance/2,-1.366,0],[7.187,.855,6.226],.073)
    for (const d of signs) {
      const x=-distance/2+d*1.542
      girder(m,[x,-.783],[x,27.046],-.624,1.226,1.367,20)
      m.block(bright,[x,26.703,-.621],[1.551,.623,1.662])
      m.turn(steel,[x,27.013,-.621],[[0,.941],[.561,.662],[1.827,.216],[1.896,.31],[2.862,.041]],8)
      m.bead(lamp,[x,29.922,-.621],.111)
      for (let i=0;i<7;i++) m.beam(steel,[x,3.648*i,-.627],[x-3.084*d,3.648*(i+1),-.627],.228)
    }
  })
  for (const y of [8.74,16.81,23.73]) {
    m.block(steel,[-distance/2,y,0],[2.841,.37,13.523])
    for(const k of signs) m.beam(steel,[-distance/2,y,6.623*k],[-distance/2,y+3.1,0],.276)
  }
  m.mount(g,'East River cantilever',{},sequence(5,i=>[(i-2)*distance,0,0]))
}

function pendants(g:T.Object3D,lit:boolean) {
  const m=new Detail()
  for(const k of signs) {
    m.at([0,4.566,k*5.712],[0,k>0 ? PI : 0,0],()=>{
      m.tube(dark,[[0,.373,0],[0,.796,.459],[0,.797,.79],[0,.513,1.014]],.042,7,11)
      m.beam(steel,[0,.593,.021],[0,.449,.786],.056)
      m.turn(dark,[0,.072,1.014],[[0,.271],[.058,.267],[.096,.206],[.227,.078],[.392,.051]],14)
      m.disc(brass,[0,.152,1.014],.218,.031,13)
      m.turn(lit ? lamp : trim,[0,0,1.014],[[-.303,.024],[-.256,.087],[-.148,.152],[.017,.177],[.081,.143]],14)
    })
  }
  m.mount(g,'bridge lamps',{},sequence(13,i=>[(i-6)*pitch*2,0,0]))
}

function river(s:Stage) {
  water(s,0,-11.03,0,316,168)
  const g=group(s.fixed,0,-8.718,0)
  skyline(g,-59,s.late,1.054)
  const m=new Detail(), rand=random(921)
  const wall=surface('gray',0x867966)
  for (const k of signs) {
    const bank=group(g,0,0,57*k,k>0 ? PI : 0)
    box(bank,wall,210,5.416,39,0,-2.69,-12.363)
    for(let i=-8;i<=8;i++) {
      const x=i*11.27
      m.block(wood,[x,-.46,8.712],[4.72,.434,6.761])
      for(const d of signs) {
        for(const z of [7.48,9.62,11.614]) m.disc(tar,[x+d*2.08,-1.13,z],.189,2.978,7)
        m.beam(wood,[x+2*d,-1.934,11.45],[x-2*d,-.478,11.45],.173)
      }
      if (i%3 || k>0) {
        const h=k>0 ? 5+rand()*9 : 3.028+rand()*3
        box(bank,wall,9.863,h,6.711,x,.5*h,2.14)
        m.block(steel,[x,h,2.143],[10.2,.263,7.119])
        for(let j=-3;j<=3;j++) {
          m.panel(matte(0x293b3a),[x+j*1.296,h-.987,5.53],1.027,1.432)
          m.panel(black,[x+j*1.296,1.1,5.53],.923,2.12)
        }
        if(!(i%2)) cistern(m,[x,h,2.27])
      } else {
        m.block(dark,[x,3.548,6.211],[.412,7.179,.556])
        m.beam(weather,[x,3.257,6.211],[x+4.869,8.469,9.841],.417)
        m.rod(black,[x+4.869,8.469,9.841],[x+4.869,2.781,9.841],.019)
        m.rod(black,[x,7.061,6.211],[x+4.869,8.469,9.841],.027)
      }
    }
    if(k>0) for(const x of [-34,-16,9,26]) {
      m.turn(weather,[x,0,-7.817],[[0,1.457],[22,.923],[22.52,1.012]],14)
      m.disc(steel,[x,22.271,-7.817],1.119,.346,14)
    }
    m.mount(bank,'freight piers')
    freightSlips(bank,k<0)
  }
  smoke(s,[[-9,13.8,64.817],[16,13.8,64.817]])
  tug(s)
}

function staircase(m:Detail) {
  m.block(steel,[0,7.754,2.557],[23.584,.518,2.733])
  m.block(dark,[0,8.438,1.356],[23.594,.964,.244])
  for(let i=0;i<38;i++) {
    const x=-9.147+.242*i, y=.221+i*.199
    m.block(wood,[x,y,2.438],[.267,.194,1.472])
    if (i%2===0) for(const k of signs) m.block(steel,[x,y+.466,2.438+.696*k],[.049,1.134,.053])
  }
  for (const k of signs) {
    const z=2.438+k*.716
    for(const y of [.05,1.272]) m.beam(steel,[-9.357,y,z],[.021,7.691+y,z],.146)
    m.turn(dark,[-9.431,0,z],[[0,.156],[.276,.147],[.319,.096],[2.81,.07],[2.86,.136]],12)
    m.bead(lamp,[-9.43,2.975,z],.167,12,6)
    m.block(dark,[5.286,3.912,z],[.246,7.663,.368])
  }
  m.at([-9.439,2.426,2.443],[0,-half,0],()=>{
    m.block(dark,[0,0,0],[1.774,.56,.116])
    m.print(plates.subway,[0,0,.061],1.721,.478)
  })
  m.block(dark,[-5.541,2.479,3.256],[3.624,.67,.15])
  m.print(plates.subway,[-5.541,2.479,3.341],3.42,.621)
}

function astoria(g:T.Group) {
  const m=new Detail()
  const rand=random(753)
  const walls=[surface('brick'),surface('gray'),surface('ivory',0xdecfbf)]
  for (const k of signs) {
    const block=group(g,0,0,k*9.997,k>0 ? PI : 0)
    box(block,surface('pavement'),pitch*8,.168,4.165,0,-.034,2.168)
    for(let i=-3;i<=4;i++) {
      const x=(i-.5)*pitch, h=11.093+Math.floor(rand()*3)*3.19
      const pigment=iron([0x60362b,0x28432d,0x68452e,0x745358][(i+3)%4])
      box(block,walls[(i+3)%3],pitch-.041,h,8,x,h/2,-4.08)
      for (let j=-1;j<=1;j++) {
        const u=x+j*2.987
        for(let y=5.166;y<h-.862;y+=3.19) {
          sash(block,[u,y,0],1.56,1.934,false,j+1)
          m.block(tone(trim,.75),[u,y-1.041,.061],[1.775,.144,.244])
          m.block(steel,[u,y,.096],[.054,1.946,.051])
          m.block(steel,[u,y+.142,.096],[1.546,.054,.06])
        }
        sash(block,[u,1.637,0],2.299,2.561,false,2-j)
        m.block(pigment,[u+1.344,1.767,.121],[.217,3.536,.329])
      }
      for(const y of [h-.244,3.433]) m.block(trim,[x,y,.117],[pitch-.079,.293,.554])
      m.print([8,(i+3)%8,8,1],[x,3.41,.422],6.981,.786)
      m.at([x,2.806,.768],[.29,0,0],()=>m.block(pigment,[0,0,0],[8.435,.112,1.701]))
      m.block(pigment,[x,2.427,1.553],[8.437,.324,.077])
      for (let n=0;n<3;n++) m.block(steel,[x+.272*n,h+.54,-1.239],[.18,1.074,.171])
      if (i%2===0) {
        // Upper factory windows, water tanks and roof advertising beyond
        // the first shop row, repeated on the same pitch as the elevated.
        m.at([x,0,-12.363],[0,0,0],()=>warehouse(m,13.146,h+5.28))
        cistern(m,[x-2.291,h+6.574,-12.682],1.68)
        if(i%4===0) {
          m.block(steel,[x,h+2.007,-7.09],[8.083,2.591,.181])
          m.print([8,i===0 ? 2 : 7,8,1],[x,h+2.007,-6.988],7.941,2.434)
          for(const d of signs) m.block(dark,[x+d*3.369,h+1.491,-7.231],[.187,3.067,.229])
        }
      }
      for(const d of signs) {
        m.block(trim,[x+d*4.377,h*.5,.069],[.351,h,.249])
        m.block(bright,[x+d*3.842,3.399,.218],[.447,.95,.536])
      }
      if(i%2) {
        for(let y=4.118;y<h-1.68;y+=3.19) {
          m.block(steel,[x,y,.42],[5.417,.075,1.106])
          m.block(steel,[x,y+.861,.953],[5.462,.046,.065])
          for(let n=-9;n<=9;n++) m.block(steel,[x+.281*n,y+.431,.953],[.03,.842,.03])
          for (const d of signs) m.beam(dark,[x+d*2.342,y-.491,.026],[x+d*2.342,y,.927],.114)
        }
      }
    }
    m.at([k<0 ? -7 : 17,0,0],[0,0,0],()=>staircase(m))
    m.mount(block,'Astoria shop blocks')
    batch(block)
    for(const d of [-2,-1,1,2]) {
      const copy=block.clone()
      copy.position.x=d*8*pitch
      g.add(copy)
    }
  }
  batch(g)
}

export function crossing(s:Stage) {
  const elevated=s.id==='astoria'
  const rolling=group(s.live), girders=group(s.live)
  const m=new Detail()
  const centres=sequence<P>(26,i=>[(i-12.5)*pitch,0,0])
  for(const close of [false,true]) {
    span(m,elevated,close)
    m.mount(girders,close ? 'riveted truss panels' : 'steel panel',{},
      centres.filter(([x])=>(Math.abs(x)<8*pitch)===close))
  }
  footTraffic(s,pitch,elevated)
  pendants(rolling,s.id==='homeward')
  if (elevated) astoria(rolling)
  else {
    river(s)
    cantilever(rolling)
  }
  const deck=group(girders)
  box(deck,surface('street'),pitch*26,.744,12.041,0,-.372,0)
  for (const k of signs) for(let i=-12;i<=12;i++) stain(deck,[i*pitch,.009,1.782*k],pitch,2.687,'ruts',.298)
  batch(deck)
  road(s,x=>{
    girders.position.x=-(x%pitch)
    rolling.position.x=pitch*4-(x+pitch*4)%(pitch*8)
  })
}
