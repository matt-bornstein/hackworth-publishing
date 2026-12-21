import type { Group } from 'three'
import * as F from '../../furniture'
import type { Workshop } from '../../furniture/workshop'
import type { Cue } from '../acting'
import { furnish } from '../dressing'
import { floor, mounted } from '../interiors/collections/shop'
import type { Point } from '../stage'
import { group, half } from '../workshop'
import { supporting, type Extra } from './company'
import { runner } from './finishes'
import type { Bay } from './plan'

type Draw = (m: Workshop) => void

// Coordinates in an adjoining room: u walks outwards from the main salon,
// v walks towards the entrance. Turn the furniture rather than reflecting
// its geometry (sheet music, lettering and hands must not be reversed).
export function arrange(b: Bay, room: string) {
  const { s, q, side, x, z } = b
  const a = b.width / 2, d = b.depth / 2
  const at = (u: number, v: number): Point => [x+u*side,z+v]
  const title = (name: string) => `${room} · ${name}`
  const item = (name: string, u: number, v: number, w: number, depth: number, yaw: number, draw: Draw) =>
    floor(s, title(name), ...at(u,v), w, depth, side*yaw, draw)
  const model = (name: string, u: number, v: number, w: number, depth: number, yaw: number, prop: Group) => {
    const g = furnish(s, prop, w, depth, ...at(u,v), side*yaw)
    g.name = prop.name = title(name)
    return g
  }
  const chair = (u: number, v: number, yaw: number) => model('Bentwood side chair',u,v,.515,.523,yaw,F.chair())
  const armchair = (u: number, v: number, yaw: number, color: string) =>
    model('Upholstered armchair',u,v,1.075,1.018,yaw,F.armchair(color))
  const shelves = (u: number, v: number, yaw = -half) => model('Library shelves',u,v,1.476,.443,yaw,F.bookcase())
  const wall = (name: string, v: number, draw: Draw) =>
    mounted(s,title(name),[b.outer-side*.071,0,z+v],-side*half,draw)
  const carpet = (w: number, depth: number, u = 0, v = 0) =>
    runner(group(s.fixed,x,0,z),q,u*side,v,w,depth)
  const person = (
    role: Extra, name: string, color: string, u: number, v: number, toward: Point | number,
    cue: Cue, wear?: Parameters<typeof supporting>[7],
  ) => supporting(s, role, name, color, at(u,v), typeof toward === 'number' ? side*toward : at(...toward), cue, wear)
  const hide = (u: number, v: number, yaw: number) => s.hideaway(...at(u,v),side*yaw)
  return { s,q,side,a,d,at,item,model,chair,armchair,shelves,wall,carpet,person,hide }
}

export type Room = ReturnType<typeof arrange>
