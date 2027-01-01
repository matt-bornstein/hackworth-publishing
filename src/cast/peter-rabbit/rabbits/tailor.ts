import type { Object3D } from 'three'
import { girth } from './body'
import { cloak } from './cloaks'
import { jacket } from './jacket'
import type { Arm } from './limbs'
import { dressmaker } from './mother'
import { shoe } from './shoe'
import { mark, sides, Studio, v, type Joint, type Side } from './studio'

export function fitting(rig: Studio, spine: Joint, head: Joint, arms: Arm[], feet: Joint[]) {
  if (rig.id === 'Peter') {
    sides.forEach((side,i) => shoe(rig,feet[i],side))
    return jacket(rig,spine,arms)
  }
  const adjust = rig.id === 'Mrs. Rabbit' ? dressmaker(rig,spine,head,arms) : cloak(rig,spine,arms)
  return {button:rig.socket('button',girth(rig.d,0,.636,.018),spine),adjust}
}

export function hungJacket(parent: Object3D) {
  const rig = new Studio('Peter',parent,true)
  const {button} = jacket(rig,rig.joint('hanger',v()))
  const root = rig.hang(parent,'Peter’s empty jacket')
  // Leave the same named landmark on the empty garment for a hand-off
  // from the net to the scarecrow, but no skeleton or duplicate rabbit.
  const at = button.getWorldPosition(v())
  root.add(button)
  button.position.copy(at)
  for (const part of root.children) part.position.y -= .759
  return root
}

export function slipper(parent: Object3D, side: Side) {
  const rig = new Studio('Peter',parent,true)
  shoe(rig,rig.joint('last',v()),side)
  return rig.hang(parent,`Peter’s empty shoe ${mark(side)}`)
}
