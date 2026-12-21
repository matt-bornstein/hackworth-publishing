import { Group, Vector3 } from 'three'
import { carSeats, carSize, type CarKind } from '../../vehicles/design'
import { motor } from '../acting'
import { J, N, T, type Play } from './score'
import { release } from './props'

/** Locate a particular parked chassis in a crowded drive, not a
 * passenger named after its destination. */
export function chassis(r:Play,kind:CarKind,x:number,z:number,mobile=true) {
  const car=r.s.live.children.find(o=>o instanceof Group&&
    Math.hypot(o.position.x-x,o.position.z-z)<.01&&o.children.some(child=>child.name===kind)) as Group
  if(!car) throw new Error(`${r.s.id}: missing ${kind} at ${x},${z}`)
  if(mobile) release(r,car,x,z)
  return car
}

export function drive(r:Play,kind:CarKind,x:number,z:number,yaw:number) {
  const car=motor(r.s,kind,x,z,yaw)
  r.block(car,...carSize(kind))
  return car
}

// An actor who starts or ends on foot keeps the same rig in the car.
// The anchor and any object being held therefore travel with the car too.
export function board(r:Play,id:string,car:Group,kind:CarKind,index:number,a:number,b=r.end+1) {
  const seat=carSeats(kind)[index], at=new Vector3()
  const pivot=r.object(id)
  if(pivot.parent!==r.s.live) r.s.live.attach(pivot)
  r.place(p=>{
    if(p>=a&&p<b)pivot.position.copy(car.localToWorld(at.set(...seat)))
  })
  r.cue(id,(p,g,pose)=>{
    if(p<a||p>=b) return pose
    g.rotation.y=car.rotation.y
    return index===0?'drive':pose==='sitTalk'?'sitTalk':'sit'
  })
}

// Tom in the driver's place, Nick in the middle, Jordan by the door.
// The two cars have opposite steering arrangements.
export function bench(r:Play,car:Group,kind:'gatsby'|'coupe',a:number,b=r.end+1) {
  const [x,y,z]=carSeats(kind)[0]
  for(const [i,id] of [T,N,J].entries()){
    const u=(1-i)*Math.sign(x)*.437, v=i===1?z+.047:z
    const g=r.object(id)
    r.place(p=>{
      if(p<a||p>=b)return
      g.position.set(u,y,v)
      if(g.parent!==car)car.localToWorld(g.position)
    })
    r.cue(id,(p,g,pose)=>{
      if(p<a||p>=b)return pose
      if(g.parent!==car)g.rotation.y=car.rotation.y
      return i===0?'drive':pose==='sitTalk'?'sitTalk':'sit'
    })
  }
}
