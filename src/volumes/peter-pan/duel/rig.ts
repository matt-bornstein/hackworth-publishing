import { Euler, Matrix4, Quaternion, Vector3, type SkinnedMesh } from 'three'
import type { Actor } from '../../../cast'
import { Arm, Joint, Leg } from '../../../cast/rig'
import type { Hand, Performer } from '../direction'

const { sin, cos, min } = Math

// Each row is one digit, from basal joint to nail. Measured against the
// skin of the fitted nick hands, not just the centre of the grip. Peter
// has a proportionally thicker handle; Hook must clear the bow with his
// little finger. Both shafts are oval rather than round.
function fingers(side: 'L'|'R', angles: number[][]) {
  const s = side==='L' ? 1 : -1
  return angles.flatMap((row,i)=>[0,3,6].map((j,k)=>({
    name:`f${i+1}${k+1}${side}`,
    bend:new Quaternion().setFromEuler(new Euler(row[j],s*row[j+1],s*row[j+2])),
  })))
}
const wrap = {
  left:fingers('L',[
    [.550, .326,-.255, .245, .174, .077, .117, .160, .003],
    [.455,-.024,-.084, .178,-.583,-.491, .300,-.357,-.421],
    [.141,-.281,-.435, .417,-.595,-.448, .269,-.510,-.494],
    [.018,-.334,-.505, .219,-.592,-.474, .023,-.613,-.431],
    [-.141,-.414,-.306,.107,-.150,-.524, .156,-.238,-.200],
  ]),
  right:fingers('R',[
    [.657, .326,-.483, .245, .152, .248, .125, .159, .003],
    [.398, .034, .061, .178,-.570,-.491, .155,-.357,-.421],
    [.108,-.288,-.298, .319,-.645,-.448, .036,-.627,-.647],
    [.018,-.479,-.325,-.088,-.632,-.474,-.412,-.649,-.590],
    [-.149,-.582,-.134,.043,-.088,-.524, .133,-.178, .016],
  ]),
}

// The acting rig has already applied expression, gait and costume to this
// sample. Keep its sockets: we need the same hand, now with the pronation of
// a particular parry and a fixed relationship to the quillons.
function fit(actor: Actor) {
  const { bones, boneInverses } = (actor.root.getObjectByName('Face') as SkinnedMesh).skeleton
  const names = Object.fromEntries(bones.map(b => [b.name,b]))
  const hips = new Joint(names.hips), waist = new Joint(names.waist,hips), chest = new Joint(names.chest,waist)
  hips.point.setFromMatrixPosition(boneInverses[bones.indexOf(names.hips)]).negate()
  const left = new Leg(names,hips,1), right = new Leg(names,hips,-1)
  const arms = {left:new Arm(names,chest,1),right:new Arm(names,chest,-1)}
  for (const arm of Object.values(arms)) arm.socket.removeFromParent()
  return {
    hips, left, right, arms, names,
    update() {
      for (const joint of [hips,waist,chest]) {
        joint.rotation.copy(joint.bone.quaternion)
        if (joint.parent) joint.rotation.premultiply(joint.parent.rotation)
        joint.locate()
      }
    },
  }
}

const frames = new WeakMap<Actor,ReturnType<typeof fit>>()
function frame(a: Performer) {
  let rig = frames.get(a.actor)
  if (!rig) frames.set(a.actor,rig=fit(a.actor))
  rig.update()
  return rig
}

// +X of both hilts bears on the knuckles (under the captain's swept bow).
// Reflect the grip, not the prop. In opposite guards both palms face aft.
export function edge(axis: Vector3, side: Hand, roll = 0, inward = new Vector3(0,0,1)) {
  const y = axis.clone().normalize(), x = new Vector3().crossVectors(y,inward)
  if (x.lengthSq() < 1e-8) x.crossVectors(y,new Vector3(0,1,0))
  x.normalize().multiplyScalar(side==='left' ? 1 : -1).applyAxisAngle(y,roll)
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x,y,x.clone().cross(y)))
}

/** A diagonal grip: the point runs past the index knuckle, not square
 * across the palm. The forearm takes part of the turn at the half joint. */
export function grasp(a: Performer, side: Hand, at: Vector3, angle: Quaternion, close = 1, weight = 1) {
  if (weight <= 0) return a.grip(side)
  const rig = frame(a), arm = rig.arms[side], s = arm.side
  const saved = weight<1 ? [arm.collar.bone,arm.upper.bone,arm.lower.bone,arm.twist!.bone,arm.end.bone,
    a.actor[`${side}Hand`], ...wrap[side].map(({name})=>rig.names[name])]
    .map(j=>({j,from:j.quaternion.clone()})) : []
  const q = a.root.getWorldQuaternion(new Quaternion()).invert().multiply(angle)
  const target = a.root.worldToLocal(at.clone())
  arm.collar.turn(0,-s*.225,s*(.073+.13*Math.max(0,target.y-1.34)))
  arm.pole.set(s*.78,-.91,-.57)
  arm.forward.set(cos(.29),sin(.29),0).applyQuaternion(q)
  arm.palm.set(0,0,s).applyQuaternion(q)
  arm.prop.copy(q)
  arm.target.copy(target)
  arm.solve(false,.16,.11)
  for (const { name,bend } of wrap[side]) rig.names[name].quaternion.slerp(bend,close)
  a.actor[`${side}Hand`].quaternion.copy(arm.socket.quaternion)
  for (const {j,from} of saved) j.quaternion.slerp(from,1-weight)
  return a.grip(side)
}

export type Foot = { x:number; z:number; yaw:number; lift:number; pitch:number }

// A triangular guard, not a walk played on the spot. Knees track the
// separately turned toes; cap the pelvis rather than stretching a shin.
export function plant(a: Performer, left: Foot, right: Foot, weight = 1) {
  if (weight <= 0) return
  const rig = frame(a), { hips } = rig, legs = [rig.left,rig.right]
  const old = hips.point.y
  const joints = legs.flatMap(l=>[l.upper.bone,l.lower.bone,l.end.bone])
  const save = weight<1 ? joints.map(b=>b.quaternion.clone()) : []
  for (const leg of legs) {
    const foot = leg.side>0 ? left : right
    const local = a.root.worldToLocal(new Vector3(foot.x,a.y+foot.lift,foot.z))
    const yaw = foot.yaw-a.yaw
    leg.pole.set(sin(yaw),0,cos(yaw))
    leg.plant(leg.side*local.x,local.z,local.y,foot.pitch,yaw)
  }
  hips.bone.position.y = min(old,...legs.map(leg=>leg.heightLimit(hips)))
  hips.locate()
  for (const leg of legs) leg.solve()
  if (weight<1) {
    hips.bone.position.y += (old-hips.point.y)*(1-weight)
    save.forEach((q,i)=>joints[i].quaternion.slerp(q,1-weight))
  }
}

/** Aim a flying ankle without translating either the head or the
 * supporting thigh. Interpolate the solved bones, not their lengths. */
export function kick(a: Performer, ankle: Vector3, sole: Quaternion, weight: number) {
  if (weight <= 0) return
  const leg = frame(a).right
  const joints = [leg.upper.bone,leg.lower.bone,leg.end.bone]
  const old = joints.map(j=>j.quaternion.clone())
  leg.pole.set(-.26,1,.3)
  leg.target.copy(a.root.worldToLocal(ankle.clone()))
  leg.solve()
  leg.end.orient(a.root.getWorldQuaternion(new Quaternion()).invert().multiply(sole))
  joints.forEach((j,i)=>j.quaternion.slerp(old[i],1-weight))
}
