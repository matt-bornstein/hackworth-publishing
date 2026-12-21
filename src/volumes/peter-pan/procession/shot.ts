import { Euler, Quaternion, type Group } from 'three'
import { ease, hold, mix, peak, point, ramp, vec, type Direction, type Performer } from '../direction'
import { quiver } from './gear'
import { lodged } from './landing'
import { east } from './steps'

const { atan2, hypot, PI, sin } = Math
const zAxis = new Quaternion().setFromAxisAngle(vec(1, 0, 0), east)
const inward = new Quaternion().setFromAxisAngle(vec(1, 0, 0), -east)

/** One bow and one arrow all the way from the sling to the brass. Keep
 * the whole drawing operation in the *current* palms; no saved release
 * transform that could go stale when the user seeks across the shot. */
export function bowman(d: Direction, a: Performer, acorn: Group,
  cues: { take: number; ready: number; quick: number; fit: number; bow: number;
    clear: number; fire: number; strike: number; land: number }) {
  const { take, ready, quick, fit, bow: fitted, clear, fire, strike, land } = cues
  const { bow, arrow, sling } = quiver(d, a)
  const start = d.phase(fire)
  return (p: number, t: number) => {
    sling(1 - ease(p, take, ready))
    if (p < take) return
    const shoulder = ease(p, take, ready)
    const transfer = ease(p, ready, quick)
    const seat = ease(p, fit, fitted)
    const raise = hold(p, fit, clear, strike, land)
    // Keep the bow elbow bent until the drawing hand has taken up the
    // slack. Fully extending before the pull puts the nock out of reach.
    const pull = d.u(p, fitted, fire)
    const reach = raise * (.71 + .29 * ease(pull, 0, .36))
    const draw = pull * (1 - ease(t, start, start + .066))
    const pluck = peak(t, start, start + .102, start + .29)
    const relax = ease(p, strike, land)
    const pointOfImpact = point(acorn.getObjectByName('face')!)
    const left = a.local(.31 + .114 * reach, 1.05 + .582 * reach - .028 * pluck, .24 + .07 * reach)
    // Bring the lower limb past the left elbow, clear of his fur cape.
    left.lerp(a.local(.51, 1.24, -.014), sin(shoulder * PI))
    const palm = a.hand('left', left, shoulder, .96)
    bow.position.lerp(palm, shoulder)
    const hanging = new Quaternion().setFromEuler(new Euler(.15, a.yaw, -.2, 'YXZ'))
    // The rest is off centre. Two corrections align the actual groove,
    // rather than the origin of the grip, with the heart of the button.
    const turn = new Quaternion()
    const aim = pointOfImpact.clone().sub(bow.position)
    for (let j = 0; j < 3; j++) {
      turn.setFromEuler(new Euler(-atan2(aim.y, hypot(aim.x, aim.z)), atan2(aim.x, aim.z), .04, 'YXZ'))
      aim.copy(pointOfImpact).sub(bow.position).sub(vec(.018, .05, 0).applyQuaternion(turn))
    }
    bow.quaternion.slerp(hanging.slerp(turn, raise), shoulder)
    bow.userData.draw(draw)
    const nock = point(bow.getObjectByName('nock')!)
    const forward = vec(0, 0, 1).applyQuaternion(bow.quaternion)
    const level = bow.quaternion.clone().multiply(zAxis)
    if (p < fire) {
      const loose = a.local(-.25 * (1 - seat), 1.12 + .35 * sin(transfer * PI), .19)
      // He holds the loose arrow by the serving, not by the point.
      const pulling = a.hand('right', loose.lerp(nock, seat), transfer, .7, .51)
      const free = new Quaternion().setFromEuler(new Euler(.53, a.yaw, .29, 'YXZ'))
      arrow.quaternion.slerp(free.slerp(level, seat), transfer)
      const target = pulling.lerp(nock, seat).add(vec(0, .27, 0).applyQuaternion(arrow.quaternion))
      arrow.position.lerp(target, transfer)
    } else {
      const run = ramp(t, start, d.phase(strike))
      const freed = point(bow, .018, .05, -.455)
      a.hand('right', freed.clone().lerp(a.local(-.35, 1.34, .196), ease(run, 0, .31)), 1 - relax, .68 * (1 - ease(run, 0, .19)))
      if (p >= strike) {
        lodged(acorn, arrow)
        return
      }
      // The string accelerates the shaft through the first .315 m. Match
      // its moving nock exactly, then let the vanes follow a shallow arc.
      const tip = freed.addScaledVector(forward, .61)
      const flight = ramp(t, start + .066, d.phase(strike))
      tip.addScaledVector(forward, .315 * (1 - draw)).lerp(pointOfImpact, flight)
      tip.y += .046 * sin(PI * flight)
      arrow.quaternion.copy(level).slerp(acorn.quaternion.clone().multiply(inward), flight)
      arrow.position.copy(tip).sub(vec(0, .34, 0).applyQuaternion(arrow.quaternion))
    }
  }
}

// Maintain +Y along the body while banking from the downward flight into
// the final roll. Euler interpolation through a standing pose would send
// her feet through the ground and the arrow through the dress.
export function flutter(wendy: Performer, u: number) {
  const pitch = new Quaternion().setFromEuler(new Euler(.67, -2.25, 0, 'YXZ'))
  const back = new Quaternion().setFromEuler(new Euler(-east, east, 0, 'YXZ'))
  const wobble = sin(PI * u)
  wendy.place(mix(.69, .62, u) - .275 * sin(2 * PI * u), .65 * (1 - u) + .122 * wobble, 0,
    mix(2.42, .12, u) + .39 * wobble + .064 * sin(4 * PI * u))
  wendy.pivot.quaternion.copy(pitch).slerp(back, ease(u, 0, .937))
  wendy.pivot.rotateZ(.16 * sin(4 * PI * u) * wobble)
  wendy.fly(1 - ease(u, .32, .97), .19 + .61 * wobble)
  wendy.rest(ease(u, .55, 1))
  wendy.mood.lids = ease(u, 0, .49)
  wendy.mood.jaw = .11 * wobble
  wendy.mood.wind = .71 * wobble
}

export function dropHat(wendy: Performer, hat: Group, u: number) {
  hat.visible = wendy.visible
  const grip = wendy.grip('right')
  hat.rotation.set(PI * (1 - u), mix(wendy.yaw + PI, -.31, u), .35 * sin(PI * u), 'YXZ')
  const rim = vec(0, 0, .142).applyQuaternion(hat.quaternion)
  hat.position.copy(grip).sub(rim).lerp(vec(1.78, .012, -1.55), u)
  hat.position.y += .45 * sin(u * PI)
}
