import { Mesh, Quaternion, Vector3, type Object3D } from 'three'
import { ease, mix, type Performer } from '../direction'
import { beds, half, type Bed, type Nursery } from '../firsts/room'
import { rotation } from './family'

const hip = { wendy: .853, michael: .792, john: .841 }

/** Sit up around the hips. The ordinary seated pose supplies the folds,
 * but a child sitting up in bed has no chair to drop the shins over. */
export function sitUp(a: Performer, where: Bed, up: number, forward = 0, sideways = 0, turn = 0) {
  const [x, z, yaw] = beds[where]
  const angle = -half * (1 - up)
  const floor = where === 'michael' ? .655 : .666
  const radius = mix(hip[where], .54, up) * a.scale
  const at = x + Math.sign(yaw) * (forward - hip[where] * a.scale)
  a.place(at - Math.sign(yaw) * radius * Math.sin(angle), z + sideways, yaw + turn,
    floor - radius * Math.cos(angle), angle)
  a.rest(1 - up)
  a.pose('sit', up)
}

export function orient(joint: Object3D, world: Quaternion, weight: number) {
  const parent = joint.parent!.getWorldQuaternion(new Quaternion())
  joint.quaternion.slerp(parent.invert().multiply(world), weight)
}

export function outstretched(a: Performer, yaw: number, weight: number, curl = 0) {
  if (!weight) return
  for (const side of ['L', 'R']) {
    const k = side === 'L' ? 1 : -1
    // A little part in the knees, the two heels down and toes turned out.
    orient(a.part('thigh' + side), rotation(-half - .135 - curl, yaw + k * .054), weight)
    orient(a.part('calf' + side), rotation(-half + .167 + curl, yaw - k * .046), weight)
    orient(a.part('foot' + side), rotation(-half + .369 + k * .093, yaw, k * -.115), weight)
  }
}

/** Find a vertex of the flat cut. getVertexPosition follows both moving
 * morph targets, whether at the turned hem or under a tapping foot. */
export function quilting(bed: Nursery['wendy'], x: number, y: number, z: number) {
  let closest = Infinity, chosen!: Mesh, index = 0
  bed.cover.traverse(o => {
    if (!(o instanceof Mesh) || !o.morphTargetInfluences) return
    const a = o.geometry.attributes.position
    for (let i = 0; i < a.count; i++) {
      const d = (a.getX(i) - x) ** 2 + (a.getY(i) - y) ** 2 + (a.getZ(i) - z) ** 2
      if (d < closest) { closest = d; chosen = o; index = i }
    }
  })
  return () => chosen.localToWorld(chosen.getVertexPosition(index, new Vector3()))
}

export function edge(bed: Nursery['wendy']) {
  const corners = [-1, 1].map(k => quilting(bed, k * .124, .045, -.392))
  return (a: Performer, amount: number) => {
    for (const [i, at] of corners.entries()) {
      a.hand(i ? 'left' : 'right', at(), amount, .37 + .44 * ease(amount, .3, .979), .57)
    }
  }
}
