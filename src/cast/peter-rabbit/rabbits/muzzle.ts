import type { RabbitPose } from '../rabbits'
import { fleece } from './fleece'
import {
  bell, blend, disk, ease, fade, mark, random, sides, spline, tau, v,
  type Joint, type Side, type Studio,
} from './studio'

const { abs, cos, sin, PI, sqrt } = Math

export function muzzle(rig: Studio, head: Joint) {
  const {d} = rig
  const at = (x: number, y: number, z: number) => v(x*d.cheek,y*d.chin,z*d.bridge).add(head.at)
  const nose = rig.joint('nose',at(0,-.026,.168),head)
  const hinge = at(0,-.069,.095)
  const lower = rig.joint('mandible',hinge,head), bite = rig.joint('bite',hinge,head)
  const mouth = rig.socket('mouth',at(0,-.07,.173),bite)

  // The nose is a notched heart. Pull down the centre and depress both
  // comma-shaped inlets in the same surface, rather than printing two dots.
  const nostril = (x: number,y: number) => {
    const lobe = abs(x)-.577, curl = y-.13-.71*lobe+.87*lobe*lobe
    const well = bell(lobe,0,.26)*bell(curl,0,.23)
    const pad = sqrt(Math.max(0,1-x*x-y*y))
    const p = at(.0184*x*(1+.39*y),-.026+.0119*y-.00198*bell(x,0,.171),
      .171+.0172*pad-.018*(1-pad)**2-.0039*well-.0012*bell(x,0,.11))
    return {p,well}
  }
  rig.draw('Muzzle','Rose nose and cleft',m => {
    m.patch(40,40,(u,t) => {
      const {a,r} = disk(u,t), y = r*cos(a)
      const {p,well} = nostril(r*sin(a),y)
      return [p,blend(blend(0xbd675d,0xf6b599,.52+.41*y),0x5b3023,ease(.055,.7,well)),nose]
    })
    for (const side of sides) {
      m.pipe(0x613124,nose,t => .00032+.00054*sin(PI*t),t => {
        const x = (t-.5)*.55
        return nostril(side*(.559+x),.13+.71*x-.87*x*x).p
      },14,6)
    }
    m.pipe(0xffe0c3,nose,t => .00011+.0005*sin(PI*t),t =>
      nostril(-.41+.35*t,.48+.051*sin(PI*t)).p,11,5)
    const split = (x: number,t: number) =>
      at(.021*x,-.035-.029*t,.178-.003*t+.003*sin(PI*t)-.027*x*x)
    m.patch(14,12,(u,t) => [split(2*u-1,t),d.cream,[nose,head,t]])
    m.pipe(0x754434,t => [nose,head,t],.0011,t => split(0,t))
  })

  const pads = sides.map(side => {
    const pad = rig.joint(`whiskerBed${mark(side)}`,at(.03*side,-.044,.118),head)
    const fan = rig.joint(`whiskerTips${mark(side)}`,at(.037*side,-.044,.166),pad)
    const skin = (a: number,t: number) => {
      const r = .031+.969*sin(PI*t)**.58
      return at(side*(.027-.006*t)+r*.037*sin(a),
        -.078+.06*t+.0028*side*sin(a),.135+.041*r*cos(a)+.004*t)
    }
    fleece(rig,'Face',`Ivory whisker pad ${mark(side)}`,(u,t) => {
      const a = tau*u
      const peach = blend(d.cream,0xf3b184,ease(.19,.94,side*sin(a))*.43*ease(.45,.77,t))
      return [skin(a,t),blend(peach,d.fur,.78*ease(.68,1,t)),pad]
    },[36,22],113,39+side,u => {
      if (cos(tau*u)<.2) return
      return [v(side,-.36,-.29),.0086,.0018]
    })
    rig.draw('Face',`Whisker roots and pen lines ${mark(side)}`,m => {
      const rng = random(d.seed+side*94)
      for (let j=0; j<15; j++) {
        const row = j%3, column = Math.floor(j/3)
        const a = side*(.035+.133*column+.06*(row%2)+.039*rng())
        const p = skin(a,.39+.117*row+.043*rng())
        const long = column === 4 || j===3, length = (long ? .164 : .057)+.06*rng()
        const height = .33*(row-1)+.35*rng()-.105, bow = .34+.41*rng()
        const ink = long ? 0x764a35 : j%2 ? 0xcd9862 : 0x91613d
        const width = long ? .00093 : .00046
        m.oval(0x966241,pad,p,v(.00147,.00123,.00122),4)
        m.pipe(t => blend(ink,0xf7dcb1,.22*t),t => [pad,fan,ease(0,.67,t)],t => width*(1-.959*t**1.27),t => {
          const arc = height*t + .56*t*(1-t) - .091*t*t
          return p.clone().add(v(side*t,arc,bow*t-.8*t*t).multiplyScalar(length))
        },21,5)
      }
    })
    return {pad,fan}
  })

  fleece(rig,'Face','Chin',(u,t) => {
    const a = tau*u, r = .022+.978*sin(PI*t)**.47
    return [at(.055*r*sin(a),-.11+.044*t,.111+.056*r*cos(a)),fade(d.cream,.871+.117*t),lower]
  },[38,18],87,379,u => cos(u*tau) > 0 ? [v(sin(u*tau),-.61,-.37),.009,.0011] : undefined)

  // The split upper lip, two enamel chisels and tongue are separate from
  // the chin. The food socket follows the middle of the opening, not a tooth.
  rig.draw('Muzzle','Lips, incisors and tongue',m => {
    for (const side of sides) {
      const lip = (t: number) => at(side*(.001+.047*t),-.061-.013*sin(PI*t*.91),.176-.017*t+.0039*sin(PI*t))
      m.patch(22,6,(u,t) => [lip(u).add(v(0,.018*t,-.027*t)),blend(0xf6ddbf,d.cream,t),head])
      m.pipe(0x603524,head,t => .00151-.00114*t**2,lip,22,7)
      m.patch(20,9,(u,t) => {
        const a = tau*u, w = spline([.56,1,.99,.949,.78,.076],t)
        return [at(side*.0047+.00455*w*sin(a),-.0638-.0125*t,.162+.004*w*cos(a)+.002*t),
          blend(0xe2ba8f,0xfff9da,ease(0,.49,t)),head]
      })
    }
    m.oval(0x74352f,lower,at(0,-.071,.145),v(.025*d.cheek,.006,.023*d.bridge),12)
    m.patch(26,12,(u,t) => {
      const a = tau*u, r = .02+.98*sin(PI*t)**.51
      return [at(.012*r*sin(a),-.073+.0039*r*cos(a)-.001*bell(sin(a),0,.16),.133+.035*t),
        blend(0x99544e,0xe89984,t),lower]
    })
    m.pipe(0x985849,lower,t => .00084+.00123*sin(PI*t),t =>
      at(.047*(t-.5),-.076+.003*sin(PI*t),.16+.009*sin(PI*t)),18,6)
  })
  return {
    mouth,
    nose:rig.socket('noseTip',nostril(0,.3).p,nose),
    move({phase, chew=0, cry=0, flat=0, pitch=0}: RabbitPose) {
      const cycle = 11.73*phase
      const open = chew*(.73+.27*sin(cycle))+.16*cry*(1+sin(7.52*phase))
      const twitch = .64*sin(13.21*phase+d.seed)+.36*sin(22.56*phase)
      nose.position.y = nose.rest.y + .00136*twitch + .0015*open
      nose.scale.set(1+.039*twitch,1-.039*twitch,1)
      lower.rotation.set(.267*open,.027*chew*cos(cycle),0)
      bite.rotation.copy(lower.rotation)
      bite.rotation.x *= .5
      bite.rotation.y *= .5
      pads.forEach(({pad,fan},i) => {
        const k: Side = sides[i]
        pad.rotation.set(-.029*open,k*(.025*open+.009*twitch),0)
        // Brush the free ends along the sand instead of driving them
        // through it; the follicles stay on the astonished little cheeks.
        fan.rotation.z = k*(.018*twitch+flat*(.24+.21*Math.max(0,pitch)))
      })
    },
  }
}
