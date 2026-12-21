import { type Group, type Object3D, type Vector3 } from 'three'
import { group } from '../../../world/workshop'
import { cottage } from '../cottage'
import { point, vec, type Direction, type Hand, type Performer } from '../direction'
import type { forest } from '../forest'

export type Wood = ReturnType<typeof forest>
export type Tree = Wood['trees']['peter']
export const { sin, cos, atan2, PI } = Math
export const half = PI/2

export function outside({x,z,yaw}: Tree, distance: number, side=0, y=0) {
  return vec(x+distance*sin(yaw)+side*cos(yaw), y, z+distance*cos(yaw)-side*sin(yaw))
}

export function mark(d: Direction, label: string, second=false) {
  const subject = group(d.s.live)
  subject.name = `Watch · ${label}`
  d.guide(subject,label,second,0)
  return (where: Vector3) => subject.position.copy(where)
}

export function holdAt(prop: Object3D, a: Performer, hand: Hand, pitch=0, roll=0, yaw=a.yaw) {
  prop.visible = a.visible
  prop.position.copy(a.grip(hand))
  prop.rotation.set(pitch,yaw,roll,'YXZ')
}

export const built = { build:1, windows:1, roses:1, knocker:1, hat:1 }

export function home(d: Direction, smoke=.28) {
  const house = cottage(d.s)
  d.block((_,phase)=>house.sample({ ...built, door:0, smoke, phase, blinds:d.s.late ? .9 : .28 }))
  return house
}

// A motion about the waist instead of the heels. Give the eyes and the
// other players an approximate mark during blocking; once the ACTUAL fold
// of this costume is known, solve the remaining few centimetres.
export function aboutWaist(a: Performer, centre: Vector3, yaw: number, roll: number, pitch=0) {
  a.place(centre.x,centre.z,yaw,centre.y,pitch,roll)
  a.pivot.position.sub(vec(0,.71*a.scale,0).applyQuaternion(a.pivot.quaternion))
}

export function settle(a: Performer, centre: Vector3) {
  a.pivot.position.add(centre.clone().sub(a.at('waist')))
  a.pivot.updateWorldMatrix(true,false)
}

/** Gather the elbows and shins to make a compact folded silhouette. The
 * hands stay on their own shins through the whole arc, even upside down. */
export function fold(a: Performer, weight: number) {
  if (weight<=0) return
  for (const sign of [-1,1]) {
    const side = sign>0 ? 'L' : 'R'
    a.part(`thigh${side}`).rotateX(-.59*weight)
    a.part(`calf${side}`).rotateX(.91*weight)
    a.part(`foot${side}`).rotateX(-.27*weight)
    a.hand(sign>0 ? 'left' : 'right', a.at(`calf${side}`,sign*.022,-.034,.051),weight,.47)
  }
}

export function placeFlat(item: Group, pivot: Vector3, yaw: number, pitch: number, pin: string) {
  item.position.copy(pivot)
  item.rotation.set(pitch,yaw,0,'YXZ')
  item.position.add(pivot.clone().sub(point(item.getObjectByName(pin)!)))
}
