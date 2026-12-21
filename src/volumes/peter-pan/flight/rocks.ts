import { Vector3, type Group, type Matrix4 } from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, pi, sequence, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { flint, frame, make, stone } from './studio'

const { sin,cos } = Math

/** A local rock surface, radii one, base at 0 and broken crown at 1.
 * Carry the same fractures around the corner onto the top, exposing
 * darker, less weathered material under each overhanging stratum. */
function joint(m: Workshop, seed: number, close: boolean) {
  const rng = random(seed*1349)
  const n = 6+seed%4
  const corners = sequence(n,i=>{
    const a = tau*(i+.31*rng())/n, r = .833+.26*rng()
    return {x:r*sin(a),z:r*cos(a),split:.32+.17*rng(),dip:.05+.12*rng()}
  })
  const cuts = [[0,.892,.62],[.15,.97,.69],[.237,.99,.76],[.255,.944,.59],
    [.28,.995,.83],[.447,.967,.94],[.465,.899,.66],[.48,.935,.85],[.744,.908,.94],
    [.771,.879,.84],[.79,.892,.97],[.93,.857,1],[1,.778,1],[1.031,.174,1],[1.041,0,1]]
  const levels = close ? cuts : cuts.filter((_,i)=>[0,3,5,6,7,11,12,14].includes(i))
  const sides = n*(close?8:4)
  m.patch(flint,sides,levels.length-1,(u,_,i,j)=>{
    const a = Math.floor(u*n), t = u*n-a
    const p = corners[a%n], q = corners[(a+1)%n]
    const split = mix(p.split,q.split,t), crown = mix(p.dip,q.dip,t)
    const [h,w,value] = levels[j]
    const chip = .034*cos(4*pi*t+19*h+seed)+.017*sin(43*t-11*h+seed)
    const vein = Math.exp(-92*(t-split+.06*sin(13*h))**2)
    const r = w*(1+chip-.068*vein)
    const y = h*(1-crown*w+.021*w*sin(tau*t+7*h))
    return [r*mix(p.x,q.x,t)+.084*h,y,r*mix(p.z,q.z,t)-.049*h,
      value*(1+chip-.32*vein),6*i/sides,h]
  },true)
}

export function rock(x: number,y: number,z: number,w: number,h: number,d: number,angle=0,lean=0) {
  return frame(x,y,z,angle,0,lean).scale(new Vector3(w,h,d))
}

export function geology(parent: Group, name: string, placements: Matrix4[], close=true) {
  const variants = close?4:3
  for (let j=0;j<variants;j++) {
    make(parent,name,m=>joint(m,j+3,close),placements.filter((_,i)=>i%variants===j),
      {prism:['reef',close?1.93:1.04,close?.53:.32]})
  }
}

/** The pale mineral cones are hollow; a darker lining returns to the
 * rock. Small colonies collect in the splash zone, never on dry ground. */
export function shells(parent: Group, places: Matrix4[]) {
  make(parent,'The high-water line · barnacles',m=>{
    const rng = random(2241)
    for (let i=0;i<11;i++) {
      const a = i*2.4, d = .094*Math.sqrt(i/11), r = .017+.017*rng()
      m.at([d*sin(a),0,d*cos(a)],[rng()*.34,0,rng()*.34],()=>{
        m.turn(tone(stone,.6+.39*rng()),[0,0,0],[[0,r],[r*.54,r*.87],[r*.93,r*.59],
          [r*.89,r*.37,.67],[r*.38,r*.37,.36]],8,1,false)
        m.bead(tone(flint,.28),[0,r*.313,0],r*.397)
      })
    }
  },places)
}

// A stack worn through at the waterline. The arch is continuous over
// every section of the tunnel, including its dark, irregular soffit.
export function seaArch(m: Workshop) {
  const at = (a: number,t: number): P=>{
    const r = 1.04+.242*sin(3*t+5*a)+.116*sin(7*t-8*a)+.043*cos(24*t+5*a)
    return [(4.1+r*cos(t))*cos(a),1.058+(4.6+r*cos(t))*sin(a),1.49*r*sin(t)]
  }
  m.patch(flint,36,44,(u,v)=>{
    const t = tau*u, a = pi*(v*1.216-.108)
    return [...at(a,t),.791+.251*cos(t),u*8,17*v]
  },true,true)
  for (let i=0;i<9;i++) {
    const a = .21+.33*i, x = 4.1*cos(a), y = 1.06+4.6*sin(a)
    m.at([x,y,0],[0,0,a-halfPi],()=>joint(m,i+8,false))
  }
}

const halfPi = pi/2
