import { Group, Mesh, Quaternion, SkinnedMesh, Vector3, type Object3D } from 'three'
import type { Actor, Blocking, Pose } from '../../cast'
import { seated, strideLength } from '../../cast/performance'
import { settings, type GatsbySetting } from '../../story/settings'
import { readings } from '../../story/timeline'
import { actorAt } from '../acting'
import type { Point, Stage } from '../stage'
import type { XYZ } from '../workshop'

export const N='Nick Carraway', G='Jay Gatsby', D='Daisy Buchanan', T='Tom Buchanan', J='Jordan Baker'
export const M='Myrtle Wilson', W='George Wilson', H='Henry Gatz', O='Owl Eyes', B='Meyer Wolfshiem'
export const { PI, sin, cos, min, max, abs, hypot, atan2 } = Math
export const half = PI/2
export const mix = (a:number,b:number,u:number) => a+(b-a)*u
export const clamp = (x:number) => max(0,min(1,x))
export const smooth = (x:number) => clamp(x)**2*(3-2*clamp(x))
export const arch = (x:number) => 4*clamp(x)*(1-clamp(x))
const turn = (a:number,b:number,u:number) => a+atan2(sin(b-a),cos(b-a))*u

type Face = number | Point | string
type Key = [at:number, pose:Pose, atMark?:Point, facing?:Face, elevation?:number, pitch?:number, roll?:number]
type Move = [at:number, x:number, z:number, elevation?:number, yaw?:number, pitch?:number, roll?:number]
type Note = [at:number,direction:string]
type Line = [at:number, ...speakers:string[]]
type Frame = (p:number) => void
type Cue = (p:number,pivot:Group,pose:Pose) => Pose
type Side = 'left' | 'right'
type Grip = (p:number) => XYZ | undefined
type Track = {
  keys: ReturnType<typeof block>
  pose: Pose; pivot: Group
  index:number; progress:number; travel:number
  motion: Blocking
  grips: Partial<Record<Side,Grip>>
  cues: Cue[]
  still?:number
  blend?: ReturnType<typeof transition>
}
export type Direction = (r: Play) => void
export type Scene = GatsbySetting['id']

// Gutenberg's paragraph IDs are the lines on which the paragraphs START.
// 72.99 → 91 can be a single character. Interpolate in rejoined UTF-16
// space, never in the (often enormous) gaps between successive line IDs.
const spans = readings.map(({cues})=>{
  const map = new Map<number,{at:number,length:number}>()
  let n = 0
  for (const [line,,text] of cues) {
    let row = map.get(line)
    if (!row) map.set(line,row={at:n,length:0})
    const size = text.length+Number(row.length>0)
    row.length += size
    n += size
  }
  return {map,lines:[...map.keys()],size:n}
})

function block(g:Group, keys:Key[], offset:(p:number)=>number) {
  let {x,y,z}=g.position, face:Face=g.rotation.y, steps=0
  return keys.map(([at,pose,mark,toward,height,pitch=0,roll=0],i)=>{
    if (i && at<=keys[i-1][0]) throw new Error(`Unordered path: ${g.name} at ${at}`)
    if (mark) [x,z]=mark
    if (height!==undefined) y=height
    const next=keys[i+1]
    const [u,v]=next?.[2]??[x,z], distance=hypot(u-x,v-z)
    const walking=pose==='walk'||pose==='run'
    // A speaking actor can finish a line before crossing to the next
    // mark. Budget a stride's worth of glyphs for each stride to cover.
    // Keep changes of seat, falls, lifts and turns out of this footwork.
    const crossing=!walking && distance>.46 && abs(pitch)<.4 && abs(next?.[5]??0)<.4 &&
      ['idle','listen','talk','argue','reach'].includes(pose) && next[1]!=='jump' &&
      abs(y-(next[4]??y))<.4
    const c=offset(at)
    const depart=crossing ? max(.14,1-distance*14/max(1,offset(next[0])-c)) : 0
    const heading=atan2(u-x,v-z)
    const start=steps
    if(walking||crossing)steps+=distance/strideLength(pose)
    if(walking&&distance)face=heading
    face=toward??face
    return {at,c,pose,face,x,y,z,pitch,roll,walking,crossing,depart,heading,start,steps}
  })
}

/** Blend the weight transfer out of a chair by *distance through the
 * sentence*. A seek directly to the middle of a rise is still a rise. */
function transition(rig:Actor) {
  const face=rig.root.getObjectByName('Face') as SkinnedMesh
  const bones=[...face.skeleton.bones,rig.leftHand,rig.rightHand]
  const rotations=bones.map(()=>new Quaternion())
  const hips=face.skeleton.getBoneByName('hips')!, seat=new Vector3()
  const folds=(rig.root.getObjectByName('Fabric') as SkinnedMesh).morphTargetInfluences
  const from=folds?.slice()
  return (previous:Pose,pose:Pose,t:number,motion:Blocking,u:number)=>{
    rig.act(previous,t,1,{...motion,stroke:1,left:undefined,right:undefined})
    bones.forEach((b,i)=>rotations[i].copy(b.quaternion))
    seat.copy(hips.position)
    if (from&&folds) folds.forEach((v,i)=>from[i]=v)
    rig.act(pose,t,1,motion)
    hips.position.lerp(seat,1-u)
    bones.forEach((b,i)=>b.quaternion.slerp(rotations[i],1-u))
    if (from&&folds) folds.forEach((v,i)=>folds[i]=mix(from[i],v,u))
  }
}

export class Play {
  readonly s:Stage
  readonly start:number
  readonly end:number
  readonly actors: ((articulation:number,line:number)=>void)[]=[]
  readonly details: ((articulation:number,line:number)=>void)[]=[]
  cues:Note[]=[]
  private readonly spans:typeof spans[number]
  private readonly tracks=new Map<string,Track>()
  private readonly props=new Map<string,Group>()
  private readonly lines:Line[]=[]
  private readonly scenery:Frame[]=[]
  private readonly placements:Frame[]=[]
  private readonly frames:Frame[]=[]
  private readonly collisions:Frame[]=[]
  private miles:[number,number][]=[]
  private c=0
  private t=0
  private p=0

  constructor(s:Stage) {
    this.s=s
    this.start=s.setting.line
    const chapter=settings.findIndex(list=>list.some(v=>v.line===this.start))
    this.spans=spans[chapter]
    this.end=settings[chapter].find(v=>v.line>this.start)?.line??this.spans.lines.at(-1)!+1
  }

  script(...notes:Note[]) {
    if(notes.length<3 || notes[0][0]!==this.start || notes.some(([p,text],i)=>
      !text||!this.spans.map.has(Math.floor(p))||p>=this.end||i&&p<=notes[i-1][0])) {
      throw new Error(`Invalid Gatsby directions for ${this.s.id}`)
    }
    this.cues=notes
    return notes.map(([at])=>at)
  }
  // Empty speaker lists are deliberate rests. The cast does not trade
  // lines on a timer. A seated speaker remains on the same seat.
  say(...lines:Line[]) {
    this.lines.push(...lines)
    this.lines.sort((a,b)=>a[0]-b[0])
  }

  offset = (p:number):number => {
    if (p===this.p) return this.c
    const line=Math.floor(p), entry=this.spans.map.get(line)
    return entry ? entry.at+entry.length*(p-line) :
      this.spans.map.get(this.spans.lines.find(l=>l>p)!)?.at??this.spans.size
  }
  progress(p:number,a:number,b:number) {
    const begin=this.offset(a), end=this.offset(b)
    return end===begin ? Number(p>=b) : clamp((this.offset(p)-begin)/(end-begin))
  }
  ease(p:number,a:number,b:number) { return smooth(this.progress(p,a,b)) }
  arc(p:number,a:number,b:number) { return arch(this.progress(p,a,b)) }
  since(at:number) { return this.c-this.offset(at) }
  get articulation() { return this.t }
  // Distances along the moving roadbed. A halt has the same odometer
  // reading at both ends; the road, countryside and axles all stop.
  journey(...distance:[number,number][]) { this.miles=distance }
  distance(p:number) {
    const i=max(0,this.miles.findLastIndex(([at])=>at<=p))
    const a=this.miles[i],b=this.miles[i+1]??a
    return mix(a[1],b[1],this.progress(p,a[0],b[0]))
  }

  object(name:string) {
    let found=this.props.get(name)
    if(!found) {
      const obj=this.s.live.getObjectByName(name)
      if(!obj) throw new Error(`${this.s.id}: missing ${name}`)
      this.props.set(name,found=obj as Group)
    }
    return found
  }
  identify(id:string,pivot:Object3D) {
    this.props.set(id,pivot as Group)
    return id
  }
  // Give identically introduced members of a group private rehearsal
  // marks without changing the public stage or cast names.
  company(name:string) {
    return this.s.live.getObjectsByProperty('name',name).map((o,i)=>{
      const id=name+' · '+(i+1)
      this.props.set(id,o as Group)
      return id
    })
  }
  part(id:string,name:string) {
    const bone=this.object(id).getObjectByName(name)
    if (!bone) throw new Error(`${this.s.id}: no ${name} on ${id}`)
    return bone
  }
  point(id:string,name='rightHand'):XYZ {
    return this.part(id,name).getWorldPosition(new Vector3()).toArray()
  }
  local(id:string,x:number,y:number,z:number):XYZ {
    return this.object(id).localToWorld(new Vector3(x,y,z)).toArray()
  }
  follow(item:Object3D,id:string,part='rightHand') {
    const joint=this.part(id,part)
    joint.getWorldPosition(item.position)
    joint.getWorldQuaternion(item.quaternion)
  }

  private track(id:string) {
    let track=this.tracks.get(id)
    if(!track) {
      const pivot=this.object(id)
      track={keys:block(pivot,[[this.start,'idle']],this.offset),pivot,pose:'idle',grips:{},
        index:0,progress:0,travel:0,motion:{steps:0,stroke:0,snap:true},cues:[]}
      this.tracks.set(id,track)
    }
    return track
  }
  move(id:string,...keys:Key[]) {
    const t=this.track(id)
    t.keys=block(t.pivot,keys,this.offset)
  }
  // Used by bearers whose common path is on the parent stretcher.
  steps(id:string,distance:number) {
    const t=this.track(id)
    t.motion.steps=distance/strideLength('walk')/t.pivot.scale.y
  }
  cue(id:string,fn:Cue) { this.track(id).cues.push(fn) }
  still(id:string,at:number) { this.track(id).still=at }
  hide(id:string,a:number,b=this.end+1) {
    this.cue(id,(p,g,pose)=>{if(p>=a&&p<b) g.visible=false; return pose})
  }
  show(id:string,a:number,b=this.end+1) {
    this.cue(id,(p,g,pose)=>{g.visible=p>=a&&p<b; return pose})
  }
  reach(id:string,side:Side,a:number,b:number,target:XYZ|Grip) {
    const {grips}=this.track(id)
    const prev=grips[side]
    grips[side]=p=>p>=a&&p<b ? typeof target==='function'?target(p):target : prev?.(p)
  }
  join(one:string,two:string,a:number,b:number,target:XYZ|Grip,first:Side='right',second:Side='right') {
    this.reach(one,first,a,b,target)
    this.reach(two,second,a,b,target)
  }
  // Set the moving floor first. Then pose bodies, place props at the
  // solved grips, and finally update the observer's collision plan.
  before(fn:Frame) { this.scenery.push(fn) }
  place(fn:Frame) { this.placements.push(fn) }
  frame(fn:Frame) { this.frames.push(fn) }
  path(g:Object3D,...moves:Move[]) {
    let {y}=g.position, {y:angle}=g.rotation
    const keys=moves.map(([at,x,z,h,yaw,pitch=0,roll=0])=>{
      y=h??y
      angle=yaw??angle
      return {at,x,y,z,angle,pitch,roll}
    })
    this.before(p=>{
      const i=max(0,keys.findLastIndex(k=>k.at<=p))
      const a=keys[i], b=keys[i+1]??a, u=this.ease(p,a.at,b.at)
      g.position.set(mix(a.x,b.x,u),mix(a.y,b.y,u),mix(a.z,b.z,u))
      g.rotation.set(mix(a.pitch,b.pitch,u),turn(a.angle,b.angle,u),mix(a.roll,b.roll,u),'YXZ')
    })
  }
  block(g:Object3D,w:number,d:number) {
    this.s.block(0,0,w,d)
    const wall=this.s.walls.at(-1)!
    this.collisions.push(()=>{
      if(!g.visible) return void wall.fill(this.s.bounds[0]-100)
      const {x,z}=g.position, a=abs(cos(g.rotation.y)), b=abs(sin(g.rotation.y))
      const width=abs(g.scale.x)*w, depth=abs(g.scale.z)*d
      const dx=(a*width+b*depth)/2, dz=(a*depth+b*width)/2
      wall[0]=x-dx; wall[1]=x+dx; wall[2]=z-dz; wall[3]=z+dz
    })
  }

  private pose(id:string,track:Track,p:number,beat:number,speaker:number) {
    const {keys,pivot,motion,cues,index:i,progress:u,travel}=track
    const a=keys[i], b=keys[i+1]??a
    const yaw=(face:Face)=>{
      if(typeof face==='number') return face
      if(typeof face==='string') {
        const other=this.object(face)
        const target=pivot.parent!.worldToLocal(other.getWorldPosition(new Vector3()))
        return atan2(target.x-pivot.position.x,target.z-pivot.position.z)
      }
      return atan2(face[0]-pivot.position.x,face[1]-pivot.position.z)
    }
    const blend=smooth(u)
    const face=a.crossing ? turn(yaw(a.face),a.heading,smooth((u-a.depart+.072)/.117)) : yaw(a.face)
    pivot.rotation.set(mix(a.pitch,b.pitch,blend),turn(face,yaw(b.face),smooth((travel-.72)/.28)),
      mix(a.roll,b.roll,blend),'YXZ')
    pivot.visible=true
    motion.steps=mix(a.start,a.steps,travel)/max(.01,pivot.scale.y)
    let pose:Pose=a.crossing&&travel>0?'walk':a.pose
    const speaking=this.lines[speaker]?.includes(id)
    if (speaking) {
      if(pose==='sit') pose='sitTalk'
      if(pose==='idle'||pose==='listen') pose='talk'
    }
    const at=speaking?this.lines[speaker][0]:this.cues[beat][0]
    const end=speaking?this.lines[speaker+1]?.[0]:this.cues[beat+1]?.[0]
    motion.stroke=pose==='yearn'||pose==='drink'||pose==='conspire'||pose==='phone'?u:
      this.progress(p,at,end??this.end)
    for(const cue of cues) pose=cue(p,pivot,pose)
    track.pose=pose
    const shade=pivot.children[0]
    if (shade instanceof Mesh && !(shade instanceof SkinnedMesh))
      shade.visible=abs(pivot.rotation.x)<.3&&pivot.position.y<.4
  }

  private act(id:string,track:Track,p:number) {
    const {pivot,keys,pose,motion,grips,index:i,progress:u}=track
    const a=keys[i]
    const rig=actorAt(pivot)
    if(!rig) throw new Error(`${this.s.id}: no rig for ${id}`)
    for (const side of ['left','right'] as const) {
      const grip=grips[side]?.(p)
      motion[side]=grip?rig.root.worldToLocal((motion[side]??new Vector3()).set(...grip)):undefined
    }
    const previous=keys[i-1]
    const from=previous?.crossing?'walk':previous?.pose
    const t=track.still!==undefined&&p>=track.still?this.offset(track.still)/16:this.t
    if (from && (seated(from)!==seated(pose)||(from==='kneel')!==(pose==='kneel')) &&
        this.c-a.c<7 && u<.74 && !motion.left && !motion.right) {
      const transfer=track.blend??=transition(rig)
      transfer(from,pose,t,motion,smooth(max((this.c-a.c)/7,u/.74)))
    } else rig.act(pose,t,1,motion)
  }

  sample(line:number,characters?:number) {
    const p=clampPosition(line,this.start,this.end)
    this.c=this.offset(p)
    this.p=p
    this.t=(characters??this.c)/16
    for(const act of this.actors) act(this.t,p)
    for(const draw of this.scenery) draw(p)
    // Resolve all foot positions before eye lines or paired grips, so a
    // partner is never followed one frame late on a seek.
    for(const track of this.tracks.values()) {
      const {keys,pivot}=track
      const i=max(0,keys.findLastIndex(k=>k.at<=p)), a=keys[i], b=keys[i+1]??a
      const u=this.progress(p,a.at,a===b?this.end:b.at)
      const rising=seated(a.pose)&&!seated(b.pose)
      const travel=a.walking?u:a.crossing?clamp((u-a.depart)/(1-a.depart)):
        rising?smooth((u-.884)/.116):smooth(u)
      track.index=i;track.progress=u;track.travel=travel
      pivot.position.set(mix(a.x,b.x,travel),mix(a.y,b.y,rising?travel:smooth(u)),mix(a.z,b.z,travel))
    }
    for(const place of this.placements)place(p)
    const beat=this.cues.findLastIndex(([at])=>at<=p), voice=this.lines.findLastIndex(([at])=>at<=p)
    for(const [id,t] of this.tracks) this.pose(id,t,p,beat,voice)
    for(const [id,t] of this.tracks) this.act(id,t,p)
    // Drivers, musicians and people with occupied hands can speak without
    // letting go of the wheel or leaving their current action.
    for(const id of this.lines[voice]?.slice(1)??[]) {
      const track=this.tracks.get(String(id))
      if(!track||['talk','sitTalk','argue'].includes(track.pose))continue
      const face=this.part(String(id),'Face') as SkinnedMesh
      const shapes=face.morphTargetInfluences!, names=face.morphTargetDictionary!
      shapes[names.speak]=.184+.131*sin(23*this.t)+.048*cos(13*this.t)
      shapes[names.round]=.133+.121*cos(17*this.t)
    }
    for(const detail of this.details) detail(this.t,p)
    for(const draw of this.frames) draw(p)
    for(const update of this.collisions) update(p)
  }
}

function clampPosition(line:number,start:number,end:number) {
  return min(end,max(start,Math.round(line*1e8)/1e8))
}

export function score(s:Stage) {
  if(!(s.script instanceof Play)) throw new Error(`No Gatsby play for ${s.id}`)
  return s.script
}

export function road(s:Stage,draw:(distance:number)=>void) {
  const play=score(s)
  play.before(p=>draw(play.distance(p)))
}
