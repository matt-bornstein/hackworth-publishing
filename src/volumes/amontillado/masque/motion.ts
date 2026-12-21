import { Quaternion, Vector3, type Group, type Object3D, type SkinnedMesh } from 'three'
import type { Actor } from '../../../cast'
import { Arm, Joint, Leg, type Bones, type Side } from '../../../cast/rig'
import { model, type Workshop } from '../../../furniture/workshop'
import { actor } from '../../../world/acting'
import type { Point, Stage } from '../../../world/stage'
import { clamp, ease, phase } from '../phrasing'
import { locals } from './company'

export const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
export const here = (o: Object3D, x = 0, y = 0, z = 0) => o.localToWorld(v(x, y, z))
const started = phase(4)
export const beat = (t: number) => (t - started) * 1.82
export const cycle = (x: number, n = 1) => x - n * Math.floor(x / n)
const { sin, cos, atan2, hypot, max, min, abs } = Math
type Local = keyof typeof locals
type Foot = { x: number; z: number; lift: number; pitch: number; yaw: number }
type Finger = 1 | 2 | 3 | 4 | 5
type Grip = {
  forward?: Vector3
  palm?: Vector3
  pole?: Vector3
  curl?: number
  index?: number
}

// Keep hand props beside, not inside, the borrowed rig. They leave with
// the stage, and the detail worker can replace the skinned buffers alone.
export function prop(parent: Object3D, name: string, draw: (m: Workshop) => void) {
  const item = model(`Campo · ${name}`, draw)
  parent.add(item)
  return item
}

/** All directions below use the player's own frame, including the two
 * solutions for the same grip in the dance. Resolve once after actor()
 * has fitted this skeleton, never at template or module scope. */
export class LocalPlayer {
  readonly pivot: Group
  bones!: Bones
  private rig!: Actor
  private face!: SkinnedMesh
  private spine!: Joint[]
  private arms!: Arm[]
  private legs!: Leg[]

  constructor(s: Stage, role: Local, x: number, z: number, face: Point | number, scale = 1) {
    const delay = 2.17 * Object.keys(locals).indexOf(role)
    // The actors pass gives each character breath, blink and weight shift.
    // Explicit steps suppress the solver's random live-instance phase.
    this.pivot = actor(s, locals[role], x, z, face, 'idle', {
      y: s.heightAt(x, z), scale, delay, blocking: { steps: 0, stroke: 0, snap: true }, fit: a => this.fit(a),
    })
  }

  private fit(a: Actor) {
    this.rig = a
    this.face = a.root.getObjectByName('Face') as SkinnedMesh
    const { bones, boneInverses } = this.face.skeleton
    const b = this.bones = Object.fromEntries(bones.map(joint => [joint.name, joint]))
    const hip = new Joint(b.hips), waist = new Joint(b.waist, hip), chest = new Joint(b.chest, waist)
    this.spine = [hip, waist, chest]
    this.arms = [new Arm(b, chest, -1), new Arm(b, chest, 1)]
    for (const arm of this.arms) arm.socket.removeFromParent()
    // Leg reads ankle height when created; use bind height, not the
    // incidental bend of the knees in makeActor's initial resting pose.
    hip.point.setFromMatrixPosition(boneInverses[bones.indexOf(b.hips)]).negate()
    this.legs = [new Leg(b, hip, -1), new Leg(b, hip, 1)]
  }

  private joints() {
    for (const j of this.spine) {
      j.rotation.copy(j.bone.quaternion)
      if (j.parent) j.rotation.premultiply(j.parent.rotation)
      j.locate()
    }
  }

  at(name: string, x = 0, y = 0, z = 0) {
    return this.pivot.worldToLocal(here(this.bones[name], x, y, z))
  }

  socket(k: Side) {
    return k > 0 ? this.rig.leftHand : this.rig.rightHand
  }

  expression(key: 'round' | 'speak' | 'smile' | 'brow', value: number) {
    this.face.morphTargetInfluences![this.face.morphTargetDictionary![key]] = value
  }

  lean(pitch: number, yaw = 0, roll = 0) {
    const { waist, chest } = this.bones
    waist.rotateX(.45 * pitch).rotateY(.4 * yaw).rotateZ(.42 * roll)
    chest.rotateX(.55 * pitch).rotateY(.6 * yaw).rotateZ(.58 * roll)
  }

  look(target: Vector3, t: number, tilt = 0) {
    const { neck, head, eyeL, eyeR } = this.bones
    const aim = this.pivot.localToWorld(target.clone())
    const d = neck.parent!.worldToLocal(aim.clone()).sub(neck.position)
    const yaw = clamp(atan2(d.x, d.z), -1.13, 1.13)
    const pitch = clamp(-atan2(d.y - .124, hypot(d.x, d.z)), -.58, .85)
    const nod = .018 * sin(2.7 * t) + .009 * cos(4.12 * t)
    neck.rotation.set(pitch * .293, yaw * .269, tilt * .331, 'YXZ')
    head.rotation.set(pitch * .473 + nod, yaw * .459 + .012 * sin(t), tilt * .669, 'YXZ')
    const spot = head.worldToLocal(aim)
    for (const eye of [eyeL, eyeR]) {
      d.subVectors(spot, eye.position)
      eye.rotation.set(clamp(-atan2(d.y, hypot(d.x, d.z)), -.36, .39),
        clamp(atan2(d.x, d.z) + .019 * Math.tanh(6 * sin(1.47 * t)), -.43, .43), 0, 'YXZ')
    }
  }

  /** The solver consumes its target. Read back the real grip, so a prop
   * can never float away from the hand even at the limit of a reach. */
  grip(k: Side, target: Vector3, options: Grip = {}) {
    this.joints()
    const arm = this.arms[k > 0 ? 1 : 0]
    arm.collar.turn(0, -.157 * k, k * (.047 + .46 * clamp(target.y - 1.34, 0, .36)))
    if (options.pole) arm.pole.copy(options.pole)
    else arm.pole.set(k * .682, -1, -.481)
    if (options.forward) arm.forward.copy(options.forward)
    else {
      arm.forward.subVectors(target, arm.upper.locate())
      arm.forward.addScaledVector(arm.pole, -.203 * (1 - ease(arm.forward.length(), .24, .72)))
    }
    if (options.palm) arm.palm.copy(options.palm)
    else arm.palm.set(-k, -.11, -.265)
    arm.forward.normalize()
    if (abs(arm.palm.normalize().dot(arm.forward)) > .969) arm.palm.set(0, -.83, .56)
    arm.target.copy(target)
    const curl = options.curl ?? .835
    arm.solve(false, curl, options.index ?? curl)
    const real = this.socket(k)
    real.quaternion.copy(arm.socket.quaternion)
    return this.pivot.worldToLocal(here(real))
  }

  /** Depress individual courses and tone holes. The first two phalanges
   * meet at a hinge on the nail side of the finger. Form the last link
   * from the actual distal knuckle and preserve the bind lengths. */
  finger(k: Side, digit: Finger, target: Vector3, normal: Vector3) {
    const joint = (i: number) => this.bones[`f${digit}${i}${k > 0 ? 'L' : 'R'}`]
    const base = joint(1), mid = joint(2), tip = joint(3)
    const wrist = this.arms[k > 0 ? 1 : 0].end
    const start = base.position.clone().applyQuaternion(wrist.rotation).add(wrist.point)
    const a = mid.position.length(), b = tip.position.length(), c = b * .669
    const line = target.clone().sub(start)
    const dir = line.clone().normalize().addScaledVector(normal, -1.33).normalize()
    const end = target.clone().addScaledVector(dir, -c)
    const unit = end.clone().sub(start), reach = clamp(unit.length(), abs(a - b) + .001, a + b - .0001)
    unit.normalize()
    const pole = normal.clone().addScaledVector(unit, -normal.dot(unit)).normalize()
    const along = .5 * (a * a - b * b + reach * reach) / reach
    const upper = unit.clone().multiplyScalar(along).addScaledVector(pole, Math.sqrt(max(0, a * a - along * along)))
    const lower = unit.multiplyScalar(reach).sub(upper)
    const parent = wrist.rotation.clone(), q = new Quaternion()
    for (const [bone, axis, wish] of [[base, mid.position, upper], [mid, tip.position, lower],
      [tip, tip.position, dir]] as const) {
      const from = axis.clone().applyQuaternion(bone.quaternion).normalize()
      const to = wish.applyQuaternion(q.copy(parent).invert()).normalize()
      bone.quaternion.premultiply(q.setFromUnitVectors(from, to))
      parent.multiply(bone.quaternion)
    }
  }

  plant(foot: (k: Side) => Foot, lower: number) {
    this.joints()
    const hip = this.spine[0]
    let height = hip.point.y - lower
    for (const leg of this.legs) {
      const { x, z, lift, pitch, yaw } = foot(leg.side)
      leg.plant(leg.side * x, z, lift, pitch, yaw)
      height = min(height, leg.heightLimit(hip))
    }
    hip.bone.position.y = height
    hip.locate()
    for (const leg of this.legs) leg.solve()
  }
}
