import type { RabbitPose } from '../rabbits'
import { fleece } from './fleece'
import { bell, blend, ease, fade, mark, mix, sides, spline, tau, v, type Anchor, type Joint, type Side, type Studio } from './studio'

const { cos, sin, abs, PI } = Math

/** A deep, turned-back lip, a narrow root and a pair of cartilage ridges.
 * The dark tip goes round both sides of the blade. */
export function pinna(rig: Studio, head: Joint, side: Side) {
  const {d} = rig, tag = mark(side), i = side > 0 ? 0 : 1
  const base = head.at.clone().add(v(side*.047*d.cheek,.078*d.crown,-.041))
  const ear = rig.joint(`ear${tag}`,base,head)
  const end = rig.joint(`earTip${tag}`,base.clone().add(v(0,d.ear*.556,0)),ear)
  const bind = (t: number): Anchor => [ear,end,ease(.28,.862,t)]
  const skin = (a: number, t: number) => {
    const rim = sin(a), face = cos(a), taper = spline([.47,.61,.752,.91,.992,1,.89,.659,.026],t)
    const ridge = bell(abs(rim),.72,.12)*bell(t,.27,.266)
    const curl = .029*rim*rim+.0026*ridge+.007*side*rim
    const bowl = .0113*face + curl - .011*sin(PI*t) + .008*face*(1-t)
    return base.clone().add(v(
      d.cup*rim*taper + side*(.017*t+.009*sin(PI*t*1.12)),
      d.ear*(t+.056*t*t*sin(PI*t)),
      taper*bowl-.014*t+.004*sin(6*t+side),
    ))
  }
  fleece(rig,'Face',`Cupped pinna ${tag}`,(u,t) => {
    const a = tau*u, x = sin(a), c = cos(a)
    const inside = ease(.26,.711,c)*ease(.075,.246,t)*ease(.955,.803,t)
    const bright = bell(c,.3,.411)*bell(t,.46,.49)
    const margin = blend(d.fur,d.cream,.67*bright)
    const rim = blend(margin,d.saddle,.84*ease(.899,1,t)+.42*bell(c,.122,.143))
    const rose = blend(0xde907e,0xffdfcd,.29+.61*t-.14*x+.079*sin(13*t+3*x))
    return [skin(a,t),fade(blend(rim,rose,inside),.89+.109*c+.045*cos(17*a+11*t)),bind(t)]
  },[48,48],204,127+side,(u,t) => {
    const a = tau*u
    if (cos(a) > .636 && t>.19 && t<.89) return
    return [v(.14*sin(a),1,-.27),.012,.00143]
  })
  rig.draw('Face',`Pinna penwork ${tag}`,m => {
    for (const k of sides) {
      m.pipe(0x855138,bind,t => .00019+.00085*sin(t*PI),t => skin(k*1.506,t),47,5)
      m.pipe(t => blend(0x9a5244,0xffc9ac,t),bind,t => .00018+.00131*(1-t),t =>
        skin(k*(.19+.63*sin(PI*t)**.53),t).add(v(0,0,.00041)),55,6)
      for (let j=0; j<4; j++) {
        const height = .28+.12*j
        m.pipe(0xe8ac9b,t => bind(height-.176*t),t => .00045-.00038*t,t =>
          skin(k*(.715-.35*t),height-.176*t).add(v(0,0,.0003)),14,4)
      }
    }
    m.oval(d.saddle,end,skin(0,1),v(.00198,.00101,.00116),6)
  })

  return ({phase, hop=0, steps=0, turn=0, flat=0, ears=0, cry=0}: RabbitPose) => {
    const clock = phase*d.breath, run = tau*steps+side*.51
    const fold = Math.max(flat,ears)
    const flick = (.25+.77*Math.max(0,cos(.62*clock+side))**17)*sin(2.47*clock+side)
    const flop = rig.id === 'Flopsy' && side < 0 ? 1 : 0
    const bend = -d.dip[i]-.081*hop+.092*hop*sin(run)+.096*flick
    const splay = d.spread[i]+.32*cry+.139*flick-.13*turn*side
    ear.rotation.set(mix(bend,-1.53,fold), side*mix(.192+.081*side*sin(clock),.073,fold),
      -side*mix(splay,.298,fold),'ZXY')
    end.rotation.set(mix(-.046+.063*flick+.14*hop*sin(run-.6),-.085,fold),
      side*(.057+.048*flick),-side*mix(.046+.54*flop+.081*cry-.041*flick,.019,fold))
  }
}
