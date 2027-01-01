import type { RabbitPose } from '../rabbits'
import { girth } from './body'
import type { Arm } from './limbs'
import { sleeve } from './sleeve'
import { bell, blend, ease, fade, mark, mix, sides, tau, v, type Anchor, type Joint, type Studio } from './studio'

const { cos, sin, PI } = Math

/** Three cuts in the same family of reds: a pinked, scalloped edge; a full
 * gathered back with a pointed collar; short double rows of cream piping. */
export function cloak(rig: Studio, spine: Joint, arms: Arm[]) {
  const flopsy = rig.id === 'Flopsy', mopsy = rig.id === 'Mopsy'
  const red = flopsy ? 0xe06f69 : mopsy ? 0xc35046 : 0xdc6562
  const edge = flopsy ? 0xf49783 : mopsy ? 0x933d39 : 0xffd0a2
  const hem = rig.joint('cloak hem',v(0,.542,0),spine)
  const seat = (t: number): Anchor => [hem,spine,ease(.047,.811,t)]
  const cut = (a: number,t: number,off=0) => {
    const gores = flopsy ? 9 : mopsy ? 14 : 7
    const wave = sin(a*gores+t*1.54)
    const low = (flopsy ? .301 : mopsy ? .285 : .34)+.018*cos(a)+(flopsy ? .014 : .004)*wave
    const y = mix(low,.746-.037*cos(a),t)
    const fold = (.0112*wave+.0032*sin(24*a-2*t))*(.41+.59*(1-t))
    const flare = (flopsy ? .037 : mopsy ? .025 : .016)*(1-t)**1.69
    const outside = .025+flare+fold+.045*bell(t,.72,.19)*sin(a)**2
    return girth(rig.d,a,y,outside+off)
  }
  rig.draw('Red cloak',`${rig.id} · gathered wool`,m => {
    m.patch(112,40,(u,t) => {
      const a = tau*u
      const light = .951+.094*sin(a*(flopsy ? 9 : mopsy ? 14 : 7)+1.54*t)
      return [cut(a,t),fade(red,light),seat(t)]
    })
    m.pipe(fade(red,.58),seat(0),.00296,u => cut(tau*u,0),123,6)
    for (const t of flopsy || mopsy ? [.044] : [.032,.054]) {
      m.pipe(edge,seat(t),.00137,u => cut(tau*u,t,.001),128,5)
    }
    for (const k of sides) m.pipe(fade(red,.65),seat,.00187,t => cut(k*.077,t),45)
  })
  for (const side of sides) {
    rig.draw('Red cloak',`Reverse and strings ${mark(side)}`,m => {
      const collar = (u: number,t: number) => {
        const a = side*mix(.039,PI,u)
        const drop = .083+(mopsy ? .134*bell(u,.104,.061) : .028*sin(PI*u))
        const p = cut(a,1-drop*t,.008+.009*sin(PI*t))
        p.y += (1-t)*.017
        return p
      }
      m.patch(48,10,(u,t) => [collar(u,t),blend(red,edge,.22+.47*t),spine])
      m.pipe(fade(red,.7),spine,.00194,u => collar(u,1),48)
      const tie = cut(0,.935,.011)
      m.patch(23,5,(u,t) => {
        const loop = sin(PI*u)
        const p = tie.clone().add(v(side*.051*loop,.021*sin(tau*u)+.014*(t-.5),.01*loop+.011*t))
        return [p,fade(edge,.87+.09*cos(3*t+u*12)),spine]
      })
      m.patch(6,19,(u,t) => {
        const wave = .13*t+.04*sin(PI*t)+.04*(u-.5)
        const f = .94-t*(flopsy ? .31 : .207)
        return [cut(side*wave,f,.019+.007*sin(t*10)),edge,seat(f)]
      })
      if (side>0) m.oval(red,spine,tie,v(.021,.015,.015))
    })
  }
  for (const arm of arms) sleeve(rig,arm,'Red cloak',red)
  return ({steps=0,hop=0,phase}: RabbitPose) => {
    hem.rotation.set(.047*hop*sin(tau*steps),.039*hop*cos(tau*steps),.021*sin(phase*rig.d.breath))
  }
}
