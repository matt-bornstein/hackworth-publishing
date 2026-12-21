import { CatmullRomCurve3, Vector3, type Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { front, mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import {
  brass, bronze, centre, clamp, gold, ink, inkBlue, ivory, joint, mark, silver, work,
} from './bench'

const { abs, cos, exp, max, round, sin, sqrt } = Math

// III:54 and VI:42. Both sides have work on them: the little button
// keeps its pierced shank when it is strung as a pendant.
function nut(m: Workshop) {
  m.turn(brass,centre,[[-18,0],[-17.83,1.07],[-17,1.53],[-15.87,1.82],[-15,3.43],
    [-14.81,4.58],[-13.2,6.9],[-11.15,8.88],[-8.5,10.61],[-5,11.65],[0,12],
    [4,11.84],[7,11.41],[8,10.13]],72)
  radial(16, a => {
    const latitudes = [[-14.3,5.21],[-13.2,6.9],[-11.15,8.88],[-8.5,10.61],[-5,11.65],[0,12],[5,11.69]]
    m.tube(gold,latitudes.map(([y,r]) => [r*sin(a+.18),y,r*cos(a+.18)]),[.04,.14,.08,.04],5)
  })
  // A cupule of overlapping, pointed scales; a dark edge curls under
  // the bright part of each scale where the next row covers it.
  const radius = (y: number) => 12.62 * sqrt(max(.009, 1-((y-5)/11)**2))
  m.patch(bronze,64,15,(u,v) => {
    const y = 4.8+11*v, r = radius(y)
    return [r*sin(tau*u),y,r*cos(tau*u),.72+v*.3,u*65,y]
  },true)
  m.hoop(gold,[0,5,0],12.24,.64,72,8)
  for (let j=0; j<5; j++) {
    const n = [21,20,18,15,11][j]
    radial(n,(a,i) => {
      m.patch(tone(i%3 ? brass : gold,.92+.12*sin(i*7+j)),8,6,(u,v) => {
        const f = 2*u-1
        const y = j*1.95+5.1 + .78*(1-v)*f*f + 2.76*v
        const angle = a+.15*j+(3.52/n)*f*(.67+.33*v)
        const belly = (1-f*f)*sin(pi*v**.62), r = radius(y)+.08+.72*belly
        return [r*sin(angle),y,r*cos(angle), .41+.44*v+.47*belly,u*3.2,v*2.5]
      })
    })
  }
  m.turn(gold,centre,[[15.2,4.6],[15.8,3.77],[16.22,2.28],[17.14,1.95],[17.58,1.67]],32)
  m.tube(brass,[[0,15.6,-1.1],[0,15,-5.6],[0,11,-9.2],[0,7,-13],[0,4,-13]],1.3,10,18)
  m.tube(gold, sequence(36,i => [0,17.85+3.39*cos(tau*i/36),-1.8+3.24*sin(tau*i/36)]),
    .84,10,0,true)
}

// Pass the long axis of each loop through the two neighbouring loops.
// Alternate their planes in a frame transported around the necklace.
function silk(m: Workshop) {
  const line = new CatmullRomCurve3([
    [0,21.7,-1.8],[21,50,-5],[45,104,-24],[54,128,-55],[41,136,-104],
    [0,134,-120],[-41,136,-104],[-54,128,-55],[-45,104,-24],[-21,50,-5],
  ].map(([x,y,z]) => new Vector3(x,y,z)), true)
  const n = 2*round(line.getLength()/8.54), length = line.getLength()/n
  const { normals, binormals, tangents } = line.computeFrenetFrames(n,true)
  for (let i=0; i<n; i++) {
    // The first link straddles the top wire of the button's upright
    // shank. Leave a little play there for the slope of the dress.
    const center = line.getPointAt(i/n), d = tangents[i], w = (i%2 ? normals : binormals)[i]
    m.tube(i%2 ? ink(0xe7c181) : ink(0xf9dea3), sequence(24,j => {
      const a = j*tau/24
      return center.clone().addScaledVector(d,.705*length*cos(a)).addScaledVector(w,(i ? 1.53 : 2.31)*sin(a)).toArray()
    }), .53, 8, 0, true, 1.82)
  }
}

export function acorn(root: Group) {
  work(root,'Acorn button · overlapping scales and shank','brass',nut)
  mark(root,'face',0,0,.012)
  const chain = joint(root,'chain')
  chain.visible = false
  work(chain,'Chain · buttonhole silk links','satin',silk)
  work(chain,'Chain · tiny barrel clasp','brass',m => m.at([0,134,-120],[0,0,pi/2],() => {
    m.turn(brass,centre,[[-5,1.6],[-4.5,2.66],[-.41,2.66],[0,2.28],[.41,2.66],[4.5,2.66],[5,1.6]],24)
    for (const s of signs) m.hoop(gold,[0,3*s,0],2.61,.36,28,6)
  }))
  mark(chain,'nape',0,.134,-.12)
}

export function needle(root: Group) {
  work(root,'Needle · drawn shank, bevelled eye','steel',m => {
    m.turn(silver,centre,[[-18.94,.64],[-18.40,.88],[-17,.8],[-15,.742],[15,.705],
      [26,.55],[34,.32],[37,.126],[38,0]],28)
    // A narrow lens of daylight through the swaged end.
    const rim = sequence<P>(48,i => {
      const a = tau*i/48
      return [1.23*sin(a), -22+3.83*cos(a),0]
    })
    m.tube(silver, rim,.58,10,0,true)
    for (const side of signs) m.tube(ink(0xf7f1d9),sequence(28,i => {
      const a = tau*i/28
      return [1.03*sin(a),-22+3.64*cos(a),side*.53]
    }),.13,6,0,true)
  })
  mark(root,'eye',0,-.022,0)
  mark(root,'tip',0,.038,0)
}

// A dimple is cut into the wall, not a sphere added to it. Alternate
// rows are offset by half a tooth. The struck end has a separate punch.
export function thimble(root: Group) {
  work(root,'Thimble · chased silver, hollow finger stall','steel',m => {
    m.turn(silver,centre,[[12.72,0],[12.55,5.36],[12.13,6.2],[11.28,6.6],[-9.74,9.49],
      [-10.72,9.5],[-11,10.26],[-10.72,10.87],[-10.3,11.15],[-9.46,11.14],
      [-8.81,10.39],[-4.2,9.76],[-3.58,9.92],[-3,9.64]],80,1,false)
    const distance = (a: number) => a-round(a)
    const punch = (x: number,y: number) => max(0,1-(x*x+y*y)*5.2)**1.25
    m.patch(silver,192,68,(u,v) => {
      const a = u*tau, phase = 8*v, y = -3+14.76*v
      const cut = punch(distance(u*24+.5*round(phase)),distance(phase))
      const r = 9.64-1.91*v-.48*cut*sin(pi*v**.71)**.17
      return [r*sin(a),y,r*cos(a),1-.63*cut,55*u,y]
    },true)
    m.turn(silver,centre,[[11.76,7.73],[12.57,7.42],[13.54,6.78],[14,5.96]],96,1,false)
    m.patch(silver,96,28,(u,v) => {
      const a = u*tau, r = (1-v)*5.96, x = r*sin(a), z = r*cos(a)
      const cut = punch(distance(x/1.75+.5*round(z/1.71)),distance(z/1.71))
      return [x,14-.43*cut*clamp(v*12),z,1-.54*cut,x,z]
    },true)
    for (const [y,r] of [[-9.2,10.96],[-4,10.09]]) m.hoop(gold,[0,y,0],r,.36,80,8)
    m.tube(gold,sequence(160,i => {
      const a = i*tau/160, y = -6.6+1.39*sin(14*a), r = 10.53-.174*sin(14*a)
      return [r*sin(a),y,r*cos(a)]
    }),.24,6,0,true)
  })
  work(root,'Thimble · forget-me-not enamel','enamel',m => {
    m.turn(inkBlue,centre,[[-8.9,10.83],[-8.4,10.87],[-4.57,10.14],[-4.2,9.97]],72,1,false)
    radial(14, a => m.at([10.52*sin(a),-6.46,10.52*cos(a)],[0,a,0],() => {
      radial(5,b => m.bead(ivory,[.6*sin(b),.6*cos(b),.12],[.31,.35,.18],7))
      m.bead(gold,[0,0,.18],.33)
    }))
  })
}

// A shell comb from Marooners’ Rock. Narrow at one end for the last
// tangles, wide at the other; each tooth tapers in both planes.
export function comb(root: Group) {
  work(root,'Comb · carved nacre teeth and double wave','pearl',m => {
    const pink = ink(0xf3d9ca), pearl = ink(0xe3ede0)
    m.block(pearl,[0,0,0],[160,13,5.5],2.1,4)
    for (let i=0; i<35; i++) {
      const fine = i>=14, x = fine ? 4+(i-14)*3.59 : -76+i*5.68
      const tip = -46+6*(x/79)**4, r = fine ? 1.38 : 2.09
      m.turn(tone(i%3 ? pearl : pink,.9+.1*cos(i)),[x,0,0],[
        [tip,0],[tip+.54,.48],[tip+3,.79],[tip+8,r*.78],[-9,r],[-5,r*1.11],[-3,r],
      ],14,1.13)
    }
    // Pierced crest; the smaller curl doubles back through the big one.
    for (const side of signs) for (let j=0; j<3; j++) {
      const x = j*24, h = 1-j*.18
      m.tube(pearl,sequence(37,i => {
        const a = 1.46*pi*i/36
        return [side*(x+13+12*cos(a)),5+17*h*sin(a)+i*.55*h,1.04*sin(2*a)]
      }),[3.3,2.52,2.01,1.24,.41],9)
      m.tube(pink,[[side*(x+5),4,0],[side*(x+7),12*h,0],[side*(x+14),15*h,1],
        [side*(x+19),12*h,0],[side*(x+17),8*h,0]],[2.51,1.98,1.02,.65],9,18)
      m.bead(pink,[side*(x+16),8.9*h,0],1.72,14,7)
    }
  })
  work(root,'Comb · enamelled foam','enamel',m => {
    for (let i=-18; i<=18; i++) {
      const x = i*4, y = 1.55*sin(.15*x)
      m.bead(i%5 ? ink(0x38797d) : ivory,[x,y,2.7],[1.57,1.57,.96],12,7)
    }
  })
}

// A Spanish piece of eight for the coin toss and the cache under the
// stave. Worn, off-centre dies: ship under sail, crowned quartered shield.
export function coin(root: Group) {
  work(root,'Pieces of eight · dies, ropes, milled edge','steel',m => {
    m.at(centre,front,() => {
      m.turn(silver,centre,[[-1.36,18.64],[-1.62,19.38],[-1.52,19.77],[-1.16,19.94],
        [1.16,19.94],[1.52,19.77],[1.62,19.38],[1.36,18.64]],112)
      radial(119,(a,i) => {
        const r = 19.93-.19*exp(-((i-12)**2)*.07)
        m.rod(ink(0x888585),[r*sin(a),-1.11,r*cos(a)],[r*sin(a+.017),1.11,r*cos(a+.017)],.18,.13,5)
      })
      for (const side of signs) {
        radial(57,a => m.bead(silver,[18.16*sin(a),1.4*side,18.16*cos(a)],.53,8,4))
        for (const s of signs) m.tube(silver,sequence(224,j => {
          const a = tau*j/224, r = 16.86+.23*s*sin(29*a)
          return [r*sin(a),side*(1.41+.2*s*cos(29*a)),r*cos(a)]
        }),.27,5,0,true)
      }
    })
    for (const side of signs) m.at([side*.46,.32,side*1.31],[0,side<0 ? pi : 0,0],() => {
      if (side>0) {
        m.tube(silver,[[-12,-2,0],[-8,-6,0],[8,-6,0],[13,-2,0]],[.52,1.6,1.5,.54],10,22)
        for (const x of [-6,0,6]) {
          const h = x ? 8 : 12
          m.rod(silver,[x,-6,0],[x,h,0],.44,.32,7)
          m.rod(silver,[x-3,h-2,0],[x+3,h-2,0],.41,.32,7)
          m.patch(silver,9,10,(u,v) => [
            x+(u-.5)*(4.48+v),mix(-2,h-2,v)-.72*sin(pi*u),.14+.61*sin(pi*v)*sin(pi*u),
          ])
        }
        for (const y of [-9,-11]) m.tube(silver,sequence(32,i => {
          const x = i*.57-9
          return [x,y+sin(i*.68)*.48,0]
        }),.39)
      } else {
        m.tube(silver,[[-9,8,0],[-8,-4,0],[0,-9,0],[8,-4,0],[9,8,0]],.56,8,0,true)
        for (const k of signs) {
          m.rod(silver,[k*.65,-8,0],[k*.65,8,0],.42)
          m.rod(silver,[-8,k*.65+2,0],[8,k*.65+2,0],.42)
          m.bead(gold,[k*4.37,2+3.36*k,0],[1.87,2.01,.64],12,7)
        }
        m.tube(silver,[[-5,13,0],[-4,10,0],[-2,11,0],[0,13,0],[2,11,0],[4,10,0],[5,13,0]],.51)
        m.tube(silver,[[-6,-11,0],[-4,-14,0],[-2,-11,0]],.41)
        for (const x of [0,2.44,4.88]) m.rod(silver,[x,-11,0],[x,-14+.17*abs(x),0],.4)
      }
    })
  })
}
