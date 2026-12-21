import { CatmullRomCurve3 } from 'three'
import { direction, measure } from '../fitting/scalp'
import { blend, disk, ease, fade, mix, Piece, sides, tau, v, type Dye } from '../fitting/pattern'
import type { PortraitFit } from '../portrait'
import { bead, brass, claret, cord, gilt, indigo, linen, pewter, seal } from './loft'
import { cards, type Identity } from './watches'

const { cos, sin, max, abs, PI, sqrt } = Math
type Hat = 'otter' | 'wool' | 'captain' | 'tricorn' | 'bicorne' | 'watch' | 'sail' | 'wrap'

// The crown is cut *over* the groomed locks. Fit both a turned-in sweatband
// against the skin and a second, looser profile to clear the tallest locks.
export function hat(f: PortraitFit, id: Identity, type: Hat) {
  const { head, eyeL } = f.p
  const center = head.clone().setY(eyeL.y)
  const velvet = new Piece(), trim = new Piece()
  const hair = measure(f.hair.geometry,center), skin = measure(f.face.geometry,center)
  const wool=type==='wool', fur=type==='otter', bill=type==='captain', wrap=type==='wrap'
  const cocked=type==='tricorn'||type==='bicorne', officer=bill||cocked
  const base=fur?(id==='Nemo'?0x352722:id==='Mate'?0x503632:0x493932):
    wrap?linen:wool?claret:officer?indigo:type==='sail'?0x393540:cards[id].coat
  const ribbon: Dye=officer?gilt:wool?0x76202a:fur?0x875e44:wrap?0xb5a57f:cord
  const bed=(a:number)=>{
    const d=direction(a*180/PI,76-11*cos(a)-3*sin(a))
    return center.clone().addScaledVector(d,max(hair(d),skin(d))-.0018)
  }
  const steps=72
  const crown=f.hair.geometry.attributes.position
  const support=new Float32Array(steps)
  let top=0
  for(let i=0;i<crown.count;i++) {
    const x=crown.getX(i)-center.x, z=crown.getZ(i)-center.z, y=crown.getY(i)-center.y
    top=max(top,y)
    if(y<.011) continue
    const a=Math.atan2(x,z), slot=Math.round(a*steps/tau)
    const r=Math.hypot(x,z)
    for(let j=-3;j<=3;j++) {
      const bin=(slot+j+steps)%steps
      support[bin]=max(support[bin],r-.00052*j*j)
    }
  }
  const at=(a:number,t:number,lift=0)=>{
    const edge=bed(a)
    const r=max(Math.hypot(edge.x,edge.z-center.z),support[(Math.round(a*steps/tau)+steps)%steps])
    const allowance=(fur?.012:wrap?.004:.008)+lift+.003*sin(t*PI)
    const radius=r+allowance+(bill?.014:fur?.009:.004)*sin(PI*t)
    const h=top+(cocked?.024:fur?.026:wool?.02:wrap?.009:.016)
    const y=mix(edge.y,center.y+h,t)
    const taper=1-(bill?.08:fur?.23:wrap?.37:.29)*t**2
    const p=v(radius*sin(a)*taper,y,center.z+radius*cos(a)*taper)
    if(wool)p.x-=.027*t*t
    return {p,bind:'head'}
  }
  velvet.patch(steps,4,(u,t)=>{
    const a=tau*u,pin=at(a,0)
    pin.p.lerp(bed(a),1-t)
    pin.p.y-=.0023*sin(PI*t)
    return [pin,fade(base,.57+.29*t)]
  })
  velvet.patch(steps,16,(u,t)=>{
    const a=u*tau, rib=cos((wool?27:fur?33:7)*a+sin(t*3))
    const folds=sin(4*tau*t+1.7*sin(a))
    const r=wrap?.0024*folds:(fur||wool?.002:.00082)*rib
    return [at(a,t,r),fade(base,.89+.109*rib+(wrap?.079*folds:0))]
  })
  velvet.patch(18,18,(u,t)=>{
    const {a,r}=disk(u,t),pin=at(a,1)
    pin.p.lerp(v(wool?-.027:0,pin.p.y,center.z),1-r)
    pin.p.y+=(1-r*r)*(wrap?.007:wool?.019:.011)
    return [pin,fade(base,.95+.041*cos(a*12)*r)]
  })
  if (wrap) {
    // A clean dressing stays between the visitor and the injury at 23:23.
    const outer=new Piece()
    outer.patch(steps,10,(u,t)=>{
      const a=tau*u
      return [at(a,.064+.31*t+.046*sin(a),.003+sin(PI*t)*.002),fade(linen,.937+.063*sin(6*PI*t))]
    })
    const pin=at(1.31,.326,.031)
    bead(outer,linen,'head',pin.p,.011,.024,.032)
    f.stitch('Nautilus · Outer dressing',outer,{roughness:.83})
  } else {
    for(const h of [.044,.099,.31]) {
      velvet.cord(ribbon,h===.31?2.8:1.79,t=>at(t*tau,h,.001),steps)
    }
    if(fur||wool) for(let j=0;j<66;j++) {
      const a=tau*j/66
      velvet.cord(blend(base,ribbon,.36+.24*sin(j*17)),fur?3.14:1.81,t=>{
        const h=.27+.66*t
        return at(a+(fur?.063:.019)*sin(PI*t),h,.002+(.003+.002*cos(19*j))*sin(PI*t))
      },9,5)
    }
  }
  if(bill||cocked) {
    const brim=(u:number,t:number)=>{
      const a=bill?(u-.5)*1.934:u*tau
      const pin=at(a,.078), turn=type==='tricorn'?cos(3*a):cos(2*a)
      const x=bill?.059*sin(PI*u)**.87+.004:.083+.053*turn
      const lift=bill?-.016:.061-.047*turn
      pin.p.add(v(x*t*sin(a),lift*t*t,x*t*cos(a)))
      return pin
    }
    velvet.patch(72,10,(u,t)=>[brim(u,t),fade(0x191c24,.894+.122*sin(PI*t))])
    trim.cord(gilt,2.21,t=>brim(t,1),72)
    if(bill) {
      const badge=at(0,.55,.003)
      bead(trim,gilt,'head',badge.p,.018,.023,.005)
      for(const k of sides) trim.cord(0x6a5328,1.6,t=>{
        const p=badge.p.clone().add(v(k*.012*t,-.01+.007*t*t,.005))
        return {p,bind:'head'}
      },9)
      trim.cord(0x6a5328,1.7,t=>({p:badge.p.clone().add(v(0,-.011+t*.024,.005)),bind:'head'}),6)
    } else {
      for(const [r,ink,off] of [[.03,claret,.009],[.022,linen,.016],[.013,indigo,.022]]) {
        const pin=at(1.307,.586,off)
        bead(velvet,ink,'head',pin.p,.011,r,r)
      }
    }
  }
  f.stitch(`Nautilus · Cap · ${type}`,velvet,{roughness:bill?.66:.82,sheen:.24,sheenColor:0xf5d3ab})
  if(trim.count)f.stitch('Cap braid and insignia',trim,{metalness:.67,roughness:.292})
}

export function spectacles(f: PortraitFit, id: Identity) {
  const {eyeL, eyeR, head}=f.p, wire=new Piece(), glass=new Piece()
  const metal=id==='Naturalist'||id==='Member'?pewter:brass
  const rx=Math.min(.029,abs(eyeL.x)-.003), ry=rx*(id==='Journalist'?.84:id==='Aronnax'?.916:1)
  const distance=eyeL.z+(id==='Aronnax'?.029:.026)
  for (const k of sides) {
    const eye=k>0?eyeL:eyeR
    const lens=(a:number,r:number)=>{
      const x=eye.x+k*.003+rx*r*sin(a)
      return v(x,eye.y-.003+ry*r*cos(a),distance-.156*abs(x)+.003*sqrt(max(0,1-r*r)))
    }
    glass.patch(10,10,(u,t)=>{
      const {a,r}=disk(u,t)
      return [{p:lens(a,r),bind:'head'},0xe1f9f9]
    })
    wire.cord(metal,1.48,t=>({p:lens(t*tau,1),bind:'head'}),38)
    const start=lens(k*PI/2,1)
    bead(wire,gilt,'head',start,.0042,.0032,.0039)
    const bow=new CatmullRomCurve3([start,v(.081*k,eye.y,distance-.047),
      v(k*.089,eye.y+.003,head.z+.007),v(k*.083,eye.y-.014,head.z-.018)])
    wire.cord(metal,1.63,t=>({p:bow.getPoint(t),bind:'head'}),17,7)
  }
  wire.cord(metal,1.82,t=>({p:v(.02*(t-.5),eyeL.y+.004+.004*sin(PI*t),distance-.002+.006*sin(PI*t)),
    bind:'head'}),12,6)
  f.stitch('Nautilus · Wire spectacles',wire,{metalness:.76,roughness:.245})
  f.stitch('Spectacle lenses',glass,{transparent:true,opacity:.115,depthWrite:false,roughness:.1})
}

export function dressing(f:PortraitFit) {
  const gauze=new Piece(), origin=f.p.head.clone().setY(f.p.eyeL.y)
  const skin=measure(f.face.geometry,origin), hair=measure(f.hair.geometry,origin)
  gauze.patch(20,9,(u,t)=>{
    const d=direction(-44+23*u,57+11*t-4*u)
    const edge=Math.min(1,t*8,(1-t)*8,u*10,(1-u)*10)
    const p=origin.clone().addScaledVector(d,max(skin(d),hair(d))+.001+.003*edge)
    return [{p,bind:'head'},fade(linen,.82+.157*edge+.03*cos(43*u))]
  })
  f.stitch('Loffoden · temple dressing',gauze,{roughness:.95})
}

export function mask(f: PortraitFit) {
  // 7:68. The middle fold projects over the nose, the tapes terminate at
  // the back of the head; give the party clear sight over the top selvage.
  const {eyeL,head}=f.p
  const cloth=new Piece(),ink=0x282029
  const pin=(a:number,t:number)=>{
    const r=.11-.017*t+.002*cos(9*a)
    const y=eyeL.y-.018-.112*t+.007*sin(t*PI)*cos(2*a)
    const z=.155+.008*sin(t*5*PI)-.038*t*t
    return {p:v(r*sin(a),y,head.z+z*cos(a)),bind:'head'}
  }
  cloth.patch(44,18,(u,t)=>[pin((u-.5)*3.9,t),fade(seal,.85+.15*cos(7*PI*t+sin(3*u)))])
  for(const y of [0,.28,.54,.76,.998])cloth.cord(ink,2.23,u=>pin((u-.5)*3.9,y),42)
  for(const h of [.016,.69]) cloth.cord(ink,4,t=>{
    const a=1.93+t*(tau-3.86), part=pin(a,h)
    part.p.z+=.028*sin(t*PI)
    part.p.y+=.034*ease(.06,.4,t)*ease(.94,.6,t)
    return part
  },31)
  f.stitch('Nautilus · Dark cloth of the hatch party',cloth,{roughness:.915})
}
