import * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, type P } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { box, group, half, material, PI, random, sign, surface, texture } from '../workshop'
import { cottage } from './country'
import { black, brass, Detail, iron, lamp, plates, trim } from './detail'

const { cos,sin }=Math
const green=iron(0x315648), roof=iron(0x485961), wood=paint('veneer',0x794222)
export const bandstands=[
  {x:9.983,y:0,z:20.241,yaw:PI-.349},
  {x:-28.783,y:.667,z:-17.784,yaw:-.178},
]

function gazebo(m:Detail) {
  for(let i=0;i<4;i++) m.disc(trim,[0,.121+.178*i,0],4.339-.251*i,.217,12)
  m.disc(wood,[0,.821,0],3.372,.149,12)
  const r=3.172
  for(let j=0;j<12;j++) {
    const a=j*PI/6
    m.at([0,0,0],[0,a,0],()=>{
      m.turn(trim,[0,.871,r],[[0,.171],[.592,.14],[.657,.108],[3.267,.103],
        [3.352,.142],[3.427,.126],[3.568,.178]],12)
      for(const k of signs) m.tube(green,[[0,3.474,r],[k*.194,3.872,r],[k*.613,4.361,r-.122]],.062)
      if (j!==0 && j!==11) {
        for(const y of [1.094,1.787]) m.beam(green,[0,y,r],[.5*r,y,r*.866],.086)
        for(let i=1;i<=7;i++) m.block(trim,[r*.5*i/8,1.436,r*(1-.134*i/8)],[.053,.706,.067])
      }
      m.tube(green,[[0,4.531,3.818],[0,4.689,3.284],[0,5.546,1.668],[0,6.661,.312]],.059,6,10)
    })
  }
  m.turn(roof,[0,0,0],[[4.28,3.982],[4.466,3.941],[4.709,3.019],
    [5.227,1.869],[5.734,1.148],[6.793,.407],[7.261,.064]],12)
  m.bead(brass,[0,7.344,0],.159)
  m.rod(brass,[0,3.891,0],[0,4.459,0],.039)
  m.bead(lamp,[0,3.573,0],[.391,.509,.391],20,10)
}

function rowboat(m:Detail,color:number) {
  // The lake-side fleet is all pulled in between the landing fingers.
  const p=iron(color)
  const point=(u:number,v:number):P=>{
    const t=2*v-1,w=.706*(1-t**2)
    const side=2*u-1
    return [side*w,.18*t**4+.482*side**4-.125,4.173*(v-.5)]
  }
  m.patch(p,22,29,point,false,true)
  m.patch(tone(p,.6),22,29,point)
  for (const k of signs) {
    m.tube(wood,sequence(25,j=>point((k+1)/2,j/24)),.036,6)
    m.rod(trim,[.33*k,.366,-1.431],[.514*k,.443,.916],.021)
  }
  for (const z of [-.872,0,.797]) m.block(wood,[0,.269,z],[z===0 ? 1.293 : 1.037,.067,.293],.021)
}

function boathouse(s:Stage) {
  const g=group(s.fixed,-7.926,.044,-29.428)
  const m=new Detail()
  m.block(wood,[0,.362,-1.871],[13.881,.297,1.455])
  m.block(green,[0,2.061,-2.248],[13.813,3.434,.322])
  for(let i=-3;i<=3;i++) {
    const x=i*1.841
    m.panel(lamp,[x,2.041,-2.071],1.368,1.528)
    m.block(wood,[x,2.06,-2.032],[.073,1.568,.084])
    m.block(wood,[x,2.113,-2.036],[1.404,.082,.084])
  }
  for (let i=0;i<5;i++) {
    const x=(i-2)*3.194
    m.block(wood,[x,.339,1.493],[.879,.364,6.559])
    for(let j=0;j<4;j++) {
      const z=.011+j*1.434
      m.disc(wood,[x,.291,z],.106,1.433,12)
      m.disc(trim,[x,1.003,z],.123,.069,12)
    }
    m.turn(trim,[x,.477,.938],[[0,.243],[.338,.207],[.406,.137],[2.936,.137],[3.168,.266]],12)
    for(const d of signs) m.beam(green,[x,2.741,.953],[x+.84*d,3.729,.953],.176)
    if (i===4) continue
    m.tube(trim,sequence(19,j=>[x+1.597+1.51*cos(j*PI/18),2.274+1.377*sin(j*PI/18),.963]),.08,7)
    m.at([x+1.587,0,1.676+(i%2)*.362],[0,i%2 ? .12 : -.093,0],()=>rowboat(m,[0xc79e54,0x8c3223,0xe4cb97,0x447c77][i]))
  }
  for(const d of signs) {
    m.at([0,4.653,-.441+d*1.33],[d*.527,0,0],()=>m.block(roof,[0,0,0],[14.331,.176,3.281]))
    m.block(trim,[0,3.774,d*2.68-.414],[14.21,.209,.206])
    m.block(green,[d*6.572,2.186,-.478],[.23,3.183,3.233])
  }
  m.turn(trim,[0,5.273,-.496],[[0,1.463],[.213,1.509],[.251,1.201],[1.651,1.201]],8)
  for(let i=0;i<8;i++) m.at([0,6.248,-.496],[0,i*PI/4+PI/8,0],()=>{
    m.panel(lamp,[0,0,1.12],.679,1.137)
    m.block(green,[0,0,1.129],[.044,1.152,.058])
  })
  m.turn(roof,[0,6.944,-.496],[[0,1.717],[.137,1.711],[1.144,.47],[1.911,.059]],8)
  for(const d of signs) m.beam(green,[2.327*d,3.776,2.241],[2.327*d,4.966,2.241],.097)
  m.block(green,[0,4.914,2.285],[5.813,.731,.231])
  sign(g,'BOAT HOUSE',5.513,.602,0,4.914,2.414,'#153929','#eed59f')
  m.mount(g,'the boat landing')
}

function steeple(s:Stage) {
  const g=group(s.fixed,-18.019,0,34.14,PI+.336)
  const m=new Detail()
  box(g,surface('brick'),13.417,8.837,13.331,0,4.347,-4.744)
  box(g,surface('brick'),5.482,13.54,5.214,0,6.77,2.812)
  for(const d of signs) {
    m.at([3.632*d,10.793,-4.736],[0,0,-.529*d],()=>m.block(roof,[0,0,0],[8.432,.271,14.224]))
    m.block(trim,[2.468*d,7.147,5.557],[.381,13.13,.536])
  }
  m.block(trim,[0,13.456,2.812],[5.844,.466,5.823])
  m.turn(trim,[0,13.693,2.812],[[0,2.479],[.256,2.419],[.299,1.934],[4.457,1.934]],8)
  for(let i=0;i<8;i++) m.at([0,0,2.812],[0,i*PI/4+PI/8,0],()=>{
    m.panel(black,[0,15.827,1.822],1.001,2.899)
    for(let j=0;j<11;j++) m.block(trim,[0,14.619+j*.241,1.873],[1.023,.094,.112])
    m.block(trim,[.657,15.887,1.788],[.128,3.972,.161])
  })
  for(const y of [7.913,12.76]) m.block(trim,[0,y,2.812],[5.579,.214,5.541])
  m.at([0,10.099,5.476],[half,0,0],()=>{
    m.disc(black,[0,0,0],1.812,.216,36)
    m.hoop(brass,[0,.113,0],1.679,.068,35)
  })
  m.dial(plates.clock,[0,10.099,5.619],1.581)
  m.beam(black,[0,10.099,5.677],[1.003,10.473,5.677],.079)
  m.beam(black,[0,10.099,5.677],[-.71,9.435,5.677],.063)
  m.turn(roof,[0,17.733,2.812],[[0,2.497],[.369,2.491],[.836,2.034],[6.622,.621],[9.163,.094]],8)
  m.bead(brass,[0,27.131,2.812],.232)
  m.mount(g,'neighborhood clock tower')
}

function treeLine(s:Stage,park:boolean) {
  const m=new Detail(),rand=random(8281)
  const canopy=material(`parkway foliage ${park}`,()=>new T.MeshStandardMaterial({
    map:texture(park ? 'bough' : 'autumn'),alphaTest:.44,side:T.DoubleSide,vertexColors:true,
  }))
  for(const k of signs) {
    for(let i=0;i<35;i++) {
      const x=-51+i*3.027
      if(k<0 && park && Math.abs(x)<24) continue
      if(k>0 && !park && Math.abs(x+17)<8) continue
      const z=k*(35.88+rand()*14.1)
      const h=7.09+rand()*7.18
      m.rod(wood,[x,0,z],[x,.866*h,z],.287,.123,8)
      for(let j=0;j<18;j++) {
        const a=j*2.422
        const p=paint('damask',park ? 0x819355 : [0xb86d39,0xc29244,0xb4592b][i%3])
        m.at([x+2.174*cos(a),h*(.537+rand()*.394),z+2.366*sin(a)],[rand()-.5,a,rand()-.5],()=>{
          m.panel(tone(p,.71+rand()*.4),[0,0,0],5.265,5.993)
        })
      }
    }
  }
  m.mount(s.fixed,'back gardens',{damask:canopy})
}

export function outskirts(s:Stage,park:boolean) {
  const m=new Detail()
  if(park) {
    boathouse(s)
    for(const {x,y,z,yaw} of bandstands) m.at([x,y,z],[0,yaw,0],()=>gazebo(m))
    for(let i=-4;i<=4;i++) {
      const x=i*5.922
      m.block(trim,[x,.277,25.766],[5.911,.65,.882])
      m.block(green,[x,.741,25.766],[5.767,.217,1.032])
      m.turn(trim,[x,0,25.771],[[0,.547],[1.306,.466],[1.45,.61]],8)
      m.bead(lamp,[x,1.696,25.771],.281,11,6)
    }
  } else {
    steeple(s)
    for(const k of signs) {
      cottage(m,k*19.794,-19.497,.137*k,3,s.late)
      cottage(m,k*36.971,-15.883,-.142*k,k<0 ? 1 : 0,s.late)
      cottage(m,k*39.012,16.846,PI-.238*k,k>0 ? 1 : 2,s.late)
      s.block(k*36.971,-11.112,9.266,1.497)
      s.block(k*39.012,16.846,11.941,11.819)
      cottage(m,k*52.134,-20.676,.24*k,2,s.late)
      m.at([k*24.431,0,-31.091],[0,.496,0],()=>gazebo(m))
      for(let j=0;j<72;j++) {
        const x=(13.026+j*.478)*k
        m.block(trim,[x,.619,-11.726],[.234,1.127,.062])
      }
      for(const y of [.331,.997]) m.block(trim,[29.981*k,y,-11.802],[34.222,.127,.094])
    }
  }
  m.mount(s.fixed,'beyond the promenade')
  treeLine(s,park)
}
