import { paint } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { contact, half, PI, sign } from '../workshop'
import { black, Detail, iron, lamp, matte, plates, trim } from './detail'
import { barrel, crate, derrick, lorry, warehouse } from './freight'

const { sin,cos }=Math
const steel=iron(0x534940), rust=iron(0x783f28), ironwork=iron(0x424d4d)
const wood=paint('veneer',0x725338)

function gasHolder(m: Detail, height: number) {
  const r=6.739,n=18
  const p=(i:number,y:number):P=>[r*sin(i*tau/n),y,r*cos(i*tau/n)]
  m.turn(ironwork,[0,0,0],[[0,6.446],[height-.389,6.422],[height,6.107],[height+.514,4.984],[height+1.091,1.309]],n)
  for(let i=0;i<n;i++) {
    const a=tau*i/n
    m.block(steel,p(i,9.14),[.267,18.441,.311])
    m.block(rust,p(i,18.312),[.367,.761,.408])
    for(let j=0;j<4;j++) {
      const y=4.51*j
      m.beam(ironwork,p(i,y),p(i+1,y+4.481),.102)
      m.beam(ironwork,p(i+1,y),p(i,y+4.481),.102)
      m.beam(steel,p(i,y+4.491),p(i+1,y+4.491),.216)
    }
    m.rod(rust,[6.427*sin(a),height-.163,6.427*cos(a)],[1.292*sin(a),height+1.136,1.292*cos(a)],.061)
  }
  for(let h=2.144;h<height;h+=3.284) m.hoop(steel,[0,h,0],6.435,.123,n,5)
  for(const y of [height,height+1.041]) m.hoop(steel,[0,y,0],6.333,.052,n,5)
  for(let j=0;j<38;j++) {
    const a=.08*j
    m.at([7.014*sin(a),.312*j,7.014*cos(a)],[0,a,0],()=>m.block(steel,[0,0,0],[.552,.1,.819]))
  }
  m.tube(steel,sequence(39,j=>[7.391*sin(j*.08),1.091+.312*j,7.391*cos(j*.08)]),.047,5)
}

function girderBridge(m:Detail) {
  // Pipes are carried over the ash road, with a maintenance catwalk alongside.
  for(const k of signs) {
    for(const z of [-11.973,9.84]) m.block(rust,[1.177*k,4.613,z],[.344,9.582,.333])
    const x=1.214*k
    for(const y of [7.715,9.46]) m.block(steel,[x,y,-1.161],[.23,.269,26.91])
    for(let j=0;j<17;j++) {
      const z=-14.181+j*1.537
      m.beam(rust,[x,7.821,z],[x,9.393,z+1.537],.116)
      m.beam(rust,[x,9.393,z],[x,7.821,z+1.537],.116)
    }
    m.tube(steel,[[.527*k,.44,-15.981],[.527*k,7.317,-15.981],[.527*k,8.684,-12.602],
      [.527*k,8.684,11.129],[.527*k,8.909,13.65],[.527*k,11.719,16.545]],.387,13)
    for(let j=-5;j<=4;j++) m.at([.527*k,8.684,j*2.241],[half,0,0],()=>m.disc(rust,[0,0,0],.49,.17,14))
  }
}

function carts(m:Detail,n:number) {
  const extent=n*3.2055+.136
  for(const d of signs) m.block(steel,[0,.126,.689*d],[extent*2,.188,.093])
  for(let j=0;j<2*extent;j+=.766) m.block(wood,[j-extent,0,0],[.224,.159,2.564])
  for(let i=0;i<n;i++) {
    const x=6.411*(i-(n-1)*.5)
    m.block(black,[x,.819,0],[5.982,.387,2.182])
    m.block(steel,[x,1.608,0],[5.932,1.367,2.372])
    m.block(rust,[x,2.238,0],[6.034,.169,2.486])
    m.print(plates.island,[x,1.591,1.228],2.219,.416)
    for (const k of signs) {
      m.rod(steel,[x+2.061*k,.588,-.886],[x+2.061*k,.588,.886],.441,.421,13)
      for(let j=-2;j<=2;j++) m.block(rust,[x+1.361*j,1.628,k*1.182],[.086,1.171,.084])
    }
    for(let j=0;j<9;j++) m.bead(matte(j%2 ? 0x4d4339 : 0x534f4c),[x+j*.577-2.344,2.258,cos(j)*.347],[.63,.33+.22*sin(i+j),.668],8,4)
  }
}

export function railYard(s:Stage) {
  const m=new Detail()
  m.at([-32.28,0,-25.31],[0,-.613,0],()=>gasHolder(m,11.674))
  m.at([26.483,0,27.991],[0,.968,0],()=>gasHolder(m,14.073))
  for(const [x,z,a] of [[-25.861,-9.738,.811],[28.417,11.368,2.754]]) {
    m.at([x,0,z],[0,a,0],()=>derrick(m))
    // The two side trestles leave a passage underneath the cranes.
    for (const d of signs) for(let i=-4;i<=4;i++) {
      const u=.458*i,v=d*1.454
      s.block(x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a),.849,.849)
    }
  }
  // Footings stand clear of the moving Long Island train at z=-15.
  for(const x of [-36.84,39.44]) {
    m.at([x,0,3.417],[0,0,0],()=>girderBridge(m))
    for (const k of signs) for (const z of [-8.556,13.257]) s.block(x+1.177*k,z,.359,.363)
    s.block(x,-12.564,1.89,.876)
  }
  m.at([-26.452,0,6.812],[0,.086,0],()=>lorry(m,false))
  m.at([30.639,0,-6.693],[0,PI-.213,0],()=>lorry(m,false))
  s.block(-26.452,6.812,4.968,2.213)
  s.block(30.639,-6.693,5.049,2.734)
  contact(s.fixed,-26.452,0,6.812,6.217,3.296)
  contact(s.fixed,30.639,0,-6.693,6.217,3.296)
  for (const [x,z,n] of [[32.837,-10.204,4],[-34.681,10.861,5]]) {
    m.at([x,0,z],[0,z<0 ? 0 : PI,0],()=>carts(m,n))
    s.block(x,z,n*6.411+.431,2.513)
  }
  for(const [x,z,w,h] of [[-46,-26,12,8],[-28,25,18,9],[39,28,11,12],[33,-29,19,9],[4,38,22,12],
    [73,-10,16,7],[74,13,15,9],[69,24,11,13],[-67,15,17,7],[-64,-11,14,11]]) {
    m.at([x,0,z],[0,z>0 ? PI : 0,0],()=>warehouse(m,w,h))
  }
  for (let j=0;j<8;j++) {
    const x=22.589+j*1.729
    crate(m,[x,0,6.76],1.462)
    s.block(x,6.76,1.501,1.393)
    s.block(-x,-5.261,.173,.173)
    if(j%3) barrel(m,[x,1.194,6.769])
    m.rod(steel,[-x,.039,-5.261],[-x,3.548,-5.261],.079)
    m.bead(j%3===0 ? lamp : trim,[-x,3.56,-5.26],.132,9,4)
  }
  m.mount(s.fixed,'Flushing meadows freight district')
  sign(s.fixed,'QUEENS   •   COKE   &   COAL',11.671,1.523,33,6.034,-25.73,'#5a3932','#d6ba80')
}
