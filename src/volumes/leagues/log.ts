import { Vector3, type Group, type Object3D, type SkinnedMesh } from 'three'
import type { Blocking, Pose } from '../../cast'
import { seated, strideLength } from '../../cast/performance'
import type { Point, Rect, Stage } from '../../world/stage'
import type { P } from '../../furniture/workshop'
import { speakerAt } from './dialogue'
import { paragraphCounts, settings, type Motif, type Player, type Visit } from './story'

export const A='Aronnax', C='Conseil', L='Land', N='Nemo', F='Farragut'
export const M='Mate', E='Engineer', H='Hercules', S='Steward', W='Watch', D='Diver'
export const sea:Point=[0,-18], port:Point=[0,-3.72], door:Point=[4.8,1.6]
export type Mark={at:Point,yaw:number,seat?:boolean}
type Face=number | Point | Player
type Action=Pose|'point'|'offer'|'measure'|'study'|'scan'|'shade'|'bow'|'scoop'|'sip'|'write'|
  'warn'|'hush'|'lower'|'examine'|'salute'|'clutch'|'count'|'strike'|'listenUp'|'prone'|'sleep'
type Command=[id:Player, action:Action, face?:Face, x?:number, z?:number, y?:number, pitch?:number, roll?:number]
type Direction=[at:number, direction:string, ...parts:Command[]]
type Key={at:number, action:Action, face:Face, x:number, z:number, y:number, pitch:number, roll:number, steps:number}
type Side='right'|'left'
type Frame=(p:number)=>void
type State={
  pivot:Group
  parts:Map<string,Object3D>
  keys:Key[]
  pose:Pose
  blocking:Blocking
  key:Key
  before:((p:number, pivot:Group, pose:Pose)=>Pose)[]
  grips:Partial<Record<Side,(p:number)=>P|undefined>>
}
export type Sheet=Partial<Record<Motif,(r:Log)=>void>>
const {abs,cos,sin,max,min,hypot,atan2,PI}=Math
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t
export const ramp=(p:number,a:number,b:number)=>a===b?Number(p>=a):min(1,max(0,(p-a)/(b-a)))
export function ease(p:number,a:number,b:number) {
  const u=ramp(p,a,b)
  return u*u*(3-2*u)
}
export function arc(p:number,a:number,b:number) {
  const u=ramp(p,a,b)
  return 4*u*(1-u)
}
export const pulse=(p:number,a:number,b:number,c:number,d:number)=>ease(p,a,b)*(1-ease(p,c,d))
const angle=(a:number,b:number,t:number)=>a+atan2(sin(b-a),cos(b-a))*t
const walks=(a:Action)=>a==='walk'||a==='run'

/** A cue keys the destination, attitude and gaze at a specific syllable.
 * A walking key starts a stride to the next mark; other travel finishes at
 * the destination key. Heading changes take the shortest arc. */
export class Log {
  readonly s:Stage
  readonly v:Visit
  readonly base:number
  readonly start:number
  readonly end:number
  readonly cues:[number,string][]=[]
  readonly details:((articulation:number,line:number)=>void)[]=[]
  readonly players=new Map<Player,State>()
  emptyMark?:{anchor:Object3D,label:string,y:number}
  private readonly fittings=new Map<string,Object3D>()
  private readonly returned=new Map<Object3D,()=>void>()
  private readonly frames:Frame[]=[]
  private readonly walls:Frame[]=[]
  private p=0

  /** Walk-ons sample the same rounded paragraph position as the principals. */
  get position() { return this.p }

  constructor(s:Stage,v:Visit) {
    this.s=s
    this.v=v
    const ch=Math.floor(v.line/10000)
    this.base=ch*10000
    this.start=v.line-this.base
    this.end=(settings[ch-1].find(c=>c.line>v.line)?.line??this.base+paragraphCounts[ch-1]+1)-this.base
    s.script=this
  }

  enroll(id:Player,pivot:Group,m:Mark,blocking:Blocking) {
    const key:Key={at:this.start,action:m.seat?'sit':'listen',x:m.at[0],z:m.at[1],face:m.yaw,
      y:0,pitch:0,roll:0,steps:0}
    this.players.set(id,{pivot,key,pose:'idle',keys:[key],before:[],grips:{},parts:new Map(),blocking})
  }

  state(id:Player) {
    const player=this.players.get(id)
    if(!player)throw Error(`${this.v.id}: ${id} is not on stage`)
    return player
  }
  pivot(id:Player) {return this.state(id).pivot}
  part(id:Player,name:string) {
    const {pivot,parts}=this.state(id)
    let node=parts.get(name)
    if(!node){
      node=pivot.getObjectByName(name)
      if(!node)throw Error(`${this.v.id}: missing ${id} · ${name}`)
      parts.set(name,node)
    }
    return node
  }
  item(name:string) {
    const node=this.fittings.get(name)??this.s.live.getObjectByName(name)
    if(!node)throw Error(`${this.v.id}: missing ${name}`)
    this.fittings.set(name,node)
    return node
  }

  script(...directions:Direction[]) {
    for(const [at,note,...commands] of directions) {
      if((this.cues.length ? at<=this.cues.at(-1)![0] : at!==this.start)||at>=this.end)
        throw Error(`${this.v.id}: out of order at ${at} · ${note}`)
      this.cues.push([at,note])
      for(const [id,action,face,x,z,y=0,pitch=0,roll=0] of commands) {
        const {keys}=this.state(id), prev=keys.at(-1)!
        const key:Key={at,action,face:face??prev.face,x:x??prev.x,z:z??prev.z,y,pitch,roll,steps:prev.steps}
        if(prev.at===at) keys.pop()
        key.steps+=hypot(key.x-prev.x,key.z-prev.z)/strideLength(prev.action==='run'?'run':'walk')
        keys.push(key)
      }
    }
    return this.cues.map(([at])=>at)
  }

  cue(id:Player,fn:State['before'][number]) {this.state(id).before.push(fn)}
  hide(id:Player,from=this.start,until=this.end+1) {
    this.cue(id,(p,g,pose)=>{
      if(p>=from&&p<until)g.visible=false
      return pose
    })
  }
  reach(id:Player,side:Side,fn:(p:number)=>P|undefined) {
    const {grips}=this.state(id), previous=grips[side]
    grips[side]=previous?p=>fn(p)??previous(p):fn
  }
  frame(fn:Frame) {this.frames.push(fn)}
  // A prop can be set down, picked up by either hand and finally thrown.
  // Restore its preset before applying any of those tracks, even if the
  // cursor jumps from the last hand all the way back to the untouched prop.
  loose(node:Object3D) {
    if(this.returned.has(node))return
    const pos=node.position.clone(),q=node.quaternion.clone(),visible=node.visible
    this.returned.set(node,()=>{
      node.position.copy(pos)
      node.quaternion.copy(q)
      node.visible=visible
    })
  }
  block(node:Object3D,w:number,d:number) {
    const wall:Rect=[0,0,0,0]
    this.s.walls.push(wall)
    this.walls.push(()=>{
      if(!node.visible){wall.fill(this.s.bounds[0]-100);return}
      const a=abs(cos(node.rotation.y)), b=abs(sin(node.rotation.y))
      const x=node.position.x,z=node.position.z, dx=(a*w+b*d)/2,dz=(b*w+a*d)/2
      wall[0]=x-dx;wall[1]=x+dx;wall[2]=z-dz;wall[3]=z+dz
    })
  }

  private place(state:State) {
    const p=this.p,{keys,pivot,blocking}=state
    const i=keys.findLastIndex(key=>key.at<=p)
    const a=keys[i], b=keys[i+1]??a
    const u=ramp(p,a.at,a===b?this.end:b.at)
    const moving=walks(a.action)
    const travel=moving?u:ease(u,.36,1)
    const x=mix(a.x,b.x,travel), z=mix(a.z,b.z,travel)
    pivot.position.set(x,this.s.heightAt(x,z)+mix(a.y,b.y,travel),z)
    pivot.visible=true
    pivot.rotation.set(mix(a.pitch,b.pitch,travel),0,mix(a.roll,b.roll,travel),'YXZ')
    state.key=a
    blocking.steps=mix(a.steps,b.steps,travel)/pivot.scale.y
    blocking.stroke=u
    blocking.right=blocking.left=undefined
    const shadow=pivot.children[0]
    if(shadow)shadow.visible=abs(pivot.position.y-this.s.heightAt(x,z))<.15&&abs(pivot.rotation.x)<.4
  }

  private direct(state:State,speaking:boolean) {
    const {key:a,pivot,keys,blocking}=state
    const b=keys[keys.indexOf(a)+1]??a
    const {x,z}=pivot.position
    const yaw=(f:Face)=>{
      if(typeof f==='number')return f
      const target=typeof f==='string'?this.pivot(f).position:undefined
      const [u,v]:Point=target?[target.x,target.z]:f as Point
      return atan2(u-x,v-z)
    }
    const u=blocking.stroke, moving=walks(a.action)&&a.steps!==b.steps
    const travel=moving||a.steps!==b.steps&&u>.36&&u<.99&&a.y===0&&b.y===0&&abs(a.pitch)<.2&&abs(b.pitch)<.2
    const heading=atan2(b.x-a.x,b.z-a.z)
    const start=moving?heading:yaw(a.face)
    const turn=travel?angle(start,heading,ease(u,.36,.47)):start
    pivot.rotation.y=angle(turn,yaw(b.face),ease(u,travel?.89:.78,1))
    let pose:Pose
    const raise=arc(u,0,1)
    const right=(x:number,y:number,z:number)=>{blocking.right=new Vector3(x,y,z)}
    const left=(x:number,y:number,z:number)=>{blocking.left=new Vector3(x,y,z)}
    switch(a.action) {
      case 'point':pose='reach';right(-.16,1.39+.16*raise,.58);break
      case 'offer':pose='listen';right(-.12,1.18+.07*raise,.36+.23*raise);break
      case 'measure':pose='embrace';right(-.21-.27*raise,1.23,.4);left(.21+.27*raise,1.23,.4);break
      case 'study':pose='listen';right(-.07,1.29+.11*raise,.34);left(.16,1.24,.36);break
      case 'scan':pose='pull';right(-.07,1.56,.402);left(.057,1.52,.51);break
      case 'shade':pose='listen';right(-.087,1.684,.206);break
      case 'bow':pose='idle';pivot.rotation.x+=.07+.21*raise;break
      case 'scoop':pose='kneel';right(-.141,.4-.12*raise,.51);break
      case 'sip':pose='sit';right(-.14+.113*raise,.89+.29*raise,.32-.126*raise);break
      case 'write':pose='piano';right(-.171+.18*(u*4%1),.88+.011*cos(61*u),.49);break
      case 'warn':pose='argue';left(.26,1.39+.23*raise,.36);break
      case 'hush':pose='listen';right(-.023,1.511,.194);break
      case 'lower':pose='listen';right(-.214,.94+.19*raise,.439);break
      case 'examine':pose='kneel';right(-.08,.87+.092*raise,.361);left(.097,.84,.332);break
      case 'salute':pose='listen';right(-.12,1.655,.125);break
      case 'clutch':pose='brace';right(-.082,1.15,.198);left(.12,1.17,.22);break
      case 'count':pose='listen';right(-.08+.104*sin(u*PI*4),1.14,.379);left(.118,1.11,.359);break
      case 'strike':pose='pull';right(-.185,1.76-.85*raise,.185+.32*raise);break
      case 'listenUp':pose='listen';pivot.rotation.x-=.196;break
      case 'prone':case 'sleep':
        pose='idle'
        pivot.rotation.x=a.action==='sleep'?-1.48:1.49
        pivot.position.y+=.148
        break
      default:pose=a.action
    }
    if(travel) {
      pose=a.action==='run'?'run':'walk'
      blocking.left=blocking.right=undefined
    }
    if(!moving&&!travel&&speaking) {
      if(seated(pose)&&pose!=='drive'&&pose!=='piano')pose='sitTalk'
      if(['listen','idle','reach','embrace','yearn'].includes(pose))pose='talk'
    } else if(!speaking) {
      if(pose==='sitTalk')pose='sit'
      else if(pose==='talk')pose='listen'
    }
    for(const cue of state.before)pose=cue(this.p,pivot,pose)
    state.pose=pose
    for(const side of ['right','left'] as const) {
      const grip=state.grips[side]?.(this.p)
      if(grip)blocking[side]=pivot.worldToLocal(new Vector3(...grip))
    }
  }

  sample(line:number,characters?:number) {
    this.p=max(this.start,min(this.end,Math.round((line-this.base)*1e8)/1e8))
    const speaker=speakerAt(this.base+min(this.end-1e-8,this.p))
    for(const state of this.players.values())this.place(state)
    for(const [id,state] of this.players)this.direct(state,speaker===id)
    const articulation=characters===undefined?this.p:characters/16
    for(const detail of this.details)detail(articulation,line)
    // Speaking never overrides another physical task. A sailor can call
    // out while swimming or gripping the rail; he does not have to stand
    // up in order to speak. Equally, a warning gesture needn't be voiced.
    for(const [id,{pose}] of this.players){
      const face=this.part(id,'Face') as SkinnedMesh
      const morph=face.morphTargetInfluences!,key=face.morphTargetDictionary!
      if(speaker===id) {
        const mouth=.5+.5*sin(19*articulation+.7*sin(7*articulation))
        morph[key.speak]=max(morph[key.speak],.07+.237*mouth)
        morph[key.round]=max(morph[key.round],.18*(1-mouth))
      } else if(pose==='argue'||pose==='talk'||pose==='sitTalk'){
        morph[key.speak]=morph[key.round]=0
      }
    }
    for(const restore of this.returned.values())restore()
    for(const fn of this.frames)fn(this.p)
    for(const fn of this.walls)fn(this.p)
  }
}

export function action(s:Stage,fn:Frame) {
  if(!(s.script instanceof Log))throw Error(`${s.id}: missing ship’s log`)
  s.script.frame(fn)
}
