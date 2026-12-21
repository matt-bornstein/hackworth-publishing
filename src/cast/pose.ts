import { Quaternion, Vector3, type Bone, type Group, type Object3D, type SkinnedMesh } from 'three'
import type { Actor, Pose } from './index'
import { Arm, Joint, Leg } from './rig'
import { clamp, ease, mix, turn } from './interpolation'

const { abs, cos, sin, PI } = Math
type Ground = { heightAt(x: number, z: number): number }
type Footing = { pivot: Group; s: Ground; yaw: number }
type Close = (bones: Record<string, Bone>, weight: number) => void
export type Hand = 'left' | 'right'
export type Trail = (u:number) => [x:number,z:number,yaw:number]
export type Step = { fraction:number; count:number; path:Trail; tread:boolean; settle?:number }
export const vec = (x:number, y:number, z:number) => new Vector3(x,y,z)
export const point = (o:Object3D, x=0, y=0, z=0) => o.localToWorld(new Vector3(x,y,z))

// A solver is attached to one live skeleton, never to the GLB template.
// Blend *solutions*, not targets from the previous frame. A seek into a
// handoff thus has the same elbow, wrist twist and finger curl as a replay.
export class Rig {
  readonly face: SkinnedMesh
  readonly suit: SkinnedMesh
  readonly bones: Record<string,Bone>
  readonly arms: Record<Hand, Arm>
  readonly legs: Leg[]
  private spine: Joint[]
  private joints: Object3D[]
  private saved: Quaternion[]
  private hands: Record<Hand, Object3D[]>
  private legJoints: Bone[]
  private base = new Vector3()
  private a: Actor
  private readonly closeGrip?: Close

  constructor(a: Actor, closeGrip?: Close) {
    this.closeGrip = closeGrip
    this.a = a
    this.face = a.root.getObjectByName('Face') as SkinnedMesh
    this.suit = a.root.getObjectByName('Fabric') as SkinnedMesh
    const joints = this.face.skeleton.bones
    const bones = this.bones = Object.fromEntries(joints.map(b=>[b.name,b]))
    const hips = new Joint(bones.hips), waist = new Joint(bones.waist,hips)
    const chest = new Joint(bones.chest,waist)
    this.spine = [hips,waist,chest]
    this.arms = { left:new Arm(bones,chest,1), right:new Arm(bones,chest,-1) }
    // Arm makes a measuring socket. Keep attachments on the actor's real one.
    for (const arm of Object.values(this.arms)) arm.socket.removeFromParent()
    // Ankle heights must be measured in the bind pose, not the first
    // (slightly bent) knee pose returned by the shared actor factory.
    hips.point.setFromMatrixPosition(this.face.skeleton.boneInverses[joints.indexOf(bones.hips)]).negate()
    this.legs = [new Leg(bones,hips,1),new Leg(bones,hips,-1)]
    this.legJoints = this.legs.flatMap(l=>[l.upper.bone,l.lower.bone,l.end.bone])
    this.joints = [...joints,a.leftHand,a.rightHand]
    this.saved = this.joints.map(()=>new Quaternion())
    const hand = (side: Hand) => {
      const nodes:Object3D[] = []
      this.arms[side].collar.bone.traverse(o=>{
        if ((o as Bone).isBone || o===a.leftHand || o===a.rightHand) nodes.push(o)
      })
      return nodes
    }
    this.hands = { left:hand('left'), right:hand('right') }
  }

  private remember(nodes: Object3D[]) {
    nodes.forEach((node,i)=>this.saved[i].copy(node.quaternion))
  }

  private blend(nodes: Object3D[], weight: number) {
    nodes.forEach((node,i)=>node.quaternion.slerp(this.saved[i],1-weight))
  }

  pose(pose: Pose, weight: number, stroke: number, steps: number, t: number) {
    if (weight<=0) return
    const folds = this.suit.morphTargetInfluences?.slice()
    if (weight<1) {
      this.remember(this.joints)
      this.base.copy(this.bones.hips.position)
    }
    this.a.act(pose,t,1,{stroke,steps,snap:true})
    if (weight<1) {
      this.bones.hips.position.lerp(this.base,1-weight)
      this.blend(this.joints,weight)
      const next = this.suit.morphTargetInfluences
      if (folds && next) folds.forEach((from,i)=>next[i]=mix(from,next[i],weight))
    }
  }

  private updateSpine() {
    for (const joint of this.spine) {
      joint.rotation.copy(joint.bone.quaternion)
      if (joint.parent) joint.rotation.premultiply(joint.parent.rotation)
      joint.locate()
    }
  }

  // Store footfalls in the world, not relative to the travelling pelvis.
  // A supporting heel is stationary through a pivot or sidestep; the free
  // foot clears the intervening riser before transferring the weight.
  plant(a: Footing, width: number, {fraction,count,path,tread,settle=0}: Step, weight: number) {
    this.updateSpine()
    const hips = this.spine[0]
    if (weight<1) {
      this.remember(this.legJoints)
      this.base.copy(hips.bone.position)
    }
    const stride = fraction*count
    for (const leg of this.legs) {
      const k=leg.side, offset=Number(k>0)
      const n=2*Math.floor((stride-offset)/2)+offset
      const mark = (step:number) => {
        const u = step<0 ? 0 : step>=count-2 ? 1 : (step+1.5)/count
        const [x,z,yaw] = path(u)
        const toe = k*.036*a.pivot.scale.z*((u===0 || u===1) ? 1 : settle)
        const px=x+width*k*cos(yaw)+toe*sin(yaw), pz=z-width*k*sin(yaw)+toe*cos(yaw)
        return { foot:a.pivot.worldToLocal(vec(px,a.s.heightAt(px,pz),pz)),yaw }
      }
      const from=mark(n-2), to=mark(n)
      const t=ease(stride-n,.017,.959), swing=sin(PI*t)
      const scale=clamp(from.foot.distanceTo(to.foot)/.438)
      const height = to.foot.y-from.foot.y
      const lift = swing*scale*(tread ? .107 : .066)
      const target = from.foot.lerp(to.foot,t)
      // Hold the sole high until the toe has passed the stair nose.
      target.y += abs(height)*swing*.46
      leg.plant(k*target.x,target.z,target.y+lift,.245*swing*cos(PI*t)*scale,
        turn(from.yaw,to.yaw,t)-a.yaw+.127*k)
    }
    hips.bone.position.y=Math.min(hips.point.y,...this.legs.map(leg=>leg.heightLimit(hips)))
    hips.locate()
    for(const leg of this.legs)leg.solve()
    if (weight<1) {
      hips.bone.position.lerp(this.base,1-weight)
      this.blend(this.legJoints,weight)
    }
  }

  // Plant each foot on its own tread, preserving the roll of a lifting sole.
  ground(s: Ground, y: number, scale = 1) {
    const corrections = this.legs.map(leg=>{
      const foot = point(leg.end.bone)
      return (s.heightAt(foot.x,foot.z)-y)/scale
    })
    if (corrections.every(h=>abs(h)<.002)) return
    this.updateSpine()
    const hips = this.spine[0]
    const soles = this.legs.map((leg,i)=>{
      const target = this.a.root.worldToLocal(point(leg.end.bone))
      const sole = leg.end.bone.getWorldQuaternion(new Quaternion())
        .premultiply(this.a.root.getWorldQuaternion(new Quaternion()).invert())
      leg.target.copy(target)
      leg.target.y += clamp(corrections[i],-.27,.27)
      return sole
    })
    hips.bone.position.y = Math.min(hips.point.y,...this.legs.map(l=>l.heightLimit(hips)))
    hips.locate()
    for (const [i,leg] of this.legs.entries()) { leg.solve(); leg.end.orient(soles[i]) }
  }

  reach(side: Hand, to: Vector3, weight: number, curl: number, index: number, palm?: Vector3,
    handle?: Quaternion, forward?: Vector3) {
    const arm = this.arms[side], hand = this.a[`${side}Hand`]
    if (weight<=0) return point(hand)
    const root = this.a.root, nodes = this.hands[side]
    if (weight<1) this.remember(nodes)
    this.updateSpine()
    const target = root.worldToLocal(to.clone())
    const s = arm.side
    arm.collar.turn(0,-s*.164,s*(.073+.12*clamp(target.y-1.27)))
    arm.pole.set(s*.71,-.94,-.49)
    const shoulder = arm.upper.locate()
    arm.forward.subVectors(target,shoulder)
    // Keep the wrist straighter on a long reach. A folded arm brings the
    // forearm back across the chest rather than pointing down the humerus.
    arm.forward.addScaledVector(arm.pole,-.19*(1-ease(arm.forward.length(),.25,.72))).normalize()
    if (handle) {
      // Keep the line across the knuckles parallel to the shaft. Simply
      // pointing down the forearm cuts through it when the wrist turns.
      const q = root.getWorldQuaternion(new Quaternion()).invert().multiply(handle)
      arm.forward.set(0,0,1).applyQuaternion(q)
      arm.palm.set(-s,0,0).applyQuaternion(q)
    } else {
      // A flat grip (paper, sheet, spoon or edge of a door) can dictate
      // the fingertip direction independently of the line of the forearm.
      if (forward) arm.forward.copy(forward).transformDirection(root.matrixWorld.clone().invert())
      if (palm) arm.palm.copy(palm).transformDirection(root.matrixWorld.clone().invert())
      else arm.palm.set(-s,-.22,-.21)
      if (abs(arm.palm.clone().normalize().dot(arm.forward))>.955) arm.palm.set(-s,-.78,.21)
    }
    arm.target.copy(target)
    arm.solve(false,curl,index)
    if (handle) this.closeGrip?.(this.bones,ease(curl,.12,1))
    hand.quaternion.copy(arm.socket.quaternion)
    if (weight<1) this.blend(nodes,weight)
    return point(hand)
  }
}
