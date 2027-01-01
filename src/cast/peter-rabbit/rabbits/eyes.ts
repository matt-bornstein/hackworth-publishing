import type { Vector3 } from 'three'
import type { RabbitPose } from '../rabbits'
import {
  bell, blend, disk, ease, fade, mark, random, sides, tau, v, type Joint, type Side, type Studio,
} from './studio'

const { sin, cos, PI, abs, sqrt } = Math

/** Teardrop from the thin thread at the top to the heavy rounded bead.
 * Reserve a little white paper on the edge, like the wash on the watering can. */
export function bead(rig: Studio, parent: Joint, name: string, start: Vector3, r: number, h: number) {
  const bone = rig.drop(name,start,parent)
  const point = (a: number,t: number) => {
    const width = r*(.044+sin(PI*t)**.46)*(.2+1.24*t)
    return start.clone().add(v(width*sin(a),-h*t,width*cos(a)+r*t*.42))
  }
  rig.draw('Eyes',name,m => {
    m.patch(20,16,(u,t) => {
      const a = tau*u
      const ink = blend(0x759aa4,0xe6f7f0,.41+.31*t+.17*sin(a*3+t*3))
      return [point(a,t),ink,bone]
    })
    m.pipe(0xfffff6,bone,t => r*(.018+.077*sin(PI*t)),t => point(-.64+.28*t,.54+.36*t),10,5)
  })
  return bone
}

/** An inclined almond. The pupil rotates inside the orbit; the eye margins,
 * their wet lower rims and all the roots of the lashes rotate *over* it. */
export function eye(rig: Studio, head: Joint, side: Side, seat: Vector3, forward: Vector3,
  arch: (q: number) => Vector3) {
  const {d} = rig, tag = mark(side), rng = random(181+d.seed+side)
  const radius = .028*d.eyeSize
  const centre = seat.clone().addScaledVector(forward,-.013*d.eyeSize)
  const across = v(forward.z,0,-forward.x).normalize().applyAxisAngle(forward,side*.215)
  const up = forward.clone().cross(across)
  const at = (x: number, y: number, z: number) =>
    centre.clone().addScaledVector(across,radius*x).addScaledVector(up,radius*y).addScaledVector(forward,radius*z)
  const iris = rig.joint(`eye${tag}`,centre,head)
  const top = rig.joint(`upperLid${tag}`,centre,head), bottom = rig.joint(`lowerLid${tag}`,centre,head)
  const brow = rig.joint(`brow${tag}`,arch(.47),head)

  const cornea = (r: number) => sqrt(Math.max(0,1-r*r))+.047*(1-ease(.37,.92,r))
  rig.draw('Eyes',`Chestnut iris ${tag}`,m => {
    m.patch(68,68,(u,t) => {
      const chart = disk(u,t), {a} = chart, r = sin(1.54*chart.r)
      const x = r*sin(a), y = r*cos(a)
      const ray = a+.041*sin(26*r+.28*sin(21*a))
      const spoke = .24*sin(49*ray) + .132*sin(122*ray) + .19*sin(28*ray+side)
      const inner = .523+.025*sin(11*a)+spoke*.022
      const velvet = blend(0x211417,0x485156,.46*ease(.01,.41,y))
      const amber = fade(d.iris,.86+spoke+.35*bell(r,.668,.062)-.4*y)
      const colour = blend(velvet,amber,ease(inner-.012,inner+.031,r))
      const rim = blend(colour,0x30191b,ease(.71,.845,r))
      return [at(x,y,cornea(r)),blend(rim,0xbda18a,ease(.858,.903,r)),iris]
    })
  })
  rig.draw('Eyes',`Reserved highlights ${tag}`,m => {
    for (const [x,y,w,h] of [[-.235,.313,.145,.17], [.217,.146,.054,.056]]) {
      m.patch(12,12,(u,t) => {
        const {a,r} = disk(u,t)
        const q = x + r*w*sin(a) + r*h*.26*cos(a), p = y + r*h*cos(a)
        return [at(q,p,cornea(Math.hypot(q,p))+.011),blend(0xfffdf3,0xede8d0,r**5),iris]
      })
    }
    m.pipe(0xcc9961,iris,t => .000083+.00048*sin(t*PI),t => {
      const a = 2.22 + .9*t, r = .619
      return at(r*sin(a),r*cos(a),cornea(r)+.013)
    })
  })

  const lid = (k: Side, u: number, t: number, lift=0) => {
    const lon = (u-.5)*3.055, outer = abs(sin(lon))**3
    const cut = (k > 0 ? .765 : -.604) - k*.156*outer
    const lat = cut + (k*1.87-cut)*t
    const r = 1.109+.177*t+.073*sin(PI*t*2.81)+lift
    return at(r*sin(lon),r*cos(lon)*sin(lat),r*cos(lon)*cos(lat))
  }
  rig.draw('Face',`Almond lids ${tag}`,m => {
    for (const k of sides) {
      const bone = k > 0 ? top : bottom
      m.patch(44,13,(u,t) => {
        const blush = blend(0x915747,k > 0 ? 0xf7dec1 : d.cream,ease(.016,.238,t))
        return [lid(k,u,t),blend(blush,d.fur,ease(.39,.91,t)),[bone,head,ease(.15,.95,t)]]
      })
      m.pipe(k > 0 ? 0x391f1a : 0x63352c,bone,u => .00056+(k > 0 ? .00134 : .00059)*sin(PI*u),
        u => lid(k,u,0,.019),42)
    }
    for (let i=0; i<34; i++) {
      const u = .115+.77*(i+rng())/34, root = lid(1,u,.029)
      const h = .0039 + rng()*.006, spread = u-.5+.19*(rng()-.5)
      m.pipe(0x412820,top,t => .00027*(1-.928*t),t => root.clone()
        .addScaledVector(forward,t*h).addScaledVector(up,h*(.66*t*t-.1*t))
        .addScaledVector(across,h*spread*t),5,4)
    }
  })
  rig.draw('Eyes',`Lid glints ${tag}`,m => {
    m.pipe(0xd4ab88,bottom,t => .00013+.00036*sin(PI*t),
      t => lid(-1,.18+t*.64,.02,.065),24,5)
  })
  rig.draw('Face',`Brush brows ${tag}`,m => {
    m.pipe(blend(d.saddle,0x63351e,.27),brow,t => .00038+.00127*sin(PI*t),
      t => arch(t).addScaledVector(forward,.00087),28,6)
    for (let i=0; i<38; i++) {
      const u = .83*(i+rng())/38, reach = .095+.073*rng(), lift = (-.003+.006*rng())
      m.pipe(fade(d.saddle,.48+.74*rng()),brow,t => .00047*(1-.917*t),t =>
        arch(u+t*reach).addScaledVector(up,lift+.0018*sin(PI*t))
          .addScaledVector(forward,.0027*t-.00038),6,4)
    }
  })
  const drop = bead(rig,bottom,`tear${tag}`,lid(-1,.5-.149*side,0,.052),.009,.042)

  return ({phase, turn=0, pitch=0, cry=0, blink}: RabbitPose) => {
    const squint = blink ?? 1-ease(.014,.102,abs(cos(phase*(.545+d.breath*.063)+d.seed*.1)))
    const closed = squint + (1-squint)*cry*(.3+.09*sin(7*phase))
    top.quaternion.setFromAxisAngle(across,.846*closed)
    bottom.quaternion.setFromAxisAngle(across,-.552*closed)
    iris.rotation.set(.064*pitch+.018*cos(phase*2.67),.091*turn+.027*sin(phase*1.27+d.seed),0,'YXZ')
    brow.rotation.z = side*(-.209*cry+.039*sin(phase*1.93))
    brow.position.y = brow.rest.y+.0037*cry-.0019*closed
    drop.scale.setScalar(Math.max(.001,cry*(.87+.13*sin(phase*6.45+side))))
  }
}
