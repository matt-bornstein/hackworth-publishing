import type { Group } from 'three'
import { type Direction, vec, point } from '../direction'
import { animal } from '../fauna'
import { seaLevel } from '../lagoon'
import { prop } from '../props'
import { nest } from './nest'
import { east, PI, afloat, sin, cos } from './navigation'
import { stave, followHull, hatYaw, onStave } from './stave'
import { overshirt } from './shirt'

export function hatOnPole(d: Direction) {
  const pole = stave(d.s), footprint = d.s.walls.at(-1)!
  const hat = prop(d.s,'hat')
  hat.name = 'Starkey · tarpaulin'
  hat.position.set(...onStave)
  hat.rotation.y = hatYaw
  return { hat,pole,footprint }
}

export function castaway(d: Direction) {
  const { hat,pole,footprint } = hatOnPole(d)
  const peter = d.actor('peter',.24,.08,east)
  const bird = animal(d.s,'never')
  const { root,eggs,bundles } = nest(d.s)
  d.s.block(0,0,.8,.96)
  const berth = d.s.walls.at(-1)!
  if (d.v.beat !== 'sail') overshirt(d,peter)
  d.after(() => followHull(berth,root,.4,.48))
  return { hat,pole,footprint,peter,bird,root,eggs,bundles }
}

export function brood(root: Group, bird: ReturnType<typeof animal>, yaw: number) {
  bird.root.position.copy(point(root,0,.12,0))
  bird.root.rotation.set(root.rotation.x,yaw,root.rotation.z,'YXZ')
}

export function onWing(t: number) {
  return vec(1.52+.24*sin(1.13*t), 1.78+.084*cos(2.5*t), .88+.27*sin(.93*t))
}

// Handoff on the cut 9:21 → 22. The ellipse is already inverted, with the
// crown sunk .065 m below water. The live eggs sit inside, not on the brim.
export function tarpaulin(hat: Group, d: Direction, p: number, t: number, x: number, z: number) {
  afloat(hat,x,seaLevel(d.v,p)+.085,z,PI+.06*sin(t),t)
  hat.rotation.x += PI
}

export const inHat = (i: number) => vec(i ? .044 : -.044,.097,0)
