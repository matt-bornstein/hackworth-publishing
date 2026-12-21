import type { Vector3 } from 'three'
import type { Stage } from '../../../world/stage'
import { mix, point, turn, vec } from '../direction'
import { prop } from '../props'

export const sewingLight = vec(-2.954,1.127,3.092)
export const snuffed = vec(.631,.105,9.645)

/** Bail, separately swinging burner, revolving screen, and wick. Destroy
 * the light as well as the image of the flame when Peter blows it out. */
export function lantern(s: Stage, name: string) {
  const root = prop(s,'lantern')
  root.name = name
  const body=root.getObjectByName('body')!, shield=root.getObjectByName('shield')!
  const light=root.getObjectByName('light')!
  function hang(t: number, grip: Vector3, yaw: number, swing: number, level=1, roll=0, shutter=0) {
    root.position.copy(grip)
    root.rotation.set(0,yaw,roll,'YXZ')
    body.rotation.x=swing
    shield.rotation.y=shutter
    root.userData.burn(t,level,swing)
  }
  return {root,light,hang}
}

/** Slightly's bull's-eye is a second lamp. A sliver of light through the
 * closed shutter becomes a narrow shaft when he draws the screen aside. */
export function searchlight(s: Stage) {
  const lamp=lantern(s,'Slightly · search lantern')
  return (t: number, grip: Vector3, yaw: number, swing: number, open: number, target: Vector3, wick=1) => {
    if (!open) return lamp.hang(t,grip,yaw,swing,.019*wick,0,Math.PI)
    // Turning the reflector alone will not reach a tall man's face. Tip
    // the cage about its real pins and correct for the wick moving with it.
    let origin = grip.clone().add(vec(0,-.247,0))
    for (let i=0;i<3;i++) {
      const v = target.clone().sub(origin)
      const azimuth = Math.atan2(v.x,v.z)
      const pitch = -Math.atan2(v.y,Math.hypot(v.x,v.z))
      lamp.hang(t,grip,turn(yaw,azimuth,open),mix(swing,pitch,open),.019+.94*open,0,(1-open)*Math.PI)
      origin = point(lamp.light)
    }
  }
}
