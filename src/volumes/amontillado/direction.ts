import { Group, Vector3, type Object3D } from 'three'
import type { Stage } from '../../world/stage'
import { Player, point, vec } from './players'
import { at, clamp, ease, phase } from './phrasing'
import { paragraphCounts, settings, type Visit } from './story'

export type Action = (p:number, t:number) => void
type Cue = [number,string]

/** One reversible blocking pass. Everything touching another performer
 * reads that performer's current frame, including on a direct jump. */
export class Duet {
  readonly s: Stage
  readonly v: Visit
  readonly start: number
  readonly end: number
  readonly m: Player
  readonly f: Player
  readonly cues: Cue[] = []
  readonly actors: Action[] = []
  readonly details: Action[] = []
  private readonly blocking: Action[] = []
  private readonly contacts: Action[] = []
  private readonly effects: Action[] = []

  constructor(s:Stage, v:Visit) {
    this.s = s
    this.v = v
    this.start = v.line-10000
    this.end = (settings[0].find(next=>next.line>v.line)?.line ?? (10001+paragraphCounts[0]))-10000
    s.script = this
    this.m = new Player(s,'Montresor',v.beat==='vow')
    this.f = new Player(s,'Fortunato',v.beat==='vow')
  }

  // Each department can reference the same mark by its returned coordinate.
  // Check the order as written; a changed printing must not silently re-sort it.
  cue(p:number, direction:string) {
    if (this.cues.length ? p<=this.cues.at(-1)![0] || p>=this.end : p!==this.start)
      throw new Error(`${this.v.id}: misplaced direction at ${p}: ${direction}`)
    this.cues.push([p,direction])
    return p
  }
  word(n:number, phrase:string, direction:string, occurrence=1) {
    return this.cue(at(n,phrase,occurrence),direction)
  }

  follow(first:Player, second:Player) {
    this.s.follow(this.v.line,first.who,first.pivot,1.87)
    this.s.follow(this.v.turn!,second.who,second.pivot,1.87)
  }
  target(label:string, x:number, y:number, z:number, second=true) {
    const g = new Group()
    g.name = label
    this.s.live.add(g)
    g.position.set(x,y,z)
    this.s.follow(second ? this.v.turn! : this.v.line,label,g,0)
    return g
  }

  block(fn:Action) { this.blocking.push(fn) }
  contact(fn:Action) { this.contacts.push(fn) }
  after(fn:Action) { this.effects.push(fn) }

  sample(line:number) {
    const p = clamp(Math.round((line-10000)*1e9)/1e9,this.start,this.end-.00000001)
    const t = phase(p)
    const {m,f} = this
    m.reset(p)
    f.reset(p)
    for (const mark of this.blocking) mark(p,t)
    for (const pose of this.actors) pose(t,line)
    m.body(p,t)
    f.body(p,t)
    // Use the socket centres, not offsets in a rotating eyeball's frame.
    // Even a tiny pupil rotation would otherwise feed back into the gaze.
    const me = m.at('eyeL').lerp(m.at('eyeR'),.5)
    const him = f.at('eyeL').lerp(f.at('eyeR'),.5)
    m.face(p,t,f,him)
    f.face(p,t,m,me)
    for (const detail of this.details) detail(t,line)
    for (const grip of this.contacts) grip(p,t)
    for (const effect of this.effects) effect(p,t)
  }
}

/** A moving target with world-space key positions and smooth stops. */
export function path(p:number, ...waypoints:[number,Vector3][]) {
  const i = waypoints.findLastIndex(([line])=>line<=p)
  if (i<0) return waypoints[0][1].clone()
  const [start,a] = waypoints[i], next = waypoints[i+1]
  return next ? a.clone().lerp(next[1],ease(p,start,next[0])) : a.clone()
}

// Groups live in the world so passing a bottle or dropping a torch never
// re-parents the mesh. The actor keeps the same hand socket throughout.
export function aim(item:Object3D, origin:Vector3, axis:Vector3, from: 'y'|'z'='y', roll=0) {
  item.position.copy(origin)
  item.quaternion.setFromUnitVectors(from==='y' ? vec(0,1,0) : vec(0,0,1),axis.clone().normalize())
  if (roll) {
    if (from==='y') item.rotateY(roll)
    else item.rotateZ(roll)
  }
}

export function elbow(a:Player, side:'L'|'R') {
  return point(a.part('elbow'+side)).lerp(point(a.part('arm'+side)),.24)
}
