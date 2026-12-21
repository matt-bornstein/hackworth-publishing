import type { Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { clamp, flax, ink, inkBlue, ivory, mark, stitches, work } from './bench'

const { abs, cos, max, sin } = Math

// A pair of bulging cotton panels with the two perimeters cut to the
// same template. Puckers diminish towards the centre of the bolster.
const bolster = (u: number, v: number, k: number): P => {
  const edge = max(0,(1-u*u)*(1-v*v))
  const wrinkle = u**8*sin(46*v+u*12) + v**8*sin(49*u+v*9)
  const y = edge**.37*(54.2+4.8*wrinkle+1.67*cos(u*5.1)*sin(v*4.3))
  return [u*(240-30*v**4),k*y,v*(160-30*u**4)]
}
export function pillow(root: Group) {
  work(root,'Bolster · down, striped ticking and piped corners','cloth',m => {
    const edge: P[] = []
    for (const k of signs) {
      m.patch(ivory,72,56,(s,t) => {
        const u = sin(pi*(s-.5)), v = sin(pi*(t-.5)), [x,y,z] = bolster(u,v,k)
        return [x,y,z,.88+.11*clamp(abs(y)/18)+.036*sin(48*u),x,z]
      },false,k>0)
      // Two narrow blue lines run round the pillow right up to the seam.
      for (const side of signs) for (const u of [.77,.805]) {
        m.tube(ink(0x647786),sequence(69,j => bolster(u*side,sin(pi*(j/68-.5)),k)),1.17,6)
      }
      edge.push(...sequence<P>(64,i => bolster(k*mix(-1,1,i/64),k,0)))
      edge.push(...sequence<P>(52,i => bolster(k,k*mix(1,-1,i/52),0)))
    }
    m.tube(ink(0xb6a382),edge,2.31,8,0,true)
    const hem = (t: number, lift: number): P => {
      const s = t*edge.length, i = Math.floor(s), j = (i+1)%edge.length
      return [mix(edge[i][0],edge[j][0],s-i),2.22+lift,mix(edge[i][2],edge[j][2],s-i)]
    }
    stitches(m,ivory,242,.62,hem)
  })
  mark(root,'corner',.21,0,.13)
}

// Wendy turns a heel and doubles the knees, Mary works on a shirt.
// Keep a flat strip through the middle of the patch for the directors'
// individual cross-stitches. Everything else hangs away from the grip.
function cloth(x: number, y: number, h: number): P {
  const drape = clamp((abs(x)-37)/80), reach = clamp((17-y)/112)
  const crimp = sin(x*.12+sin(y*.061))*6+3*cos(x*.088+y*.052)
  return [x+3.3*sin(y*.038)*drape, y+reach*2.4*cos(x*.13),
    h+drape*(crimp-7.6)+reach*(crimp-13.4)-5.9*clamp((y-48)/46)]
}

export function sewing(root: Group) {
  const indigo = ink(0x476275)
  work(root,'Mending · turned edges, hem tape and knee patch','cloth',m => {
    for (let i=0; i<3; i++) {
      const w = 113-3*i, h = 94-4*i, lift = -11+10.4*i
      const dye = i===1 ? ink(0xcbbea6) : ivory
      for (const side of signs) m.patch(dye,56,34,(u,v) => {
        const x = w*(2*u-1), y = h*(2*v-1)
        return [...cloth(x,y,lift+side*1.05),.93+.065*cos(x*.16)+.046*side,x,y]
      },false,side<0)
      for (const k of signs) {
        m.tube(dye,sequence(49,j => cloth(mix(-w,w,j/48),h*k,lift)),1.43,7)
        m.tube(dye,sequence(44,j => cloth(w*k,mix(-h,h,j/43),lift)),1.31,7)
      }
      // Folded fore-edge: the cloth returns into the layer below.
      if (i>0) m.patch(dye,13,42,(u,v) => {
        const a = pi*u, x = (i===2 ? -1 : 1)*(w+5.2*sin(a)), y = h*(2*v-1)
        return [...cloth(x,y,lift-5.2-5.2*cos(a)),.84+.15*sin(a),a*5,y]
      },false,i!==2)
    }
    m.patch(indigo,30,20,(u,v) => {
      const x = 88*(u-.5), y = 23.5+56*(v-.5)
      const lip = max(0,abs(u-.5)-.38)+max(0,abs(v-.5)-.38)
      return [...cloth(x,y,12+lip*3.61*cos(x*.32+y*.34)),1-.1*lip,x,y]
    })
    for (const k of signs) {
      m.tube(indigo,sequence(38,i => cloth(44*k,mix(-4.5,51.5,i/37),11.8)),1.41,6)
      m.tube(indigo,sequence(38,i => cloth(mix(-44,44,i/37),23.5+28*k,11.8)),1.41,6)
      stitches(m,ivory,13,.55,(u,lift) => cloth(k*40,mix(-1,48,u),12+lift))
      stitches(m,ivory,18,.55,(u,lift) => cloth(mix(-40,40,u),23.5+24*k,12+lift))
      stitches(m,flax,38,.58,(u,lift) => cloth(k*97,mix(-81,81,u),10.82+lift))
      for (const x of [83,87]) m.tube(inkBlue,sequence(51,i =>
        cloth(k*x,mix(-85,85,i/50),10.74)),.83,6)
    }
  })
  mark(root,'stitch',0,.03,.012)
}

// Pinched at the top, rather than a stiff rectangle. The rolled hem,
// two woven stripes and the broken line of thread follow the same folds.
export function handkerchief(root: Group) {
  const at = (w: number,t: number,lift = 0): P => {
    const x = (w-.5)*(.12+.88*t**.72)
    const fold = 6*pi*w+.91*sin(3*t)-.39
    return [x*143+9*t*sin(4*t),-t*(175+15*cos(tau*w)+9*sin(3*pi*w)),
      (3+16*t)*cos(fold)+t*5*sin(13*t+w*7)+lift]
  }
  work(root,'Handkerchief · lawn and two drawn threads','cloth',m => {
    const dye = ink(0xd9dedd)
    for (const k of signs) {
      m.patch(dye,68,38,(u,v) => {
        const [x,y,z] = at(u,v,k*.69)
        return [x,y,z,.87+.14*v+.04*cos(8*u*tau),u*237,v*190]
      },false,k>0)
      for (const t of [.932,.956]) m.tube(inkBlue,sequence(84,i => at(i/83,t,k*.81)),.81,6)
      m.tube(ivory,sequence(39,i => at(k>0 ? 1 : 0,i/38)),1.28,7)
      stitches(m,ivory,41,.58,(w,h) => at(w,.98,k*(h+.8)))
    }
    for (const end of [0,1]) m.tube(ivory,sequence(83,i => at(i/82,end)),1.21,7)
  })
}

// A little hand-sewn leather ball from VII:15. Six separate gores.
// All the stitches sink into the groove, crossing from panel to panel.
export function ball(root: Group) {
  work(root,'Ball · six gores and herringbone lacing','hide',m => {
    radial(6,(a,i) => {
      const at = (u: number,t: number,lift = 0): P => {
        const r = 45.61+lift-.93*cos(pi*u)**8
        const arc = a+u*tau/6+.44*sin(pi*t)
        return [r*sin(arc)*sin(pi*t),-r*cos(pi*t),r*cos(arc)*sin(pi*t)]
      }
      m.patch(tone(i%2 ? ink(0x93533d) : ivory,.86+.08*sin(i)),14,32,(u,v) => {
        const [x,y,z] = at(u,v)
        return [x,y,z,1-.19*cos(pi*u)**8,u*47,v*144]
      },false)
      m.tube(ink(0x412a24),sequence(42,j => at(0,j/41,.13)),.83,7)
      for (let j=0; j<22; j++) {
        const t = (j+1.52)/25
        const k = j%2 ? -1 : 1
        m.tube(flax,[at(-.052*k,t),at(-.035*k,t+.014,1.06),at(0,t+.02,1.12),
          at(.035*k,t+.026,1.06),at(.052*k,t+.04)],.57,6)
      }
    })
  })
}
