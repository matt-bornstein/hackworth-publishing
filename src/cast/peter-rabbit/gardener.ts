import { Group, SkinnedMesh, type Material, type Vector3 } from 'three'
import type { Actor, Blocking } from '../index'
import { point, type Hand } from '../pose'
import { portraitFor, type PortraitRole } from '../portrait'
import { actor, actorAt } from '../../world/acting'
import type { Stage } from '../../world/stage'
import { bread, handover } from './gardener/baker'
import { scale } from './gardener/motion'
import { mcgregor } from './gardener/portrait'
import { dibber, implementsFor, tipDibber } from './gardener/tools'
import { GardenWork } from './gardener/work'

export { mcgregor }

/** Absolute controls. Positions outside the gardener's rig (pots, clothes)
 * are WORLD grip centres. +X pitch looks down, +Y turn looks to his left.
 * One full running stride covers 2.844 stage metres; walking covers 2.0592. */
export interface HumanPose {
  steps?: number
  walk?: number
  stroke?: number
  turn?: number
  pitch?: number
  right?: Vector3
  left?: Vector3
  reach?: number
}

export interface BakerPose extends HumanPose {
  /** Board pitch in radians, about the line through the two tray grips. */
  trayTilt?: number
}

export interface GardenPose extends HumanPose {
  action: 'plant' | 'rake' | 'sieve' | 'search' | 'stamp' | 'hoe' | 'hang' | 'idle'
  speak?: number
  /** Plant → rake, or search → stamp, ending at the next stroke's zero. */
  rise?: number
}

function mark<P extends HumanPose>(s: Stage, role: PortraitRole, opening: P,
  fit: (root: Group, actor: Actor) => (pose: P) => void) {
  const motion: Blocking = { snap: true, steps: 0, stroke: 0 }
  let current = opening
  const root: Group = actor(s, role, 0, 0, 0, 'idle', {
    name: portraitFor(role).name, scale, blocking: motion, parent: s.live,
    fit(a) {
      // Watercolour wraps the material's shader for this visit. makeActor
      // already isolates Face; keep the other wraps off the cached template.
      const local: Material[] = []
      a.root.traverse(m => {
        if (!(m instanceof SkinnedMesh) || m.name === 'Face') return
        m.material = m.material.clone()
        local.push(m.material)
      })
      s.cleanup.push(() => local.forEach(m => m.dispose()))
      const sample = fit(root, a)
      const details = s.script?.details ?? s.ticks
      details.push(() => sample(current))
    },
  })
  return {
    root,
    grip: (side: Hand) => point(actorAt(root)![`${side}Hand`]),
    pose(p: P) {
      current = p
      motion.steps = p.steps ?? 0
      motion.stroke = p.stroke ?? 0
    },
  }
}

/** Put the mark and its yaw down first. Set pose before script.actors;
 * read the grips, hobnailed sole and hoe edge after script.details. */
export function gardener(s: Stage) {
  const sole = new Group()
  sole.name = 'Right clog · ball of sole'
  const person = mark<GardenPose>(s, mcgregor, { action: 'idle' }, (root, a) => {
    const work = new GardenWork(s, root, a, tools, sole)
    return p => work.sample(p)
  })
  const tools = implementsFor(person.root)
  return { ...person, tools, sole, edge: tools.hoe }
}

export function baker(s: Stage) {
  return mark<BakerPose>(s, bread, {}, (root, a) => handover(s, root, a))
}

/** Same ash handle and iron tip for the later visits to the cabbage bed. */
export function plantedDibber(parent: Group) {
  const tool = dibber(parent)
  tool.name = 'The abandoned dibber'
  tool.scale.setScalar(scale)
  tipDibber(tool, 1)
  return tool
}
