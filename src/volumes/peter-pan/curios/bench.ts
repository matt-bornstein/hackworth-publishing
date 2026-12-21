import { Group } from 'three'
import { tone, type Paint } from '../../../furniture/finishes'
import { front, oval, pi, sequence, signs, tau, Workshop, type P, type XY } from '../../../furniture/workshop'
import type { Beat } from '../story'
// The same shop tools as Poe: through-cut profiles, real teeth and slotted
// screws. No finished toy or movement is shared between the two cabinets.
import { bezel, disc, jewel, O, plate, screw, wire } from '../../amontillado/curios/bench'
import { crank, mate, wheel, yoke } from '../../amontillado/curios/gears'
import { blueSteel, brass, ebony, finish, gilt, nickel, rose, umber, walnut } from './stock'

export * from './stock'
export { bezel, disc, jewel, O, plate, screw, wire, front, oval, pi, sequence, signs, tau, tone }
export { mix, ring, radial } from '../../../furniture/workshop'
export { type Group, type P, type XY, type Workshop, type Paint }
export const {sin,cos,sqrt,abs,atan2}=Math
export const top=60
export const wave=(u:number)=>(1-cos(tau*u))*.5
export function ease(u:number,a:number,b:number) {
  const x=Math.max(0,Math.min(1,(u-a)/(b-a)))
  return x*x*(3-2*x)
}
// An outward stroke, a dwell and a return. Timing is in turns of the barrel.
export const stroke=(u:number,a:number,b:number,c:number,d:number)=>ease(u,a,b)-ease(u,c,d)
export const cycle=(u:number)=>u-Math.floor(u)

type Draw=(m:Workshop)=>void
export type Card=[paragraph:number, phrase:string, title:string, joke:string, seconds:number, fit:(b:Bench)=>(u:number)=>void]
export type Drawer={ [beat in Beat]?:Card }

/** Draw in the maker's millimetres, UVs in metres. The stationary castings
 * of the entire machine share one batch per finish, as do those on a link. */
function cast(m:Workshop,link:Group) {
  for(const [k,b] of m.batches) {
    for(let i=0;i<b.uv.length;i++)b.uv[i]/=k==='metal'?(i%2?6000:4000):1000
    const mesh=b.mesh(k)
    mesh.material=finish(k)
    mesh.name=`${link.name} · ${k}`
    link.add(mesh)
  }
  // The sampler outlives the cutting bench. Keep the typed geometry, not
  // another copy of every position, colour, normal, UV and index in JS.
  m.batches.clear()
}

// The handle has two open bows, accessible from the back or from above.
function key(m:Workshop) {
  disc(m,blueSteel,[0,0,-23],5,46)
  for(const z of [-11,-36,-41])bezel(m,brass,[0,0,z],6,1.8,18)
  for(const k of signs)m.at([k*16,0,-46],O,()=>{
    const outline=oval(26,20,10,7)
    wire(m,brass,0,outline,3.4)
    wire(m,gilt,-3.1,outline,.7)
    m.rod(rose,[-11,0,0],[11,0,0],1.2)
  })
  m.at([0,0,-48],[0,pi,0],()=>jewel(m,O,6))
}

/** Openwork bearing standard. Feet and bearing share the same plumb line,
 * leaving the spaces either side of the dolphin braces completely clear. */
export function post(m:Workshop,[x,y,z]:P,r=13,p:Paint=ebony) {
  const h=y-top
  m.at([x,top,z],O,()=>{
    m.turn(p,O,[[0,1.57*r],[6,1.51*r],[9,1.1*r],[h*.28,r],[h-8,.7*r],[h,r]],22)
    m.flutes(brass,O,11,[[8,1.22*r,0],[12,1.19*r,2],[h*.27,1.06*r,2],[h*.34,r,0]],.23)
    for(const k of signs) {
      m.tube(rose,[[0,h*.17,0],[k*r*1.5,h*.27,0],[k*r,h*.4,0],[k*r*.88,h*.6,0],
        [k*r*1.27,h-13,0],[0,h,0]],2.4,7,18)
      m.hoop(gilt,[0,k>0?h-9:7,0],k>0?r*.9:r*1.38,1.53)
    }
    disc(m,umber,[0,h,0],r*1.38,2*r)
    for(const k of signs)bezel(m,gilt,[0,h,r*k],r*1.33,1.9,24)
  })
}

// Pitch-line zero at the centre tooth. The sloped flanks follow the same
// 20° pressure angle as the generating tool for the companion wheel.
function teeth(m:Workshop,pitch:number,travel:number) {
  const count=Math.ceil(travel/pitch)+2, half=pitch*.232
  const thickness=pitch/pi, flank=thickness*Math.tan(pi/9)
  const path:XY[]=[]
  for(let i=-count;i<=count;i++) {
    const x=i*pitch
    path.push([x-half-1.28*flank,1.28*thickness],[x-half+.91*flank,-.91*thickness],
      [x+half-.91*flank,-.91*thickness],[x+half+1.28*flank,1.28*thickness])
  }
  const w=path.at(-1)![0]
  path.push([w,18],[-w,18])
  plate(m,brass,0,10,path)
  for(const k of signs) {
    m.rod(gilt,[-w,15,k*5],[w,15,k*5],1.3)
    screw(m,[k*(w-6),12,5],3.7)
  }
}

type Shape='corner'|'boat'|'oval'|'cushion'
export class Bench {
  readonly m=new Workshop()
  readonly root:Group
  private readonly followers:(()=>void)[]=[]
  constructor(root:Group) {
    this.root=root
    root.scale.setScalar(.001)
  }

  part(name:string,at:P,draw:Draw,parent=this.root) {
    const g=new Group(),m=new Workshop()
    g.position.set(...at)
    g.name=name
    draw(m)
    cast(m,g)
    parent.add(g)
    return g
  }
  finish(perform:(u:number)=>void) {
    cast(this.m,this.root)
    return (u:number)=>{
      perform(u)
      for(const follow of this.followers)follow()
    }
  }

  /** The Dutch cases have bun feet and a double wire of marquetry. Boat
   * cases taper to a keel at each end. Keep the slab top exactly at 60. */
  base(p:Paint,w=660,d=450,shape:Shape='corner') {
    const m=this.m
    const boat=shape==='boat', round=shape==='oval'
    const edge=(trim:number):XY[]=>{
      if(!boat && !round)return oval(w-2*trim,d-2*trim,(shape==='corner'?40:118)-trim,10)
      return sequence<XY>(96,i=>{
        const a=tau*i/96
        return [(w/2-trim)*sin(a),(d/2-trim)*cos(a)*(boat?1-.31*sin(a)**2:1)]
      })
    }
    for(const k of signs)for(const j of signs) {
      const x=k*w*(boat?.285:round?.32:.388),z=j*d*(boat?.271:round?.29:.34)
      m.turn(umber,[x,0,z],[[0,18],[3,20],[6,17],[10,22],[14,21],[17,16]],24)
      m.hoop(gilt,[x,10,z],21,1.59,23)
    }
    m.mould(walnut,O,[[16,edge(9)],[19,edge(4)],[23,edge(1)],[27,edge(7),.7],
      [47,edge(7)],[51,edge(1)],[54,edge(0)],[58,edge(5)],[59,edge(10)]])
    m.mould(p,O,[[27,edge(6)],[46,edge(6)]])
    m.mould(ebony,O,[[58,edge(18)],[60,edge(20)]])
    for(const [y,s] of [[23,1],[28,5],[46,5],[54,1],[59,13]])
      m.outline(y===28 || y===54?brass:gilt,[0,y,0],edge(s),1.42,7)
    // The chased shoulder patterns follow the contour even around the two
    // narrow return bends. The short stems are actual round-section wire.
    const path=edge(5)
    for(let i=0;i<path.length;i++) {
      const [x,z]=path[i], [u,v]=path[(i+1)%path.length]
      const count=Math.max(1,Math.round(Math.hypot(x-u,z-v)/31))
      for(let j=0;j<count;j++) {
        const t=(j+.5)/count
        const a=x*(1-t)+u*t,c=z*(1-t)+v*t
        m.at([a,37,c],[0,-atan2(v-z,u-x),0],()=>{
          if(Math.hypot(x-u,z-v)>17) {
            for(const k of signs)m.tube(rose,[[k*15,-3,0],[k*9,3,0],[k*6,-1,0],[0,0,0]],1,6,8)
            m.bead(gilt,O,[4,5.3,2],10,5)
          } else m.bead(brass,O,[1.6,3,1.6])
        })
      }
    }
  }

  // Gear arbors sit behind the action. A real winding key, seen in the
  // round from the back, turns twice for each turn of the working shaft.
  train(name:string,[x,y,z]:P,r:number,bearing:number,reach:number,offset=0) {
    const a=x+1.5*r*cos(bearing),h=y+1.5*r*sin(bearing)
    for(const [u,v] of [[x,y],[a,h]]) {
      post(this.m,[u,v,z-22],11)
      disc(this.m,blueSteel,[u,v,z-9],5,35)
    }
    const output=this.part(`${name} · wheel`,[x,y,z],m=>{
      if(offset)crank(m,r,32,offset)
      else {
        wheel(m,r,32)
        disc(m,blueSteel,[0,0,reach/2],6,reach+4)
        bezel(m,gilt,[0,0,10],8,2)
      }
    })
    const input=this.part(`${name} · key`,[a,h,z],m=>{
      wheel(m,r/2,16,blueSteel)
      jewel(m,[0,0,8],r*.084)
      key(m)
    })
    return (angle:number)=>{
      output.rotation.z=angle
      input.rotation.z=mate(angle,32,16,bearing)
      return angle
    }
  }

  rock(name:string,at:P,draw:Draw,r=72,bearing=pi,z=-148) {
    const [x,y,f]=at
    const drive=this.train(name,[x,y,z],r,bearing,f-z)
    const link=this.part(name,at,draw)
    this.followers.push(()=>drive(link.rotation.z))
    return link
  }

  /** A sliding link drives (or is driven by) the rack behind it. `travel`
   * is the largest excursion in either direction from the given point. */
  rack(name:string,at:P,draw:Draw,axis:'x'|'y',travel:number,r=42,z=-144) {
    const [x,y,f]=at
    const across=axis==='x',a=across?0:pi/2
    const u=across?x:x+r,v=across?y-r:y
    const input=this.part(`${name} · pinion`,[u,v,z],m=>{
      wheel(m,r,20)
      key(m)
      jewel(m,[0,0,8],r*.16)
    })
    post(this.m,[u,v,z-22])
    this.m.at([x,y,z],[0,0,a],()=>{
      for(const k of signs) {
        this.m.block(umber,[k*22,24,0],[17,10,20],2)
        this.m.rod(brass,[k*22,24,-8],[0,-r,-22],4)
        screw(this.m,[k*22,24,10])
      }
    })
    const link=this.part(name,at,m=>{
      draw(m)
      m.at([0,0,z-f],[0,0,a],()=>{
        teeth(m,tau*r/20,travel)
        disc(m,nickel,[0,11,(f-z)/2],5,f-z)
        m.block(rose,[0,4,f-z],[12,23,10],1.5)
      })
    })
    this.followers.push(()=>input.rotation.z=a+pi/2+pi/20-(link.position[axis]-(across?x:y))/r)
    return link
  }

  /** Scotch yoke. All four dimensions are measured from the same pin:
   * the slot, the eccentric, the bridge and the driven item in front. */
  slide(name:string,at:P,draw:Draw,axis:'x'|'y',throwRadius:number,bearing=pi,z=-150) {
    const [x,y,f]=at
    const drive=this.train(name,[x,y,z],throwRadius+32,bearing,0,throwRadius)
    const across=axis==='x'
    const link=this.part(name,at,m=>{
      m.at([0,0,z+26-f],[0,0,across?pi/2:0],()=>{
        yoke(m,O,throwRadius,true)
        disc(m,blueSteel,[0,0,(f-z-3)/2],5.5,f-z-47)
      })
      draw(m)
    })
    return (angle:number)=>{
      drive(angle)
      link.position[axis]=(across?x:y)+throwRadius*(across?cos(angle):sin(angle))
      return link.position[axis]
    }
  }

  // Vertical arbor: spoked face and matching winder are horizontal.
  table(name:string,[x,y,z]:P,draw:Draw,r=83,bearing=0) {
    const a=x+1.5*r*cos(bearing),v=z-1.5*r*sin(bearing)
    const h=top+58
    for(const [u,w] of [[x,z],[a,v]]) {
      this.m.turn(umber,[u,top,w],[[0,25],[7,26],[12,18],[33,13],[41,18],[46,16]],24)
      this.m.hoop(gilt,[u,top+39,w],17,2)
    }
    const link=this.part(name,[x,y,z],m=>{
      m.at([0,h-y,0],[-pi/2,0,0],()=>wheel(m,r,32))
      m.disc(blueSteel,[0,(h-y)/2,0],8,y-h+30)
      m.hoop(gilt,[0,h+10-y,0],10,2)
      draw(m)
    })
    const input=this.part(`${name} · crank`,[a,h,v],m=>m.at(O,[-pi/2,0,0],()=>{
      wheel(m,r/2,16,blueSteel)
      disc(m,brass,[0,0,-8],5,21)
      m.at(O,[pi,0,0],()=>key(m))
    }))
    this.followers.push(()=>input.rotation.y=mate(link.rotation.y,32,16,bearing))
    return link
  }
}
