import { bell, blend, ease, fade, mix, sides, spline, tau, v, type Anchor, type Joint, type Rig } from './armature'
import type { Pose } from './index'

const { cos, sin, PI } = Math
const linen = 0xfff6e3, tape = 0x46586b, brass = 0xc8934d

/** A gathered cap with a flat band against the head, a raised crown and
 * a double-turned ruffle. Keep the ears outside it, free to flick. */
export function bonnet(rig: Rig, head: Joint) {
  const p = (x: number,y: number,z: number) => head.at.clone().add(v(x,y,z))
  const crown = rig.joint('bonnet',p(0,.111,.024),head)
  const ribbons = sides.map(k => rig.joint(k>0 ? 'ribbonL' : 'ribbonR',p(k*.129,.108,.084),head))
  const band = (a: number,t: number,r=0) => {
    const rise = .021*cos(a)+.007*cos(2*a)
    return p((.128-.006*t+r)*sin(a),.088+.023*t+rise,.017+(.135-.007*t+r)*cos(a))
  }
  const cap = (a: number,t: number) => {
    const gather = sin(22*a+2.14*t)+.34*cos(39*a-3.43*t)+.19*sin(64*a+t)
    const fold = .0092*gather*(1-ease(.23,.95,t))
    const fullness = spline([1,1.154,1.162,1.052,.78,.396,.017],t)
    const height = spline([.109,.139,.167,.2,.227,.242,.246],t)
    return p((.122*fullness+fold)*sin(a),height+.026*cos(a)*(1-t)+.007*sin(7*a)*sin(PI*t),
      .017-.041*t+(.128*fullness+fold)*cos(a))
  }
  const bind = (t: number): Anchor => [head,crown,ease(.06,.82,t)]
  const flounce = (a: number,t: number) => {
    const fold = sin(29*a+1.2*t)+.28*cos(58*a+.84*t)
    const q = band(a,.88,.033*t+.006*fold*t)
    q.y += t*(.005+.014*fold)+.0052*sin(PI*t)
    return q
  }
  rig.draw('Gathered cambric','cambric',m => {
    m.patch(168,29,(u,t) => {
      const a = tau*u
      const ink = fade(linen,.905+.083*t+.077*cos(22*a+t*2.14))
      return [cap(a,t),ink,bind(t)]
    })
    m.oval(linen,crown,p(0,.245,-.024),v(.009,.003,.009))
    m.patch(112,7,(u,t) => [band(tau*u,t,.0018*cos(12*t)),fade(linen,.89+.103*sin(PI*t)),head])
    m.patch(232,12,(u,t) => [flounce(tau*u,t),fade(linen,.88+.11*sin(u*29*tau+1.2*t)),head])
    for (const edge of [0,1]) m.pipe(linen,head,.002,u => band(tau*u,edge),112)
    m.pipe(linen,head,.00155,u => flounce(tau*u,1),298)
    // Corded radial seams, then open picots, not a texture of punched holes.
    for (let i=0; i<8; i++) {
      const a = (i+.38)*tau/8
      m.pipe(0xf2dfc5,bind,.0016,t => cap(a,t),26,6)
    }
    for (let i=0; i<87; i++) {
      const phase = tau*i/87
      m.pipe(linen,head,.00071,t => flounce(phase+.027*sin(tau*t),1.094-.122*cos(tau*t)),10,5)
    }
  })
  rig.draw('Petersham ties','cambric',m => {
    m.patch(103,4,(u,t) => [band(tau*u,.237+.309*t,.0026),tape,head])
    for (let j=0; j<118; j++) {
      m.pipe(linen,head,.00048,t => band(tau*(j+.64*t)/118,.438,.003),3,4)
    }
    sides.forEach((k,i) => {
      const ribbon = ribbons[i], knot = ribbon.at
      m.oval(tape,head,knot,v(.012,.008,.014))
      for (const loop of sides) {
        m.patch(21,5,(u,t) => {
          const w = t-.5, arch = sin(PI*u)
          const q = knot.clone().add(v(k*(.016*arch+.0063*sin(u*tau)+w*.014),
            loop*.031*arch-w*.011,.037*arch+.008*cos(PI*w)+.011*loop*sin(u*tau)))
          return [q,fade(tape,.91+.071*cos(u*11)),head]
        })
        m.patch(6,23,(u,t) => {
          const w = 2*u-1
          const q = knot.clone().add(v(k*(.023*sin(2.1*t)+.008*cos(3*w)*t),-.162*t+.011*loop*t,
            .016*t+.027*sin(3*t)+.018*loop*t+w*.009+.003*cos(13*t)))
          return [q,blend(tape,0x798b95,.41*bell(w,0,.193)),[head,ribbon,ease(0,.43,t)]]
        })
      }
    })
  })
  return ({phase,stride=0,walk=0,shake=0}: Pose) => {
    crown.rotation.set(.027*walk*sin(2*tau*stride-.82),.038*shake*sin(19*phase),.049*shake*cos(19*phase))
    ribbons.forEach((r,i) => r.rotation.set(.096*walk*sin(tau*stride+i),0,.24*shake*cos(17*phase+i)))
  }
}

/** A separate working collar. The stitched return and the brass D share a
 * pivot; the chain socket is on the far side of the D, not inside the fur. */
export function collar(rig: Rig, neck: Joint, head: Joint) {
  const axis = head.at.clone().sub(neck.at).normalize()
  const front = v(0,-axis.z,axis.y)
  const centre = neck.at.clone().lerp(head.at,.48)
  const at = (a: number,t: number,lift=0) => {
    const c = cos(a), w = .184-.009*t+lift
    return centre.clone().addScaledVector(axis,.052*(t-.5)).add(v(w*sin(a),0,0))
      .addScaledVector(front,c*w*(c>0 ? 1.163 : 1))
  }
  const seat = at(PI,.44,.014), ring = rig.joint('chain ring',seat,neck)
  const loop = (a: number) => seat.clone().add(v(.035*sin(a),0,0)).addScaledVector(front,-.031*(1-cos(a)))
  rig.socket('collar',loop(PI),ring)
  rig.draw('Oxhide collar','hide',m => {
    for (const side of [0,.006]) m.patch(86,6,(u,t) =>
      [at(u*tau,t,side),fade(0x7d3524,.86+.16*sin(PI*t)),neck])
    for (const edge of [0,1]) {
      m.pipe(0x48261f,neck,.0036,t => at(tau*t,edge,.003),86,7)
      for (let i=0; i<137; i++)
        m.pipe(0xdbc491,neck,.00069,t => at(tau*(i+.71*t)/137,mix(.093,.907,edge),.0061),3,4)
    }
    m.patch(16,6,(u,t) => [at(PI+.278*(u-.5),t,.008),0x5b3026,neck])
    for (let j=0; j<4; j++) m.oval(0x2e1a18,neck,at(1.24+j*.112,.51,.006),v(.004,.004,.004))
  })
  rig.draw('Chain D, tongue and buckle','brass',m => {
    m.pipe(brass,ring,.0042,t => loop(t*tau),38,9)
    for (const edge of sides) {
      m.pipe(brass,neck,.0038,t => at(.74+.165*edge,t,.011),10,8)
      m.pipe(brass,neck,.0038,t => at(.74+.33*(t-.5),.5+.548*edge,.011),14,8)
      m.oval(brass,neck,at(PI+edge*.089,.529,.011),v(.005,.005,.005))
    }
    m.pipe(brass,neck,.0024,t => at(.561+t*.33,.5,.011+.006*sin(t*PI)),9,8)
    for (let j=0; j<15; j++) {
      const a = tau*j/15
      if (a>.5 && a<1.78) continue
      m.oval(brass,neck,at(a,.512,.0068),v(.0067,.0067,.0067),7)
    }
  })
  return ({stride=0,walk=0,shake=0,phase,lap=0}: Pose) => {
    ring.rotation.x = .24*sin(tau*stride)*walk+.105*shake*sin(18*phase)-.19*lap
  }
}
