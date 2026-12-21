import { blend, fade, hinge, mix, origin, sides, tau, v, type Joint, type Rig } from './armature'
import type { Bird, Study } from './birds'
import type { Pose } from './index'

const { sin, cos, max, PI } = Math

export function feet(rig: Rig, breast: Joint, kind: Bird, d: Study) {
  const tall = kind === 'flamingo', eagle = kind === 'eagle'
  const digits = kind === 'never' || kind === 'gull' || tall
  const actors = sides.map(k => {
    const suffix = k>0 ? 'L' : 'R'
    const scale = d.wide*(eagle ? 1.128 : tall ? .776 : 1)
    const x = d.wide*(tall ? .257 : .436)*k, h = d.stand-d.deep*.39
    const upper = rig.joint(`leg${suffix}`,v(x,h,-d.half*.041))
    const bend = rig.joint(`hock${suffix}`,v(x*1.08,h*(tall ? .544 : .571),-d.half*(tall ? .363 : .312)))
    const foot = rig.joint(`foot${suffix}`,v(x,.136*scale,.053*d.half))
    rig.socket(`sole${suffix}`,foot.at.clone().setY(0),foot)
    const r = scale*(tall ? .075 : eagle ? .108 : .082)
    rig.draw(`Tarsal plates ${suffix}`,'horn',m => {
      for (const [bone,next] of [[upper,bend],[bend,foot]]) {
        const stations = tall ? 52 : 19
        const path = (t: number) => bone.at.clone().lerp(next.at,t)
        const radius = (t: number) => r*(.924+.34*cos(t*tau)+.084*cos(t*stations*tau))
        m.pipe(d.legs,bone,radius,path,2*stations,10)
        m.oval(d.legs,bone,bone.at,v(1.462,1.68,1.38).multiplyScalar(r),9)
        for (let i=0; i<stations; i++) {
          m.patch(6,3,(u,t) => {
            const q = (i+.984*t)/stations, a = (u-.5)*PI*1.064
            const h = radius(q)+r*.112*sin(PI*t)
            const p = path(q).add(v(h*sin(a),0,h*cos(a)))
            return [p,fade(d.legs,1+.114*cos(t*4.4)),bone]
          })
        }
      }
    })
    const toe = (i: number,t: number) => {
      const a = i===2 ? PI-.23*k : i*.571
      const length = i===2 ? eagle ? .436 : .216 : i ? .617 : .749
      const p = foot.at.clone().add(v(length*t*sin(a),0,length*t*cos(a)).multiplyScalar(scale))
      p.y = scale*(.061+.041*(1-t)+.009*cos(4*t*PI))
      return p
    }
    rig.draw(`Feet ${suffix}`,'horn',m => {
      m.oval(d.legs,foot,foot.at,v(.143,.136,.161).multiplyScalar(scale))
      for (const i of [-1,0,1,2]) {
        m.pipe(t => fade(d.legs,.89+.099*cos(t*22)),foot,
          t => scale*(.075-.029*t)*(1+.073*cos(t*PI*6)),t => toe(i,t),12,7)
        if (digits && i<1) m.patch(10,8,(u,t) => {
          const q = (.097+.832*t)*(1-.162*sin(PI*u))
          const p = toe(i,q).lerp(toe(i+1,q),u)
          p.y += scale*.017*sin(PI*u)*cos(q*6)
          return [p,blend(d.legs,d.beak,.24+.12*cos(12*u)),foot]
        })
        m.pipe(0x342622,foot,t => scale*(.046-.041*t),t => {
          const p = toe(i,.89+(eagle ? .46 : .27)*t)
          p.y = scale*(.077+sin(t*PI)*(eagle ? .085 : .009)-.057*t)
          return p
        },eagle ? 13 : 7,7)
      }
    })
    return ({phase,walk=0,stride=0,wings=0,swim=0,crouch=0,broken=0}: Pose) => {
      const f = stride+(k>0 ? 0 : .5), step = f-Math.floor(f)
      const line = max(0,(step-.596)/.404)
      const flight = wings*(1-crouch)*(1-swim)*(1-broken)
      const injury = tall && k<0 ? broken : 0
      const root = origin(breast,upper.at)
      const target = foot.at.clone()
      const moving = walk*(1-injury)*(1-flight)
      target.z += d.stand*moving*(step<.596 ? .298-step : -.298*cos(PI*line))
      target.y += d.stand*moving*.183*sin(PI*line)**2
      target.z -= d.half*.174*crouch
      if (tall) {
        target.lerp(root.clone().add(v(k*.029,-.116,.097)),injury)
        target.lerp(root.clone().add(v(0,-.066,-.713)),flight)
      } else {
        target.lerp(root.clone().add(v(0,-.103*d.stand,-.563*d.half)),flight)
      }
      hinge(upper,bend,foot,root,target,v(.147*k,-.137,-1))
      foot.rotation.set(mix(.16*moving*sin(PI*line),2.81+.052*sin(phase*3.37),flight)
        +.94*injury,.073*k,-.19*injury)
    }
  })
  return (p: Pose) => { for (const sample of actors) sample(p) }
}
