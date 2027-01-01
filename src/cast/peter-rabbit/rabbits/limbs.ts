import { Matrix4, Vector3 } from 'three'
import type { RabbitPose } from '../rabbits'
import { fleece } from './fleece'
import {
  along, bell, blend, disk, ease, mark, mix, origin, spline, tau, v,
  type Joint, type Side, type Studio,
} from './studio'
import type { Study } from './studies'

const { cos, sin, sqrt, PI, floor, max } = Math

/** The planted part of each stride exactly cancels the caller's forward
 * travel. The cubic recovery joins it with the same velocity at both ends. */
function step(d: Study, cycle: number, stance: number) {
  const f = cycle-floor(cycle)
  const recover = max(0,(f-stance)/(1-stance)), up = sin(PI*recover)**2
  return {z:d.stride*(stance*.5 - f + ease(0,1,recover)), up, curl:up*cos(PI*recover)}
}

// Consecutive ring frames either side of the elbow carry the compression of
// the sleeve. Shortening the upper arm with a single scale would also move
// the fingertips off the other person's button.
function chain(rig: Studio, side: Side, wrist: Vector3, shoulder: Vector3, fore: boolean) {
  const tag = mark(side)
  const names = fore ? ['wrist','forearm','ulna','elbow','upperArm','arm','shoulder'] :
    ['hock','pastern','shin','knee','thigh','rump','hip']
  const bones = names.map((name,i) => rig.joint(name+tag,wrist.clone().lerp(shoulder,i/6)))
  const frame = new Matrix4()
  const bend = (low: Vector3, corner: Vector3, high: Vector3) => {
    bones.forEach((b,i) => {
      if (i < 3) b.position.copy(low).lerp(corner,i/3)
      else if (i > 3) b.position.copy(corner).lerp(high,(i-3)/3)
      else b.position.copy(low).lerp(high,.5).lerp(corner,.86)
    })
    bones.forEach((b,i) => {
      const before = bones[max(0,i-1)].position, after = bones[Math.min(6,i+1)].position
      const y = after.clone().sub(before).normalize()
      if (y.lengthSq()<.1) y.set(0,1,0)
      const x = (Math.abs(y.x)<.9999 ? v(1) : v(0,0,1)).projectOnPlane(y).normalize()
      frame.makeBasis(x,y,x.clone().cross(y))
      b.quaternion.setFromRotationMatrix(frame)
    })
  }
  return {bend, bind:(t: number) => along(bones,t), centre:(t: number) => wrist.clone().lerp(shoulder,t)}
}

function fingers(rig: Studio, hand: Joint, side: Side) {
  const {d} = rig, tag = mark(side)
  const at = (x: number,y: number,z: number) => hand.at.clone().add(v(side*x,y,z))
  fleece(rig,'Pelt',`Palm ${tag}`,(u,t) => {
    const a = tau*u, f = .02+.98*sin(PI*t)**.42
    const p = at(.012+side*.033*f*sin(a),-.03+.061*t,-.031+.041*f*cos(a))
    return [p,blend(d.fur,d.cream,.29+.42*(1-t)),hand]
  },[24,16],82,2131+side,() => [v(0,.16,1),.009,.00168])
  rig.draw('Pelt',`Fingers and dewclaw ${tag}`,m => {
    // The grip sits between the four curled fingertips and the thumb.
    for (let i=0; i<4; i++) {
      const x = .009 + .002*sin(i*PI/3), y = (i-1.5)*.0139
      const z = .007+.006*sin(PI*i/3)
      m.oval(blend(d.fur,d.cream,.31+.11*i),hand,at(x,y,z),v(.013,.0108,.021),10)
      m.pipe(0xd29d69,hand,t => .0021*(1-.9*t),t =>
        at(x-.012*t*t,y-.004*t,z+.012+.011*t),8,6)
      if (i<3) m.pipe(0x9b643f,hand,t => .00081-.00068*t,t =>
        at(x+.01*t,y+.0068,z+.018-.021*t),9,4)
    }
    m.oval(blend(d.fur,d.cream,.46),hand,at(-.019,.01,-.004),v(.013,.015,.021))
    m.pipe(0xe7b880,hand,t => .0019*(1-.93*t),t =>
      at(-.02+.013*t*t,.011-.004*t,.007+.011*t),8,5)
  })
}

export function forelimb(rig: Studio, spine: Joint, head: Joint, side: Side) {
  const {d} = rig, tag = mark(side)
  const shoulder = v(side*.132*d.chest,.643,.028), wrist = shoulder.clone().add(v(0,-.299,0))
  const arm = chain(rig,side,wrist,shoulder,true)
  const hand = rig.joint(`hand${tag}`,wrist.clone().add(v(0,0,.059)))
  const grip = rig.socket(`grip${tag}`,hand.at,hand)
  const point = (a: number,t: number,extra=0) => {
    const r = spline([.031,.035,.041,.045,.048,.052,.054,.055,.046],t)+extra
    return arm.centre(t).add(v(r*sin(a),0,r*(.841+.144*t)*cos(a)))
  }
  fleece(rig,'Pelt',`Foreleg ${tag}`,(u,t) => {
    const a = tau*u
    return [point(a,t),blend(d.fur,d.cream,.36-.19*sin(a)*side-.21*t),arm.bind(t)]
  },[28,30],163,557+side,() => [v(0,-1,-.36),.015,.0021])
  rig.draw('Pelt',`Shoulder and carpus ${tag}`,m => {
    for (const end of [0,1]) m.patch(14,14,(u,t) => {
      const {a,r} = disk(u,t)
      const p = arm.centre(end).lerp(point(a,end),r)
      p.y += (end ? .037 : -.016)*sqrt(max(0,1-r*r))
      return [p,d.fur,arm.bind(end)]
    })
  })
  fingers(rig,hand,side)

  function place(p: RabbitPose) {
    const {phase, steps=0, hop=0, crouch=0, flat=0, cry=0} = p
    const reach = (side>0 ? p.reachL : p.reachR) ?? 0
    const lift = (side>0 ? p.liftL : p.liftR) ?? 0
    const direct = side>0 ? p.gripL : p.gripR
    const top = origin(spine,shoulder)
    const travel = hop*(1-flat), swing = -side*travel*cos(steps*tau)
    const clock = d.breath*phase+side+d.seed
    const run = step(d,steps+.487+side*.018,.264)
    const low = mix(crouch,1,flat)
    const [out,height,forward] = d.paw
    const resting = origin(spine,v(side*(out+.009*sin(clock)),height+.038*swing,forward+.057*swing))
    resting.y += .004*sin(clock)+.013*cry*sin(phase*11.05)
    const front = v(side*.12,.036+.101*run.up*travel,mix(.339,.521,flat)+run.z*travel)
    const offering = top.clone().add(v(-.017*side,-.032,.373))
    const chin = origin(head,head.at.clone().add(v(side*.044,-.092,.181*d.bridge+.097*reach)))
    const target = resting.lerp(front,low).lerp(offering,reach*(1-flat)).lerp(chin,lift*(1-flat))
    const aim = v(-.25*side,-.66,.73).lerp(v(.041*side,-.37+.27*run.curl*travel,.94),low)
      .lerp(v(-.043*side,-.1,1),reach*(1-flat))
      .lerp(v(-.421*side,.84,.326).applyQuaternion(head.quaternion),lift*(1-flat))
    if (direct) {
      const weight = p.gripWeight ?? 1
      const grip = v(...direct).divideScalar(d.size)
      target.lerp(grip,weight)
      aim.lerp(grip.sub(top).add(v(0,.037,.092)),weight)
    }
    if (aim.lengthSq() < .00001) aim.set(0,0,1)
    aim.normalize()
    hand.position.copy(target)
    hand.quaternion.setFromUnitVectors(v(0,0,1),aim)
    const cuff = target.clone().addScaledVector(aim,-.059)
    const axis = cuff.clone().sub(top), span = axis.length()
    axis.normalize()
    const pole = v(side*(.554-.214*low+.32*lift),-.65+.59*low+.82*flat,-.91+.83*flat)
      .projectOnPlane(axis).normalize()
    const flex = sqrt(max(.000018,.168**2-.25*span*span))
    const elbow = cuff.clone().lerp(top,.491).addScaledVector(pole,flex)
    arm.bend(cuff,elbow,top)
  }
  return {side,grip,place,point,bind:arm.bind}
}
export type Arm = ReturnType<typeof forelimb>

function hindPaw(rig: Studio, foot: Joint, side: Side) {
  const {d} = rig, tag = mark(side)
  const at = (x: number,y: number,z: number) => v(x,y,z).add(foot.at)
  fleece(rig,'Pelt',`Long hind paw ${tag}`,(u,t) => {
    const a = tau*u, r = spline([.62,.9,1,.96,.823,.58,.067],t)
    const p = at(.041*r*sin(a)*(1+.107*cos(a)),.075*t,-.004-.021*t*t+.074*r*cos(a))
    return [p,blend(d.fur,d.cream,.781-.47*t),foot]
  },[32,20],94,431+side,(_u,t) => t > .293 ? [v(0,-.18,1),.011,.00162] : undefined)
  rig.draw('Pelt',`Soft soles and four toes ${tag}`,m => {
    m.patch(12,12,(u,t) => {
      const {r,a} = disk(u,t), w = .62*r
      return [at(.041*w*sin(a)*(1+.107*cos(a)),0,-.004+.074*w*cos(a)),0xf1cfaa,foot]
    })
    for (let i=0; i<4; i++) {
      const x = (i-1.5)*.0186, z = .061-.31*Math.abs(x)
      m.oval(blend(d.fur,d.cream,.66+.043*i),foot,at(x,.021,z),v(.013,.021,.032))
      m.pipe(0xe9c195,foot,t => .00231-.00212*t,t =>
        at(x+.0016*side*t,.022-.013*t*t,z+.025+.014*t),9,6)
      if (i<3) m.pipe(0x9d6846,foot,t => .00022+.00051*sin(PI*t),t =>
        at(x+.0093,.021+.014*t,z+.028-.02*t*t),8,5)
    }
  })
}

export function hindlimb(rig: Studio, spine: Joint, side: Side) {
  const {d} = rig, tag = mark(side)
  const hip = v(side*.104*d.rump,.312,-.026), hock = v(side*d.stance,.062,-.032)
  const leg = chain(rig,side,hock,hip,false)
  const foot = rig.joint(`foot${tag}`,v(side*d.stance,0,.026))
  const pad = rig.joint(`footPad${tag}`,foot.at,foot)
  const sole = rig.socket(`sole${tag}`,foot.at,foot)
  fleece(rig,'Pelt',`Bent haunch ${tag}`,(u,t) => {
    const a = tau*u
    const r = spline([.025,.038,.043,.061,.075,.088,.094,.082,.067],t)*d.rump
    const p = leg.centre(t).add(v(r*sin(a),0,r*cos(a)*(.87+.26*bell(t,.63,.28))))
    const pale = .62*ease(.47,0,t)+.48*ease(.16,-.88,side*sin(a))
    return [p,blend(d.fur,d.cream,pale),leg.bind(t)]
  },[38,35],351,250+side,() => [v(-side*.15,-1,-.42),.018,.0031])
  rig.draw('Pelt',`Root of thigh ${tag}`,m => {
    m.patch(12,12,(u,t) => {
      const {r,a} = disk(u,t), w = .067*d.rump*r
      const p = hip.clone().add(v(w*sin(a),.048*sqrt(max(0,1-r*r)),w*.916*cos(a)))
      return [p,d.fur,leg.bind(1)]
    })
  })
  hindPaw(rig,pad,side)

  function place({hop=0, steps=0, flat=0, crouch=0, shoes=0}: RabbitPose) {
    const walk = step(d,steps+(side>0 ? 0 : .5),.407)
    const run = step(d,steps+side*.019,.292)
    const travel = hop*(1-flat)
    const height = mix(walk.up,run.up,crouch), curl = mix(walk.curl,run.curl,crouch)
    foot.position.set(side*(d.stance+.01*crouch+.02*flat),travel*.137*height,
      mix(.026-.14*crouch,-.496,flat) + travel*mix(walk.z,run.z,crouch))
    foot.rotation.set(travel*(.46*curl+.13*height),
      side*mix(.157+.22*crouch,2.73,flat),0,'YXZ')
    // A shod foot rests on the insole. The outer sole (and its socket)
    // remains planted throughout the change, in either direction.
    const shod = rig.id === 'Peter' && !!(shoes & (side>0 ? 1 : 2))
    pad.position.y = shod ? .0136 : 0
    if (shod) pad.scale.set(.931,.809,.925)
    else pad.scale.setScalar(1)
    const heel = origin(foot,foot.at.clone().add(v(0,shod ? .066 : .056,-.032)))
    const top = origin(spine,hip)
    const knee = heel.clone().lerp(top,.491)
      .add(v(side*(.019+.025*crouch),.011+.013*flat,.097*(1-flat)+.025*crouch))
    leg.bend(heel,knee,top)
  }
  return {foot,sole,place}
}
