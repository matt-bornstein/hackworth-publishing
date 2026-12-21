import { brass, bronze } from '../../../furniture/finishes'
import { leaf } from '../../../furniture/ornament'
import { front, oval, pi, signs, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { rivet, rosette } from '../../../world/boroughs/relief'
import { scroll } from '../../../world/grounds/forge'
import { half } from '../../../world/workshop'
import { paving, wall } from './masonry'
import { barrel } from './vault'
import { iron, place, zero, type Yard } from './yard'

const { sin, cos } = Math

function standard(m: Detail, h: number) {
  const section = oval(.034,.043,.004,1)
  m.patch(iron,section.length,52,(_u,v,i)=>{
    const [x,z] = section[i%section.length], y = h*v
    const turn = pi*Math.max(0,Math.min(1,(v-.342)/.306))
    return [x*cos(turn)+z*sin(turn),y,z*cos(turn)-x*sin(turn),.82+.15*sin(y*41),x+z,y]
  },true)
  for (const k of signs) {
    const y = k>0 ? h-.281 : .283
    m.turn(bronze,[0,y,0],[[-.031,.021],[-.024,.03],[-.013,.028],[-.01,.023],
      [.01,.023],[.013,.028],[.024,.03],[.031,.021]],11)
    for (const j of signs) rivet(m,brass,[0,y+j*.147,.043],.011)
  }
}

// Fit the fanlight to the archivolt, including the sharp return where
// the hinge stile joins the lunette.
function fan(m: Detail, w: number, rise: number, bars: number) {
  const a = w/2-.31, b = rise-.31
  const ring = oval(.036,.041,.005,1)
  m.patch(iron,70,ring.length,(u,_v,_i,j)=>{
    const [s,z] = ring[j%ring.length], t = pi*(u-.5)
    return [(a-s)*sin(t),(b-s)*cos(t),.012+z,1,t*a,s+z]
  },false,true)
  for (let i=1;i<bars;i++) {
    const t = pi*(i/bars-.5), u = (a-.012)*sin(t), v = (b-.012)*cos(t)
    m.beam(iron,[u*.33,0,0],[u,v,0],.023,.037,.003)
    rivet(m,brass,[u,v,.023],.013)
    if (i%2===0 && v>.377) {
      m.at([u*.838,v*.772,.018],[0,0,-Math.atan2(.67*u,v)],()=>{
        leaf(m,bronze,zero,.124,.023)
        m.tube(brass,[[0,0,0],[0,.063,.016],[0,.123,0]],.0032,6)
      })
    }
  }
  m.at([0,.128,.019],front,()=>{
    m.turn(iron,zero,[[-.024,.152],[.013,.173],[.023,.167],[.026,.122]],36)
    m.hoop(brass,[0,.024,0],.145,.006,38)
  })
  rosette(m,bronze,[0,.128,.044],.129,11)
}

export function grille(yard: Yard, [x,y,z]: P, span: number, spring: number, rise: number, open = false) {
  const width = span-.682, n = 2*Math.round(width/.36), pitch = width/n
  const hinge = -width/2+.026
  // Under the river, one leaf is folded back against the pier. Rotate its
  // hardware, standards and collision plan about the same pintle.
  const frame = (u: number, v: number) => open && u<0
    ? place([x+hinge,y+v,z+u-hinge],-half) : place([x+u,y+v,z])
  for (let i=0;i<n;i++) {
    const a = ((i+.5)/n-.5)*width
    yard.stamp(`Twisted grille standards · ${spring}`,frame(a,0),m=>standard(m,spring))
    if (i===n/2 || i===0 || i===n-1) continue
    for (const k of signs) {
      yard.stamp('Wrought counter-scrolls',frame(a-pitch/2,k>0?spring-.28:.28),m=>{
        for (const j of signs) {
          scroll(m,iron,[[j*.046,-.122],[j*.029,-.063],[0,-.009],[-j*.047,.042],
            [-j*.046,.091],[-j*.022,.103],[0,.078],[-j*.018,.057]],j*.011,.013,.017,23)
        }
        rivet(m,brass,[0,-.009,.024],.012)
      })
    }
  }
  yard.piece('Ferramenta · the double leaves and the fan', [x,y,z],0,m=>{
    m.at([0,spring,0],zero,()=>fan(m,span,rise,n))
    m.block(iron,[0,spring+.016,0],[width,.042,.06],.004)
    for (const k of signs) m.at(open && k<0 ? [hinge,0,-hinge] : zero,[0,open && k<0?-half:0,0],()=>{
      for (const t of [0,.5]) {
        const u = k*(.027+t*(width-.106))
        m.block(iron,[u,spring/2,0],[.046,spring,.086],.005)
        for (const j of signs) {
          const v = j>0 ? spring-.27 : .27
          m.block(bronze,[u,v,0],[.071,.079,.113],.006)
          rivet(m,brass,[u,v,.056],.016)
          if (t) {
            m.block(iron,[u+.035*k,v,-.025],[.12,.13,.041],.006)
            m.turn(iron,[u+.019*k,v,.032],[[-.116,.028],[-.098,.037],[-.091,.031],
              [-.035,.031],[-.027,.04],[.034,.04],[.039,.03],[.117,.028]],17)
          }
        }
      }
      for (const h of [.137,.43,spring-.428,spring-.134,spring-.025]) {
        for (const j of signs) m.block(iron,[width*.252*k,h,j*.032],[width*.485,.038,.018],.003)
      }
      // Hammered hasp, handle loose in a through-eye.
      m.at([k*.09,1.133,0],front,()=>{
        m.mould(iron,zero,[[-.042,oval(.173,.273,.061)],[.041,oval(.173,.273,.061)],
          [.051,oval(.151,.253,.051)]])
        m.hoop(brass,[0,.055,0],.048,.006,32,7)
        m.turn(bronze,zero,[[.032,.023],[.067,.021],[.073,.029],[.087,.02]],18)
        m.hoop(bronze,[0,.083,.066],.066,.007,40,9)
      })
      for (const j of signs) rivet(m,brass,[.14*k,1.133+.103*j,.052],.012)
      m.at([.24*k,.706,.025],[0,0,-k*.52],()=>leaf(m,bronze,zero,.19,.041))
    })
    m.block(iron,[open?.196:0,1.01,.066],[.392,.052,.023],.004)
    rivet(m,brass,[.147,1.01,.077],.016)
  })
  yard.s.block(x+width/4,z,width/2,.205)
  if (open) yard.s.block(x+hinge,z+width/4,.205,width/2)
  else yard.s.block(x-width/4,z,width/2,.205)
}

/** A view between bars into another vaulted cellar, not a black card.
 * No floor outside the gate is included in the walkable bounds. */
export function beyond(yard: Yard, z: number, w: number, spring: number, rise: number) {
  const d = 3.62, back = z-d
  paving(yard,[0,0,z-d/2],w,d)
  wall(yard,[0,0,back],0,w,spring+rise)
  for (const k of signs) wall(yard,[w/2*k,0,z-d/2],-k*half,d,spring+.029,'brick')
  barrel(yard,[0,spring,z-d/2],w,d,rise,0)
  grille(yard,[0,0,z],w,spring,rise)
}
