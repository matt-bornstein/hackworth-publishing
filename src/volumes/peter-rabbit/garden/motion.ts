import { Vector3, type Object3D } from 'three'
import { rabbit } from '../../../cast/peter-rabbit/rabbits'
import type { Stage } from '../../../world/stage'
import { contact } from '../../../world/workshop'
import { ease, mix, turn, u } from '../play'
import type { Visit } from '../story'

export const point = (node:Object3D) => node.getWorldPosition(new Vector3())
type Mark = [at: number, x: number, z: number, yaw: number]

// Every stop and corner belongs to a word. Add the actual metres travelled,
// never the duration of a paragraph, to the cycle of the feet.
export function route(...marks: Mark[]) {
  const lengths = [0]
  for (let i=1; i<marks.length; i++) {
    const [,x,z] = marks[i], [,a,b] = marks[i-1]
    lengths.push(lengths[i-1]+Math.hypot(x-a,z-b))
  }
  return (p:number, node:Object3D, stride:number) => {
    const i=Math.max(1,marks.findLastIndex(([at])=>at<=p)+1)
    const [a,x,z,yaw]=marks[i-1], [b,xx,zz,next]=marks[i] ?? marks[i-1]
    const w=u(p,a,b)
    const f=mix(w,ease(w,0,1),.37)
    node.position.set(mix(x,xx,f),0,mix(z,zz,f))
    node.rotation.set(0,turn(yaw,next,ease(w,0,1)),0,'YXZ')
    const moving = i<marks.length && lengths[i]!==lengths[i-1]
    const last = i<=1 || lengths[i-1]===lengths[i-2]
    const stop = i+1>=marks.length || lengths[i+1]===lengths[i]
    return {
      steps:mix(lengths[i-1],lengths[i] ?? lengths[i-1],f)/stride,
      hop:moving ? (last?ease(w,0,.18):1)*(stop?ease(w,1,.79):1) : 0,
    }
  }
}

export function peter(s:Stage,v:Visit, focus = 'Peter') {
  const actor = rabbit(s,'Peter')
  s.follow(v.line,focus,actor.head,.41)
  return actor
}

export function shadow(s:Stage, node:Object3D, width:number, depth:number, plane=0) {
  const patch = contact(s.live,0,plane,0,width,depth)
  s.script!.details.push(()=>{
    const { x,y,z } = node.position
    patch.position.set(x,plane+.01,z)
    patch.rotation.z = node.rotation.y
    patch.visible = node.visible && y-plane<.26
  })
}
