import { Bone, Matrix4, Object3D, Quaternion, Vector3 } from 'three'

export type Side = 1 | -1
export type Bones = Record<string, Bone>

// The GLBs have translation-only bind transforms. These frames are in stage
// metres relative to the actor, never in the surrounding scene's world space.
export class Joint {
  readonly bone: Bone
  readonly parent?: Joint
  readonly point = new Vector3()
  readonly rotation = new Quaternion()

  constructor(bone: Bone, parent?: Joint) {
    this.bone = bone
    this.parent = parent
    this.locate()
  }

  locate() {
    this.point.copy(this.bone.position)
    if (this.parent) this.point.applyQuaternion(this.parent.rotation).add(this.parent.point)
    return this.point
  }

  turn(x: number, y: number, z: number) {
    this.bone.rotation.set(x, y, z, 'YXZ')
    this.rotation.copy(this.bone.quaternion)
    if (this.parent) this.rotation.premultiply(this.parent.rotation)
    this.locate()
  }

  orient(q: Quaternion) {
    this.rotation.copy(q)
    if (this.parent) this.bone.quaternion.copy(this.parent.rotation).invert().multiply(q)
    else this.bone.quaternion.copy(q)
    this.locate()
  }
}

// Shared scratch space: a solve is synchronous and never retains these values.
const x = new Vector3(), y = new Vector3(), z = new Vector3()
const basis = new Matrix4()
const direction = new Vector3(), bend = new Vector3(), normal = new Vector3()
const proximal = new Vector3(), distal = new Vector3(), rotation = new Quaternion()

function frame(out: Quaternion, forward: Vector3, up: Vector3) {
  z.copy(forward).normalize()
  x.crossVectors(up, z).normalize()
  y.crossVectors(z, x)
  return out.setFromRotationMatrix(basis.makeBasis(x, y, z))
}

/** Two-bone inverse kinematics, including a separate forearm twist joint. */
class Limb {
  readonly upper: Joint
  readonly lower: Joint
  readonly end: Joint
  readonly twist?: Joint
  readonly a: number
  readonly b: number
  readonly length: number
  readonly target = new Vector3()
  readonly pole = new Vector3()
  readonly distalAxis: Vector3
  private readonly upperBind = new Quaternion()
  private readonly lowerBind = new Quaternion()

  constructor(parent: Joint, start: Bone, middle: Bone, end: Bone, twist?: Bone) {
    this.upper = new Joint(start, parent)
    this.lower = new Joint(middle, this.upper)
    if (twist) this.twist = new Joint(twist, this.lower)
    this.end = new Joint(end, this.twist ?? this.lower)
    proximal.copy(middle.position)
    distal.copy(end.position)
    if (twist) distal.add(twist.position)
    this.a = proximal.length()
    this.b = distal.length()
    this.length = this.a + this.b
    this.distalAxis = distal.clone().normalize()
    normal.crossVectors(proximal, distal)
    frame(this.upperBind, proximal, normal).invert()
    frame(this.lowerBind, distal, normal).invert()
  }

  protected bendToTarget() {
    direction.subVectors(this.target, this.upper.locate())
    const distance = Math.max(Math.abs(this.a - this.b) + .001, Math.min(this.length - .0004, direction.length()))
    direction.normalize()
    bend.copy(this.pole).addScaledVector(direction, -this.pole.dot(direction)).normalize()
    // Project the elbow/knee onto the line of reach and then out into the bend plane.
    const along = (this.a ** 2 - this.b ** 2 + distance ** 2) / (2 * distance)
    const height = Math.sqrt(Math.max(0, this.a ** 2 - along ** 2))
    proximal.copy(direction).multiplyScalar(along).addScaledVector(bend, height)
    distal.copy(direction).multiplyScalar(distance).sub(proximal)
    normal.crossVectors(proximal, distal)
    this.upper.orient(frame(rotation, proximal, normal).multiply(this.upperBind))
    this.lower.orient(frame(rotation, distal, normal).multiply(this.lowerBind))
  }
}

export class Leg extends Limb {
  readonly side: Side
  private readonly ankleHeight: number
  private readonly sole = new Quaternion()

  constructor(bones: Bones, parent: Joint, side: Side) {
    const s = side > 0 ? 'L' : 'R'
    super(parent, bones['thigh' + s], bones['calf' + s], bones['foot' + s])
    this.side = side
    this.ankleHeight = this.end.point.y
    this.pole.set(side * .105, 0, 1)
  }

  plant(width: number, depth: number, lift: number, pitch: number, yaw: number) {
    // The shoes are curved. The point carrying weight moves forward from the
    // ball of the foot to the tip of the toe as the heel rises.
    const roll = Math.sin(pitch) * (pitch > 0 ? .131 + .087 * Math.min(1, pitch) : -.025)
    const h = this.ankleHeight * Math.cos(pitch) + roll + lift
    this.target.set(this.side * width, h, depth)
    rotation.setFromAxisAngle(x.set(0, 1, 0), yaw)
    this.sole.setFromAxisAngle(x.set(1, 0, 0), pitch).premultiply(rotation)
  }

  // Cap the pelvis at the maximum reach of the planted leg, not vice versa.
  heightLimit(hips: Joint) {
    const offset = x.copy(this.upper.bone.position).applyQuaternion(hips.rotation)
    offset.x += hips.point.x
    offset.z += hips.point.z
    const dx = this.target.x - offset.x, dz = this.target.z - offset.z
    return this.target.y - offset.y + Math.sqrt(Math.max(0, (this.length - .001) ** 2 - dx * dx - dz * dz))
  }

  solve() {
    this.bendToTarget()
    this.end.orient(this.sole)
  }
}

const handOrientation = new Quaternion()
const wristOffset = new Vector3()

export class Arm extends Limb {
  readonly side: Side
  readonly collar: Joint
  readonly socket = new Object3D()
  readonly forward = new Vector3()
  readonly palm = new Vector3()
  readonly prop = new Quaternion()
  readonly palmLength: number
  private readonly bindHand = new Quaternion()
  private readonly curlAxis = new Vector3()
  private readonly thumbAxis = new Vector3()
  private readonly fingers: Bone[][]

  constructor(bones: Bones, parent: Joint, side: Side) {
    const s = side > 0 ? 'L' : 'R'
    const collar = new Joint(bones['collar' + s], parent)
    super(collar, bones['arm' + s], bones['elbow' + s], bones['hand' + s], bones['twist' + s])
    this.side = side
    this.collar = collar
    this.fingers = Array.from({ length: 5 }, (_, i) => [1, 2, 3].map(j => bones[`f${i + 1}${j}${s}`]))

    const middle = this.fingers[2][0].position
    this.palmLength = middle.length()
    this.forward.copy(middle).normalize()
    this.palm.crossVectors(middle, x.subVectors(this.fingers[1][0].position, this.fingers[4][0].position))
      .normalize().multiplyScalar(side)
    frame(this.bindHand, this.forward, this.palm).invert()
    this.curlAxis.crossVectors(this.forward, this.palm)
    this.thumbAxis.copy(this.palm).multiplyScalar(-side)
    this.socket.name = side > 0 ? 'leftHand' : 'rightHand'
    this.socket.position.copy(middle).multiplyScalar(.91).addScaledVector(this.palm, this.palmLength * .37)
    this.end.bone.add(this.socket)
  }

  /** Target a grip centre, or the wrist itself for a loose, hanging arm. */
  solve(atWrist: boolean, curl: number, indexCurl: number, pianoTime?: number) {
    frame(handOrientation, this.forward, this.palm).multiply(this.bindHand)
    if (!atWrist) this.target.sub(wristOffset.copy(this.socket.position).applyQuaternion(handOrientation))
    this.bendToTarget()

    // Share pronation between forearm and wrist without rotating the elbow.
    const q = rotation.copy(this.lower.rotation).invert().multiply(handOrientation)
    const axis = this.distalAxis
    const projection = q.x * axis.x + q.y * axis.y + q.z * axis.z
    const twist = Math.atan2(q.w < 0 ? -projection : projection, Math.abs(q.w))
    this.twist!.orient(q.setFromAxisAngle(axis, 1.28 * twist).premultiply(this.lower.rotation))
    this.end.orient(handOrientation)
    this.socket.quaternion.copy(handOrientation).invert().multiply(this.prop)

    for (let i = 0; i < this.fingers.length; i++) {
      const [base, mid, tip] = this.fingers[i]
      let flex = i === 1 ? indexCurl : curl
      if (pianoTime !== undefined) flex += .24 * Math.max(0, Math.sin(pianoTime + i * 2.4)) ** 4
      if (i === 0) {
        base.quaternion.setFromAxisAngle(this.thumbAxis, .12 + .41 * flex)
        mid.quaternion.setFromAxisAngle(this.thumbAxis, .12 + .22 * flex)
        tip.quaternion.setFromAxisAngle(this.thumbAxis, .06 + .17 * flex)
      } else {
        base.quaternion.setFromAxisAngle(this.curlAxis, .55 * flex)
        base.quaternion.multiply(rotation.setFromAxisAngle(this.thumbAxis, (2.5 - i) * (.062 + .055 * flex)))
        mid.quaternion.setFromAxisAngle(this.curlAxis, .91 * flex)
        tip.quaternion.setFromAxisAngle(this.curlAxis, .56 * flex)
      }
    }
  }
}
