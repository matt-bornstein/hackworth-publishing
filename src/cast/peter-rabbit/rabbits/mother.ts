import type { RabbitPose } from '../rabbits'
import { girth } from './body'
import type { Arm } from './limbs'
import { sleeve } from './sleeve'
import { bell, blend, ease, fade, mix, sides, spline, tau, v, type Anchor, type Joint, type Studio } from './studio'

const { sin, cos, PI, abs } = Math
const cotton = 0xfff7e5, lace = 0xd9d3c7, alice = 0x98b2cd, seam = 0x637b97
const poppy = 0xd65d3b, rust = 0xa83e2a

/** The rim stands back from both free ears. The large soft hood is cut
 * around a face opening, with a fold on each side level with the cheeks. */
function hood(rig: Studio, head: Joint) {
  const at = (a: number,t: number) => {
    const x = sin(a), y = cos(a), r = .038+.962*cos(t*PI*.5)
    const turn = bell(y,.034,.153), crease = .008*sin(17*a+2*t)+.006*cos(8*a-3*t)
    const radius = r*(.167+turn*.029+crease)
    return head.at.clone().add(v(
      x*radius,
      y*radius*.924-.013-.022*sin(PI*t)+.017*turn,
      -.07-.048*y-(.132-.047*y)*sin(.5*PI*t)+.021*turn*(1-t)+r*crease,
    ))
  }
  rig.draw('Outing','Double-lined red hood',m => {
    m.patch(112,25,(u,t) => {
      const a = u*tau
      const fold = .94+.116*sin(17*a+2*t)+.036*cos(8*a-3*t)
      return [at(a,t),fade(poppy,fold),head]
    })
    m.pipe(rust,head,.00318,t => at(tau*t,0),131,7)
    for (const h of [.033,.077]) m.pipe(cotton,head,h<.07 ? .00274 : .00143,t => at(tau*t,h),132,6)
    m.oval(rust,head,at(0,1),v(.012,.014,.008))
  })
}

function cape(rig: Studio, spine: Joint) {
  const at = (a: number,t: number) => {
    const wave = .0061*sin(11*a+t*4)+.0035*cos(16*a-3*t)
    const y = mix(.54+.072*cos(a)+.009*cos(a*7),.76-.026*cos(a),t)
    const fullness = .04+.118*sin(a)**2+.031*(1-cos(a))
    const shoulder = fullness*(1-t)**.594
    return girth(rig.d,a,y,.024+shoulder+wave)
  }
  rig.draw('Outing','Cape over the wool bodice',m => {
    m.patch(116,24,(u,t) => {
      const a = tau*u, fold = .944+.071*sin(11*a+t*4)
      return [at(a,t),fade(poppy,fold),spine]
    })
    m.pipe(rust,spine,.00242,t => at(t*tau,0),121)
    m.pipe(cotton,spine,.00253,t => at(t*tau,.05),127)
    for (const side of sides) {
      m.pipe(rust,spine,.00158,t => at(side*.056,t),27)
      m.patch(7,19,(u,t) => {
        const p = at(side*(.066+.214*t+.056*(u-.5)),.811*(1-t))
        p.z += .012+.007*sin(PI*t)
        return [p,fade(poppy,.938+.122*cos(u*7)),spine]
      })
    }
    m.oval(rust,spine,at(0,.763),v(.025,.019,.017))
  })
}

export function dressmaker(rig: Studio, spine: Joint, head: Joint, arms: Arm[]) {
  const {d} = rig
  const hem = rig.joint('swishing skirt',v(0,.053,0))
  const sash = rig.joint('apron bow',v(0,.526,-.192),spine)
  const seat = (t: number): Anchor => [hem,spine,ease(.237,.911,t)]
  const skirt = (a: number,t: number,extra=0) => {
    const pleat = sin(19*a+2.28*t)+.39*cos(29*a-t*4)
    const cut = .92+.08*sin(a)**2
    const w = spline([.245,.263,.271,.266,.248,.219,.175],t)+extra
    const bustle = .047*bell(t,.477,.314)*ease(.25,-.694,cos(a))
    const radius = (w+bustle)*cut+(.009+.003*bell(t,.841,.157))*pleat
    const low = .053+.009*sin(5*a)+.004*cos(11*a)
    return v(radius*sin(a),mix(low,.529,t),radius*cos(a)+.007)
  }
  const waist = (a: number,t: number,off=0) =>
    girth(d,a,mix(.501,.757-.037*cos(a),t),.019+off+.0034*sin(17*a+3*t))
  for (const home of [true,false]) {
    const layer = home ? 'House dress' : 'Outing', top = home ? alice : 0xe0dacc
    rig.draw(layer,home ? 'Periwinkle dress' : 'Rose and saffron stripes',m => {
      m.patch(home ? 144 : 240,34,(u,t) => {
        const a = tau*u, fold = .939+.082*sin(19*a+2.28*t)
        const stripe = cos(26*a)
        const cloth = blend(0xc57356,0xf2bf71,ease(-.24,.081,stripe))
        const silk = blend(cloth,0xffdfa6,bell(stripe,.69,.118))
        return [skirt(a,t),fade(home ? alice : silk,fold),seat(t)]
      })
      m.pipe(home ? seam : 0x956044,seat(0),.00387,u => skirt(tau*u,0),143)
      m.pipe(fade(top,1.19),seat(.028),.00114,u => skirt(tau*u,.028,.0011),143,5)
      m.patch(92,24,(u,t) => [waist(tau*u,t),fade(top,.98+.054*sin(17*tau*u+3*t)),spine])
      for (const a of [1.75,PI,tau-1.75]) m.pipe(fade(top,.676),spine,.00146,t => waist(a,t),23,5)
    })
    // In the wood the pinafore is hitched up on one side to expose
    // the saffron stripes. At the stove both corners fall to her ankles.
    rig.draw(layer,home ? 'Long apron' : 'Hitched pinafore',m => {
      const linen = (u: number,t: number) => {
        const x = 2*u-1, corner = .125*abs(x)**9
        const hitch = home ? 0 : .268+.178*bell(x,-.433,.347)
        const f = mix(.084+corner+hitch,.997,t), a = x*mix(1.02,1.284,t)
        return {p:skirt(a,f,.012+.0035*sin(7*a+t*6)),bone:seat(f)}
      }
      m.patch(77,29,(u,t) => {
        const {p,bone} = linen(u,t)
        return [p,fade(cotton,.944+.065*sin(38*u+t*4)),bone]
      })
      for (const t of [0,.018]) m.pipe(t ? cotton : lace,u => linen(u,t).bone,
        t ? .00119 : .00211,u => linen(u,t).p,83,6)
      for (const edge of [0,1]) m.pipe(lace,t => linen(edge,t).bone,.00211,t => linen(edge,t).p,33)
    })
    for (const arm of arms) sleeve(rig,arm,layer,top)
  }
  rig.draw('Apron','Gathered bib and waistband',m => {
    const bib = (u: number,t: number) => {
      const a = (u-.5)*(1.46+.47*t), tuck = .0031*sin(62*u+3.4*t)*(1-t)
      return waist(a,t,.014+tuck)
    }
    m.patch(52,18,(u,t) => [bib(u,t),fade(cotton,.974+.039*cos(62*u+3.4*t)),spine])
    for (const edge of [0,1]) {
      m.pipe(lace,spine,.00194,t => bib(edge,t),28,6)
      m.pipe(lace,spine,.00144,u => bib(u,edge),48,6)
    }
    m.patch(104,6,(u,t) => [waist(tau*u,t*.111,.028),blend(lace,cotton,t),spine])
    for (const edge of [0,.111]) m.pipe(lace,spine,.00194,u => waist(tau*u,edge,.028),112,6)
  })
  rig.draw('Apron','Crossed straps and looped tape',m => {
    for (const k of sides) {
      const strap = (u: number,t: number) =>
        waist(k*(.924+2.34*t+.097*(u-.5)),1-t*t,.014+.004*sin(PI*t))
      m.patch(6,36,(u,t) => [strap(u,t),cotton,spine])
      for (const u of [0,1]) m.pipe(lace,spine,.00117,t => strap(u,t),39,5)
      m.patch(31,7,(u,t) => {
        const loop = sin(PI*u), w = t-.5
        const p = v(k*(.104*loop+.008*w),.03*sin(tau*u)+.039*loop+w*.017,
          -.031*loop-.017*w+.012*sin(tau*u)).add(sash.at)
        return [p,fade(cotton,.93+.063*sin(9*u+3*t)),sash]
      })
      m.patch(7,25,(u,t) => {
        const flutter = .006*sin(6*t+3*u), w = u-.5
        const p = v(k*(.088*t+w*.027),-.147*t+.014*sin(PI*t)+.012*k*t,-.128*t+flutter)
        return [p.add(sash.at),blend(lace,cotton,.421+.46*sin(PI*u)),sash]
      })
    }
    m.oval(lace,sash,sash.at,v(.02,.014,.012))
  })
  hood(rig,head)
  cape(rig,spine)
  return ({hop=0,steps=0,phase}: RabbitPose) => {
    const sew = sin(steps*tau)
    hem.rotation.set(.019*hop*sew,.037*hop*sew,.026*hop*cos(tau*steps))
    sash.rotation.set(.073*hop*cos(tau*steps),0,.025*sin(2.69*phase)+.079*hop*sew)
  }
}
