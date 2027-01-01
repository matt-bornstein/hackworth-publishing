import type { RabbitPose } from '../rabbits'
import { bead, eye } from './eyes'
import { fleece } from './fleece'
import { muzzle } from './muzzle'
import { pinna } from './pinna'
import { bell, blend, ease, fade, mark, random, sides, spline, tau, v, type Joint, type Studio } from './studio'

const { cos, sin, PI } = Math

/** The vault and the two sides of the bridge are different curves. Shape the
 * cheeks below them before cutting the sockets and seating the lids. */
export function face(rig: Studio, head: Joint) {
  const {d} = rig, poll = head.at
  const widths = [.009,.079,.107,.126,.135,.132,.128,.121,.112,.098,.079,.055,.007]
  const front = [.023,.092,.121,.147,.161,.163,.151,.141,.131,.108,.083,.05,-.002]
  const rear = [.014,-.074,-.110,-.127,-.14,-.146,-.147,-.143,-.133,-.117,-.092,-.063,-.012]
  const height = (t: number) => {
    const y = -.108+.24*t
    return y*(y<0 ? d.chin : d.crown)
  }
  const at = (y: number) => (.108 + y/(y < 0 ? d.chin : d.crown))/.24
  const vault = (a: number,t: number) => {
    const c = cos(a), side = sin(a), y = height(t)
    const cheek = bell(y,-.037,.05)
    const width = spline(widths,t)*(1+(d.cheek-1)*(.54+.46*cheek)+.037*cheek*side*side)
    const stop = bell(c,1,.175)*bell(y,.017,.046)
    const z = spline(rear,t)*(1-c)*.5 + spline(front,t)*(1+c)*.5*(1+(d.bridge-1)*ease(.08,.83,c))
    return poll.clone().add(v(side*width,y,z-.0061*stop+.0042*cheek*bell(c,.48,.3)))
  }
  const orbits = sides.map(side => {
    const a = d.eyeAngle*side, t = at(d.eyeHeight), seat = vault(a,t)
    const out = vault(a+.0001,t).sub(seat).cross(vault(a,t+.0001).sub(seat)).normalize()
    return {side,seat,out}
  })
  const skull = (a: number, t: number) => {
    const p = vault(a,t)
    for (const {seat,out} of orbits) {
      const dist = p.distanceTo(seat)/d.eyeSize
      p.addScaledVector(out,-.018*bell(dist,0,.021)+.0026*bell(dist,.039,.009))
    }
    return p
  }
  fleece(rig,'Face','Vault, bridge and cheeks',(u,t) => {
    const a = tau*u, c = cos(a), y = height(t), p = skull(a,t)
    const eye = Math.min(...orbits.map(({seat}) => p.distanceTo(seat)))/d.eyeSize
    const brow = bell(eye,.034,.018)
    const blaze = bell(sin(a),0,rig.id === 'Cotton-tail' ? .216 : .099)*ease(.5,.97,c)*bell(y,.076,.056)
    const shadow = .38*ease(.007,.14,y)+.47*ease(.37,-.88,c)+.13*sin(a*11+13*t)*cos(8*t)
    const pale = ease(-.031,-.096,y)*ease(-.71,.72,c)
    const cheek = bell(y,-.035,.02)*bell(c,.543,.236)
    const warm = blend(blend(d.fur,d.saddle,shadow),0xe59068,.42*cheek)
    const ink = blend(warm,d.cream,.97*pale+.78*brow+.26*blaze)
    return [p,fade(ink,1+.034*sin(31*a+4*t)+.036*cos(13*a-26*t)-.43*bell(eye,0,.024)),head]
  },[104,66],1190,371,(u,t,p) => {
    if (orbits.some(({seat}) => seat.distanceTo(p)<.037*d.eyeSize)) return
    const a = u*tau, cheek = bell(t,.283,.19)
    if (t<.47 && cos(a)>.845) return
    return [v(.529*sin(a),-.34+ease(.33,.92,cos(a)), -1),.011+.012*cheek,.00195+.00145*cheek]
  })
  rig.draw('Face','Poll and widow’s peak',m => {
    const rng = random(721+d.seed)
    // The last small openings of the charts are covered under the poll
    // and chin; the roots of the crest go into the actual vaulted surface.
    m.oval(d.fur,head,vault(0,1).add(v(0,-.002,-.005)),v(.012,.0026,.012),9)
    m.oval(d.cream,head,vault(0,0).add(v(0,.0004,-.004)),v(.013,.0017,.011),8)
    for (let i=0; i<58; i++) {
      const a = .68*(rng()-.5), t = .728+rng()*.189, k = rng()
      const lift = rig.id === 'Mopsy' ? .015 : .008
      m.pipe(fade(d.saddle,.56+.74*k),head,q => (.00041+.00049*k)*(1-.94*q),
        q => skull(a+.123*q,t+.074*q).add(v(0,lift*q*q-.00057,.002*sin(PI*q)-.001)),8,4)
    }
  })
  const expression = orbits.map(({side,seat,out}) => {
    const brow = (u: number) => {
      const a = side*(d.eyeAngle-.323+.592*u)
      return skull(a,at(d.eyeHeight+.026+.009*sin(PI*u)+.006*u))
    }
    const look = eye(rig,head,side,seat,out,brow)
    const listen = pinna(rig,head,side)
    const drop = bead(rig,head,`chin bead ${mark(side)}`,skull(side*.946,at(-.053)),.0039,.016)
    return (p: RabbitPose) => {
      look(p)
      listen(p)
      drop.scale.setScalar(Math.max(.001,(p.wet ?? 0)*(.78+.21*sin(3.3*p.phase+side))))
    }
  })
  const {mouth,nose,move} = muzzle(rig,head)
  return {
    mouth,nose,
    express(p: RabbitPose) {
      move(p)
      for (const play of expression) play(p)
    },
  }
}
