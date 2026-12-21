import { Vector3, type Group } from 'three'
import type { Paint } from '../../../furniture/finishes'
import { sequence } from '../../../furniture/workshop'
import { group } from '../../../world/workshop'
import { carve } from '../ship/yard'

const up = new Vector3(0,1,0)

/** A straight, loaded run between two moving eyes. Endpoints are in the
 * parent's frame. Do not stretch the diameter when paying out the line. */
export function line(parent: Group, name: string, finish: Paint, r: number, lay = 0) {
  const span = group(parent)
  span.name = name
  carve(span, name, m => {
    if (lay) m.tube(finish, sequence(96, i => [0,i/95,0]), r, 15, 0, false, lay)
    else m.rod(finish, [0,0,0], [0,1,0], r)
  })
  const axis = new Vector3()
  return (a: Vector3, b: Vector3) => {
    span.position.copy(a)
    span.scale.y = Math.max(.00001, axis.subVectors(b,a).length())
    span.quaternion.setFromUnitVectors(up, axis.normalize())
  }
}
