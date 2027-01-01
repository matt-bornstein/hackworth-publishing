import type { RabbitPose } from '../rabbits'
import { bead } from './eyes'
import { fleece } from './fleece'
import { bell, blend, ease, fade, mix, origin, spline, tau, v, type Studio } from './studio'
import type { Study } from './studies'

const { cos, sin, PI } = Math

/** All the jackets, waistbands and bibs use the same stations as the body. */
export function girth(d: Study, a: number, y: number, easeOut=0) {
  const t = (y-.124)/.674, x = sin(a), z = cos(a)
  const width = spline([.021,.124,.169,.177,.178,.166,.146,.132,.128,.125,.095,.084,.059],t)
  const depth = spline([.022,.118,.169,.187,.184,.176,.157,.146,.143,.127,.111,.095,.062],t)
  const axis = spline([-.014,-.021,-.012,-.003,.004,.017,.028],t)
  const waist = mix(d.rump,d.waist,ease(.18,.53,t))
  const build = mix(waist,d.chest,ease(.47,.79,t))
  const shoulder = bell(t,.764,.077)*x*x
  const belly = bell(t,.351,.196)*Math.max(0,z)
  return v(x*(width*(build+.074*shoulder)+easeOut),y,
    axis+z*(depth*(.714+.286*build+.053*belly)+easeOut))
}

export function trunk(rig: Studio) {
  const {d} = rig
  const spine = rig.joint('spine',v(0,.303,-.011))
  const head = rig.joint('head',v(0,.856,.042))
  const tail = rig.joint('tail',v(0,.215,-.191))
  fleece(rig,'Pelt','Haunches, saddle and bib',(u,t) => {
    const a = tau*u, x = sin(a), z = cos(a), y = .124+t*.674
    const p = girth(d,a,y)
    const plume = .048*sin(a*14+t*21)+.034*sin(a*11-t*35)
    const bib = ease(d.bib-.14,d.bib+.13,z+plume+.18*bell(t,.23,.22))
    const saddle = .54*ease(.53,-.74,z)+.115*cos(a*7+t*12)
    const under = blend(d.fur,d.saddle,saddle)
    const warm = blend(under,d.cream,bib*(.92-.18*bell(t,.721,.14)))
    const ink = fade(warm,.97+.029*sin(21*t-31*x)+.064*sin(a*21+t*14))
    return [p,ink,[spine,head,.71*ease(.854,.992,t)]]
  },[86,66],1740,433,(u,t) => {
    const a = tau*u
    if (t<.046) return
    const brush = .69+.38*bell(t,.32,.17)+.23*bell(t,.73,.1)
    return [v(.36*sin(a),-1,-.46),.027*brush,.0041*brush]
  })
  rig.draw('Pelt','Seat',m => m.oval(d.cream,spine,v(0,.13,-.014),v(.052,.008,.042),10))
  fleece(rig,'Pelt','Scut',(u,t) => {
    const a = tau*u, r = d.brush*(.023+.977*sin(PI*t)**.526)
    const p = v(.067*r*sin(a),(.133*t-.061)*d.brush,.064*r*cos(a)-.011*sin(PI*t)).add(tail.at)
    const stripe = ease(.63,.83,t+.091*cos(a))*ease(-1,-.21,cos(a))
    return [p,blend(0xfff9e9,d.saddle,.7*stripe),tail]
  },[42,26],357,119,(u,t) => [v(.34*sin(u*tau),t-.55,-.81),.021,.0046])
  const beads = [[.267,.41],[-.648,.534],[1.73,.315],[-1.431,.241],[3.05,.612]].map(([a,y],i) =>
    bead(rig,spine,`damp guard hairs ${i}`,girth(d,a,y,.002),.0036,.018+.003*(i%3)))

  return {
    spine,head,tail,
    place({phase, coat, hop=0, steps=0, flat=0, crouch=0, lean=0, turn=0, pitch=0, cry=0, wet=0}: RabbitPose) {
      const run = tau*steps, time = phase*d.breath+d.seed
      const pant = sin(time), shake = cry*sin(phase*14.78)
      const moving = hop*(1-flat), bob = d.bounce*moving
      const height = mix(.303-.042*lean,.287-.021*lean,crouch)
      const rise = .039*mix(sin(run)**2,1+sin(run-.51),crouch)
      const tilt = mix(.667*lean+.114*hop,1.397+.107*lean,crouch)
      spine.position.set(
        moving*.012*sin(run)*(1-crouch),
        mix(height,.167,flat)+.036*sin(PI*flat)+bob*rise,
        mix(-.011-.05*lean-.126*crouch,-.192,flat),
      )
      spine.rotation.set(mix(tilt,PI*.5,flat)+.046*bob*cos(run)+.008*shake,
        .036*moving*sin(run),.036*bob*cos(run)*(1-crouch),'YXZ')
      spine.scale.set(1+.08*flat+.004*pant,1+.006*pant,.996-.239*flat+.007*pant)
      // Counter-rotate the poll on all fours. On the sand the cheek is
      // supported by the forefeet and the long ears fold along the back.
      head.position.copy(origin(spine,head.at))
      head.position.y += mix(.057*crouch-.029*crouch*lean,.056,flat)+.0045*shake
      head.position.z += .028*crouch+.021*flat
      head.rotation.set(
        mix(pitch+.313*lean+.084*crouch,.22*pitch-.071,flat)+.049*bob*sin(run)+.014*pant+.024*shake,
        turn+.013*sin(time*.86), .021*sin(time*.66)+.053*cry+.017*shake,'YXZ')
      tail.position.copy(origin(spine,tail.at))
      tail.position.y -= .042*flat
      tail.rotation.set(.22+.28*crouch+.46*flat+.11*hop*cos(run),0,.074*sin(time)+.134*moving*sin(run))
      // The children wear short hems above their white brushes. Mother's
      // full-length skirt presses hers against her back as she bends.
      const tucked = coat === 'apron' || coat === 'outing'
      tail.scale.set(1,1,tucked ? .53 : 1)
      if (tucked) tail.position.z += .016+.049*lean
      beads.forEach((b,i) => b.scale.setScalar(Math.max(.001,wet*(.82+.17*sin(phase*5.32+i)))))
    },
  }
}
