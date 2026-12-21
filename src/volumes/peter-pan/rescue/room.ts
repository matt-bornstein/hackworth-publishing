import { Bone, Color, Euler, Quaternion, type Group, type Mesh, type MeshPhysicalMaterial, type Vector3 } from 'three'
import { oval, radial, sequence, signs, tau } from '../../../furniture/workshop'
import { closeGrip } from '../../amontillado/grip'
import type { burrow } from '../burrow'
import { ease, mix, vec, type Direction, type Hand, type Performer } from '../direction'
import { prop } from '../props'
import { brass, bronze, centre, flax, gold, ink, joint, oak, stitches, work } from '../props/bench'
import { ledge } from './drops'

export const half = Math.PI/2
export const angle = (yaw:number,pitch=0,roll=0)=>new Quaternion().setFromEuler(new Euler(pitch,yaw,roll,'YXZ'))
export const onBed = vec(1.591,.494,-2.71)
export const reeds = vec(1.621,.493,-1.735)
export const reedRest = angle(0,-half)
export const weapon = vec(4.164,.816,-1.52)
export const longAxis = angle(0,half)
export const wick = .44
export const bar = vec(4.234,.91,-2.091)
export const low = vec(4.27,.33,-.68)

// Ease between marks in the current actor or prop frame; do not cache
// a frame of the partner from the start of a crossing.
export function path(p:number,...keys:[number,Vector3][]) {
  for (let j=1;j<keys.length;j++) {
    const [start,a]=keys[j-1], [end,b]=keys[j]
    if (p<=end) return a.clone().lerp(b,ease(p,start,end))
  }
  return keys.at(-1)![1].clone()
}

export function pin(a:Performer, from:Vector3, to:Vector3, amount=1) {
  a.pivot.position.addScaledVector(to.clone().sub(from),amount)
}

// Reuse the cellar's fitted right-hand study, reflected about the
// knuckle line for the left. Do this once, not on a visiting actor's
// skeleton. The china needs the middle finger *through* the loop,
// while the forefinger curls over it and the ring finger supports it.
const knuckles=sequence(15,i=>`f${1+Math.floor(i/3)}${1+i%3}`)
const study=Object.fromEntries(knuckles.map(k=>[k+'R',new Bone()]))
closeGrip(study,1)
const fingers=knuckles.map(k=>{
  const right=study[k+'R'].quaternion
  return {k,right,left:new Quaternion(right.x,-right.y,-right.z,right.w)}
})
const china=[1,.99,0,.91,1]

export function clasp(a:Performer,side:Hand,target:Vector3,q:Quaternion,weight=1,curl=.9,loop=false) {
  const grip=a.hand(side,target,weight,curl,curl,vec(side==='left'?-1:1,0,0).applyQuaternion(q),
    vec(0,0,1).applyQuaternion(q))
  const fit=weight*ease(curl,.19,.82)
  if(fit) for(const joint of fingers) {
    const amount=loop?china[Number(joint.k[1])-1]:1
    a.part(joint.k+(side==='left'?'L':'R')).quaternion.slerp(joint[side],fit*amount)
  }
  return grip
}

// The pivot of a sleeper or a banked flier is not where their face is.
export function guide(d:Direction, a:Performer, name:string, second=false) {
  const mark=joint(d.s.live,`Find · ${name}`)
  d.guide(mark,name,second)
  d.after(()=>mark.position.copy(a.at('head',0,.11,0)))
}

// Below the recess the children leave a low stuffed church hassock.
// A bare knee on the earth would put the boy's eyes below the couch;
// he climbs onto it, as the others must when they call on their neighbour.
export const pad = vec(3.04,.211,-3.474)
function hassock(d:Direction) {
  const root=joint(d.s.fixed,'The callers’ hassock',pad.x,0,pad.z)
  d.s.block(pad.x,pad.z,.634,.776)
  const shade=ink(0x49261d), blue=ink(0x1c444d), sage=ink(0x4a796e)
  work(root,'Hassock · bent ash tray and bun feet','oak',m=>{
    m.block(oak,[0,76,0],[608,33,757],9,48)
    m.outline(shade,[0,74,0],oval(605,754,46),4,9)
    for (const x of signs) for (const z of signs) {
      m.turn(oak,[x*244,0,z*303],[[0,33],[4,37],[11,31],[16,36],[18,45],[31,49],
        [39,46],[50,32],[54,38],[62,42]],26)
    }
  })
  work(root,'Hassock · needlepoint and worn welts','cloth',m=>{
    m.mould(blue,centre,[[87,oval(591,727,57)],[98,oval(621,761,61)],[136,oval(626,767,63)],
      [174,oval(616,757,62)],[193,oval(604,749,72)],[201,oval(583,724,83)],[208,oval(524,673,86)]])
    for(const y of [108,164]) m.outline(flax,[0,y,0],oval(623,765,61),3.4,8)
    for(const y of [117,154]) m.outline(sage,[0,y,0],oval(624,766,62),4.5,8)
    // The island compass rose worked in the same pattern as the door.
    radial(16,(a,i)=>m.at(centre,[0,a,0],()=>{
      const tip=i%2 ? 139 : 224
      for(const side of signs) {
        m.face(side>0?sage:flax,[0,208.24,0],[[0,19],[19*side,86],[0,tip]])
        stitches(m,side>0?flax:blue,33,.93,(t,h)=>[side*mix(18,0,t),209+h,mix(86,tip,t)])
      }
    }))
    for(const s of signs) for(const x of [-181,-91,0,91,181]) {
      m.tube(sage,sequence(33,i=>[x+24*Math.cos(i*tau/32),209,s*(280+27*Math.sin(i*tau/32))]),2.5)
    }
  })
  work(root,'Hassock · hammered sprigs','brass',m=>{
    for (const s of signs) for (let j=-5;j<=5;j++) {
      m.bead(j%2?bronze:brass,[312*s,136,55*j],[3,6,6])
      m.bead(j%2?bronze:gold,[44*j,136,383*s],[6,6,3])
    }
  })
}

function frog(parent:Group) {
  const sheath=joint(parent,'The sheath')
  work(sheath,'Sheath · two stitched cheeks','hide',m=>{
    const hide=ink(0x683618)
    m.turn(hide,centre,[[68,20],[80,21],[180,18],[240,15],[282,8],[299,3]],26,.32,false)
    for(const s of signs) stitches(m,flax,38,.47,(t,lift)=>[
      s*(18-6*t-6*t**8),74+207*t,2.21+lift])
    // The belt passes through a folded tab. Its two leaves straddle
    // the side of the sheath, out of the path of the point.
    for(const s of signs) {
      m.tube(hide,[[2,78,6*s],[22,77,5*s],[45,58,4*s],[51,34,4*s],[53,3,4*s],
        [62,-1,4*s],[67,8,4*s],[64,34,4*s],[59,47,4*s],[51,55,4*s]],4.6,8,30)
      stitches(m,flax,12,.58,(t,h)=>[18+33*t,76-19*t,(9.9-5*t+h)*s])
    }
  })
  work(sheath,'Sheath · folded chape','brass',m=>{
    m.turn(brass,centre,[[62,20],[64,22],[67,22.3],[71,21.5],[73,20.8]],32,.36,false)
    m.turn(bronze,centre,[[275,10.74],[282,8.84],[298,4.3],[299,6],[301,6],[304,0]],32,.42,false)
    m.bead(gold,[0,67,8.15],[6,4,2.2])
    for(const s of signs) m.bead(brass,[7,78,10*s],[3.11,3.11,1.6],14,8)
  })
  return sheath
}

export function room(d:Direction, set:ReturnType<typeof burrow>) {
  const {s,start}=d
  set.tea(0,0,0)
  set.bed(1)
  set.curtains(1)
  set.slightly(0)
  set.peter(Number(start>=34),Number(start>=34))
  set.fire(0)
  set.lamp(start<29?wick:0)
  hassock(d)
  const boy=d.actor('peter',1.82,-2.23)
  const cup=prop(s,'cup'), pipes=prop(s,'pipes'), sword=prop(s,'sword')
  const pistol=prop(s,'pistol'), dagger=prop(s,'dagger'), sheath=frog(s.live)
  cup.name='Wendy’s medicine'
  cup.position.copy(ledge)
  cup.rotation.y=half
  cup.userData.fill(Number(start<54))
  if(start>=19) {
    const water=cup.getObjectByName('liquid') as Mesh
    const colour=(water.material as MeshPhysicalMaterial).color
    colour.lerp(new Color(0xeeb343),.235)
  }
  pipes.position.copy(reeds)
  pipes.quaternion.copy(reedRest)
  sword.position.copy(weapon)
  sword.quaternion.copy(longAxis)
  pistol.position.set(4.162,1.245,-1.39)
  dagger.position.copy(onBed)
  dagger.quaternion.copy(longAxis)

  // At the hip the point enters first; only stow on XIII:29, after
  // the challenge, so both hands are available for the later business.
  d.contact(()=>{
    sheath.position.copy(boy.at('hips',-.223,.038,.025))
    sheath.quaternion.copy(boy.part('hips').getWorldQuaternion(new Quaternion()))
      .multiply(angle(0,-2.87,-.053))
    if(start>=34) {
      dagger.position.copy(sheath.position)
      dagger.quaternion.copy(sheath.quaternion)
    }
  })
  return { d,set,boy,cup,pipes,sword,dagger,sheath }
}
export type Room = ReturnType<typeof room>
