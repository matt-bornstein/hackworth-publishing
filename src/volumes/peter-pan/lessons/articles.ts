import { CatmullRomCurve3, Quaternion, TubeGeometry, type Group, type Vector3 } from 'three'
import { mesh } from '../../../world/workshop'
import { ease, hold, mix, point, vec, type Hand, type Performer } from '../direction'
import { eyes, type Room } from './room'

const { sin } = Math
const rotation = (a: Performer, joint: string) => a.part(joint).getWorldQuaternion(new Quaternion())

// A grip is the centre of an imaginary handle. Small objects sit between
// opposing fingertips instead. Use the *current* knuckles for the direction
// across the hand, including when it turns from palm down to palm up.
export function handFrame(a: Performer, side: Hand) {
  const k = side === 'left' ? 'L' : 'R'
  const forward = a.at('f31' + k).sub(a.at('hand' + k)).normalize()
  const palm = a.at('f21' + k).sub(a.at('f51' + k)).cross(forward)
    .normalize().multiplyScalar(side === 'left' ? -1 : 1)
  const across = forward.clone().cross(palm).multiplyScalar(side === 'left' ? -1 : 1)
  return { forward, palm, across }
}

/** The proximal joint carries most of the opposition; allow the nail
 * phalanx very little extra travel. Work in each joint's parent frame so
 * this adjustment is valid even in a banking turn. Never translate bones. */
function fingertip(a: Performer, digit: string, goal: Vector3, weight: number) {
  const joints = [1, 2, 3].map(i => a.part(`f${digit[0]}${i}${digit[1]}`))
  const pose = joints.map(j => j.quaternion.clone())
  const tip = joints[2], pad = tip.position.clone().setLength(digit[0] === '1' ? .016 : .014)
  for (let pass = 0; pass < 5; pass++) {
    for (let i = 2; i >= 0; i--) {
      const j = joints[i]
      const from = j.worldToLocal(tip.localToWorld(pad.clone())).normalize()
      const to = j.worldToLocal(goal.clone()).normalize()
      const bend = new Quaternion().setFromUnitVectors(from, to)
      const limit = [1.05, .89, .44][i]
      j.quaternion.multiply(bend)
      if (pose[i].angleTo(j.quaternion) > limit) j.quaternion.copy(pose[i].clone().rotateTowards(j.quaternion, limit))
    }
  }
  joints.forEach((j, i) => j.quaternion.slerp(pose[i], 1 - weight))
}

export function pinch(a: Performer, side: Hand, centre: Vector3, radius: number, weight: number) {
  if (!weight) return
  const { forward, across } = handFrame(a, side), k = side === 'left' ? 'L' : 'R'
  const axis = forward.multiplyScalar(.92).addScaledVector(across, -.39).normalize()
  fingertip(a, '1' + k, centre.clone().addScaledVector(axis, -radius - .005), weight)
  fingertip(a, '2' + k, centre.clone().addScaledVector(axis, radius + .005), weight)
}

function neck(wendy: Performer, t: number) {
  // Pendulum motion about the nape, not the button itself. The silk
  // hanger remains on Wendy even while Peter is still holding the brass.
  const q = rotation(wendy, 'chest')
  q.multiply(new Quaternion().setFromAxisAngle(vec(0, 0, 1), .05 * sin(t * 2.3) + .16 * wendy.mood.swing))
  const at = wendy.at('neck', 0, -.008, -.035).sub(vec(0, .134, -.12).applyQuaternion(q))
  return { at, q }
}

// The needle is pushed into the patch. Leave the loose end
// looped through the actual eye when the thimble is lifted off the work.
function endOfThread({ d, needle, pad }: Room) {
  const eye = needle.getObjectByName('eye')!
  const curve = new CatmullRomCurve3([
    point(pad, .033, .017, .009), point(eye, 0, 0, -.001), point(eye), point(eye, 0, 0, .001),
    point(pad, .012, .022, .02), point(pad, -.023, .039, .013), point(pad, -.037, .038, .013),
    point(pad, -.033, .017, .013), point(pad, -.008, .009, .013), point(pad, -.005, .025, .016),
    point(pad, -.016, .033, .015), point(pad, -.03, .028, .013), point(pad, -.037, .023, .01),
  ])
  mesh(d.s.live, new TubeGeometry(curve, 118, .00039, 7), 0x283553, 0, 0, 0).name = 'The last stitch'
}

export function pocket(peter: Performer) {
  // Not a sewn pocket (141): turn the cap into a fold of the leaf tunic.
  return peter.at('waist', -.102, .046, .102)
}

/** Install these after the business of each visit so thimble and chain
 * always follow the final skeleton. Only 48 and 94 override the thimble. */
export function articles(r: Room) {
  const { d, peter, wendy, acorn, thimble } = r
  endOfThread(r)
  const chain = acorn.getObjectByName('chain')!
  chain.visible = true
  d.after((p, t) => {
    acorn.visible = wendy.visible
    thimble.visible = peter.visible
    const { at, q } = neck(wendy, t)
    const fasten = ease(p, 54.716, 54.769)
    if (d.start === 48) {
      acorn.position.lerp(at, fasten)
      acorn.quaternion.slerp(q, fasten)
      chain.position.copy(acorn.worldToLocal(at))
      chain.quaternion.copy(acorn.quaternion).invert().multiply(q)
    } else {
      acorn.position.copy(at)
      acorn.quaternion.copy(q)
    }
    if (d.start !== 48 && d.start !== 94) {
      thimble.position.copy(pocket(peter))
      thimble.quaternion.copy(rotation(peter, 'waist'))
    }
  })
}

export function dressHat(hat: Group, john: Performer, t: number, amount = 1) {
  hat.visible = john.visible
  const q = rotation(john, 'head')
  const base = eyes(john).add(vec(0, .043, -.079).applyQuaternion(q))
  if (amount === 1) hat.position.copy(base)
  else hat.position.lerp(base, amount)
  const wobble = .022 * sin(t * 5) + .10 * john.mood.swing
  q.multiply(new Quaternion().setFromAxisAngle(vec(0, 0, 1), wobble))
  hat.quaternion.slerp(q, amount)
}

/** The airborne hand is the authority until the brim is fitted. Blend
 * the hand target to the worn position, then let the fingers slip off.
 * The inverse offset keeps the grip at the brim while the crown swings. */
export function snatch({ john, hat }: Room, p: number, t: number, grab: number, crown: number) {
  hat.position.set(-3.49, 1.074, -3.24)
  hat.rotation.set(0, .29, 0)
  const lift = ease(p, grab, crown)
  const up = sin(lift * Math.PI)
  dressHat(hat, john, t, lift)
  hat.position.y += up * .264
  hat.rotateX(-up * .41)
  const touch = hold(p, 183.035, grab, crown + .09, 183.989)
  const brim = point(hat.getObjectByName('brim')!)
  const grip = john.hand('right', brim, touch, mix(.26, .82, touch), .64, vec(0, 1, -.14))
  if (p >= grab && p < crown) {
    hat.position.add(grip.clone().sub(brim))
  }
  pinch(john, 'right', point(hat.getObjectByName('brim')!), .004, touch)
}
