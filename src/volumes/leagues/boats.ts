import { Group, Vector3 } from 'three'
import { brass } from '../../furniture/finishes'
import { actorAt } from '../../world/acting'
import { put } from '../../world/workshop'
import { ease, mix, ramp, type Log } from './log'
import type { Player } from './story'
import { form, oak, ring, zero } from './yard'

const {cos,sin,PI}=Math
type Stroke=[at:number,completed:number]

/** Counts belong to specific pulls in the passage. Equal consecutive
 * counts feather the sweeps and hold the hull against the current. */
export function sweeps(r:Log,...course:Stroke[]) {
  const cycle=(p:number)=>{
    const i=Math.max(0,course.findLastIndex(([at])=>p>=at))
    const [at,n]=course[i], [next,m]=course[i+1]??course[i]
    return PI*2*mix(n,m,ramp(p,at,next))
  }
  for(const side of [-1,1])for(let j=0;j<3;j++) {
    const oar=r.item(`Sweep ${side} · ${j}`)
    r.frame(p=>{
      const t=cycle(p)
      oar.rotation.set(.187+.123*cos(t),(side<0?PI:0)+.196*sin(t),0,'YXZ')
      const g=r.s.live.children.find(g=>g.name.startsWith('Oarsman ')&&g.position.x===oar.position.x&&g.position.z*side>0)
      const rig=g instanceof Group?actorAt(g):undefined
      if(!rig)return
      const grip=(z:number)=>rig.root.worldToLocal(oar.localToWorld(new Vector3(0,0,z)))
      rig.act('pull',p,1,{left:grip(-2.074),right:grip(-1.921),steps:0,stroke:.5+.5*sin(t),snap:true})
    })
  }
  return cycle
}

export function paddle(r:Log,id:Player,phase:(p:number)=>number,side:number) {
  const oar=put(r.s.live,form('Hand sweep',m=>{
    m.rod(oak,[0,0,-1.667],[0,0,4.611],.026,.039)
    m.block(oak,[0,0,4.317],[.237,.047,1.037],.018,.106)
    ring(m,brass,zero,.052,.009)
  }),.469,.648,side*3.81)
  oar.name=`Oar of ${id}`
  // Set the fulcrum and feather before solving either hand. The inner
  // handle and the blade are opposite ends of this same rotating spar.
  r.cue(id,(p,pivot,pose)=>{
    const t=phase(p)
    pivot.rotation.x-=.063*sin(t)
    oar.rotation.set(.276+.136*cos(t),(side<0?PI:0)+side*.118*sin(t),0,'YXZ')
    return pose
  })
  for(const k of [-1,1]) {
    r.reach(id,k<0?'right':'left',()=>oar.localToWorld(new Vector3(0,0,-1.476-k*side*.123)).toArray())
  }
}

export function moveCanoes(r:Log,arrive:number,close:number) {
  for(let j=-2;j<=2;j++){
    const canoe=r.item(`Canoe ${j}`)
    const x=6.534*j,z=-12.12-2.23*cos(16*j)
    const half=PI/2+.282*cos(j*11)
    r.frame(p=>{
      const advance=ease(p,arrive,close)
      canoe.visible=p>=arrive
      canoe.position.set(x*(1.23-.471*advance),-.437,z-8.31+12.1*advance)
      canoe.rotation.set(.032*cos(13*p+j),half-.387*advance,.06*sin(7*p+j))
      const passenger=r.item(`Island elder ${j+3}`)
      passenger.visible=canoe.visible
      passenger.position.copy(canoe.position)
      passenger.position.y-=.164
      passenger.rotation.y=Math.atan2(-passenger.position.x,-passenger.position.z)
    })
  }
}
