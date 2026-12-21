import type { Stage } from '../../../world/stage'
import { door } from './door'
import { footprints } from './footprints'
import { frame } from './frame'
import { interior } from './interior'
import { clamp, ease, pin, pins } from './joinery'
import { warmth } from './light'
import { roof } from './roof'
import { garden } from './roses'
import { walls } from './windows'

export { pins }

export type CottageState = {
  build: number
  windows: number
  roses: number
  knocker: number
  hat: number
  door: number
  smoke: number
  phase: number
  knock?: number
  blinds?: number
  fire?: number
}

/** VI:51–135, XIII:6, XVII:36/65. Directors own the transform of the
 * floor centre. Everything else, including the lights and the contact
 * marks, travels on its joints and can be sought without a previous pose. */
export function cottage(s: Stage) {
  const root = pin(s.live, 'Wendy’s little house')
  const house = pin(root, 'Built around her')
  house.visible = false
  const plan = footprints(s)
  const room = interior(house, plan.box), bones = frame(house, plan.box)
  const willow = walls(house, plan.box), gate = door(house, plan.box)
  const moss = roof(house), bloom = garden(house)
  const lights = warmth(s, house, room.hearth.g, room.hearth.clinker)

  function sample(state: CottageState) {
    const build = clamp(state.build), roses = clamp(state.roses) * ease(build, pins.walls, pins.door)
    house.visible = build > 0
    room.sample(build)
    bones.sample(build)
    const glow = lights.sample(build, clamp(state.hat), clamp(state.smoke), clamp(state.fire ?? 1), state.phase)
    willow.sample(build, clamp(state.windows), clamp(state.blinds ?? .42), roses, glow)
    gate.sample(build, clamp(state.door), clamp(state.knocker), clamp(state.knock ?? 0))
    moss.sample(build)
    bloom(roses)
    plan.finish()
  }

  return {
    root, sample, chairs: room.chairs, fender: room.hearth.grip,
    posts: bones.posts, shoulders: bones.shoulders, handles: bones.handles, threshold: bones.threshold,
    lifts: willow.lifts, punches: willow.punches, pulls: willow.pulls, sod: moss.sod,
    hinge: gate.hinge, innerLatch: gate.innerLatch, outerLatch: gate.outerLatch, sole: gate.sole,
    brim: lights.brim, vent: lights.vent, lamp: lights.lamp, fire: lights.fire,
  }
}

export type Cottage = ReturnType<typeof cottage>
