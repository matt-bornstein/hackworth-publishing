import { Quaternion, type Group, type SkinnedMesh } from 'three'
import { Joint, Leg } from '../../../cast/rig'
import { paint } from '../../../furniture/finishes'
import { model, radial, type P } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { ease, hold, mix, point, ramp, turn, vec, type Direction, type Performer, type Role } from '../direction'
import type { cottage } from '../cottage'
import { built, cos, half, PI, sin } from './marks'

type Cottage = ReturnType<typeof cottage>

// The last low, wet ground before the shore. Rushes only at the edges;
// the four narrow trails beaten through them remain passable.
export function morass(d: Direction) {
  const root = model('Glade · bog water, duckweed and old sedge', m => {
    const rand = random(1346)
    const black = paint('lacquer',0x36413b), reed = paint('satin',0x7c7937)
    const straw = paint('veneer',0xdfa468), pads = paint('satin',0x6c8b45)
    for (let i=0; i<33; ++i) {
      const x = -6-rand()*10, z = (i%2 ? -1 : 1)*(.3+rand()*2.02)
      const w = .31+rand()*.94, depth = .12+rand()*.45
      m.patch(black,66,6,(u,v)=>{
        const a = u*2*PI
        const r = v*(1+.19*sin(a*5+i)+.081*sin(a*12))
        return [x+r*w*cos(a),.003+i*.00019+.0014*sin(7*a)*v,z+r*depth*sin(a),1,x+w*r*cos(a),z+depth*r*sin(a)]
      },true)
      radial(17,a=>{
        const r = rand()*.8
        m.bead(pads,[x+w*r*cos(a),.01+i*.00019,z+r*depth*sin(a)],[.017,.004,.011],7,4)
        if (Math.abs(z)>1.64) {
          const foot: P = [x+.054*cos(a),.005,z+.052*sin(a)]
          const h = .13+rand()*.42
          m.tube(rand()<.69 ? reed : straw,[foot,[x+.092*cos(a),h*.58,z+.089*sin(a)],
            [x+.29*cos(a),h,z+.19*sin(a)]],[.006,.009,.0008],5,9)
        }
      })
    }
  })
  d.s.fixed.add(root)
}

// Let the knees absorb the residual, not the cottage. Capture both
// footprints AFTER the walk solver (including a raised toe). A short
// sailor and a tall one can now share a rigid, obliquely moving pole.
function under(a: Performer, shoe: Group, side: 'L'|'R', thickness: number, weight: number) {
  const face = a.part('Face') as SkinnedMesh
  const bones = Object.fromEntries(face.skeleton.bones.map(b=>[b.name,b]))
  const foot = (suffix:string) => {
    const ankle = a.part(`foot${suffix}`)
    const location = a.root.worldToLocal(point(ankle))
    const rotation = ankle.getWorldQuaternion(new Quaternion())
      .premultiply(a.root.getWorldQuaternion(new Quaternion()).invert())
    return { location, rotation }
  }
  const feet = [foot('L'),foot('R')]
  // The high point of the sleeve head is vertically above the joint,
  // not along the humerus (which turns again as the hand folds up).
  const crest = a.at(`arm${side}`)
  crest.y += thickness
  const delta = point(shoe).sub(crest).multiplyScalar(weight)
  a.pivot.position.x += delta.x
  a.pivot.position.z += delta.z
  bones.hips.position.y += delta.y/a.scale
  const hip = new Joint(bones.hips)
  hip.rotation.copy(hip.bone.quaternion)
  for (const [i,sign] of ([1,-1] as const).entries()) {
    const leg = new Leg(bones,hip,sign)
    leg.target.copy(feet[i].location)
    leg.solve()
    leg.end.orient(feet[i].rotation)
  }
}

// In the builder's socket order. Last column: measured joint-to-cloth
// distance in world metres, under a vertical ray with the hand loaded.
const marks: [Role, number, number, number][] = [
  ['cecco',-4.22,1.88,.046], ['mullins',4.18,-1.74,.043],
  ['bill',-1.78,2.76,.043], ['teynte',2.57,1.81,.039],
]

export type Journey = {
  open: number; raise: number; shoulder: number; march: number; sink: number; smoke: number
}

export function carry(d: Direction, h: Cottage, cues: Journey) {
  morass(d)
  const { open,raise,shoulder,march,sink,smoke } = cues
  const porters = marks.map(([id,x,z])=>d.actor(id,x,z,[0,0]))
  const lift = (p: number) => ease(p,raise,shoulder)
  const walk = (p: number) => mix(ramp(p,march,6.999),ease(p,march,6.999),.25)
  d.block((p,phase)=>{
    const step = walk(p), heave = lift(p), road = step*16
    const beat = road*PI/.56
    const mire = ease(p,sink-.11,sink)
    const door = hold(p,open,open+.026,raise-.004,raise+.019)
    const bob = sin(beat)*(.009+.005*mire)
    const slope = (.012+.006*mire)*sin(beat*.5)
    h.root.position.set(-road,heave*(1.397+bob),.064*sin(beat*.25))
    h.root.rotation.set(.029*heave+.009*sin(beat*.5),.026*sin(beat*.25),slope,'YXZ')
    h.sample({ ...built, phase, door, smoke:.32*ease(p,smoke-.019,smoke), blinds:.18, fire:.37 })
    for (const [i,a] of porters.entries()) {
      const [,x,z] = marks[i], end = point(h.shoulders[i])
      const sign = i<2 ? -1 : 1
      const go = ease(p,open-.146+i*.007,open+.074+i*.008)
      const lower = ease(p,open+.059+i*.009,raise-.006)*(1-heave)
      const dx = end.x+.48*lower, dz = end.z+sign*.21
      const around = i===0 ? -1.14*sin(PI*go) : 0
      a.place(mix(x,dx,go)+around,mix(z,dz,go),turn(Math.atan2(dx-x,dz-z),-half,ease(go,.67,1)))
      // Shorter steps under load, so the trailing heel need not reach
      // past the length of the leg to keep the beam level.
      a.stride(step ? road/.72 : Math.hypot(x-dx,z-dz)*go,Math.max(sin(PI*go),.72*ease(step,0,.047)))
      a.pose('kneel',lower)
      a.mood.bend = .9*lower+.036*heave
      a.mood.jaw = (.12+.18*Math.max(0,sin(phase*6.2+.12*i)))*ease(p,march-.034,march)
      a.mood.brow = -.45*heave
      a.mood.damp = .67*mire
      a.mood.lean = slope
      a.watch(vec(dx-1.22,1.11,dz),heave*.68)
    }
  })
  d.contact(p=>{
    const heave = lift(p)
    for (const [i,a] of porters.entries()) {
      const back = i<2
      const take = ease(p,open+.082+i*.007,raise)
      if (!take) continue
      const forward = -.14*heave
      a.hand(back ? 'left' : 'right',point(h.handles[i],forward,0,0),take,.916)
      if (heave>.72) {
        const onShoulder = ease(heave,.72,.975)
        under(a,h.shoulders[i],back ? 'L' : 'R',marks[i][3],onShoulder)
        // Reaching moves the collar. The second pass only solves the
        // short distance from its loaded position to the near handhold.
        a.hand(back ? 'left' : 'right',point(h.handles[i],forward,0,0),1,.916)
      }
    }
  })
  return walk
}
