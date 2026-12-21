import { DynamicDrawUsage, InstancedMesh, Matrix4 } from 'three'
import { brass, bronze, tone } from '../../../furniture/finishes'
import { front, mix, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { beam } from './hull'
import { belayingPin, pinFall, whipping } from './tackle'
import { bolt, bottle, carve, frame, heart, hemp, iron, joint, oak, oxblood, piercing, plank, rust,
  shroud, station, tar, zero } from './yard'

const { sin,cos }=Math
export type Yard = [height: number, halfSpan: number, drop: number]
export type Mast = {
  name: string
  z: number
  radius: number
  top: number
  truck: number
  yards: Yard[]
}
export const main: Mast = {
  name:'Main',z:-3.55,radius:.31,top:12.56,truck:25.94,
  yards:[[11.8,9.36,7.09],[18.45,7.82,5.66],[23.62,5.92,4.48]],
}
export const fore: Mast = {
  name:'Fore',z:-12.8,radius:.255,top:10.97,truck:22.64,
  yards:[[10.31,8.29,6.09],[16.04,6.89,4.81],[20.58,4.91,3.87]],
}
export const masthead = (mast: Mast, h: number) => mast.z + Math.max(0,h-2.2)*.034

/** The heel stays plumb through the deck and at the lashing mark; the
 * upper spar rakes aft, and is scarfed and seized to the lower. */
function spars(m: Workshop, mast: Mast) {
  const {z,radius:r,top,truck}=mast
  const foot:P=[0,0,z]
  m.turn(heart,foot,[[0,r+.034],[.023,r+.041],[.07,r+.036],[.083,r]],52)
  m.hoop(iron,[0,.039,z],r+.041,.008,54,8)
  radial(16,a=>bolt(m,[(r+.025)*sin(a),.071,z+(r+.025)*cos(a)],.008))
  const reach=top+.639
  m.patch(oak,76,42,(u,v)=>{
    const h=v*reach, a=tau*u
    const cut=r*(1-.326*Math.max(0,h-2.2)/(reach-2.2))
    const seam=.5+.5*cos(11*a)
    const radius=cut-.0023*seam**38
    return [radius*sin(a),h,masthead(mast,h)+radius*cos(a),1-.43*seam**24,h,tau*r*u]
  },true)
  for (const y of [2.38,4.025,5.72,7.367,8.789,top-.263]) {
    const at:P=[0,y,masthead(mast,y)], d=r*(1-.326*(y-2.2)/(reach-2.2))
    m.turn(iron,at,[[-.066,d-.01],[-.06,d+.007],[-.053,d+.012],
      [.052,d+.012],[.06,d+.007],[.063,d-.009]],51,1,false)
    radial(10,a=>m.at(at,[0,a,0],()=>m.at([0,0,d+.01],front,()=>bolt(m,zero,.009,bronze))))
    if (y===2.38 || y===7.367) {
      // A many-turn woolding; keep the actress's own rope entirely free.
      m.tube(shroud,sequence(417,i=>{
        const a=i*tau/52, h=y+.082+.000666*i
        return [(d+.011)*sin(a),h,masthead(mast,h)+(d+.011)*cos(a)]
      }),.019,13,0,false,.162)
    }
  }
  m.rod(heart,[0,top-.842,masthead(mast,top-.842)-.213],
    [0,truck,masthead(mast,truck)],.171,.057,28)
  m.block(tar,[0,top+.422,masthead(mast,top)-.112],[.534,.164,.716],.028)
  m.block(oxblood,[0,top-.77,masthead(mast,top)-.208],[.451,.17,.51],.015)
  for (const h of [top+.78,top+1.311,truck*.768,truck-.474]) {
    const q=(truck-h)/(truck-top+.842)
    m.disc(tar,[0,h,masthead(mast,h)-.213*q],.071+.119*q,.096,27)
  }
  const tip:P=[0,truck,masthead(mast,truck)]
  m.turn(bottle,tip,[[-.234,.069],[-.089,.067],[-.08,.133],[-.02,.144],[.019,.12],[.04,.05]],22)
  m.bead(brass,[0,truck+.067,tip[2]],.071,18,10)
}

function top(m: Workshop) {
  for (const k of signs) {
    m.block(heart,[k*.328,-.154,0],[.156,.211,1.618],.011)
    m.block(tar,[0,-.064,k*.51],[2.66,.128,.152],.009)
  }
  // A ship's top with a true lubber's hole on either side.
  for (let j=-8;j<=8;j++) {
    const x=.143*j
    const d=1.747-.427*(j/8)**4
    if(Math.abs(j)>5) m.block(plank,[x,.043,0],[.14,.086,d],.006)
    else for(const k of signs) m.block(plank,[x,.043,k*(.212+d/4)],[.14,.086,d/2-.424],.006)
  }
  for(let j=0;j<=8;j++) {
    const x=.284*(j-4)
    m.disc(iron,[x,.409,.732],.021,.707,9)
    m.bead(brass,[x,.769,.732],.028)
  }
  for(const h of [.373,.727]) m.rod(heart,[-1.18,h,.732],[1.18,h,.732],.026,.026,12)
  for (const k of signs) for(const j of signs) {
    m.rod(iron,[k*.14,-1.514,j*.135],[k*1.15,-.089,j*.515],.023)
  }
}

// A pair of deadeyes. Machined holes are visible through both discs from
// either side, each successive lead of the lanyard going through a hole.
function deadeyes(m: Workshop) {
  const ring=(x:number,y:number,r:number,n:number)=>sequence<XY>(n,i=>[x+r*cos(tau*i/n),y+r*sin(tau*i/n)])
  const lower=1.171, upper=1.839
  m.block(iron,[0,.388,-.14],[.063,1.43,.039],.009)
  m.tube(iron,[[0,.57,-.151],[0,.737,-.024],[0,.931,.001],[0,1.078,0]],.026,9,14)
  for(const h of [.053,.409,.659]) m.at([0,h,-.117],front,()=>bolt(m,zero,.013,rust))
  const eyes:XY[]=[[-.049,-.023],[0,.044],[.049,-.023]]
  for (const k of signs) {
    const y=k<0?lower:upper
    m.at([0,y,0],zero,()=>{
      const holes=eyes.map(([x,h])=>ring(x,k*h,.016,13))
      piercing(m,heart,ring(0,0,.108,39),-.041,.041,holes)
      for(const j of signs) m.at([0,0,j*.041],front,()=>{
        m.hoop(oak,zero,.093,.005,42,7)
        for(const [x,h] of eyes) m.hoop(tone(oak,.71),[x,0,-k*h],.016,.0029,16)
      })
      m.at(zero,front,()=>m.hoop(k<0?iron:shroud,zero,.113,.016,43,10))
    })
  }
  for(let i=0;i<3;i++) {
    const [x,h]=eyes[i],next=eyes[i+1]??[.079,-.023]
    const l=lower-h, u=upper+h
    m.tube(hemp,[[x,l,-.071],[x,l,-.039],[x,l,.039],[x,l+.014,.066],[x,l+.056,.067],
      [x,u-.056,.067],[x,u-.016,.065],[x,u,.039],[x,u,-.039],[x,u-.018,-.067],
      [next[0],lower-next[1]+.062,-.067],[next[0],lower-next[1],-.071]],
    .0113,12,123,false,.077)
  }
  for(const k of signs) m.tube(shroud,[[k*.106,upper,0],[k*.083,upper+.127,0],
    [k*.018,2.032,0],[0,2.118,0]],.019,11,19)
  whipping(m,[0,2.009,0],.035,.0098)
}

// Coils hang from fixed pins. A wash of wind passes down each rail; the
// loose ends bunch against one another and then fall back out of phase.
function hanks(s: Stage, falls: Matrix4[]) {
  const g=joint(s,'The strain on the pin rail',...zero)
  carve(g,'Hanks on the pins',pinFall,falls)
  const tilt=new Matrix4()
  for (const o of g.children) if (o instanceof InstancedMesh) {
    o.instanceMatrix.setUsage(DynamicDrawUsage)
    s.ticks.push(t=>{
      for (let i=0;i<falls.length;i++) {
        const pin=falls[i], z=pin.elements[14]
        const wind=.85*sin(1.64*t+.3*z)+.23*cos(3.12*t+.066*i)
        const sway=wind*(s.late?.061:.216)+.017*cos(5.97*t+2.32*i)
        tilt.makeRotationZ(sway).premultiply(pin)
        o.setMatrixAt(i,tilt)
      }
      o.instanceMatrix.needsUpdate=true
    })
  }
}

function standing(s: Stage, mast: Mast) {
  const {z,top:height,truck}=mast
  const eyes:Matrix4[]=[], pins:Matrix4[]=[], falls:Matrix4[]=[], knots:Matrix4[]=[]
  const g=station(s,`${mast.name} channels · deadeyes and lanyards`)
  const width=mast===main?1.183:1.695
  const channel=z+.052
  for (const k of signs) {
    const x=k*beam(channel)
    const slot=(i:number)=>channel+width*(i/4-.5)
    const low=(i:number):P=>[k*(beam(slot(i))+.198),2.103,slot(i)]
    const high=(i:number):P=>[k*1.137,height+.075,masthead(mast,height)+.242*(i-2)]
    function knot(i: number,t: number):P {
      const a=low(i),b=high(i)
      return [mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]
    }
    s.block(x-k*.377,channel,.436,width+.193)
    carve(g,'Shrouds, ratlines and futtock staves',m=>{
      m.block(tar,[x+.149*k,.744,channel],[.49,.091,width+.372],.012)
      m.block(oxblood,[x-.324*k,.931,channel],[.286,.081,width+.208],.015)
      for(const j of signs) {
        m.rod(iron,[x-k*.148,.611,channel+j*width*.43],[x-k*.413,.919,channel+j*width*.43],.025)
      }
      for(let j=0;j<9;j++) {
        const z=slot(j/2)
        pins.push(frame(x-.367*k,1.009,z))
        if(j%3!==1) falls.push(frame(x-.367*k,1.009,z,-k*pi/2))
      }
      for(let i=0;i<5;i++) {
        const [x,,z]=low(i)
        eyes.push(frame(x,0,z,k*pi/2))
        // Windings are resolved near the lower deadeyes; the lay smooths
        // towards the masthead where the individual strands are subpixel.
        m.tube(shroud,sequence(101,j=>knot(i,.28*j/100)),.028,14,0,false,.201)
        m.rod(shroud,knot(i,.28),high(i),.027,.021,9)
        m.rod(shroud,high(i),[k*.16,height+1.04,masthead(mast,height)-.14],.021,.016)
        m.rod(shroud,high(i),[k*.13,truck*.771,masthead(mast,truck*.771)],.015,.011)
      }
      const n=Math.floor((height-2.16)/.302)
      for (let j=0;j<n;j++) {
        const t=(j+.5)/n
        const points:P[]=[]
        for (let i=0;i<5;i++) {
          const at=knot(i,t)
          points.push(at)
          knots.push(frame(...at,0,-.38*k))
          if(i===4) break
          const b=knot(i+1,t)
          points.push([.5*(at[0]+b[0]),at[1]-.021,.5*(at[2]+b[2])])
        }
        m.tube(j%7?shroud:hemp,points,.012,7,24)
      }
      const back=mast===main?12.671:-7.075
      for (let j=0;j<2;j++) {
        const h=truck-1.01-j*4.505, d=back+.401*j
        m.tube(shroud,[[k*.081,h,masthead(mast,h)],[k*2.446,h*.514,mix(z,d,.5)],
          [k*(beam(d)+.083),.969,d]],.023,8,18)
      }
    })
  }
  carve(g,'Deadeyes · pierced lignum vitae',deadeyes,eyes)
  carve(g,'Belaying pins',belayingPin,pins)
  hanks(s,falls)
  carve(g,'Clove hitches at the ratlines',m=>{
    for(const y of [-.009,.009]) m.hoop(shroud,[0,y,0],.03,.0086,11,5)
    m.rod(hemp,[.028,-.016,-.016],[.029,.017,.017],.005)
  },knots)
}

export function rig(s: Stage) {
  const g=station(s,'Two masts · platforms and standing rigging')
  for(const mast of [main,fore]) {
    s.block(0,mast.z,2*mast.radius+.056,2*mast.radius+.056)
    carve(g,`${mast.name}mast · scarfed pine, wrought hoops and wooldings`,m=>spars(m,mast))
    standing(s,mast)
  }
  carve(g,'Fighting tops · beams and futtock irons',top,[main,fore].map(mast=>
    frame(0,mast.top,masthead(mast,mast.top))))
  carve(g,'Forestays · outer jib to the truck',m=>{
    for(const k of signs) {
      m.rod(shroud,[k*.179,main.truck*.791,masthead(main,main.truck*.791)],
        [k*.254,fore.top,masthead(fore,fore.top)],.026,.021,10)
      m.rod(shroud,[k*.124,main.truck-.277,masthead(main,main.truck-.277)],
        [k*.125,fore.truck*.78,masthead(fore,fore.truck*.78)],.018,.018,9)
    }
    for (const [y,z,h] of [[fore.truck-.22,-28.6,3.518],[fore.truck*.786,-26.305,2.86],
      [fore.top+.76,-23.728,2.068]]) {
      m.rod(shroud,[0,y,masthead(fore,y)],[0,h,z],.024,.02,10)
    }
  })
}
