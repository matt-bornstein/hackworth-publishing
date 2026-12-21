import { Quaternion, type Group, type Vector3 } from 'three'
import { cottage } from '../cottage'
import { ease, mix, vec, type Direction, type Performer } from '../direction'
import type { forest } from '../forest'
import { button } from '../procession/landing'
import { boys as names, six } from '../procession/steps'
import { prop } from '../props'

export type Wood = ReturnType<typeof forest>
export type House = ReturnType<typeof cottage>
export type Place = [x:number, z:number, yaw:number]
export const east = Math.PI / 2, west = -east, north = Math.PI
export const fallen = vec(-.33, .19, 0)

// This order is also the pecking order in Barrie's procession. The twins
// habitually answer *one* instruction with two nearly identical movements.
export function lost(d:Direction) {
  const band = six(d)
  return { ...band, boys:names.map(name => band[name]) }
}

export function builders(d:Direction) {
  const band = lost(d)
  const peter = d.actor('peter', 0, 0)
  const john = d.actor('john', 0, 0), michael = d.actor('michael', 0, 0)
  return { ...band, peter, john, michael, crew:[...band.boys, john, michael] }
}

export function necklace(d:Direction, wendy:Performer) {
  const acorn = prop(d.s, 'acorn')
  d.contact(() => {
    button(wendy, acorn)
    acorn.visible = wendy.visible
  })
  return acorn
}

/** Leave Wendy exactly where she landed, even as the furniture and walls
 * close round her. Only when she hears the knock does she stand up. */
export function sleeper(d:Direction) {
  const wendy = d.actor('wendy', .62, 0, east, 'idle', .12)
  d.block(() => {
    wendy.place(.62, 0, east, .12, -east)
    wendy.rest()
    wendy.mood.lids = 1
  })
  return { wendy, acorn:necklace(d, wendy) }
}

export function raiseArm(wendy:Performer, lift:number) {
  // Her right is on the audience side, clear of Nibs's listening ear.
  const shoulder = wendy.at('armR')
  wendy.hand('right', shoulder.add(vec(.068, .39, .039)), lift, .12, .03, vec(-1, .1, 0))
}

export function path(p:number, ...marks:[number, Vector3][]) {
  const i = marks.findLastIndex(([at]) => p >= at)
  if (i < 0) return marks[0][1].clone()
  const [at, a] = marks[i], b = marks[i + 1]
  return b ? a.clone().lerp(b[1], ease(p, at, b[0])) : a.clone()
}

/** Fit the opening of a hat to the line of the temples, independently of
 * eye direction. The hat changes heads without ever changing parents. */
export function temples(a:Performer, rise = .054) {
  const q = a.part('head').getWorldQuaternion(new Quaternion())
  const at = a.at('eyeL').lerp(a.at('eyeR'), .5).add(vec(0, rise, -.075).applyQuaternion(q))
  return { at, q }
}

export function onHead(hat:Group, a:Performer, size = 1) {
  const { at, q } = temples(a)
  hat.position.copy(at)
  hat.quaternion.copy(q)
  hat.scale.setScalar(size)
}

export function exchange(hat:Group, from:Performer, to:Performer, u:number, sizes:[number, number]) {
  const a = temples(from), b = temples(to)
  hat.position.copy(a.at).lerp(b.at, u)
  hat.position.y += .112 * Math.sin(Math.PI * u)
  hat.quaternion.copy(a.q).slerp(b.q, u)
  hat.scale.setScalar(mix(sizes[0], sizes[1], u))
}

type State = Parameters<House['sample']>[0]
export const bare = { windows:0, roses:0, knocker:0, hat:0, smoke:0, fire:0 }

/** One source of truth for the floor, walls, lit windows, swinging leaf
 * and all their sockets. Register this before positioning the carriers. */
export function home(d:Direction, changes:(p:number) => Partial<State>) {
  const h = cottage(d.s)
  d.block((p, phase) => {
    h.sample({ build:1, windows:1, roses:1, knocker:1, hat:1, smoke:1, door:0, ...changes(p), phase })
  })
  return h
}
