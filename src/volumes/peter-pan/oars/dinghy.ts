import type { Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { front, mix, pi, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group } from '../../../world/workshop'
import {
  bolt, bottle, carve, clamp, heart, hemp, iron, oak, oxblood, pinchbeck, plank, rust,
  shroud, tar, verdigris, zero,
} from '../ship/yard'

const { sin, cos, max, min, abs, atan2 } = Math
const length = 2.166
const sheer = (t: number) => .485 + t * t * (.081 + .032*t)
const beam = (t: number) => .763 * (1 - .952 * max(t,0)**2.7 - .372 * max(-t,0)**2.2)
const benches = [-1.52, -.51, .52, 1.47]

// Offsets of a pulling boat, with a raked stem, deep midsection and a short
// run under its transom. g runs from the keel (-1) through the waterline
// to the rail (+1). The laps die away into the stem rabbet.
function skin(t: number, g: number, side: number, out = 0): P {
  const w = beam(t), r = pi/2 * min(0,g)
  const b = g < 0 ? .812*cos(r) : .812 + g*(.248 - .06*g)
  const x = w*b + min(1, w*3)*out
  const y = g < 0 ? (.279 - .128*t*t)*sin(r) : g*sheer(t)
  const z = t*length - (.154+.071*t)*t**5*(1-g)
  return [x*side,y,z]
}

function planking(m: Workshop) {
  // A hollow behind each land, eased edge, belly and sharp inner arris.
  // Fastening heads coincide with the inside ribs, not a uniform dot grid.
  const outer = [[0,0,.42],[.018,.006,.44],[.051,.014,.77],[.096,.015,1.12],
    [.29,.012,1],[.86,.003,.94],[1,0,.76]]
  const inner = [[0,-.016,.62],[.08,-.013,.94],[.94,-.019,1],[1,-.016,.73]]
  for (const s of signs) {
    for (let n=-4; n<6; ++n) {
      const colour = n<0 ? tar : n===0 ? oxblood : n===5 ? bottle : plank
      const bands = n<0 ? 4 : 6
      for (const lap of [outer,inner]) {
        const inside = lap === inner
        m.patch(tone(inside ? oak : colour, .88+.102*sin(37*n+1)), 64, lap.length-1, (u,_v,_i,j) => {
          const [rise,out,shade] = lap[j], g = (n+rise)/bands
          const [x,y,z] = skin(2*u-1,g,s,out*(n<0 ? cos(g*pi/2) : 1))
          const insideY = inside && g<0 ? y-.017*g : y
          return [x,insideY,z,shade,z+.6*n,y+.288*n]
        }, false, inside ? s<0 : s>0)
      }
    }
    for (const [height,offset,radius,finish] of [
      [1,0,.027,heart],[1,-.079,.015,oak],[.987,.018,.006,pinchbeck],
      [.823,.014,.011,tar],[.804,.015,.004,hemp],[.565,-.037,.022,heart],
    ] as const) {
      m.tube(finish,sequence<P>(77, i => skin(mix(-1,offset<0 ? .95 : 1,i/76),height,s,offset)),radius,12)
    }
    for(let k=-7;k<=7;++k) {
      const t = k*.123
      const path = sequence<P>(17, i => {
        const [x,y,z] = skin(t,mix(.047,.99,i/16),s,-.034)
        return [x - s*.15*(1-i/16)**6,y,z]
      })
      m.tube(heart,path,[.03,.019,.021],10)
      const [x,y,z] = skin(t,1,s,-.04)
      const yaw = atan2(s*(beam(t+.001)-beam(t-.001)),.002*length)
      m.at([x,y-.009,z],[0,yaw,0],()=>{
        m.block(oak,zero,[.075,.042,.055],.005)
        bolt(m,[0,.02,0],.0055,pinchbeck)
      })
      for (let n=0;n<6;n++) {
        const level = (n+.16)/6
        m.at(skin(t,level,s,.014),[0,yaw,-s*1.72],()=>{
          m.turn(rust,zero,[[-.004,.009,.42],[.002,.008],[.004,.005]],8)
        })
        if(n>0) m.at(skin(t,level,s,-.05),[0,yaw,s*pi/2],()=>{
          m.turn(pinchbeck,zero,[[-.005,.009],[.003,.009,.73],[.004,.005],[.007,.004]],7)
        })
      }
    }
    // Close the fore and aft frames. A second lining leaves the end grain
    // visible over the transom above the stern sheets.
    for (const inset of [0,.029]) {
      m.patch(inset ? heart : bottle, 12, 24, (u,v) => {
        const [x,y,z] = skin(s,2*v-1,1)
        return [(2*u-1)*x,y,z-s*inset,.7+.3*v,(2*u-1)*x,y]
      }, false, inset ? s>0 : s<0)
    }
    m.tube(heart,[skin(s,1,-1),skin(s,1,1)],.027,12)
  }
  const fore = sequence<P>(24, i => skin(1,2*i/23-1,0))
  m.tube(heart,sequence<P>(56, i => skin(2*i/55-1,-1,0)),.044,12)
  m.tube(heart,fore,.034,16)
  m.tube(pinchbeck,fore.map(([x,y,z]):P => [x,y,z+.029]),.006,10)
  // A swept gilt eye on each side of the nose, sightless in the dark.
  for (const s of signs) {
    const t=.843
    m.at(skin(t,.74,s,.015),[0,-.6*s,0],()=>{
      for (const k of signs) {
        const arc = sequence<P>(26,i=>[-s*.022*(2*i/25-1)**2,k*.044*sin(pi*i/25),.26*(i/25-.5)])
        m.tube(pinchbeck,arc,[.002,.006,.002],7)
      }
      m.bead(verdigris,zero,[.016,.036,.039],20,10)
      m.bead(tar,[s*.012,0,0],[.009,.027,.012],12,7)
    })
  }
}

function joinery(m: Workshop) {
  // Invert the half breadth of the waterline so each slat runs out into
  // the curved bow. Leave real narrow drainage slots between the boards.
  for (let i=-5;i<=5;i++) {
    const x = i*.097, gap = 1 - (abs(x)+.043)/(.763*.814)
    const run = min(.924,(gap/.952)**(1/2.7)), aft = min(.954,(gap/.372)**(1/2.2))
    const a = skin(-aft,0,1)[2], b = skin(run,0,1)[2]
    m.at([x,.028,(a+b)/2],[0,pi/2,0],()=>{
      m.block(tone(plank,.71+.12*cos(i*13)),zero,[b-a,.034,.092],.004)
      for (const k of signs) bolt(m,[k*((b-a)/2-.052),.017,.007],.005,iron)
    })
  }
  for (const z of benches) {
    const w = skin(z/length,.645,1,-.035)[0]
    m.block(oak,[0,.336,z],[2*w,.048,.234],.011,.025)
    for (const s of signs) {
      const x=s*(w-.078)
      m.block(heart,[x,.288,z],[.13,.058,.208],.011)
      m.tube(oak,[[x,.198,z],[x,.256,z],[x*.76,.302,z],[x*.54,.308,z]],.023,10,18)
      for (const k of signs) {
        bolt(m,[x,.359,z+.064*k],.009,pinchbeck)
        m.rod(tar,[x-.006,.366,z+.064*k],[x+.006,.366,z+.064*k],.001)
      }
      m.block(heart,[0,.358,z+s*.091],[2*w-.07,.005,.004])
    }
    // A sailmaker has kept score of something in the end of this thwart.
    if(z===-.51) for(let j=0;j<5;j++) {
      const x=-.442+j*.013
      m.rod(tar,[x,.3603,z-.038],[j===4?x-.079:x+.011,.3603,z+(j===4?.014:.038)],.0017,.0008,5)
    }
  }
  // Breasthook, painter eye, two quarter knees with a coiled painter.
  for (const s of signs) {
    m.tube(heart,[[s*.25,.472,-2.12],[s*.392,.474,-2.09],[s*.493,.477,-1.95]],.043,10,14)
    m.at([s*.36,.504,-2.092],zero,()=>bolt(m,zero,.012,iron))
    m.tube(oak,[[s*.21,.528,1.934],[s*.134,.536,1.934],[0,.556,2.026]],.041,10,12)
  }
  m.at([0,.593,2.032],front,()=>m.hoop(pinchbeck,zero,.039,.009,32,9))
  const turns = sequence<P>(339,i=>{
    const a = tau*5*i/338, r=.044+.109*i/338
    return [r*cos(a),.056+.0014*sin(2*a),-1.918+.81*r*sin(a)]
  })
  m.tube(hemp,turns,.0118,12,0,false,.065)
  m.tube(hemp,[turns.at(-1)!,[.231,.067,-1.876],[.264,.234,-2.072],[.319,.51,-2.11],
    [.34,.526,-2.072],[.329,.472,-2.038],[.297,.446,-2.105]],.011,12,73,false,.06)
  // Staved bilge scoop with two hoops, one stave grown into the handle.
  m.at([.327,.046,-1.169],[0,.54,0],()=>{
    for(let i=0;i<12;i++) {
      m.at(zero,[0,i*tau/12,0],()=>{
        m.at([0,.074,.082],[.1,0,0],()=>m.block(tone(heart,.77+.14*sin(4*i)),zero,[.045,.149,.01],.002))
        if(!i) m.tube(oak,[[0,.14,.089],[0,.209,.101],[0,.24,.168]],.018,14,14)
      })
    }
    m.disc(oak,[0,.012,0],.075,.011)
    for (const y of [.037,.114]) m.hoop(iron,[0,y,0],.082+.105*y,.006,36,8)
  })
}

// The sweep is drawn out along +X; the collar, grip sockets and blade are
// on a single rigid member. Only the fork below it turns without feathering.
function sweep(m: Workshop) {
  m.at(zero,[0,0,-pi/2],()=>{
    m.turn(oak,zero,[[-.968,.017],[-.962,.023],[-.945,.024],[-.931,.019],[-.598,.019],
      [-.568,.026],[-.542,.031],[-.17,.029],[.06,.026],[1.204,.022],[1.32,.018]],24)
    m.turn(shroud,zero,[[-.178,.029],[-.167,.04],[-.153,.042],[-.138,.035],
      [.113,.034],[.128,.038],[.139,.031]],20)
    for (const s of signs) {
      m.hoop(rust,[0,s<0?-.151:.124,0],.039,.0031,26,7)
      for(let j=0;j<14;j++) {
        const y=-.118+.016*j
        m.rod(hemp,[s*.008,y,.033],[-s*.008,y+.012,.034],.0013,.0013,5)
      }
    }
    m.tube(hemp,sequence<P>(149,i=>[.023*sin(tau*i/18),1.115+.049*i/148,.023*cos(tau*i/18)]),.0038,7)
  })
  // A hollow spoon with an asymmetric ridge and copper shoe; thickness
  // tapers to the edges, not a board on the end of a stick.
  const station = [[1.226,.018,.019],[1.335,.04,.021],[1.468,.074,.018],[1.731,.088,.013],
    [1.754,.089,.013],[1.859,.094,.01],[1.912,.092,.009],[1.924,.077,.008],[1.929,.01,.004]]
  for(let i=1;i<station.length;i++) {
    m.patch(i>6?rust:i>4?bottle:i===4?oxblood:plank,32,1,(u,_v,_k,j)=>{
      const [x,w,d]=station[i+j-1], a=tau*u, y=w*sin(a)
      const z=d*cos(a)*(.64+.36*cos(a)**8)+.012*sin(a)**2
      return [x,y,z,.92+.08*cos(a*4),x,y]
    },true,true)
  }
  m.bead(rust,[1.928,0,0],[.003,.014,.007])
}

function socket(root: Group, name: string, x: number, y=0, z=0) {
  const obj=group(root,x,y,z)
  obj.name=name
  return obj
}

function oar(root: Group, side: number, z: number) {
  const station=z-.323, x=side*(beam(station/length)-.012), height=sheer(station/length)+.116
  const label=side<0?'Stroke':'Bow'
  const pin=socket(root,`${label} · rowlock`,x,height,station)
  carve(root,'Rowlocks · bolted sockets',m=>{
    m.at([x,height-.108,station],zero,()=>{
      m.block(heart,zero,[.087,.072,.203],.012)
      m.block(iron,[0,.037,0],[.076,.012,.176],.003)
      for(const k of signs) bolt(m,[0,.044,.065*k],.008,pinchbeck)
      m.turn(verdigris,zero,[[.026,.029],[.046,.026],[.052,.022],[.058,.019]],22)
    })
  })
  carve(pin,`${label} · swivelling fork`,m=>{
    m.disc(pinchbeck,[0,-.057,0],.014,.048)
    m.tube(verdigris,[[0,.038,-.053],[0,-.017,-.046],[0,-.044,0],[0,-.017,.046],[0,.038,.053]],.01,12,34)
    for(const k of signs) m.bead(pinchbeck,[0,.038,k*.053],.012,14,6)
  })
  const loom=socket(pin,`${label} · muffled sweep`,0)
  carve(loom,'Sweeps · handsewn mufflers and shod spoons',sweep)
  const left=socket(loom,`${label} · left grip`,-.765-.117*side)
  const right=socket(loom,`${label} · right grip`,-.765+.117*side)
  const blade=socket(loom,`${label} · blade`,1.81)
  function pull(phase: number, strength: number) {
    const u = clamp(strength), drive=sin(phase)
    const angle = mix(-1.512,.334*cos(phase),u)
    const catchBlend = clamp(.5+2.8*drive)
    const dip = mix(.048,.214+.247*catchBlend,u)
    pin.rotation.y=(side<0 ? pi : 0) - side*angle
    loom.rotation.set((1-u*catchBlend)*1.47,0,-dip,'ZXY')
  }
  return {left,right,blade,pull}
}

/** Waterline at the origin. Drive the frame first, then the rowing hands. */
export function dinghy(s: Stage) {
  const root=socket(s.live,'Jolly Roger · pulling boat',0)
  carve(root,'Clinker · clinched planks and open scuppers',planking)
  carve(root,'Stern sheets · knees, thwarts and loose gear',joinery)
  const bow=socket(root,'Stem',0,.598,2.20), stern=socket(root,'Transom',0,.534,-2.19)
  const rail=socket(root,'Hook’s purchase',...skin(.09,1,-1))
  rail.position.y+=.024
  const oars=[oar(root,-1,benches[1]),oar(root,1,benches[2])]
  function row(phase: number,strength: number) {
    for (const o of oars) o.pull(phase,strength)
  }
  row(0,0)
  return {root, row, oars, bow, stern, rail}
}
