import type { Vector3 } from 'three'
import { disk } from '../../../cast/fitting/pattern'
import { bell, blend, ease, fade, random, v, type Joint, type Rig } from './armature'
import type { Pose } from './index'

const { sin, cos, abs, max, hypot } = Math

type Eye = {
  type: 'hound' | 'cat' | 'bird' | 'reptile'
  side: number
  centre: Vector3
  yaw: number
  radius: number
  iris: number
  rim: number
  tear?: boolean
}

/** Rotate around the horizontal diameter of the actual globe. The lids wrap
 * onto the socket, the wet edges and lashes ride with the closing margins,
 * and the iris can move without turning the socket. */
export function eye(rig: Rig, skull: Joint, detail: Eye) {
  const {type,side,centre,yaw,radius,iris,rim} = detail
  const reptile = type === 'reptile', bird = type === 'bird'
  const suffix = side === 1 ? 'L' : 'R'
  const forward = v(sin(yaw),0,cos(yaw)), across = v(cos(yaw),0,-sin(yaw))
  const at = (x: number, y: number, z: number) =>
    centre.clone().addScaledVector(across,radius*x).addScaledVector(forward,radius*z).add(v(0,radius*y))
  const globe = rig.joint(`eye${suffix}`,centre,skull)
  const upper = rig.joint(`upperLid${suffix}`,centre,skull)
  const lower = rig.joint(`lowerLid${suffix}`,centre,skull)
  const aperture = bird ? .97 : reptile ? .79 : .63
  const bottom = bird ? .86 : reptile ? .55 : .48
  const sclera = reptile ? 0x574928 : bird ? 0x231e1a : 0xceac91

  rig.draw(`Iris and cornea ${suffix}`,'cornea',m => {
    // The spoke roots interleave with a jagged, darker collarette. Crypts
    // and the limbal ring follow the pupil, not an eye-space decal.
    const resolution = bird ? 36 : 62
    m.patch(resolution,resolution,(u,t) => {
      const {a,r} = disk(u,t)
      const d = sin(1.56*r), x = d*sin(a), y = d*cos(a)
      const ray = a + .045*sin(d*33+side)
      const streak = sin(37*ray)+.7*sin(98*ray)+.23*sin(136*a)
      const pupil = hypot(x/(reptile ? .145 : bird ? .51 : type === 'cat' ? .32 : .405),
        y/(reptile ? .71 : bird ? .51 : type === 'cat' ? .39 : .405))
      const edge = .46+.042*sin(15*a)+.03*streak
      const slope = .81+.26*streak+.51*bell(d,edge,.07)-.61*bell(d,.79,.067)
      const colour = blend(0x100e0b,fade(iris,max(.09,slope)),ease(.93,1.09,pupil))
      const white = ease(.81,.91,d)
      const z = cos(1.56*r) + .074*(1-ease(.3,.88,d))
      return [at(x,y,z),fade(blend(colour,sclera,white),1-.38*ease(.05,.68,y)),globe]
    })
  })

  // Both edges meet just below the optical axis. The cut varies towards
  // the canthi; a heavy outer rim is characteristic of Nana's lower lid.
  const surface = (k: number, u: number, t: number, lift=0) => {
    const lon = (2*u-1)*1.53, cut = k > 0 ? aperture : -bottom
    const lat = cut + (k*1.91-cut)*t + side*.086*sin(lon)
    const r = 1.11 + .18*t + .066*sin(t*11) + lift
    return at(r*sin(lon),r*cos(lon)*sin(lat), r*cos(lon)*cos(lat))
  }
  rig.draw(`Lids ${suffix}`,reptile ? 'hide' : 'horn',m => {
    for (const k of [-1,1]) {
      const lid = k === 1 ? upper : lower
      m.patch(32,10,(u,t) => [surface(k,u,t),
        fade(rim,.71+.35*ease(.08,.36,t)+.09*cos(t*14)),[lid,skull,ease(.19,1,t)]])
      m.pipe(0x271714,lid,radius*.052,t => surface(k,t,0,.018),28,6)
    }
    if (!bird && !reptile) {
      const rng = random(721+side)
      for (let i=0; i<53; i++) {
        const u = .18 + (i+rng())*.64/53, p = surface(1,u,.034)
        const h = (.29+.31*rng())*radius, bend = (rng()-.5)*.31
        m.pipe(0x241c1a,upper,t => radius*(.0049-.0045*t),t =>
          p.clone().addScaledVector(forward,h*t).addScaledVector(across,h*t*(u-.5+bend))
            .add(v(0,h*(.47*t*t-.21*t))),5,4)
      }
    }
  })

  // Convex meniscus on the lower lash line. It catches real window and
  // firelight, and travels with the lid even when there is no falling drop.
  if (!bird && !reptile) rig.draw(`Wet margin ${suffix}`,'cornea',m => {
    m.patch(42,6,(u,t) => {
      const f = .054+.892*u, depth = .083*sin(Math.PI*u)*sin(Math.PI*t)
      const p = surface(-1,f,.091*t-.039,.048+depth)
      return [p,blend(rim,0x71362b,.52*ease(.22,.01,side*(u-.5))),lower]
    })
  })

  const drop = detail.tear ? rig.joint(`tear${suffix}`,surface(-1,.47,0,.084),lower) : undefined
  if (drop) rig.draw('The great red tear','moist',m => {
    const length = .024
    m.patch(24,16,(u,t) => {
      const a = Math.PI*2*u, w = .0062*(.03+sin(Math.PI*t)**.48)*(.25+1.18*t)
      const p = drop.at.clone().addScaledVector(across,w*sin(a))
        .addScaledVector(forward,w*cos(a)+.0003).add(v(0,-length*t,0))
      return [p,blend(0x823034,0xc95740,t),drop]
    })
  })

  return ({phase, sleep=0, turn=0, pitch=0, shake=0, tear=0}: Pose) => {
    const close = abs(sin(phase*(bird ? 1.28 : .78)+1.692+side*.004))
    const blink = max(sleep, 1-ease(.009,.099,close))
    const squint = blink + (1-blink)*(.13*tear+.12*shake)
    upper.quaternion.setFromAxisAngle(across,squint*(aperture+.094))
    lower.quaternion.setFromAxisAngle(across,-squint*(bottom-.06))
    globe.rotation.set(.081*sin(2.53*phase)+pitch*.09,turn*.11+.076*sin(1.94*phase),0,'YXZ')
    drop?.scale.setScalar(max(.001,tear))
  }
}
