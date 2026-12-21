import { type Vector3 } from 'three'
import { ease, mix, vec, type Direction, type Performer } from '../direction'
import { cord } from '../raid/cord'
import { shoes } from './company'

const { sin,cos,PI }=Math

// The cut is through a slack end held clear of the sleeves. The cord
// never stretches across the gap to the boat after she is free.
function line(d:Direction,upper:boolean) {
  const rope=cord(d.s.live,upper?'Tiger Lily · sleeve cord':'Tiger Lily · shoe cord',.0074,.83)
  const centre=vec(0,0,0), across=vec(0,0,0), normal=vec(0,0,0), axis=vec(0,0,0)
  const end=vec(0,0,0)
  const ground=vec(0,0,0)
  return (fall:number,lily?:Performer) => {
    if(lily) {
      const left=lily.at(upper?'handL':'footL')
      const right=lily.at(upper?'handR':'footR')
      centre.lerpVectors(left,right,.5)
      across.subVectors(right,left)
      const bearing=lily.at(upper?'elbowL':'calfL').sub(left).normalize()
      normal.crossVectors(across,bearing).normalize()
      axis.crossVectors(normal,across).normalize()
      centre.addScaledVector(axis,.018)
      end.copy(centre).add(upper ? vec(-.048,.029,.152) : vec(-.084,.008,.062))
    }
    const radius=across.length()*.5+(upper?.046:.068)
    across.normalize()
    rope.shape((u,out)=>{
      const a=4.1*PI*u/.87+.27
      const x=(upper?-2.246:-1.81)+.18*sin(.71*a)+.12*(u-.5)
      const z=(upper?.39:-.19)+.078*cos(.98*a)-.12*u
      ground.set(x,d.s.heightAt(x,z)+.011+.007*sin(2*a),z)
      if(!lily || fall>=1) {
        out.copy(ground)
        return
      }
      const b=Math.min(a,4.1*PI+.27)
      out.copy(centre).addScaledVector(across,radius*cos(b))
        .addScaledVector(normal,(upper?.048:.061)*sin(b))
        .addScaledVector(axis,.043*(u-.5))
      if(u>.87) out.lerp(end,(u-.87)/.13)
      out.lerp(ground,fall)
      out.y+=.056*sin(PI*fall)*cos(u*9)
    })
    return end
  }
}

export function cords(d:Direction) {
  const sleeves=line(d,true), shoestring=line(d,false)
  return (lily:Performer,seated:number,fall=0)=>{
    if(fall<1) {
      shoes(lily,.073,.37*seated,.091*seated)
      for(const k of [-1,1]) {
        const position=lily.local(k*.05,mix(1.088,.694,seated),.291)
        lily.hand(k<0?'right':'left',position,1-ease(fall,0,.72),.49,.35)
      }
    }
    shoestring(fall,lily)
    return sleeves(fall,lily)
  }
}

export function leavings(d:Direction) {
  line(d,true)(1)
  line(d,false)(1)
}

/** From belt to free end. The last two centimetres travel through the
 * loose bight while the second hand keeps it away from the wrists. */
export function cut(smee:Performer,at:Vector3,draw:number,slice:number) {
  const place=at.clone().add(vec(-.108,.107-.18*slice,.198))
  const grip=smee.hand('right',place,draw,.92)
  const edge=at.clone()
  edge.y+=.096*(1-2*slice)
  smee.hand('left',at.clone().add(vec(.078,.016,-.038)),draw,.74)
  return {grip,axis:edge.sub(grip).normalize()}
}
