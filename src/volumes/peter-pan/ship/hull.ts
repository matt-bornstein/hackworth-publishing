import type { Matrix4 } from 'three'
import { brass, bronze, tone, type Paint } from '../../../furniture/finishes'
import { garland, leaf, shell } from '../../../furniture/ornament'
import { front, mix, pi, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { bolt, bottle, carve, dye, frame, heart, hemp, iron, joint, oak, oxblood, panel, pinchbeck,
  plank, rust, shroud, station, tar, verdigris, zero } from './yard'

const { sin, cos, atan, ceil, max } = Math
export const bow = -21.7, stern = 17.65
export function beam(z: number) {
  if (z < -7) return 5.65-5.48*((-7-z)/(-7-bow))**2.8
  if (z > 7) return 5.65-1.82*((z-7)/(stern-7))**3.4
  return 5.65
}

/** Loft from the keel up. Amidships the sides swell below the moulded
 * breadth; fore and aft the frames lean further out as they rise. */
function side(k: number, t: number, v: number, over = 0): P {
  const z = mix(bow,stern,t), rake = (2*t-1)**7, bilge = 1-(1-v)**3.28
  return [k*(.138+(beam(z)-.138)*bilge+.19*sin(pi*v)+over), -5.64*(1-v), z-2.18*rake*(1-v)]
}

function skin(m: Workshop) {
  const rng = random(14540)
  for (const k of signs) {
    for (let j=0;j<24;j++) {
      // Lap the water-dark planks, exposing the bottom edge of each cut.
      const stuff = j===21 || j===22 ? tar : j===20 ? oxblood :
        j===19 ? bottle : j>=16 ? dye(plank,0x696a52) : verdigris
      const paint = tone(stuff,.71+.3*rng())
      m.patch(paint,108,4,(u,v)=>{
        const r = .012+.027*(1-v)
        return [...side(k,u,(j+v)/24,r),.64+.29*sin(pi*v)+.14*v,(stern-bow)*u,(j+v)*.235]
      },false,k>0)
      if (j>=15) m.tube(tar,sequence(97,i=>side(k,i/96,j/24,.025)),.014,7)
    }
    // Wale, rubbing strake and a fine worn strip of old brass.
    for (const [v,r,paint] of [[.864,.066,tar],[.903,.027,brass],[.981,.073,heart]] as const) {
      m.tube(paint,sequence(151,i=>side(k,i/150,v,.045)),r,11)
    }
    for (let j=0;j<85;j++) {
      const t=(j+.47)/85
      for (const h of [.865,.977]) {
        m.bead(j%5 ? iron : rust,side(k,t,h,.104),[.022,.025,.025],10,5)
      }
    }
    // Short combs of weed just above the changing waterline.
    for (let j=0;j<182;j++) {
      const t=rng(), height=.71+rng()*.104, length=.076+rng()*.325
      const [x,y,z]=side(k,t,height,.051)
      m.tube(j%3?bottle:verdigris,sequence(6,i=>{
        const f=i/5
        return [x+k*(.071*f+.021*sin(8*f)),y-length*f,z+.043*sin(5*f+j)*f]
      }),[.009,.013,.002],5)
    }
    m.patch(heart,36,18,(u,v)=>side(2*u-1,k<0?0:1,v),false,k<0)
  }
  m.patch(tar,1,42,(u,v)=>side(2*u-1,v,0))
  m.block(tar,[0,-5.74,(stern+bow)/2],[.29,.34,stern-bow-4.23],.042)
}

function sternGear(s: Stage) {
  // Rake the whole bearing to match the transom before turning the stock.
  // Gudgeons remain bolted to the stern; pintles travel with the blade.
  const rake=atan(2.18/5.64), hinges=[-.55,-1.39,-2.23,-3.07,-3.91]
  const post=station(s,'Sternpost · gudgeons',0,stern+.153)
  post.rotation.x=rake
  carve(post,'Cast gudgeons',m=>{
    for(const y of hinges) {
      m.block(iron,[0,y+.116,-.133],[.207,.086,.309],.012)
      m.disc(bronze,[0,y+.116,0],.141,.112,26)
    }
  })
  const bearings=joint(s,'Raked rudder stock',0,0,stern+.153)
  bearings.rotation.x=rake
  const rudder=group(bearings)
  rudder.name='Rudder · tiller and pintles'
  carve(rudder,'Rudder blade and iron straps',m=>{
    m.disc(heart,[0,-2.62,0],.091,5.231)
    m.at(zero,[0,-pi/2,0],()=>{
      panel(m,heart,[[.034,-5.21],[1.438,-5.21],[1.39,-2.006],[.819,-.306],
        [.037,-.306]],-.097,.097,.021)
      for (const y of hinges) {
        const w=Math.min(1.343,.706-y*.296)
        m.block(iron,[.5*w,y,0],[w,.091,.251],.009)
        m.disc(rust,[0,y,0],.122,.111)
        for(const k of signs) for(const f of [.21,.59,.94]) {
          m.at([w*f,y,.126*k],[k*pi/2,0,0],()=>bolt(m,zero,.018,bronze))
        }
      }
    })
  })
  return rudder
}

// Height tables are [outset, height, shade] across the rail, from the
// inboard edge up, over the weather face and down the outside.
type Moulding = [number, number, number][]
function sweep(m: Workshop, k: number, from: number, to: number, paint: Paint, profile: Moulding) {
  const n = max(2,ceil((to-from)/.29))
  m.patch(paint,n,profile.length-1,(u,_v,_i,j)=>{
    const [dx,h,c]=profile[j], z=mix(from,to,u)
    return [k*(beam(z)+dx),h,z,c,z,dx-h]
  },false,k<0)
}

function bulwark(m: Workshop, k: number, from: number, to: number, height: number, posts: Matrix4[]) {
  const quiet = height===1.02, top=height-.106
  const boards = quiet ? 5 : 2
  for (let j=0;j<boards;j++) {
    const y = .014+j*(top-.014)/boards, h = .014+(j+1)*(top-.014)/boards
    sweep(m,k,from,to,j===0 ? tar : j===boards-1 ? oxblood : tone(heart,1+.13*cos(j)),
      [[.032,y,.35],[-.061,y,.5],[-.074,y+.012,.82],[-.074,h-.011,1],[-.061,h,.68],
        [.066,h,.77],[.083,h-.012,.96],[.081,y+.011,.9],[.064,y,.67],[.032,y,.35]])
  }
  sweep(m,k,from,to,oak,[
    [-.127,top-.016,.49],[-.148,top+.009,.67],[-.15,height-.029,.94],
    [-.146,height-.013,.97],[-.129,height-.003,1],[-.087,height,1],
    [.114,height,.91],[.135,height-.009,.93],[.148,height-.031,.83],
    [.147,top+.01,.74],[.12,top-.014,.54],[-.127,top-.016,.49],
  ])
  for (const d of [-.15,.147]) {
    const h=height-.068
    sweep(m,k,from,to,d<0?pinchbeck:verdigris,
      [[d+.009,h-.007,.57],[d-.004,h-.009,1],[d-.006,h+.008,1],[d+.011,h+.008,.77]])
  }
  for (const z of [from,to]) {
    m.block(heart,[k*beam(z),height/2,z],[.192,height-.006,.064],.006)
    m.block(iron,[k*beam(z),height-.051,z],[.298,.098,.067],.008)
  }
  if (!quiet) return
  const n=ceil((to-from)/.937)
  for(let j=0;j<n;j++) {
    const z=mix(from,to,(j+.5)/n)
    const slope = (beam(z+.012)-beam(z-.012))/.024
    posts.push(frame(k*beam(z),0,z,(k===1?pi:0)+atan(k*slope)))
  }
}

function knee(m: Workshop) {
  m.block(oak,[.121,.45,0],[.106,.92,.147],.012)
  m.block(iron,[.129,.071,0],[.119,.127,.158],.014)
  for (const y of [.064,.57,.8]) {
    m.at([.175,y,0],[0,0,-pi/2],()=>bolt(m,zero,.014))
  }
  m.tube(heart,[[.203,.012,0],[.184,.139,0],[.15,.194,0],[.13,.364,0]],[.058,.047,.03],11,12)
  for (const z of [-.047,.047]) bolt(m,[.203,.015,z],.011,rust)
  for (const d of [-.091,.091]) m.turn(heart,[d,1.019,0],[[0,.014],[.0015,.013]],12)
}

function transom(m: Workshop) {
  const width = beam(stern)*2
  m.at([0,0,stern],zero,()=>{
    m.block(heart,[0,.14,0],[width,.28,.156],.013)
    m.block(oxblood,[0,.86,0],[width,.166,.166],.013)
    m.block(oak,[0,.968,0],[width+.19,.104,.304],.018)
    for (const d of [-.15,.15]) m.block(pinchbeck,[0,.961,d],[width+.1,.022,.013],.002)
    for (let j=-12;j<=12;j++) {
      const x=j*(width-.23)/24
      m.turn(j%4 ? heart : bottle,[x,.278,0],[[0,.068],[.032,.074],[.071,.057],
        [.094,.042],[.147,.053],[.19,.048],[.346,.035],[.413,.056],[.444,.057],[.464,.075],[.503,.068]],16)
      m.hoop(brass,[x,.719,0],.057,.006)
      bolt(m,[x,1.02,0],.012,bronze)
    }
    for (const k of signs) {
      garland(m,[k*1.94,.81,.104],2.03,pinchbeck)
      for(const z of [-.09,.087]) m.at([k*3.67,.5,z],[0,z<0?pi:0,.29*k],()=>{
        leaf(m,verdigris,zero,.34,.083,k*.051)
      })
    }
    shell(m,[0,.85,.087],.228,pinchbeck)
  })
}

function ladder(m: Workshop) {
  m.at([5.89,0,-1.65],[0,pi/2,0],()=>{
    for (const k of signs) {
      m.tube(shroud,[[k*.337,-1.68,0],[k*.337,.64,0],[k*.337,.93,-.003],[k*.337,1.031,-.17],
        [k*.337,1.04,-.32],[k*.337,.94,-.421],[k*.337,.82,-.421]],.026,15,152,false,.17)
      m.block(iron,[.337*k,.87,-.379],[.08,.203,.049],.008)
    }
    for(let i=0;i<8;i++) {
      const y=-1.38+.30*i
      m.block(oak,[0,y-.035,0],[.807,.07,.094],.008)
      for(const k of signs) {
        m.tube(hemp,sequence(54,j=>{
          const a=tau*j/13
          return [k*.337+.026*cos(a),y-.07-j*.0018,.027*sin(a)]
        }),.011,8)
        m.at([k*.378,y-.035,.047],front,()=>bolt(m,zero,.009,bronze))
      }
    }
  })
}

export function hull(s: Stage) {
  const g = station(s,'Jolly Roger · oak ribs and a foul copper bottom')
  carve(g,'Swept strakes · tide line, weed and rubbing wales',skin)
  const posts: Matrix4[] = []
  for (const k of signs) {
    const [l,r]=k<0 ? [-2.17,-.83] : [2.23,3.17]
    carve(g,k<0?'Port · gunport':'Starboard · gangway',m=>{
      for(const [a,b] of [[bow,l],[r,stern]]) bulwark(m,k,a,b,1.02,posts)
      if(k<0) bulwark(m,k,l,r,.49,posts)
      for(const z of [l,r]) {
        m.block(iron,[k*beam(z),.5,z],[.175,.96,.092],.008)
        for (let i=0;i<5;i++) m.at([k*(beam(z)-.088),.12+i*.166,z],
          [0,0,k*pi/2],()=>bolt(m,zero,.011,rust))
      }
    })
  }
  carve(g,'Bolted knees under the cap rail',knee,posts)
  carve(g,'Stern gallery · open balusters',transom)
  carve(g,'Starboard side ladder',ladder)
  carve(g,'The stem · beakhead and trail boards',m=>{
    m.at([0,0,bow],[0,pi/2,0],()=>{
      panel(m,heart,[[-1.58,-3.83],[-.93,-3.83],[.32,.06],[.83,.59],[1.28,1.46],
        [.61,1.18],[-.19,.91]],-.156,.156,.028)
      for(const k of signs) {
        for(let j=0;j<3;j++) m.tube(j?bottle:pinchbeck,[[-1.13,-.05-.16*j,.174*k],
          [-.33,.271-.14*j,.174*k],[.239,.77-.14*j,.174*k],[1.04,1.312-.085*j,.174*k]],.038,10,22)
      }
    })
    m.block(tar,[0,.515,bow],[.43,1.03,.23],.019)
  })
  return sternGear(s)
}
