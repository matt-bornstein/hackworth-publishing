import { Group, type Vector3 } from 'three'
import type { burrow } from '../burrow'
import { ease, mix, point, turn, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'

export type Room = ReturnType<typeof burrow>
export type Company = ReturnType<typeof company>
export type Mark = [x: number, z: number, yaw: number]
export const row = ['curly', 'twin1', 'twin2', 'john', 'tootles', 'nibs', 'slightly'] as const
export const lost = ['curly', 'twin1', 'twin2', 'tootles', 'nibs', 'slightly'] as const
export const boys = [...row, 'michael'] as const
export type Boy = typeof boys[number]
export type Lost = typeof lost[number]
export const half = Math.PI / 2
export const up = () => vec(0, 1, 0)
export const seat = (a: Performer, y: number) => y - .427 * a.scale
export const address = (a: Performer, b: Performer) => Math.atan2(b.x - a.x, b.z - a.z)
export const ledge = () => vec(4.12, 1.095, -.68)
export const rack = () => vec(4.15, .825, -1.48)
// The larger family bottle must supply the entire 274 ml cup, not
// produce more than its own volume as it empties.
export const bottleScale = 1.19
export const bottleDose = 196.68 * bottleScale ** 3
export const cupDose = 274.06
export const initial = .959

/** Position, not a timer: works for a hand going backwards through a stroke. */
export function path(p: number, ...marks: [number, Vector3][]) {
  const i = Math.max(0, marks.findLastIndex(([at]) => p >= at))
  const [start, origin] = marks[i], next = marks[i + 1]
  return next ? origin.clone().lerp(next[1], ease(p, start, next[0])) : origin.clone()
}

type Subject = Performer | Vector3
/** Pick up a new face just before the interruption. Avoid a head snap even
 * when the two questions are addressed to opposite ends of the bed. */
export function glance(d: Direction, p: number, a: Performer, first: Subject, ...marks: [number, Subject][]) {
  const clock = d.phase(p)
  let subject = first
  for (const [at, next] of marks) {
    const dt = clock - d.phase(at)
    if (dt < -.23) break
    if (dt < .32) {
      const take = ease(dt, -.23, .32)
      a.watch(subject, 1 - take)
      a.watch(next, take)
      return
    }
    subject = next
  }
  a.watch(subject)
}

/** The focus is on the thing actually being discussed, at its current
 * height. In particular a mark for a boy in the bed follows him out of it. */
export function mark(d: Direction, label: string, second: boolean, at: (p: number) => Vector3) {
  const g = new Group()
  g.name = label
  d.s.live.add(g)
  d.guide(g, label, second, 0)
  d.after(p => g.position.copy(at(p)))
}

/** Tink's head is at the west end of the Queen Mab. Hinge her at the hip,
 * not at the feet, when she raises herself to listen through the seam. */
export function onCouch(tink: Performer, sitting: number) {
  const recline = 1 - sitting
  const height = mix(.054, .093, recline)
  const angle = half * recline
  const x = 3.04 + height * Math.sin(angle)
  const y = .916 - height * Math.cos(angle)
  tink.place(x, -4.115 + .022 * sitting, turn(half, -.11, sitting), y, -angle)
  tink.rest(recline)
  tink.pose('sit', sitting)
}

/** The cupboard remains stocked across cuts. Nothing is put in a hand
 * until its scene; in particular the glass of water isn't Peter's yet. */
export function company(d: Direction, set: Room) {
  const { s } = d
  const at = d.chapter === 12 ? 129 : d.start
  const dressed = at >= 95, packed = at >= 114
  const wendy = d.actor(dressed ? 'wendyCloak' : 'wendyIsland', -.975, -.81)
  const peter = d.actor('peter', 1.59, 0)
  const tink = d.actor('tink', 3.04, -4.115)
  const john = d.actor(dressed ? 'johnIsland' : 'john', -.63, -3.03)
  const michael = d.actor(dressed ? 'michaelIsland' : 'michael', -.52, -1.13)
  const child = (name: Lost, x: number) => d.actor(packed ? name : `${name}Night`, x, -3.03)
  const cast = {
    curly: child('curly', -2.28), twin1: child('twin1', -1.73), twin2: child('twin2', -1.18),
    john, tootles: child('tootles', -.08), nibs: child('nibs', .47), slightly: child('slightly', 1.02),
    michael, wendy, peter, tink,
  }
  set.tea(0, 0, 0)
  set.bed(1)
  set.stool(0, Number(at <= 53))
  set.stool(9, Number(at <= 63))
  set.pot(0)
  set.wash(1)
  set.fire(at < 63 ? .58 : at < 95 ? .41 : .25)
  set.lamp(at < 95 ? .91 : .78)
  set.curtains(at < 85 ? 0 : at < 95 ? .05 : at < 125 ? .12 : 1)
  if (at < 85) d.block(p => {
    const listening = .86 * ease(p, 69, 74) + .14 * ease(p, 78, 83)
    onCouch(tink, listening)
    tink.mood.lids = 1 - listening
    tink.mood.glow = .06 + .18 * listening
    tink.watch(wendy, listening)
  })

  const acorn = prop(s, 'acorn')
  const chain = acorn.getObjectByName('chain')!
  chain.visible = true
  chain.scale.set(1, .96, 1.12)
  d.after(() => {
    const bodice = wendy.part('chest')
    acorn.position.copy(point(bodice, 0, .15, .139))
    bodice.getWorldQuaternion(acorn.quaternion)
  })
  const gun = prop(s, 'pistol')
  gun.position.set(4.15, 1.258, -1.397)
  const sword = prop(s, 'sword')
  sword.name = 'Peter’s sword · Barbecue'
  sword.position.copy(rack())
  sword.rotation.set(half, 0, half, 'ZXY')
  const hanger = prop(s, 'cutlass')
  hanger.name = 'Tootles’s hanger'
  hanger.scale.setScalar(.69)
  hanger.position.set(.91, .516, -1.633)
  hanger.rotation.set(-half, 0, -half)
  const pipes = prop(s, 'pipes')
  pipes.name = 'The heartless pipes'
  if (at !== 103) d.after(() => stow(peter, pipes))
  const cup = prop(s, 'cup'), bottle = prop(s, 'bottle')
  cup.name = 'Wendy’s medicine'
  bottle.name = 'The family bottle'
  cup.position.copy(ledge())
  cup.rotation.y = half
  bottle.scale.setScalar(bottleScale)
  bottle.position.set(4.049, 1.05 + .063 * bottleScale, -.835)
  cup.userData.fill(at > 103 ? 1 : 0)
  bottle.userData.fill(initial - (at > 103 ? cupDose / bottleDose : 0))
  return { d, set, ...cast, sword, hanger, pipes, bottle, cup, acorn }
}

export function stow(peter: Performer, pipes: Group) {
  pipes.visible = peter.visible
  pipes.position.copy(peter.at('hips', .185, .062, .128))
  peter.part('hips').getWorldQuaternion(pipes.quaternion)
  pipes.rotateY(.67)
  pipes.rotateZ(-.21)
}
