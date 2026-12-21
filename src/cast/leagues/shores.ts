import type { Suit } from '../fitting/wardrobe'
import { bell, blend, ease, fade, mix, Piece, sides, tau, v, type Dye } from '../fitting/pattern'
import { band, belt, crossover, cuffs, inset, knotted, piping, pocket, welt, type Edge } from '../fitting/seams'
import { measure } from '../fitting/scalp'
import type { PortraitFit } from '../portrait'
import { bead, brass, broadcloth, claret, cord, cut, indigo, lacing, linen, nacre, seal } from './loft'
import { cards, type Identity } from './watches'

const { sin, cos, PI, abs } = Math
const husk=0x93633a, leaf=0x89904c

// Closed around small stones or shells. Crossed strands swell over the
// contents, taper towards the knot and turn up over the opposite shoulder.
export function net(s: Suit, a: number, h: number, width: number, drop: number, rock=false) {
  const { coat,body } = s
  const loc=(u:number,t:number)=>{
    const x=a+width*(u-.5)*(.71+.29*sin(PI*t)), y=h-drop*(t-.143*(2*u-1)**2)
    return body(x,y,7+(.47+.53*sin(u*PI))*49*sin(PI*t))
  }
  for(let row=0;row<3;row++) for(let j=0;j<3;j++) {
    const pin=loc(.201+j*.31,.27+row*.2)
    const radius=rock?20:17
    coat.stud(pin,v(sin(a),.24*cos(j),cos(a)),radius,
      rock?(j%2?0x574438:0x796d57):(j%2?0xc37e5a:0x87705f),9)
  }
  for(const k of sides) for(let j=0;j<=9;j++) {
    coat.cord(j%2?cord:linen,1.48,u=>{
      const zig=j/9+k*(u-.5)
      const x=1-abs(1-abs(zig))
      const pin=loc(x,u)
      pin.p.addScaledVector(v(sin(a),0,cos(a)),.011)
      return pin
    },16,5)
  }
  for(const t of [0,1]) coat.cord(husk,3.4,u=>loc(u,t),13)
  for(const x of [0,1]) coat.cord(husk,2.7,t=>loc(x,t),13)
}

function ornaments(s: Suit, chief: boolean) {
  const {body,coat,f}=s
  const shells=new Piece()
  const origin=f.p.head.clone().add(v(0,.009,-.006))
  const skin=measure(f.face.geometry,origin)
  for(const k of sides) {
    const ear=origin.clone().add(v(k*skin(v(k)),0,0))
    const loop=(t:number)=>ear.clone().add(v(.01*k*cos(t*tau),-.022+.023*sin(t*tau),.003))
    shells.cord(cord,1.8,t=>({p:loop(t),bind:'head'}),22)
    for(let j=0;j<5;j++) {
      const at=loop(.594+j*.072)
      bead(shells,j===2?0xb59561:nacre,'head',at,.0048,.011+.005*(j%2),.004,4)
    }
  }
  f.stitch('Shell pendants',shells,{roughness:.35})
  if(!chief)return
  // A red/white collar above a *separate* crescent; both conform to
  // the relief of the ribcage rather than to a fixed plate in front.
  const strand=(a:number, row:number, lift:number)=>body(a,.931-(.221+.075*row)*cos(a),lift)
  const beads=new Piece()
  for (const row of [0,1]) {
    coat.cord(husk,2.21,t=>strand(3.36*(t-.5),row,15),36)
    for(let j=-18;j<=18;j++) {
      const a=j*.089, {p}=strand(a,row,16)
      bead(beads,(j+row)%2?0xc42920:linen,'chest',p,.0087,.0087,.0087,4)
    }
  }
  f.stitch('Glass collar · red and milk',beads,{clearcoat:.57,roughness:.237})
  for (const k of sides) welt(coat,body,cord,[[k*.816,.913],[k*.567,.611]],2.4,17)
  coat.patch(36,8,(u,t)=>{
    const a=(u-.5)*1.172, arc=sin(PI*u)
    return [body(a,.623-.077*arc-.091*arc*t,18+7*sin(PI*t)),fade(nacre,.82+.234*sin(t*PI))]
  })
}

export function islander(f: PortraitFit, id: Identity) {
  const chief=id==='Mado', skirt=id==='Reed'||id==='Palm'
  const guest=id==='Host'||id==='Mediator'
  const dye=cards[id].coat
  const s=cut(f,id,chief?'Notched banana-leaf mantle':skirt?'Reed waistband and leaf skirt':
    guest?'Harbour wrap':'Woven shoulder net',{
    dye:broadcloth(dye,0xd1b671,1.4),pad:chief?12:2,crumple:.89,
    sleeve:(a,t)=>blend(dye,0x7c512d,.23+.15*sin(29*a+11*t)),
    length:chief?186:98,fall:skirt?[456,312,196,23,14]:undefined,
    hemline:a=>(skirt?8:17)*sin(5*a),relief:(a,h)=>(chief?4.4:2.3)*cos(19*a+3*h),
    leg:{dye:guest?0x8b6639:0x64452f,width:[43,58,56,87],ripple:.66,crease:.63},bare:true,
  })
  const {body,coat}=s
  if(chief||skirt) {
    const count=chief?29:41, bottom=s.hem+.001, start=chief?.878:.292
    const palette=chief?[0x9b9537,0x708343,0xaca451,0x528249]:[0xa29d46,0x8c9e48,0x979342,0x657138]
    for(let j=0;j<count;j++) {
      const a=tau*j/count
      const face=(u:number,t:number)=>{
        const x=a+(u-.5)*(tau/count)*1.124+.071*sin(t*PI+3*a)
        const notch=t**5*(chief?.074*sin(2*PI*u)**2:.04*sin(PI*u))
        const y=mix(start,bottom,t)+notch+.018*t*sin(3.74*j)
        const pin=body(x,y,7+8*sin(PI*u)+3*t)
        pin.p.y+=.003*cos(t*7*PI)
        return pin
      }
      coat.patch(5,14,(u,t)=>{
        const color=chief&&t>.82?[claret,0x3a7282,0xe6c356][j%3]:palette[j%4]
        return [face(u,t),fade(color,.81+.25*sin(u*PI)+.083*cos(t*43))]
      })
      coat.cord(0xc1b565,1.48,t=>face(.51,t),14,4)
    }
    band(coat,body,.222,.329,leaf,16)
    for(let i=0;i<3;i++)coat.cord(cord,2.37,t=>body(t*tau,.236+i*.033+.006*sin(37*t),21),72,5)
  } else {
    crossover(s,guest?linen:0x835133,cord,.329,.206)
    knotted(s,.211,guest?0x8d5130:leaf,cord,id==='Slinger'?-.629:.737,.272)
    piping(s,cord,s.hem+.062,3.2)
  }
  cuffs(s,husk,linen,.076)
  if(guest) {
    for(let j=0;j<5;j++) {
      const y=.333+j*.068
      welt(coat,body,linen,[[-1.04,y+.021],[0,y-.025],[1.04,y+.021]],1.83,3)
    }
    return s
  }
  ornaments(s,chief)
  if(!chief&&!skirt) {
    const side=id==='Paddler'?-1:1
    const sling=(d:number):Edge=>[[1.194*side+d*.094,.319],[.387*side+d*.084,.577],[-1.34*side+d*.086,.913]]
    inset(coat,body,cord,sling(-1),sling(1),11,5,21,3)
    net(s,1.1*side,.351,.813,.37,true)
  }
  if(id==='Slinger') {
    // Conseil's shot is aimed at the left elbow. Bind the strand around
    // the forearm immediately below that joint, not around the throwing hand.
    const part=new Piece(), at=s.arms[1].at
    band(part,at,.557,.659,husk,6,32)
    for(let j=0;j<13;j++) {
      const a=j*tau/13, pin=at(a,.607,13)
      part.stud(pin,at(a,.607,14).p.sub(pin.p),10,j%3?linen:claret,6)
      part.cord(nacre,1.89,t=>at(a+.106*t,.627+.068*t,13+6*t),6)
    }
    f.stitch('Nautilus · Amulet bracelet',part,{roughness:.494})
  }
  return s
}

export function islandCrew(f: PortraitFit, id: 'Trader'|'Guide') {
  const sailor=id==='Trader', shade=cards[id].coat
  const sash=sailor?0x8e3b26:0x5a4a27
  const s=cut(f,id,sailor?'Tikopia canoe shirt':'Vanou patched canvas',{
    dye:broadcloth(shade,0xd5b07d),pad:sailor?9:3,length:sailor?137:71,
    hemline:a=>19*cos(3*a),crumple:sailor?1.02:1.52,
    leg:{dye:sailor?0xa38452:0x564334,width:[49,61,63,88],ripple:1.33,crease:.71},bare:sailor,last:'wrap',
  })
  if(sailor)crossover(s,nacre,cord,.326,.354,-1)
  else {
    lacing(s,s.body,0,.598,.112,.284,6,cord)
    pocket(s,.677,.605,.457,.187,0x927342,0x73573c,brass)
    inset(s.coat,s.arms[0].at,0xa08a63,[[1.25,.449],[1.13,.62]],[[2.85,.435],[2.66,.69]])
  }
  knotted(s,.154,sash,cord,sailor?.711:-.579,sailor?.412:.301)
  cuffs(s,sash,linen,.07)
  for(const {at} of s.legs) band(s.trousers,at,.036,.119,sash,4,32)
  return s
}

export function swimmer(f: PortraitFit, id: 'Pesca'|'Diver') {
  const greek=id==='Pesca', tissue=cards[id].coat
  const sash=greek?indigo:0x973e29
  const shirt=(a:number,h:number):Dye=>blend(tissue,greek?0x324458:0x8e6d49,
    .203+.12*sin(11*a+19*h)+.061*cos(33*a+26*h))
  const s=cut(f,id,greek?'Cyclades belt and purse':'Manaar wet cotton',{
    dye:shirt,pad:0,length:greek?29:67,crumple:greek?.68:1.28,finish:[.413,.31,.447],
    relief:(a,h)=>4*cos(11*a+6*h)*bell(h,.18,.27),
    armRelief:(a,t)=>-4*ease(.22,.39,t)+2*sin(27*t+4*a),
    leg:{dye:greek?0x3f505c:shirt,width:greek?[44,60,56,91]:[41,49,58,76],ripple:greek?.51:1.36,crease:.42},bare:true,
  })
  const {body,coat}=s
  if(greek) {
    lacing(s,body,0,.612,.063,.293,6,linen)
    band(coat,body,.116,.283,indigo)
    belt(s,.161,.088,seal,brass,-.353)
    // 29:56. A thick leather mouth, folded flap, drawstring and brass eye.
    pocket(s,.924,.188,.617,.254,0x653626,0x87472b,brass,.012)
    for (const h of [.131,.168]) welt(coat,body,cord,[[.608,h],[1.221,h+.022]],2.1,18)
    for(const k of sides) {
      const a=.931+.17*k
      welt(coat,body,0x46261d,[[a,.224],[a-.048*k,.176],[a-.018,.079]],5,18,12)
    }
  } else {
    crossover(s,nacre,cord,.311,.177)
    knotted(s,.158,sash,linen,-.827,.263)
    net(s,.963,.263,.793,.284)
    for (const {at} of s.legs) band(s.trousers,at,.11,.143,husk,3,32)
  }
  cuffs(s,sash,linen,.037)
  return s
}
