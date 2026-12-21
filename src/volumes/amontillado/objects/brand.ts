import { tone } from '../../../furniture/finishes'
import { radial, sequence, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import type { Group } from 'three'
import { centre, clamp, coat, ink, piece } from './bench'

const { cos, min, PI, sin } = Math
const brass = ink(0xc38a49), gilt = ink(0xe9c47c), iron = ink(0x504b49)
const polar = (a: number, y: number, r: number): P => [r*sin(a),y,r*cos(a)]

function haft(m: Workshop) {
  m.turn(ink(0x8e5732),centre,[[-198,11],[-179,12.9],[-148,13.3],[-136,14],[-126,14.3],
    [97,14.4],[116,14.9,.77],[123,14.6],[129,14.2],[230,15.6],[251,16.1],[258,16.3,.86],
    [262,16.2],[275,16.7],[288,16.9],[309,17.4]],48)
  // Grooves cut between the lathe stops, not long stripes on the wood.
  for (const [y,r] of [[-164,13.1],[-161,13.2],[121,14.8],[124,14.66],[251,16.16],[254,16.26]]) {
    m.hoop(ink(0x402419),[0,y,0],r,.47,42)
  }
}

function binding(m: Workshop) {
  // An overlapped strap, turned at the edge and pinned through the collar.
  const wrap = ink(0x4d2a20)
  const layers = [[0,15,.63],[.06,16.2,.69],[.18,16.59,.89],[.72,16.23,1],[.97,16.8,1.22],[1.04,16.4,.88]]
  m.patch(wrap, 16*34, layers.length-1, (u,_v,_i,j)=>{
    const [f,r,light] = layers[j], a = tau*u*16, y = -126 + (16*u+f)*13.38
    const wear = 1+.24*cos(PI*y/157)
    return [...polar(a,y,r+.16*sin(a+y*.17)),wear*light,u*16*101,13.38*f]
  })
  const band = ink(0x754026)
  m.tube(band,sequence(493,i=>{
    const a = i*tau/31
    return polar(a,-113+13.38*i/31,16.58+.15*sin(2*a))
  }), .48, 6)
}

function fittings(m: Workshop) {
  m.turn(iron,centre,[[-210,0],[-210,8.9],[-209.6,10.2],[-208.2,11.6],[-201,13],
    [-193,13.5],[-191,14],[-188,14],[-187,12.6]],40)
  m.hoop(brass,[0,-193,0],13.51,.93,40,7)
  for (const y of [-123,97]) {
    m.turn(brass,[0,y,0],[[-6,14.4],[-5.1,16.7],[-3.9,17.8],[-1,17.6],[4,17.4],
      [7.5,17.9],[8.7,17.5],[10,15.2]],44)
    for (const dy of [-2.8,5.5]) m.hoop(gilt,[0,y+dy,0],17.5,.72,48,7)
    radial(8,a=>m.bead(iron,polar(a,y+1.5,17.3),1.57,10,5))
  }
  m.turn(iron,centre,[[262,16],[264,18.6],[267,19.2],[269,18.9],[284,19.1],
    [288,20.2],[290,19.8],[308,18.4],[327,20.1]],52)
  m.flutes(brass,centre,20,[[266,19.3,0],[271,20.9,2.3],[281,21.1,2.37],[286,19.85,0]],.147)
  // Rolled bobeche. The lip catches congealed resin, and is also the
  // widest piece that has to fit through the last opening in the wall.
  m.turn(brass,centre,[[288,19],[290,20],[292,21],[298,26.2],[301,31.7],[303,33.6],
    [305,34.2],[308,34.4],[309,34],[309.6,33],[309,32.2],[307,32.4],[305,31.7,.68],
    [303.8,29,.54],[304,21.6,.45],[307,19.1,.43]],72,1,false)
  for (const [y,r] of [[264,18.31],[287,20],[304,33.71],[308,34.1]]) m.hoop(gilt,[0,y,0],r,.74,56,7)
  radial(16,a=>{
    m.tube(gilt,[polar(a,291,20.8),polar(a+.045,296,24.3),polar(a+.072,300,30.9),
      polar(a+.074,303,33.47)], [.66,1.27,1,.54],7,8)
  })
  // Open ribs for draught, with individual upset heads on the top hoop.
  m.turn(iron,centre,[[307,17],[309,22],[313,24],[323,24.8],[325,23.1],[325,19.1]],56)
  m.turn(iron,centre,[[374,26.2],[375,29.2],[379,29.1],[385,29.4],[386,28.7],[386,26.9]],56,1,false)
  for (const [y,r] of [[311,23.9],[323,24.5],[375,29.3],[385,29.3]]) m.hoop(brass,[0,y,0],r,.86,56,7)
  radial(8,(a,i)=>{
    const sign = i%2 ? -1 : 1
    m.tube(iron,[polar(a,320,22),polar(a+.094*sign,337,25.6),polar(a,357,28.1),
      polar(a-.047*sign,379,28.3)], [2.48,2.26,2.04,2.49],9,16)
    m.tube(brass,sequence(23,j=>{
      const b = (1-j/22)*tau
      return polar(a+sign*(.08+.162*(.32+.68*j/22)*sin(b)),349+13*j/22*cos(b),27.64+.048*(j-11))
    }),[1.34,.85,.91,1.39],6)
    m.bead(brass,polar(a,380,29.17),2.06,10,6)
    m.bead(gilt,polar(a,317,24.33),1.62,9,5)
  })
}

// The area above the ironwork is a bundle of waxed tow, not a metal cup.
// Soot darkens the pitch towards the burn line. The hot core shows between
// separately curled plates of black carbon, even with no open flame.
function charge(m: Workshop, second: boolean) {
  const rng = random(second?694:461)
  const pitch = ink(0x623626)
  m.patch(pitch,64,29,(u,v)=>{
    const a = tau*u, y = 318 + 131*v
    const r = 21.62+4.72*sin(v*2.14)+1.25*sin(9*a+8*v)+.57*cos(13*a-v*41)
    return [...polar(a,y,r),1.04-.978*v*v,156*u,y]
  }, true)
  // The overlap follows the spiral of the roll up to its ragged end.
  const edge = [[0,23.7,.57],[.17,26.9,.79],[.79,27.5,.91],[.98,28.5,1],[1.2,26,.61]]
  m.patch(ink(0xbd8965),6*38,edge.length-1,(u,_v,_i,j)=>{
    const [f,r,b] = edge[j], a = u*6*tau, y = 369+11.27*(6*u+f)+1.4*cos(a*3)
    const soot = clamp((y-384)/50)
    return [...polar(a,y,r+.79*cos(6*a+u*8)+.49*sin(13*a)),b*(1-.966*soot),u*1035,y]
  })
  for (const y of [389,394,399,404]) {
    m.tube(tone(pitch,1.3),sequence(88,i=>{
      const a = tau*i/88
      return polar(a,y+1.33*sin(3*a)+cos(a+2*y),28.54+.72*cos(6*a+y*.07))
    }),1.89,10,0,true,13)
  }
  for (let i=0; i<24; i++) {
    const a = tau*rng(), len = 5+14*rng()
    m.tube(tone(pitch,.07+.26*rng()),sequence(9,j=>polar(a+.01*j,427+j*len/8,27.4+.3*j+.84*sin(.63*j+a))),
      [1.3,.92,.08],5)
  }
}

function resin(m: Workshop, second: boolean) {
  const rng = random(second?254:468), pitch = ink(0x57250d)
  for (let i=0; i<16; i++) {
    const a = 2.41*i, height = 6+26*rng(), offset = 11*rng()
    const r = .56+1.91*rng()
    const path = sequence(9,j=>polar(a+.038*sin(j*.94),417+offset-height*j/8,28.56+.12*j))
    m.tube(tone(pitch,.79+rng()), path,[r*.22,r*.89,r*.56,r],7)
    m.bead(pitch,path[8],[r,r*1.32,r],9,5)
  }
  for (let i=0; i<10; i++) {
    const a = i*2.83
    m.bead(tone(pitch,.94+.82*rng()),polar(a,304,25+rng()*3),[3.34,rng()+.73,2.92],9,4)
  }
}

function clinker(m: Workshop, second: boolean) {
  const rng = random(second?705:518)
  for (let row=0; row<4; row++) {
    const count = 14 - row
    radial(count,a=>{
      const start = a+row*.248, arc = tau/count*(.868+.099*rng())
      const rise = 8.1+5*rng(), split = 2.9*rng(), ash = rng()
      m.patch(ink(ash>.83?0x382f29:0x1d1612),6,5,(u,v)=>{
        const q = start+arc*u+.087*sin(PI*v+split)
        const y = min(469,427+9.6*row+rise*v+1.27*cos(q*12))
        const r = 28.44 - 6.8*clamp((y-452)/16)+2*sin(PI*u)*sin(PI*v)+.71*cos(13*q+3*v)
        return [...polar(q,y,r),.44+.51*ash+.42*sin(u*PI),u*12,v*rise]
      })
    })
  }
  radial(19,a=>{
    const r = 5.3+15*rng()
    m.bead(ink(0x261f1a),polar(a,465.8,r),[2.8+rng(),1.62+1.82*rng(),3.2],9,4)
  })
}

const shaft = 'Flambeau · turned shaft'
export function brand(root: Group, second: boolean) {
  piece(root,shaft,coat('wood'),haft)
  piece(root,'Flambeau · spiralled hide',coat('leather'),binding)
  piece(root,'Flambeau · iron cage and chased drip pan',coat('bronze'),fittings)
  const variant = second ? 'II' : 'I'
  piece(root,`Pitch and tow · ${variant}`,coat('linen'),m=>charge(m,second))
  piece(root,`Congealed resin · ${variant}`,coat('wax'),m=>resin(m,second))
  piece(root,`Carbon scales · ${variant}`,coat('coals'),m=>clinker(m,second))
  const embers = coat('coals').clone()
  embers.name = 'Incandescent wick'
  embers.emissive.setHex(0xff4910)
  embers.emissiveMap = embers.map
  piece(root,'Flambeau · live bed of coals',embers,m=>{
    m.turn(ink(0x220e05),centre,[[430,24],[435,27.8],[441,28.3],[452,27.9],[459,25.8],
      [464,23.7],[465.6,19],[466.1,12],[467,4],[470,0]],52,1,false)
  })
  return embers
}

export function paired(stage: Group) {
  return !!stage.getObjectByName(shaft)
}
