import { SkinnedMesh, Vector3, type Group, type Object3D } from 'three'
import type { Actor, Blocking, Pose } from '../../cast'
import { seated, strideLength } from '../../cast/performance'
import { mix, type P } from '../../furniture/workshop'
import type { Point, Rect, Stage } from '../../world/stage'
import { contact } from '../../world/workshop'
import { play, type Player } from './company'
import { paragraphCounts, settings, type Visit } from './story'
import { reach } from './touch'

export { mix }
const { atan2, sin, cos, min, max } = Math
type Face = number | Point
type Dress = NonNullable<Parameters<typeof play>[6]>
type Direction = [at:number, action:string]
type Key = [at:number,x:number,z:number,pose:Pose,face?:Face,height?:number,pitch?:number,roll?:number]
  | [at:number,pose:Pose,face?:Face,pitch?:number,roll?:number]
type Effect = (p:number)=>void
export const ramp = (p:number,a:number,b:number) => a===b?Number(p>=a):min(1,max(0,(p-a)/(b-a)))
export function ease(p:number,a:number,b:number) {
  const t=ramp(p,a,b)
  return t*t*(3-2*t)
}
export function arc(p:number,a:number,b:number) {
  const u=ramp(p,a,b)
  return 4*u*(1-u)
}
export const hold = (p:number,a:number,b:number,c:number,d:number) => ease(p,a,b)*(1-ease(p,c,d))
export const angle = (x:number,z:number,face:Face) => typeof face==='number'?face:atan2(face[0]-x,face[1]-z)
export const turnBy = (a:number,b:number,u:number) => a+atan2(sin(b-a),cos(b-a))*u
export const point = (o:Object3D,x=0,y=0,z=0):P => o.localToWorld(new Vector3(x,y,z)).toArray()
export const between = (a:P,b:P,f:number):P => [mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f)]

/** A single actor and a single route, including all returns to the same
 * mark. Heights are offsets above the local floor, or above a moving parent.
 * A two-field key changes business on the spot, keeping the last mark. */
export class Part {
  readonly root:Group
  private readonly script:Score
  private readonly motion:Blocking={steps:0,stroke:0,snap:true}
  private readonly cues:((p:number,pose:Pose)=>Pose)[]=[]
  private readonly parts=new Map<string,Object3D>()
  private readonly level:(x:number,z:number)=>number
  private last?:{x:number;z:number;h:number;yaw:number;steps:number}
  private phase?:number
  pose:Pose

  constructor(r:Score,who:Player,at:Point,face:Face,rest:Pose,dress:Dress) {
    this.script=r
    this.level=dress.parent?()=>0:r.s.heightAt
    this.pose=rest
    // company.play owns all fitting and the common detail callback.
    // Supply the distance and stroke *to* that callback, not a second act.
    const options={...dress,parent:dress.parent??r.s.live,y:dress.y??this.level(...at),fit:(a:Actor)=>{
      const sample=a.act
      a.act=(pose,t,intensity)=>sample(pose,this.phase??t,intensity,this.motion)
    }}
    this.root=play(r.s,r.v,who,at,face,()=>this.pose,options)
    if(!dress.parent){
      const shadow=contact(r.s.live,0,.009,0,.98,.66)
      r.after(()=>{
        const {position:{x,y,z},rotation,scale,visible}=this.root
        const floor=this.level(x,z)
        const prone=sin(rotation.x)
        shadow.visible=visible&&Math.abs(y-floor)<.491
        shadow.position.set(x+.79*prone*sin(rotation.y)*scale.y,floor+.012,z+.79*prone*cos(rotation.y)*scale.y)
        shadow.scale.set(scale.y,scale.y*(1+2.1*Math.abs(prone)),1)
        shadow.rotation.z=rotation.y
      })
    }
    const yaw=angle(...at,face), height=this.root.position.y
    r.marks.push(p=>{
      this.root.position.set(at[0],height,at[1])
      this.root.rotation.set(0,yaw,0,'YXZ')
      this.root.visible=true
      this.phase=undefined
      this.motion.steps=0
      this.motion.stroke=ramp(p,r.start,r.end)
      this.pose=rest
      for(const cue of this.cues)this.pose=cue(p,this.pose)
    })
  }

  path(...keys:Key[]) {
    const g=this.root
    const {x:x0,y:y0,z:z0}=g.position
    let {x,z,h,yaw,steps}=this.last??{x:x0,z:z0,h:y0-this.level(x0,z0),yaw:g.rotation.y,steps:0}
    const route=keys.map((k,i)=>{
      if(i&&keys[i-1][0]>=k[0])throw new Error(`${this.script.v.id}: out of order at ${k[0]} for ${g.name}`)
      const [at,u,w]=k
      const moving=typeof u==='number'
      if(moving) {
        x=u; z=w as number; h=k[5]??0
      }
      const pose=(moving?k[3]:u) as Pose
      const face=(moving?k[4]:w) as Face|undefined
      const pitch=(moving?k[6]:k[3]) as number|undefined
      const roll=k[moving?7:4] as number|undefined
      const next=keys[i+1]
      const walking=pose==='walk'||pose==='run'
      const dx=next&&typeof next[1]==='number'?next[1]-x:0
      const dz=next&&typeof next[1]==='number'?(next[2] as number)-z:0
      if(face!==undefined)yaw=angle(x,z,face)
      else if(walking&&(dx||dz))yaw=atan2(dx,dz)
      const previous=steps
      if(walking)steps+=Math.hypot(dx,dz)/(strideLength(pose)*g.scale.y)
      return {at,x,z,h,pose,yaw,pitch:pitch??0,roll:roll??0,walking,previous,steps}
    })
    this.last=route.at(-1)
    return this.cue((p,pose)=>{
      const i=route.findLastIndex(k=>k.at<=p)
      if(i<0)return pose
      const a=route[i],b=route[i+1]??a
      const t=ramp(p,a.at,route[i+1]?.at??this.script.end)
      const f=ease(t,0,1)
      const travel=a.walking?t:seated(a.pose)&&!seated(b.pose)?ease(t,.89,1):f
      const x=mix(a.x,b.x,travel),z=mix(a.z,b.z,travel)
      g.position.set(x,this.level(x,z)+mix(a.h,b.h,f),z)
      g.rotation.set(mix(a.pitch,b.pitch,f),turnBy(a.yaw,b.yaw,ease(t,a.walking?.84:.1,1)),mix(a.roll,b.roll,f),'YXZ')
      this.motion.steps=mix(a.previous,a.steps,t)
      this.motion.stroke=t
      return a.pose
    })
  }

  cue(fn:(p:number,pose:Pose)=>Pose) { this.cues.push(fn); return this }
  // A passage played backwards must undo the same footfalls, not just
  // send a new gait in the opposite direction.
  stride(distance:(p:number)=>number) {
    return this.cue((p,pose)=>{
      this.motion.steps=distance(p)/(this.root.scale.y*strideLength(pose))
      this.phase=this.motion.steps*1.04
      return pose
    })
  }
  show(from:number,to=Infinity) {
    return this.cue((p,pose)=>{this.root.visible=p>=from&&p<to;return pose})
  }
  do(a:number,b:number,pose:Pose) {
    return this.cue((p,rest)=>{
      if(p<a||p>=b)return rest
      this.motion.stroke=ramp(p,a,b)
      return pose
    })
  }
  part(name:string) {
    let part=this.parts.get(name)
    if(!part) {
      part=this.root.getObjectByName(name)
      if(!part)throw new Error(`${this.root.name}: no ${name} in ${this.script.v.id}`)
      this.parts.set(name,part)
    }
    return part
  }
  at(name='rightHand',x=0,y=0,z=0) {return point(this.part(name),x,y,z)}
  look(fn:(p:number)=>P) {
    this.script.posture(p=>{
      const [pitch,yaw,roll]=fn(p)
      const head=this.part('head')
      head.rotateY(yaw);head.rotateX(pitch);head.rotateZ(roll)
    })
    return this
  }
  expression(name:'smile'|'blink'|'brow'|'grief',amount:(p:number)=>number|undefined) {
    this.script.frame(p=>{
      const value=amount(p)
      if(value!==undefined){
        const face=this.part('Face') as SkinnedMesh
        face.morphTargetInfluences![face.morphTargetDictionary![name]]=value
      }
    })
    return this
  }
  hand(side:'left'|'right',a:number,b:number,grip:P|((p:number)=>P),pointing=false) {
    const solve=reach(this.root,side)
    this.script.frame(p=>{
      if(p>=a&&p<b)solve(typeof grip==='function'?grip(p):grip,pointing)
    })
    return this
  }
}

/** This clock has no elapsed-time input. Local paragraphs are one-based;
 * the decimal part is a UTF-16 offset / length in the normalized edition.
 * Resolve paths, the fitted rigs, contacts, props, then collision in order. */
export class Score {
  readonly s:Stage
  readonly v:Visit
  readonly base:number
  readonly start:number
  readonly end:number
  readonly details:((articulation:number,line:number)=>void)[]=[]
  readonly marks:Effect[]=[]
  readonly parts:Part[]=[]
  private readonly shaping:Effect[]=[]
  private readonly business:Effect[]=[]
  private readonly solids:Effect[]=[]
  cues:Direction[]=[]
  constructor(s:Stage,v:Visit) {
    this.s=s
    this.v=v
    const chapter=Math.floor(v.line/10000)
    this.base=chapter*10000
    this.start=v.line-this.base
    const next=settings[chapter-1].find(n=>n.line>v.line)
    this.end=next?next.line-this.base:paragraphCounts[chapter-1]+1
    s.script=this
  }
  script(...entries:Direction[]) {
    if(this.cues.length||entries.length<3||entries[0][0]!==this.start||
      entries.some(([at,text],i)=>!text||at>=(entries[i+1]?.[0]??this.end)))
      throw new Error(`Bad directions for ${this.v.id}`)
    this.cues=entries
    return entries.map(([p])=>p)
  }
  cast(who:Player,at:Point,face:Face,rest:Pose='listen',dress:Dress={}) {
    const part=new Part(this,who,at,face,rest,dress)
    this.parts.push(part)
    return part
  }
  // Complete spine and face changes before solving another performer's
  // contact with the moving bone, independent of cast loading order.
  posture(apply:Effect) {this.shaping.push(apply)}
  frame(apply:Effect) {this.business.push(apply)}
  after(apply:Effect) {this.solids.push(apply)}
  follow(part:Part,label:string,y=1.83,second=false) {
    this.s.follow(second?this.v.turn!:this.v.line,label,part.root,y)
    const mark=this.s.directions.at(-1)!
    const present=(part:Part)=>{
      for(let g:Object3D|null=part.root;g;g=g.parent)if(!g.visible)return false
      return true
    }
    this.after(()=>{
      const witness=present(part)?part:this.parts.find(present)??part
      mark.anchor=witness.root
      mark.label=witness===part?label:witness.root.name
      mark.y=witness===part?y:1.72*witness.root.scale.y
    })
  }
  block(g:Object3D,w:number,d:number,active:()=>boolean=()=>g.visible,offset:P=[0,0,0]) {
    const box:Rect=[0,0,0,0]
    this.s.walls.push(box)
    this.solids.push(()=>{
      if(!active()) {box.fill(-1e3);return}
      const [x,,z]=point(g,...offset)
      const m=g.matrixWorld.elements
      const dx=(Math.abs(m[0])*w+Math.abs(m[8])*d)*.5
      const dz=(Math.abs(m[2])*w+Math.abs(m[10])*d)*.5
      box[0]=x-dx;box[1]=x+dx;box[2]=z-dz;box[3]=z+dz
    })
  }
  sample(line:number,characters?:number) {
    const p=max(this.start,min(this.end,Math.round((line-this.base)*1e8)/1e8))
    for(const place of this.marks)place(p)
    for(const detail of this.details)detail(characters===undefined?p:characters/16,this.base+p)
    for(const shape of this.shaping)shape(p)
    for(const action of this.business)action(p)
    for(const block of this.solids)block(p)
  }
}

export function score(s:Stage) {
  if(!(s.script instanceof Score))throw new Error(`Missing score in ${s.id}`)
  return s.script
}
