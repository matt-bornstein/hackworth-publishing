import { type SkinnedMesh, Vector3, type Group } from 'three'
import { Arm, Joint } from '../../cast/rig'
import type { P } from '../../furniture/workshop'

/** Resolve a world-space grip after both actors have taken their marks.
 * The other end can be another live grip, a moving valve or even a dial.
 * The hand socket and every attached prop stay on the original skeleton. */
export function reach(player:Group,side:'left'|'right') {
  const sign=side==='left'?1:-1
  function fit() {
    const face=player.getObjectByName('Face') as SkinnedMesh
    const body=face.parent!
    const bones=Object.fromEntries(face.skeleton.bones.map(b=>[b.name,b]))
    const hips=new Joint(bones.hips)
    const waist=new Joint(bones.waist,hips)
    const chest=new Joint(bones.chest,waist)
    const arm=new Arm(bones,chest,sign)
    arm.socket.removeFromParent()
    const hand=body.getObjectByName(side+'Hand')!
    return {body,arm,hand,joints:[hips,waist,chest],finger:sign===1?bones.f23L:bones.f23R}
  }
  let rig:ReturnType<typeof fit>|undefined
  const target=new Vector3(),grip=new Vector3(),tip=new Vector3()
  return (at:P,pointing:boolean)=>{
    const {body,arm,hand,joints,finger}=rig??=fit()
    for(const joint of joints){
      joint.rotation.copy(joint.bone.quaternion)
      if(joint.parent)joint.rotation.premultiply(joint.parent.rotation)
      joint.locate()
    }
    body.worldToLocal(target.set(...at))
    arm.collar.turn(0,-sign*.182,sign*.074)
    arm.pole.set(sign*.69,-.84,-.616)
    arm.forward.subVectors(target,arm.upper.locate()).normalize()
    arm.palm.set(-sign,-.31,-.22)
    grip.copy(target)
    if(pointing)grip.addScaledVector(arm.forward,-.089)
    arm.target.copy(grip)
    arm.solve(false,.84,pointing?0:.81)
    if(pointing){
      body.worldToLocal(finger.getWorldPosition(tip))
      arm.target.copy(grip).add(target).sub(tip).addScaledVector(arm.forward,-.014)
      arm.solve(false,.84,0)
    }
    hand.quaternion.copy(arm.socket.quaternion)
  }
}
