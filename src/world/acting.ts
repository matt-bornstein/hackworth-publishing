import * as T from 'three'
import { makeActor, type Actor, type Blocking, type Body, type Pose, type Role } from '../cast/index'
import { fittingFor } from '../cast/ensemble'
import { seated, strideLength } from '../cast/performance'
import { isPortrait, portraitFor } from '../cast/portrait'
import { carSeats, motorcar, type CarKind } from '../vehicles/index'
import type { Point, Stage } from './stage'
import { travelCase } from './grounds/sculpture'
import { atlas, print } from './interiors/studio'
import { ball, batch, box, column, contact, disposeScenery, glass, group, half, material, mesh, metal, PI, put, rod, texture, turned } from './workshop'

export const names: Record<Body, string> = {
  nick: 'Nick Carraway', gatsby: 'Jay Gatsby', tom: 'Tom Buchanan', daisy: 'Daisy Buchanan',
  myrtle: 'Myrtle Wilson', george: 'George Wilson', jordan: 'Jordan Baker', henry: 'Henry Gatz',
  wolfshiem: 'Meyer Wolfshiem', guest: 'A guest', lady: 'A guest',
}

// Only used by the incidental company in the adjoining streets and rooms.
// Principal actions, including any specially directed walk-ons, have their
// own tracks in the book. An errand here spans actual cues, never seconds.
type WalkOn = {
  stagger: number
  span: number
  sample: (u: number, pivot: T.Group, motion: Blocking) => Pose
}
export type Cue = Pose | WalkOn | ((t: number, line: number, pivot: T.Group) => Pose)
type Wardrobe = {
  color?: string
  name?: string
  mark?: number
  parent?: T.Object3D
  y?: number
  prop?: 'drink' | 'book' | 'letter' | 'umbrella' | 'suitcase'
  scale?: number
  delay?: number
  blocking?: Blocking
  fit?: (performer: Actor) => void
  // An age change may require an entirely different skeleton. The director
  // owns its preloaded alternatives; undefined restores the opening look.
  appearance?: () => Actor | undefined
}

export const ivory = '#fff6e3'
export const pink = '#efad9d'
export const navy = '#283345'
export const linen = '#e7dcc7'

export function coupe(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const g = group(parent, x, y, z)
  const crystal = glass(0xe7f6fc, .43)
  turned(g, crystal, [
    [.001,-.076],[.034,-.076],[.035,-.074],[.033,-.072],[.012,-.069],[.004,-.064],
    [.003,.013],[.005,.022],[.022,.033],[.04,.043],[.046,.051],
    [.049,.068],[.048,.082],[.046,.082],[.042,.05],[.008,.027],
  ], 0, 0, 0, 36)
  turned(g, metal(0xf2bb54, .23), [[.008,.031],[.036,.041],[.044,.056],[.046,.069],[0,.069]],0,0,0,32)
  mesh(g, new T.TorusGeometry(.047,.0013,6,36), metal(),0,.082,0).rotation.x = half
  return g
}

function sheet(parent: T.Object3D, tile: number, side: number) {
  const paper = material('hand-printed paper', () => new T.MeshStandardMaterial({
    map: texture('room-papers'), side: T.DoubleSide, roughness: .84,
  }))
  const geo = new T.PlaneGeometry(1,1,20,10)
  const { position, uv } = geo.attributes
  for (let i=0;i<position.count;i++) {
    const u = uv.getX(i), v = uv.getY(i)
    const curl = side ? .012 * Math.sin(u*PI) + .003*v*u : .022*u*u + .003*Math.sin(v*PI)
    position.setXYZ(i,(u-.5)*.148,curl, (.5-v)*.202)
    uv.setXY(i,...atlas(tile,1-u,1-v))
  }
  geo.computeVertexNormals()
  return mesh(parent,geo,paper,0,.022,0)
}

function volume(parent: T.Object3D, stage: Stage) {
  const hand = group(parent,0,.869,.35)
  hand.rotation.x = -.61
  const pages = stage.id === 'schedule' ? [print.schedule,print.cassidy]
    : stage.id === 'penn' ? [print.tribune,print.post]
      : stage.id === 'crimson' ? [print.tattle,print.mother] : [print.world,print.lectures]
  for (const s of [-1,1]) {
    const page = group(hand,s*.075)
    page.rotation.z = s*.169
    box(page,0x472414,.154,.013,.214,0,0,0)
    for (let i=0;i<5;i++) box(page,i%2 ? 0xf1ddb6 : 0xd1b488,.15,.003,.204,0,.008+i*.003,0)
    sheet(page,pages[s===1?0:1],s)
    for (const k of [-1,1]) box(page,metal(),.145,.002,.003,0,-.007,k*.097)
  }
  box(hand,0x922325,.01,.002,.085,0,.004,-.088)
}

function umbrella(g: T.Group) {
  const wood = metal(0x664834)
  const silk = material('umbrella', () => new T.MeshStandardMaterial({
    color:0x20232c,side:T.DoubleSide,roughness:.29,
    normalMap:texture('room-rain',true),normalScale:new T.Vector2(.17,.17),
  }))
  column(g, wood, .009, 1.374, 0, .581, 0)
  const cap = new T.PlaneGeometry(1,1,100,18)
  const {position,uv} = cap.attributes
  for (let i=0;i<position.count;i++) {
    const a = uv.getX(i)*2*PI, t = uv.getY(i)
    const seam = .5+.5*Math.cos(a*10)
    const r = .007 + .613*t + seam*.026*t
    position.setXYZ(i,r*Math.sin(a),1.212-.245*t*t+.017*seam*t,r*Math.cos(a))
    uv.setXY(i,.5+.75*r*Math.sin(a),.5+.75*r*Math.cos(a))
  }
  cap.computeVertexNormals()
  mesh(g,cap,silk,0,0,0)
  for (let j=0;j<10;j++) {
    const rib = group(g,0,0,0,j*PI/5)
    rod(rib,wood,.004,[0,.896,0],[0,1.13,.326])
    rod(rib,wood,.005,[0,1.141,.314],[0,.981,.646])
    ball(rib,metal(),.008,.013,.008,0,.978,.646)
  }
}

function prop(stage: Stage, name: NonNullable<Wardrobe['prop']>) {
  if (name === 'suitcase') return travelCase(stage)
  const g = new T.Group()
  if (name === 'drink') coupe(g)
  if (name === 'book') volume(g, stage)
  if (name === 'umbrella') umbrella(g)
  if (name === 'letter') sheet(g,print.letter,0).rotation.x=half
  batch(g)
  return g
}

const performers = new WeakMap<T.Group, Actor>()

/** The live rig behind actor()'s pivot, available after Stage.prepare(). */
export function actorAt(pivot: T.Group): Actor | undefined {
  return performers.get(pivot)
}

function bindWalkOn(stage: Stage, cue: WalkOn, pivot: T.Group) {
  const script = stage.script
  if (!script || script.cues.length < 2) throw new Error(`${stage.id}: walk-on without directions`)
  const last = script.cues.length - 1
  const span = Math.min(cue.span, last)
  const index = Math.round((last - span) * cue.stagger)
  const a = script.cues[index][0], b = script.cues[index + span][0]
  const base = stage.setting.line - script.cues[0][0]
  const motion: Blocking = { steps: 0, stroke: 0, snap: true }
  return {
    motion,
    pose(line: number) {
      const p = Math.round((line - base) * 1e8) / 1e8
      const u = p <= a ? 0 : p >= b ? 1 : script.progress?.(p, a, b) ?? (p - a) / (b - a)
      return cue.sample(u, pivot, motion)
    },
  }
}

/** Each performer follows a score in local stage coordinates. No viewer
 * position or camera is passed to the animation system. */
export function actor(stage: Stage, original: Role, x: number, z: number, facing: number | Point, cue: Cue, options: Wardrobe = {}) {
  const role = stage.portrait?.(original, options.name) ?? original
  const angle = typeof facing === 'number' ? facing : Math.atan2(facing[0] - x, facing[1] - z)
  const pivot = group(options.parent ?? stage.live, x, options.y ?? 0, z, angle)
  // The script part, display name and cached appearance are independent.
  pivot.userData.rawRole = original
  pivot.name = options.name ?? (isPortrait(role) ? portraitFor(role).name : names[role])
  if (options.scale) pivot.scale.setScalar(options.scale)
  const low = typeof cue === 'string' && (seated(cue) || cue === 'kneel')
  if (options.mark !== undefined) stage.follow(options.mark, pivot.name, pivot, low ? 1.49 : 1.91)
  if (!options.parent) contact(pivot, 0, .012, .018, .98, .66)
  const held = options.prop ?? (cue === 'drink' ? 'drink' : cue === 'read' ? 'book' : undefined)
  const item = held ? prop(stage,held) : null
  const fit = isPortrait(role) ? undefined : fittingFor(stage,role,options.name,!!options.fit)
  const job = makeActor(role, options.color, original).then(person => {
    performers.set(pivot, person)
    person.root.userData.rawRole = original
    pivot.add(person.root)
    if (item) (held === 'book' ? person.root : person.rightHand).add(item)
    stage.cleanup.push(() => {
      performers.delete(pivot)
      if (item) disposeScenery(item)
      person.dispose()
    })
    // Walk-ons in a scripted scene share the principals' text position.
    // Only the ambient world should keep advancing while the reader pauses.
    const performance = stage.script?.actors ?? stage.script?.details ?? stage.ticks
    const walkOn = typeof cue === 'object' ? bindWalkOn(stage, cue, pivot) : undefined
    const snap = stage.script ? { snap: true } as const : undefined
    const blocking = options.blocking ?? walkOn?.motion ?? snap
    let current = person
    performance.push((t: number, line: number) => {
      const look = options.appearance?.() ?? person
      if (look !== current) {
        current.root.removeFromParent()
        pivot.add(look.root)
        performers.set(pivot, look)
        current = look
      }
      const pose = typeof cue === 'function' ? cue(t, line, pivot)
        : typeof cue === 'string' ? cue : walkOn!.pose(line)
      // A cue can update stride, stroke and grip targets for this same solve.
      current.act(pose, t + (options.delay ?? 0), 1, blocking)
    })
    fit?.(person,pivot)
    options.fit?.(person)
  })
  stage.cast.push(job)
  return pivot
}

export function alternate(offset = 0, speak: Pose = 'talk', respond: Pose = 'listen'): WalkOn {
  // Older paired marks are offset by 5.7. Preserve who answers whom,
  // but play the exchange just once, then settle until a rewind.
  const pair = offset / 5.7
  const turn = Math.floor(pair + 1e-8)
  const second = turn % 2 !== 0
  return {
    stagger: Math.max(0, pair - turn), span: 2,
    sample(u, _pivot, motion) {
      motion.stroke = u < .5 ? 2 * u : 2 * u - 1
      if (u <= 0 || u >= 1) return respond === 'talk' ? 'listen' : respond
      return (u >= .5) === second ? speak : respond
    },
  }
}

export function pace(from: Point, to: Point, focus: Point, stop: Pose = 'talk', rest = 4, offset = 0): WalkOn {
  const dx = to[0] - from[0], dz = to[1] - from[1]
  const strides = Math.hypot(dx, dz) / strideLength('walk')
  const direction = Math.atan2(dx, dz)
  const look = Math.atan2(focus[0] - to[0], focus[1] - to[1])
  const turn = Math.atan2(Math.sin(look - direction), Math.cos(look - direction))
  return {
    stagger: Math.abs(offset) / (Math.abs(offset) + Math.max(.01, rest)),
    span: Math.max(1, Math.ceil(strides / 3)),
    sample(u, pivot, motion) {
      pivot.position.x = from[0] + dx * u
      pivot.position.z = from[1] + dz * u
      pivot.rotation.y = direction + turn * T.MathUtils.smoothstep(u, .82, 1)
      motion.steps = strides * u / pivot.scale.y
      motion.stroke = u
      return u === 0 ? 'idle' : u < 1 ? 'walk' : stop
    },
  }
}

export function exchange(stage: Stage, a: Role, b: Role, x = 0, z = 0, aStyle: Wardrobe = {}, bStyle: Wardrobe = {}) {
  // Establish marks only. The chapter assigns the speakers and actions.
  actor(stage, a, x - .83, z + .14, [x + .83, z - .16], 'listen', aStyle)
  actor(stage, b, x + .83, z - .16, [x - .83, z + .14], 'listen', bStyle)
}

export function foxtrot(pair: T.Group, x: number, z: number, t: number) {
  const phase = x * 2
  pair.rotation.y = phase + t * .53 + .23 * Math.sin(t * 1.71)
  pair.position.x = x + Math.sin(phase + t * 1.71) * .22
  pair.position.z = z + Math.cos(phase + t * .855) * .34
}

export function motor(stage: Stage, kind: CarKind, x: number, z: number, yaw: number, seats: Role[] = []) {
  const chassis = group(stage.live, x, 0, z, yaw)
  put(chassis, motorcar(kind), 0, 0, 0)
  contact(chassis, 0, .029, 0, 2.8, 6)
  const positions = carSeats(kind)
  // On the drive back from the Plaza the three share the single wide
  // bench in the blue coupé. Nick sits between Tom and Jordan.
  if (kind === 'coupe' && seats.length === 3) {
    const [,y,z] = positions[0]
    positions.splice(0,2,[.442,y,z],[0,y,z+.054],[-.442,y,z])
  }
  seats.forEach((role, i) => {
    const [x, y, z] = positions[i]
    const color = role === 'gatsby' ? (stage.setting.line > 4000 ? pink : ivory) : undefined
    actor(stage, role, x, z, i === 1 ? -.16 : 0, i === 0 ? 'drive' : 'sit', { y, parent: chassis, color })
  })
  return chassis
}
