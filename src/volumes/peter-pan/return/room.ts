import { Quaternion, type Vector3 } from 'three'
import { ease, hold, mix, peak, turn, vec, type Direction, type Performer } from '../direction'
import type { nursery } from '../nursery'
import { prop } from '../props'

export type Room = ReturnType<typeof nursery>
export const pi = Math.PI, half = pi / 2
export const down = () => vec(0, -1, 0)
export const above = (a: Performer) => a.at('eyeL').lerp(a.at('eyeR'), .5).add(vec(0, .245, 0))

/** Move the last inches of a supported or flying figure onto its actual
 * mark. Never move either a bone socket or the object being touched. */
export function settle(a: Performer, from: Vector3, to: Vector3, weight: number) {
  a.pivot.position.addScaledVector(to.clone().sub(from), weight)
}

export function pendant(d: Direction, wendy: Performer) {
  const button = prop(d.s, 'acorn')
  button.getObjectByName('chain')!.visible = true
  d.after((_p, t) => {
    button.visible = wendy.visible
    if (!button.visible) return
    wendy.part('chest').getWorldQuaternion(button.quaternion)
    button.rotateZ(.034 * Math.sin(t * 2.3) + .14 * wendy.mood.swing)
    button.position.copy(wendy.at('neck', 0, -.008, -.035))
      .sub(vec(0, .134, -.12).applyQuaternion(button.quaternion))
  })
  return button
}

export function children(d: Direction) {
  const wendy = d.actor('wendyIsland', -.49, -4.9)
  const john = d.actor('johnSailor', .45, -5.4)
  const michael = d.actor('michaelSailor', 0, -6.6)
  const button = pendant(d, wendy)
  return { wendy, john, michael, button }
}

export type Children = ReturnType<typeof children>

/** The same run-in is imagined twice before it actually happens. Wendy
 * opens the diagonal; John brakes with his heels; Michael is carried a
 * little too far and comes to ground looking in the wrong direction. */
export function arrive({ wendy, john, michael }: Children, u: number) {
  const land = (a: Performer, lead: number, x: number, z: number, yaw: number, bank: number) => {
    const move = ease(u, lead, .72 + lead)
    const through = ease(move, .22, .88), feet = ease(move, .47, 1)
    const bounce = peak(u, lead + .61, lead + .705, lead + .80)
    a.place(mix(x * .54, x, through), mix(-5.89, z, move),
      turn(-bank * .39, yaw, feet), (1 - feet) * (1.09 + .24 * Math.sin(move * pi)),
      (1 - feet) * (.61 + .31 * Math.sin(move * pi)), bank * Math.sin(move * pi))
    a.fly(1 - feet, a === john ? .85 : .42)
    a.pose('crouch', bounce * (a === michael ? .79 : .43))
    a.mood.wind = .7 * (1 - feet)
    a.mood.swing = bank * (1 - feet)
    a.mood.smile = .27 + .33 * through
  }
  land(wendy, 0, -.94, -.54, .78, .32)
  land(john, .105, .84, -.98, -.46, -.36)
  land(michael, .2, -.06, .48, 2.19, -.21)
}

/** Two hands meet palm to palm. The hand turned down comes to rest on
 * the first one, which allows a squeeze without interpenetrating wrists. */
export function clasp(a: Performer, b: Performer, at: Vector3, weight: number, squeeze = 0) {
  const first = a.hand('left', at, weight, .31 + .27 * squeeze, .26, vec(0, 1, 0))
  b.hand('right', first.add(vec(0, .026 - .008 * squeeze, 0)), weight, .46 + .26 * squeeze, .39, down())
}

/** Point the long axis of a fitted phalanx at a moving target without
 * changing its length. The pole remains that of the performer's arm IK. */
export function fingertip(a: Performer, side: 'R' | 'L', digit = 2) {
  const tip = a.part(`f${digit}3${side}`)
  return tip.localToWorld(tip.position.clone().setLength(.015))
}

export function touch(a: Performer, side: 'R' | 'L', target: Vector3, w: number, curl = .26, palm?: Vector3) {
  if (w <= 0) return
  const hand = side === 'R' ? 'right' : 'left'
  const base = a.part('collar' + side)
  const chain = [base, ...base.children.filter(o => o.name === 'arm' + side)]
  // Solve the grip from the pad, not vice versa. With the finger nearly
  // straight its end is several centimetres ahead of the ordinary grip.
  const mark = target.clone().lerp(a.at('arm' + side), .13)
  for (let i = 0; i < 3; i++) {
    a.hand(hand, mark, w, curl, .03, palm)
    mark.addScaledVector(target.clone().sub(fingertip(a, side)), w)
  }
  // If a small gap remains, let the whole upper arm point a little more
  // accurately. The adjustment is bounded to a few degrees.
  for (const bone of chain.reverse()) {
    const finger = bone.worldToLocal(fingertip(a, side)).normalize()
    const goal = bone.worldToLocal(target.clone()).normalize()
    const q = bone.quaternion.clone().multiply(new Quaternion().setFromUnitVectors(finger, goal))
    bone.quaternion.rotateTowards(q, .043 * w)
  }
}

// Local hold envelope, measured across short answers and long paragraphs
// in the same units as the lips and footsteps.
export function sustain(d: Direction, p: number, a: number, b: number, c: number, e: number) {
  return hold(d.phase(p), d.phase(a), d.phase(b), d.phase(c), d.phase(e))
}
