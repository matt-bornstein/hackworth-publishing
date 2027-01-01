import { CatmullRomCurve3, Vector3, type Object3D } from 'three'
import type { Rabbit } from '../../../cast/peter-rabbit/rabbits'
import type { P } from '../../../furniture/workshop'
import type { Point } from '../../../world/stage'

export const sisters = ['Flopsy', 'Mopsy', 'Cotton-tail'] as const

// The rabbit's stride already includes its fitted size. Arc length (not
// Bézier parameter) keeps a planted hind foot from slipping round a bend.
export function crossing(...points: Point[]) {
  const route = new CatmullRomCurve3(points.map(([x, z]) => new Vector3(x, 0, z)))
  const distance = route.getLength()
  return (t: number) => {
    const tangent = route.getTangentAt(t)
    return { position: route.getPointAt(t), yaw: Math.atan2(tangent.x, tangent.z), distance: t * distance }
  }
}

export function set(r: Rabbit, x: number, z: number, yaw: number) {
  r.root.position.set(x, 0, z)
  r.root.rotation.y = yaw
}

export function mark(o: Object3D) { return o.getWorldPosition(new Vector3()) }
export function local(r: Rabbit, world: Vector3): P { return r.root.worldToLocal(world.clone()).toArray() }
export function between(a: P, b: P, weight: number): P {
  return new Vector3(...a).lerp(new Vector3(...b), weight).toArray()
}
