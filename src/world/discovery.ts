import { Vector3, type PerspectiveCamera } from 'three'
import { clearSegment } from './movement'
import type { Stage } from './stage'

const centre = new Vector3()

/** No marker or waypoint gives the location away. A visitor must have
 * walked up to the miniature and be looking at it, not through a wall. */
export function canSeeCurio(stage: Stage, camera: PerspectiveCamera) {
  if (!stage.discovery || !stage.secret) return false
  const { x,y,z,footprint } = stage.secret
  const eye = camera.position
  const d = Math.hypot(eye.x-x,eye.z-z)
  if (d > 2.72 || Math.abs(y+1.14-eye.y) > 1.37) return false
  centre.set(x,y+1.14,z).project(camera)
  if (Math.abs(centre.x)>.85 || Math.abs(centre.y)>.81 || Math.abs(centre.z)>1) return false
  // The desk itself blocks walking, not the view of what's on top of it.
  return clearSegment([eye.x,eye.z],[x,z],stage.walls,0,footprint)
}

export function showCurio(panel: HTMLElement, stage?: Stage, camera?: PerspectiveCamera) {
  const found = stage && camera && canSeeCurio(stage,camera) ? stage.discovery : undefined
  if (!found) {
    if (!panel.hidden) {
      panel.hidden = true
      panel.querySelector('strong')!.textContent = panel.querySelector('span')!.textContent = ''
    }
    return
  }
  if (!panel.hidden) return
  panel.hidden = false
  panel.querySelector('strong')!.textContent = found.title
  panel.querySelector('span')!.textContent = found.joke
}
