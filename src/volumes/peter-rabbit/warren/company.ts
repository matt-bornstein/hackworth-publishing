import { Vector3, type Object3D } from 'three'
import { rabbit, type Rabbit } from '../../../cast/peter-rabbit/rabbits'
import type { P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group } from '../../../world/workshop'
import { origin } from './bench'

export function family(s: Stage) {
  const peter=rabbit(s,'Peter'), mother=rabbit(s,'Mrs. Rabbit')
  const girls=[rabbit(s,'Flopsy'),rabbit(s,'Mopsy'),rabbit(s,'Cotton-tail')]
  for (const r of [peter,mother,...girls]) {
    // Reserve the place once. Lying flat adds half a metre on either side
    // of the root; a moving child must not block the tunnel after leaving.
    s.block(0,0,0,0)
    const wall=s.walls.at(-1)!
    s.script!.details.push(()=>{
      const {x,z}=r.root.position
      const [u,,v]=world(r.mouth).toArray()
      const radius=r===mother ? .349 : .174
      const dx=.85*Math.max(0,Math.abs(u-x)-.29), dz=.85*Math.max(0,Math.abs(v-z)-.29)
      wall[0]=x-radius-dx
      wall[1]=x+radius+dx
      wall[2]=z-radius-dz
      wall[3]=z+radius+dz
    })
  }
  return {peter, mother, girls}
}

export type Family=ReturnType<typeof family>
export const xyz=(x=0,y=0,z=0)=>new Vector3(x,y,z)
export const world=(o: Object3D, p:P=origin)=>o.localToWorld(new Vector3(...p))
export const local=(r:Rabbit, at:Vector3):P=>r.root.worldToLocal(at.clone()).toArray()
export const grip=(r:Rabbit, rest:P, at:Vector3, weight:number):P=>
  new Vector3(...rest).lerp(r.root.worldToLocal(at.clone()),weight).toArray()

export function place(r:Rabbit,x:number,z:number,yaw:number,y=0,recline=0) {
  r.root.position.set(x,y,z)
  r.root.rotation.set(-recline,yaw,0,'YXZ')
}

/** Register the physical contact points, in the prop's own frame. */
export function socket(parent:Object3D,name:string,p:P) {
  const g=group(parent,...p)
  g.name=name
  return g
}
