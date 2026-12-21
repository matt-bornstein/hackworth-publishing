import type { Group } from 'three'
import { mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { blue, brass, bronze, centre, clamp, ebony, gold, ink, iron, mark, oak, silver, work } from './bench'

const { abs, cos, max, sin, sqrt } = Math

// Barrie's "shorter reach" (XV:78) has to be a real difference at the
// blades, not a change of actor scale. Distances are measured from the fist.
const patterns = {
  sword:   { tip: 600, cross: 55, toe: -86,  width: 16, grip: 11, depth: 2.94, wire: 6 },
  dagger:  { tip: 290, cross: 45, toe: -75,  width: 15, grip: 10, depth: 3.4,  wire: 3 },
  cutlass: { tip: 760, cross: 68, toe: -98,  width: 22, grip: 14, depth: 4.2,  wire: 9 },
  rapier:  { tip: 960, cross: 70, toe: -115, width: 11, grip: 13, depth: 3.6,  wire: 17 },
}
type Blade = keyof typeof patterns

function grinding(kind: Blade, m: Workshop) {
  const { tip, cross, width, depth } = patterns[kind]
  const curved = kind === 'cutlass', foil = kind === 'rapier'
  const heel = foil ? 110 : cross+4
  // The flutes fade out before the foible. Johnny Corkscrew has one
  // fuller along the spine; the back is blunt until the last handspan.
  const point = (t: number, x: number, side: number, lift = 0): P => {
    const y = mix(heel,tip,t), bevel = clamp((tip-y)/(curved ? 132 : foil ? 78 : 92))
    const chord = curved ? -44*sin(pi*t)*(.61+.62*t) : 0
    const half = width*(curved ? .81+.26*t : 1-(foil ? .59 : .31)*t)*bevel**.67
    const flute = max(0,1-((x-(curved ? -.38 : 0))/(curved ? .23 : .27))**2)
    const flat = curved ? mix(1-.61*x-.39*x*x,1-abs(x),1-bevel) : 1-.53*abs(x)
    const edge = clamp((1-abs(x))/(curved && x<0 ? .053 : .24))
    const shoulder = flat*edge-(foil ? .19 : .37)*flute*clamp((.72-t)*4)
    const h = depth*shoulder*(1-.63*t)*sqrt(bevel)
    return [chord+x*half, y, side*(h+lift)]
  }
  const facets = [-1,-.987,-.946,-.85,-.76,-.64,-.56,-.492,-.38,-.28,-.18,-.12,
    -.06,0,.06,.12,.18,.28,.38,.48,.64,.76,.85,.946,.987,1]
  for (const side of signs) {
    m.patch(ink(0xcdd2d0),facets.length-1,48,(_u,v,i) => {
      const f = facets[i], t = 1-(1-v)**1.29, [x,y,z] = point(t,f,side)
      const bright = abs(f)>.94 ? 1.36 : .88+.071*cos(13*f)
      return [x,y,z,bright*(.63+.37*clamp(t*6)),y,x]
    },false,side<0)
    // Inlaid stem undercut with a hairline of blue. Each leaf is
    // projected onto its own facet, so it turns with the curved blade.
    const span = kind==='dagger' ? .265 : .18
    for (const k of signs) {
      m.tube(blue,sequence(51,i => point(span*i/50,k*.42,side)),[.42,.28,.06],6)
      m.tube(brass,sequence(51,i => point(span*i/50,k*.416,side,.134)),[.21,.17,.03],5)
      for (let j=0; j<5; j++) m.tube(gold,sequence(27,i => {
        const a = tau*i/26
        return point(span*(j+.7+.38*cos(a))/6,k*(.257+.123*sin(a)+.067*cos(a)),side,.065)
      }),[.17,.31,.1,.21,.07],6)
    }
  }
}

function haft(kind: Blade, m: Workshop) {
  const { grip:r, cross } = patterns[kind], h = cross-8
  const body = kind==='dagger' ? oak : kind==='cutlass' ? ink(0x4c241b) : ebony
  m.turn(body,centre,[[-h-1,r],[-h,r+.53],[-.9*h,r],[-.56*h,r+.72],[0,r+1.1],
    [.39*h,r+1.02],[.74*h,r+.38],[.95*h,r],[h,r+.4]],48,.84)
  if (kind==='dagger') {
    for (const side of signs) for (const y of [-24,0,24])
      m.bead(ink(0xe9c88e),[0,y,side*(r+.45)*.84],[2.42,2.42,1.23],15,6)
  }
}

function furniture(kind: Blade, m: Workshop) {
  const { grip:r, cross, toe, wire } = patterns[kind], h = cross-8
  const captain = kind==='rapier', naval = kind==='cutlass'
  const metal = naval ? iron : brass, trim = naval ? silver : gold
  const b = captain ? 19 : naval ? 21 : 15.1
  m.turn(metal,centre,[[toe,0],[toe+.28,b*.17],[toe+2.1,b*.28],[toe+3.41,b*.28],
    [toe+5.3,b*.45],[toe+6.5,b*.51],[toe+7,b*.48]],40)
  const rows: P[] = sequence(13,j => {
    const t = j/12, y = mix(toe+6,-h-2,t)
    return [y,mix(b*.46,r,t)+.43*b*sin(pi*t),b*.143*sin(pi*t)]
  })
  m.flutes(metal,centre,12,rows,.39)
  radial(12,a => m.tube(trim,rows.map(([y,radius],j) => {
    const theta = a+.39*j/12
    return [radius*sin(theta),y,radius*cos(theta)]
  }),[.23,.58,.38,.18],6))
  for (const side of signs) {
    const y = side*h
    m.turn(metal,[0,y,0],[[-4,r+.4],[-3.71,r+1.61],[-1,r+1.21],[0,r+1.09],
      [2.67,r+1.6],[3.48,r+1.68],[4.05,r+.72]],40,.88)
    for (const strand of signs) m.tube(trim,sequence(120,i => {
      const a = tau*i/120, d = r+1.65+strand*.55*sin(14*a)
      return [d*sin(a),y+1.12*strand*cos(14*a),.88*d*cos(a)]
    }),.88,7,0,true)
  }
  // Two wires twisted together *before* winding. The raised strand
  // swaps sides as the two pass one another.
  const n = wire*42
  for (const strand of signs) m.tube(strand>0 ? trim : metal,sequence(n+1,i => {
    const t = i/n, a = tau*t*wire
    const y = (h-4)*(2*t-1)
    const d = r+.29+1.04*cos(pi/2*y/h)+strand*.48*cos(6*a)
    return [d*sin(a),y+strand*.57*sin(6*a),.84*d*cos(a)]
  }),.64,7)
  m.turn(metal,centre,[[h+3,r+1.25],[h+4,r+2],[cross,r+2.4],[cross+5,r+1.3],[cross+8,r]],40)
  if (captain) {
    // Visible from inside the pierced shell. Continue the tang from
    // the quillons through the throat, with a twisted octagonal sleeve.
    m.flutes(bronze,centre,8,[[76,13,0],[80,12,.61],[84,10,1.4],[98,10,1.4],
      [103,11,1.16],[108,15,0]],.52)
    for (const [y,radius] of [[80,12],[103,11]]) m.hoop(gold,[0,y,0],radius,.88,36,7)
  }
}

// A beaten fan folded into lobes. Each lobe has two surfaces joined at
// its cut edges. The slots extend to the rolled rim; the scallops shine
// down into the grip as well as up towards the point.
function shell(m: Workshop, swept: boolean) {
  const count = swept ? 12 : 8
  const arc = swept ? tau : pi*1.136
  const radius = swept ? 62 : 67
  const metal = swept ? brass : iron
  const height = swept ? 42 : 22
  for (let i=0; i<count; i++) {
    const at = (u: number, t: number, side: number): P => {
      const wave = sin(pi*u), flute = sin(pi*t)
      const a = (i+.5+(u-.5)*(.77+.21*t))*arc/count+(swept ? 0 : -.22)+.165*t
      const rho = mix(radius,14,t**1.42)+flute*(5*wave-1.46)+side*1.21
      const y = 70+height*sin(1.48*t)+4.2*(1-wave)*(1-t)-.81*wave + side*.93*t
      return [rho*sin(a),y,rho*cos(a)]
    }
    for (const side of signs) {
      m.patch(metal,10,14,(u,v) => {
        const [x,y,z] = at(u,v,side)
        return [x,y,z,(side>0 ? .94 : .54)+.27*sin(pi*u),u*29,v*63]
      },false,side<0)
      const edge = side>0 ? 1 : 0
      m.patch(metal,1,14,(u,v) => at(edge,v,2*u-1),false,side>0)
      m.tube(gold,sequence(23,j => at(edge,j/22,1.1)),[1.04,.81,.67],7)
    }
    m.tube(swept ? gold : brass,sequence(17,j => at(j/16,0,0)),1.59,9)
    m.tube(swept ? gold : silver,sequence(20,j => at(.5,j/19,1.13)),[1.38,.44,.88],8)
    m.bead(bronze,at(.5,.19,1.28),2.54,12,6)
  }
  const y = 70+height
  m.turn(metal,centre,[[y-5,17],[y-3,18],[y-1,17.4],[y,18.4],[y+2,17.1],[y+3,14]],48)
  m.hoop(gold,[0,y-1,0],17.6,.96,52,8)
  if (!swept) m.block(iron,[0,78,0],[39,24,13],2.1)
}

function arms(kind: Blade, m: Workshop) {
  const { cross:y, grip:r } = patterns[kind]
  const captain = kind==='rapier', naval = kind==='cutlass'
  const span = captain ? 116 : naval ? 67 : kind==='sword' ? 72 : 49
  const metal = naval ? iron : brass
  for (const side of signs) {
    // Lower guard curls clear of the forefinger. The boy's quillons
    // end in buds; Hook's turn back on themselves like paired volutes.
    const a = side*span
    const shank: P[] = [[0,y,0],[a*.38,y+2,0],[a*.71,y+4,0],[a*.92,y+side*6,0],[a,y+side*8,0]]
    m.tube(metal,shank,[8,6.43,3.95,3.66,5.3],14,28)
    for (const z of signs) m.tube(gold,shank.map(([x,h],i) => [x,h,z*[7.8,6,3.91,3.49,4.72][i]]),
      [.83,.65,.74],7,27)
    if (captain) {
      m.tube(brass,sequence(38,i => {
        const b = i/37*tau*1.16, k = (1-.73*i/37)*9
        return [a+side*k*sin(b),y+side*(17-k*cos(b)),0]
      }),[5,3.68,2.56,1.21],10)
    }
    if (!captain && !naval) {
      m.tube(brass,[[side*8,y,0],[side*24,y-5,0],[a*.71,y-10,0],[a*.9,y-7,0],[a,y+side*8,0]],
        [4,2.6,1.92,2.28,4.83],10,21)
    }
    m.bead(gold,[a,y+side*8,0],[5.7,6.4,5.7],18,8)
  }
  if (naval || captain) {
    shell(m,captain)
    // Knuckle guard sweeps through two planes into the heel ferrule.
    const bow: P[] = [[55,y,0],[64,52,0],[67,18,1],[64,-12,1],
      [53,-35,0],[34,-49,-1],[r-2,-y+6,0]]
    m.tube(metal,bow,[6.8,4.3,6.8,3.7,4.71],14,40)
    for (const side of signs) {
      m.tube(metal,bow.map(([x,v,_z],j) => [
        x-(j>0 && j<5 ? 19 : 0),v,side*[31,36,39,33,21,11,0][j],
      ]),[4.9,2.9,2.51,3.98],10,31)
      m.tube(gold,bow.map(([x,v,z]) => [x,v,z+4*side]),1.09,8,36)
    }
  } else {
    // Open foliage below the ricasso. Press each vane into a central
    // ridge; thin rolled edges keep the back readable in silhouette.
    for (const side of signs) for (const z of signs) {
      const at = (t: number,w: number): P => [
        side*mix(8,.78*span,t), y+3+sin(pi*t)*(11+4*w)-2*t,
        z*(4.41+sin(pi*t)*(5+5*w+2*(1-abs(w)))),
      ]
      m.patch(brass,10,18,(u,v) => at(v,2*u-1),false,side===z)
      for (const w of [-1,0,1]) m.tube(gold,sequence(20,j => at(j/19,w)),[.97,.68,.24],6)
    }
  }
}

function blade(root: Group, kind: Blade) {
  const { cross, grip, tip } = patterns[kind]
  work(root,`${kind} · edge, fuller and two-sided chasing`,'steel',m => grinding(kind,m))
  work(root,`${kind} · fitted scales`,kind==='cutlass' ? 'hide' : 'oak',m => haft(kind,m))
  work(root,`${kind} · guard, wire binding and pommel`,'brass',m => {
    furniture(kind,m)
    arms(kind,m)
  })
  work(root,`${kind} · sunk settings`,'enamel',m => {
    const cabochon = ink({dagger:0xaf6a25,sword:0x3e8166,cutlass:0x364b4f,rapier:0x326998}[kind])
    for (const side of signs) m.bead(cabochon,[0,cross,side*(grip+2)],[6.42,5.13,2.43],24,10)
  })
  mark(root,'tip',0,tip*.001,0)
  mark(root,'guard',0,cross*.001,0)
}

export const sword = (root: Group) => blade(root,'sword')
export const dagger = (root: Group) => blade(root,'dagger')
export const cutlass = (root: Group) => blade(root,'cutlass')
export const rapier = (root: Group) => blade(root,'rapier')
