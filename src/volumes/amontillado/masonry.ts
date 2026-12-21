import type { Vector3 } from 'three'
import type { Stage } from '../../world/stage'
import { restraint } from './masonry/chain'
import { debris } from './masonry/debris'
import { finishes } from './masonry/finishes'
import { ironwork } from './masonry/lock'
import { mound } from './masonry/mound'
import { trough } from './masonry/trough'
import { courses } from './masonry/wall'

/** Absolute reading state, shared by the three visits. `waist` is the
 * live world-space mark above Fortunato's hips, not the actor pivot. */
export type MasonryState = {
  p: number
  waist: Vector3
  enclosure: number
  lock: number
  key: number
  rattle: number
  uncover: number
  tiers: number
  slide: number
  plaster: number
  rampart: number
  years: number
}

export function masonry(s: Stage) {
  const finish = finishes()
  const irons = ironwork(s, finish), fetter = restraint(s, finish)
  const wall = courses(s, finish), bones = mound(s, finish)
  const mortar = trough(s, finish), grit = debris(s, finish)

  // A visit change resets the observer; a seek within a visit does not.
  // During the exploration one can walk into the recess. Once occupied,
  // reserve its blind end and the sweep of that visit's closing work so
  // a stationary visitor can never be walled in by a jump to a later cue.
  if (s.setting.line < 10075) s.block(0, -.923, .9144, .594)
  else {
    s.block(0, -.61, .9144, 1.22)
    // Across the mouth a stone is carried in front of the preceding
    // course, with the last one resting as much as .53 m proud of it.
    s.block(-.53, .29, 2.36, .58)
  }

  return {
    chain: fetter.chain, link: fetter.link, key: irons.key, lock: irons.lock,
    blocks: wall.blocks, slab: wall.slab, grip: wall.grip, palm: wall.palm,
    get active() { return wall.active },
    sample(state: MasonryState) {
      irons.sample(state.lock, state.key, state.rattle)
      fetter.sample(state.waist, state.enclosure, state.rattle)
      const progress = wall.sample(state.tiers, state.slide, state.plaster)
      mortar(progress, state.plaster)
      grit(progress)
      bones(state.p, state.uncover, state.rampart, state.years)
      finish.age(state.years)
    },
  }
}
