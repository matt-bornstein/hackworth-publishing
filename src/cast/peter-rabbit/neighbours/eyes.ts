import type { Vector3 } from 'three'
import { bell, blend, disk, ease, fade, sides, tau, v, type Figure, type Joint } from './figure'

const { cos, sin, hypot, PI } = Math
type Kind = 'cat' | 'mouse' | 'bird' | 'fish'

// Aperture above and below the horizontal, then the pupil's two radii.
const study: Record<Kind, [number,number,number,number]> = {
  cat:   [.48,.37,.132,.646],
  mouse: [.89,.78,.651,.677],
  bird:  [.97,.91,.593,.593],
  fish:  [1.2,1.2,.493,.493],
}

/** A dark, wet point of attention at a distance; at arm's length the
 * limbus, ragged spokes, double window light and moving ink line separate.
 * The fish has a continuous bony ring instead of a blinking eyelid. */
export function eye(fig: Figure, head: Joint, kind: Kind, side: number, centre: Vector3,
  yaw: number, radius: number, iris: number, rim: number) {
  const id = side > 0 ? 'L' : 'R'
  const [high,low,rx,ry] = study[kind]
  const forward = v(side*sin(yaw),0,cos(yaw)), across = v(cos(yaw),0,-side*sin(yaw))
  const at = (x: number,y: number,z: number) =>
    centre.clone().addScaledVector(across,radius*x).addScaledVector(forward,radius*z).add(v(0,radius*y))
  const globe = fig.joint(`eye${id}`,centre,head)
  const dome = (r: number) => Math.sqrt(Math.max(0,1-r*r))+.055*ease(.88,.3,r)
  const cat = kind==='cat', fish = kind==='fish'
  fig.draw(`Iris ${id}`,'cornea',m => {
    const n = cat ? 58 : 36
    m.patch(n,n,(u,t) => {
      const {a,r} = disk(u,t), d = sin(1.558*r)
      const x = d*sin(a), y = d*cos(a), ray = a+.03*cos(21*d+3*a)
      const pupil = hypot(x/rx,y/ry)
      const spoke = .19*sin(36*ray)+.16*sin(97*ray)+.08*cos(a*117)
      const ring = bell(pupil,1.16,.19)
      const gold = blend(iris,0xffc06b,.38*ring+.07*sin(ray*7))
      const colour = fade(gold,.81+spoke+.24*ring-.33*y)
      const dark = blend(0x241817,0x0e0d15,ease(-.31,.11,y))
      const irisInk = blend(dark,colour,ease(.93,1.07,pupil))
      const outer = blend(irisInk,0x2b1b1a,ease(.74,.9,d-spoke*.03))
      return [at(x,y,dome(d)),outer,globe]
    })
    // A tiny pair of unpainted reserves, just above the cornea.
    for (const [x,y,w] of [[-.23,cat ? .17 : .28,.135],[.24,-.135,.051]]) {
      m.patch(9,9,(u,t) => {
        const {a,r} = disk(u,t), dx = x+w*r*sin(a), dy = y+w*r*cos(a)*.78
        return [at(dx,dy,dome(hypot(dx,dy))+.009+.019*(1-r*r)),0xfffcef,globe]
      })
    }
  })
  if (fish) {
    fig.draw(`Orbital ring ${id}`,'scale',m => {
      m.patch(48,9,(u,t) => {
        const a = tau*u, r = .88+.54*t
        return [at(r*sin(a),r*cos(a),.49-.72*t+.14*sin(t*PI)),
          blend(0x6f3419,rim,ease(0,.27,t)),head]
      })
    })
    return () => {}
  }
  const lids = sides.map(k => {
    const lid = fig.joint(`${k>0 ? 'upper' : 'lower'}Lid${id}`,centre,head)
    const height = k>0 ? high : -low
    const edge = (u: number,t: number) => {
      const h = (u-.5)*3.06, tilt = side*(cat ? .26 : .078)*sin(h)
      const lat = height + (k*1.94-height)*t + tilt
      const r = 1.085+.29*t+.083*sin(12*t)
      return at(r*sin(h),r*cos(h)*sin(lat),r*cos(h)*cos(lat))
    }
    fig.draw(`Lids ${id}`,'horn',m => {
      m.patch(36,13,(u,t) => {
        const tint = blend(0x3c241e,rim,ease(.015,.23,t))
        return [edge(u,t),fade(tint,.95+.12*sin(13*t)),[lid,head,ease(.24,1,t)]]
      })
      m.pipe(0x341d1c,lid,u => radius*(.018+.05*sin(PI*u)),u => edge(u,.005),26,7)
      if (cat && k>0) for (let i=0; i<28; i++) {
        const u = .1+.8*i/27, p = edge(u,0)
        m.pipe(0x63473d,lid,f => radius*(.012-.011*f),f =>
          p.clone().addScaledVector(forward,.25*f*radius)
            .addScaledVector(across,radius*(u-.47)*f*.4).add(v(0,radius*f*f*.064)),5,4)
      }
    })
    return (blink: number) => lid.quaternion.setFromAxisAngle(across,(height+.03+.014*k)*blink)
  })
  return (blink = 0) => { for (const close of lids) close(blink) }
}
