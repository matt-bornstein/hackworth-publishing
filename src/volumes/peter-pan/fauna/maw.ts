import { bell, blend, ease, fade, mix, random, sides, spline, tau, v, type Joint, type Rig } from './armature'
import { eye } from './eyes'
import { scute, type Hide } from './scutes'
import type { Pose } from './index'

const { sin, cos, max, min, abs, PI } = Math
const start = 1.195, end = 2.449
const zAt = (t: number) => mix(start,end,t)
const roof = [0x555a38,0x788057] as const

// A long waisted rostrum with lateral bulges over the canine sockets, not
// two parallel boards. Both jaw edges follow this line of occlusion.
function width(t: number) {
  const z = zAt(t)
  const base = spline([.209,.279,.295,.29,.257,.222,.205,.196,.156,.166,.14],t)
  const cap = Math.sqrt(max(.0008,1-max(0,(z-2.329)/.12)**2))
  return cap*(base+.017*bell(z,1.89,.069)-.019*bell(z,2.31,.043)+.013*bell(z,2.384,.054))
}
function seam(t: number) {
  const z = zAt(t)
  return .52+.022*bell(z,2.305,.067)-.028*bell(z,1.902,.083)+.013*bell(z,1.719,.076)
}

function muzzlePlate(part: Joint, k: number): Hide {
  return (u,t,h) => {
    const a = (u-.5)*PI, x = sin(a), c = max(0,cos(a)), z = zAt(t)
    const w = width(t)
    const lip = seam(t)
    let p, pigment
    if (k>0) {
      const height = spline([.164,.203,.214,.195,.174,.141,.137,.139,.105,.117,.082],t)
      const orbit = bell(abs(x),.677,.237)*bell(t,.328,.152)
      const bridge = bell(abs(x),.443,.21)*bell(t,.649,.231)
      const nostril = bell(abs(x),.439,.184)*bell(t,.899,.069)
      const arch = (height+.064*orbit+.028*bridge+.04*nostril)*c**.463
      p = v(x*(w+h),lip+.014+arch+h*c,z)
      pigment = blend(...roof,.34+.43*bridge+.17*orbit+.25*sin(36*t+6*x))
    } else {
      const chin = spline([.155,.178,.191,.168,.15,.133,.109,.096,.082,.076,.074],t)
      p = v(x*(w*.961+h),lip-.014-chin*c**.57-h*c,z)
      pigment = blend(0x776940,0xd4be7a,.64+.33*cos(a))
    }
    const side = ease(.927,.999,abs(x))
    const ink = blend(pigment,0xc5a765,side*.64)
    const blemish = .147*sin(74*t+sin(37*x))*sin(33*x+t*17)+.064*cos(x*79-t*184)
    return [p,fade(ink,.83+blemish),part]
  }
}

function muzzle(rig: Rig, k: number, part: Joint) {
  const skin = muzzlePlate(part,k)
  rig.draw(k>0 ? 'Bony roof' : 'Mandibular branches','hide',m => {
    m.patch(54,88,(u,t) => skin(u,t,0))
    const rng = random(717+k)
    for (let i=0; i<19; i++) {
      const t = (i+.5)/19
      const n = Math.round((k>0 ? 14 : 11)*(.53+.47*ease(.985,.28,t)))
      for (let j=0; j<n; j++) {
        const u = (j+.5)/n
        const ridge = k>0 ? .009*bell(abs(u-.5),.19,.17) : 0
        scute(m,skin,u,t,.48/n,.0263,.007+.006*rng(),ridge,rng()*52,6)
      }
    }
    for (const side of sides) {
      const edge = (t: number) => skin(side>0 ? 1 : 0,t,0)[0]
      m.pipe(k>0 ? 0xaf9259 : 0xbda46a,part,.0117,edge,84,8)
      // Pitted pressure organs run between the teeth along both lips.
      for (let j=0; j<67; j++) {
        const t = .216+.769*j/67
        const a = (j%3===0 ? .042 : .011)*rng()
        const [p] = skin(side>0 ? 1-a : a,t,.0055)
        const r = .0016+.0024*rng()
        m.oval(0x343122,part,p,v(r,r*.84,r),4)
      }
    }
  })
}

function palate(rig: Rig, upper: Joint, lower: Joint) {
  rig.draw('Palate, palatal valve and gular folds','moist',m => {
    for (const k of sides) {
      const part = k>0 ? upper : lower
      m.patch(44,67,(u,t) => {
        const x = 2*u-1, gum = ease(.748,.94,abs(x))
        const fold = sin(139*t+5*x*x) + .41*sin(224*t-4*x)
        const furrow = .019*bell(x,0,.133)
        const relief = k>0 ? .053+.0041*fold-furrow : -.052-.0025*fold+furrow
        const y = seam(t)+k*(.013+relief*(1-x*x))
        const ink = blend(k>0 ? 0xad695c : 0xd08a79,0x75402f,gum)
        return [v(width(t)*x*(k>0 ? 1 : .961),y,zAt(t)),fade(ink,.71+.31*t+.061*fold),part]
      })
      for (const side of sides) {
        m.pipe(0xb2775b,part,.016,t => v(side*width(t)*(k>0 ? .982 : .949),
          seam(t)+k*.017,zAt(t)),66,9)
        for (let i=0; i<9; i++) {
          const t = .23+i*.037
          m.pipe(0x9e5749,part,.0041,q => {
            const x = side*(.13+.51*q), f = t+.027*x*x
            return v(x*width(f),seam(f)+k*(.013+k*.052*(1-x*x)),zAt(f))
          },14,6)
        }
      }
    }
    // Keep the throat closed across the changing gape. Unlike a panting
    // mammal the crocodile's tongue is fixed down in the lower jaw.
    m.patch(56,16,(u,t) => {
      const x = 2*u-1, f = .172+.061*x*x
      const p = v(width(f)*x*.965,.527+.119*(t-.5),zAt(f)+.023*sin(t*PI)+.009*cos(x*19))
      return [p,fade(0x6b3334,.67+.31*cos(x*17)),[lower,upper,t]]
    })
  })
}

function teeth(rig: Rig, upper: Joint, lower: Joint) {
  const rng = random(619)
  const teeth = sides.flatMap(k => sides.flatMap(side => {
    const n = k>0 ? 18 : 15
    return Array.from({length:n},(_,i) => {
      // Stagger the upper and lower rows. Leave the fourth lower fang
      // outside the maxilla, in the waist just behind the nasal swelling.
      const q = (i+(k>0 ? .51 : .87))/(n+.31)
      const z = end-.939*q**1.348, t = (z-start)/(end-start)
      const big = k>0 ? i===1 || i===8 : i===3
      const r = (big ? .022 : .0089+.0062*rng())*(1-.216*q)
      const h = (big ? .103 : .043+.029*rng())*(1-.33*q*q)
      const spread = k>0 ? 1 : i===3 ? 1.116 : .929
      const x = side*width(t)*spread, y = seam(t)+k*.023
      const part = k>0 ? upper : lower
      const slant = .073+.108*rng(), fluting = rng()*tau
      return {x,y,z,k,side,r,h,part,slant,fluting}
    })
  }))
  rig.draw('Sixty-six teeth','horn',m => {
    for (const {x,y,z,k,side,r,h,part,slant,fluting} of teeth) {
      m.patch(13,12,(u,t) => {
        const a = tau*u
        const enamel = 1+.046*cos(a*3+fluting)+.024*sin(7*a+4*t)
        const w = r*enamel*(1-.969*t**1.44)
        const p = v(x+side*(w*cos(a)+h*t*(slant-.17*t*t)),y-k*h*t,z+w*sin(a)-.234*h*t*t)
        const tint = blend(0x8f6135,0xffefd0,ease(0,.537,t))
        return [p,fade(tint,.886+.061*enamel+.041*sin(a*6+t*11)),part]
      })
    }
  })
  rig.draw('Tooth sockets','moist',m => {
    for (const {x,y,z,k,r,part} of teeth)
      m.oval(0xa56f55,part,v(x,y+k*.002,z),v(1.34*r,.79*r,1.29*r),7)
  })
}

function features(rig: Rig, skull: Joint, side: number) {
  const suffix = side>0 ? 'L' : 'R'
  const orbit = v(.197*side,.737,1.649)
  const lid = eye(rig,skull,{side,centre:orbit,type:'reptile',radius:.043,
    yaw:.724*side,rim:0x5a5933,iris:0xe0a640})
  const naris = rig.joint(`nostril${suffix}`,v(.071*side,.693,2.333),skull)
  rig.draw(`Supraorbital ledge and ear valve ${suffix}`,'hide',m => {
    const arch = (t: number) => v(side*(.182+.054*t),.734+.048*sin(t*PI),1.694-.229*t)
    m.pipe(0x666441,skull,t => .018+.016*sin(PI*t),arch,19,13)
    for (let j=0; j<11; j++) {
      const t = (j+.47)/11
      const p = arch(t).add(v(0,.021+.007*sin(t*PI),0))
      m.oval(fade(0x757344,.72+.13*sin(7*j)),skull,p,v(.024,.012,.016),6)
    }
    m.oval(0x30271e,skull,v(side*.265,.643,1.462),v(.022,.029,.075),11)
    m.pipe(0x655f3b,skull,t => .009+.015*sin(t*PI),t =>
      v(side*.274,.646+.023*sin(PI*t),1.374+.169*t),16,9)
  })
  rig.draw(`Nasal valve ${suffix}`,'nose',m => {
    const c = naris.at
    m.oval(0x5d613d,skull,c.clone().add(v(0,-.018,0)),v(.053,.024,.065),13)
    m.pipe(0x525433,skull,.009,t => c.clone().add(v(.030*sin(tau*t),.003,.046*cos(tau*t))),27,8)
    m.oval(0x211b19,skull,c.clone().add(v(0,.005,0)),v(.027,.005,.044),11)
    m.oval(0x635b39,naris,c.clone().add(v(0,.008,-.006)),v(.025,.006,.038),10)
  })
  return (p: Pose) => {
    lid(p)
    naris.scale.x = .275+.73*(p.swim??0)+.056*sin(p.phase*1.57)
    naris.position.y = naris.rest.y+.002*(p.swim??0)
  }
}

export function maw(rig: Rig, neck: Joint) {
  const hinge = v(0,.52,1.282)
  const head = rig.joint('head',hinge,neck)
  const upper = rig.joint('maxilla',hinge,head)
  const lower = rig.joint('mandible',hinge,head)
  const grip = rig.joint('occlusion',hinge,head)
  const jaw = rig.socket('jaw',v(0,.52,2.34),grip)
  rig.socket('nose',v(0,.592,end),upper)
  muzzle(rig,1,upper)
  muzzle(rig,-1,lower)
  palate(rig,upper,lower)
  teeth(rig,upper,lower)
  const eyes = sides.map(k => features(rig,upper,k))
  return {jaw, snap(p: Pose, knock: number) {
    const {pitch=0,turn=0,shake=0,phase,bite=0,swim=0} = p
    const lift = -.567*bite, drop = .321*bite
    // On land let the upper jaw do most of the lifting. The chin cannot
    // go through the bank just because somebody directed a downward look.
    head.rotation.set(min(.339-drop+.54*swim,.68*pitch)-.017*knock,
      turn*.74+shake*.191*sin(phase*11.44),shake*.068*cos(phase*11.44),'YXZ')
    upper.rotation.x = lift
    lower.rotation.x = drop
    grip.rotation.x = (lift+drop)*.5
    jaw.position.z = 1.058*cos((lift-drop)*.5)
    for (const pose of eyes) pose(p)
  }}
}
