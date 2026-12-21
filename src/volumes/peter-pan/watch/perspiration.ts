import { MeshPhysicalMaterial, SkinnedMesh, Vector3, type BufferGeometry } from 'three'
import { sequence } from '../../../furniture/workshop'
import { ball, group } from '../../../world/workshop'
import { clamp, ease, hold, mix, vec, type Direction, type Performer } from '../direction'
import { line } from './line'
import { shroud } from '../ship/yard'

type Foot = [number,number,number,number,number]

// Project onto the finished cheek in bind space; sample the three live
// vertices again on every frame. The trickle must survive a wince and the
// sweep of a sleeve without smearing over the closed eye or floating away.
function trace(mesh:SkinnedMesh,origin:string,xOffset:number,y0:number,y1:number) {
  const skeleton = mesh.skeleton, bone=skeleton.getBoneByName(origin)!
  const anchor = new Vector3().setFromMatrixPosition(skeleton.boneInverses[skeleton.bones.indexOf(bone)]).negate()
  const {position}=mesh.geometry.attributes, ids=mesh.geometry.index!.array
  const path = sequence<Foot>(24,j=>{
    const t=j/23
    const x=xOffset+.0024*Math.sin(6*t)+.0008*Math.sin(17*t), y=anchor.y+mix(y0,y1,t)
    let height=-Infinity, foot:Foot|undefined
    for (let i=0;i<ids.length;i+=3) {
      const a=ids[i],b=ids[i+1],c=ids[i+2]
      const ax=position.getX(a),bx=position.getX(b),cx=position.getX(c)
      if(x<Math.min(ax,bx,cx)||x>Math.max(ax,bx,cx)) continue
      const ay=position.getY(a),by=position.getY(b),cy=position.getY(c)
      if(y<Math.min(ay,by,cy)||y>Math.max(ay,by,cy)) continue
      const det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay)
      if (Math.abs(det)<1e-12) continue
      const u=((x-ax)*(cy-ay)-(cx-ax)*(y-ay))/det
      const v=((bx-ax)*(y-ay)-(x-ax)*(by-ay))/det
      if(u<0||v<0||u+v>1) continue
      const z=position.getZ(a)*(1-u-v)+position.getZ(b)*u+position.getZ(c)*v
      if(z>height) { foot=[a,b,c,u,v]; height=z }
    }
    // At the lapel seam the straight line may fall in a real gap.
    if (foot) return foot
    let best=Infinity, which=0
    for(const i of ids) {
      const score=(position.getX(i)-x)**2+(position.getY(i)-y)**2-.00038*position.getZ(i)
      if(score<best) {best=score; which=i}
    }
    return [which,which,which,0,0]
  })
  const temp=new Vector3()
  // Face morphs have been solved at this point. The coat's billow and
  // cuff corrections run later, so reading them here would use the
  // previous frame. Skin the lapel against this sample's bones directly.
  const vertex=(i:number,v:Vector3)=>origin==='chest'
    ? mesh.applyBoneTransform(i,v.fromBufferAttribute(position,i))
    : mesh.getVertexPosition(i,v)
  function at([a,b,c,u,v]:Foot) {
    const result=vertex(a,new Vector3()).multiplyScalar(1-u-v)
    result.addScaledVector(vertex(b,temp),u)
    result.addScaledVector(vertex(c,temp),v)
    return result.applyMatrix4(mesh.matrixWorld)
  }
  return (p:number)=>{
    const u=clamp(p)*23,i=Math.min(22,Math.floor(u))
    return at(path[i]).lerp(at(path[i+1]),u-i)
  }
}

type Tracks = ReturnType<typeof trace>[]

export function perspire(d:Direction, hook:Performer) {
  // Only share traces within this performance. Another Hook can have
  // the same vertex buffers but a different skeleton and expression.
  const cheek = new WeakMap<BufferGeometry,Tracks>()
  const seams = new WeakMap<BufferGeometry,Tracks>()
  const start=d.at(15,'perspiration'), stain=d.at(15,'streaked')
  const first=d.at(15,'sleeve'), second=d.at(15,'damming')
  const tracks=group(d.s.live)
  tracks.name='Good form · perspiration'
  const glass=new MeshPhysicalMaterial({
    color:0xd4e7de,transparent:true,opacity:.61,depthWrite:false,roughness:.062,
    metalness:.26,ior:1.33,clearcoat:1,clearcoatRoughness:.08,
  })
  const droplets=sequence(6,i=>{
    const bead=ball(tracks,glass,.002,.003,.002,0,0,0)
    bead.name=`Good form · bead ${i+1}`
    return bead
  })
  const welt=group(d.s.live)
  welt.name='Good form · streaked doublet'
  const lines=sequence(2,()=>sequence(10,()=>line(welt,'Damp seam',shroud,.002)))
  const wipe=(p:number)=>hold(p,first-.071,first-.026,first+.044,first+.083)+
    hold(p,second-.073,second-.031,second+.03,second+.067)
  d.contact(p=>{
    const brush=wipe(p)
    if(!brush) return
    const across=ease(p,first-.036,first+.041)-ease(p,second-.033,second+.036)
    const far=hook.at('lips',.016-.169*across,.064,.069)
    hook.hand('left',far,brush,.48,.69,vec(0,-1,0))
  })
  d.after((p,t)=>{
    tracks.visible=p>=start && p<29.7
    welt.visible=p>=stain
    if(!tracks.visible && !welt.visible) return
    hook.pivot.updateMatrixWorld(true)
    if(tracks.visible) {
      const head=hook.part('Face') as SkinnedMesh
      let paths=cheek.get(head.geometry)
      if(!paths) {
        paths=[-.046,.048,-.037].map(x=>trace(head,'eyeL',x,.033,-.067))
        cheek.set(head.geometry,paths)
      }
      const time=t-d.phase(start)
      const strength=ease(time,0,.62)*(1-.94*wipe(p))*(1-ease(p,29.37,29.7))
      droplets.forEach((bead,i)=>{
        const u=(time/(3.8+.32*i)+.161*i)%1
        bead.position.copy(paths![i%3](u))
        const r=(i%2?.00174:.00235)*strength*hold(u,0,.087,.84,1)
        bead.scale.set(r,1.56*r,r)
        bead.visible=r>.00004
      })
    }
    if(welt.visible) {
      const fabric=hook.part('Fabric') as SkinnedMesh
      let paths=seams.get(fabric.geometry)
      if(!paths) {
        paths=[trace(fabric,'chest',-.052,.086,-.098),trace(fabric,'chest',.04,.079,-.048)]
        seams.set(fabric.geometry,paths)
      }
      for (const [i,path] of paths.entries()) {
        const end=ease(p,stain,stain+.083+.082*i)
        let a=path(0)
        for (const [j,run] of lines[i].entries()) {
          const b=path(end*(j+1)/10)
          run(a,b)
          a=b
        }
      }
    }
  })
}
