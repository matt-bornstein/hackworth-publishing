import { tone, type Paint } from '../../furniture/finishes'
import { oval, sequence, signs, tau, type P, type XY } from '../../furniture/workshop'
import { half, PI, random } from '../workshop'
import { black, brass, Detail, nickel } from './detail'

const { sin, cos } = Math
type Profile = [outset: number, projection: number, value: number][]

// The section runs from a recessed joint, over a bead, through a cove and
// out round the ovolo. Each mitre gets independent normals on its two faces.
const casing: Profile = [
  [0,0,.51],[.033,.259,.72],[.073,.391,.91],[.142,.446,1.09],[.197,.432,1],
  [.251,.361,.81],[.284,.197,.65],[.367,.218,.74],[.493,.264,.91],
  [.552,.366,1],[.576,.531,1],[.617,.598,1.12],[.691,.681,1.04],
  [.775,.698,1],[.856,.673,.96],[.93,.576,.83],[.978,.466,.71],[1,0,.56],
]
const bead: Profile = [[0,0,.6],[.067,.22,.8],[.21,.35,1],[.5,.434,1.1],[.79,.351,1],[.932,.22,.8],[1,0,.56]]
const corners: XY[] = [[-1,-1],[-1,1],[1,1],[1,-1],[-1,-1]]

/** Width and height describe the clear opening, not the outer frame. */
export function surround(m:Detail,p:Paint,[x,y,z]:P,w:number,h:number,r:number,simple=false) {
  const mould=simple ? bead : casing
  for(let edge=0;edge<4;edge++) {
    m.patch(p,1,mould.length-1,(_u,_v,i,j)=>{
      const [dx,dy]=corners[edge+i], [a,b,t]=mould[j]
      const u=(w*.5+r*a)*dx, v=(h*.5+r*a)*dy
      return [x+u,y+v,z+b*r,t,u,v]
    })
  }
}

export function panel(m:Detail,p:Paint,edge:Paint,[x,y,z]:P,w:number,h:number,breadth:number) {
  const u=w-2*breadth, v=h-2*breadth
  surround(m,edge,[x,y,z],u,v,breadth)
  m.block(tone(p,.61),[x,y,z],[u,v,.011])
  m.block(p,[x,y,z+.006],[u-.026,v-.026,breadth*.462],breadth*.126)
  surround(m,p,[x,y,z+.007+breadth*.227],u-.096,v-.096,.023,true)
}

export function archivolt(m:Detail,p:Paint,[x,y,z]:P,w:number,rise:number,breadth:number,simple=false) {
  const profile=simple ? bead : casing
  m.patch(p,36,profile.length-1,(u,_v,_i,j)=>{
    const [a,b,t]=profile[j], phi=PI*(1-u)
    return [x+(w*.5+a*breadth)*cos(phi),y+(rise+a*breadth)*sin(phi),z+b*breadth,t,u*w,a*breadth]
  })
}

/** Independent, tapered and chamfered wedge stones around a round head. */
export function voussoirs(m:Detail,p:Paint,[x,y,z]:P,w:number,rise:number,r:number,n:number) {
  for(let i=0;i<n;i++) {
    const key=i*2===n-1
    const reach=key ? 1.46*r : r
    const depth=key ? .86*r : .61*r
    const shape=(cut:number):XY[]=>{
      const a=(i+.018+cut*.056)*PI/n,b=(i+.982-cut*.056)*PI/n
      const inner=cut*.079*r,outer=reach-inner
      return [[(w*.5+inner)*cos(a),-(rise+inner)*sin(a)],
        [(w*.5+outer)*cos(a),-(rise+outer)*sin(a)],
        [(w*.5+outer)*cos(b),-(rise+outer)*sin(b)],
        [(w*.5+inner)*cos(b),-(rise+inner)*sin(b)]]
    }
    m.at([x,y,z],[half,0,0],()=>{
      m.mould(tone(p,key ? 1.12 : .91+.081*cos(5*i)),[0,0,0],
        [[-.044,shape(0),.62],[depth*.831,shape(0),.83],[depth*.965,shape(.67)],[depth,shape(1)]])
    })
  }
}

/** Hot button heads, rebated screws and hex nuts share a body profile. */
export function rivet(m:Detail,p:Paint,[x,y,z]:P,r:number,n=10) {
  const profile:XY[]=[[1,0],[.966,.227],[.724,.522],[.419,.673],[0,.704]]
  m.patch(p,n,4,(u,_v,_i,j)=>{
    const [w,h]=profile[j], a=tau*u
    return [x+w*r*cos(a),y+w*r*sin(a),z+h*r,.65+.36*sin(j*.437)]
  },true)
}

export function bolt(m:Detail,p:Paint,at:P,r:number,screw=false) {
  m.at(at,[half,0,0],()=>{
    m.disc(tone(p,.61),[0,0,0],r*1.23,r*.223,14)
    m.turn(p,[0,0,0],[[.057*r,r],[.61*r,r],[.731*r,.792*r]],screw ? 14 : 6)
    if(screw) m.at([0,.74*r,0],[0,sin(79*at[0]+36*at[1]),0],()=>m.block(black,[0,0,0],[1.297*r,.015*r,.106*r]))
  })
}

/** Embossed radial acanthus boss. The lobes taper and curl out of the plate. */
export function rosette(m:Detail,p:Paint,[x,y,z]:P,r:number,lobes=8) {
  m.patch(p,6*lobes,7,(u,v)=>{
    const a=tau*u, leaf=.5+.5*cos(a*lobes)
    const radius=r*(.167+.841*v)*(.822+.178*leaf*v)
    const ridge=.175*sin(PI*v)+.113*leaf*(1-v)+.228*leaf*sin(PI*v)
    return [x+sin(a)*radius,y+cos(a)*radius,z+r*ridge,.76+.31*leaf,u,v]
  },true)
  rivet(m,p,[x,y,z+r*.146],r*.268,14)
}

/** A scroll of flat forged strip (not round wire). Each transverse loop
 * has four flats, four small chamfers and an exposed polished edge. */
export function scroll(m:Detail,p:Paint,[x,y,z]:P,r:number,phase:number,hand=1) {
  const rise=hand*tau*1.17
  const rim=oval(.142*r,.229*r,.025*r,1)
  m.patch(p,rim.length,24,(_u,v,i)=>{
    const a=phase+rise*v, [u,w]=rim[i%rim.length]
    const b=r*(1-.874*v)
    // Clockwise windings also reverse the local tangent frame.
    const radius=b+u*hand
    return [x+radius*cos(a),y+radius*sin(a),z+w,.78+.22*w/(.114*r),v,u]
  },true)
  const a=phase+rise
  m.bead(p,[x+r*.127*cos(a),y+r*.127*sin(a),z],[.121*r,.121*r,.131*r],8,5)
}

export function hinge(m:Detail,p:Paint,[x,y,z]:P,h:number) {
  const r=h*.085
  m.block(p,[x,y,z],[h*.817,h*.925,r],r*.29)
  for(const k of signs) for(const d of signs) bolt(m,nickel,[x+k*h*.278,y+d*h*.266,z+r*.5],r*.489,true)
  for(let i=-2;i<=2;i++) m.disc(i%2 ? p : tone(p,.77),[x,y+h*.2*i,z+r],r,h*.188,12)
  for(const k of signs) m.bead(brass,[x,y+k*.501*h,z+r],r*.895,10,6)
}

/** Plank centre line in local X. The corners have independent chips, the
 * grain face is cupped and the sawn ends follow the actual wane. */
export function board(m:Detail,p:Paint,length:number,width:number,depth:number,seed:number,n=13) {
  const rand=random(seed*991+241), h=width*.5,d=depth*.5
  const b=Math.min(.01,h*.16,d*.31)
  const section:P[]=[
    [-h+b,-d,.5],[-h,-d+b,.58],[-h,d-b,.72],[-h+.34*b,d-.33*b,.94],[-h+b,d,1],
    [-.37*h,d-b*.09,1],[.13*h,d-.22*b,.973],[h-b,d,1],[h-.14*b,d-b*.44,.94],
    [h,d-b,.751],[h,-d+b,.654],[h-b,-d,.59],[-h+b,-d,.5],
  ]
  const sections=sequence(n+1,i=>{
    const bow=sin(PI*i/n)*.0037
    const chips=[b*rand()**5*1.241,b*rand()**5*1.73]
    return section.map(([y,z,t]):P=>{
      const chip=chips[y<0 ? 0 : 1]*(Math.abs(y)/h)**7
      return [y-Math.sign(y)*chip,z+bow-(z>0 ? chip*.46 : 0),t*(1-.21*chip/b)]
    })
  })
  m.patch(p,n,section.length-1,(u,v,i,j)=>{
    const [y,z,t]=sections[i][j]
    return [(u-.5)*length,y,z,t,length*u,seed*.34+v*width]
  })
  for(const k of signs) {
    const cut=sections[k>0 ? n : 0].slice(0,-1).map<XY>(([y,z])=>[-k*y,z])
    m.at([length*.5*k,0,0],[0,0,-k*half],()=>m.face(tone(p,.721),[0,0,0],cut))
  }
}
