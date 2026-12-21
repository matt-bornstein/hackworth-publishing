import { Euler, Group, Mesh, Quaternion, SkinnedMesh, Vector3 } from 'three'
import { Joint, Leg, type Bones } from '../../../cast/rig'
import { clamp, ease, mix, vec, type Performer } from '../direction'
import { half, pi } from './room'

const rise = .169, run = .249
export const tread = (step: number) => 7.4 + run * (step - .5)

/** The observer can look *down* this staircase, but the ordinary floor
 * function ends at the rail. Stage the children on the twenty modelled
 * steps below, with one bearing foot and one clearing the next nosing. */
export function ascend(a: Performer, x: number, remaining: number) {
  a.place(x, tread(remaining), pi, -rise * remaining)
  a.stride(-remaining * run, .79)
  a.mood.bend = .13 + .035 * Math.cos(pi * remaining)
}

function soles(a: Performer) {
  const face = a.part('Face') as SkinnedMesh
  const skeleton = face.skeleton
  const bones: Bones = Object.fromEntries(skeleton.bones.map(b => [b.name, b]))
  const hips = new Joint(bones.hips)
  hips.point.setFromMatrixPosition(skeleton.boneInverses[skeleton.bones.indexOf(bones.hips)]).negate()
  const legs = [new Leg(bones, hips, 1), new Leg(bones, hips, -1)]
  return (remaining: number) => {
    const n = Math.ceil(remaining), u = n - remaining
    hips.rotation.copy(bones.hips.quaternion)
    hips.locate()
    for (const leg of legs) {
      const move = n % 2 === (leg.side > 0 ? 1 : 0)
      const air = move ? Math.sin(pi * u) : 0
      const from = n + Number(move), to = Math.max(0, n - Number(move))
      const z = tread(mix(from, to, ease(u, .18, .922)))
      const y = -rise * mix(from, to, ease(u, .035, .591)) + .058 * air
      const foot = a.root.worldToLocal(vec(a.x - leg.side * .088, y + .005, z))
      leg.plant(leg.side * foot.x, foot.z, foot.y, .26 * air, leg.side * .056)
    }
    bones.hips.position.y = Math.min(hips.point.y, ...legs.map(l => l.heightLimit(hips)))
    hips.locate()
    for (const leg of legs) leg.solve()
  }
}

/** The cap and the separate binding are both 100% on the head joint.
 * Keep the actual cloth, colour, and size, applying that same rigid
 * transform first, then changing the pivot to the boy's fist. No stock
 * hand prop, no second hat under it, no writes to the shared geometry. */
function removeCap(a: Performer) {
  const sewn = a.part('Sailor cap') as SkinnedMesh
  const skeleton = sewn.skeleton
  const head = skeleton.getBoneByName('head')!
  const inverse = skeleton.boneInverses[skeleton.bones.indexOf(head)]
  const rim = sewn.children.find(o => o instanceof SkinnedMesh) as SkinnedMesh
  const { position } = rim.geometry.attributes
  const edge = new Vector3(Infinity, 0, 0)
  for (let i = 0; i < position.count; i++) {
    if (position.getX(i) < edge.x) edge.fromBufferAttribute(position, i)
  }
  const cap = new Group()
  cap.name = 'In hand · ' + a.pivot.name
  a.root.add(cap)
  const cuts = [sewn, rim].map(source => {
    const part = new Mesh(source.geometry, source.material)
    part.position.copy(edge).negate()
    part.castShadow = part.receiveShadow = true
    cap.add(part)
    return { source, part }
  })
  sewn.visible = false
  const origin = edge.applyMatrix4(inverse)
  return (take: number, off: number, swing: number, shy: number, cheer: number) => {
    for (const { source, part } of cuts) part.geometry = source.geometry
    const on = head.localToWorld(origin.clone())
    const arc = Math.sin(pi * off)
    const rest = a.at('waist', -.281 + .107 * shy, .038 + .26 * shy, .251 + swing * .11)
      .lerp(a.local(-.437, 1.751, .108), cheer)
    const mark = on.clone().lerp(rest, ease(off, .24, 1))
    mark.y += .133 * Math.sin(pi * Math.min(1, off / .69))
    mark.addScaledVector(vec(-Math.cos(a.yaw), 0, Math.sin(a.yaw)), .185 * arc)
    const grip = a.hand('right', mark, take, .64, .51)
    cap.position.copy(a.root.worldToLocal(on.lerp(grip, ease(off, 0, .18))))
    cap.quaternion.copy(a.root.getWorldQuaternion(new Quaternion()).invert())
      .multiply(head.getWorldQuaternion(new Quaternion()))
      .slerp(new Quaternion().setFromEuler(new Euler(.36 * swing - half, .29, -.54 - .67 * shy, 'YXZ')), ease(off, .19, .94))
  }
}

export function climber(a: Performer) {
  let feet: ReturnType<typeof soles> | undefined, cap: ReturnType<typeof removeCap> | undefined
  return (steps: number, take: number, off: number, swing: number, shy: number, cheer: number) => {
    if (steps > 0) {
      feet ??= soles(a)
      feet(steps)
    }
    cap ??= removeCap(a)
    cap(take, off, swing, clamp(shy), cheer)
  }
}
