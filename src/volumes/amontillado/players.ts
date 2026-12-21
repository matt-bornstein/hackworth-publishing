import { Quaternion, Vector3, type Bone, type Group, type Object3D, type SkinnedMesh } from 'three'
import type { Actor, Pose } from '../../cast'
import { dress, lead, type Principal } from '../../cast/amontillado'
import { complexion } from '../../cast/amontillado/skin'
import { Arm, Joint, Leg } from '../../cast/rig'
import { actor, actorAt } from '../../world/acting'
import type { Stage } from '../../world/stage'
import { contact } from '../../world/workshop'
import { articulation } from './articulation'
import { closeGrip } from './grip'
import { clamp, ease, hold, mix, peak, phase, ramp, turn } from './phrasing'

const { sin, cos, atan2, hypot, PI, abs, max } = Math
const tau = 2 * PI
export type Hand = 'left' | 'right'
export type Key = [p:number, x:number, z:number, yaw:number]
type Trail = (u:number) => [x:number,z:number,yaw:number]
type Step = { fraction:number; count:number; path:Trail; tread:boolean; settle?:number }
type Glance = { target: Vector3; eyes: number; head: number }
export const vec = (x:number, y:number, z:number) => new Vector3(x,y,z)
export const point = (o:Object3D, x=0, y=0, z=0) => o.localToWorld(new Vector3(x,y,z))

// A solver is attached to one live skeleton, never to the GLB template.
// Blend *solutions*, not targets from the previous frame. A seek into a
// handoff thus has the same elbow, wrist twist and finger curl as a replay.
class Rig {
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

  constructor(a: Actor) {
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
  plant(a: Player, {fraction,count,path,tread,settle=0}: Step, weight: number) {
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
      const width=a.fort ? .154 : .116
      const mark = (step:number) => {
        const u = step<0 ? 0 : step>=count-2 ? 1 : (step+1.5)/count
        const [x,z,yaw] = path(u)
        const toe = k*.036*((u===0 || u===1) ? 1 : settle)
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
  ground(s: Stage, y: number) {
    const corrections = this.legs.map(leg=>{
      const foot = point(leg.end.bone)
      return s.heightAt(foot.x,foot.z)-y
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

  reach(side: Hand, to: Vector3, weight: number, curl: number, index: number, palm?: Vector3, handle?: Quaternion) {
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
      if (palm) arm.palm.copy(palm).transformDirection(root.matrixWorld.clone().invert())
      else arm.palm.set(-s,-.22,-.21)
      if (abs(arm.palm.clone().normalize().dot(arm.forward))>.955) arm.palm.set(-s,-.78,.21)
    }
    arm.target.copy(target)
    arm.solve(false,curl,index)
    if (handle) closeGrip(this.bones,ease(curl,.12,1))
    hand.quaternion.copy(arm.socket.quaternion)
    if (weight<1) this.blend(nodes,weight)
    return point(hand)
  }
}

function resting(p: number, fort: boolean) {
  const merry = fort ? hold(p,4,4.04,75.98,76.18) : 0
  const shock = fort ? hold(p,71.41,71.83,72.4,75) : 0
  return {
    smile:fort ? .054+.32*merry-.35*shock : .016, brow:0, pain:0, lids:.19*merry,
    blink:0, jaw:0, round:0, flush:.08+.64*merry, pallor:0, tears:.47*merry, sweat:0,
    mask:!fort && p>=24 ? 1 : 0, cloak:p>=24 ? 1 : 0, shock, swing:0,
    damp:ease(p,25,69), bend:0, twist:0, lean:0, nod:0, tilt:0, shake:0,
  }
}

type Action = [pose:Pose, weight:number, stroke:number]

export class Player {
  readonly pivot: Group
  readonly who: Principal
  readonly fort: boolean
  readonly s: Stage
  private rig?: Rig
  private readonly shadow
  private readonly poses: Action[] = []
  private motion = { steps:0, stroke:0, snap:true }
  private walk = 0
  private step?: Step
  private clock = 0
  private readonly glances: Glance[] = []
  mood = resting(1,false)

  constructor(s: Stage, who: Principal, civil: boolean) {
    this.s = s
    this.who = who
    this.fort = who === 'Fortunato'
    this.pivot = actor(s,lead(who,civil),0,0,0,'idle',{name:who,parent:s.live,blocking:this.motion})
    this.shadow = contact(s.live,0,.01,0,.89,.66)
  }

  get actor() { return actorAt(this.pivot)! }
  get root() { return this.actor.root }
  get x() { return this.pivot.position.x }
  get z() { return this.pivot.position.z }
  get yaw() { return this.pivot.rotation.y }
  get steps() { return this.motion.steps }
  part(name: string) {
    const obj = this.rig?.bones[name] ?? this.root.getObjectByName(name)
    if (!obj) throw new Error(`${this.who}: missing ${name}`)
    return obj
  }
  at(name: string, x=0, y=0, z=0) { return point(this.part(name),x,y,z) }
  local(x: number, y: number, z: number) { return point(this.pivot,x,y,z) }
  grip(side: Hand) { return point(this.actor[`${side}Hand`]) }
  hand(side: Hand, target: Vector3, effort=1, curl=.91, index=curl, palm?:Vector3) {
    return this.rig!.reach(side,target,effort,curl,index,palm)
  }
  bottle(target: Vector3, angle: Quaternion, effort=1, curl=1, yaw=this.yaw) {
    return this.grasp(target,vec(0,1,0).applyQuaternion(angle),effort,curl,yaw)
  }
  grasp(target: Vector3, axis: Vector3, effort: number, curl: number, yaw: number) {
    const up = vec(0,1,0)
    const tilt = new Quaternion().setFromUnitVectors(up,axis)
    const handle = tilt.multiply(new Quaternion().setFromAxisAngle(up,yaw))
    return this.rig!.reach('right',target,effort,curl,curl,undefined,handle)
  }

  reset(p: number) {
    this.rig ??= new Rig(this.actor)
    this.pivot.visible = true
    this.mood = resting(p,this.fort)
    this.glances.length = 0
    this.clock = phase(p)
    this.step = undefined
    this.poses.length = this.walk = this.motion.steps = this.motion.stroke = 0
  }

  // The pupils find the next subject just ahead of the turn of the head.
  // Use the difference of two smooth steps, so adjacent looks cross-fade
  // without snapping back to the partner or relying on a previous frame.
  watch(from:number, until:number, target:Vector3) {
    const start = from <= this.s.setting.line-10000 ? Infinity : this.clock-phase(from)
    const end = until===Infinity ? -Infinity : this.clock-phase(until)
    if (start<=-.234 || end>=.36) return
    this.glances.push({
      target, head:ease(start,-.234,.36)-ease(end,-.234,.36),
      eyes:ease(start,-.18,-.054)-ease(end,-.18,-.054),
    })
  }

  // An effort can take precedence over looking across at the other man.
  concentrate(target:Vector3, weight:number) {
    if (weight<=0) return
    for(const look of this.glances) {
      look.head *= 1-weight
      look.eyes *= 1-weight
    }
    this.glances.push({target,head:weight,eyes:weight})
  }

  place(x:number, z:number, yaw:number) {
    this.step = undefined
    this.pivot.position.set(x,this.s.heightAt(x,z),z)
    this.pivot.rotation.set(0,yaw,0,'YXZ')
  }

  stride(metres: number, weight=1) {
    this.motion.steps = metres/1.144
    this.walk = weight
  }

  footfalls(fraction:number,count:number,path:Trail,tread=false,settle=0) {
    this.step = {fraction,count,path,tread,settle}
  }

  // Take weight onto both feet for a lift. Preserve the approaching
  // stride until the mason has moved to the working side of the block.
  brace(x:number,z:number,yaw:number,weight:number,extension:number) {
    const before = this.step
    this.place(mix(this.x,x,weight),mix(this.z,z,weight),turn(this.yaw,yaw,weight))
    this.walk = mix(this.walk,extension,weight)
    this.motion.steps = mix(this.steps,(x+.924)/1.144,weight)
    if (before && weight<1) this.footfalls(before.fraction,before.count,u=>{
      const [a,b,c] = before.path(u)
      return [mix(a,x,weight),mix(b,z,weight),turn(c,yaw,weight)]
    },false,weight)
  }

  // Arc length, including the complete lengths of earlier spans, drives
  // gait. Blend onto the first stride and settle into the last one.
  route(p: number, ...keys: Key[]) {
    let distance = 0
    for (let i=0; i<keys.length; i++) {
      const [start,x,z,yaw] = keys[i], next = keys[i+1]
      if (!next || p<start) {
        this.place(x,z,yaw)
        this.stride(distance,0)
        return
      }
      const [end,u,w,facing] = next
      const length = hypot(u-x,w-z)
      if (p<end) {
        const fraction = ramp(phase(p),phase(start),phase(end))
        const travel = mix(fraction,ease(fraction,0,1),.34)
        this.place(mix(x,u,travel),mix(z,w,travel),turn(yaw,facing,ease(fraction,0,1)))
        const blend = hold(fraction,0,.17,.81,1)
        this.stride(distance+length*travel,blend*ease(length,.06,.43))
        const turnAngle=abs(turn(yaw,facing,1)-yaw)
        if(length>.028 || turnAngle>.14) {
          const n=Math.ceil(max(length/.421,turnAngle/.732))+1
          this.footfalls(travel,n,q=>[mix(x,u,q),mix(z,w,q),turn(yaw,facing,ease(q,0,1))])
        }
        return
      }
      distance += length
    }
  }

  pose(pose: Pose, weight=1, stroke=.42) {
    if (weight>0) this.poses.push([pose,clamp(weight),clamp(stroke)])
  }

  body(p: number, t: number) {
    const rig = this.rig!, m = this.mood
    const { chest, waist } = rig.bones
    if (this.walk) rig.pose('walk',this.walk,.5,this.steps,t)
    for (const [pose,weight,stroke] of this.poses) rig.pose(pose,weight,stroke,this.steps,t)
    const sway = this.fort ? hold(p,4,4.08,70.95,71.4) : 0
    m.swing = clamp(m.swing+.43*this.walk*sin(tau*this.steps)+sway*.19*sin(3.2*t),-1,1)
    const lean = m.lean+sway*(.046*sin(2.04*t)+.031*cos(1.23*t))
    const bend = m.bend + sway*.037*(1+sin(t*2.4))
    for (const [node,w] of [[waist,.46],[chest,.54]] as const) {
      node.rotateX(bend*w)
      node.rotateY(m.twist*w)
      node.rotateZ(lean*w)
    }
    const support = 1-max(0,...this.poses.map(([,weight])=>weight))
    if (support<1) rig.ground(this.s,this.pivot.position.y)
    if (support>0) {
      const stance = this.step ?? {fraction:0,count:1,path:():[number,number,number]=>[this.x,this.z,this.yaw],tread:false}
      rig.plant(this,stance,support)
    }
    this.shadow.visible = this.pivot.visible
    this.shadow.position.set(this.x,this.s.heightAt(this.x,this.z)+.012,this.z)
    this.shadow.rotation.z = this.yaw
  }

  private bearing(joint:Bone, fallback:Vector3, eye=false) {
    let pitch = 0, yaw = 0, strength = 0
    const follow = (target:Vector3, weight:number) => {
      if (weight<=0) return
      const d = joint.parent!.worldToLocal(target.clone()).sub(joint.position)
      // Lose sight over the shoulder rather than whipping through 180°
      // when the partner crosses the blind spot during a turn.
      const angle = atan2(d.x,d.z)
      const active = weight*(1-ease(abs(angle),1.82,2.99))
      pitch += active * clamp(-atan2(d.y-(eye?0:.12),hypot(d.x,d.z)),-.64,.89)
      yaw += active * clamp(angle,-1.18,1.18)
      strength += weight
    }
    for (const look of this.glances) follow(look.target,eye ? look.eyes : look.head)
    follow(fallback,(1-strength)*(1-.71*this.walk))
    return {pitch,yaw,strength}
  }

  face(p:number, t:number, partner: Player, partnerEye: Vector3) {
    const { bones, face } = this.rig!, mood = this.mood
    const { head, neck, eyeL, eyeR } = bones
    // Both head targets were sampled before either gaze was turned. A
    // close look converges; the two pupils don't run in parallel.
    const aim = partner.pivot.visible ? partnerEye : this.local(0,1.51,2)
    const {yaw,pitch,strength} = this.bearing(neck,aim)
    const micro = (.011*sin(2.6*t)+.009*sin(3.83*t))*(1-mood.shock)
    for (const [joint,w] of [[neck,.4],[head,.6]] as const) {
      joint.rotation.set(
        (1-strength)*joint.rotation.x+(pitch*.83+mood.nod+micro)*w,
        (1-strength)*joint.rotation.y+(yaw*.74+mood.shake+.017*cos(1.72*t))*w,
        joint.rotation.z*.4+mood.tilt*w,'YXZ')
    }
    const flick = .029*Math.tanh(7*sin(t*1.49+sin(t*.76)))
    for (const eye of [eyeL,eyeR]) {
      const gaze = this.bearing(eye,aim,true)
      eye.rotation.set(clamp(gaze.pitch*.87+.012*cos(t*4),-.32,.34),
        clamp(gaze.yaw+flick,-.43,.43),0,'YXZ')
    }
    const [jaw, round, spread] = articulation(p,this.who)
    const expression = face.morphTargetInfluences!, key = face.morphTargetDictionary!
    const period = this.fort ? 5.573 : 6.713
    const blink = (t+.32*cos(.7*t)+(this.fort ? 1.7 : 0))%period
    expression[key.blink] = clamp(max(mood.lids, mood.blink,
      peak(blink,.9,.97,1.099),peak(blink,4.12,4.192,4.318)))
    expression[key.speak] = clamp(max(mood.jaw,jaw))
    expression[key.round] = clamp(max(round,mood.round))
    expression[key.smile] = clamp(mood.smile+spread+.013*cos(t*1.72),-.63,.92)
    expression[key.brow] = clamp(mood.brow+.013*sin(t*2.3)+.087*jaw,-.88,1)
    expression[key.grief] = clamp(mood.pain)
    dress(this.actor, {mask:mood.mask,cloak:mood.cloak,swing:mood.swing,damp:mood.damp,
      breath:sin(t*1.51),shock:mood.shock,phase:t})
    // Adapt to the dim vaults, constrict as the two brands come close
    // and open again as the flame dies. Don't chase every flicker.
    const light = .54*hold(p,24.91,25.115,25.219,25.53)+.47*hold(p,76.876,76.956,77.09,77.267)
    const dark = .61*ease(p,3.95,4.26)+.42*ease(p,25.34,25.994)+.38*ease(p,67.73,68.02)
    const pupil = 1.69+dark-light+.046*sin(t*1.271)+(this.fort ? -.09 : .03)
    complexion(this.actor,{flush:mood.flush,pallor:mood.pallor,sweat:mood.sweat,tears:mood.tears,pupil})
  }
}
