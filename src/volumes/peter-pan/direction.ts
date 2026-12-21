import type { Object3D } from 'three'
import type { Pose } from '../../cast'
import type { Role } from '../../cast/peter-pan'
import type { Direction as Guide, Stage } from '../../world/stage'
import { lineAt } from '../contract'
import { Performer, type Facing } from './performer'
import type { Visit } from './story'
import { at, clamp, ease, phase } from './time'

export { Performer }
export type { Role, Pose }
export { point, vec, type Hand } from '../../cast/pose'
export type { XYZ } from '../../world/workshop'
export { clamp, ease, hold, mix, peak, ramp, turn } from './time'
export type Action = (p:number, t:number) => void
type Subject = Performer | Object3D

/** One chapter-relative clock, including for events far from the audience:
 * an upstairs shadow, a concealed player or a swimmer on a moving boat. */
export class Direction {
  readonly s: Stage
  readonly v: Visit
  readonly start: number
  readonly end: number
  readonly chapter: number
  readonly cues: [number,string][] = []
  readonly actors: Action[] = []
  readonly details: Action[] = []
  private readonly company: Performer[] = []
  private readonly marks = new Map<Guide,Performer>()
  private readonly movement: Action[] = []
  private readonly touch: Action[] = []
  private readonly effects: Action[] = []

  constructor(s:Stage, v:Visit) {
    this.s = s
    this.v = v
    this.start = v.start
    this.end = v.end
    this.chapter = v.chapter
    s.script = this
  }

  at(n:number, phrase:string, occurrence=1) { return at(this.chapter,n,phrase,occurrence) }
  phase(p:number) { return phase(this.chapter,p) }
  u(p:number, from:number, to:number) { return ease(this.phase(p),this.phase(from),this.phase(to)) }
  cue(p:number, direction:string) {
    const last = this.cues.at(-1)
    if (!Number.isFinite(p) || p>=this.end || (last ? p<=last[0] : p!==this.start)) {
      throw new Error(`${this.v.id}: misplaced direction ${p} “${direction}”`)
    }
    this.cues.push([p,direction])
    return p
  }
  word(n:number, phrase:string, direction:string, occurrence=1) {
    return this.cue(this.at(n,phrase,occurrence),direction)
  }

  actor(role:Role,x:number,z:number,yaw:Facing=0,pose:Pose='idle',y=this.s.heightAt(x,z)) {
    // The skirmish stages the handoff itself. In every subsequent entrance
    // the hat belongs to the Never bird, even on a direct jump to the brig.
    const look = role==='starkey' && this.v.line>=lineAt(8,121) ? 'starkeyBare' : role
    const player = new Performer(this.s,this.chapter,look,x,z,yaw,pose,y,this.company.length)
    this.company.push(player)
    return player
  }

  guide(subject:Subject,label?:string,second=false,height?:number) {
    const line = second ? this.v.turn : this.v.line
    if (!line) return
    const performer = subject instanceof Performer
    const anchor = performer ? subject.pivot : subject
    this.s.follow(line,label ?? (anchor.name || this.v.title),anchor,height ?? 0)
    if (performer && height===undefined) this.marks.set(this.s.directions.at(-1)!,subject)
  }
  follow(first:Subject, next:Subject=first) {
    this.guide(first)
    this.guide(next,undefined,true)
  }
  block(move:Action) { this.movement.push(move) }
  contact(solve:Action) { this.touch.push(solve) }
  after(effect:Action) { this.effects.push(effect) }

  sample(line:number) {
    // Adding the chapter prefix can round the very last bit of a word
    // anchor either way. A jump exactly to the mark must hit the mark.
    const local = line-this.chapter*10000
    const mark = this.cues.find(([value])=>Math.abs(value-local)<1e-9)
    const p = mark?.[0] ?? clamp(Math.round(local*1e9)/1e9,this.start,this.end-1e-8)
    const t = this.phase(p)
    for (const a of this.company) a.reset()
    for (const move of this.movement) move(p,t)
    // The shared actor callbacks select the rig and set the underlying
    // pose. Measure *all* the eye centres before anyone turns to look.
    for (const pose of this.actors) pose(t,line)
    for (const a of this.company) a.body(t)
    for (const a of this.company) a.face(p,t)
    for (const fit of this.details) fit(t,line)
    for (const solve of this.touch) solve(p,t)
    for (const effect of this.effects) effect(p,t)
    for (const a of this.company) a.detail(t)
    // The guide still routes to the feet. Its marker follows the head
    // as the performer sits, takes flight or returns at a different age.
    for (const [mark,a] of this.marks) mark.y = a.at('eyeL').y-a.y+.25*a.scale
  }
}
