import type { Group } from 'three'
import { carSeats, carSize, type CarKind } from '../../vehicles/design'
import { actor, alternate, motor } from '../acting'
import type { Stage } from '../stage'
import { hat } from './millinery'

/** A long car parked at an angle shouldn't close off the pavement at the
 * corners of its bounding box. Slice the running boards along their axis. */
export function carFootprint(s:Stage,kind:CarKind,x:number,z:number,yaw:number,sway=0) {
  const [width,length]=carSize(kind)
  const sn=Math.sin(yaw),cs=Math.cos(yaw)
  const n=Math.abs(sn*cs)<.001 ? 1 : Math.ceil(length/.254)
  const w=width*Math.abs(cs)+length/n*Math.abs(sn)
  const d=width*Math.abs(sn)+length/n*Math.abs(cs)
  for(let i=0;i<n;i++) {
    const t=((i+.5)/n-.5)*length
    s.block(x+t*sn,z+t*cs,w,d+sway*2)
  }
}

// A car crossing an otherwise walkable street occupies only its current
// patch of road. A static wall along the lane would cut the set in half.
export function crossingCar(s:Stage,car:Group,kind:CarKind,at:(t:number)=>number) {
  const [w,d]=carSize(kind)
  const z=car.position.z
  s.block(car.position.x,z,d,w)
  const wall=s.walls.at(-1)!
  s.script?.details.push(t=>{
    const x=at(t)
    car.position.x=x
    wall[0]=x-d/2
    wall[1]=x+d/2
  })
}

type Rider = [name:string,color:string,lady?:boolean]

/** Put the company in the actual seat sockets. Drivers keep their hands
 * on the wheel while the rear passengers talk across the bench. */
export function occupants(s:Stage,chassis:Group,kind:CarKind,people:Rider[]) {
  const seats=carSeats(kind)
  s.company.push(()=>people.forEach(([name,color,lady],i)=>{
    const [x,y,z]=seats[i]
    const driver=i===0
    const fit=driver ? hat(s,'uniform',0x323236) : lady ? hat(s,'cloche',0x723931) : undefined
    actor(s,lady ? 'lady' : 'guest',x,z,driver ? 0 : -.169*Math.sign(x),
      driver ? 'drive' : alternate(5.7*(i%2),'sitTalk','sit'),{parent:chassis,y,name,color,delay:.62*i,fit})
  }))
}

export function automobile(s:Stage,kind:CarKind,x:number,z:number,yaw:number,people:Rider[] = []) {
  const chassis=motor(s,kind,x,z,yaw)
  carFootprint(s,kind,x,z,yaw)
  occupants(s,chassis,kind,people)
  return chassis
}
