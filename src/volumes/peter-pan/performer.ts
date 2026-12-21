import { SkinnedMesh, Vector3, type Group, type Object3D } from 'three'
import { makeActor, type Actor, type Pose } from '../../cast'
import { looks, finish, speaker, type Role } from '../../cast/peter-pan'
import { portraitFor } from '../../cast/portrait'
import { Rig, point, type Step, type Hand } from '../../cast/pose'
import { strideLength } from '../../cast/performance'
import { actor, actorAt } from '../../world/acting'
import type { Stage } from '../../world/stage'
import { contact, spark } from '../../world/workshop'
import { repose, sail } from './balance'
import { resting, express, type Mood, type Glance } from './expression'
import { clamp, ease, hold, mix, phase, ramp, turn } from './time'

export type Facing = number | readonly [x:number, z:number]
export type Mark = readonly [p:number, x:number, z:number, yaw:Facing, y?:number, pitch?:number, roll?:number]
type Target = Performer | Object3D | Vector3
type Gesture = [Pose, number, number]
const bearing = (x:number,z:number,facing:Facing) =>
  typeof facing === 'number' ? facing : Math.atan2(facing[0]-x,facing[1]-z)

// A fairy lights whatever she is passing. A hidden or sleeping fairy does
// not leave diffuse light behind on the woodwork, even on a direct jump.
function radiance(s: Stage, role: Role) {
  const tint = role === 'mab' ? 0xaffaff : role === 'cobweb' ? 0xd1bdff : 0xffdc87
  const light = s.lightAt(0,0,0,tint,0,3.9)
  light.name = `${portraitFor(looks[role].role).name} · living light`
  const bloom = spark(s.live,0,0,0,tint,.37,.34)
  return (a: Performer,t: number) => {
    const glow = a.visible ? clamp(a.mood.glow,0,2) : 0
    const flux = glow*(.92+.064*Math.sin(11*t)+.016*Math.sin(37*t))
    const at = a.at('chest',0,0,-.24)
    light.position.copy(at)
    light.intensity = (s.late ? .72 : .46)*flux
    bloom.visible = flux > .001
    bloom.position.copy(at)
    bloom.scale.setScalar(.54*Math.sqrt(flux))
  }
}

/** A persistent stage mark with one or more fitted bodies. A change of
 * costume can also change a person's age, proportions and eye height. */
export class Performer {
  readonly pivot: Group
  readonly s: Stage
  readonly who: Role
  readonly eye = new Vector3()
  mood: Mood
  private readonly chapter: number
  private readonly seed: number
  private readonly opening: Mark
  private readonly base: Pose
  private readonly rigs = new WeakMap<Actor,Rig>()
  private readonly changes = new Map<Role,Actor>()
  private readonly requested = new Set<Role>()
  private readonly motion = { steps:0, stroke:0, snap:true }
  private readonly shadows
  private readonly lamp?: ReturnType<typeof radiance>
  private readonly glances: [Target, number][] = []
  private readonly poses: Gesture[] = []
  private readonly initial: Mood
  private lookKey: Role
  private walk = 0
  private running = false
  private step?: Step
  private flight = 0
  private kick = 0
  private lying = 0

  constructor(s:Stage, chapter:number, role:Role, x:number, z:number, yaw:Facing, pose:Pose, y:number, order:number) {
    this.s = s
    this.chapter = chapter
    this.who = this.lookKey = role
    this.base = pose
    this.seed = (order*2.399963+role.length*.63)%9.3
    this.opening = [0,x,z,yaw,y]
    const { role:key, scale } = looks[role]
    const spec = portraitFor(key)
    this.initial = resting(spec.motion[3],s.late)
    this.mood = { ...this.initial }
    this.pivot = actor(s,key,x,z,bearing(x,z,yaw),()=>this.base,{
      y, scale, name:spec.name, blocking:this.motion, delay:this.seed, parent:s.live,
      appearance:()=>this.changes.get(this.lookKey),
    })
    this.pivot.userData.person = speaker(role)
    this.shadows = contact(s.live,x,.005,z,.78,.57)
    if (role==='tink' || role==='mab' || role==='cobweb') this.lamp = radiance(s,role)
  }

  get x() { return this.pivot.position.x }
  get y() { return this.pivot.position.y }
  get z() { return this.pivot.position.z }
  get yaw() { return this.pivot.rotation.y }
  get scale() { return this.pivot.scale.y }
  get steps() { return this.motion.steps }
  get visible() { return this.pivot.visible }
  set visible(value: boolean) { this.pivot.visible = value }
  get actor() { return actorAt(this.pivot)! }
  get root() { return this.actor.root }
  private get rig() {
    const a = this.actor
    let solve = this.rigs.get(a)
    if (!solve) {
      const rig = new Rig(a)
      // Facial fibres must follow the *clone's* mouth, not the template.
      a.root.traverse(part=>{
        if (!(part instanceof SkinnedMesh)) return
        if (part.userData.followsFace) part.morphTargetInfluences = rig.face.morphTargetInfluences
        if (part.userData.followsCloth) part.morphTargetInfluences = rig.suit.morphTargetInfluences
      })
      this.rigs.set(a,solve = rig)
    }
    return solve
  }

  look(role: Role) {
    if (role === this.who || this.requested.has(role)) return this
    this.requested.add(role)
    const key = looks[role].role
    this.s.cast.push(makeActor(key,undefined,looks[this.who].role).then(a=>{
      a.root.userData.rawRole = looks[this.who].role
      this.changes.set(role,a)
      this.s.cleanup.push(a.dispose)
    }))
    return this
  }

  wear(role: Role) {
    if (role !== this.who && !this.changes.has(role)) throw new Error(`${this.s.id}: unprepared look ${role}`)
    this.lookKey = role
    this.pivot.scale.setScalar(looks[role].scale)
  }

  part(name: string): Object3D {
    const o = this.rig.bones[name] ?? this.root.getObjectByName(name)
    if (!o) throw new Error(`${this.s.id} · ${this.lookKey} has no ${name}`)
    return o
  }
  at(name: string, x=0, y=0, z=0) { return point(this.part(name),x,y,z) }
  local(x:number,y:number,z:number) { return point(this.pivot,x,y,z) }
  grip(side:Hand) { return point(this.actor[`${side}Hand`]) }
  hand(side:Hand,target:Vector3,weight=1,curl=.85,index=curl,palm?:Vector3,forward?:Vector3) {
    return this.rig.reach(side,target,clamp(weight),curl,index,palm,undefined,forward)
  }

  reset() {
    const [,x,z,yaw,y] = this.opening
    this.wear(this.who)
    this.visible = true
    this.place(x,z,yaw,y)
    Object.assign(this.mood,this.initial)
    this.glances.length = this.poses.length = 0
    this.flight = this.kick = this.lying = 0
    this.walk = this.motion.steps = this.motion.stroke = 0
    this.running = false
  }

  place(x:number,z:number,yaw:Facing=0,y=this.s.heightAt(x,z),pitch=0,roll=0) {
    this.step = undefined
    this.pivot.position.set(x,y,z)
    this.pivot.rotation.set(pitch,bearing(x,z,yaw),roll,'YXZ')
  }

  stride(distance:number,weight=1,run=false) {
    this.walk = clamp(weight)
    this.running = run
    this.motion.steps = distance/(this.scale*strideLength(run ? 'run' : 'walk'))
  }

  // Interpolate routes by reading distance, including every preceding
  // span in the stride count. The alternating plants remain in the world
  // as the pelvis moves forward or turns between the feet.
  route(p:number, ...marks: Mark[]) {
    let distance = 0
    for (let i=0; i<marks.length; i++) {
      const [start,x,z,facing,y,pitch=0,roll=0] = marks[i]
      const yaw = bearing(x,z,facing)
      const next = marks[i+1]
      if (!next || p < start) {
        this.place(x,z,yaw,y,pitch,roll)
        this.stride(distance,0)
        return
      }
      const [end,toX,toZ,toFace,toY,toPitch=0,toRoll=0] = next
      const endYaw = bearing(toX,toZ,toFace)
      const length = Math.hypot(toX-x,toZ-z)
      if (p<end) {
        const from = phase(this.chapter,start), to = phase(this.chapter,end)
        const u = ramp(phase(this.chapter,p),from,to)
        const travel = mix(u,ease(u,0,1),.45)
        const path = (f:number):[number,number,number] =>
          [mix(x,toX,f),mix(z,toZ,f),turn(yaw,endYaw,ease(f,0,1))]
        const [a,b,angle] = path(travel)
        const floor = this.s.heightAt
        const height = y===undefined && toY===undefined ? floor(a,b)
          : mix(y ?? floor(x,z),toY ?? floor(toX,toZ),travel)
        this.place(a,b,angle,height,mix(pitch,toPitch,travel),mix(roll,toRoll,travel))
        const turns = Math.abs(turn(yaw,endYaw,1)-yaw)
        const running = length > 2.23*this.scale*(to-from)
        this.stride(distance+length*travel,hold(u,0,.13,.87,1)*ease(length,.025,.32),running)
        if (length>.018 || turns>.11) {
          const tread = Math.abs(floor(x,z)-floor(toX,toZ))>.055
          const count = 1+Math.ceil(Math.max(length/((tread ? .29 : .407)*this.scale),turns/.74))
          this.step = { fraction:travel,count,path,tread }
        }
        return
      }
      distance += length
    }
  }

  pose(pose:Pose,weight=1,stroke=.43) {
    if (weight>0) this.poses.push([pose,clamp(weight),clamp(stroke)])
  }
  fly(weight=1,kick=.3) { this.flight = clamp(weight); this.kick = kick }
  rest(weight=1) { this.lying = clamp(weight) }
  watch(target:Target,weight=1) { if (weight>0) this.glances.push([target,clamp(weight)]) }

  body(t:number) {
    const rig = this.rig, m = this.mood
    const clock = t+this.seed
    const suspended = Math.max(this.flight,this.lying)
    const gait = this.walk*(1-suspended)
    if (gait) rig.pose(this.running?'run':'walk',gait,.45,this.steps,clock)
    let weight = this.base==='idle' ? 1 : 0
    for (const [pose,w,stroke] of this.poses) {
      rig.pose(pose,w,stroke,this.steps,clock)
      if (pose!=='idle' && pose!=='walk' && pose!=='run') weight *= 1-w
    }
    const {waist,chest} = rig.bones
    for (const [b,f] of [[waist,.44],[chest,.56]] as const) {
      b.rotateX(m.bend*f)
      b.rotateY(m.twist*f)
      b.rotateZ(m.lean*f)
    }
    // A seated child, a mermaid in a gully or someone kneeling atop a
    // mattress is supported by the set or the water, not the floor below.
    const ground = this.s.heightAt(this.x,this.z)
    const onFloor = Math.abs(this.y-ground)<.015 && Math.abs(this.pivot.rotation.x)<.15
    if (onFloor && !suspended) {
      if (weight<1) rig.ground(this.s,ground,this.scale)
      if (weight && (!this.walk || this.step)) {
        const stance: Step = this.step ?? {
          fraction:0, count:1, path:()=>[this.x,this.z,this.yaw], tread:false,
        }
        const width = portraitFor(looks[this.lookKey].role).motion[2]
        rig.plant(this,this.scale*width,stance,weight)
      }
    }
    if (this.flight) sail(rig,this.lookKey,clock,this.flight,this.kick,this.pivot.rotation.z)
    if (this.lying) repose(rig,clock,this.lying)
    this.eye.copy(this.at('eyeL')).lerp(this.at('eyeR'),.5)
    m.swing = clamp(m.swing+.48*gait*Math.sin(2*Math.PI*this.steps),-1,1)
  }

  face(p:number,t:number) {
    const looks: Glance[] = []
    for (const [subject,amount] of this.glances) {
      const target = subject instanceof Performer ? subject.eye : subject instanceof Vector3 ? subject : point(subject)
      looks.push({target,amount})
    }
    express(this.rig,looks,this.mood,speaker(this.lookKey),this.chapter,p,t,this.seed,this.flight,this.pivot.rotation.x)
  }

  detail(t:number) {
    const ground = this.s.heightAt(this.x,this.z)
    const prone = Math.sin(this.pivot.rotation.x)
    const offset = .79*prone*this.scale
    const shade = this.shadows
    shade.visible = this.visible && this.scale>.25 && this.y>=ground-.09 && this.y-ground<.46
    shade.position.set(this.x+offset*Math.sin(this.yaw),ground+.01,this.z+offset*Math.cos(this.yaw))
    shade.scale.set(this.scale,this.scale*(1+2.2*Math.abs(prone)),1)
    shade.rotation.z = this.yaw
    this.lamp?.(this,t)
    finish(this.actor,this.lookKey,{ ...this.mood, phase:t+this.seed, flight:this.flight })
  }
}
