import { Euler, Group, Quaternion, type Vector3 } from 'three'
import { clamp, mix, point, turn, vec, type Direction, type Hand, type Performer } from '../direction'
import type { flight } from '../flight'
import { prop } from '../props'

export type Land = ReturnType<typeof flight>
export type Course = [x:number, y:number, z:number, bearing:number, pitch:number, bank:number]
type Mark = [paragraph:number, ...Course]
type Flyer = 'peter' | 'wendy' | 'john' | 'michael' | 'tink'
export const { PI, sin, cos } = Math
export const tau = 2*PI

// The direction of a reach is independent of how far away the object is.
export function indicate(a:Performer, side:Hand, object:Vector3, amount:number, length=.49) {
  if (amount<=0) return
  const arm = a.at(side==='left' ? 'armL' : 'armR')
  const line = object.clone().sub(arm).setLength(length*a.scale)
  a.hand(side,arm.add(line),amount,.73,.035)
}

// Work in the time measure of THIS text. A monotone cubic in each coordinate
// gives one velocity through each knot, but no overshoot at a sill, the
// waterline, a handoff, or at either end of a run. Unwrap bearings first.
export function course(d:Direction, ...marks:Mark[]) {
  const times = marks.map(([p])=>d.phase(p))
  const positions = marks.map(([, ...v])=>v)
  for (let i=1;i<positions.length;i++) {
    if (times[i]<=times[i-1]) throw new Error(`${d.v.id}: flight marks out of order at ${marks[i][0]}`)
    positions[i][3] = turn(positions[i-1][3],positions[i][3],1)
  }
  const slopes = positions.map((v,i)=>v.map((n,k)=>{
    if (!i || i===positions.length-1) return 0
    const left=(n-positions[i-1][k])/(times[i]-times[i-1])
    const right=(positions[i+1][k]-n)/(times[i+1]-times[i])
    return left*right<=0 ? 0 : 2*left*right/(left+right)
  }))
  return (t:number):Course=>{
    const i=times.findLastIndex(time=>time<=t)
    if (i<0) return [...positions[0]]
    if (i===times.length-1) return [...positions[i]]
    const duration=times[i+1]-times[i], u=(t-times[i])/duration
    const across=u*u*(3-2*u)
    return positions[i].map((n,k)=>mix(n,positions[i+1][k],across)+u*(1-u)*duration*
      ((1-u)*slopes[i][k]-u*slopes[i+1][k])) as Course
  }
}

export function into(a:Course, b:Course, u:number):Course {
  return [mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u),
    turn(a[3],b[3],u),mix(a[4],b[4],u),mix(a[5],b[5],u)]
}

// Fly the centre of mass, NOT the feet. Bank about the horizontal flight
// vector: a simple third Euler angle here would sweep the whole body
// sideways about the ankles when prone. Negative pitch turns the face up.
export function fly(a:Performer, t:number, [x,y,z,yaw,pitch,bank]:Course,
  kick=.27, lift=1, drift=1) {
  const wind=Math.abs(sin(pitch)), flutter=drift*(.5+.5*lift)
  const phase=t*(1.36+.17*a.scale)+14*a.scale
  pitch+=flutter*(.023*sin(phase)+.012*sin(2.8*phase))
  bank+=flutter*(.035*cos(phase*.83)+.016*cos(1.65*phase))
  const attitude=new Euler(pitch,yaw,bank,'YZX')
  const centre=vec(0,1.03*a.scale,0).applyEuler(attitude)
  a.place(x-centre.x+flutter*.032*sin(.83*phase),z-centre.z+flutter*.03*cos(.58*phase),
    yaw,y-centre.y+flutter*(.049*cos(phase)+.015*sin(phase*1.86)),pitch,0)
  // Retain the unwrapped angles for sail() as we go through the vertical.
  a.pivot.rotation.copy(attitude)
  a.fly(lift,kick)
  a.mood.wind=lift*(.17+.69*wind+.12*sin(phase))
  a.mood.swing=clamp(-.81*bank+.15*lift*sin(phase),-1,1)
  a.mood.tilt-=bank*.32
  a.mood.nod-=.107*lift*sin(pitch)
  a.mood.twist+=.16*bank
  a.mood.lean-=.075*bank
}

/** Torso-local directions in metres, even for the little brother. */
export function axis(a:Performer, x:number, y:number, z:number) {
  return vec(x,y,z).applyQuaternion(a.pivot.quaternion)
}

// Shoulder, elbow and ankle trim. The near arm cuts the turn, the far
// one brakes it; on the straight Peter slips one hand back along his ribs.
// These are light base solutions. All authored gestures and partner
// contacts are solved ON TOP of them, against the same frame of the rig.
function trim(a:Performer, who:Exclude<Flyer,'tink'>, t:number) {
  const m=a.mood, roll=m.swing, wind=clamp(m.wind)
  const peter=who==='peter', john=who==='john', little=who==='michael'
  const phase=t*(little ? 4.3 : john ? 3.1 : peter ? 1.17 : 1.91)+(little ? 2 : john ? 4 : 0)
  const reach=wind*(.5+.5*sin(phase*.62))
  const power=clamp(wind*1.51)
  for (const sign of [-1,1]) {
    const side=sign>0 ? 'left' : 'right', letter=sign>0 ? 'L' : 'R'
    const cut=sign*roll, kick=.5+.5*sin(phase)*sign
    const sweep=peter ? sign*(.12+.24*reach) : john ? .13*sign*sin(phase)
      : little ? -.21*kick : .12*reach+.09*sign
    const span=peter ? .445-.12*reach : john ? .31 : little ? .27 : .415
    const arm=a.at('arm'+letter).add(axis(a,sign*(span-.083*cut),
      sweep-.135*(1-wind),.14+.09*cut+.055*kick).multiplyScalar(a.scale))
    const palm=axis(a,-.21*sign,-.37,1)
    a.hand(side,arm,.71*power,little ? .48 : john ? .37 : .14,.08,palm)
    // John pedals; Michael pulls one knee up almost to his chest. Wendy
    // scarcely breaks the long line of the gown; Peter steers with an ankle.
    const bend=little ? .13+.5*kick**2 : john ? .26*kick : peter ? .05+.07*cut : .085*kick
    a.part('thigh'+letter).rotateX(power*(.08-bend))
    a.part('thigh'+letter).rotateZ(sign*(power*.043+.066*cut))
    a.part('calf'+letter).rotateX(power*bend*1.25)
    a.part('foot'+letter).rotateX(power*(.29-.15*kick))
    a.part('foot'+letter).rotateY(.11*cut)
  }
}

export function flyer(d:Direction, who:Flyer) {
  const a=d.actor(who,0,0)
  if (who!=='tink') d.contact((_,t)=>trim(a,who,t))
  if (who==='peter') {
    const cap=prop(d.s,'thimble')
    d.after(()=>{
      cap.visible=a.visible
      cap.position.copy(a.at('waist',-.102,.046,.102))
      cap.quaternion.copy(a.part('waist').getWorldQuaternion(new Quaternion()))
    })
  }
  if (who==='wendy') {
    const button=prop(d.s,'acorn')
    button.getObjectByName('chain')!.visible=true
    d.after((_,t)=>{
      button.visible=a.visible
      button.quaternion.copy(a.part('chest').getWorldQuaternion(new Quaternion()))
      button.rotateZ(.05*sin(t*2.3)+.16*a.mood.swing)
      button.position.copy(a.at('neck',0,-.008,-.035)).add(vec(0,-.134,.12).applyQuaternion(button.quaternion))
    })
  }
  if (who==='john' && d.start<99) {
    const hat=prop(d.s,'topper')
    d.after((_,t)=>{
      hat.visible=a.visible
      wear(hat,a,t)
    })
  }
  return a
}

export function company(d:Direction) {
  return {
    peter:flyer(d,'peter'), wendy:flyer(d,'wendy'), john:flyer(d,'john'),
    michael:flyer(d,'michael'), tink:flyer(d,'tink'),
  }
}

export function wear(hat:Group, john:Performer,t:number) {
  const head=john.part('head')
  hat.quaternion.copy(head.getWorldQuaternion(new Quaternion()))
  const eye=point(john.part('eyeL')).lerp(point(john.part('eyeR')),.5)
  hat.position.copy(eye).add(vec(0,.043,-.079).applyQuaternion(hat.quaternion))
  hat.rotateZ(.022*sin(t*5)+.1*john.mood.swing)
}

// The direction follows the actual head through prone flight, dives and
// rolls. An upright offset above the pivot would often point to empty air.
export function guides(d:Direction, first:Performer, second:Performer) {
  for (const [i,a] of [first,second].entries()) {
    const mark=new Group()
    d.s.live.add(mark)
    d.guide(mark,a.pivot.name,i===1,0)
    d.after(()=>mark.position.copy(a.at('head')).add(vec(0,.23*a.scale,0)))
  }
}

/** A seated passenger's final seat moves with the carrier, including
 * when the carrier's shoulder was just altered by the grip solver. */
export function ride(tink:Performer, a:Performer, amount:number) {
  if (amount<=0) return
  const seat=a.at('armL').lerp(a.at('neck'),.21).add(axis(a,.012,.032,0))
  const q=a.pivot.quaternion
  tink.pivot.quaternion.slerp(q,amount)
  const offset=tink.at('hips').sub(tink.pivot.position)
  tink.pivot.position.lerp(seat.sub(offset),amount)
}

/** Place a summoned glint or a bird in a bank without changing its pivot. */
export function place(root:Group, [x,y,z,yaw,pitch,roll]:Course) {
  root.position.set(x,y,z)
  root.rotation.set(pitch,yaw,roll,'YXZ')
}
