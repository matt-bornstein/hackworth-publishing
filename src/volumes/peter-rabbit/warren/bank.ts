import { CatmullRomCurve3, Vector3, type Group } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { birch, burnt, cane, carve, cream, half, ink, knot, leaf, oak, olive, origin, sand, type Home } from './bench'

const { abs, asin, ceil, cos, max, sin, sqrt } = Math
const ochre = tone(paint('satin', 0xffca89), 1.46)
const biscuit = tone(paint('satin', 0xffe9b3), 1.68)
const lichen = paint('satin', 0xa5b464)

// Angular quarters begin on the +Z meridian. The top of each opening cuts
// into the spring of the dome. No hidden wall or collision plane between
// the two sets of jambs.
type Chamber = { name: string; x: number; z: number; w: number; d: number; crown: number; ports: number[] }
const hall: Chamber = { name:'The copper kitchen', x:0, z:0, w:5.5, d:4.9, crown:4.06, ports:[0,1,2,3] }
const lobby: Chamber = { name:'The fir stump', x:0, z:-10.7, w:3.93, d:3.65, crown:3.53, ports:[0,2] }
const store: Chamber = { name:'The cool pantry', x:-12, z:0, w:4.4, d:4.07, crown:3.68, ports:[1] }
const sickroom: Chamber = { name:'The warm recess', x:12, z:0, w:4.68, d:4.28, crown:3.89, ports:[1,3] }
const sewing: Chamber = { name:'The quilt room', x:22.8, z:0, w:3.98, d:3.84, crown:3.55, ports:[3] }
const dining: Chamber = { name:'The milk room', x:0, z:11, w:4.32, d:4.09, crown:3.66, ports:[2] }
export const rooms = [hall, lobby, store, sickroom, sewing, dining]

/** Profile of a cut in the sand. A battered toe, an undercut at the
 * shoulder and a much flatter crown. Ripples run uninterrupted from one
 * panel to the next, but die to a single point over the room. */
function bank(r: Chamber, a: number, h: number, inside = 0): P {
  const v = max(0, (h-2.1)/(r.crown-2.1))
  const f = v >= 1 ? 0 : cos(half*v), d = r.x + .58*r.z
  const grit = .016*sin(5*a + 1.42*h + d) + .018*cos(3*a - h*.73)
    + .006*sin(17*a - 2*h + d) + .004*cos(34*a + 4*h + d)
  const c = f*(.977 + .026*sin(h*1.87) + grit + .006*sin(h*15 + 4*a+d))
  const y = v ? 2.1+(r.crown-2.1)*sin(half*v) : h
  const offset = inside*f
  return [r.x + (r.w*c-offset)*sin(a), y + .044*f*sin(4*a+3*h+d) - inside*v,
    r.z + (r.d*c-offset)*cos(a)]
}

function width(r: Chamber, side: number) {
  return asin(1.78 / (side%2 ? r.d : r.w))
}

function lip(r: Chamber, side: number, u: number, inside = 0): P {
  const arc = pi*(u-.5)
  return bank(r, side*half + width(r,side)*sin(arc), -.12 + 2.68*max(0,cos(arc))**.72, inside)
}

// The same transverse cut is used for the plan and for the tunnel wall.
// Reserve the narrow part at head height, including the bark on the jamb.
function foot(r: Chamber, a: number): P {
  return [r.x+r.w*.91*sin(a), 0, r.z+r.d*.91*cos(a)]
}

function chord(s: Stage, [x,,z]: P, [u,,v]: P) {
  s.block((x+u)/2, (z+v)/2, abs(u-x)+.16, abs(v-z)+.16)
}

function chamber(h: Home, r: Chamber) {
  const g = h.place(r.name+' · bank and roof', origin)
  const roll = random(791 + r.x*28 + r.z*137)
  for (let side=0; side<4; side++) {
    const a = side*half, hole = r.ports.includes(side), w = hole ? width(r, side) : 0
    const sweep = (lo: number, hi: number) => {
      const n = ceil((hi-lo)*max(r.w,r.d)/.295)
      for (let i=0; i<n; ++i)
        chord(h.s, foot(r,mix(lo,hi,i/n)), foot(r,mix(lo,hi,(i+1)/n)))
    }
    sweep(a-pi/4, a-.61*w)
    sweep(a+.61*w, a+pi/4)
    carve(g, m => {
      function sector(b: number, c: number, opening = false) {
        const n = opening ? 56 : ceil((c-b)*r.w*12)
        m.patch(ochre, n, 54, (u,v) => {
          const arc = pi*(u-.5)
          const t = opening ? a+w*sin(arc) : mix(b,c,u)
          const base = opening ? -.12+2.68*max(0,cos(arc))**.72 : -.12
          const depth = mix(base,r.crown,v)
          const [x,y,z] = bank(r,t,depth)
          const seam = cos(18*y+sin(8*t+2*depth)+x-z)
          const scratch = .064*sin(y*3.43+8*t) + .048*cos(19*t+2*z) - .086*seam**8
          const shade = .91 + scratch - .18*max(0,1-y*2.65) - .064*depth
          // Turn the projection from the wall onto the crown.
          const turn = max(0,(depth-2.1)/(r.crown-2.1))
          return [x,y,z,shade, mix(t*4.5,x,turn)*.58, mix(y,z,turn)*.58]
        },false,true)
      }
      if (hole) {
        sector(a-pi/4,a-w)
        sector(a-w,a+w,true)
        sector(a+w,a+pi/4)
      } else sector(a-pi/4,a+pi/4)
      // The pen strokes of plate 57 are little raised shales, following
      // each cut in the sand, with a short broken return now and then.
      for (let i=0; i<122; ++i) {
        const t = a + (roll()-.5)*half, y = .045+roll()*(r.crown-.44)
        const length = .032+roll()**2*.142
        if (abs(t-a)<w+length+.04 && y<2.69) continue
        const line = (v: number) => bank(r,t+v*length,y+.026*sin(3*v+6*t)+.04*v,.006)
        m.tube(tone(i%5 ? burnt : biscuit, .83+.78*roll()), sequence(6,j=>line(j/5)),
          [.001,.002+roll()*.011,.004,.0007], 5)
      }
    }, sand())
    if (hole) {
      carve(g, m => {
        const path = sequence(41, i => lip(r,side,i/40,.044))
        taproot(m,path,.132,side+r.z,92)
        for (const k of signs) {
          const branch = sequence<P>(13,i=>{
            const q = i/12
            const t = a+k*w*(.84+.62*q+.035*sin(9*q))
            const y = 1.57+1.61*q+.104*sin(7*q)
            return bank(r,t,y,.04+.088*sin(pi*q)-.14*q**4)
          })
          taproot(m,branch,.081,k*2,28)
        }
      })
    }
    // One of the fir's deeper junctions crosses the crown. Its branch
    // returns naturally into the wall between, never across, the doorways.
    const t=a+.745+.09*roll()
    carve(g,m=>{
      const q = sequence<P>(32, i => {
        const f=i/31
        return bank(r,t+.06*sin(11*f+side)+.49*f**4, mix(-.19,r.crown-.015,f),
          .072+.032*sin(f*13)-.24*f**24)
      })
      taproot(m,q,.103+.061*roll(),side+r.x,78)
      for (const k of signs) {
        const fork = sequence(13, i=>{
          const f=i/12
          return bank(r,t+k*(.021+.57*f+.04*sin(13*f)),2.55+.79*f+.134*sin(f*9+side),.066-.131*f**3)
        })
        taproot(m,fork,.067,k+side,30)
      }
    })
    // Bunches of straw, minute cup fungi, sandstones and fir scales
    // accumulate by the toe of the bank rather than across the walk.
    for (let i=0; i<24; ++i) {
      const t=a+half*(roll()-.5)
      if (abs(t-a)<w+.04) continue
      const x=r.x+(r.w-.54*roll()-.25)*sin(t), z=r.z+(r.d-.49*roll()-.25)*cos(t)
      const j=i%3, l=.54+.73*roll()
      h.stamp(g, `Fir litter · ${j}`, [x,0,z], [0,roll()*tau,0], m=>litter(m,j),
        [l,.68+.33*roll(),l], .74+.31*roll())
    }
  }
}

/** The pale inner wood shows in long breaks between dark ridges. Secondary
 * rootlets peel away, split and rejoin their parent on its outside curve. */
function taproot(m: Workshop, path: P[], r: number, seed: number, n: number) {
  const spine = new CatmullRomCurve3(path.map(p=>new Vector3(...p)))
  const frames = spine.computeFrenetFrames(n,false), points = spine.getSpacedPoints(n)
  const len=spine.getLength(), ribs=r>.09 ? 11 : 6
  function spot(i: number, a: number, extent: number): P {
    const p=points[i], b=frames.binormals[i], v=frames.normals[i]
    const q=i/n, rad=r*extent*(.97+.139*sin(9*q+seed)+.061*cos(19*q)+.07*sin(5*a+4*q))
    const x=rad*cos(a),y=rad*sin(a)
    return [p.x+x*v.x+y*b.x,p.y+x*v.y+y*b.y,p.z+x*v.z+y*b.z]
  }
  m.patch(knot, ribs*6, n, (u,v,_j,i)=>{
    const a=tau*u + 1.32*v + .061*sin(28*v + 3*u*tau)
    const groove=(.5+.5*cos(tau*ribs*u+.47*sin(7*v+4*a)))**3
    const stain=.79+.28*sin(a*5+3*v+seed)-.27*groove
    return [...spot(i,a,1-.087*groove),stain,len*v+seed, tau*r*u]
  },true)
  for (let j=0; j<ribs; ++j) {
    const a=(j+.48)*tau/ribs
    const start=Math.round((j%4+1)*.043*n), length=Math.round((.53+.14*sin(j*7))*n)
    m.tube(j%3 ? oak : ink,sequence(length,i=>{
      const f=i/length
      return spot(start+i,a+(start+i)/n*1.32+.13*sin(13*f+seed),
        .912+.19*sin(f*pi)+.047*sin(17*f))
    }), [.021*r, .082*r, j%4===0 ? .185*r : .066*r, .012*r],6)
  }
}

function litter(m: Workshop, j: number) {
  const rng=random(493+j)
  for(let i=0;i<9;++i) {
    const x=(rng()-.5)*.33, z=(rng()-.5)*.21, r=.009+.026*rng()
    m.bead(i%3 ? tone(burnt,.95+rng()) : birch,[x,r*.14,z],[r*1.32,r*.73,r],9,5)
    if (j!==0) m.at([x,0,z],[0,rng()*tau,0],()=>{
      const reach=.059+.073*rng()
      m.tube(i%2 ? cane : oak,[[-reach,0,-.014],[0,.01,.01],[reach,.008,.013]],[.001,.006,.002],5)
    })
  }
  if (j===0) for (const k of signs) {
    const y=k>0?.095:.067
    m.at([k*.044,0,0],[0,0,-k*.19],()=>{
      m.turn(cream,origin,[[0,.011],[.031,.01],[y,.007]],12)
      m.turn(cane,[0,y,0],[[-.012,.012],[.006,.038],[.019,.041],[.02,.038],[.01,.028],[-.006,0]],18)
      radial(14, a => m.rod(cream, [0,y-.013,0],[.038*cos(a),y+.007,.038*sin(a)],.002,.0008,5))
    })
  }
}

/** A passage is lofted between the actual two cut curves. The central
 * pinch makes each tunnel a short separate drawing, like the bright round
 * hole behind Mrs Rabbit's shoulder in plate 55. */
function tunnel(h: Home, r: Chamber, side: number, other?: Chamber) {
  const back=(side+2)%4, across=side%2!==0, yaw=side*half
  const mouth = h.place(other ? 'Under the root · '+other.name : 'Daylight through the fir roots', origin)
  const out=(u: number): P => {
    const a=pi*(u-.5)
    return [-1.63*sin(a),-.12+2.79*max(0,cos(a))**.72,-17.14+.174*cos(a*4)]
  }
  function arc(u: number,v: number, inset=0): P {
    const [x,y,z]=lip(r,side,u)
    const [a,b,c]=other ? lip(other,back,1-u) : out(u)
    const f=sin(v*pi), draw=.126*f*sin(7*v+side)-(.139*f+inset)*sin((u-.5)*pi)
    const sag=f*(.27-.055*cos(18*u+2*v)-.03*sin(v*27+3*u))
    return [mix(x,a,v)+draw*cos(yaw),mix(y,b,v)-sag-inset,mix(z,c,v)-draw*sin(yaw)]
  }
  carve(mouth, m => {
    m.patch(ochre,56,42,(u,v)=>{
      const [x,y,z]=arc(u,v)
      const seam=sin(7*x+9*z+5*y+cos(21*v))
      return [x,y,z,.81+.091*seam-.18*sin(pi*v),4*u,2*v]
    })
    const rand=random(173+r.x+side)
    for (let i=0;i<185;++i) {
      const v=.03+.91*rand(), s=.03+.78*rand(), d=.024+.167*rand()
      m.tube(i%5 ? burnt : biscuit,sequence(10,j=>arc(s+d*j/9,v+.009*sin(j*.6),.009)),
        [.0009,.009*rand()+.002,.0008],5)
    }
  },sand())
  for (const k of signs) {
    const [x,,z]=foot(r,yaw+k*.61*width(r,side))
    const [a,,b]=other ? foot(other,back*half-k*.61*width(other,back)) : [-k*.98,0,-17.1]
    chord(h.s,[x,0,z],[a,0,b])
  }
  if (!other) h.s.block(0,-16.63,3.5,.15)
  carve(mouth,m=>{
    for (const k of signs) {
      const p=sequence(17,i=>{
        const v=i/16
        return arc(.5+k*(.29-.25*v+.029*sin(11*v)),v,.037+.057*sin(pi*v))
      })
      taproot(m,p,across?.079:.058,side-k,45)
    }
  })
}

/** A glimpse of the wood is framed by the last two roots. Grasses at the
 * sill, fern fans, staggered birches and the existing forest cyclorama are
 * at different depths; movement at the mouth separates all four. */
function fringe(h: Home, g: Group) {
  const rng=random(1934)
  const willow = tone(lichen,1.23)
  carve(g,m=>{
    m.patch(lichen,60,22,(u,v)=>{
      const x=31*(u-.5), z=-16.91-30*v
      return [x,-.032+v*(.47+.29*sin(3*x+7*v))+.045*sin(11*x+9*z)*sin(9*v),z,1,x,z]
    })
    for(let i=0;i<22;++i){
      const k=i%2?1:-1, x=k*(1.1+rng()*9), z=-18.1-rng()*16
      const r=.135+.37*rng(), a=(rng()-.5)*.13
      m.at([x,-.41,z],[0,0,a],()=>{
        m.turn(birch,origin,[[0,r*2.3],[.88,r*1.2],[2,r],[7,r*.83],[15,r*.61]],22)
        for (let j=0;j<21;++j) {
          const y=.74+5.6*rng(), a=rng()*tau
          const q=r*(1.17-.071*y)
          m.bead(tone(olive,.76),[q*sin(a),y,q*cos(a)], [.48*r,.074*r,.39*r])
        }
      })
    }
    for(const k of signs) taproot(m,[[k*1.43,-.22,-17.1],[k*1.42,.75,-17.17],[k*1.2,1.8,-17.06],
      [k*.77,2.29,-17.23],[k*.35,2.56,-17.13],[k*-.44,2.93,-16.72]],.21,k,72)
  })
  function frond(m: Workshop) {
    m.tube(olive,[[0,-.05,0],[0,.18,.075],[0,.38,.31],[0,.41,.63]],[.009,.006,.004,.001],7,24)
    for(let j=0;j<11;++j) for(const k of signs) {
      const y=j/11, z=.039+.563*y
      m.at([0,.139+.276*sqrt(y),z],[.08,k*1.04-.32*y,0],()=>{
        const span=.142-.105*y
        m.bead(j%3 ? leaf : willow,[0,.006,span*.41],[.027,.009,span*.6],12,5)
        m.rod(olive,[0,.014,0],[0,.016,span],.003,.0006)
      })
    }
  }
  for(let i=0;i<56;++i) {
    const k=i%2?1:-1, d=1.09+3.49*rng(), l=.77+1.29*rng()
    h.stamp(g,'Hart’s-tongue ferns', [k*d,0,-16.72-.69*d-rng()*3.63],
      [rng()-.54,tau*rng(),.44*rng()], frond,[l,l,l],.7+.69*rng())
  }
}

export function excavate(h: Home) {
  const { s }=h
  s.inside=s.shelter=true
  s.bounds=[-16.54,26.89,-16.72,15.18]
  // Separate continuous swathes keep the trampled surface below the
  // curved walls. The ripple is under 3 mm, even beside the hutches.
  const floor=h.place('Soft silver sand below the fir',origin)
  for (const [l,r,b,f] of [[-5.94,5.94,-5.16,5.16],[-4.67,4.67,-17.35,-5.16],
    [-4.67,4.67,5.16,15.46],[-16.87,-5.94,-4.69,4.69],[5.94,27.27,-4.69,4.69]]) {
    carve(floor,m=>m.patch(biscuit,ceil((r-l)*12),ceil((f-b)*12),(u,v)=>{
      const x=mix(l,r,u), z=mix(b,f,v)
      const wave=.48*cos(x*4+z*5.27)+.27*sin(8*z-13*x)+.25*sin(19*x+23*z)
      return [x,.0029*wave*sin(pi*v)*sin(pi*u),z,1+.086*wave+.042*sin(3*z+x),x*.69,z*.69]
    },false,true),sand())
  }
  rooms.forEach(r=>chamber(h,r))
  tunnel(h,hall,0,dining)
  tunnel(h,hall,1,sickroom)
  tunnel(h,hall,2,lobby)
  tunnel(h,hall,3,store)
  tunnel(h,sickroom,1,sewing)
  tunnel(h,lobby,2)
  fringe(h,h.place('At the foot of the fir · evening light',origin))
}
