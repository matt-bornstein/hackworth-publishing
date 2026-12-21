import { Euler, Quaternion, type Group, type Vector3 } from 'three'
import { path, type Duet } from './direction'
import { ease, hold, mix, peak, phase, ramp } from './phrasing'
import { type Player, point, vec } from './players'
import { wine } from './props'

const {sin,PI} = Math
const bank = vec(-1.33,.985,.24)
const edge = vec(-1.338,1.013,.315)
const horizontal = new Quaternion().setFromAxisAngle(vec(0,0,1),-PI/2)
const strike = new Quaternion().setFromAxisAngle(vec(0,0,1),-2.17)
const upright = new Quaternion()
const vertical = vec(0,1,0)
const upper = vec(0,.082,0)
const offered = vec(.001,1.132,.137)
const toast = vec(-.012,1.194,.122)

// Two grips on the straight part of the neck. The giver slides up the
// shaft before the receiver comes in from the side. Keep one closed grip
// in charge of the bottle throughout: blending the two departing hands
// would pull the glass down between them.
function transfer(a: Player, p: number, meet: number, away: number, centre: Vector3) {
  const contact = phase(meet)
  const duration = Math.abs(phase(away)-contact)
  const elapsed = Math.abs(phase(p)-contact)
  if (elapsed>=duration) return
  // The second offer lasts less than a third of a second; the first
  // straddles two paragraphs. Reserve the rest of each reach for the arm.
  const sweep = Math.min(.41,.46*duration)
  const t = ramp(elapsed,0,sweep)
  // Run this backwards for the receiving hand. The first 12 mm of
  // withdrawal follow the opening of the thumb. Only then can the
  // shaft pass freely between it and the fingertips, along local +X.
  const open = ramp(t,0,.62)
  const receiving = away<meet
  const gap = .012*ease(open,0,1)+(receiving ? .153 : .087)*ease(t,.36,1)
  // Fortunato reaches around the loop on the back of the flagon.
  // Roll the hand back to the shaft as the thumb settles opposite it.
  const yaw = a.fort && receiving ? mix(a.yaw,-2.06,ease(t,0,.54)) : a.yaw
  const back = receiving ? gap/(1+8*gap) : .023*ease(t,.62,1)
  const target = vec(-gap,0,-back).applyAxisAngle(vertical,yaw).add(centre)
  // Player.bottle eases curl from .12 to 1 between the two fitted poses.
  a.bottle(target,upright,1-ease(elapsed,sweep*.85,duration),1-.88*open,yaw)
}

function accept(a:Player, p:number, start:number, meet:number, end:Vector3) {
  transfer(a,p,meet,start,end)
}

function release(a:Player, p:number, meet:number, end:number, from:Vector3) {
  transfer(a,p,meet,end,from.clone().add(upper))
}

function fracture(p:number, broken:number, fall:number, body:Group, neck:Group, room:Group) {
  if (p<broken) {
    if (neck.parent!==body) body.add(neck)
    neck.position.set(0,.14,0)
    neck.quaternion.identity()
    return
  }
  if (neck.parent!==room) room.add(neck)
  const start = edge.clone().add(vec(0,.14,0).applyQuaternion(strike))
  const u = ramp(p,broken,fall)
  // The neck has broken, but it still exists. It falls clear of the stone
  // lip, strikes the paving, skips twice and rolls against the plinth.
  const v = ramp(u,.68,1)
  const skip = Math.abs(sin(v*PI*2.4))*.114*(1-v)**2
  neck.position.copy(start).lerp(vec(-1.034,.019,.634),1-(1-u)**1.4)
  neck.position.y = Math.max(.019,start.y+.12*u-2.164*u*u)+skip
  neck.rotation.set(.24*sin(PI*u),u*3.72,-2.17+(PI/2+2.17+2*PI)*u,'YXZ')
}

function liftLip(a:Player, angle:number) {
  const rotation = a.part('head').getWorldQuaternion(new Quaternion())
    .multiply(new Quaternion().setFromEuler(new Euler(-angle,0,-.044,'YXZ')))
  const lip = a.at('lips',0,-.004,.005)
  return { rotation, grip:lip.sub(vec(0,.14,0).applyQuaternion(rotation)) }
}

/** Two bottles, two quite different experiences. The Médoc is shared;
 * the flagon is emptied and becomes a baton. */
export function exchange(r:Duet, kind:'Medoc'|'De Grave') {
  const {s,m,f} = r
  const flagon = kind==='De Grave'
  const { root, neck, mouth, pour } = wine(s,kind)
  root.name = `Vintage · ${kind}`
  neck.name = `Glass · ${kind} neck`
  mouth.name = `Glass · ${kind} lip`
  const [reach,take,up,snap,fall,offer,meet,pass] = flagon
    ? [53.69,53.898,53.966,54.038,54.106,54.133,54.154,54.206]
    : [37.731,37.912,38.028,38.14,38.29,38.9,39.29,39.83]

  r.contact((p,t)=>{
    let fraction = .864
    let at: Vector3 = bank.clone(), rotation = horizontal.clone()
    if (p<meet) {
      const lifted = view(m)
      const target = path(p,[take,bank],[up,vec(-1.221,1.211,.329)],[snap,edge],
        [fall,lifted],[offer,offered])
      rotation.slerp(strike,peak(p,up,snap,fall))
      rotation.slerp(upright,ease(p,snap,fall))
      const slide = ease(p,fall,offer)
      const yaw = mix(1.68,m.yaw,ease(p,fall,offer))
      const hand = m.bottle(target.addScaledVector(upper,slide),rotation,ease(p,reach,take),1,yaw)
      if (p>=take) at=hand.addScaledVector(upper,-slide)
      accept(f,p,offer,meet,offered)
    } else if (p<pass) {
      release(m,p,meet,pass,offered)
      rotation.identity()
      at = f.bottle(offered,upright)
    } else if (flagon) {
      const drink = hold(p,pass,54.26,54.354,54.441)
      const lip = liftLip(f,mix(1.23,1.76,ease(p,54.256,54.355)))
      fraction *= 1-ease(p,54.254,54.354)
      const high = vec(.233,1.682,-.176)
      const put = vec(.848,.17,-.493)
      const target = path(p,[pass,offered],[54.26,lip.grip],[54.354,lip.grip],
        [54.441,view(f)],[54.582,f.local(-.215,.997,.384)],[54.655,high],[54.825,high],
        [55.16,view(f)],[55.43,f.local(-.26,1.06,.343)],[55.669,f.local(-.34,1.678,.232)],
        [55.863,f.local(-.081,1.269,.438)],[56.29,f.local(-.259,1.497,.38)],
        [57.21,view(f)],[58.561,f.local(-.33,1.316,.466)],[59.577,view(f)],[60.71,put])
      const toss = ramp(p,54.655,54.825), sweep = peak(p,55.48,55.685,55.88)
      rotation.identity().slerp(lip.rotation,drink)
      if (p>=54.655) {
        rotation.setFromEuler(new Euler(-2*PI*toss+.161*sweep,sweep*.827,-1.972*sweep,'YXZ'))
      }
      const free = toss>0 && toss<1
      const slide = ease(p,60.093,60.54)
      const hand = f.bottle(target.addScaledVector(upper,slide),free ? upright : rotation,
        1-ease(p,60.71,61.04),1-.91*sin(toss*PI))
      at = p>=60.71 ? put : hand.addScaledVector(upper,-slide)
      if (free) {
        at = high.clone()
        at.y += 4*toss*(1-toss)*.476
        at.x += .116*sin(toss*PI)
      }
    } else {
      const taste = hold(p,40.028,40.198,40.317,40.438)
      const lip = liftLip(f,1.416)
      fraction -= .216*ease(p,40.17,40.32)
      const mine = liftLip(m,1.431)
      const taken = hold(p,42.345,42.607,42.741,42.96)
      rotation.identity().slerp(lip.rotation,taste).slerp(mine.rotation,taken)
      if (p<42.04) {
        const his = path(p,[pass,offered],[40.028,view(f)],[40.198,lip.grip],[40.317,lip.grip],
          [40.439,view(f)],[41.439,f.local(-.249,1.54,.389)],[41.78,toast])
        const slide = ease(p,41.439,41.78)
        at = f.bottle(his.addScaledVector(upper,slide),rotation).addScaledVector(upper,-slide)
        accept(m,p,41.78,42.04,toast)
      } else {
        release(f,p,42.04,42.282,toast)
        const rest = vec(-1.336,1.07,.235)
        const to = path(p,[42.135,toast],[42.347,m.local(-.207,1.512,.391)],
          [42.607,mine.grip],[42.741,mine.grip],[43.114,rest])
        const hand = m.bottle(to,rotation,1-ease(p,43.114,43.272))
        at = p>=43.114 ? rest : hand
      }
      fraction -= .134*ease(p,42.61,42.77)
    }
    root.position.copy(at)
    root.quaternion.copy(rotation)
    fracture(p,snap,fall,root,neck,s.live)
    pour(p<snap,fraction,t)
  })
}

function view(a: Player) {
  return point(a.pivot,-.203,1.214,.387)
}
