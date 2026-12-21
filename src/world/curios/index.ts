import type { Group } from 'three'
import type { Setting } from '../../story/settings'
import type { Stage } from '../stage'
import { group } from '../workshop'
import { stand, tableHeight } from './stands'

type Scene = (s: Stage, model: Group) => { title: string; joke: string }

// Load the individual visit's collection in parallel with its set. Returning
// to a location is a new performance, not a repeat of the same surprise.
export async function curioFor(setting: Setting) {
  if ('volume' in setting) return mountCurio((await setting.load()).curio)
  const { jazz } = await import('./jazz')
  return mountCurio((s,root) => jazz(s,root,setting.id))
}

export function mountCurio(assemble: Scene) {
  return (s: Stage) => {
    if (!s.secret) throw new Error(`Missing discovery placement in ${s.id}`)
    const { x,y,z,yaw } = s.secret
    const model = group(s.live,x,y+tableHeight,z,yaw)
    model.name = `Curiosity · ${s.id}`
    // A collection may scale its own parts or animate the whole assembly.
    // Keep the world-space anchor aligned with the desk regardless.
    const { title,joke } = assemble(s,group(model))
    stand(s,s.secret,title)
    s.discovery = { model,title,joke }
  }
}
