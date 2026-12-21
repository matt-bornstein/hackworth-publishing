import type { Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import {
  brass, bronze, centre, clamp, ebony, flax, gold, ink, iron, ivory, joint, mark, oak, stitches, work,
} from './bench'

const { abs, cos, exp, sin } = Math

// I:13, XVII:72. Eight closed gores furl in one direction round the
// stick. Each rib has its own brass runner tip in the rolled hem.
function gore(a: number,u: number,v: number,lift = 0): P {
  const theta = a+tau*u/8+.23*sin(pi*u)+1.83*v
  const tail = 1-v, pinch = exp(-(((v-.45)*18)**2))
  const r = 9.5+tail**.63*(11.6+7*sin(pi*u)+5.1*sin(v*9.4)+3.1*cos(tau*u+v*13))
    - 3.52*pinch+lift
  return [r*sin(theta), 93+610*v+tail*(17*sin(pi*u)+3.7*cos(a)),r*cos(theta)]
}

function cover(m: Workshop) {
  radial(8,(a,i) => {
    const fabric = ink(i%2 ? 0x17202c : 0x1a2532), edging = ink(0x323d4b)
    for (const side of signs) m.patch(fabric,12,42,(u,v) =>
      [...gore(a,u,v,.52*side),1-.26*cos(tau*u)+.18*side,u*21,v*610],false,side<0)
    m.tube(edging,sequence(46,j => gore(a,0,j/45,.27)),1.86,7)
    m.tube(edging,sequence(25,j => gore(a,j/24,0)),1.43,6)
    stitches(m,ink(0x58616c),54,.41,(t,r) => gore(a,.083,t,r+.78))
  })
  m.turn(ink(0x16202b),centre,[[348,21.91],[350,22.38],[367,22.38],[369,21.72]],48,1,false)
  for (const y of [352,365]) stitches(m,ink(0x777377),37,.52,(t,h) =>
    [(22.51+h)*sin(t*tau),y,(22.51+h)*cos(t*tau)])
}

export function umbrella(root: Group) {
  work(root,'Umbrella · steam-bent oak crook','oak',m => {
    m.turn(ebony,centre,[[-68,11],[-59,12],[-21,11.7],[28,11.42],[34,11.41],[41,8.4],[698,8]],36)
    m.tube(oak,sequence(43,j => {
      const a = pi*j/42
      return [-38+38*cos(a),-62-47*sin(a),0]
    }),[11.87,11.59,11.14,10.81],16)
    m.turn(ebony,[-76,0,0],[[-65,10.81],[-45,10.21],[-41,10.64],[-39,9.84]],36)
    for (const y of [-56,-52,-48,17,21,25]) m.hoop(oak,[0,y,0],11.91,.67,36)
  })
  work(root,'Umbrella · silk and stitched stay','satin',cover)
  work(root,'Umbrella · ferrules, ribs and press stud','brass',m => {
    m.turn(brass,centre,[[682,9.61],[691,12],[703,12.46],[704.91,11.51],[707,9],
      [714,8.8],[715,6],[736,5],[751,4.92],[754,5.71],[761,5.24],[768,3.76],[770,0]],32)
    m.turn(bronze,centre,[[27,11.71],[29,12.44],[38,12.44],[44,9.22],[52,9.22],[54,8.52]],32)
    m.turn(gold,[-76,0,0],[[-44,10.87],[-41,11],[-38,10.09],[-36,7],[-35,0]],36)
    for (const [y,r] of [[29,12.51],[37,12.51],[693,12.36],[703,12.24]])
      m.hoop(gold,[0,y,0],r,.76,39,7)
    m.bead(brass,[0,358,22.74],[5.91,5.91,2.5],18,9)
    m.bead(gold,[0,358,24.61],[3.8,3.8,1.47],16,6)
    radial(8,a => {
      const [x,y,z] = gore(a,0,0)
      m.tube(iron,sequence(21,j => gore(a,0,j/36,-1.34)),.91,6)
      m.rod(brass,[x,y,z],[x,y-12,z],2.21,1.44,9)
      m.bead(gold,[x,y-12,z],2.5,12,6)
    })
  })
  mark(root,'tip',0,.77,0)
}

// Three separately laid hawsers, each made of three yarns. The tracer on
// one of them and the ends teased out under the serving make the twist
// legible close up, including at the bo'sun's hand (XVI:1).
export function rope(root: Group) {
  work(root,'Hemp · lays, tarred serving and frays','cloth',m => {
    const rng = random(1601)
    radial(3,(a,i) => {
      const strand = (v: number): P => {
        const b = a+tau*11*v, f = clamp(28*v)*clamp(28*(1-v))
        return [(5.41-f)*sin(b),mix(-832,52,v),(5.41-f)*cos(b)]
      }
      const fibre = i===1 ? ink(0xb38958) : flax
      m.tube(fibre,sequence(572,j => strand(j/571)),4.38,12,0,false,15.1)
      m.tube(i===2 ? ink(0x814734) : tone(fibre,.71),sequence(461,j => {
        const [x,y,z] = strand(j/460), b = 40*tau*j/460+a
        return [x+3.86*sin(b),y,z+3.86*cos(b)]
      }),.76,5)
      for (const end of [0,1]) {
        const [x,y,z] = strand(end)
        m.bead(fibre,[x,y,z],[4.22,2.21,4.22],12,6)
        radial(14,b => {
          const len = (3.3+4.52*rng())*(2*end-1)
          m.tube(fibre,[[x+3*sin(b),y,z+3*cos(b)],[x+4*sin(b+.25),y+len*.6,z+4*cos(b+.25)],
            [x+5.14*sin(b+.38),y+len,z+5.14*cos(b+.38)]],[.94,.83,.19],5)
        })
      }
    })
    for (const start of [-821,24]) m.tube(ebony,sequence(176,j => {
      const b = tau*j/22
      return [8.64*sin(b),start+j*.105,8.64*cos(b)]
    }),1.21,6)
  })
  mark(root,'end',0,-.84,0)
  mark(root,'tip',0,.06,0)
}

// XI:116. Not school satchels: a cloth tied around each boy's belongings.
// The bunched corners are drawn up through the loop on the staff.
function parcel(a: number,t: number,h = 0): P {
  const bottom = t===0 || t===1 ? 0 : sin(pi*t)**.51
  const fullness = 105*(1-.41*t)+11*cos(4*a)
  const gather = (3.7+8.1*t)*(sin(11*a+4*t)+.45*sin(23*a-3*t))
  const r = bottom*(fullness+gather) + 16*t**4+h
  return [r*sin(a),-245+212*t+6*bottom*sin(5*a),r*cos(a)+131-92*t*t]
}
function bundle(m: Workshop) {
  const cloth = ink(0xb0523b)
  m.patch(cloth,112,44,(u,t) => {
    const a = tau*u, [x,y,z] = parcel(a,t)
    const check = .91+.13*cos(a*13)+.09*sin(t*17*pi)
    return [x,y,z,check,u*550,t*259]
  },true)
  radial(12,a => {
    for (const k of signs) m.tube(k>0 ? ivory : flax,sequence(32,j => parcel(a+k*.025,.05+j*.029,.21)),
      [.21,.97,1.12,.4],5)
  })
  for (let i=0; i<9; i++) m.tube(ivory,sequence(117,j => parcel(tau*j/117,.074+i*.103,.27)),
    i%3 ? .83 : 1.42,6,0,true)
  for (const k of signs) {
    m.tube(cloth,[[k*4,-43,45],[k*13,-26,33],[k*7,-19,24],[k*17,-5,10],[k*13,4,3]],
      [14.66,13.42,10.31,7.88],12,24)
    m.tube(ivory,[[k*8,-39,56],[k*18,-26,43],[k*14,-18,31],[k*24,-5,12],[k*21,4,4]],
      [1.11,1.39,.61],6,18)
    m.patch(cloth,12,16,(u,v) => {
      const x = k*(6+41*v), w = 2*u-1
      return [x,-25+12*sin(pi*v)-18*v+w*(5+12*v),34+19*v+4*sin(7*u+v),.88+.13*sin(7*u),x,u*34]
    },false,k<0)
  }
  m.bead(cloth,[0,-22,33],[21,14.21,15.41],20,10)
}

export function satchel(root: Group) {
  work(root,'Bindle · peeled hazel, knots and splinters','oak',m => {
    const at = (a: number,t: number,h = 0): P => {
      const r = 12.74-3.6*t+.86*sin(a*3+16*t)+.37*cos(a*11-6*t)+h
      return [r*sin(a)+4*sin(tau*t)*sin(2*pi*(t-.155)),900*t-140,r*cos(a)+6.61*sin(3*pi*t)*sin(6*pi*(t-.155))]
    }
    m.patch(oak,44,47,(u,v) => [...at(tau*u,v),.83+.19*cos(tau*u*9+6*v),900*v,u*74],true)
    for (const end of [0,1]) {
      const y = 900*end-140
      m.face(flax,[0,y,0],sequence(44,i => {
        const [x,,z] = at(tau*i/44,end)
        return [x,z]
      }),!end)
      for (const r of [3,6,8]) m.hoop(bronze,[0,y+.12*(2*end-1),0],r,.23,24)
    }
    radial(16,(a,i) => {
      const start = .03+.17*abs(cos(5*i)), len = .26+.51*abs(sin(i*9))
      m.tube(i%3 ? bronze : flax,sequence(28,j => {
        const t = start+len*j/27
        return at(a+.09*sin(t*14+i),t)
      }),[.22,.92,.38,.17],5)
    })
    for (const t of [.32,.57,.77]) {
      const [x,y,z] = at(t*18,t)
      m.tube(ebony,[[x*.74,y-3,z*.74],[x,y,z],[x*1.41,y+11,z*1.61]],
        [7.4,5.91,3.71],10,9)
      m.bead(flax,[x*1.41,y+11,z*1.61],[3.8,1.23,3.64],11,6)
    }
  })
  work(root,'Bindle · loop on the staff','cloth',m => {
    for (const y of [660,666,672,678]) m.hoop(flax,[-2,y,3],13.72,3.74,32,9)
  })
  work(joint(root,'bundle',0,.67),'Bindle · gathered checks and corners','cloth',bundle)
}
