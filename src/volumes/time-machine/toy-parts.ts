// Small fittings for the Traveller's working miniatures, in centimetres.
import { brass, ebony, gilt, ivory, paint, tone, type Paint } from '../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { enamel, porcelain } from '../../world/interiors/studio'

const { sin, cos } = Math
const ink = enamel(0x152341)

export function spring(m: Workshop, p: Paint, [x,y,z]: P, r: number, h: number, wire: number, turns: number) {
  const n = Math.ceil(20*turns)
  m.tube(p, sequence(n+1, i => {
    const a = i*tau*turns/n
    return [x+r*sin(a),y+h*i/n,z+r*cos(a)]
  }), wire, 8)
}

/** Milled clock bezel with the longer five-minute strokes picked out in gold. */
export function bezel(m: Workshop, at: P, r: number) {
  m.at(at, front, () => {
    m.turn(brass,[0,0,0],[[-.25*r,.78*r],[-.19*r,.97*r],[-.08*r,r],[.08*r,r],[.115*r,.94*r],
      [.1*r,.91*r],[.025*r,.88*r]],48)
    m.hoop(gilt,[0,.093*r,0],.976*r,.02*r,48,7)
    m.disc(ivory,[0,.035*r,0],r*.883,.019*r,48)
    m.hoop(brass,[0,.049*r,0],r*.57,.009*r,44)
    radial(60,(a,i) => {
      const l = i%5 ? .772 : .652
      m.rod(i%5 ? ink : brass,[l*r*cos(a),.054*r,l*r*sin(a)],[.84*r*cos(a),.054*r,.84*r*sin(a)],(i%5?.008:.022)*r)
      if (!(i%5)) m.bead(gilt,[.615*r*cos(a),.056*r,.615*r*sin(a)],.026*r)
    })
  })
}

export function glove(m: Workshop, at: P, r: number, k = 1) {
  const p = porcelain
  m.at(at,[0,0,0],() => {
    m.turn(p,[0,0,0],[[0,.87*r],[.13*r,.975*r],[.36*r,.851*r],[.49*r,.61*r]],28,.7)
    m.outline(gilt,[0,.164*r,0],oval(1.9*r,1.34*r,.67*r),.042*r,7)
    m.bead(p,[0,1.07*r,0],[.892*r,.932*r,.434*r],24,14)
    for (let i=0;i<4;i++) {
      const x = (i-1.5)*.405*r, h = (2.84-.189*(i-1)**2)*r
      m.tube(p,[[x,1.42*r,0],[x*1.18,1.95*r,0],[x*1.36,h,.213*r]],
        [.253*r,.226*r,.187*r],12,9)
      m.bead(p,[x*1.36,h,.213*r],.187*r,12,6)
    }
    m.tube(p,[[k*.42*r,.806*r,0],[k*.98*r,1.03*r,.235*r],[k*1.363*r,1.52*r,.223*r]],
      [.377*r,.289*r,.22*r],14,12)
    m.bead(p,[k*1.363*r,1.52*r,.223*r],.221*r,12,7)
    for (const i of [-1,0,1]) m.rod(tone(p,.58),[.233*r*i,.87*r,.428*r],[.28*r*i,1.3*r,.426*r],.024*r)
  })
}

export function star(m: Workshop, p: Paint, at: P, r: number) {
  const points = sequence<P>(11,i=> {
    const h = i%2?.453*r:r
    return [h*sin(i*pi/5),h*cos(i*pi/5),0]
  })
  m.at(at, [0,0,0], () => {
    for (const k of signs) for (let i=0;i<10;i++) {
      m.patch(p,1,1,(_u,v,j) => {
        const [x,y] = points[i+j]
        return [x*v,y*v,k*.218*r*(1-v),i%2?1:.63]
      },false,k<0)
    }
  })
}

/** Two-sided gores between arched ribs. The ferrule is the pivot. */
export function canopy(m: Workshop, r: number, p: Paint, q: Paint) {
  radial(10,(a,i)=>{
    const seam = (u:number,v:number):P=>{
      const b=a+u*pi/5, s=sin(pi*u)**2
      const d=r*v*(1-.058*s*v)
      return [d*sin(b),-r*(v*v*(.44-.079*s)+.159*v),d*cos(b)]
    }
    m.tube(brass,sequence(15,j=>seam(0,j/14)),.015*r,7)
    m.bead(gilt,seam(0,1),.032*r,10,5)
    m.rod(gilt,[0,-.52*r,0],seam(0,.53),.012*r)
    const color = i%2?p:q
    for(const k of signs) m.patch(k===1?color:tone(color,.75),9,12,seam,false,k>0)
    m.tube(ivory,sequence(13,j=>seam(j/12,1)),.009*r,6)
  })
  m.bead(gilt,[0,.024*r,0],.053*r,16,8)
}

function snailEye(m: Workshop, at: P, r: number, yaw: number) {
  m.at(at, [0,yaw,0], () => {
    m.bead(ivory, [0,0,0], [r,1.1*r,.82*r], 22, 12)
    m.bead(ink, [0,0,.67*r], [.67*r,.72*r,.26*r], 20, 10)
    m.bead(ebony, [0,0,.88*r], [.46*r,.5*r,.2*r], 18, 8)
    m.bead(tone(paint('filament', 0xfff2af), 1.9), [-.21*r,.21*r,1.04*r], .14*r, 10, 5)
    m.bead(ivory, [.21*r,-.13*r,1.07*r], .064*r)
  })
}

export function snail(m: Workshop, r: number, body: Paint, shell: Paint) {
  m.bead(body,[0,.253*r,0],[1.65*r,.253*r,.46*r],30,12)
  m.tube(body,[[.69*r,.27*r,0],[1.27*r,.43*r,0],[1.28*r,1.15*r,0]],
    [.41*r,.34*r,.279*r],14,19)
  m.bead(body,[1.29*r,1.16*r,0],[.419*r,.402*r,.416*r],22,11)
  m.bead(shell,[-.17*r,1.092*r,0],[r,r,.698*r],32,17)
  for (const k of signs) {
    const spiral=sequence<P>(86,i=>{
      const t=i/85,a=t*14.91,h=.938*Math.exp(2.981*(t-1))
      return [r*(h*sin(a)-.17),r*(h*cos(a)+1.092),k*r*.686*Math.sqrt(1-h*h)]
    })
    m.tube(gilt,spiral,[.017*r,.029*r,.048*r,.069*r],8)
    m.rod(body,[1.29*r,1.42*r,.18*r*k],[1.52*r,1.946*r,.318*r*k],.059*r)
    snailEye(m,[1.52*r,1.946*r,.318*r*k],.189*r,k>0?.52:2.28)
  }
}
