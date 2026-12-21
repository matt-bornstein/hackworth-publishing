import type { Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { brass, bronze, ebony, flax, gold, ink, joint, mark, stitches, work } from './bench'

const { cos, sin, max } = Math
const blocks = {
  topper:  { x:83, z:99,  edge:142, rise:166, cloth:0x15161c, band:0x24232d, lining:0xd9bb84 },
  hat:     { x:110,z:122, edge:220, rise:150, cloth:0x27292a, band:0x44332a, lining:0x544535 },
  hookHat: { x:119,z:140, edge:220, rise:129, cloth:0x22202b, band:0x77414b, lining:0x654634 },
}
type Style = keyof typeof blocks

// The opening is cut right through both the foundation and the brim.
// The lower edge of the leather is the line at which the hat is fitted.
function sweatband(m: Workshop, style: Style) {
  const { x,z } = blocks[style]
  const leather = style==='hat' ? ink(0x44352a) : ink(0x542d20)
  const at = (a: number,h: number,r: number): P => [(x+r)*sin(a),h,(z+r)*cos(a)]
  const profile = [[29,1],[28,0],[13,.93],[4,.6],[0,0],[-2.91,.61],[-3.6,2.73],
    [-3.41,4.15],[-2.32,5.81],[0,6],[4,5.68],[9,4],[28,4],[29,1]]
  m.patch(leather,88,profile.length-1,(u,_v,_i,j) => {
    const [h,r] = profile[j]
    return [...at(tau*u,h,r),j<5 ? .69 : .93,u*tau*x,h]
  },true)
  m.tube(ebony,sequence(81,i => at(tau*i/81,28,.28)),1.24,6,0,true)
  stitches(m,flax,82,.58,(t,v) => at(t*tau,24,.17-v))
}

function shape(style: Style) {
  const { x,z,rise,edge } = blocks[style]
  const sunday = style==='topper', tar = style==='hat'
  const edgeX = sunday ? 127 : tar ? 207 : 224
  // John’s brim has curled sides; Starkey’s is oil-clothed, with eight
  // raised joins and a soft set from being hung on the treasure stave.
  function brim(a: number, t: number, h = 0): P {
    const cock = !sunday && !tar ? max(0,sin(a))**4 : 0
    const up = sunday ? 18*sin(a)**4-9.91*max(0,-cos(a))**4
      : tar ? 12.1*sin(3*a)+3.4*sin(5*a)
      : cock*113+21*sin(2*a)-12*cos(a)*(1-cos(a)**6)+14*max(0,-sin(a))**6
    const curl = tar ? 1.35*sin(3*pi*t)*sin(8*a) : -3.7*sin(pi*t)
    const roll = (sunday ? 4.6*sin(a)**2 : cock*44)*t**3
    return [(mix(x+3,edgeX,t)-roll)*sin(a),h+up*t*t+curl,mix(z+3,edge,t)*cos(a)]
  }
  function side(a: number, t: number, r = 0): P {
    const bow = sunday ? -4.1*sin(pi*t)+3.74*t**3 : tar
      ? -7*t**4+sin(pi*t)*(4+1.57*cos(8*a)+1.23*sin(7*pi*t+3*a))
      : -21*t*t+5.1*sin(pi*t)*(1+.34*cos(3*a))
    const pitch = tar ? -5*t : sunday ? 0 : -18*t*t
    return [(x+bow+r)*sin(a),rise*t,(z+bow+r)*cos(a)+pitch]
  }
  return { brim,side }
}

function felt(m: Workshop, style: Style) {
  const { brim,side } = shape(style)
  const { cloth,band,rise,x } = blocks[style]
  const dye = ink(cloth), tar = style==='hat'
  for (const k of signs) {
    m.patch(dye,108,18,(u,v) => {
      const a = u*tau
      return [...brim(a,v,k*1.84),.92+.12*k-.083*cos(4*a+v*21),u*tau*(x+25),v*91]
    },true,k>0)
    const outside = k>0
    m.patch(outside ? dye : ink(blocks[style].lining),112,26,(u,v) => {
      const a = tau*u, dim = outside ? 1 : .61-.27*v
      const change = tar ? .12*cos(a*8)+.06*cos(a*21+v*32) : .053*cos(17*a+6*v)
      return [...side(a,v,outside ? 6 : 2.24),dim+change,tau*u*x,v*rise]
    },true,!outside)
  }
  m.patch(dye,108,1,(u,v) => brim(tau*u,1,3.68*v-1.84),true)
  m.patch(dye,112,1,(u,v) => side(tau*u,1,6-3.76*v),true)
  m.tube(ink(band),sequence(160,i => brim(tau*i/160,1)),2.57,9,0,true)
  for (const k of signs) stitches(m,tone(dye,2.31),119,.58,(t,lift) => brim(t*tau,.89,k*(1.76+lift)))
  const joins = tar ? 8 : style==='topper' ? 1 : 4
  radial(joins,angle => {
    const a = angle+pi
    m.tube(tone(dye,.63),sequence(37,j => side(a,j/36,6.24)),1.2,6)
    stitches(m,tone(dye,1.92),21,.51,(t,lift) => side(a+.027,.16+.83*t,6.26+lift))
    if (tar) {
      m.tube(tone(dye,.73),sequence(18,j => brim(a,j/17,1.86)),1.46,7)
      stitches(m,tone(dye,2.2),16,.61,(t,lift) => brim(a+.016,t,1.85+lift))
    }
  })
}

function ribbon(m: Workshop, style: Style) {
  const { side } = shape(style), { band,rise,x } = blocks[style]
  const dye = ink(band), tar = style==='hat', width = tar ? 32 : 37
  const bandAt = (a: number, y: number,lift = 0) =>
    side(a,(4+width*y)/rise,7.61+.87*sin(5*pi*y)+.59*sin(21*pi*y)+lift)
  m.patch(dye,108,52,(u,v) => [...bandAt(u*tau,v),.92-.17*cos(21*pi*v),u*tau*x,v*width],true)
  for (const h of [0,1]) {
    m.tube(tone(dye,1.26),sequence(110,i => bandAt(i*tau/110,h)),1.63,6,0,true)
    stitches(m,tar ? flax : tone(dye,1.97),103,.49,(t,r) => bandAt(t*tau,.1+.8*h,r))
  }
  if (style!=='topper') return
  // Double loop; both return edges disappear into the waist of the bow.
  for (const k of signs) {
    const fold = (u: number,t: number): P => {
      const a = -pi/2+k*.36*sin(t*pi)
      return bandAt(a,.5+(u-.5)*(.61+.42*sin(t*pi)),2.52+5.3*sin(t*pi)*(1+cos(.87*pi*t))+.93*cos(4*pi*u))
    }
    m.patch(tone(dye,1.21),15,28,(u,v) => fold(u,v),false,k<0)
    for (const u of [0,1]) m.tube(dye,sequence(31,j => fold(u,j/30)),1.12,7)
  }
  m.block(tone(dye,1.38),[-x-11,23,0],[11,29,14],2.54)
}

// The tip, inner lining, braid and stitches are all on the one removable
// panel. VI:116 can knock it clear without leaving a disc across the flue.
function top(m: Workshop, style: Style) {
  const { side } = shape(style), { cloth,lining } = blocks[style]
  const pitch = style==='hat' ? -5 : style==='topper' ? 0 : -18
  const at = (a: number,r: number,h: number): P => {
    const [x,,z] = side(a,1,4.31)
    return [x*r,h,(z-pitch)*r+pitch]
  }
  for (const k of signs) {
    const clothSide = k>0
    m.patch(ink(clothSide ? cloth : lining),96,12,(u,v) => {
      const h = clothSide ? 4.3+2.87*sin(pi*v*.52) : .31*(1-v)**6
      const [x,y,z] = at(u*tau,1-v,h)
      return [x,y,z,clothSide ? .94+.05*cos(5*u*tau)*(1-v) : .61,x,z]
    },true,!clothSide)
  }
  m.patch(ink(cloth),96,2,(u,v) => at(tau*u,1,mix(.31,4.3,v)),true)
  m.tube(ink(cloth),sequence(104,i => at(tau*i/104,1,2.6)),2.39,8,0,true)
  stitches(m,ink(lining),94,.56,(t,lift) => at(tau*t,.938,-.12-lift))
  if (style==='topper') {
    // Fine monogram on the lining, legible looking into the hat.
    m.tube(bronze,[[-16,-.28,-7],[-13,-.28,-11],[-8,-.28,-10],[-6,-.28,-6],[-6,-.28,12]],
      [1.21,.74,1.06],7,19)
    m.rod(bronze,[-10,-.31,12],[-1,-.31,12],.73)
    m.tube(bronze,[[2,-.28,-11],[2,-.28,12],[11,-.28,11],[17,-.28,4],[17,-.28,-5],
      [11,-.28,-11],[2,-.28,-11]],.91,7)
    m.tube(bronze,sequence(46,i => at(tau*i/46,.31,-.26)),.86,6,0,true)
  }
}

// XIII:2,8. Match the wine ribbon, 29 pleats and pin on the lead’s
// fitted beaver. Here the reverse folds are exposed as the hat comes off.
const pin: P = [114,42,63], turn: P = [0,1.13,0]
function cockade(m: Workshop) {
  m.at(pin,turn,() => {
    radial(29,(a,i) => {
      const silk = ink(i%3 ? blocks.hookHat.band : 0xc89661)
      function fold(u: number,t: number,h = 0): P {
        const b = a+u*.321, r = 5+t*(31+3.21*sin(pi*u))
        return [r*sin(b),r*cos(b),4+4.61*sin(pi*t)+4.17*cos(tau*u)+h]
      }
      for (const k of signs) m.patch(silk,8,9,(u,t) =>
        [...fold(u,t,k*.36),.81+.23*sin(pi*u),u*11,t*33],false,k<0)
      m.tube(tone(silk,1.22),sequence(11,j => fold(j/10,1)),.57,6)
    })
  })
}

function hatBlock(root: Group, style: Style) {
  const { rise,edge } = blocks[style]
  const stock = style==='hat' ? 'tar' : style==='topper' ? 'satin' : 'cloth'
  work(root,`${style} · brim, gores, lining and welts`,stock,m => {
    felt(m,style)
    if (stock==='satin') ribbon(m,style)
    if (style!=='topper') m.at([0,rise,0],[0,0,0],() => top(m,style))
  })
  work(root,`${style} · turned sweatband`,'hide',m => {
    sweatband(m,style)
    if (stock==='tar') ribbon(m,style)
  })
  if (style==='topper') {
    const crown = joint(root,'crown',0,rise*.001)
    work(crown,'Topper · detachable tip and monogram',stock,m => top(m,style))
    mark(crown,'inside',0,0,0)
  } else mark(root,'inside',0,rise*.001,0)
  if (style==='hookHat') {
    work(root,'Cockade · wine grosgrain and folded rosette','satin',m => {
      ribbon(m,style)
      cockade(m)
    })
    work(root,'Cockade · headed pin and gilt braid','brass',m => {
      const { brim } = shape(style)
      for (const k of signs) {
        m.tube(brass,sequence(145,j => brim(tau*j/145,.926+.043*k,1.82)),1.37,7,0,true)
        m.tube(k>0 ? gold : brass,sequence(312,j => {
          const a = tau*j/312
          return brim(a,.926+.022*k*sin(39*a),2.26+.82*k*cos(39*a))
        }),1.12,7,0,true)
      }
      m.at(pin,turn,() => {
        m.bead(brass,[0,0,6],[10,10,6.63],22,10)
        radial(12,a => m.bead(gold,[8*sin(a),8*cos(a),10.41],1.63,10,6))
      })
    })
  }
  mark(root,'brim',0,0,edge*.001)
}

export const topper = (root: Group) => hatBlock(root,'topper')
export const hat = (root: Group) => hatBlock(root,'hat')
export const hookHat = (root: Group) => hatBlock(root,'hookHat')
