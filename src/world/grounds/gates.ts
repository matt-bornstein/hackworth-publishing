import type * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { leaf, rosette, shell } from '../../furniture/ornament'
import { front, oval, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { group, PI, random } from '../workshop'
import { cast, goldLeaf, grille, iron, lantern, mount, patina, scroll } from './forge'

type Gate = 'chateau' | 'colonial' | 'churchyard'
const { cos, sin } = Math
const mortar = paint('satin', 0x877f6d)

function gatepost(m: Workshop, stone: Paint, style: Gate) {
  // The column is built up in separate rusticated drums. The bed joints
  // are recessed, even on the two faces looking into the carriage opening.
  const trim = tone(stone, 1.24)
  const cap = (y: number, rows: XY[]) => m.mould(trim,[0,y,0],rows.map(([h,w]) =>
    [h, oval(w,w,.023,3)]))
  cap(0, [[-.044,.891],[.146,.891],[.164,.873],[.166,.805],[.199,.805],[.207,.778],
    [.223,.767],[.259,.728],[.276,.768],[.297,.772],[.318,.731]])
  m.block(mortar,[0,1.201,0],[.614,1.804,.614])
  for (let i=0; i<6; i++) {
    const w = .648 + .008*cos(i*2.7)
    m.block(tone(stone,1+.063*sin(i*1.7)),[0,.46+.288*i,0],[w,.283,w],.016)
  }
  cap(2.03, [[0,.671],[.026,.718],[.051,.734],[.071,.739],[.087,.707],[.146,.707],
    [.16,.789],[.18,.805],[.208,.815],[.231,.866],[.255,.88],[.309,.879],[.32,.858],
    [.333,.756],[.362,.712],[.396,.649],[.418,.646]])
  m.turn(iron, [0,2.448,0], [[0,.178],[.024,.178],[.031,.155],[.037,.12],[.064,.116]], 32)
  const edge = style==='churchyard' ? patina : goldLeaf
  radial(4, a => m.at([0,0,0],[0,a,0],() => {
    // The back and front carry the same relief; keep the ends clear of
    // the horizontal bars and wall returns.
    if (a===0 || a===PI) {
      m.at([0,1.43,.333],front,()=>{
        m.mould(iron,[0,0,0],[
          [-.037,oval(.378,.541,.176)],[.022,oval(.378,.541,.176)],[.038,oval(.333,.496,.154)],
        ])
        m.outline(edge,[0,.039,0],oval(.324,.481,.147,11),.008,8)
        m.outline(edge,[0,.039,0],oval(.297,.45,.134,11),.003,6)
      })
      if (style==='churchyard') {
        m.block(edge,[0,1.43,.386],[.043,.344,.031],.005)
        m.block(edge,[0,1.49,.386],[.223,.041,.031],.005)
      } else if (style==='colonial') {
        rosette(m,[0,1.448,.379],.117,edge)
      } else {
        shell(m,[0,1.356,.388],.182,edge)
      }
      for (const k of signs) {
        m.at([0,1.186,.343],[0,0,k*.28],()=>leaf(m,edge,[0,0,0],-.238,.036,k*.006))
        scroll(m,iron,[[k*.032,1.704],[k*.087,1.799],[k*.184,1.825],[k*.194,1.77],[k*.154,1.786]],
          .344,.019,.025,25)
      }
    }
    for(let i=-4;i<=4;i++) {
      const x=.079*i
      m.block(trim,[x,2.15,.366],[.043,.078,.068],.004)
    }
  }))
}

function lowWall(m: Workshop, length: number, stone: Paint) {
  const rand = random(61534)
  m.block(mortar,[0,.233,0],[length,.516,.324])
  const n = Math.round(length/.552)
  for (let row=0; row<3; row++) {
    let from = -length/2
    // Stretchers overlap the joint below them; keep the last cut against
    // the pier. A few millimetres of relief catch raking light on both sides.
    for (let i=0;i<n+(row%2);i++) {
      const to = i===n-1+row%2 ? length/2
        : ((i+1-(row%2)*.5)/n-.5)*length + .066*(rand()-.5)
      const finish = tone(stone,.74 + .28*rand())
      m.block(finish,[(to+from)/2,row*.168+.072,0],[to-from-.006,.16,.36+.024*rand()],.01)
      from=to
    }
  }
  for(let i=0;i<n;i++) {
    const x = ((i+.5)/n-.5)*length
    const cap = tone(stone,.96+.16*rand())
    m.mould(cap,[x,0,0],[
      [.482,oval(length/n-.012,.398,.008,2),.62],
      [.514,oval(length/n-.008,.441,.008,2),.79],
      [.533,oval(length/n-.008,.484,.008,2)],
      [.578,oval(length/n-.008,.484,.008,2)],
      [.598,oval(length/n-.015,.447,.008,2)],
      [.61,oval(length/n-.017,.317,.008,2)],
    ])
  }
  for (const y of [.706,1.455,1.762]) {
    m.block(iron,[0,y,0],[length,.047,.068],.005)
    for (const side of signs) {
      m.rod(iron,[-length/2,y+.018,side*.034],[length/2,y+.018,side*.034],.007,.007,10)
    }
  }
}

function upright(m: Workshop, accent: Paint) {
  // A square shaft with a forged half-turn between the two lower collars.
  const section = oval(.026,.033,.003,1)
  const twist = (y: number, a: number): [number,XY[]] => [y,section.map(([x,z]) =>
    [x*cos(a)+z*sin(a), z*cos(a)-x*sin(a)])]
  m.mould(iron,[0,0,0],[
    twist(.603,0), ...sequence(19, i => twist(.865+i*.023, PI*(.5-.5*cos(i*PI/18)))), twist(1.807,PI),
  ])
  for (const y of [.644,1.392,1.82]) {
    m.turn(iron,[0,y,0],[[-.039,.031],[-.029,.031],[-.021,.024],[.021,.024],[.029,.031],[.039,.031]],12)
    m.disc(accent,[0,y,0],.027,.018,16)
  }
  for (const y of [.706,1.455,1.762]) {
    m.block(iron,[0,y,0],[.047,.064,.077],.004)
    for (const k of signs) m.bead(accent,[0,y,k*.039],[.012,.012,.0068],8,4)
  }
}

function crest(m: Workshop, p: Paint, style: Gate) {
  m.turn(iron,[0,0,0],[[-.042,.019],[-.028,.033],[-.01,.035],[0,.024]],16)
  if (style === 'colonial') {
    m.flutes(p,[0,0,0],12,[[0,.025,0],[.016,.049,.003],[.051,.056,.007],[.08,.052,.005],[.116,.019,0]],.45)
    m.bead(p,[0,.12,0],.021,12,6)
    return
  }
  // Deep arrises on a four-sided lily bud. The folded leaves turn out
  // from its socket, showing a different silhouette end-on.
  const rings = [[0,.018],[.019,.026],[.043,.042],[.076,.036],[.122,.021],[.156,.004]]
  m.patch(p,24,rings.length-1,(u,_v,_i,j) => {
    const [y,r] = rings[j], a = tau*u
    const ridge = cos(4*a)
    const radius = r*(1+.26*ridge)
    return [radius*sin(a),y,radius*cos(a),.86+.14*ridge]
  },true)
  m.bead(p,[0,.155,0],.005,8,4)
  if (style !== 'churchyard') for(const k of signs) {
    scroll(m,p,[[0,.007],[k*.046,.039],[k*.068,.069],[k*.051,.08],[k*.048,.067]],0,.011,.016,16)
  }
}

function upperBand(m: Workshop, pitch: number, style: Gate, accent: Paint) {
  const r = pitch/2-.014
  const oval = sequence<P>(40,i=>{
    const a = tau*i/40, l = style==='churchyard' ? .836+.164*cos(4*a) : 1
    return [r*l*sin(a),.125*l*cos(a),0]
  })
  m.tube(iron,oval,.009,8,0,true)
  for (const k of signs) {
    m.block(accent,[k*r,0,0],[.025,.032,.034],.003)
    m.block(iron,[0,k*.121,0],[.029,.023,.034],.003)
  }
}

export function gates(s: Stage, x: number, z: number, yaw: number, entrance: number, wallLength: number) {
  const style: Gate = s.id==='cemetery' ? 'churchyard'
    : ['cars','vigil','watch'].includes(s.id) ? 'colonial' : 'chateau'
  const stone = paint('alabaster',style==='churchyard' ? 0xb8b7ab : style==='colonial' ? 0xf0e1c2 : 0xd3bfa2)
  const accent = style==='churchyard' ? patina : goldLeaf
  const boundary = group(s.fixed,x,0,z,yaw)
  const posts: T.Matrix4[] = [], wings: T.Matrix4[] = [], bars: T.Matrix4[] = []
  const tips: T.Matrix4[] = [], buds: T.Matrix4[] = [], band: T.Matrix4[] = [], panels: T.Matrix4[] = []
  const clear = wallLength-.65
  const count = 2*Math.round(clear/.36)
  const pitch = clear/count
  for (const k of signs) {
    const center = k*(entrance+wallLength)*.5
    wings.push(mount(center))
    for (const side of signs) {
      const u = center+side*wallLength*.5
      posts.push(mount(u))
      s.block(x+u*cos(yaw),z-u*sin(yaw),.891,.891)
      lantern(boundary,u,2.8,0,s.late || s.light==='dusk')
    }
    for (let i=0;i<count;i++) {
      const u = (i+.5)/count
      const at = center + clear*(u-.5)
      const rise = .208*cos(u*PI)**6
      const finish = i%3 ? tips : buds
      bars.push(mount(at))
      finish.push(mount(at,1.915+rise))
      if (i<count-1) band.push(mount(at+pitch/2,1.608))
      if (i%2 && i<count-1) panels.push(mount(at,.706+.375))
    }
    if (Math.abs(yaw)<.01) s.block(x+center,z,wallLength+.64,.669)
    else s.block(x,z+center,.669,wallLength+.64)
  }
  cast(boundary,'Rusticated piers and bronze cartouches',posts,m=>gatepost(m,stone,style))
  cast(boundary,'Ashlar plinth and rolled rails',wings,m=>{
    lowWall(m,clear+.04,stone)
    for (let i=0;i<count;i++) {
      const u = (i+.5)/count
      const rise = .208*cos(u*PI)**6
      m.block(iron,[clear*(u-.5),1.85+rise/2,0],[.024,.119+rise,.03],.003)
    }
  })
  cast(boundary,'Twisted pickets and riveted ties',bars,m=>upright(m,accent))
  cast(boundary,'Forged lily buds',tips,m=>crest(m,iron,style))
  cast(boundary,'Burnished finials',buds,m=>crest(m,accent,style))
  cast(boundary,'Pierced eyelets',band,m=>upperBand(m,pitch,style,accent))
  cast(boundary,'Folded lyre scrolls',panels,m=>grille(m,2*pitch,.701))
}
