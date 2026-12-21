import { Group } from 'three'
import { type Paint } from '../../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, tau, Workshop, type P, type XY } from '../../../furniture/workshop'
import { bright, bronze, copper, finish, gold, ink, patina, ruby, steel } from './enamels'

export * from './enamels'
export { type Group }
export { tone, type Paint } from '../../../furniture/finishes'
export { mix, oval, pi, radial, ring, sequence, signs, tau, type Workshop, type P, type XY } from '../../../furniture/workshop'
export const { cos, sin, sqrt, atan2 } = Math
export const O:P=[0,0,0]
export const rise=(t:number,start:number,end:number) => {
  const u=Math.max(0,Math.min(1,(t-start)/(end-start)))
  return u*u*(3-2*u)
}

/** The cabinet drawings are dimensioned in millimetres. Each moving link
 * has its own origin at its pivot and just one indexed batch per stock. */
export function part(parent:Group,name:string,at:P,draw:(m:Workshop)=>void) {
  const g=new Group(), m=new Workshop()
  g.name=name
  g.position.set(...at)
  draw(m)
  for(const [key,b] of m.batches) {
    // Undo the furniture shop's anisotropic grain multiplier for metal.
    for(let i=0;i<b.uv.length;i++)b.uv[i]/=key==='metal'?(i%2?6000:4000):1000
    const mesh=b.mesh(key)
    mesh.material=finish(key)
    mesh.name=`${name} · ${key}`
    g.add(mesh)
  }
  parent.add(g)
  return g
}

export function disc(m:Workshop,p:Paint,at:P,r:number,depth:number,n=28) {
  m.at(at,front,()=>m.disc(p,O,r,depth,n))
}

export function bezel(m:Workshop,p:Paint,at:P,r:number,wire:number,n=36) {
  m.at(at,front,()=>m.hoop(p,O,r,wire,n,6))
}

// A saw cut through the plate, including the inside walls of every hole.
// The drawing is in XY viewed from the front; the lathe works in XZ.
export function plate(m:Workshop,p:Paint,z:number,depth:number,path:XY[],holes:XY[][]=[]) {
  function contour(loop:XY[],inside:boolean) {
    const winding=loop.reduce((sum,[x,y],i)=>{
      const [a,b]=loop[(i+1)%loop.length]
      return sum+x*b-y*a
    },0)
    const row:XY[]=loop.map(([x,y])=>[x,-y])
    if((winding<0)!==inside)row.reverse()
    return row
  }
  const outside=contour(path,false), openings=holes.map(h=>contour(h,true))
  m.at([0,0,z],front,()=>{
    for(const loop of [outside,...openings])m.mould(p,O,[[-depth/2,loop,.68],[depth/2,loop]],false)
    for(const k of signs)m.face(p,[0,k*depth/2,0],outside,k<0,undefined,openings)
  })
}

export function wire(m:Workshop,p:Paint,z:number,path:XY[],r:number) {
  m.tube(p,path.map(([x,y])=>[x,y,z]),r,6,0,true)
}

/** A hollow ground slot, not a black stripe on a flat screw head. */
export function screw(m:Workshop,[x,y,z]:P,r=4) {
  m.at([x,y,z],[0,0,1.37*x+.13*y],()=>{
    disc(m,steel,O,r,.42*r,16)
    const half=sequence<XY>(11,i=>{
      const a=.105+i*(pi-.21)/10
      return [.9*r*cos(a),.9*r*sin(a)]
    })
    for(const k of signs)plate(m,bright,.29*r,.19*r,half.map(([u,v])=>[u,k*v]))
  })
}

/** Raised chaton with a rose cut, eight pavilion facets, eight crown
 * facets, and four burnished claws. Local +Z is towards the observer. */
export function jewel(m:Workshop,[x,y,z]:P,r:number,stone:Paint=ruby) {
  m.at([x,y,z],front,()=>{
    m.turn(bronze,O,[[-.12*r,.98*r],[.14*r,r],[.32*r,.87*r]],24)
    m.hoop(bright,[0,.34*r,0],.82*r,.108*r,24,7)
    radial(8,(a,i)=>{
      m.patch(stone,1,2,(u,_v,_,j)=>{
        const t=a+u*pi/4,q=r*[.78,.62,.31][j]
        return [q*sin(t),r*[.29,.58,.78][j],q*cos(t),i%2?.81:1.31]
      })
      if(i%2)m.bead(gold,[.712*r*sin(a),.483*r,.712*r*cos(a)],r*.131)
    })
    m.disc(stone,[0,.756*r,0],r*.311,r*.05,8)
  })
}

/** Bun feet, cavetto, enclosing wires and two crossed rose-engine cuts.
 * Top = 62, the zero here is the common stand's actual table surface. */
export function casework(m:Workshop,w:number,d:number,p:Paint,corner=46) {
  for(const k of signs)for(const j of signs) {
    const foot:P=[k*(w/2-61),0,j*(d/2-45)]
    m.turn(bronze,foot,[[0,19],[2,21],[6,19],[10,24],[13,22],[16,16]],24)
    m.hoop(bright,[foot[0],9,foot[2]],23,1.6,24,6)
  }
  const rim=(a:number)=>oval(w-a,d-a,corner-a/2,9)
  m.mould(gold,O,[[15,rim(15)],[19,rim(2)],[21,rim(1)],[24,rim(12),.6],
    [52,rim(12)],[55,rim(0)],[58,rim(2)],[61,rim(10)]])
  m.block(p,[0,38,0],[w-8,30,d-8],2,corner-4)
  m.block(ink,[0,61,0],[w-32,2,d-32],.74,corner-16)
  for(const k of signs) {
    m.outline(k<0?patina:copper,[0,38+13*k,0],rim(8),1.26,6)
    m.outline(bright,[0,38+11*k,0],rim(7),1.35,6)
    const span=w-corner*2-18, count=Math.round(span/29)
    for(const j of signs)m.tube(j>0?bright:gold,sequence(count*10+1,i=>{
      const a=tau*i/10
      return [span*(i/(count*10)-.5)+3*sin(a),38+j*8*cos(a),k*(d/2-3+j*sin(a))]
    }),.86,5)
    for(let i=0;i<count;i++)m.bead(gold,[span*((i+.5)/count-.5),38,k*(d/2-3)],1.85)
    for(const j of signs)m.at([k*(w/2-4),38,j*(d/2-corner-24)],[0,k*pi/2,0],()=>screw(m,O,6))
  }
}

export function column(m:Workshop,[x,y,z]:P,r:number,p:Paint=ink) {
  const h=y-62
  m.turn(p,[x,62,z],[[0,1.45*r],[.07*h,1.31*r],[.13*h,r],[.79*h,.68*r],[.91*h,r],[h,.95*r]],24)
  m.flutes(gold,[x,62,z],12,[[.11*h,r*1.15,0],[.17*h,r*1.19,.16*r],
    [.75*h,r*.89,r*.16],[.83*h,r*.87,0]],.37)
  for(const [u,s] of [[.04,1.41],[.11,1.17],[.83,.91],[.9,1.04]])
    m.hoop(bright,[x,62+u*h,z],r*s,r*.083,24,6)
}
