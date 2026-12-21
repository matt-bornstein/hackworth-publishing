import type { Object3D } from 'three'
import { brass, bronze, ebony, gilt, ivory, lit, paint, silver, tone } from '../../furniture/finishes'
import { model, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { group, half, put, spark } from '../../world/workshop'

const { sin, cos, abs } = Math
export const origin:P = [0,0,0]
export const iron = paint('metal',0x3b4443), nickel = paint('metal',0xb3c6c7)
export const patina = paint('metal',0x558d78), seaGlass = paint('prism',0x8dcdc6)
export const chalk = paint('alabaster',0xe7e2ca), shadow = paint('alabaster',0xabae99)
export const lichen = paint('batiste',0x739343), leaf = paint('satin',0x448157)
export const shell = paint('lacquer',0xc6ead9), blush = paint('satin',0xe09183)
export const amber = paint('prism',0xffb83b)
export type Draw = (m:Workshop) => void

export function block(s:Stage, x:number, z:number, w:number, d:number, yaw=0) {
  const a = abs(cos(yaw)), b = abs(sin(yaw))
  s.block(x,z,a*w+b*d,b*w+a*d)
}

/** Named subassemblies keep their registration points after the fixed
 * geometry has been batched. Repeated designs share the same buffers. */
export function mount(parent:Object3D, name:string, at:P, yaw:number, draw:Draw) {
  const piece = model(`Wells · ${name}`,draw)
  piece.name = name
  return put(parent,piece,...at,yaw)
}

export function piece(s:Stage, name:string, [x,y,z]:P, yaw:number, draw:Draw, w=0, d=w) {
  const base = group(s.fixed,x,y,z,yaw)
  base.name = name
  mount(base,name,origin,0,draw)
  if (w) block(s,x,z,w,d,yaw)
  return base
}

/** A recurring five-lobed mallow, here and on the last page. The backs of
 * the petals curl down over a veined green calyx. The flower opens up Y. */
export function mallow(m:Workshop, at:P, r:number, colour=ivory, dry=false) {
  m.at(at,origin,()=>{
    const petals = dry ? paint('batiste',0xc99e6b) : colour
    radial(5,a=>m.at(origin,[0,a,0],()=>{
      const petal = (u:number,v:number):P => {
        const x = u-.5, w = sin(pi*v)**.64
        const h = dry ? .023*cos(18*u)+.045*v : .55*v*v+.13*w*x*x+.038*sin(5*pi*u)
        return [1.33*r*w*x,r*h,r*(.082+.92*v-.07*Math.exp(-121*x*x)*v)]
      }
      for (const k of signs) m.patch(k>0?petals:tone(petals,.86),9,7,(u,v)=>{
        const [x,y,z] = petal(u,v)
        return [x,y+k*.007*r,z,.64+.36*v,u,v]
      },false,k>0)
      for (const x of [.32,.5,.68]) m.tube(dry?bronze:blush,sequence(7,i=>{
        const [px,py,pz] = petal(x,i*.104)
        return [px,py+.01*r,pz]
      }),[r*.014,r*.003],4)
      m.bead(dry?bronze:leaf,[0,-.045*r,.22*r],[.13*r,.068*r,.29*r])
    }))
    m.bead(dry?bronze:blush,origin,[r*.145,r*.227,r*.145],12,6)
    radial(10,(a,i)=>{
      const top:P = [r*.107*sin(a),r*(dry?.12:.38+.11*(i%2)),r*.107*cos(a)]
      m.rod(ivory,origin,top,r*.017)
      m.bead(gilt,top,r*.057)
    })
  })
}

export function posy(m:Workshop, dry=false) {
  for (const k of signs) {
    m.at([k*.018,0,0],[0,k*.91,-k*.31],()=>{
      m.tube(dry?bronze:leaf,[[0,-.13,0],[.015,0,0],[0,.117,0]],.003,6,14)
      m.at([0,.117,0],[.68,0,.39],()=>mallow(m,origin,.056,ivory,dry))
    })
  }
}

export function wreath(m:Workshop,r:number) {
  m.hoop(leaf,origin,r,.009,48)
  radial(19,(a,i)=>m.at([r*sin(a),0,r*cos(a)],[.86,a,0],()=>{
    m.bead(leaf,[0,0,0],[.039,.018,.02])
    radial(6,b=>m.bead(i%4?ivory:blush,[.019*sin(b),.016,.019*cos(b)],[.014,.018,.014]))
    m.bead(gilt,[0,.026,0],.009)
  }))
}

// The silver lilies in Richmond recur as waxen, luminous flowers in the
// garden, and finally as small mirrors inside the dark shaft.
type LightForm = 'silver' | 'garden' | 'globe' | 'mine'
export function luminary(m:Workshop,form:LightForm) {
  const metal = form==='mine'?iron:form==='garden'?leaf:silver
  const crystal = form==='mine'?amber:paint('glass',0xcaf6ef)
  m.bead(lit,origin,[.071,.093,.071],24,12)
  if (form==='garden' || form==='silver') {
    const petals = form==='silver'?silver:ivory
    radial(7,a=>m.at(origin,[0,a,0],()=>{
      for(const k of signs) m.patch(petals,8,12,(u,v)=>{
        const width = .096*sin(v*pi)**.6
        return [width*(2*u-1),-.178+.3*v-.026*cos(u*tau),
          .044+.145*v+.067*v**6+.004*k,.64+.36*v,u,v]
      },false,k<0)
      m.tube(gilt,[[0,-.178,.053],[0,-.01,.133],[0,.081,.224],[0,.108,.264]],.004,6,14)
      m.rod(brass,[0,-.08,.012],[0,.119,.093],.004)
      m.bead(gilt,[0,.119,.093],[.012,.024,.012])
    }))
    m.turn(metal,origin,[[-.261,.019],[-.226,.068],[-.177,.076],[-.141,.083]],28)
  } else {
    m.bead(crystal,origin,[.204,.239,.204],36,20)
    radial(8,a=>m.at(origin,[0,a,0],()=>{
      m.tube(metal,sequence(17,i=>{
        const b = (i-8)*.161
        return [0,.245*sin(b),.211*cos(b)]
      }),.007,7)
    }))
    for(const h of [-.173,0,.173]) m.hoop(brass,[0,h,0],h?.154:.21,.008,36)
    m.turn(metal,origin,[[.184,.164],[.212,.173],[.241,.111],[.283,.056]],36)
  }
}

export function pendant(s:Stage,at:P,top:number,form:LightForm='silver') {
  const [x,y,z] = at
  const lamp = piece(s,`${form} · pendant`,at,0,m=>luminary(m,form))
  if (form==='silver') lamp.rotation.x = pi
  const h = top-y
  piece(s,`Ceiling rose · ${h}`,[x,top,z],0,m=>{
    m.turn(bronze,origin,[[-.134,.057],[-.119,.087],[-.09,.079],[-.049,.17],[-.043,.29],[0,.31]],36)
    m.flutes(brass,origin,24,[[-.095,.091,0],[-.066,.137,.024],[-.042,.215,.021]])
    m.rod(iron,[0,-.12,0],[0,-h+.24,0],.021)
    for(const d of [.14,.17,h-.28,h-.34]) m.hoop(gilt,[0,-d,0],.03,.012)
  })
}

export function waxFlower(m:Workshop,height:number,light=true) {
  m.tube(leaf,[[0,0,0],[.06,.26*height,.04],[-.07,.61*height,0],[0,height-.189,0]],[.048,.031,.016],14,34)
  for(let i=0;i<15;i++) {
    const y = (.02+.046*i)*height
    m.at([.054*sin(y*2.84),y,0],[0,2.4*i,0],()=>{
      for(const k of signs) m.patch(i%3?leaf:lichen,6,12,(u,v)=>{
        const w = .13*(1-i*.034)*sin(v*pi)**.69
        return [w*(2*u-1),.51*v+.135*sin(v*pi)+.027*cos(u*tau)+k*.004,
          v*(.54-i*.018),.63+.36*v,u,v]
      },false,k>0)
      m.tube(lichen,[[0,0,0],[0,.36,.27-i*.009],[0,.49,.54-i*.018]],[.014,.003],6,14)
    })
  }
  m.at([0,height,0],origin,()=>light?luminary(m,'garden'):mallow(m,origin,.32))
}

export function key(s:Stage,name:string,at:P,aim:P,color=0xffdb9d,power=22) {
  const light = s.practical(name,{at,aim,color,intensity:power,range:11.5,angle:1.31,near:.36})
  spark(s.live,...at,color,.91,.26)
  return light
}

export function blossomLight(s:Stage,x:number,z:number,aim:P,high=2.76) {
  const y = s.heightAt(x,z)
  piece(s,`Waxen calyx · ${high}`,[x,y,z],0,m=>waxFlower(m,high),.81)
  key(s,'Light in a calyx',[x,y+high,z],aim,s.late?0xe9eaff:0xffefcd,s.late?18:11)
}

export function pocketWatch(m:Workshop,r=.047) {
  m.at(origin,[half,0,0],()=>{
    m.disc(bronze,origin,r,.014,32)
    m.disc(ivory,[0,.007,0],r*.91,.003,32)
    m.hoop(gilt,[0,.009,0],r,.005,36)
    radial(12,a=>m.at(origin,[0,a,0],()=>m.block(ebony,[0,.009,-r*.755],[r*.049,.002,r*.16])))
    for (const a of [.43,3.24]) m.at(origin,[0,a,0],()=>m.rod(ebony,[0,.012,.008],[0,.012,r*.7],.002,.001))
    m.hoop(brass,[0,0,-r-.01],.011,.002)
  })
}
