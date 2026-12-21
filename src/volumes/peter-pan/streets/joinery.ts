import { Group, Vector3, type Object3D } from 'three'
import { paint } from '../../../furniture/finishes'
import type { P, Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { build } from '../london/atelier'

export const blueSteel = paint('metal', 0x55616a)
export const leather = paint('damask', 0x472a20)
export const indiaRubber = paint('bindings', 0x312e31)
export const cream = paint('lacquer', 0xffedc1)
export const oxblood = paint('lacquer', 0x8e2725)
export const pane = paint('glass', 0xc5e0e5)
export const origin: P = [0, 0, 0]

/** Keep one live transform per hinge or subassembly, not per rivet. */
export function hinge(parent: Object3D, name: string, at: P = origin, draw?: (m: Workshop) => void) {
  const g = new Group()
  g.name = name
  g.position.set(...at)
  if (draw) build(g, name, draw)
  parent.add(g)
  return g
}

/** A permanent slot in the collision plan. A cab and its shafts, for example,
 * travel together but leave room to step in behind the horse's quarters. */
export function obstacle(s: Stage, parent: Object3D, width: number, length: number, x = 0, z = 0) {
  const off = s.bounds[1] + 5
  s.block(off, 0, 0, 0)
  const wall = s.walls.at(-1)!
  const c = new Vector3()
  return (show = parent.visible) => {
    if (!show) {
      wall[0] = wall[1] = off
      wall[2] = wall[3] = 0
      return
    }
    parent.localToWorld(c.set(x, 0, z))
    const m = parent.matrixWorld.elements
    const w = (Math.abs(m[0]) * width + Math.abs(m[8]) * length) / 2
    const d = (Math.abs(m[2]) * width + Math.abs(m[10]) * length) / 2
    wall[0] = c.x - w; wall[1] = c.x + w
    wall[2] = c.z - d; wall[3] = c.z + d
  }
}

/** Rigid fittings and successive links in a flexible line share this axis. */
const up = new Vector3(0, 1, 0), axis = new Vector3()
export function span(piece: Object3D, a: Vector3, b: Vector3, length = 1) {
  piece.position.lerpVectors(a, b, .5)
  axis.subVectors(b, a)
  piece.scale.y = Math.max(1e-6, axis.length() / length)
  piece.quaternion.setFromUnitVectors(up, axis.normalize())
}
