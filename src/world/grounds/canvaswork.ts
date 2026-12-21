import * as T from 'three'
import { brass, bronze, gilt, mahogany, paint, satinwood, tone, walnut } from '../../furniture/finishes'
import { screw } from '../../furniture/ornament'
import { cushion } from '../../furniture/upholstery'
import { model, sequence, signs, tau, type P, type Workshop, type XY } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { contact, group, half, PI, put } from '../workshop'
import { cast, mount } from './forge'

const { cos, sin } = Math
const linen = paint('batiste',0xfff3d6)
const marine = paint('batiste',0x367676)
const seam = tone(linen,.794)

function canopy(m: Workshop, radius: number, color: number) {
  const cloth = paint('batiste',color)
  // The scalloped cut and the two sides of each sewn seam follow the
  // fabric, not a horizontal ring. The overhang curls towards the shaft.
  function point(u: number, v: number, face: number): P {
    const a=u*tau/16, bow=sin(PI*u)
    const t=Math.min(v,1), skirt=Math.max(0,v-1)*5
    const scallop=.126+.11*bow
    const wrinkle=bow*(.007*sin(u*19+v)+.004*sin(41*u+7*v))
    const r=.023+radius*t*(1-.029*bow) + skirt*(.019*bow*sin(6*PI*u)-.032*skirt+face*.003)
    const y=2.85-.633*t**1.43-.068*t*bow + t**4*wrinkle-skirt*scallop+face*.0025
    return [r*sin(a),y,r*cos(a)]
  }
  for (const k of signs) {
    m.patch(cloth,19,30,(u,v)=>{
      const p = point(u,v*1.2,k)
      return [...p,(k<0 ? .753 : .936)+.084*sin(PI*u),p[0]*2,v*3]
    },false,k>0)
  }
  m.tube(seam,sequence(21,j=>point(j/20,1.2,0)),.007,8)
  m.tube(linen,sequence(21,j=>point(j/20,1.173,1)),.003,6)
  m.tube(seam,sequence(31,j=>point(0,j/25,1)),.006,8)
  const rib = (t:number): P => {
    const [x,y,z]=point(0,t,-1)
    return [x,y-.016,z]
  }
  m.tube(satinwood,sequence(22,j=>rib(j/21)),[.018,.015,.011],12)
  m.rod(walnut,[0,1.947,.079],rib(.571),.014,.017,12)
  for (const p of [rib(.571),rib(.996)]) m.at(p,[0,0,half],()=>{
    m.disc(brass,[0,0,0],.026,.046,18)
    screw(m,[0,.023,0],.016)
  })
  const [x,y,z]=point(0,1.2,0)
  m.rod(seam,[x,y,z],rib(1),.008)
  m.bead(gilt,[x,y-.008,z],.014,12,6)
  for (let j=-3;j<=3;j++) {
    m.tube(linen,[[x,y-.015,z],[x+j*.002,y-.048,z-.004],
      [x+j*.006,y-.117+.006*cos(j*5),z+.005*sin(j)]],.0034,6,6)
  }
}

export function parasol(s: Stage, x: number, z: number, color: number, radius = 1.69) {
  const g = group(s.fixed,x,0,z)
  put(g,model('Brass parasol runner and stand',m=>{
    m.turn(paint('alabaster',0xc1b59f),[0,0,0],[
      [0,.273],[.031,.278],[.065,.278],[.082,.259],[.107,.162],[.111,.119],
    ],56)
    m.turn(brass,[0,0,0],[[.103,.127],[.144,.108],[.152,.061],[.233,.052],[.241,.042]],32)
    m.disc(walnut,[0,1.542,0],.034,2.642,32)
    m.turn(bronze,[0,1.817,0],[[0,.047],[.026,.052],[.034,.044],[.102,.054],
      [.109,.089],[.131,.096],[.164,.081],[.166,.062]],32)
    m.hoop(gilt,[0,1.967,0],.084,.008,32,8)
    m.turn(gilt,[0,2.786,0],[[0,.076],[.034,.083],[.064,.058],[.091,.064],
      [.099,.046],[.114,.045],[.156,.074],[.19,.072],[.246,.028],[.282,0]],32)
  }),0,0,0)
  for (const k of [0,1]) {
    const frames = sequence(8,i=>mount(0,0,0,(2*i+k)*tau/16))
    cast(g,'Scalloped awning, spars and tassels',frames,m=>canopy(m,radius,k ? color : 0xfff3d6))
  }
  s.block(x,z,.335,.335)
}

function foldingFrame(m: Workshop) {
  for (const k of signs) {
    // Half-lapped scissor legs sit on opposite sides of the pivot.
    const strut = (x: number,[y,z]:XY,[h,t]:XY) => {
      const angle = -Math.atan2(h-y,t-z)
      m.at([k*x,(h+y)/2,(t+z)/2],[angle,0,0],()=>{
        m.block(walnut,[0,0,0],[.039,.064,Math.hypot(h-y,t-z)+.058],.009)
      })
    }
    strut(.361,[.053,.708],[.624,-.491])
    strut(.403,[.051,-.752],[.584,.316])
    strut(.361,[.34,-.256],[1.134,-.762])
    strut(.359,[.383,.711],[.594,.278])
    m.block(mahogany,[k*.379,.616,-.097],[.104,.051,.924],.008,.051)
    m.block(satinwood,[k*.379,.644,-.097],[.063,.008,.852],.003,.03)
    for(const [h,t] of [[.414,-.044],[.601,.304],[.364,-.257],[1.114,-.748],[.394,.71]]) {
      const x=t>-.175 && t<.57 ? .424 : .385
      m.at([k*x,h,t],[0,0,-k*half],()=>{
        m.disc(bronze,[0,0,0],.027,.009)
        m.turn(brass,[0,0,0],[[.003,.023],[.009,.023],[.012,.018]],16)
        screw(m,[0,.012,0],.011,gilt)
      })
    }
    for (let i=0;i<4;i++) {
      m.block(brass,[k*.426,.153+.042*i,-.552+.082*i],[.011,.033,.064],.003)
    }
  }
  for (const [h,t] of [[.394,.711],[.357,-.251],[1.122,-.746],[.107,-.65]]) {
    m.rod(walnut,[-.371,h,t],[.371,h,t],.029,.029,18)
  }
}

function sling(m: Workshop) {
  // Construct a single sagging cushion from the head rail to the rolled
  // front. Each stripe follows its actual depth and tucks in at the seam.
  const spine = new T.CatmullRomCurve3([[1.133,-.743],[1.113,-.71],[.948,-.608],[.576,-.363],
    [.394,-.224],[.374,-.059],[.388,.44],[.434,.744],[.37,.822]].map(([y,z])=>new T.Vector3(0,y,z)))
  const centers=spine.getSpacedPoints(52)
  const normals=centers.map((_,i)=>{
    const t=centers[Math.min(i+1,52)].clone().sub(centers[Math.max(0,i-1)])
    return new T.Vector3(0,t.z,-t.y).normalize()
  })
  function point(stripe:number,u:number,j:number,face:number):P {
    const x=(stripe+u-.5)*.097
    const v=j/52, t=x/.34
    const pressure = -.036*(1-t*t)*sin(PI*v)
    const tuck = .003*cos(t*19+12*v)*t**4 + .008*sin(PI*u)
    const p = centers[j].clone().addScaledVector(normals[j],pressure+face*(.027+tuck))
    return [x,p.y,p.z]
  }
  for(let i=-3;i<=3;i++) {
    const canvas = i%2 ? linen : marine
    for(const k of signs) {
      m.patch(canvas,7,52,(u,v,_a,j)=>[...point(i,u,j,k),.857+.143*sin(PI*u),u*.198,3.71*v],false,k>0)
    }
    for(const j of [0,52]) {
      m.patch(canvas,7,1,(u,v)=>point(i,u,j,2*v-1),false,j===0)
    }
    if (i!==-3) m.tube(tone(canvas,.69),sequence(53,j=>point(i,0,j,1)),.0023,6)
  }
  for(const k of signs) {
    const at = (j: number, face: number) => point(k*3,(1+k)/2,j,face)
    m.patch(linen,1,52,(u,_v,_a,j)=>at(j,2*u-1),false,k<0)
    for (const f of signs) m.tube(seam,sequence(53,j=>at(j,f)),.0047,8)
  }
}

export function deckchair(s: Stage,x: number,z: number,yaw: number) {
  const chair = model('Steamer chair · canvas over oak',m=>{
    foldingFrame(m)
    sling(m)
    m.at([0,.958,-.519],[1.008,0,0],()=>cushion(m,linen,[0,0,0],[.562,.141,.225],true))
    for(let i=0;i<3;i++) cushion(m,linen,[0,.447+i*.018,.591],[.525,.019,.302])
    for(const k of signs) {
      m.block(paint('batiste',0xa4543a),[0,.493,.592+k*.113],[.501,.004,.014],.001)
      for (let i=-16;i<=16;i++) {
        const x=i*.015
        m.tube(linen,[[x,.467,.591+k*.134],[x,.46,.591+k*.158],[x+.005*sin(i),.439,.591+k*.18]],.0023,6,5)
      }
    }
  })
  put(s.fixed,chair,x,0,z,yaw)
  contact(chair,0,.019,0,1.21,2.295)
  s.block(x,z,1.76,.791)
}

export function mattress() {
  return model('Seamed rubber air mattress',m=>{
    const red = paint('satin',0x994739)
    for(let i=-2;i<=2;i++) {
      const x=i*.206
      m.patch(red,36,44,(u,v)=>{
        const a=u*tau, t=2*v-1
        const r=(1-t**18)**.46
        const wrinkle=.0057*cos(12*a+.46*sin(61*v))*t**8
        const lift = cos(a)*(.101+wrinkle)*r
        return [x+.118*sin(a)*r,lift+.029*t**4,-1.203*t,.9+.09*cos(a)]
      },true)
      if (i>-2) m.tube(tone(red,.78),sequence(33,j=>{
        const t=j/16-1
        return [x-.103,.052+.021*t**4,-1.187*t]
      }),.007,8)
    }
    m.block(red,[0,.001,0],[1.06,.024,2.384],.008,.069)
    for(const k of signs) {
      m.rod(seam,[-.491,.018,1.172*k],[.491,.018,1.172*k],.006)
      m.rod(seam,[.527*k,.016,-1.129],[.527*k,.016,1.129],.005)
    }
    m.turn(brass,[-.413,.097,.753],[[0,.034],[.017,.034],[.023,.019],[.044,.021]],16)
    m.disc(bronze,[-.413,.146,.753],.022,.016,10)
  })
}
