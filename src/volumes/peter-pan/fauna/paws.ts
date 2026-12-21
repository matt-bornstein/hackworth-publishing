import { along, blend, ease, fade, hinge, mix, origin, sides, spline, tau, v, type Joint, type Rig } from './armature'
import { groom, type Pelt } from './groom'
import type { Pose } from './index'
import type { Mammal, Study } from './mammals'

const { sin, cos, abs, max, PI } = Math

type Leg = {
  shoulder: Joint
  upper: Joint
  elbow: Joint
  wrist: Joint
  foot: Joint
  scale: number
  side: number
  fore: boolean
}

function limb(leg: Leg, d: Study, kind: Mammal): Pelt {
  const {shoulder,upper,elbow,wrist,foot,scale,fore} = leg
  const dog = kind === 'nana', bear = kind === 'bear'
  const top = upper.at.clone().add(v(0,.138*d.hip,0))
  const bones = [shoulder,upper,elbow,wrist,foot]
  const stations = [top,upper.at,elbow.at,wrist.at,foot.at.clone().add(v(0,.046*scale,0))]
  const xs = stations.map(p => p.x), ys = stations.map(p => p.y), zs = stations.map(p => p.z)
  const width = fore ? [.026,.084,.063,.038,.043] : [.023,.082,.065,.035,.04]
  const depth = fore ? [.041,.099,.072,.046,.051] : [.036,.13,.091,.043,.047]
  return {
    resolution:[28,28], locks: dog ? 355 : bear ? 219 : 148,
    section(u,t) {
      const a = tau*u
      const x = spline(xs,t) + sin(a)*spline(width,t)*scale
      const y = spline(ys,t)
      const z = spline(zs,t) + cos(a)*spline(depth,t)*scale
      const ink = kind === 'tiger' ? blend(d.coat,0x2e1c1a,ease(.37,.83,cos(39*t+sin(a*2)))*ease(.83,.54,t))
        : dog || bear ? d.coat : blend(d.coat,d.bib,.63*ease(.47,.95,t))
      return [v(x,y,z),fade(ink,.92+.12*cos(a)),along(bones,spline([0,.181,.372,.638,1],t))]
    },
    comb(u,t) {
      if (t > .93) return
      const a = tau*u, feathering = dog ? 1.3-.45*cos(a) : .88
      const h = (dog ? .052 : bear ? .049 : .026)*scale*feathering
      return [v(sin(a),.03,cos(a)),v(0,-1,-.35), h*(1-.86*ease(.365,.764,t)),.0051*scale]
    },
  }
}

function feet(rig: Rig, legs: Leg[], d: Study, kind: Mammal) {
  const cat = kind === 'tiger' || kind === 'lion', bear = kind === 'bear', dog = kind === 'nana'
  const count = bear ? 5 : 4
  const ink = bear ? 0x493126 : dog ? 0x302b2d : blend(d.coat,d.bib,.43)
  const toe = (i: number) => (i-(count-1)*.5)*(bear ? .026 : .0275)
  const pad = (x: number) => .064 - abs(x)*.36
  rig.draw('Toes and dewclaws','guard hair',m => {
    for (const {foot,scale,side,fore} of legs) {
      const p = (x: number,y: number,z: number) => v(x,y,z).multiplyScalar(scale).add(foot.at)
      const heel = bear && !fore
      m.oval(ink,foot,p(0,.044,heel ? -.028 : 0),v(.056,.038,heel ? .092 : .062).multiplyScalar(scale),13)
      if (fore) m.oval(ink,foot,p(-.039*side,.071,-.009),v(.011,.018,.013).multiplyScalar(scale))
      for (let i=0; i<count; i++) {
        const x = toe(i), z = pad(x)
        m.oval(fade(ink,.87+.21*cos(i*6.7)),foot,p(x,.033,z),v(.0179,.026,.033).multiplyScalar(scale),12)
        // The web lies back of the toes. The nail and the tip of each toe
        // remain free; they do not merge into one smooth bull-nosed boot.
        if (dog && i<count-1) m.patch(5,4,(u,t) => {
          const dx = mix(x,toe(i+1),u)
          return [p(dx,.012+.019*(1-t),pad(dx)-.014+.03*t),0x3a3031,foot]
        })
        if (dog) for (let k=0; k<17; k++) {
          const f = k/17, a = f*2.58-1.29
          m.patch(5,1,(u,t) => [p(x+.0162*sin(a)+.004*(t-.5)*(1-.93*u),
            .033+(.021+.006*sin(u*4))*cos(a)-.014*u*u,z-.01+.044*u),fade(ink,.64+.86*f),foot])
        }
      }
    }
  })
  rig.draw('Elastic pads','nose',m => {
    for (const {foot,scale,fore} of legs) {
      const p = (x: number,y: number,z: number) => v(x,y,z).multiplyScalar(scale).add(foot.at)
      m.oval(0x35272b,foot,p(0,.012,-.008),v(.039,.012,.035).multiplyScalar(scale))
      if (bear && !fore) m.oval(0x352528,foot,p(0,.013,-.074),v(.043,.013,.043).multiplyScalar(scale))
      for (let i=0; i<count; i++) {
        const x = toe(i)
        m.oval(0x403034,foot,p(x,.009,pad(x)),v(.0142,.009,.022).multiplyScalar(scale),10)
      }
    }
  })
  rig.draw('Claws','horn',m => {
    for (const {foot,scale,fore,side} of legs) {
      const p = (x: number,y: number,z: number) => v(x,y,z).multiplyScalar(scale).add(foot.at)
      for (let i=0; i<count; i++) {
        const x = toe(i), length = cat ? .021 : bear ? .057 : .033
        m.pipe(t => blend(0x403638,0xb89a79,t*t),foot,t => scale*(.0066-.0061*t*t),
          t => p(x*(1+.084*t),.033+.004*t-.029*t*t,pad(x)+.015+t*length),10,8)
      }
      if (fore) m.pipe(0x71564a,foot,t => scale*(.0051-.0047*t),
        t => p(-side*(.044+.007*sin(PI*t)),.064-.021*t,-.007+.013*t),9,6)
    }
  })
}

export function limbs(rig: Rig, kind: Mammal, d: Study, hind: Joint, shoulder: Joint) {
  const dog = kind === 'nana', bear = kind === 'bear'
  const legs: Leg[] = []
  for (const fore of [true,false]) for (const side of sides) {
    const mark = (fore ? '' : 'hind') + (side > 0 ? 'L' : 'R')
    const height = d.hip, reach = d.reach, z = fore ? 1 : -1
    const x = d.foot*side, scale = d.chest/.186*(kind === 'whelp' ? 1.24 : 1)
    const upper = rig.joint(`upper${mark}`,v(x*.91,height,z*reach))
    const elbow = rig.joint(`elbow${mark}`,v(x*1.06,height*(fore ? .62 : .65),reach*(fore ? .614 : -.58)))
    const wrist = rig.joint(`wrist${mark}`,v(x,height*(fore ? .225 : .345),reach*(fore ? 1.01 : -1.32)))
    const foot = rig.joint(`foot${mark}`,v(x,0,z*reach*1.135))
    rig.socket(fore ? `paw${mark}` : side>0 ? 'hindPawL' : 'hindPawR',foot.at,foot)
    legs.push({shoulder: fore ? shoulder : hind, upper,elbow,wrist,foot,scale,side,fore})
  }
  groom(rig,'Haunches and feathering',legs.map(leg => limb(leg,d,kind)),335,dog)
  feet(rig,legs,d,kind)

  return (pose: Pose, low: number) => {
    const {stride=0,walk=0,rear=0,paw=0} = pose
    for (const leg of legs) {
      const {shoulder,upper,elbow,wrist,foot,fore,side} = leg
      const stridePhase = stride + (side > 0 ? 0 : .5) + (fore ? 0 : bear ? .16 : .39)
      const cycle = stridePhase-Math.floor(stridePhase)
      const stance = bear ? .66 : .56
      const swing = max(0,(cycle-stance)/(1-stance))
      // During stance local Z cancels forward travel *linearly*. The heel
      // stays still in world space instead of skating on a sine curve.
      const offset = cycle <= stance ? stance*.5-cycle : -.5*stance*cos(PI*swing)
      const lift = sin(PI*swing)**2, weight = walk*(1-low)*(1-rear)
      const where = origin(shoulder,upper.at)
      const hand = fore && side > 0 ? paw*(1-rear) : 0
      const both = fore ? rear : 0
      foot.position.copy(foot.at)
      foot.position.z += weight*d.step*offset+d.reach*low*(fore ? .907 : .28)
      foot.position.y = d.hip*weight*lift*(bear ? .126 : .186)
      // The cub bounds into Wendy's arms on a much narrower stance than
      // the Newfoundland appealing to the parents across the dinner table.
      foot.position.lerp(v(1.362*d.foot,d.hip*1.019,d.reach*2.58),hand)
        .lerp(v(side*1.638*d.foot,2.35*d.hip,1.073*d.reach),both)
      const curl = lift*(.21+.38*cos(PI*swing))*weight
      foot.rotation.set(curl-.34*both,.067*side*low,-.099*side*both)
      const target = wrist.at.clone().sub(foot.at)
      target.y *= 1-.265*low
      target.z -= d.reach*low*(fore ? .054 : .33)
      target.applyQuaternion(foot.quaternion)
      target.lerp(v(0,-.011*d.hip,-d.hip*.194),hand).lerp(v(0,-.207*d.hip,-.112*d.hip),both)
      const pole = v(side*(.074+.68*low+.36*both),-1.27*(both+hand),fore ? -1 : 1)
      hinge(upper,elbow,wrist,where,foot.position.clone().add(target),pole)
      wrist.quaternion.setFromUnitVectors(foot.at.clone().sub(wrist.at).normalize(),target.negate().normalize())
    }
  }
}
