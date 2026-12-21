import { paint, tone } from '../../../furniture/finishes'
import { front, mix, oval, pi, radial, sequence, signs, tau, type P, type XY } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { half, random } from '../../../world/workshop'
import { ash, bark, board, brass, bronze, clamp, flax, iron, joint, moving, nail,
  oak, string, whipping, zero, type Lodge } from './atelier'
import { cut, knot, root } from './bark'

const { cos, max, min, sin } = Math
const seats: P[] = [
  ...sequence(8,(i): P=>[-.975+.65*(i%4),.36,i<4?-.81:.81]),
  [-1.59,.36,0],[1.59,.36,0],
]

/** A depressed, softly irregular cap, with independent gills of two
 * lengths. A fallen piece of the veil still hangs round the stipe. */
function bolete(m: Detail, kind: number) {
  const rand = random(270+kind)
  const cap = paint('prism',[0xda693f,0xc14932,0xe3a04e,0xa73e2d][kind])
  const ivory = paint('prism',0xffdfa7)
  const amplitude = .09*kind+.14
  const radius = (a: number) => .20+.0032*sin(6*a-kind)+.0027*cos(3*a+kind)
  const height = (a: number,t: number) => .36-t*t*(.024+.017*t**4+.029*t**12)
    +.005*t**3*sin(a*4+kind)+.0016*sin(13*a)*t**9
  m.patch(cap,106,26,(u,t)=>{
    const a=tau*u, r=radius(a)*t, x=r*sin(a), z=r*cos(a)
    const bruise = sin(6*a+5*t+kind)*sin(11*t+a*3)
    const grain = .018*cos(84*a+kind)*t**7
    return [x,height(a,t)+grain*.019,z,.79+.33*t+amplitude*t*bruise+grain,x,-z]
  },true,true)
  m.patch(ivory,106,10,(u,t)=>{
    const a=u*tau,r=radius(a)-.135*(1-t)**2
    return [r*sin(a),height(a,1)-.048*(1-t)+.018*sin(t*pi*1.6),r*cos(a),
      .57+.47*t,u*tau*.2,t*.136]
  },true)
  // Curl the velvet skin over the pale underside, all the way round.
  m.patch(cap,106,6,(u,v)=>{
    const a=tau*u,r=radius(a)+(.0031+.0011*sin(43*a))*sin(pi*v)
    const y=height(a,1)+mix(.018*sin(pi*1.6),.018*cos(84*a+kind)*.019,v)
    return [r*sin(a),y,r*cos(a),.63+.49*v,u*tau*.2,.017*v]
  },true)
  radial(102,(a,i)=>{
    const short = i%2, r0 = short ? .124+.033*rand() : .058
    m.patch(tone(ivory,.71+.27*rand()),4,10,(u,v)=>{
      const r = mix(r0,radius(a)-.004,v), t = 1-Math.sqrt(max(0,(radius(a)-r)/.144))
      const phi = a+.014*sin(7*v+kind)+.031*(u-.5)
      const drop = (.013+.018*sin(u*pi))*sin(pi*(.11+.84*v))
      return [r*sin(phi),height(a,1)-.048*(1-t)+.018*sin(1.6*pi*t)-drop,r*cos(phi),
        .53+.36*sin(u*pi),r,u*.009]
    })
  })
  radial(49,(a)=>{
    const t = .49+.49*rand(), r=radius(a)*t, size=(.002+.008*rand())*t
    m.at([r*sin(a),height(a,t),r*cos(a)],[0,a,0],()=>{
      m.at(zero,[t**6*.94+.17,0,0],()=>{
        m.bead(tone(ivory,.76+.19*rand()),zero,[size,.0017,size*.7],9,4)
      })
    })
  })
  m.patch(ivory,60,22,(u,v)=>{
    const a = tau*u, r = .064+.036*(1-v)**4+.013*v**4+.004*sin(a*13+v*3)+.003*sin(a*21+kind)
    return [r*sin(a)+.014*sin(v*pi),.279*v-.014,r*cos(a),
      .46+.54*sin(v*pi*.96)+.087*cos(a*17+v*7),u*tau*.078,.279*v]
  },true)
  m.patch(flax,72,6,(u,v)=>{
    const a=tau*u, r=.06+.037*v+.007*sin(12*a)*v
    return [r*sin(a)+.01,.209-v*(.045+.01*cos(9*a)),r*cos(a),.69+.19*v+.14*cos(12*a),u*.52,v*.043]
  },true,true)
}

function neverTree(m: Detail) {
  const rng = random(711)
  root(m,[[0,-.11,0],[.006,.13,-.014],[.01,.274,0],[-.013,.42,.002],[0,.607,0]],
    [.229,.196,.137,.152,.139],7,bark,31)
  radial(7,(a,i)=>{
    const x = sin(a), z = cos(a)
    root(m,[[x*.1,.28,z*.1],[x*.159,.133,z*.139],[x*.223,.036,z*.228],
      [x*.326,-.044,z*.292]],[.032,.047,.041,.023],i,bark,13)
  })
  knot(m,[.052,.319,.111],.049,7)
  m.at([-.046,.43,-.128],[0,pi,0],()=>knot(m,zero,.033,6))
  // The fresh, pale lip is just below the underside of the door.
  m.turn(ash,zero,[[.582,.134,.66],[.596,.151,.84],[.609,.148]],60)
  cut(m,[0,.61,0],.15,4)
  for (let i=0;i<43;i++) {
    const a = tau*rng(), r = .138+.008*rng(), h = .583+.025*rng()
    m.at([r*sin(a),h,r*cos(a)],[0,a,0],()=>{
      m.beam(ash,zero,[.003,.004,.01],.001,.002)
    })
  }
}

// The door still has its hanging irons, key escutcheon, wedged repairs
// and an old scrape where a child tried to draw a ship with a nail.
function door(m: Detail) {
  const rng = random(710)
  for (let i=0;i<7;i++) {
    const z=(i-3)*.1514
    const p = tone(i===1 || i===5?ash:board,.72+.24*rng())
    m.block(p,[0,-.023,z],[2.62,.046,.15],.003,.009)
    for (const x of [-1.232,-.64,.64,1.232]) nail(m,[x,0,z+.005*sin(7*i+x)],.0073,bronze)
    for (const k of signs) {
      const end = k*1.308, off = z+.048*(rng()-.5)
      m.patch(tone(oak,.43),8,1,(u,v)=>{
        const t = u*.08+.013*u*sin(z*17)
        return [end-k*t,.00018,off+.003*cos(11*u)+v*(.003-.0027*u),.92,t,v*.009]
      },false,k<0)
    }
  }
  m.block(ash,[0,-.058,0],[.423,.024,.965],.004)
  for (const x of [-1.22,-.64,.64,1.22]) {
    m.at([x,-.056,0],[0,half,0],()=>m.block(oak,zero,[.972,.024,.112],.006))
  }
  for (const k of signs) {
    m.beam(board,[k*.14,-.058,-.446],[k*1.181,-.058,.446],.021,.074,.004)
    const x = .91*k
    m.at([x,-.052,-.456],zero,()=>{
      m.block(iron,[0,0,.158],[.072,.012,.421],.004,.032)
      for (let j=0;j<3;j++) {
        m.at([(j-1)*.042,0,-.067],[0,0,half],()=>m.turn(iron,zero,
          [[-.019,.017],[-.017,.019],[.017,.019],[.019,.017]],22))
      }
      m.rod(bronze,[-.074,0,-.067],[.074,0,-.067],.01,.01,14)
      for (let j=0;j<5;j++) m.bead(brass,[0,-.007,.031+j*.076],[.009,.006,.009],14,6)
    })
    for (const j of signs) {
      m.at([1.247*k,.005,.49*j],front,()=>{
        m.hoop(bronze,zero,.015,.003,26,8)
        m.bead(iron,[0,0,.005],.006)
      })
    }
    const butterfly: XY[] = [[-.05,-.048],[-.013,-.024],[.046,-.051],[.046,.047],[-.005,.022],[-.05,.048]]
    m.face(tone(oak,.67),[k*.78,.0005,.15*k],butterfly)
  }
  m.at([1.13,.0002,.162],zero,()=>{
    m.mould(bronze,zero,[[0,oval(.09,.169,.04)],[.002,oval(.087,.162,.04)]])
    m.disc(tone(iron,.22),[0,.002,.012],.011,.003,21)
    m.face(tone(iron,.22),[0,.003,0],[[-.003,.011],[.003,.011],[.008,-.026],[-.008,-.026]])
    for (const k of signs) nail(m,[0,.002,.063*k],.0043,brass)
  })
  const incisions: XY[][] = [
    [[-.118,.038],[.112,.038],[.084,.069],[-.089,.067],[-.118,.038]],
    [[-.015,.039],[-.015,-.097],[.037,-.078],[-.015,-.066]],
    [[-.007,-.056],[.071,.011],[-.005,.01]], [[-.027,-.049],[-.072,.014],[-.029,.017]],
  ]
  for (const path of incisions) m.tube(tone(oak,.58),path.map(([x,z])=>[x-.4,.00037,z+.066]),.0015,5)
}

function pulley(m: Detail) {
  m.at(zero,front,()=>{
    m.turn(bronze,zero,[[-.016,.047],[-.011,.055],[-.008,.055],[0,.041],
      [.008,.055],[.011,.055],[.016,.047]],36)
    m.disc(brass,zero,.017,.06)
    for (const k of signs) m.block(iron,[0,k*.022,-.146],[.044,.011,.351],.005)
  })
  whipping(m,[0,.144,0],.037,.005)
}

/** The door is carried up to the ceiling on a tackle. The hooks release
 * while it rests on the trunk; no running lines through diners' elbows. */
export function table(lodge: Lodge) {
  const { s } = lodge
  const tree = lodge.draw(s.live,'Never tree · the new sawcut',neverTree)
  const top = lodge.draw(s.live,'A door at tea-time',door)
  const lifts = joint(s.live,'Four unlocked falls')
  const hooks = joint(s.live,'Brass hooks')
  for (const i of signs) for (const j of signs) {
    const x = 1.247*i, z = .49*j
    lodge.stamp('Block over the tea table',pulley,[x+.041,4.04,z])
    lodge.copy(lifts,'A hemp fall',m=>m.tube(string,[[0,-1,0],[0,0,0]],.007,10,90,false,.04),[x,0,z])
    lodge.copy(hooks,'Gaff',m=>{
      m.tube(bronze,[[0,.057,0],[0,.023,0],[.012,.009,0],[.008,0,0],
        [-.011,.002,0],[-.016,.017,0]],.004,9,21)
      whipping(m,[0,.051,0],.009,.0025,4)
    },[x,0,z])
  }
  lifts.position.y = 4.04
  const block = moving(s), base = moving(s)
  const caps = seats.map(([x,y,z],i)=>{
    const kind = [0,1,2,0,2,0,1,2,3,3][i]
    const mushroom = joint(s.live,`Mushroom seat ${i}`,[x,0,z],i*2.4)
    lodge.copy(mushroom,`Gilled cap · ${kind}`,m=>bolete(m,kind),zero)
    const body = moving(s)
    return (amount: number) => {
      const raised = clamp(amount)
      mushroom.visible = raised>0
      mushroom.position.y = (raised-1)*y
      body(x,z,.4,.4,raised>.055)
    }
  })
  function stool(index: number, amount: number) { caps[index](amount) }
  function tea(trunk: number, tabletop: number, stools: number) {
    const t = clamp(trunk), q = clamp(tabletop), descend = min(1,q/.90)
    tree.position.y = -.61*(1-t)+.003*(1-t)
    base(0,0,.42,.42,t>.035)
    top.position.y = mix(3.57,.68,descend)
    const lift = max(0,q-.9)*10
    hooks.position.y = mix(top.position.y+.005,3.875,lift)
    lifts.scale.y = 4.04-hooks.position.y-.048
    block(0,0,2.62,1.06,top.position.y<2.06)
    for (const set of caps) set(stools)
  }
  tea(0,0,0)
  return { tea, stool, seats }
}
