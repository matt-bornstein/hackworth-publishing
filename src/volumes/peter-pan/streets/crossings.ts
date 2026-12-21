import { CatmullRomCurve3, Quaternion, Vector3, type Object3D } from 'three'
import { clamp, ease, mix, point, vec, type Performer, type Hand } from '../direction'

/** A crossing is measured along the actual line of travel. Put close marks
 * either side of a jamb: the curve rounds a corner without stopping there. */
export function crossing(...marks: [x: number, z: number][]) {
  const line = new CatmullRomCurve3(marks.map(([x,z]) => new Vector3(x,0,z)))
  const length = line.getLength()
  return (travel: number) => {
    const u = clamp(travel)
    const {x,z} = line.getPointAt(u), tangent = line.getTangentAt(u)
    return { x, z, yaw: Math.atan2(tangent.x,tangent.z), distance: u * length,
      weight: ease(u,0,.055) * (1 - ease(u,.948,1)) }
  }
}

/** Linear middle, integrated acceleration and braking over the end spans. */
export function pace(u: number, lead = .16, stop = .16) {
  const t = clamp(u)
  return (t < lead ? .5*t*t/lead : t > 1-stop
    ? 1 - .5*(lead+stop) - .5*(1-t)**2/stop : t - .5*lead) / (1 - .5*(lead+stop))
}

export function join(a: Performer, side: Hand, b: Performer, other: Hand, weight: number, height = .54) {
  if (weight <= 0) return
  const target = a.local(side === 'right' ? -.18 : .18,0,0)
    .lerp(b.local(other === 'right' ? -.18 : .18,0,0),.5)
  target.y = mix(a.y, b.y, .5) + height * (a.scale + b.scale)
  const actual = a.hand(side,target,weight,.52,.38)
  b.hand(other,actual,weight,.61,.5)
}

/** The same gesture at the flower and at the stair. The grip socket lies
 * 37 mm ahead of the knuckles. Aim it just *inside* the fitted fabric and
 * let the metacarpals lie outside, fingers flat across the moving bodice. */
export function palmAtHeart(mary:Performer,weight:number,breath=0) {
  if (weight<=0) return
  const chest=mary.part('chest').getWorldQuaternion(new Quaternion())
  const target=mary.at('chest',.046,.138,.154)
  target.y+=.018*breath
  mary.hand('right',target,weight,.039,.026,
    vec(-.16,-.087,-1).applyQuaternion(chest),vec(.817,.342,-.163).applyQuaternion(chest))
}

/** Inheriting a vehicle's transform by position keeps a walk on and off a
 * step continuous and keeps guides in world space even after disembarking. */
export function aboard(a: Performer, parent: Object3D, x: number, y: number, z: number, yaw = 0) {
  const seat = point(parent,x,y,z)
  const front = parent.getWorldDirection(new Vector3())
  a.place(seat.x, seat.z, Math.atan2(front.x,front.z) + yaw, seat.y)
}
