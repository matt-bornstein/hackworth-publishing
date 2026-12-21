import { Quaternion, Vector3, type Group } from 'three'
import type { Performer } from '../direction'

// Shared with VI. The chain sits on the moving dress, not on the root of a
// standing figure. Retain it through every bank and all the way to the grass.
export function button(wendy: Performer, acorn: Group) {
  acorn.position.copy(wendy.at('chest', 0, .15, .137))
  wendy.part('chest').getWorldQuaternion(acorn.quaternion)
  const chain = acorn.getObjectByName('chain')!
  chain.visible = true
  chain.scale.set(1, .96, 1.12)
}

// +Y on the shaft points towards the target, +Z is out of the brass.
// Never allow even the foremost vertex to travel through the button.
const inward = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2)
export function lodged(acorn: Group, arrow: Group) {
  arrow.quaternion.copy(acorn.quaternion).multiply(inward)
  acorn.getObjectByName('face')!.getWorldPosition(arrow.position)
  arrow.position.sub(new Vector3(0, .34, 0).applyQuaternion(arrow.quaternion))
}
