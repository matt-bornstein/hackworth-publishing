import { InstancedMesh, Matrix4, Object3D, Vector3 } from 'three'
import { paint } from '../../../furniture/finishes'
import { pi, sequence } from '../../../furniture/workshop'
import { clamp, point, vec, type Direction } from '../direction'
import type { Animal } from '../fauna'
import { build } from '../london/atelier'
import { hinge } from './joinery'

const {sin,cos,sqrt,max} = Math
const up = new Vector3(0,1,0), pitch = .066
const linkCount = 36, short = 5

/** Each link is a hollow oblong. Spacing is measured along the droop, not
 * projected on the pavement: a vertical end still has its full link count. */
function links(d:Direction, count:number, name:string) {
  const root = hinge(d.s.live,name)
  const steel = paint('metal',0x838485)
  build(root,'Drawn iron · alternately turned links',m=>{
    const loop = sequence(26,j=>{
      const a=pi*(j%13)/12, sign=j<13 ? 1 : -1
      return [sign*.018*cos(a),sign*(.026+.018*sin(a)),0] as [number,number,number]
    })
    m.tube(steel,loop,.0047,8,0,true)
    m.rod(steel,[.018,-.006,0],[.018,.005,0],.0054,.0051)
  },sequence(count,()=>new Matrix4()))
  const mesh = root.children[0] as InstancedMesh
  const pose = new Object3D(), delta = new Vector3()
  const path = sequence(count*3+1,()=>new Vector3()), lengths = new Float64Array(path.length)
  const tip = hinge(root,name+' · end')
  return (a:Vector3,b:Vector3,slack:number,sway=0) => {
    const width = .237*slack
    path.forEach((p,i)=>{
      const u=i/(path.length-1), arch=4*u*(1-u)
      p.lerpVectors(a,b,u)
      p.y = max(.025,p.y-slack*arch)
      p.z += arch*(width*sin(4*pi*u)+sway)
      if (i) lengths[i]=lengths[i-1]+p.distanceTo(path[i-1])
    })
    const total = lengths[lengths.length-1]
    let j=1
    const sample = (i:number) => {
      const at = total*i/count
      while (j<path.length-1 && at>lengths[j]) ++j
      return path[j-1].clone().lerp(path[j],(at-lengths[j-1])/max(1e-7,lengths[j]-lengths[j-1]))
    }
    let p=a
    for (let i=0;i<count;++i) {
      const q=sample(i+1)
      pose.position.lerpVectors(p,q,.5)
      delta.subVectors(q,p)
      pose.scale.y = .255+.745*delta.length()/pitch
      pose.quaternion.setFromUnitVectors(up,delta.normalize())
      pose.rotateY((i%2)*pi/2)
      pose.updateMatrix()
      mesh.setMatrixAt(i,pose.matrix)
      p=q
    }
    tip.position.copy(b)
    mesh.instanceMatrix.needsUpdate = true
    mesh.boundingSphere = null
  }
}

/** Five links stay on the D when she clears the post. Carry them through
 * the cut, with the same drag behind her on the run out of No. 27. */
export function tether(d: Direction, nana: Animal, ring: Vector3, broken = true) {
  const D = nana.root.getObjectByName('collar')!
  const chain = broken ? undefined : links(d,linkCount-short,'Chain at the post')
  const leash = links(d,short,'Five links on Nana')
  const anchor = ring.clone().add(vec(.045,.01,.017))
  const ground = vec(.143,.025,-14.89)
  return (fall:number,motion:number,t:number,tension=0) => {
    const collar = point(D)
    const pull = collar.distanceTo(anchor)
    // The final yank takes out the play between adjacent links before
    // the iron gives. The two loose ends separate only *after* this.
    const slack = (1-tension)*.607*sqrt(max(0,(linkCount*pitch)**2-pull**2))
    const joint = collar.clone().lerp(anchor,short/linkCount)
    joint.y = max(.025,joint.y-slack*.282)
    const part = collar.clone().sub(joint).setLength(.006*fall)
    if (chain) {
      const end = joint.clone().sub(part).lerp(ground,fall)
      chain(anchor,end,slack*(1-fall)+.447*fall,.063*fall)
    }
    const drop = vec(.032*sin(t*5.7),-1,-.114-motion*(1+.18*cos(t*18)))
      .setLength(short*pitch).applyQuaternion(nana.root.quaternion)
    const cut = joint.add(part).lerp(collar.clone().add(drop),clamp(1-(1-fall)**2))
    leash(collar,cut,.011*(1-motion)*(1-tension*(1-fall)))
    return collar
  }
}
