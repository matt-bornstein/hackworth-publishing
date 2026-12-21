import { tone } from '../../../furniture/finishes'
import { front, mix, pi, sequence, signs, tau, type P, type XY } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { bolt, rivet } from '../../../world/boroughs/relief'
import { half, random } from '../../../world/workshop'
import { ash, bark, board, brass, bronze, clamp, iron, joint, moving, oak, whipping, zero, type Lodge } from './atelier'
import { cut, knot, root } from './bark'

const { cos, max, min, sin } = Math

const trees = {
  peter:[4.78,0,-2.35], slightly:[4.83,0,-.30], wendy:[4.77,0,1.12], john:[4.77,0,2.28],
  michael:[-3.25,0,6.35], tootles:[-1.95,0,6.35], nibs:[-.65,0,6.35],
  curly:[.65,0,6.35], twin1:[1.95,0,6.35], twin2:[3.25,0,6.35],
} satisfies Record<string,P>
type Name = keyof typeof trees
export const splay = .229
export const shafts = (Object.keys(trees) as Name[]).map((name,i)=>{
  const [x,,z] = trees[name], east = i<4
  const width = i === 0 ? .86 : i === 1 ? .98 : .75
  const height = i === 0 ? 1.86 : i === 1 ? 2.18 : 1.78
  return {
    name, width, height, east, at:(east ? [4.35,0,z] : [x,0,5.95]) as P,
    yaw:east ? -half : pi, depth:east ? x-4.35 : z-5.95,
  }
})

/** In the drawing frame the door looks along +Z and the tree continues UP
 * beyond the roof. The missing half of the shell starts at lintel height.
 * Slightly has cut his through the living layer, exposing long white facets. */
function passage(m: Detail, w: number, h: number, d: number, whittled: boolean) {
  const r = w/2, p = whittled ? ash : oak
  const reach = 6.4
  for (const front of [false,true]) {
    const side = front ? 1 : -1
    m.patch(p,62,38,(u,v)=>{
      const a = (u-.5)*pi, y = mix(front?h:0,reach,v)
      const gouge = (.5+.5*cos(a*34+1.7*cos(1.93*y+4*a)))**2
      const radius = r+.012*gouge
      return [radius*sin(a),y,-d+side*radius*cos(a),(.96-.28*gouge)*(1-.69*v),r*a,y]
    },false,front)
  }
  for (const k of signs) {
    // Above the keeper, Slightly has whittled the left return back to
    // the next root. This splay is what gives Hook his diagonal view
    // across the bed; the intact lower stile still takes the low catch.
    const notch = whittled && k<0 ? splay : 0
    m.patch(p,14,32,(u,v)=>{
      const gouge = .5+.5*sin(39*u+sin(8*v))
      const bevel = notch*clamp(8*(v-.5))*clamp((1-v)*8)*u**5
      return [k*(r+.008*gouge+bevel),v*h,-d+u*(d+.018),.73+.18*gouge,u*d,v*h]
    },false,k<0)
    // No cross-piece below the clear height, even in the narrower trees.
    const stile = notch?1.09:h
    m.block(tone(p,.76),[k*(r+.054),stile*.5,-.028],[.107,stile+.03,.186],.011)
    if (notch) {
      m.block(p,[-r-.054-notch,1.632,-.028],[.107,1.122,.186],.011)
      m.block(p,[-r-.126,1.093,-.039],[.286,.063,.151],.007)
    }
    root(m,[[k*(r+.115),-.14,.012],[k*(r+.107),.47,.047],
      [k*(r+.104+notch),h*.74,.041],[k*(r+.114),h+.22,-.016],
      [k*(r-.065),h+.61,-.017],[k*(r-.17),h+.984,-.055]],
    [.126,.091,.084,.106,.123,.048],k*w,bark,32)
    if (k>0) knot(m,[r+.128,.68,.11],.041,32)
  }
  m.block(tone(p,.8),[0,h+.064,-.122],[w+.168,.132,.402],.009)
  root(m,[[-r-.176,h+.48,-.04],[-r-.051,h+.186,.015],[0,h+.112,.043],
    [r+.046,h+.16,.01],[r+.136,h+.57,-.02]],[.093,.111,.097,.119,.048],3.31,bark,31)
  // Broken strips under the lip and the ripples left by a penknife.
  const rng = random(whittled?13:7)
  for (let i=0;i<62;i++) {
    const a = (rng()-.5)*2.99, start = rng()*2.91, len = .057+rng()*.43
    const gap = .017+.079*rng()
    m.patch(tone(p,(whittled?1.14:.68)+rng()*.47),4,5,(u,v)=>{
      const phi = a+(u-.5)*gap*(.06+.94*sin(v*pi))
      const q = r-.003-.007*sin(u*pi)*sin(v*pi), y = start+len*v
      return [q*sin(phi),y,-d-q*cos(phi),.62+.54*u,q*phi,y]
    })
  }
  if (whittled) for (let i=0;i<18;i++) {
    m.at([.67*(rng()-.5),.006,-.74*rng()],[0,tau*rng(),0],()=>{
      m.patch(ash,16,2,(u,v)=>{
        const a = tau*1.27*u, r = .009+.009*u
        return [r*sin(a),.014-r*cos(a),.018*(v-.5)+.023*u,.73+.25*u,u*.091,v*.018]
      })
    })
  }
}

function strap(m: Detail, dir: number, at: P) {
  m.at(at,[0,0,dir<0?pi:0],()=>{
    const path: XY[] = [[.018,.045],[.07,.048],[.104,.031],[.173,.021],[.22,.022],[.28,.013],
      [.32,.026],[.345,.011],[.362,.003]]
    const plate = [...path,...path.slice().reverse().map(([x,y]): XY=>[x,-y])]
    m.at(zero,front,()=>{
      m.mould(iron,zero,[[-.005,plate],[.009,plate]])
    })
    for (const x of [.074,.154,.252,.321]) rivet(m,bronze,[x,0,.009],.009)
    for (const k of signs) {
      m.turn(iron,[0,.039*k,0],[[-.032,.022],[-.029,.024],[.025,.025],[.031,.02]],20)
      m.hoop(brass,[0,.061*k,0],.023,.0021)
    }
    m.turn(bronze,zero,[[-.079,.011],[-.073,.018],[-.063,.015],[.071,.015],[.08,.01]],16)
  })
}

/** Sawn uprights with a thin tongue behind every joint. Peter's door is
 * opaque from either side, not a row of decorative boards with sight gaps. */
function leaf(m: Detail, w: number, h: number, full: boolean) {
  const k = full?1:-1, n = full ? 6 : 7
  m.block(tone(board,.57),[0,h*.5,0],[w,h,.034],.001)
  for (let i=0;i<n;i++) {
    const x = w*((i+.5)/n-.5)
    m.at([x,h*.5,0],[0,0,half],()=>{
      m.block(tone(ash,.65+.24*sin(i*7)),zero,[h-.004,w/n-.003,.064],.004)
      for (const side of signs) {
        const y = (w/n-.013)*side*.5
        m.rod(tone(oak,.64),[-h*.487,y,.032],[h*.488,y,.032],.0018,.002,6)
      }
    })
  }
  for (const y of [.19,h-.19]) {
    m.block(oak,[0,y,-.041],[w-.06,.094,.037],.006)
    strap(m,k,[-k*w/2,y,.039])
    for (let i=0;i<n;i++) bolt(m,iron,[w*((i+.5)/n-.5),y,.032],.009)
  }
  m.beam(board,[-k*(w*.5-.126),.239,-.048],[k*(w*.5-.126),h-.239,-.048],.085,.042,.005)
  for (const y of [.112,h-.095]) m.block(tone(oak,.68),[0,y,.04],[w-.04,.036,.021],.004)
  if (full) {
    // A sailor's compass scratched in arcs on the back of the door.
    m.at([0,1.359,.033],front,()=>{
      for (const r of [.125,.135,.152]) m.hoop(tone(oak,.58),zero,r,.0023,70)
      for (let i=0;i<16;i++) m.at(zero,[0,tau*i/16,0],()=>{
        const length = i%4===0?.156:i%2?.068:.11
        m.face(i%2?bronze:brass,[0,.0023,0],[[-.017,.036],[0,length],[.012,.039],[0,.008]])
        m.face(iron,[0,.0025,0],[[0,.008],[0,length],[.012,.039]])
      })
      m.bead(brass,zero,[.019,.008,.019],22,8)
    })
    for (const x of [-.25,.208]) {
      m.block(iron,[x,.905,.041],[.052,.179,.02],.006)
      m.tube(iron,[[x,.836,.044],[x,.846,.096],[x,.967,.096],[x,.978,.044]],.011,10,15)
      for (const y of [.831,.977]) rivet(m,bronze,[x,y,.051],.008)
    }
  } else {
    m.block(iron,[-.374,.33,.038],[.112,.112,.018],.004)
    m.block(bronze,[-.408,.33,.06],[.219,.027,.021],.004)
    m.tube(brass,[[-.417,.33,.059],[-.401,.33,.08],[-.366,.33,.083],[-.348,.33,.059]],.009,10,15)
    rivet(m,brass,[-.292,.33,.06],.016)
    for (const k of signs) for (const j of signs) bolt(m,iron,[-.374+.036*k,.33+.034*j,.046],.007)
  }
}

function doors(lodge: Lodge, full: boolean) {
  const {s} = lodge, { width, height, at, name, yaw } = shafts[full?0:1]
  const h = full ? height : .97, k = full ? 1 : -1
  const hinge = -k * width/2
  const socket = joint(s.live,`${name} · hinge post`,at,yaw)
  const pin = joint(socket,`${name} · hinge`,[hinge,0,0])
  const door = lodge.draw(pin,full?'Peter · the whole door':'Slightly · door below the gap',
    m=>leaf(m,width,h,full),[-hinge,0,0])
  const sliding = full && lodge.draw(door,'Peter · sliding oak bar',m=>{
    m.block(ash,[0,.91,.069],[.73,.071,.031],.005)
    m.tube(brass,[[.076,.91,.081],[.097,.91,.111],[.159,.91,.111],[.182,.91,.081]],.009,11,14)
    for (const x of [-.326,.316]) bolt(m,bronze,[x,.91,.085],.011,true)
  })
  const catchY = full?.91:.33
  lodge.piece(`${name} · keeper on the jamb`,at,yaw,m=>{
    const x = k*(width/2+.036)
    m.block(iron,[x,catchY,.037],[.076,.17,.036],.005)
    m.tube(iron,[[x,catchY-.057,.044],[x,catchY-.049,.103],[x,catchY+.049,.103],
      [x,catchY+.061,.044]],.011,10,15)
    for (const j of signs) rivet(m,brass,[x,catchY+.067*j,.056],.009)
    for (const y of [.19,h-.19]) {
      m.block(iron,[hinge-k*.036,y,.035],[.099,.054,.017],.004)
      bolt(m,bronze,[hinge-k*.054,y,.049],.009)
    }
  })
  const footprint = moving(s)
  return (open: number, other = full?1:0) => {
    if (sliding) sliding.position.x = .131-.19*clamp(other)
    const shake = full ? 0 : max(-1,min(1,other))
    const a = clamp(open)*half
    pin.rotation.y = -k*(a+.023*shake)
    pin.position.z = .009*shake
    const w = width*sin(a), d = width*cos(a)
    footprint(at[0]-w/2,at[2]+hinge+k*d/2,w+.15,d+.15)
  }
}

function fittings(lodge: Lodge) {
  // No diagonal brace under this shelf: the short door must be able to
  // clear its underside by 25 mm on the way out. Cantilever on the jamb.
  lodge.piece('The medicine ledge',[4.165,1.05,-.695],-half,m=>{
    m.block(ash,[0,-.025,0],[.41,.05,.35],.006,.018)
    for (let j=0;j<3;j++) {
      m.block(tone(oak,.7+j*.15),[0,-.014-.007*j,.175],[.38,.003,.002],.0005)
    }
    for (const z of [-.134,.117]) {
      m.block(bronze,[-.185,-.014,z],[.022,.054,.037],.002)
      m.beam(iron,[-.18,-.007,z],[-.205,.163,-.132],.012,.014,.002)
    }
    m.block(oak,[-.189,.087,-.129],[.052,.241,.03],.003)
    for (const y of [.029,.157]) bolt(m,brass,[-.188,y,-.114],.009)
  },.41,.35)
  lodge.piece('Empty horn rests for the gun and hanger',[4.27,0,-1.24],-half,m=>{
    m.block(board,[0,1.04,-.055],[.395,.935,.118],.014)
    for (const y of [.81,1.30]) for (const k of signs) {
      const x = k*.12
      m.tube(ash,[[x,y-.046,-.01],[x,y-.029,.054],[x,y-.022,.12],[x,y+.019,.158]],
        [.034,.029,.022,.012],17,17)
      m.at([x,y-.031,.051],front,()=>whipping(m,zero,.028,.003))
      rivet(m,bronze,[x,y-.084,.006],.011)
    }
    for (let i=0;i<7;i++) {
      const x = (i-3)*.036
      m.rod(brass,[x,1.46,.006],[x+.022,1.50,.006],.0017)
    }
  },.4,.345)
}

export function passages(lodge: Lodge) {
  const rng = random(1171)
  shafts.forEach(({name,at,yaw,width,height,depth},i)=>{
    lodge.stamp(`Hollow tree · ${i===0?'captain':i===1?'whittled':i<4?'new':'old'}`,
      m=>passage(m,width,height,depth,i===1),at,yaw,1,.78+.25*rng())
    // Each tree has its own measuring stick and a different count of cuts.
    lodge.piece(`Measure · ${name}`,at,yaw,m=>{
      const x = (i===1?1:-1)*(width/2+.103)
      m.tube(ash,[[x,.26,.127],[x+.012,1.29,.14],[x,1.64,.143]],.021,17,12)
      cut(m,[x,1.64,.143],.021,i+13)
      for (const y of [.31,1.58]) whipping(m,[x,y,.133],.026,.004,4)
      for (const [j,y] of sequence(i+3,k=>.51+(.078+.034*rng())*k).entries()) {
        if (y>1.54) continue
        const x0 = x+.012*sin(y*1.96)
        m.rod(tone(oak,.39),[x0-.016,y,.157],[x0+.016,y+.003,.157],.0026)
        if (j===i) m.bead(bronze,[x0,y,.159],.009)
      }
    })
  })
  fittings(lodge)
  const peter = doors(lodge,true), slightly = doors(lodge,false)
  peter(0,0)
  slightly(0)
  return { trees, peter, slightly }
}
