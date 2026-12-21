import type { Group } from 'three'
import { group } from '../../world/workshop'
import { armorial } from './relics/arms'
import { looseBone } from './relics/bones'
import { cooperage } from './relics/cooperage'
import { rampart } from './relics/ossuary'
import { bank } from './relics/wine-bank'

// The outer mark is the footprint measured by the set builder. All relief
// inside the second group projects towards local +Z.
function mount(parent: Group, title: string, x: number, y: number, z: number, yaw: number) {
  const mark = group(parent,x,y,z,yaw), drawing = group(mark)
  drawing.name = mark.name = title
  return drawing
}

/** Back plane at the foot of the wall; leave 35 cm clear in front. */
export function boneWall(parent: Group, x: number, y: number, z: number, yaw: number,
  width: number, height: number, seed = Math.round(x*239 + z*317)): void {
  rampart(mount(parent,'Ossuary · courses of the Montresors',x,y,z,yaw),width,height,seed)
}

/** Chime to chime along Z; y at the underside of the two saddles. */
export function tun(parent: Group, x: number, y: number, z: number, yaw: number, scale = 1): void {
  const g = mount(parent,'Cooperage · oak puncheon on oak saddles',x,y,z,yaw)
  g.scale.setScalar(scale)
  cooperage(g,Math.round(x*4371+z*667+y*129))
}

/** The centre of the front rank is for the actor's removable bottle. */
export function rack(parent: Group, x: number, y: number, z: number, yaw: number): void {
  bank(mount(parent,'Bottle bank · two ranks upon the mould',x,y,z,yaw))
}

export function crest(parent: Group, x: number, y: number, z: number, yaw: number): void {
  armorial(mount(parent,'Arms of the Montresors · Nemo me impune lacessit',x,y,z,yaw))
}

/** Loose remains for the mound and the last rampart. Origin at centre. */
export function relic(parent: Group, kind: 'skull' | 'femur' | 'rib', seed = 0): Group {
  const g = group(parent)
  g.name = `Ossuary · loose ${kind}`
  looseBone(g,kind,seed)
  return g
}
