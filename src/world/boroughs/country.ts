import { road } from '../gatsby/score'
import type * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { signs, tau, type P } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { group, half, PI, random, sign } from '../workshop'
import { black, brass, Detail, iron, lamp, matte, trim } from './detail'
import { barrel, crate, warehouse } from './freight'

const {sin,cos}=Math
const barn=matte(0x924532), green=iron(0x28453b), slate=matte(0x484448), wood=paint('veneer',0x916438)

/** Side gables and a low portico on each cottage, with two different
 * storey counts to break up the skyline behind the roadside hedges. */
export function cottage(m:Detail,x:number,z:number,yaw:number,kind:number,night:boolean) {
  const facing=[0xb3b5a4,0xcc9b6a,0xc3b69c,0x9f6952][kind%4]
  const p=matte(facing), h=kind%2 ? 6.392 : 3.441
  const paintwork=kind%3 ? green : barn
  const glazing=matte(0x526472)
  m.at([x,0,z],[0,yaw,0],()=>{
    m.block(p,[0,h/2,0],[10.45,h,6.32])
    m.block(trim,[0,h,0],[10.764,.297,6.641])
    for(const k of signs) {
      m.at([0,h+1.072,k*1.761],[k*.54,0,0],()=>m.block(slate,[0,0,0],[11.001,.187,4.247]))
      m.at([5.17*k,h,0],[0,k*half,0],()=>{
        m.patch(p,1,1,(u,v)=>[6.412*(1-v)*(u-.5),2.1*v,.033])
        m.block(trim,[0,.757,.09],[1.091,.819,.159])
        for(let j=-2;j<=2;j++) m.block(slate,[0,.762+.123*j,.187],[.919,.059,.049])
        for (const j of signs) for (let y=1.903;y<h;y+=2.947) {
          m.panel(glazing,[j*1.547,y,.063],1.22,1.642)
          m.block(trim,[j*1.547,y,.123],[.067,1.733,.107])
        }
      })
      m.block(trim,[0,.187,3.916*k],[8.03,.376,1.83])
      m.block(trim,[0,3.146,4.012*k],[8.031,.236,1.821])
      m.at([0,3.366,k*4.053],[.234*k,0,0],()=>m.block(paintwork,[0,0,0],[8.361,.146,2.124]))
      for(const d of [-3.679,-1.297,1.297,3.679]) {
        m.turn(trim,[d,.362,k*4.717],[[0,.19],[.236,.177],[.275,.093],[2.547,.093],[2.721,.181]],8)
      }
      m.at([0,0,3.16*k],[0,k<0 ? PI : 0,0],()=>{
        for(let j=-2;j<=2;j++) {
          const u=j*2.073
          for(let y=1.868;y<h;y+=2.978) {
            if (!j && y<2) {
              m.block(paintwork,[0,1.563,.061],[1.263,2.579,.136])
              m.panel(glazing,[0,2.037,.136],.961,.926)
            } else {
              m.panel(night && j%3!==1 ? lamp : glazing,[u,y,.036],1.054,1.647)
              m.block(trim,[u,y,.089],[.041,1.681,.065])
              m.block(trim,[u,y,.093],[1.101,.053,.062])
              for(const d of signs) {
                m.block(trim,[u,y+d*.853,.124],[1.314,.119,.226])
                m.block(paintwork,[u+d*.737,y,.102],[.307,1.711,.074])
              }
            }
          }
        }
      })
    }
    const u=kind%2 ? 3.161 : -3.519
    m.block(barn,[u,h+.676,0],[.793,4.821,.844])
    m.block(trim,[u,h+3.163,0],[.877,.211,.936])
  })
}

function waterTower(m:Detail,x:number,z:number) {
  m.at([x,0,z],[0,.21,0],()=>{
    for (const k of signs) for (const d of signs) {
      const u=k*1.493, v=d*1.493
      m.beam(wood,[u,0,v],[u*.83,6.662,v*.83],.207)
      for(let j=0;j<2;j++) {
        m.beam(wood,[u,3.249*j+.182,v],[-u*.849,3.348+3.249*j,v*.89],.111)
        m.beam(wood,[u,3.249*j+.179,v],[u*.875,3.348+3.249*j,-v*.844],.121)
      }
    }
    m.block(wood,[0,6.719,0],[4.826,.277,4.813])
    m.disc(wood,[0,8.464,0],2.119,3.229,28)
    for(let i=0;i<24;i++) {
      const a=i*tau/24
      m.block(tone(wood,.61),[2.118*sin(a),8.451,2.118*cos(a)],[.038,3.189,.038])
    }
    for(let i=0;i<6;i++) m.disc(black,[0,7.041+i*.553,0],2.168,.104)
    m.turn(slate,[0,10.084,0],[[0,2.576],[.196,2.487],[1.565,.178],[1.946,.129]],18)
    m.tube(black,[[.726,7.026,1.912],[.726,6.116,2.548],[.726,5.042,4.498],[.726,4.277,4.498]],.167,10)
    m.rod(black,[.721,9.356,2.064],[.725,5.056,4.47],.037)
    for(const d of signs) m.rod(black,[-1.189+.238*d,0,2.243],[-1.189+.238*d,10.051,2.243],.052)
    for(let i=0;i<23;i++) m.block(black,[-1.189,i*.437+.278,2.243],[.504,.063,.066])
  })
}

function depot(m:Detail,train:boolean) {
  m.block(wood,[0,.381,1.101],[18.348,.864,7.665])
  m.block(train ? matte(0xb39369) : barn,[0,2.461,0],[10.247,3.329,5.487])
  for(const d of signs) {
    m.at([0,4.839,1.469*d],[d*.427,0,0],()=>m.block(slate,[0,0,0],[11.947,.182,3.467]))
    m.block(green,[d*4.849,2.452,2.773],[.124,3.481,.179])
    m.block(wood,[d*4.362,2.364,4.678],[.177,3.107,.174])
    m.beam(wood,[d*4.362,3.124,4.694],[d*4.362,4.017,2.936],.101)
    m.block(trim,[d*2.167,2.369,2.758],[2.653,1.94,.146])
    for(let j=0;j<3;j++) {
      m.panel(matte(j%2 ? 0xb59465 : 0x3a423f),[d*(1.368+j*.796),2.378,2.847],.684,1.744)
    }
    for(let i=0;i<4;i++) {
      const x=d*(5.809+i*.794)
      if(i%2) crate(m,[x,.826,3.078],.863)
      else {
        // Nickel-capped milk cans lined up beside the wooden platform.
        m.turn(iron(0x9b9883),[x,.821,3.477],[[0,.261],[.747,.264],[.893,.173],[1.096,.168]],12)
        m.disc(black,[x,1.9,3.477],.202,.066,14)
        m.hoop(brass,[x,1.569,3.478],.267,.019,14)
      }
    }
  }
  m.block(wood,[0,2.049,2.783],[1.361,2.482,.193])
  m.at([0,4.027,3.773],[.128,0,0],()=>m.block(green,[0,0,0],[14.921,.274,2.697]))
  m.block(green,[0,3.612,4.979],[5.042,.779,.217])
  if (train) {
    m.turn(green,[0,5.516,.037],[[0,1.271],[.944,1.084],[1.122,1.524],[2.407,.073]],8)
    m.rod(black,[6.739,.867,4.173],[6.739,6.741,4.173],.067)
    m.at([6.746,6.484,4.172],[0,0,.376],()=>m.block(barn,[1.173,0,0],[2.422,.279,.111]))
    m.bead(lamp,[6.739,6.434,4.21],.178)
  } else {
    barrel(m,[3.846,.836,3.178])
    barrel(m,[3.144,.836,3.501])
  }
}

function farmstead(m:Detail) {
  m.block(barn,[0,3.512,0],[12.9,7.114,8.911])
  for(const k of signs) {
    m.at([0,8.865,2.439*k],[k*.646,0,0],()=>m.block(slate,[0,0,0],[13.409,.174,6.359]))
    m.block(wood,[k*1.19,1.995,4.511],[2.26,4.041,.128])
    m.beam(trim,[0,.064,4.603],[k*2.27,3.964,4.603],.137)
    m.beam(trim,[k*2.27,.064,4.603],[0,3.964,4.603],.137)
    for(let j=0;j<4;j++) m.block(trim,[k*(j*.953+2.974),3.49,4.54],[.071,7,.067])
    m.at([6.464*k,7.035,0],[0,k*half,0],()=>m.patch(barn,1,1,(u,v)=>[9.471*(u-.5)*(1-v),3.665*v,0]))
  }
  for(const x of [-8.576,-12.322]) {
    m.disc(matte(0x9c9282),[x,5.361,0],1.781,10.722,16)
    for(let j=0;j<7;j++) m.disc(slate,[x,.871+j*1.497,0],1.799,.072,16)
    m.turn(slate,[x,10.699,0],[[0,1.864],[.718,1.584],[1.216,1.021],[1.543,.046]],16)
  }
}

function windmill(m:Detail) {
  for (const k of signs) for(const d of signs) {
    m.beam(green,[1.747*k,0,1.521*d],[.281*k,10.346,.265*d],.154)
    for(let j=0;j<5;j++) {
      const x=1.747-.29*j,z=1.521-.249*j
      m.beam(green,[x*k,j*2,z*d],[-(x-.29)*k,j*2+2.012,(z-.249)*d],.078)
    }
  }
  m.at([0,10.649,.572],[half,0,0],()=>{
    m.disc(black,[0,0,0],.307,1.747)
    for(const r of [1.328,2.712]) m.hoop(wood,[0,.807,0],r,.049)
    for(let i=0;i<20;i++) m.at([0,0,0],[0,i*PI/10,0],()=>{
      m.rod(green,[0,.814,0],[0,.814,2.841],.042)
      m.at([0,.816,2.022],[0,0,.296],()=>m.block(trim,[0,0,0],[.412,.062,1.415]))
    })
  })
}

export function countryside(s:Stage, frame:T.Object3D, train:boolean, span:number) {
  const g=group(frame),m=new Detail(),period=2*span
  const evening=s.id==='louisville'
  // The station and mill run on a double-length loop. They keep the same
  // velocity as the track, but successive gaps reveal different buildings.
  m.at([-37,0,-17.781],[0,0,0],()=>depot(m,train))
  waterTower(m,-23.524,-17.431)
  cottage(m,10.584,-21.367,.15,1,evening)
  cottage(m,-24.434,19.874,PI-.181,2,evening)
  m.at([1.715,0,34.464],[0,PI-.237,0],()=>farmstead(m))
  m.at([37.021,0,27.641],[0,PI-.779,0],()=>windmill(m))
  m.at([span-35.063,0,-21.231],[0,.324,0],()=>windmill(m))
  m.at([span+41.199,0,-24.477],[0,.077,0],()=>farmstead(m))
  m.at([span+8.319,0,-32.249],[0,.099,0],()=>warehouse(m,15.841,7.123))
  waterTower(m,span+7.234,29.415)
  for(const k of signs) {
    cottage(m,span+k*12.276,-17.283*k,k<0 ? PI : 0,1+k,evening)
    cottage(m,span+k*34.931,41.723*k,k>0 ? PI : .11,2+k,evening)
  }
  const rand=random(1723)
  for(const k of signs) {
    for(let i=0;i<3;i++) {
      const field=matte([0x777444,0x61723e,0x4f532a][i])
      // Wrapped ridges keep the bright gap below the distant matte filled.
      m.patch(field,96,10,(u,v)=>{
        const x=period*u-span/2,z=(45+6*i+11*v)*k
        const hill=(1.96+i*1.553+1.21*sin(u*tau*4+i))*sin(v*PI)
        return [x,hill-.121,z,.839+.143*sin(u*tau*11)+.116*rand()]
      },false,k>0)
    }
    for(let j=0;j<40;j++) {
      const x=j*4.7-46
      m.block(wood,[x,.741,k*44.41],[.124,1.721,.121])
      for(const y of [.711,1.344]) m.block(wood,[x+2.35,y,k*44.41],[4.713,.091,.081])
    }
  }
  const copies:P[]=[[-period,0,0],[0,0,0],[period,0,0]]
  m.mount(g,'stop, farm and mill',{},copies)
  for(const [x] of copies) sign(g,train ? (evening ? 'KENTUCKY' : 'LONG ISLAND RAIL ROAD') : 'COUNTRY   INN',4.88,.669,x-37,3.617,-12.673)
  road(s,d=>{g.position.x=span/2-(d+span/2)%period})
}
