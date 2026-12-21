import * as T from 'three'
import { brass, tone } from '../../../furniture/finishes'
import { garland, rosette, shell } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, half } from '../../../world/workshop'
import { arch, column, lobe, roof } from './masonry'
import { fresco } from './pigment'
import { candlelight, carve, chestnut, cornice, cotto, dye, face, frame, glass, indigo, istria, panel,
  piercing, plaster, rectangle, rim, rosso, station, stone, velvet, verde, zero } from './stonework'

const { cos,sin } = Math

// Two opposing ogees come to a point. Use the same contour for the
// aperture, the polychrome tracery and the reveal into the piano nobile.
function lancet(x: number): XY[] {
  const a = sequence<XY>(19,j=>{
    const t = j/18
    return [.59*(1-t*t*(2.05-1.05*t)),7.331+.827*(t+.13*sin(2*pi*t))]
  })
  return [[x-.59,5.59],[x+.59,5.59],...a.map<XY>(([u,y])=>[x+u,y]),
    ...a.slice(0,-1).reverse().map<XY>(([u,y])=>[x-u,y])]
}

function palaceLight(m: Workshop) {
  const tracery = lobe(0,8.634,.465)
  const holes = [lancet(-.751),lancet(.751),tracery]
  piercing(m,dye(plaster,0xe7b389),rectangle(0,7.567,4.2,4.989),-.327,0,holes)
  for (const h of holes) {
    rim(m,istria,h,[[-.02,-.16,.5],[-.02,.035],[-.008,.084],[.01,.084],[.02,.072],[.028,.036],[.058,.04]])
    rim(m,rosso,h,[[.055,-.01],[.058,.041],[.103,.042],[.117,.029],[.117,0]])
    rim(m,stone,h,[[.11,0],[.104,.043],[.123,.064],[.134,.055],[.142,-.004]])
    face(m,glass,-.182,h)
  }
  m.at([0,8.634,.039],front,()=>{
    m.hoop(istria,zero,.605,.025,56,8)
    m.hoop(brass,zero,.639,.012,56,6)
  })
  // Brick-coloured diamonds in the lime around the quatrefoil, interrupted
  // at the join to the nearby lancets, with roundels at the spandrel tips.
  for (const k of signs) {
    for (let row=0;row<4;row++) for (let j=0;j<6;j++) {
      const x = k*(.317*j+.126*(row%2)+.166), y = 8.275+row*.268
      if (Math.hypot(x,y-8.634)<.81 || (x<.97 && row===0)) continue
      panel(m,(j+row)%4?rosso:verde,[[x-.121,y],[x,y-.103],[x+.121,y],[x,y+.103]],.001,.011,.002)
    }
    const edge = k*1.803
    m.turn(istria,[edge,0,.022],[[5.181,.151],[5.343,.166],[5.434,.122],[5.505,.149],
      [5.56,.121],[8.038,.121],[8.116,.141],[8.143,.156],[8.219,.13]],22)
    rosette(m,[edge,8.303,.091],.126,stone)
    for (const r of [1.413,1.482]) {
      m.tube(istria,sequence(25,j=>[k*(r*cos(half*j/24)),7.314+1.963*sin(half*j/24),.054]),.022,7)
    }
  }
  // Reeded central mullion, picked out in green marble.
  m.turn(verde,[0,0,.059],[[5.565,.168],[5.693,.13],[5.758,.09],[7.206,.09],
    [7.266,.116],[7.29,.143],[7.354,.136]],24)
  shell(m,[0,7.341,.151],.162)
  m.block(istria,[0,5.459,.037],[4.2,.205,.32],.011)
  cornice(m,stone,4.19,9.616,0,.326)
  garland(m,[0,9.764,.037],2.83,stone)
}

function room(m: Workshop,lit: boolean) {
  const wash = lit?candlelight:dye(candlelight,0x5f7784)
  m.patch(wash,12,7,(u,v)=>{
    const shine = lit ? .33+.42*sin(v*pi)*sin(2*pi*u)**2 : .25+.17*v
    return [3.336*(u-.5),5.1+4.4*v,-.769,shine]
  })
  for (const k of signs) {
    const x = .751*k
    for (let j=0;j<4;j++) m.block(chestnut,[x,5.592+j*.574,-.224],[1.21,.043,.055],.004)
    m.block(chestnut,[x,6.868,-.22],[.041,2.568,.061],.004)
    for (const side of signs) {
      m.patch(lit?velvet:indigo,22,9,(u,v)=>{
        const fold = sin(u*5*pi+.28*v)
        return [x+side*(.65-u*(.361-.236*sin(v*1.34*pi))),5.574+2.68*v,
          -.421+.043*fold,.91+.089*fold,u,v*3]
      })
      m.tube(brass,[[x+side*.721,6.642,-.396],[x+side*.526,6.552,-.352],[x+side*.475,6.611,-.45]],.009)
    }
  }
  radial(8,a=>m.rod(brass,[0,8.634,-.191],[.472*sin(a),8.634+.472*cos(a),-.191],.011))
}

function balcony(m: Workshop) {
  m.block(istria,[0,5.448,.396],[3.345,.216,1.041],.022)
  m.block(rosso,[0,5.447,.91],[3.284,.091,.063],.013)
  for (const x of [-1.312,0,1.312]) {
    m.at([x,5.343,0],[0,-half,0],()=>{
      panel(m,stone,[[.047,-.517],[.099,-.509],[.146,-.401],[.263,-.257],[.461,-.174],
        [.639,-.154],[.708,-.102],[.744,-.006],[.047,-.006]],-.127,.127)
      for (const k of signs) {
        m.tube(istria,[[.114,-.404,k*.133],[.175,-.256,k*.133],[.421,-.104,k*.133],[.581,-.099,k*.133]],
          [.024,.038,.022,.011],6,14)
      }
    })
  }
  for (const x of [-1.52,0,1.52]) {
    m.block(istria,[x,5.939,.783],[.156,.773,.166],.013)
    m.block(verde,[x,5.99,.87],[.095,.542,.026],.008)
    m.turn(istria,[x,6.326,.783],[[0,.119],[.082,.108],[.118,.053],[.13,.045]],18)
    m.bead(rosso,[x,6.514,.783],.089,18,9)
  }
  for (const k of signs) {
    for (const [x,z,span,yaw] of [[.76*k,.784,1.392,0],[1.52*k,.367,.762,half]]) {
      m.at([x,0,z],[0,yaw,0],()=>{
        m.block(stone,[0,5.621,0],[span,.136,.104],.01)
        m.block(istria,[0,6.277,0],[span,.13,.184],.015)
        const holes = sequence(Math.round(span/.687),i=>lobe(span>.8 ? .341*(i*2-1) : 0,5.95,.223))
        piercing(m,stone,rectangle(0,5.95,span,.542),-.049,.049,holes)
        for (const opening of holes) {
          rim(m,rosso,opening,[[0,.049],[.017,.064],[.021,.064],[.034,.043]])
        }
      })
    }
  }
}

function edge(m: Workshop) {
  // The narrow ends are seen side-on from both bridge crowns.
  const panelPath = rectangle(0,7.548,4.35,5.022)
  const quatrefoil = lobe(0,7.765,.81)
  piercing(m,dye(plaster,0xbb7157),panelPath,-.23,0,[quatrefoil])
  rim(m,stone,quatrefoil,[[0,-.19],[0,.109],[.02,.131],[.125,.128],[.167,0]])
  face(m,tone(candlelight,.37),-.261,quatrefoil)
  radial(12,a=>m.rod(brass,[0,7.765,-.166],[sin(a)*.89,7.765+cos(a)*.89,-.166],.015))
  cornice(m,istria,4.34,9.651,0,.313)
  for (const k of signs) {
    for (let i=0;i<17;i++) {
      m.block(i%2?istria:rosso,[k*1.994,5.202+i*.288,.019],[.311,.28,.195],.012)
    }
  }
}

/** Across the axis of the exit to Montresor's house. The paving continues
 * through all four arches and both lateral ends, with no wall at -Z. */
export function loggia(s: Stage) {
  const palace = station(s.fixed,'Loggia · the four hours of the port')
  const center = -11.95, frontZ = center+1.9, rearZ = center-1.9
  const piers = [-10.5,-6.3,-2.1,2.1,6.3], bays = [-8.4,-4.2,0,4.2]
  const col: T.Matrix4[] = [], portals: T.Matrix4[] = [], facade: T.Matrix4[] = []
  const lit: T.Matrix4[] = [], unlit: T.Matrix4[] = []
  for (const [i,z] of [frontZ,rearZ].entries()) {
    for (const x of piers) {
      col.push(frame(x,0,z))
      s.block(x,z,.764,.764)
    }
    for (const [j,x] of bays.entries()) {
      const pos = frame(x,0,z+(i?-.274:.274),i?pi:0)
      portals.push(frame(x,0,z))
      facade.push(pos)
      if ((i+j)%3) lit.push(pos)
      else unlit.push(pos)
    }
  }
  carve(palace,'Arcade · fluted shafts and salt-stained capitals',column,col)
  carve(palace,'Arcade · alternating keys',m=>arch(m,4.2,1.825),portals)
  carve(palace,'Arcade · transverse arches',m=>arch(m,3.8,1.56),[-10.5,6.3].map(x=>frame(x,0,center,half)))
  carve(palace,'Palazzo · marble bifore',palaceLight,facade)
  carve(palace,'Palazzo · lit upper rooms',m=>room(m,true),lit)
  carve(palace,'Palazzo · shuttered upper rooms',m=>room(m,false),unlit)
  carve(palace,'Palazzo · pierced parapets',balcony,facade)
  carve(palace,'Palazzo · west and east rosettes',edge,signs.map(k=>frame(-2.1+8.401*k,0,center,k*half)))
  carve(palace,'Loggia · soffits, fascia and marble rails',m=>{
    m.block(cotto,[-2.1,4.958,center],[16.81,.43,4.287],.019)
    for (const x of piers) {
      m.block(tone(stone,.77),[x,3.829,center],[.566,1.893,3.271],.008)
      m.block(verde,[x,2.889,center],[.616,.112,3.309],.011)
      for (const k of signs) m.rod(brass,[x+.287*k,2.829,-13.574],[x+.287*k,2.829,-10.326],.016)
    }
    for (const k of signs) {
      m.at([-2.1,0,center+k*2.185],[0,k<0?pi:0,0],()=>{
        cornice(m,istria,17.38,5.209,0,.373)
        for (let j=0;j<56;j++) m.block(rosso,[-8.538+.31*j,4.89,.041],[.186,.096,.151],.013)
      })
    }
  })
  for (const [i,x] of bays.entries()) fresco(palace,x,i)
  roof(group(palace,-2.1,0,frontZ+.274),17.01,10.081,4.348,19)
}
