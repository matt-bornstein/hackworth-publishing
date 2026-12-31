import type { NeighbourPose } from '../neighbours'
import type { Study } from './birds'
import { blend, ease, fade, hinge, mix, origin, step, tau, v, type Anchor, type Figure, type Joint } from './figure'

const { sin, cos, PI } = Math

/** Three forward toes and an opposed hallux. Each knuckle curls about
 * its own transverse axis, so the robin can actually grasp the spade. */
export function feet(fig: Figure, d: Study, body: Joint, k: number) {
  const id = k>0 ? 'L' : 'R'
  const x = k*(d.kind==='blackbird' ? .03 : .022)
  const size = d.kind==='blackbird' ? 1.27 : 1
  const ankle = .0051*size, radius = .00316*size
  const upper = fig.joint(`thigh${id}`,v(x,.74*d.stand,.002))
  const hock = fig.joint(`hock${id}`,v(x*1.18,d.stand*.38,-.037*size))
  const foot = fig.joint(`foot${id}`,v(x,ankle,0))
  fig.socket(`sole${id}`,v(x,0,0),foot)
  fig.draw(`Tarsus ${id}`,'horn',m => {
    for (const [a,b] of [[upper,hock],[hock,foot]]) {
      const path = (t: number) => a.at.clone().lerp(b.at,t)
      const width = (t: number) => radius*(1+.274*cos(tau*t)+.091*cos(18*tau*t))
      m.pipe(d.tarsus,a,width,path,52,11)
      m.oval(d.tarsus,a,a.at,v(1.53,1.67,1.466).multiplyScalar(radius),9)
      for (let i=0; i<17; i++) {
        m.patch(7,4,(u,t) => {
          const s = (i+.934*t)/17, r = width(s)+.00033*size*sin(PI*t)
          const angle = (u-.5)*PI
          const p = path(s).add(v(r*sin(angle),0,r*cos(angle)))
          return [p,fade(d.tarsus,.82+.26*t),a]
        })
      }
    }
    m.oval(d.tarsus,foot,foot.at,v(.0063,.0051,.0071).multiplyScalar(size),10)
  })

  const toes = [-1,0,1,2].map(i => {
    const angle = i===2 ? PI-.133*k : i*.543
    const axis = v(cos(angle),0,-sin(angle))
    const length = size*(i===2 ? .025 : i ? .031 : .038)
    const at = (t: number) => foot.at.clone().add(v(t*length*sin(angle),
      size*(.0011*sin(t*PI*2)-.00138*t),t*length*cos(angle)))
    const toe = fig.joint(`toe${id}${i}`,foot.at,foot)
    const tip = fig.joint(`knuckle${id}${i}`,at(.513),toe)
    const bind = (t: number): Anchor => [toe,tip,ease(.411,.611,t)]
    fig.draw(`Four toes and claws ${id}`,'horn',m => {
      m.pipe(t => fade(d.tarsus,.91+.147*cos(t*45)),bind,
        t => size*(.00287-.00112*t+.00024*cos(t*tau*3)),at,22,8)
      for (let line=0; line<7; line++) {
        const start = .198+.102*line
        const p = at(start)
        m.pipe(fade(d.tarsus,.68),bind(start),.00021*size,u => {
          const a = (u-.5)*PI
          const r = size*(.00289-.00109*start)
          return p.clone().addScaledVector(axis,r*sin(a)).add(v(0,r*cos(a)))
        },7,4)
      }
      m.pipe(t => blend(0x453127,0x966542,t),tip,t => size*(.00179-.00169*t),
        t => {
          const p = at(.944+.314*t)
          p.y = size*(.00363+.00329*sin(t*PI)-.00341*t*t)
          return p
        },12,8)
    })
    // A 46 mm radius at the crown of the spade. The splayed toes run
    // partly along the handle; only the middle toe wraps the full arc.
    const arc = length*cos(angle)**2/(.046*size)
    return (grip: number,flight: number) => {
      toe.quaternion.setFromAxisAngle(axis,mix(grip*arc*(i ? .278 : .14),.337,flight))
      tip.quaternion.setFromAxisAngle(axis,mix(grip*arc*(i ? .521 : .73),.858,flight))
    }
  })
  return ({walk=0,steps=0,wings=0,perch=0}: NeighbourPose) => {
    const {travel,lift} = step(steps+(k>0 ? 0 : .5))
    const walking = walk*(1-wings)*(1-perch)
    const target = foot.at.clone().add(v(0,.027*size*lift,d.stand*travel).multiplyScalar(walking))
    const hip = origin(body,upper.at)
    target.lerp(hip.clone().add(v(k*.007,-.029*size,-.067*size)),wings)
    hinge(upper,hock,foot,hip,target,v(k*.13,-.143,-1))
    foot.rotation.x = mix(.153*lift*walking,2.71,wings)
    for (const curl of toes) curl(perch,wings)
  }
}
