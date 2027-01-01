import {
  O, blush, cos, cream, fawn, honey, ink, jet, paper, pi, plum, radial, rose, sepia,
  sequence, signs, sin, sky, tau, toast, tone, wheat, type P, type Workshop,
} from './press'

export function eye(m: Workshop, at: P, r: number, asleep = false) {
  m.at(at,O,()=>{
    if (!asleep) {
      m.bead(cream,O,[r*1.23,r*1.3,r*.38],16,8)
      m.bead(jet,[0,0,r*.24],[r,r*1.09,r*.53],19,10)
      m.bead(paper,[-.31*r,.34*r,.71*r],.209*r,10,5)
      m.bead(sky,[.38*r,-.46*r,.62*r],.114*r)
    }
    m.tube(ink,sequence<P>(12,i=>{
      const u = i/11
      return [r*(2.66*u-1.33),r*(asleep ? -.44*sin(pi*u) : .35+.82*sin(pi*u)),
        r*(.14+.26*sin(pi*u))]
    }),[.033*r,.19*r,.063*r],6)
  })
}

/** Hollowed pink interior, raised rim, a dark line just inside the tip.
 * The joint is at the ear root, not at the centre of its bounding box. */
export function ear(m: Workshop, l: number, w: number, p = fawn) {
  function surface(x: number, t: number, depth: number): P {
    const d = t===1 ? 0 : w*(.19*(1-t)+sin(pi*t)**.69)
    return [x*d,l*t,d*(depth*.55-Math.max(0,depth)**4*.32)-.04*l*t*t]
  }
  m.patch(p,24,22,(u,v)=>[...surface(sin(u*tau),v,cos(u*tau)),.95-.49*v**9,2*w*u,v*l],true)
  function inside(x: number, t: number): P {
    const s = .686*x*sin(pi*t)**.59
    return surface(s,.08+.83*t,Math.sqrt(1-s*s))
  }
  m.patch(blush,10,16,(u,v)=>{
    const [x,y,z] = inside(2*u-1,v)
    return [x,y,z+.042*w,.68+.26*sin(u*pi),x,y]
  })
  for (const k of signs) {
    m.tube(cream,sequence(18,i=>inside(k,i/17)),.076*w,6)
    m.tube(rose,sequence(12,i=>inside(k*.26,.29+i*.045)),[.016*w,.053*w,.016*w],5)
  }
}

export function rabbitHead(m: Workshop, r: number, p = fawn, asleep = false) {
  m.turn(p,O,[[-.91*r,0],[-.77*r,.55*r],[-.41*r,.95*r],[0,r],
    [.55*r,.84*r],[.87*r,.5*r],[r,0]],32,.92)
  for (const k of signs) {
    m.at([k*.583*r,.068*r,.696*r],[0,k*.59,0],()=>eye(m,O,.174*r,asleep))
    m.bead(cream,[k*.238*r,-.37*r,.766*r],[.42*r,.32*r,.384*r],18,10)
    m.tube(sepia,[[0,-.32*r,1.12*r],[k*.116*r,-.47*r,1.115*r],[k*.29*r,-.439*r,1.137*r]],
      [r*.012,r*.026,r*.009],6,9)
    for (let i=-1; i<=1; i++) {
      m.tube(sepia,[[k*.45*r,(-.35+.07*i)*r,1.067*r],[k*.97*r,(-.32+.19*i)*r,r],
        [k*(1.53-.18*i*i)*r,(-.39+.32*i)*r,.78*r]],[.015*r,.011*r,.003*r],5,10)
    }
  }
  m.bead(blush,[0,-.248*r,1.064*r],[.177*r,.119*r,.125*r],16,8)
  m.tube(sepia,[[-.17*r,-.21*r,1.08*r],[0,-.33*r,1.164*r],[.17*r,-.21*r,1.08*r]],.018*r,5,9)
}

export function puff(m: Workshop, r: number) {
  m.bead(paper,O,[r,.92*r,r],23,11)
  radial(14,(a,i)=>m.at(O,[0,a,0],()=>{
    m.bead(i%3 ? paper : cream,[0,.29*r*sin(a*5),.77*r],[.29*r,.433*r,.28*r],12,7)
  }))
}

export function paw(m: Workshop, r: number) {
  m.bead(cream,O,[r,r*.69,r*1.49],18,9)
  for (let i=-1; i<=1; i++)
    m.bead(paper,[i*.51*r,0,r],[r*.39,r*.52,r*(.62-.12*i*i)],12,7)
}

/** Feet at the origin, beak along +X. Each wing can also go on its own
 * hinge for a bird in flight. Feather strokes follow the long vanes. */
export function wing(m: Workshop, r: number, side: number, black: boolean) {
  for (let i=0; i<7; i++) m.at([0,0,side*.039*r*i],[0,0,i*.114-.21],()=>{
    const l = (1.81-i*.14)*r
    m.bead(black ? tone(plum,.61+i*.073) : i%2 ? sepia : toast,[-l*.46,0,0],[l*.54,.157*r,.079*r],14,6)
    m.rod(black ? plum : cream,[-l*.95,0,.032*side*r],[-l*.28,0,.087*side*r],r*.009,r*.025,5)
  })
  m.bead(black ? ink : toast,[-.32*r,-.11*r,.23*side*r],[.63*r,.393*r,.149*r],18,8)
  m.tube(black ? plum : wheat,[[-.74*r,-.381*r,.24*side*r],[-.47*r,-.18*r,.378*side*r],
    [-.31*r,.179*r,.302*side*r]],.047*r,6,10)
}

export function bird(m: Workshop, r: number, black = false, folded = true) {
  const body = black ? ink : fawn
  m.bead(body,[0,1.02*r,0],[r,.78*r,.69*r],22,11)
  m.bead(black ? plum : cream,[.35*r,.91*r,0],[.66*r,.684*r,.624*r],18,9)
  m.bead(black ? ink : toast,[.732*r,1.71*r,0],[.62*r,.612*r,.584*r],22,11)
  m.tube(honey,[[1.14*r,1.65*r,0],[1.31*r,1.63*r,0],[1.83*r,1.56*r,0]],
    [.23*r,.19*r,.015*r],12,8)
  m.tube(sepia,[[1.14*r,1.54*r,0],[1.35*r,1.42*r,0],[1.735*r,1.49*r,0]],
    [.111*r,.081*r,.02*r],10,7)
  for (const k of signs) {
    m.at([.91*r,1.78*r,.537*k*r],[0,k<0 ? pi : 0,0],()=>eye(m,O,.13*r))
    m.rod(honey,[k*.222*r,.61*r,.158*k*r],[k*.198*r,.051*r,.165*k*r],.048*r)
    for (let i=-1; i<=1; i++) {
      m.rod(honey,[k*.198*r,.051*r,.165*k*r],[(.21*k+.29)*r,.033*r,(k*.16+i*.119)*r],.037*r,.018*r)
    }
    m.at([-.66*r,1.19*r,k*.14*r],[0,.098*k,-.37],()=>{
      m.bead(black ? plum : sepia,[-.72*r,0,0],[r,.124*r,.248*r],16,6)
    })
    if (folded) m.at([.24*r,1.244*r,.54*k*r],O,()=>wing(m,r,k,black))
  }
}
