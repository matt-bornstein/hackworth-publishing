import { paint, tone } from '../../../furniture/finishes'
import { front, mix, oval, pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { rivet } from '../../../world/boroughs/relief'
import { half, random } from '../../../world/workshop'
import { ash, board, brass, bronze, clamp, flax, indigo, iron, joint, moving, nail,
  oak, scarlet, string, whipping, zero, type Lodge } from './atelier'
import { root } from './bark'
import { basket, pillow } from './textiles'

const { abs, cos, sin } = Math

// The bed's underside is a large part of the wall by day. A single
// continuous cord runs back and forth between the pegs, then a second
// one weaves across it. The worn rails show through the gaps.
function truckle(m: Detail) {
  const rand = random(763)
  for (const k of signs) {
    m.block(oak,[0,.212,1.033*k],[4.69,.156,.124],.014)
    m.block(ash,[0,.184,1.089*k],[4.67,.03,.017],.006)
    m.at([2.285*k,.21,0],[0,half,0],()=>m.block(board,zero,[1.96,.152,.119],.009))
    for (const j of signs) {
      const x = 2.254*k,z=.992*j
      m.turn(ash,[x,0,z],[[0,.056],[.012,.066],[.024,.069],[.039,.049],
        [.063,.039],[.089,.052],[.106,.078],[.139,.081],[.171,.072]],24)
      m.hoop(iron,[x,.123,z],.079,.005)
      m.at([x,.139,z],[pi,0,0],()=>nail(m,[0,.003,.08],.011))
    }
    for (let i=0;i<39;i++) {
      const x = (i-19)*.113
      m.at([x,.146,k*1.017],[pi,0,0],()=>{
        m.turn(ash,zero,[[0,.019],[.046,.017],[.05,.022],[.063,.021],[.066,.017]],12)
        nail(m,[0,.066,0],.006,bronze)
      })
    }
  }
  for (const x of [-1.38,0,1.38]) {
    m.block(ash,[x,.246,0],[.083,.081,2.017],.007)
    for (const z of [-.87,-.32,.32,.87]) {
      m.at([x,.208,z],[pi,0,0],()=>nail(m,zero,.012))
    }
  }
  const rope: P[] = []
  for (let i=0;i<39;i++) {
    const x=(i-19)*.113, k = i%2===0?1:-1
    for (let j=0;j<=36;j++) {
      const z=k*(j/18-1)*.96
      rope.push([x,.135+.012*sin(pi*(j/36))-.011*cos(pi*(j/2+i)),z])
    }
    if (i<38) rope.push([x-.019,.117,k*1.028],[x,.11,k*1.043],[x+.111,.11,k*1.04],[x+.13,.115,k*1.027])
  }
  m.tube(string,rope,.011,8)
  for (let j=1;j<18;j++) {
    const x = 2.15, z=(j/9-1)*.96
    m.tube(tone(flax,.56+.26*rand()),sequence(41,i=>{
      const u=i/40
      return [mix(-x-.112,x+.112,u),.14+.013*cos((j+i-1)*pi),z+.002*sin(31*u+j)]
    }),.0105,8)
  }
  // The striped tick bears on the cords, between the rolled welts.
  m.mould(flax,zero,[[.157,oval(4.38,1.89,.117),.48],[.19,oval(4.431,1.938,.089),.58],
    [.283,oval(4.54,2.03,.083),.67],[.29,oval(4.625,2.13,.11),.79],
    [.311,oval(4.667,2.153,.117)],[.416,oval(4.665,2.148,.112)],[.452,oval(4.52,2.06,.131)]])
  for (const y of [.302,.412]) m.outline(indigo,[0,y,0],oval(4.667,2.151,.115),.005)
  for (let i=0;i<78;i++) {
    const x=(i-38.5)*.057
    m.block(tone(indigo,.74),[x,.36,1.076],[.008,.103,.003],.001)
  }
  // These short stanchions support the pillows when the bed stands up.
  m.block(ash,[0,.524,-1.072],[4.66,.056,.044],.008)
  for(let i=-8;i<=8;i++) {
    const x=i*.283
    m.turn(oak,[x,0,-1.072],[[.234,.021],[.334,.017],[.377,.022],[.441,.013],
      [.49,.021],[.5,.024],[.522,.017]],14)
    nail(m,[x,.552,-1.072],.0075,brass)
  }
}

/** Corded counterpane with individually puffed scraps of sailcloth. The
 * sleeper in XIII lies on the outside, so the quilt falls across an empty bed. */
function counterpane(m: Detail) {
  const colors = [indigo,scarlet,paint('batiste',0xe8ae4c),flax,paint('batiste',0x30505e)]
  const w = 4.6,d = 2.12, nx=14,nz=7
  const rand = random(107)
  for (let i=0;i<nx;i++) for (let j=0;j<nz;j++) {
    const corner = i===0||i===nx-1 || j===0||j===nz-1
    const diamond = abs(i-6.5)+abs(3-j)
    const k = corner ? (i+j)%2===1 ? 4 : 0 : Math.floor(diamond+.51)%4
    const p = tone(colors[k],.71+.25*rand())
    const x0 = (i/nx-.5)*w, z0=(j/nz-.5)*d
    m.patch(p,12,12,(u,v)=>{
      const x=x0+w*u/nx,z=z0+d*v/nz
      const bulge = (sin(pi*u)*sin(pi*v))**.39, seam = (1-bulge)*.016
      const tuck = .0019*(cos(27*u+7*v)+sin(32*v-13*u))*bulge*(1-bulge)
      return [x,.48-seam+tuck,z,.71+.29*bulge,x,z]
    },false,true)
    for (let n=0;n<11;n++) {
      const x=x0+w*(n+.19)/(nx*11)
      m.rod(flax,[x,.4647,z0],[x+.013,.4647,z0],.0015,.0015,5)
    }
    if (i*j>0) m.bead(i%2?indigo:scarlet,[x0,.468,z0],[.011,.005,.011],9,5)
  }
  // Skirt falls over the foot. The lining turns back into itself above
  // the brass tacks; the creases continue through the embroidered stripe.
  function point(t: number, v: number): P {
    const a=t*tau*29, wave = sin(a)+.36*cos(2.3*a+t)
    const z=mix(1.06,1.085,1-(1-v)**8)+.012*v*wave
    return [(t-.5)*w,.464-v*(.119+.006*sin(.5*a)+.004*wave),z]
  }
  for (const [i,p] of [indigo,flax,scarlet,flax].entries()) {
    const bottom = [0,.72,.81,.927,1]
    m.patch(p,207,i?2:9,(u,v)=>{
      const [x,y,z]=point(u,mix(bottom[i],bottom[i+1],v))
      return [x,y,z,.93+.14*sin(u*tau*29),x,y]
    },false,true)
  }
  m.tube(flax,sequence(211,i=>point(i/210,1)),.0035,6)
  m.block(indigo,[0,.455,0],[4.535,.024,2.104],.008,.086)
  for (const k of signs) m.patch(indigo,57,9,(u,v)=>{
    const z = (u-.5)*d
    return [k*(w*.5+.028*(1-(1-v)**4)+v*.008*sin(54*z)),.464-.104*v,z,1,z,.104*v]
  },false,k<0)
}

function perch(m: Detail) {
  m.block(board,[0,1.304,0],[.122,2.598,.124],.012)
  m.block(ash,[0,.221,.148],[.106,.441,.284],.011)
  m.beam(iron,[0,.228,.019],[0,.378,.316],.063,.085,.009)
  m.at([0,.34,.30],[0,0,half],()=>{
    m.turn(bronze,zero,[[-.084,.054],[-.073,.071],[-.065,.068],[-.061,.043],
      [.062,.043],[.066,.067],[.078,.071],[.085,.054]],24)
    m.disc(brass,zero,.019,.188)
  })
  for (let j=0;j<5;j++) rivet(m,brass,[0,.62+j*.416,.061],.014)
}

export function greatBed(lodge: Lodge) {
  const { s } = lodge
  for (const k of signs) {
    const x = -.25+k*2.421
    lodge.stamp('Two trunnions for the great bed',perch,[x,0,-3.90])
    s.block(x,-3.756,.153,.477)
  }
  const carriage = joint(s.live,'The six-thirty pivot',[-.25,.34,-3.60])
  const bed = joint(carriage,'One great bed',[0,-.34,.95])
  lodge.draw(bed,'Turned feet and knotted web',truckle)
  lodge.draw(bed,'The counterpane',counterpane)
  const bolsters = sequence(8,i=>{
    const p = i%3
    return lodge.copy(bed,`Little bolster · ${p}`,m=>{
      pillow(m,flax,zero,[.504,.107,.328],.63+p*1.2,p===1?scarlet:indigo)
    },[i===7?2.07:-2.03+.55*i,.53,-.74],.037*cos(4*i))
  })
  const mark = moving(s)
  function lower(amount: number) {
    const a = (1-clamp(amount))*half
    carriage.rotation.x = -a
    const front = -3.6+2.05*cos(a)+.34*sin(a)
    const back = -3.6-.15*cos(a)-.25*sin(a)
    mark(-.25,(front+back)/2,4.7,front-back)
  }
  lower(0)
  return {
    bed:lower,
    pillow(index: number, visible: boolean) { bolsters[index].visible = visible },
  }
}

/** Michael's hammock turns about the two coaxial ceiling eyes, not
 * about the basket itself. Both pairs of falls stay tied to the rim. */
export function cradle(lodge: Lodge) {
  const {s} = lodge
  const at: P = [-3.46,3.15,-1.9]
  lodge.piece('Two overhead eyes for the baby',at,0,m=>{
    root(m,[[.064,.47,-1.65],[-.046,.232,-.82],[0,.176,.04],[.067,.193,.64],
      [-.077,.56,1.424]],[.14,.136,.107,.126,.145],14)
    for (const k of signs) {
      const z = k*.49
      m.tube(bronze,[[0,0,z],[-.036,.031,z],[-.032,.214,z],[.046,.223,z]],.013,10,15)
      m.at([0,0,z],front,()=>m.hoop(brass,zero,.037,.008,28,9))
    }
  })
  const swing = joint(s.live,'Hung up in a basket',at)
  lodge.draw(swing,'Four laid fibre falls',m=>{
    for (const k of signs) {
      const z = k*.49
      for (const j of signs) {
        m.tube(string,[[0,0,z],[.011*j,-.147,z],[.261*j,-2.323,z],[.26*j,-2.451,z]],
          .011,12,110,false,.047)
        m.at([.263*j,-2.315,z],[0,0,.103*j],()=>whipping(m,zero,.014,.0036,7))
      }
      whipping(m,[0,-.136,z],.021,.0044,7,indigo)
    }
  })
  const wicker = joint(swing,'Basket cradle',[0,-2.662,0])
  lodge.draw(wicker,'Woven sides and double rand',m=>{
    basket(m,.708,1.383,.37,741)
    m.outline(indigo,[0,.37,0],oval(.71,1.382,.284,14),.014,12)
    pillow(m,flax,[0,.086,0],[.597,.092,1.248],3,scarlet)
    // Folded napkin over the open foot and a tasselled star above it.
    m.patch(indigo,48,27,(u,v)=>{
      const a = tau*u*4+.46*sin(13*v), t = .33-v*.19
      return [(u-.5)*.29,.37+.027*sin(pi*v)-.169*v**2-.023*(1-v)**2,
        .661+.048*(1-t)+.013*sin(a)-.102*(1-v)**11,.82+.14*sin(a),u*.29,v*.26]
    })
    m.tube(scarlet,[[-.139,.208,.701],[0,.204,.709],[.138,.209,.70]],.006,8,24)
    m.tube(string,[[.253,.51,.488],[.313,.411,.536],[.311,.288,.578]],.0037,8,21)
    m.at([.311,.269,.58],[0,.63,0],()=>{
      m.at(zero,front,()=>{
        m.turn(brass,zero,[[-.008,.02],[0,.024],[.01,.021]],22)
        radial(5,a=>m.at(zero,[0,a,0],()=>m.face(bronze,[0,0,0],
          [[-.012,.016],[0,.044],[.012,.016]])))
      })
      for (let j=0;j<13;j++) {
        m.rod(j%2?scarlet:indigo,[0,-.021,0],[.017*sin(j*2),-.083,.014*cos(j*2)],.002)
      }
    })
  })
  const mark = moving(s)
  function roll(angle = 0) {
    swing.rotation.z = angle
    mark(at[0]+2.48*sin(angle),at[2],.732+.38*abs(sin(angle)),1.404)
  }
  roll()
  return roll
}
