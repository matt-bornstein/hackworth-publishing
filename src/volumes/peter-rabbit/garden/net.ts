import { Mesh, Vector3 } from 'three'
import { looseJacket } from '../../../cast/peter-rabbit/rabbits'
import { paint, tone } from '../../../furniture/finishes'
import { front, pi, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { ash, draw, joint, oak, origin } from '../wood/ink'

export const snag = new Vector3(-12.4,.57,3.61)
export const release = 17.644
const rows = 12, width = 15, dx=.159, dy=.137
const twine=paint('batiste',0xaa7046), light=paint('batiste',0xe9c18b)

/** One intersection is pulled out by the shank of the first brass button.
 * Carry the surrounding diamonds with it, falling to zero at the pegs. */
export function gooseberries(s:Stage) {
  const {x,z} = snag, rand=random(81)
  const caught = joint(s.live,'The snag',snag.toArray())
  const knot = (i:number,j:number):P => [x+i*dx,snag.y+(j-4)*dy+.048*(i/width)**2,z+.008*Math.sin(i*9+j)]
  const end = width*dx
  draw(s.fixed,'Gooseberry net · oak pegs',m=>{
    for (const k of signs) {
      m.turn(ash,[x+k*end,0,z],[[-.018,.069],[1.789,.051],[1.808,.041],[1.842,.019]],17)
      for (const h of [.132,1.609,1.719]) m.hoop(twine,[x+k*end,h,z],.068,.011,19,6)
      m.beam(oak,[x+end*k,.768,z],[x+(end+.454)*k,.014,z+.251],.06,.064,.013)
    }
    for (const j of [0,rows]) m.tube(twine,sequence(31,i=>knot(i-width,j)),.011,9)
    // The coil of loose ends by Peter's head in the illustration.
    for (let i=0;i<19;i++) {
      const r=.127+rand()*.101
      m.tube(i%2 ? light : twine,sequence(32,j=>{
        const a=tau*j/32, curl=.043*rand()
        return [x-.52+r*Math.sin(a),.017+.007*i+.014*Math.cos(3*a),z-.25+(r+curl)*Math.cos(a)]
      }),.008,6,0,true)
    }
  })
  s.block(x,z+.09,2*end+.22,.27)
  for (const k of signs) s.block(x+(end+.266)*k,z+.129,.47,.375)
  const mesh = draw(s.live,'Gooseberry net · knotted diamonds',m=>{
    for (const k of signs) {
      for (let i=-width-rows+1; i<width+rows; i+=2) {
        const path:P[]=[]
        for(let j=0;j<=rows;j++) {
          if (Math.abs(i+j*k)>width) continue
          const [x,y,z] = knot(i+j*k,j)
          path.push([x,y,z+.004*k*Math.cos(pi*j)])
        }
        if (path.length>1) m.tube(k>0?twine:tone(twine,.81),path,.0058,6,(path.length-1)*3)
      }
    }
    for(let j=1; j<rows; j++) for(let i=-width+(j+1)%2;i<=width;i+=2) {
      if (i===0 && j===4) continue
      const [a,b,c]=knot(i,j)
      m.at([a,b,c],front,()=>m.hoop(rand()<.34?light:twine,origin,.011,.004,9,5))
    }
  })
  draw(caught,'The button loop',m=>m.at([0,0,-.005],front,()=>m.hoop(light,origin,.014,.004,20,7)))
  const warp = mesh.children.filter((m): m is Mesh => m instanceof Mesh).map(m=>{
    const p=m.geometry.attributes.position, rest = p.array.slice()
    const weight=Float32Array.from({length:p.count},(_,i)=>{
      const r = (p.getX(i)-x)**2 + (p.getY(i)-snag.y)**2
      return Math.max(0,1-r/.31)**2
    })
    return (dx:number,dy:number,dz:number)=>{
      for (let i=0; i<p.count; i++) if (weight[i]) p.setXYZ(i,
        rest[3*i]+weight[i]*dx,rest[3*i+1]+weight[i]*dy,rest[3*i+2]+weight[i]*dz)
      p.needsUpdate=true
    }
  })
  function stretch(to:Vector3) {
    caught.position.copy(to)
    for (const move of warp) move(to.x-x,to.y-snag.y,to.z-z)
  }
  return { caught, stretch }
}

// The jacket doesn't move to the scarecrow until paragraph 30. Reuse the
// actual button location on the emptied coat, including on a direct seek.
export function castOff(s:Stage) {
  const empty=looseJacket(s.live)
  const button=empty.getObjectByName('button')!
  return (point:Vector3,angle:number,visible=true) => {
    empty.visible=visible
    empty.rotation.set(.07,0,angle)
    empty.position.copy(point).sub(button.position.clone().applyQuaternion(empty.quaternion))
  }
}
