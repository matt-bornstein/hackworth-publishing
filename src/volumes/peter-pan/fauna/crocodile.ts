import type { Stage } from '../../../world/stage'
import {
  along, bell, blend, ease, fade, hinge, mix, origin, random, Rig, sides, spline, tau, v, type Joint,
} from './armature'
import type { Pose } from './index'
import { maw } from './maw'
import { scute, type Hide } from './scutes'

const { sin, cos, abs, PI, max, min } = Math
const join = 1.391, tip = -3.85
const zAt = (t: number) => mix(tip,join,t)
const axis = [.042,.076,.116,.181,.242,.307,.362,.413,.429,.445,.464,.463,.452,.454,.465,.497]
const depth = [.012,.043,.072,.113,.148,.181,.218,.254,.285,.307,.316,.304,.281,.245,.218,.179]
const breadth = [.004,.031,.056,.091,.126,.152,.193,.239,.306,.396,.433,.418,.376,.327,.269,.202]

function carapace(rig: Rig, vertebrae: Joint[]) {
  const skin: Hide = (u,t,h) => {
    const a = tau*u, x = sin(a), y = cos(a), back = ease(.16,.65,t)
    const w = spline(breadth,t), height = spline(depth,t), centre = spline(axis,t)
    const angle = (s: number) => Math.sign(s)*abs(s)**(.97-.167*back)
    const flank = bell(y,.13,.39)
    const p = v((w*(1+.07*flank)+h)*angle(x),centre+(height+h)*angle(y),zAt(t))
    const belly = ease(-.25,-.83,y), ripple = .17*sin(42*t+3*a)+.093*cos(52*a-115*t)
    const sand = blend(0x363f2d,0x8c8b56,.46+ripple+.19*flank)
    const band = ease(.24,.86,sin(t*74+.81*x))*(1-.836*back)
    const ink = blend(fade(sand,1-.57*band),0xcdad6b,belly)
    return [p,ink,along(vertebrae,t)]
  }
  rig.draw('Continuous belly, nape and tail','hide',m => {
    m.patch(72,116,(u,t) => skin(u,t,0))
  })
  rig.draw('Osteoderms','hide',m => {
    const rng = random(577)
    const rows = 49
    for (let i=0; i<rows; i++) {
      const t = (i+.5)/rows, body = ease(.018,.592,t)
      const n = 6 + Math.round(12*body)*2
      for (let j=0; j<n; j++) {
        const u = (j+.5)/n, y = cos(u*tau), ridge = ease(.16,.89,y)
        const h = (.0045+.014*body)*(.83+rng()*.26)
        const keel = ridge*(.013+.028*body)
        scute(m,skin,u,t,.498/n,.494/rows,h,keel,73*rng(),y>.37 ? 9 : 6)
      }
    }
  })
  // Two rows of standing blades along the tail merge into a single
  // saw-tooth keel. They are triangles in space, not a painted zigzag.
  rig.draw('Double and single caudal crest','horn',m => {
    for (let i=0; i<28; i++) {
      const t = .018+i*.0201, split = ease(.214,.46,t)
      for (const k of t<.225 ? [0] : sides) {
        const h = (.042+.083*ease(0,.213,t))*(1-.71*ease(.361,.595,t))
        const half = .023*split+.006
        m.patch(12,9,(u,q) => {
          const a = u*tau, taper = 1-.97*q**1.32, rib = .84+.16*cos(3*a)
          const f = t+.012*cos(a)*taper-.0088*q*q
          const [p,,b] = skin(k*.108*split,f,-.009)
          p.x += half*taper*sin(a)*rib+k*.026*q*split
          p.y += q*h
          const ink = blend(0x3b4126,0xa19a6a,q*q)
          return [p,fade(ink,.87+.11*sin(4*a+q)),b]
        })
      }
    }
  })
}

function leg(rig: Rig, shoulder: Joint, fore: boolean, side: number) {
  const id = (fore ? 'fore' : 'hind')+(side>0 ? 'L' : 'R')
  const z = fore ? .783 : -.946, direction = fore ? 1 : -1
  const upper = rig.joint(`arm ${id}`,v(.269*side,.398,z))
  const elbow = rig.joint(`bend ${id}`,v(.583*side,.267,z-direction*.238))
  const wrist = rig.joint(`palm ${id}`,v(.638*side,.057,z+direction*.075))
  rig.socket(`sole ${id}`,wrist.at.clone().setY(0),wrist)
  const links = [shoulder,upper,elbow,wrist]
  const centre = (t: number) => upper.at.clone().lerp(elbow.at,min(1,t*2))
    .lerp(wrist.at,max(0,2*t-1))
  const section: Hide = (u,t,lift) => {
    const a = tau*u, p = centre(t)
    const tangent = centre(min(1,t+.096)).sub(centre(max(0,t-.096))).normalize()
    const x = tangent.clone().cross(v(0,0,side)).normalize()
    const y = x.clone().cross(tangent)
    const r = spline([.124,.138,.094,.084,.053],t)+lift
    p.addScaledVector(x,r*cos(a)).addScaledVector(y,r*sin(a))
    const c = blend(0x454e2e,0xb79e66,.43-.39*sin(a))
    return [p,c,along(links,spline([.043,.33,.509,.705,1],t))]
  }
  rig.draw(`Knobbled ${id} leg`,'hide',m => {
    m.patch(24,27,(u,t) => section(u,t,0))
    for (let j=0; j<9; j++) for (let i=0; i<9; i++)
      scute(m,section,(i+.5)/9,(j+.5)/9,.052,.053,.009,.009*sin(i*.736)**2,i*16+j,5)
  })
  const count = fore ? 5 : 4
  const toe = (i: number,t: number) => {
    const a = (i-(count-1)*.5)*.427+.157
    const radius = .061+(.133-.036*abs(a)+(fore ? 0 : .056))*t
    return v(wrist.at.x+side*radius*sin(a),.038-.027*t+.005*sin(3*t),wrist.at.z+radius*cos(a))
  }
  rig.draw(`Palm and ${fore ? 'five' : 'four'} toes ${id}`,'hide',m => {
    m.oval(0x606345,wrist,wrist.at.clone().add(v(0,-.019,.037)),v(.093,.038,.087),12)
    for (let i=0; i<count; i++) {
      m.pipe(t => fade(0x73704b,1+.17*cos(32*t)),wrist,t =>
        (.022-.0121*t)*(1+.091*cos(6*PI*t)),t => toe(i,t),16,8)
      for (let j=0; j<5; j++) m.oval(0x878152,wrist,toe(i,j*.193).add(v(0,.013-.0013*j,0)),
        v(.018-.0014*j,.01,.014),5)
      if (i && !fore) m.patch(7,8,(u,t) => {
        const s = t*(.76-.26*sin(PI*u))
        const web = toe(i-1,s).lerp(toe(i,s),u)
        web.y -= .012*sin(PI*u)*cos(t*4)
        return [web,fade(0x86774e,.73+.14*sin(u*9)),wrist]
      })
    }
  })
  rig.draw(`Three hooked claws ${id}`,'horn',m => {
    for (let i=0; i<3; i++) {
      m.pipe(t => blend(0x3b362a,0xb6a779,t),wrist,t => .0102*(1-.949*t),
        t => toe(i,.907+.381*t).add(v(0,.005+.007*sin(t*PI)-.003*t,0)),11,8)
    }
  })
  return ({walk=0,stride=0,swim=0,phase,tick=1}: Pose) => {
    const f = stride + (side>0 ? 0 : .5)+(fore ? 0 : .41)
    const q = f-Math.floor(f), swing = max(0,(q-.635)/.365)
    const offset = q<.635 ? .3175-q : -.3175*cos(PI*swing)
    const lift = sin(PI*swing)**2*walk
    const base = origin(shoulder,upper.at)
    // The silent crossing behind Peter in XIII and XV uses a shorter step
    // than the file behind the bears. Cancel each track's forward travel.
    const target = wrist.at.clone().add(v(.06*side*lift,.095*lift,mix(1.03,1.19,tick)*walk*offset))
    const paddle = sin(phase*4.12+side)
    target.lerp(base.clone().add(v(side*(.159+.043*paddle),-.171+.044*paddle,-.453)),swim)
    hinge(upper,elbow,wrist,base,target,v(side,.37,-direction*.88))
    wrist.rotation.set(.18*lift*(1-swim)+.17*swim*paddle,side*(.133+swim*2.5),side*swim*.43,'YXZ')
  }
}

export function crocodile(s: Stage) {
  const rig = new Rig(s,'crocodile')
  const spine: Joint[] = []
  const position = (i: number) => v(0,axis[i],zAt(i/15))
  const carriage = rig.joint('stride roll',position(10))
  const barrel = rig.joint('barrel',position(10),carriage)
  spine[10] = barrel
  for (let i=9; i>=0; i--)
    spine[i] = rig.joint(i ? `caudal ${i}` : 'tailTip',position(i),spine[i+1])
  for (let i=11; i<=15; i++)
    spine[i] = rig.joint(i===15 ? 'nape' : `thoracic ${i}`,position(i),spine[i-1])
  carapace(rig,spine)
  const feet = sides.flatMap(k => [leg(rig,spine[13],true,k),leg(rig,spine[8],false,k)])
  const {jaw,snap} = maw(rig,spine[15])

  return rig.mount(jaw,4.28,p => {
    const {phase,walk=0,stride=0,swim=0,tail=.43,turn=0,tick=1,crouch=0,sleep=0} = p
    // Alternate the pallets every half-second on the script clock. Stop the
    // little abdominal knock, not the tail or respiration, after chapter X.
    const knock = tick*cos(tau*phase)**13
    const gait = tau*stride, stroke = 3.98*phase
    const step = walk*(1-swim)
    carriage.position.x = .054*step*sin(gait)+.027*swim*sin(stroke)
    carriage.position.y = carriage.rest.y+.024*step*sin(2*gait)+.023*swim*sin(stroke*.5)-.082*max(crouch,sleep)
    carriage.rotation.set(0,.069*step*sin(gait)+.071*swim*cos(stroke),.047*step*cos(gait))
    barrel.rotation.z = .031*knock
    barrel.scale.x = 1+.037*abs(knock)+.009*sin(phase*1.76)
    for (let i=9; i>0; i--) {
      const t = (10-i)/9
      const sweep = (.081*step+.05*tail)*sin(gait-3*t)+.191*swim*sin(stroke-5.8*t)
      spine[i].rotation.set((i===9 ? .141*swim+.054*max(crouch,sleep) : 0),sweep,.005*knock*cos(i))
    }
    for (let i=11; i<=15; i++)
      spine[i].rotation.y = .052*turn - .037*step*sin(gait+.21*i)-.024*swim*cos(stroke-.49*i)
    snap(p,knock)
    for (const foot of feet) foot(p)
  })
}
