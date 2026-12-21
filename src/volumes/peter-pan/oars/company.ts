import { Quaternion, type Group, type SkinnedMesh, type Vector3 } from 'three'
import { Joint, Leg, type Bones } from '../../../cast/rig'
import { ease, mix, point, vec, type Direction, type Performer } from '../direction'
import { seaLevel } from '../lagoon'
import { prop } from '../props'
import { bob } from '../tides/navigation'
import { overshirt } from '../tides/shirt'
import { dinghy } from './dinghy'
import { east, scull, swim, west, type Lagoon } from './waterline'

const { sin, cos, atan2, hypot } = Math
type Boat = ReturnType<typeof dinghy>

/** The leather frogs move with the small of the back, not with either
 * the wrist or the boat. Arm the captain even when he is swimming. */
function belted(d: Direction,a: Performer,name: string,small=false) {
  const weapon=prop(d.s,small?'dagger':'cutlass')
  weapon.name=name
  const q=new Quaternion()
  d.after(()=>{
    weapon.visible=a.visible
    const side=small?-1:1
    weapon.position.copy(a.at('waist',side*.196,-.042,.074))
    weapon.quaternion.copy(a.part('waist').getWorldQuaternion(q))
    weapon.rotateX(small?-2.73:-2.34)
    weapon.rotateZ(-side*.15)
  })
}

export function hands(d: Direction) {
  const boat=dinghy(d.s)
  const smee=d.actor('smee',0,0), starkey=d.actor('starkey',0,0)
  belted(d,smee,'Smee · Johnny Corkscrew')
  belted(d,starkey,'Starkey · cutlass')
  const lantern=prop(d.s,'lantern')
  lantern.name='Starkey · storm lantern'
  d.block((p,t)=>{
    float(boat,t,seaLevel(d.v,p))
    smee.mood.damp=.49
    starkey.mood.damp=.58
  })
  return {boat,smee,starkey,lantern}
}

export function float(b:Boat,t:number,sea:number,x=-5.04,z=0,pitch=0,roll=0,yaw=0) {
  b.root.position.set(x,sea+.77*bob(x,z,t),z)
  b.root.rotation.set(pitch+.008*cos(t*2.13-x),east+yaw,roll+.016*sin(t*2.87+z),'YXZ')
}

export function aboard(a: Performer,b: Boat,x:number,y:number,z:number,yaw:number) {
  const at=point(b.root,x,y,z)
  a.place(at.x,at.z,yaw,at.y)
  a.pivot.quaternion.copy(b.root.quaternion)
  a.pivot.rotateY(yaw-east)
}

/** The distance from the bottom boards to the thwart is not a dining
 * chair's seat height. Fold the knees over the higher floorboards. */
export function shoes(a: Performer,width: number,depth: number,lift=0) {
  const skeleton=(a.part('Face') as SkinnedMesh).skeleton
  const bones=Object.fromEntries(skeleton.bones.map(b=>[b.name,b])) as Bones
  const hips=new Joint(bones.hips)
  hips.rotation.copy(hips.bone.quaternion)
  const legs=[new Leg(bones,hips,-1),new Leg(bones,hips,1)]
  for (const leg of legs) {
    leg.plant(width,depth,0,0,leg.side*.051)
    leg.target.y=.083+lift/a.scale
  }
  hips.bone.position.y=Math.min(hips.bone.position.y,...legs.map(leg=>leg.heightLimit(hips)))
  hips.locate()
  for (const leg of legs) leg.solve()
}

export const seat=(a: Performer)=>.36-.445*a.scale

export function lanternAt(lantern:Group,at: Vector3, aim: Vector3,t: number, flame=1,swing=0) {
  const beam=aim.clone().sub(at)
  lantern.position.copy(at)
  lantern.rotation.y=atan2(beam.x,beam.z)
  lantern.getObjectByName('body')!.rotation.x = swing*(.091*sin(4.13*t)
    -.78*atan2(beam.y+.267,hypot(beam.x,beam.z)))
  lantern.getObjectByName('shield')!.rotation.y=.067*swing*cos(t*2.09)
  lantern.userData.burn(t,flame,.41*sin(t*3.38))
}

export function darkLamp(b:Boat,lantern: Group,t: number) {
  lanternAt(lantern,point(b.root,-.259,.41,.971),point(b.bow),t,0)
}

export function ashore(d: Direction,lantern: Group,t: number) {
  lanternAt(lantern,vec(-1.86,d.s.heightAt(-1.86,.28)+.365,.28),vec(-.47,.61,.53),t)
}

/** The watchers lie on the eastern side, their sightline just over the
 * rock. The backwash keeps moving even while Peter holds his breath. */
export function listeners(d: Direction,set: Lagoon) {
  const peter=d.actor('peter',3.34,.64,west)
  const wendy=d.actor('wendyIsland',3.52,1.15,west)
  overshirt(d,peter)
  const wash=[set.wake(),set.wake()]
  d.block((p,t)=>{
    const water=seaLevel(d.v,p)
    swim(peter,3.34,.64,west+.14,water+.244+bob(3.34,.64,t)+.023*sin(3.56*t),.31)
    swim(wendy,3.52,1.15,west-.47,water+.232+bob(3.52,1.15,t)+.031*sin(2.81*t),.35)
  })
  d.contact((_p,t)=>{
    for(const [i,a] of [peter,wendy].entries()) {
      scull(a,t*(i?3.64:2.76)+i,.71)
      wash[i](a.eye.x,a.eye.z,a.yaw,a.visible?.126+.07*sin(2.83*t+i):0,.82)
    }
  })
  return {peter,wendy}
}

export function captain(d: Direction,set: Lagoon) {
  const crew=hands(d)
  const watchers=listeners(d,set)
  const hook=d.actor('hookBare',0,0)
  belted(d,hook,'Hook · knife at the belt',true)
  d.block((p)=>{
    hook.mood.damp=1-.31*ease(p,47,115)
    hook.mood.smile=0
  })
  return { ...crew,...watchers,hook }
}

/** Fit to the actual point. The grip in the ferrule and the tip move
 * together but not along one axis: the forged iron turns up at the end. */
export function iron(hook: Performer,target: Vector3,weight=1,palm=vec(0,-1,0),forward?:Vector3) {
  if(weight<=0) return
  const iron=hook.part('Iron right hand')
  const offset=iron.worldToLocal(hook.at('Hook point')).sub(iron.worldToLocal(hook.grip('right')))
  const z=(forward ?? target.clone().sub(hook.at('armR'))).normalize()
  const x=palm.clone().cross(z).normalize()
  const y=z.clone().cross(x)
  const grip=target.clone().addScaledVector(x,-offset.x*hook.scale)
    .addScaledVector(y,-offset.y*hook.scale).addScaledVector(z,-offset.z*hook.scale)
  hook.hand('right',grip,weight,.94,.94,y,z)
}

// Positions at the cut following each of the three sighs. Hook has the
// amidships seat, Starkey the lantern, Smee the empty stern sheets.
export function inBoat(c: ReturnType<typeof captain>,sit=1) {
  const {hook,smee,starkey,boat}=c
  aboard(hook,boat,-.095,mix(.045,seat(hook),sit),mix(-.125,-.51,sit),east-.12)
  hook.pose('sit',sit)
  aboard(smee,boat,.073,seat(smee),-1.52,east-.21)
  smee.pose('sit')
  aboard(starkey,boat,.125,.045,1.04,west+.37)
}

export function hush(a: Performer,deep:number) {
  a.pivot.position.y-=deep*.64
  a.pivot.rotation.x+=.41*deep
  a.mood.lids=deep
  a.visible=deep<.94
}

export const eyeLevel=(a:Performer)=>a.at('eyeL').lerp(a.at('eyeR'),.5)
