import { Bone, Euler, Quaternion, SkinnedMesh, type Group, type Object3D, type Vector3 } from 'three'
import type { Actor } from '../../index'
import { strideLength } from '../../performance'
import { clamp, ease, mix } from '../../interpolation'
import { Rig, point, vec, type Hand } from '../../pose'
import { closeGrip } from '../../../volumes/amontillado/grip'
import type { Stage } from '../../../world/stage'
import type { HumanPose } from '../gardener'

const { sin, cos, PI, min, max } = Math
const tau = PI * 2
export const up = vec(0, 1, 0)
export const scale = 1.8

/** Use the fitted shaft grip on both sides. The opposite knuckles are
 * reflected across X, not turned upside down. */
const knuckles = Array.from({ length: 15 }, (_, i) => `f${1 + Math.floor(i / 3)}${1 + i % 3}`)
const study = Object.fromEntries(knuckles.map(key => [key + 'R', new Bone()]))
closeGrip(study, 1)
const clasp = knuckles.map(key => {
  const right = study[key + 'R'].quaternion
  return { key, right, left: new Quaternion(right.x, -right.y, -right.z, right.w) }
})

/** Find the lower envelope of the actual shoe, including the hobnails.
 * At any roll of the foot only a vertex of this hull can support it.
 * Compute the chart once, in the translation-only bind frame. */
function tread(a: Actor, rig: Rig, name: string) {
  const index = rig.face.skeleton.bones.indexOf(rig.bones[name])
  const ankle = vec(0, 0, 0).setFromMatrixPosition(rig.face.skeleton.boneInverses[index]).negate()
  type Station = { y: number; z: number }
  const points: Station[] = []
  a.root.traverse(m => {
    if (!(m instanceof SkinnedMesh)) return
    const { position, skinIndex, skinWeight } = m.geometry.attributes
    for (let j = 0; j < position.count; j++) {
      if (skinIndex.getX(j) !== index || skinWeight.getX(j) < .999) continue
      points.push({ y: position.getY(j) - ankle.y, z: position.getZ(j) - ankle.z })
    }
  })
  const hull: Station[] = []
  for (const p of points.sort((a, b) => a.z - b.z || a.y - b.y)) {
    if (hull.at(-1)?.z === p.z) continue
    while (hull.length >= 2) {
      const a = hull.at(-2)!, b = hull.at(-1)!
      if ((b.z - a.z) * (p.y - a.y) > (p.z - a.z) * (b.y - a.y)) break
      hull.pop()
    }
    hull.push(p)
  }
  return (pitch: number) => {
    const c = cos(pitch), s = sin(pitch)
    return hull.reduce((h, p) => max(h, p.z * s - p.y * c), 0)
  }
}

export type Foot = [width: number, depth: number, lift: number, pitch: number, yaw: number]
type Body = {
  height: number
  bend: number
  pitch: number
  twist?: number
  side?: number
  forward?: number
  lean?: number
  run?: boolean
  kneel?: number
  left?: Foot
  right?: Foot
}

/** A stride is one complete left-to-left cycle. During support the ankle's
 * local velocity cancels the mark's travel. At either end of the swing a
 * cubic matches that velocity before the opposite heel carries the weight. */
function stride(side: number, steps: number, run: boolean): Foot {
  const phase = steps + (side < 0 ? .5 : 0), t = phase - Math.floor(phase)
  const contact = run ? .412 : .553, length = strideLength(run ? 'run' : 'walk')
  const u = clamp((t - contact) / (1 - contact))
  const z = t < contact ? length * (contact * .5 - t) :
    length * (contact * (ease(u, 0, 1) - .5) - (1 - contact) * u * (1 - u) * (1 - 2 * u))
  const swing = sin(PI * u)
  const pitch = (run ? 1.22 : .49) * swing * cos(PI * (u - .117))
  return [run ? .127 : .117, z, (run ? .188 : .071) * swing ** 2, pitch, side * .071]
}

export class BodyWork {
  readonly rig: Rig
  readonly root: Group
  private readonly s: Stage
  private readonly soles: ReturnType<typeof tread>[]
  private readonly expressions: SkinnedMesh[] = []
  private readonly seams: SkinnedMesh[] = []

  constructor(s: Stage, root: Group, a: Actor) {
    this.s = s
    this.root = root
    this.rig = new Rig(a)
    this.soles = ['footL', 'footR'].map(foot => tread(a, this.rig, foot))
    a.root.traverse(m => {
      if (!(m instanceof SkinnedMesh)) return
      if (m.userData.followsFace) this.expressions.push(m)
      if (m.userData.followsCloth) this.seams.push(m)
    })
  }

  ground(x: number, z: number) {
    const q = point(this.root, x, 0, z)
    return clamp((this.s.heightAt(q.x, q.z) - this.root.position.y) / this.root.scale.y, -.14, .14)
  }

  pose(p: HumanPose, body: Body) {
    const { bones, legs, suit } = this.rig
    const hips = legs[0].upper.parent!
    const { bend, run = false } = body, walk = clamp(p.walk ?? 0), steps = p.steps ?? 0
    const swing = sin(tau * steps) * walk, shift = cos(tau * steps) * walk
    const height = body.height - walk * ((run ? .061 : .025) + .021 * cos(steps * 2 * tau))
    const roll = (body.lean ?? 0) - .037 * swing
    hips.bone.position.set((body.side ?? 0) + .029 * swing, height, body.forward ?? 0)
    hips.turn(bend * .54, -.13 * shift, roll * .34)
    for (const [i, leg] of legs.entries()) {
      const side = leg.side
      const rest = (i ? body.right : body.left) ?? [.148, .036 * side, 0, 0, side * .127]
      const free = stride(side, steps, run)
      const [x, z, lift, pitch, yaw] = rest.map((n, j) => mix(n, free[j], walk))
      leg.plant(x, z, lift, pitch, yaw)
      leg.target.y = lift + this.soles[i](pitch) + this.ground(side * x, z)
      hips.bone.position.y = min(hips.bone.position.y, leg.heightLimit(hips))
    }
    hips.locate()
    for (const leg of legs) leg.solve()
    const twist = (body.twist ?? 0) + .207 * shift
    bones.waist.rotation.set(bend * .23, twist * .38, roll * .36, 'YXZ')
    bones.chest.rotation.set(bend * .23, twist * .62, roll * .3, 'YXZ')
    const folds = suit.morphTargetInfluences!
    folds[suit.morphTargetDictionary!.kneel] = body.kneel ?? 0
    for (const m of this.seams) m.morphTargetInfluences = folds

    // Aim in the gardener's frame, cancelling the stoop and shoulder twist
    // already inherited by the neck. His gaze never tracks the observer.
    const pitch = p.pitch ?? body.pitch, turn = p.turn ?? 0
    const aim = new Quaternion().setFromEuler(new Euler(pitch, turn, .042 * sin(turn) + .47 * roll, 'YXZ'))
    const chest = bones.chest.getWorldQuaternion(new Quaternion())
    aim.premultiply(this.root.getWorldQuaternion(new Quaternion())).premultiply(chest.invert())
    bones.neck.quaternion.identity().slerp(aim, .39)
    bones.head.quaternion.copy(bones.neck.quaternion).invert().multiply(aim)
    bones.eyeL.rotation.set(.023, -.024, 0)
    bones.eyeR.rotation.set(.023, .024, 0)
    // Reset the collar before solving custom reaches. Its old yaw must
    // never enter a shoulder measurement made on a reverse seek.
    bones.collarL.quaternion.identity()
    bones.collarR.quaternion.identity()
  }

  face(smile: number, brow: number, blink = 0, voice = 0, gust = 0) {
    const { face } = this.rig, keys = face.morphTargetDictionary!, shapes = face.morphTargetInfluences!
    shapes[keys.speak] = .65 * voice
    shapes[keys.round] = .28 * voice
    shapes[keys.blink] = blink
    shapes[keys.smile] = smile
    shapes[keys.brow] = brow
    shapes[keys.grief] = 0
    for (const m of this.expressions) {
      const targets = m.morphTargetInfluences!
      for (let i = 0; i < shapes.length; i++) targets[i] = shapes[i]
      if (targets.length > shapes.length) targets[m.morphTargetDictionary!.gust] = gust
    }
  }

  shoulder(side: Hand) {
    return this.root.worldToLocal(point(this.rig.bones[side === 'left' ? 'armL' : 'armR']))
  }

  reach(side: Hand, local: Vector3, curl: number, palm?: Vector3, forward?: Vector3) {
    const world = this.root.localToWorld(local)
    this.rig.reach(side, world, 1, curl, curl * .88, palm?.transformDirection(this.root.matrixWorld),
      undefined, forward?.transformDirection(this.root.matrixWorld))
  }

  handoff(p: HumanPose, side: Hand, local: Vector3, curl: number, palm?: Vector3) {
    const target = p[side]
    if (target) local.lerp(this.root.worldToLocal(target.clone()), clamp(p.reach ?? 1))
    this.reach(side, local, curl, palm)
  }

  /** A grip has both a centre and a tangent along the knuckles. Roll it
   * about that tangent to point the wrist towards the forearm. */
  hold(side: Hand, at: Object3D, twist: number, amount = 1) {
    const orientation = at.getWorldQuaternion(new Quaternion()).multiply(new Quaternion().setFromAxisAngle(up, twist))
    this.grasp(side, point(at), orientation, amount)
  }

  grasp(side: Hand, at: Vector3, orientation: Quaternion, amount: number) {
    this.rig.reach(side, at, amount, 1, 1, undefined, orientation)
    for (const finger of clasp) {
      const joint = this.rig.bones[finger.key + (side === 'left' ? 'L' : 'R')]
      joint.quaternion.slerp(finger[side], amount)
    }
  }
}
