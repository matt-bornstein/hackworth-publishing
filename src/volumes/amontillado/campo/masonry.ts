import * as T from 'three'
import { brass, tone, type Paint } from '../../../furniture/finishes'
import { leaf, rosette, shell } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type Workshop, type XY } from '../../../furniture/workshop'
import { scroll } from '../../../world/grounds/forge'
import { random } from '../../../world/workshop'
import { carve, chestnut, copper, cornice, cotto, dye, frame, istria, panel, plaster, porphyry,
  rim, rosso, stone, verde, zero } from './stonework'

const { cos,sin } = Math

/** An engaged pair of sea-shell scrolls curls round each corner of the
 * abacus. The two ranks of acanthus alternate; they are separate carvings
 * with undercuts, not printed flecks on a cylinder. */
export function column(m: Workshop) {
  m.block(porphyry,[0,.07,0],[.763,.14,.763],.018)
  m.block(istria,[0,.181,0],[.729,.086,.729],.012)
  m.turn(stone,zero,[[.217,.333],[.24,.354],[.263,.35],[.303,.311],[.306,.274],
    [.331,.255],[.347,.27],[.364,.271],[.379,.245],[.397,.221]],56)
  m.flutes(stone,zero,24,[[.391,.223,.001],[.444,.227,.008],[.567,.226,.015],[1.311,.22,.019],
    [2.083,.197,.017],[2.292,.188,.016],[2.344,.193,.003],[2.371,.196,0]])
  m.turn(istria,zero,[[2.362,.203],[2.378,.225],[2.411,.218],[2.433,.193],
    [2.462,.201],[2.602,.218],[2.701,.241],[2.743,.289],[2.761,.311]],44)
  for (const y of [.377,2.401]) m.hoop(verde,[0,y,0],y<1 ? .256 : .217,.009,48,7)
  radial(12,a=>m.at(zero,[0,a,0],()=>{
    m.at([0,2.433,.192],[.37,0,0],()=>{
      leaf(m,stone,zero,.209,.066)
      for (const k of signs) leaf(m,istria,[0,.014,.003],.129,.027,.06*k)
    })
    m.at([0,2.523,.214],[.34,pi/12,0],()=>leaf(m,stone,zero,.215,.06))
  }))
  radial(4,a=>m.at(zero,[0,a,0],()=>{
    for (const k of signs) {
      scroll(m,stone,[[0,2.571],[.081*k,2.66],[.181*k,2.726],[.283*k,2.721],[.302*k,2.658],
        [.259*k,2.62],[.213*k,2.644],[.232*k,2.682],[.255*k,2.676]],.231,.047,.084,27)
    }
    rosette(m,[0,2.677,.258],.055,stone)
  }))
  m.block(istria,[0,2.769,0],[.688,.071,.688],.016)
  m.block(stone,[0,2.832,0],[.747,.082,.747],.014)
  m.block(rosso,[0,2.884,0],[.775,.031,.775],.006)
}

/** Cut the arch out of the full thickness of the spandrel first. The
 * dressed slips and alternating keys overhang it on both elevations. */
export function arch(m: Workshop, width: number, rise: number, deep=.54) {
  const r = width/2-.281, spring = 2.895
  const arc = (t: number,extra=0): XY => [(r+extra)*cos(pi*t),spring+(rise+extra)*sin(pi*t)]
  const intrados = sequence(41,i=>arc(i/40))
  const solid: XY[] = [[-width/2,spring],...intrados.slice().reverse(),[width/2,spring],
    [width/2,5.093],[-width/2,5.093]]
  panel(m,dye(plaster,0xcf805b),solid,-deep/2,deep/2,.003)
  for (const k of signs) {
    m.at([0,0,k*deep/2],[0,k<0?pi:0,0],()=>{
      for (let i=0;i<23;i++) {
        const a = (i+.045)/23, b = (i+.955)/23, key = i===11
        const outline = [arc(a,.049),arc(a,.233),arc((a+b)/2,.233),arc(b,.233),
          arc(b,.049),arc((a+b)/2,.049)]
        panel(m,i%2===0 || key ? istria : rosso,outline,-.009,key ? .172 : .08,.006)
      }
      rim(m,stone,intrados,[[-.021,-.011,.6],[-.022,.072],[-.011,.106],[.018,.107],
        [.029,.089],[.033,.072],[.048,.072],[.051,.008]],false)
      rim(m,istria,intrados,[[.226,.01],[.232,.066],[.26,.079],[.272,.071],[.279,.004]],false)
      m.at([0,spring+rise+.074,.171],front,()=>m.disc(verde,zero,.11,.038))
      shell(m,[0,spring+rise+.006,.201],.149,istria)
      for (const x of signs) {
        const relief = x*(r-.127)
        m.at([relief,4.497,.022],front,()=>{
          m.disc(istria,zero,.328,.056,32)
          m.disc(verde,[0,.026,0],.29,.033,32)
          m.hoop(brass,[0,.053,0],.264,.01,32)
        })
        rosette(m,[relief,4.497,.083],.22,stone)
      }
    })
  }
}

export function lobe(x: number, y: number, r: number, n=4) {
  return sequence<XY>(n*16,j=>{
    const a = tau*j/(n*16), radius = r*(.81+.19*cos(n*a))
    return [x+radius*cos(a),y+radius*sin(a)]
  })
}

// A skin of brick exposed by the loss of the coloured intonaco. Each
// damaged area uses its own bond, offset, fractures and irregular edges.
export function losses(m: Workshop, x: number, y: number, z: number, w: number, h: number, seed: number) {
  const rng = random(seed|0)
  const n = Math.max(2,Math.round(h/.091)), step = h/n
  const extent = sequence(n,j=>Math.sqrt(1-((j+.5)/n*2-1)**2)*w*(.28+.21*rng()))
  for (let j=0;j<n;j++) {
    const half = extent[j], lo = y+j*step
    m.block(dye(plaster,0xbfa682),[x,lo+step*.5,z+.001],[2*half,step,.005])
    let start = x-half
    for (let i=0;start<x+half;i++) {
      const end = Math.min(x+half,start+((j%2 && !i) ? .12 : .223)+.063*rng())
      const d = .005+.012*rng()
      if (end-start>.043) {
        const a = start+.009, b = end-.008, c = lo+.009, f = lo+step-.008
        panel(m,tone(cotto,.69+.44*rng()),[[a,c+.004],[b-.012,c],[b,c+.013],
          [b-.003,f-.004],[a+.019,f],[a,f-.01]],z+.002,z+d,.002)
      }
      start = end
    }
    for (let i=0;i<8;i++) {
      const u = x+(i%2?1:-1)*(half+rng()*.088)
      m.bead(tone(stone,.63+rng()*.69),[u,lo+step*rng(),z+.002],[.009+rng()*.026,.004+step*.19*rng(),.006],6,3)
    }
  }
  const tip: XY = [x+extent[n-1]*.53,y+h]
  for (let i=0;i<2;i++) {
    const [a,b] = tip
    m.tube(tone(porphyry,.31),sequence(14,j=>[a+j*(i ? .017 : -.025)+.044*rng(),b+.032*j,z+.002]),
      [.004,.002,.0009],4)
  }
}

function tile(m: Workshop) {
  // Curved coppi taper uphill and lap the tile below. Leave a visible
  // reddish inside and a much paler chipped lip along the eaves.
  for (const sign of signs) {
    m.patch(tone(cotto,sign>0?1:.47),9,2,(u,v)=>{
      const a = pi*(u-.5), r = .094-.023*v+sign*.006
      return [r*sin(a),r*cos(a),-.479*v,.81+.18*sin(u*pi),u*.28,.47*v]
    },false,sign<0)
  }
  m.patch(cotto,9,1,(u,v)=>{
    const a = pi*(u-.5), r = .088+.012*v
    return [r*sin(a),r*cos(a),0]
  })
}

function chimney(m: Workshop) {
  m.block(dye(plaster,0xc27454),[0,.431,0],[.614,1.298,.618],.019)
  m.block(stone,[0,1.074,0],[.684,.083,.698],.013)
  m.turn(cotto,zero,[[1.116,.32],[1.196,.331],[1.462,.443],[1.698,.467],[1.758,.482],
    [1.803,.463],[1.812,.386],[1.736,.369],[1.562,.327,.28]],12,1,false)
  m.disc(tone(porphyry,.1),[0,1.56,0],.329,.016,12)
  radial(12,a=>m.rod(stone,[.339*sin(a),1.209,.339*cos(a)],[.476*sin(a),1.739,.476*cos(a)],.02))
}

/** Local +Z is the public façade. The ridge sits over the middle of
 * the house. Both faces have roof pans; garden elevations get eaves too. */
export function roof(parent: T.Group, width: number, y: number, depth: number, seed: number) {
  const rand = random(seed*477)
  const cols = Math.ceil(width/.233), dx = width/cols
  const half = depth/2+.342, pitch = Math.atan(.388), run = half/Math.cos(pitch)
  const rows = Math.ceil(run/.416), places: T.Matrix4[] = []
  const consoles: T.Matrix4[] = []
  carve(parent,'Cornices · cyma reversa, rain channels and terra cotta',m=>{
    for (const k of signs) {
      const z = k>0?0:-depth
      m.at([0,y,z],[0,k<0?pi:0,0],()=>{
        cornice(m,stone,width+.034,.017,0,.333)
        m.rod(copper,[-width/2,.013,.315],[width/2,.013,.315],.047,.047,12)
        m.at([0,0,.342],[pitch,0,0],()=>{
          m.block(tone(cotto,.74),[0,.018,-run/2],[width,.101,run],.006)
        })
      })
      for (let j=0;j<rows;j++) for (let i=0;i<cols;i++) {
        const x = (i+.5)*dx-width/2
        const m = frame(x,y+.059+(j*half/rows)*.388+.008*rand(),z+k*(.357-j*half/rows),k<0?pi:0,pitch-.036)
        m.scale(new T.Vector3(dx/.228,.88+.18*rand(),run/rows/.41))
        places.push(m)
        if (j===0 && i%2===0) consoles.push(frame(x,y-.267,z,k<0?pi:0))
      }
    }
    for (const k of signs) {
      m.at([k*width/2,y,-depth*.5],[0,k*pi/2,0],()=>{
        panel(m,cotto,[[-half,-.034],[half,-.034],[0,.388*half]],-.073,.004)
      })
    }
    m.rod(cotto,[-width/2,y+.174+.388*half,-depth*.5],[width/2,y+.174+.388*half,-depth*.5],.112,.112,18)
  })
  carve(parent,'Terracotta · overlapping roof coppi',tile,places)
  carve(parent,'Carved eaves · separated consoles',m=>{
    m.block(chestnut,[0,-.046,.106],[.11,.124,.267],.01)
    m.at([0,0,-.01],[0,-pi/2,0],()=>{
      scroll(m,stone,[[0,-.213],[.095,-.169],[.144,-.122],[.23,-.122],[.239,-.181],[.195,-.169]],
        0,.037,.097,14)
    })
  },consoles)
  carve(parent,'Bell-mouthed Venetian chimney pots',chimney,
    sequence(Math.max(1,Math.round(width/7)),j=>frame((j%2?-1:1)*width*(.18+.17*rand()),y+.246,-depth*.27)))
}

/** Flat rustication, staggered between the returns at each corner. */
export function quoins(m: Workshop, width: number, h: number, p: Paint=stone) {
  const n = Math.ceil(h/.351)
  for (const k of signs) for (let i=0;i<n;i++) {
    const w = i%2 ? .192 : .305
    m.block(tone(p,.882+.089*sin(i*4.5)),[k*(width-w)/2,(i+.5)*h/n,-.009],[w-.006,h/n-.013,.145],.013)
  }
}
