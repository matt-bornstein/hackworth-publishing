import type { Vector3 } from 'three'
import type { Stage } from '../../../world/stage'
import { eye } from './eyes'
import { along, bell, blend, ease, fade, Figure, mix, profile, sides, tau, v,
  type Anchor, type Dye, type Joint } from './figure'

const { abs, cos, sin, PI } = Math

// Five flashes of orange under the silver wash in plate 47. Vary the
// vermilion saddles, depth of the belly and cut of the fork, not just size.
const shoal = [
  { back:0xed5316, flank:0xff9c19, depth:.96, streamer:.114, saddle:.56 },
  { back:0xf57417, flank:0xffb923, depth:.89, streamer:.093, saddle:.73 },
  { back:0xdb4312, flank:0xff7f15, depth:1.03, streamer:.11, saddle:.31 },
  { back:0xe34c16, flank:0xff8f21, depth:.98, streamer:.102, saddle:.21 },
  { back:0xe96a0e, flank:0xffaa28, depth:.93, streamer:.125, saddle:.44 },
]
type Study = typeof shoal[number]
type Fan = (u: number,t: number) => [Vector3,Anchor]

/** A pleated membrane, not a billboard. The support rays emerge from
 * the skin and divide near the curled margin; skin and rays share weights. */
function fin(fig: Figure, name: string, ink: Dye, fan: Fan, n: number) {
  fig.draw(name,'scale',m => {
    m.patch(4*n,19,(u,t) => {
      const [p,bind] = fan(u,t)
      const rim = .76*ease(.77,1,t)+.13*sin(n*tau*u)
      const wash = blend(ink,0xffdd8b,.13+.52*t+rim*.35)
      return [p,fade(wash,.926+.082*cos(n*tau*u)),bind]
    })
    for (let i=0; i<=n; i++) for (const fork of [false,true]) {
      if (fork && i===n) continue
      const line = (t: number) => {
        const f = fork ? .61+.38*t : t
        return fan((i+(fork ? .38*t : 0))/n,f)
      }
      const r = fork ? .00034 : i===0 || i===n ? .00103 : .00067
      m.pipe(t => blend(ink,0xffd26d,.67*t),t => line(t)[1],t => r*(1-.839*t),
        t => line(t)[0],fork ? 8 : 17,5)
    }
  })
}

function flanks(fig: Figure, d: Study, spine: Joint[]) {
  const shape = profile('z',[
    [-.111,.004,.067,.09],[-.091,.012,.059,.095],[-.064,.018,.05,.106],
    [-.031,.027,.036,.116],[.002,.035,.028,.123],[.032,.04,.024,.127],
    [.062,.038,.028,.125],[.087,.033,.037,.118],[.106,.027,.048,.107],
    [.126,.016,.06,.094],[.139,.006,.07,.082],
  ])
  const at = (u: number,t: number,h = 0) => {
    const a = tau*u, y = cos(a), p = shape(u,t)
    p.y = .078+(p.y-.078)*d.depth
    p.x += h*sin(a)
    p.y += h*y
    const belly = ease(-.544,-.951,y+.032*cos(8*a+34*t))
    const mark = bell(t+.026*sin(5*a+19*t),d.saddle,.092)*ease(-.44,.807,y)
    const gold = blend(d.flank,d.back,.37+.52*y+.183*mark)
    const tint = blend(gold,0xffecaf,.94*belly+.464*mark)
    return {p,tint,bind:along(spine,t)}
  }
  fig.draw('Silk belly','scale',m => {
    m.patch(74,54,(t,u) => {
      const {p,tint,bind} = at(u,t)
      return [p,tint,bind]
    })
  })
  fig.draw('Overlapping gold scales','scale',m => {
    const rows = 22
    for (let row=0; row<rows; row++) for (let j=0; j<17; j++) {
      const centre = (row+.5)/rows, t = .145+.0345*(j+.5*(row%2))
      const flicker = .83+.215*abs(cos(row*17.15+j*7.9))
      m.patch(8,8,(f,q) => {
        const side = 2*q-1, crown = 1-side*side
        const u = centre+.0306*side
        const z = t+.018-f*(.026+.027*crown)
        const ridge = .00012+.00092*f*crown+.00035*bell(f,.867,.087)
        const {p,tint,bind} = at(u,z,ridge)
        const bright = blend(tint,0xffefb2,bell(f,.84,.118)*crown*.43)
        const outline = .94-.193*f**14+.061*cos(q*16+2*f)
        return [p,fade(bright,outline*flicker),bind]
      })
    }
    for (const k of sides) for (let i=0; i<21; i++) {
      const {p,bind} = at(k*(.246+.018*sin(PI*i/20)),.137+.0255*i,.00156)
      m.oval(0xb1591c,bind,p,v(.00047,.00052,.0009),4)
    }
  })
  return at
}

function face(fig: Figure, head: Joint, d: Study, at: ReturnType<typeof flanks>) {
  const jaw = fig.joint('mandible',v(0,.076,.12),head)
  const mouth = fig.socket('mouth',v(0,.075,.144),jaw)
  fig.draw('Pursed lips','scale',m => {
    for (const k of sides) {
      const bone = k>0 ? head : jaw
      const lip = (f: number) => {
        const a = PI*(f-.5)
        return v(.0127*sin(a),.076+k*.00515*cos(a),.133+.011*cos(a))
      }
      m.pipe(t => blend(0xe26621,0xffcb84,.65*sin(PI*t)),bone,.00236,lip,25,8)
      m.patch(24,14,(u,t) => {
        const p = lip(u)
        p.x *= 1+.27*t
        p.y += k*t*.008*sin(PI*u)
        p.z -= t*.022
        return [p,blend(0xffb24c,d.flank,t),bone]
      })
      m.oval(0x853a23,bone,v(0,.076+k*.0014,.139),v(.0087,.0039,.0029),11)
      const nose = at(k*.112,.886,.0007)
      m.oval(0x983a15,head,nose.p,v(.0018,.001,.00154),6)
    }
  })
  const gills = sides.map(k => {
    const id = k>0 ? 'L' : 'R'
    const lid = fig.joint(`gill${id}`,v(.026*k,.073,.089),head)
    eye(fig,head,'fish',k,v(k*.026,.091,.106),1.227,.0105,0xffb135,0xff9830)
    const edge = (u: number,t: number) => {
      const arc = sin(PI*u)
      const q = mix(.775+.038*arc,.71-.096*arc,t)
      const {p} = at(k*(.113+.307*u),q,.00023+t*.00269*arc)
      return p
    }
    fig.draw(`Gill cover ${id}`,'scale',m => {
      m.patch(31,18,(u,t) => [edge(u,t),
        blend(d.flank,0xffd56e,.54*bell(t,.797,.136)+.157*cos(13*u)),[head,lid,ease(0,.7,t)]])
      m.pipe(0xac3f13,lid,.00086,u => edge(u,1),29,5)
      m.pipe(0xffe39d,lid,.00058,u => edge(u,.964),29,5)
    })
    return (gasp: number) => { lid.rotation.y = -.153*k*gasp }
  })
  return {mouth, breathe(gasp: number) {
    jaw.rotation.x = .215*gasp
    for (const open of gills) open(1-gasp)
  }}
}

function steering(fig: Figure, body: Joint, d: Study, k: number, front: boolean) {
  const id = (front ? 'pectoral' : 'pelvic')+(k>0 ? 'L' : 'R')
  const p = front ? v(k*.03,.058,.068) : v(k*.014,.036,.01)
  const pivot = fig.joint(id,p,body)
  fin(fig,id,d.back,(u,t) => {
    const spread = front ? .041 : .021
    const length = front ? .057 : .037
    const x = spread*(.49+.59*u)*t
    const y = (.008-.014*u)*(1-t)-t*(.01+.014*u)+.0011*cos(20*PI*u)*t
    const z = .012*(u-.5)-length*t*(1-.27*u+.225*sin(PI*u))
    return [p.clone().add(v(k*x,y,z)),pivot]
  },10)
  return (wave: number) => {
    pivot.rotation.set(.041*sin(wave+k),k*.288*cos(wave+.53*k),k*.15*sin(wave+.44*k))
  }
}

export function goldfish(s: Stage, variant: number) {
  const index = variant%shoal.length
  const d = shoal[index], fig = new Figure(s,'goldfish',index)
  const body = fig.joint('back',v(0,.078,.02))
  const head = fig.joint('head',v(0,.078,.073),body)
  const waist = fig.joint('waist',v(0,.078,-.033),body)
  const stem = fig.joint('tail',v(0,.078,-.086),waist)
  const joint = fig.joint('peduncle',v(0,.078,-.108),stem)
  const fork = fig.joint('fork',v(0,.078,-.151),joint)
  const spine = [joint,stem,waist,waist,body,body,body,head,head,head,head]
  const at = flanks(fig,d,spine)
  const lips = face(fig,head,d,at)
  const fins = sides.flatMap(k => [steering(fig,body,d,k,true),steering(fig,body,d,k,false)])
  const fringe: Fan = (u,t) => {
    const k = 2*u-1, lobe = .551+.449*abs(k)**.77
    const x = .0046*t*t*sin(4*t+u*PI)+.0012*cos(40*PI*u)*t
    const y = .078+k*(.01+.054*t)+.0044*t*sin(PI*u)
    const z = -.107-t*d.streamer*lobe
    return [v(x,y,z),[joint,fork,ease(.217,.857,t)]]
  }
  fin(fig,'Forked tail',d.back,fringe,20)
  const tip = fig.socket('tailTip',fringe(1,1)[0],fork)
  fin(fig,'Dorsal sail',d.back,(u,t) => {
    const z = .054-.117*u
    const y = .117-.016*u+.006*sin(PI*u)
    const p = v(.00121*t*cos(28*PI*u),y+t*(.038-.019*u),z-.024*t)
    return [p,[body,waist,ease(.33,.96,u)]]
  },14)
  fin(fig,'Anal fin',d.flank,(u,t) => {
    const p = v(.00107*cos(18*PI*u),.041+.019*u-.039*t,-.031-.036*u-.043*t)
    return [p,[waist,stem,ease(.32,.96,u)]]
  },9)
  return fig.mount(head,lips.mouth,tip,.316,p => {
    const {steps=p.phase*1.26,walk=1,tail=.59,turn=0,pitch=0} = p
    const wave = tau*steps, stroke = walk*(.64+.36*tail)
    body.rotation.z = .043*stroke*sin(wave)
    head.rotation.set(pitch,turn+.061*stroke*sin(wave+.67),0,'YXZ')
    waist.rotation.y = .138*stroke*sin(wave)
    stem.rotation.y = .219*stroke*sin(wave-.92)
    joint.rotation.y = .351*stroke*sin(wave-1.54)
    fork.rotation.y = .317*stroke*sin(wave-2.44)
    for (const steer of fins) steer(wave)
    lips.breathe(p.call ?? .5+.5*cos(p.phase*7.11+index))
  })
}
