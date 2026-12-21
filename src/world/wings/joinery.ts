import type { Group } from 'three'
import { brass, bronze, gilt, rosewood, satinwood, tone } from '../../furniture/finishes'
import { leaf, rosette } from '../../furniture/ornament'
import { front, oval, pi, ring, sequence, signs, type P, type Workshop } from '../../furniture/workshop'
import { levels } from '../botany/growth'
import { panel, panelling } from '../interiors/joinery'
import { bond } from '../interiors/masonry'
import { castings, run, type Mount } from '../interiors/relief'
import type { Scheme } from '../interiors/schemes'
import { craft, darkWood, flat, moulding } from '../interiors/studio'
import { leaded } from '../interiors/windows'
import type { Stage } from '../stage'
import { box, group, half, plane } from '../workshop'
import { frieze } from './finishes'
import { reveal, type Opening } from './plan'

const { cos, sin, abs } = Math

// The centre of the wall is the datum. A negative return on an inward-
// facing piece of joinery is confined to its own half of the reveal.
export function lining(g: Group, q: Scheme, w: number) {
  if (w < .06) return
  const h = q.plain ? 1.147 : q.dark ? 1.26 : .94
  frieze(g,q,w)
  craft(g, 'Wing · dado, sunken panels and sprung crown', m => {
    m.block(q.panel, [0,h/2,.019], [w,h,.038])
    for (const y of [.107,h-.079,q.height-.239]) {
      run(m,q.trim,[0,y,.034],w,[[-.079,0,.52],[-.068,.042,.69],[-.053,.049,.88],
        [-.041,.046,.62],[-.036,.054,.82],[.018,.059,.94],[.024,.044,.52],[.054,.058,1],
        [.067,.084,.9],[.079,.084,.93],[.082,0,.45]])
      m.block(q.plain ? q.shadow : q.metal,[0,y+.043,.085],[w,.009,.013])
    }
    if (w < .37) return
    const panels = Math.max(1,Math.round(w/(q.plain ? .49 : .997)))
    for (let j = 0; j < panels; j++) {
      const x = w*((j+.5)/panels-.5), a = w/panels-.124
      if (q.plain) {
        m.block(q.shadow,[x,.54,.041],[.021,.881,.006])
        for (const k of signs) m.rod(q.trim,[x+k*.013,.154,.046],[x+k*.013,h-.113,.046],.006)
      } else panel(m,q.panel,q.trim,[x,h/2+.008,.04],a,h-.421,.041,q.gilded ? q.metal : undefined)
    }
  })
}

type Face = 'room' | 'wing' | 'bare'
function dress(g: Group, q: Scheme, width: number, face: Face) {
  if (face === 'bare') return
  if (face === 'wing') return lining(g,q,width)
  if (q.style === 'cellar') bond(g,'cellar',[0,.934,0],width,q.height-.967)
  if (q.style === 'worn') bond(g,'limewash',[0,0,0],width,q.height)
  else craft(g, 'Side wall', m => panelling(m,g,q,width,false))
}

// Relief on both faces, the underside of the head, and the full thickness
// of both jambs. The opening itself contains only a flush wear strip.
function portal(g: Group, q: Scheme, w: number) {
  const rich = q.gilded || q.dark
  const low = q.style === 'gothic'
  const h = low ? 2.204 : q.plain ? 2.177 : rich ? 2.489 : 2.277
  const transom = low || q.plain ? 0 : Math.min(q.height-h-.447, q.gilded ? .531 : .322)
  const top = h + transom
  g.name = 'Through doorway'
  box(g,q.wall,w,q.height-top,reveal,0,(q.height+top)/2,0)
  if (transom) plane(g,leaded(),w,transom,0,h+transom/2,0)
  const mounts: Mount[] = []
  craft(g, 'Through doorway', m => {
    m.block(q.shadow,[0,.001,0],[w,.009,.256],.003)
    for (const k of signs) m.block(brass,[0,.006,k*.099],[w,.003,.017])
    for (let i = -5; i <= 5; i++) m.face(q.plain ? satinwood : brass, [i*w/12,.006,0], ring(.036,4,.052))
    for (const k of signs) {
      const a = k*(w/2-.019)
      m.block(q.trim,[a,top/2,0],[.046,top,.224],.007)
      m.block(q.shadow,[a-k*.022,top/2,0],[.012,top,.098])
      for (const d of signs) m.rod(q.metal,[a-k*.029,.024,d*.067],[a-k*.029,top,d*.067],.006)
      m.at([0,0,k*reveal/2],[0,k>0 ? 0 : pi,0],() => {
        const overhang = w+.469
        for (const edge of signs) {
          const x = edge*(w/2+.072)
          m.block(q.trim,[x,top/2,.039],[.199,top,.165],.009)
          m.block(q.trim,[x,.149,.064],[.244,.29,.188],.014)
          for (const y of [.286, h-.116]) {
            m.block(q.trim,[x,y,.071],[.219,.088,.179],.007)
            m.block(q.metal,[x,y+.018,.162],[.213,.011,.009])
          }
          for (let j = -3; j <= 3; j++) {
            const u = x+j*.023
            // Round reeds separated by a narrow open channel.
            m.rod(j%3 ? q.trim : q.metal, [u,.321,.123], [u,h-.141,.123], j%3 ? .009 : .005, undefined, 10)
          }
          if (rich) mounts.push({at:[x,h-.026,k*.224],yaw:k>0 ? 0 : pi})
        }
        m.block(q.trim,[0,top+.013,.039],[overhang,.115,.172],.011)
        run(m,q.trim,[0,top+.041,.046],overhang+.073,[[0,0,.46],[.014,.079,.72],[.027,.092,.97],
          [.039,.091,.61],[.05,.084,.7],[.073,.113,.99],[.083,.139,.78],[.102,.151,.97],[.107,0,.47]])
        if (transom) {
          const halfW = w/2
          moulding(m,q.trim,[0,h+transom/2,-.057],w-.072,transom-.068,.067,true)
          for (let i = -6; i <= 6; i++) {
            const t = i/6
            m.rod(q.metal,[.1*t,h,-.06],[t*halfW,top,-.06],.009)
          }
          for (const r of [.39,.89]) m.tube(q.trim,sequence<P>(29,i => {
            const t = i*pi/28
            return [halfW*r*cos(t),h+transom*r*sin(t),-.041]
          }),.013,7)
        }
      })
    }
    m.block(q.trim,[0,h-.019,0],[w,.08,.274],.008)
    if (rich) for (let j = -2; j <= 2; j++)
      m.at([j*w/5,h-.059,0],[half,0,0],()=>moulding(m,q.metal,[0,0,0],w/5-.081,.129,.012,true))
  })
  if (mounts.length) {
    const [near] = levels(g,0,0,8)
    castings(near,'Architrave paterae',mounts,m => {
      m.at([0,0,0],front,()=>m.disc(bronze,[0,0,0],.084,.024,22))
      rosette(m,[0,0,.014],.072,gilt)
      for (const k of signs) m.at([0,-.053,0],[0,0,pi+k*.296],()=>leaf(m,q.trim,[0,0,0],.137,.024))
    })
  }
}

/** x,z,yaw describe the wall centre and its inward normal; the centres of
 * openings are measured along the local x axis. One interval list drives
 * the structural wall, finish on BOTH faces, baseboards and collision. */
export function partition(
  s: Stage, q: Scheme, x: number, z: number, yaw: number, length: number, doors: Opening[],
  face: Face = 'wing', reverse: Face = 'wing',
) {
  const wall = group(s.fixed,x,0,z,yaw)
  let u = -length/2
  const solid = (end: number) => {
    const w = end-u, at = (end+u)/2
    if (w <= 0) return
    const g = group(wall,at)
    box(g,q.wall,w,q.height,reveal,0,q.height/2,0)
    dress(group(g,0,0,reveal/2),q,w,face)
    dress(group(g,0,0,-reveal/2,pi),q,w,reverse)
    const dx = cos(yaw), dz = -sin(yaw)
    // Include the projection of the skirting and fluted casings.
    s.block(x+dx*at,z+dz*at,(w+.096)*abs(dx)+.522*abs(dz),(w+.096)*abs(dz)+.522*abs(dx))
  }
  for (const { center, width } of doors) {
    solid(center-width/2)
    portal(group(wall,center),q,width)
    u = center+width/2
  }
  solid(length/2)
  return group(wall,0,0,reveal/2)
}

/** Panelled backs to the widening of the hall. The curved brackets have
 * a central bronze line and exposed end grain below the projecting shelf. */
export function bracket(m: Workshop, q: Scheme, x: number) {
  const h = q.height
  m.block(q.trim,[x,h-.174,.111],[.244,.312,.281],.013)
  const line: P[] = [[x,h-.742,.039],[x,h-.685,.162],[x,h-.511,.164],
    [x,h-.474,.143],[x,h-.415,.229],[x,h-.352,.292],[x,h-.276,.279]]
  m.tube(q.plain ? darkWood : q.trim,line,[.063,.102,.076,.087,.106,.078],10,31)
  for (const k of signs) m.tube(q.metal,line.map(([u,v,d]) => [u+k*.057,v-.016,d+.062]),.008,6,31)
  m.at([x,h-.718,.098],front,()=>m.mould(q.wood ? rosewood : flat(0xffe4c9),[0,0,0],[
    [0,oval(.202,.203,.026)],[.029,oval(.202,.203,.026)],[.057,oval(.174,.187,.019)],
  ]))
  rosette(m,[x,h-.723,.154],.06,tone(q.metal,.94))
}
