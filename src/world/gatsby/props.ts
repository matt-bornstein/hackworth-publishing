import { BufferAttribute, BufferGeometry, Group, Line, LineBasicMaterial, Mesh, SkinnedMesh, Vector3, type Object3D } from 'three'
import type { Point } from '../stage'
import { craft, leaf, print } from '../interiors/studio'
import { box, group, metal, type XYZ } from '../workshop'
import { PI, cos, half, mix, sin, type Play } from './score'

export function fold(r:Play,name:string,tile=print.letter,w=.147,h=.202) {
  return craft(r.s.live,name,m=>leaf(m,tile,[0,0,0],w,h,false,.006))
}

/** A prop held on a socket until its owner casts it away. When both
 * endpoints are supplied, undoing that throw also restores the grip. */
export function hold(r:Play,item:Object3D,id:string,a:number,b=r.end+1,part='rightHand') {
  r.frame(p=>{
    item.visible=p>=a&&p<b&&r.object(id).visible
    // Keep the hidden socket addressable, too. A guide or a subsequent
    // handoff must never inherit a position from before a seek.
    r.follow(item,id,part)
  })
}

export function expression(r:Play,id:string,shape:string,amount:(p:number)=>number|undefined) {
  let face:SkinnedMesh
  r.frame(p=>{
    const value=amount(p)
    if(value===undefined) return
    face??=r.part(id,'Face') as SkinnedMesh
    face.morphTargetInfluences![face.morphTargetDictionary![shape]]=value
  })
}

/** Keep an existing fixed placement and its precise footprint together
 * when a guest shoves it out or the workman rolls it into the room. */
export function release(r:Play,item:Group,x:number,z:number) {
  const index=r.s.walls.findIndex(([a,b,c,d])=>Math.abs(a+b-2*x)+Math.abs(c+d-2*z)<.0001)
  if(index<0) throw new Error(`${r.s.id}: missing footprint for ${item.name} at ${x},${z}`)
  const [[left,right,back,front]]=r.s.walls.splice(index,1)
  const w=right-left, d=front-back
  const a=Math.abs(cos(item.rotation.y)), b=Math.abs(sin(item.rotation.y))
  const det=a*a-b*b
  r.s.live.attach(item)
  // Undo the rotation already included in furnish()/place()'s AABB,
  // before reprojecting the base dimensions at each new angle.
  if(Math.abs(det)<.0001)throw new Error(`${item.name} requires local dimensions`)
  r.block(item,(a*w-b*d)/det,(a*d-b*w)/det)
  return item
}

export function prop(r:Play,name:string,x=0,y=0,z=0) {
  const g=group(r.s.live,x,y,z)
  g.name=name
  return g
}

export function door(r:Play,...keys:[number,number][]) {
  const g=r.object('Working door')
  const width=g.userData.width as number, z=g.position.z
  r.before(p=>{
    const i=Math.max(0,keys.findLastIndex(([at])=>at<=p)), a=keys[i], b=keys[i+1]??a
    const angle=mix(a[1],b[1],r.ease(p,a[0],b[0]))
    g.rotation.y=PI-angle
    g.position.set(width/2*(1-cos(angle)),0,z-width/2*sin(angle))
  })
  r.block(g,width,.146)
  return ()=>r.local(g.name,width/2-.083,1.103,.159)
}

export function stand(r:Play,name:string,[x,y,z]:XYZ,w:number,d:number) {
  const g=prop(r,name,x,y,z)
  const wood=0x754632
  box(g,wood,w,.046,d,0,-.023,0)
  for (const k of [-1,1]) for(const h of [-1,1]) {
    const u=k*(w/2-.06),v=h*(d/2-.06)
    box(g,wood,.058,y-.046,.058,u,-.5*y-.023,v)
    box(g,metal(),.067,.021,.067,u,-.116,v)
  }
  r.block(g,w,d)
  return g
}

/** Split the actual candlestick's hanging earpiece off the stock
 * geometry (local dimensions in furniture/objects.ts). The fork stays
 * on the stand. No duplicate receiver remains under the moving one. */
function receiver(r:Play,at:Point) {
  const phone=r.s.fixed.getObjectsByProperty('name','Candlestick telephone · Murray Hill 0473')
    .find(o=>{
      const p=o.getWorldPosition(new Vector3())
      return Math.hypot(p.x-at[0],p.z-at[1])<.09
    })
  if(!phone) throw new Error(`${r.s.id}: no phone at ${at}`)
  const hook=new Vector3(-.058,.157,-.04)
  const ear=prop(r,'Hanging bell receiver')
  for(const mesh of phone.children) {
    if(!(mesh instanceof Mesh)) continue
    const geo=mesh.geometry as BufferGeometry
    const indices=geo.index!, xyz=geo.getAttribute('position')
    const mounted:number[]=[], handle:number[]=[]
    for(let i=0;i<indices.count;i+=3) {
      const a=indices.getX(i), b=indices.getX(i+1), c=indices.getX(i+2)
      const x=xyz.getX(a),y=xyz.getY(a),z=xyz.getZ(a)
      const tether=x<-.069&&mesh.name.includes('batiste')
      if(tether) continue
      const grip=x<-.021&&y>.076&&z<0&&z>-.078&&
        (y<.19||y>.216||Math.hypot(x+.058,z+.04)<.017)
      ;(grip?handle:mounted).push(a,b,c)
    }
    if(handle.length) {
      const part=new Mesh(geo.clone().setIndex(handle),mesh.material)
      part.position.copy(hook).negate()
      part.castShadow=part.receiveShadow=true
      ear.add(part)
    }
    if(mounted.length!==indices.count) mesh.geometry=geo.clone().setIndex(mounted)
  }
  const cord=new Line(new BufferGeometry(),new LineBasicMaterial({color:0x302118}))
  const points=new BufferAttribute(new Float32Array(41*3),3)
  cord.geometry.setAttribute('position',points)
  cord.frustumCulled=false
  r.s.live.add(cord)
  const rest=phone.localToWorld(hook), jack=phone.localToWorld(new Vector3(-.03,.017,-.04))
  const initial=phone.getWorldQuaternion(ear.quaternion).clone()
  const tip=new Vector3()
  return (id?:string)=>{
    if(id) {
      r.follow(ear,id)
      ear.rotateZ(half)
    } else {
      ear.position.copy(rest)
      ear.quaternion.copy(initial)
    }
    ear.localToWorld(tip.set(0,.084,0))
    for(let i=0;i<=40;i++) {
      const t=i/40, fall=4*t*(1-t)
      points.setXYZ(i,mix(tip.x,jack.x,t)-.095*fall,mix(tip.y,jack.y,t)-.32*fall,
        mix(tip.z,jack.z,t)+.08*fall)
    }
    points.needsUpdate=true
  }
}

export function phone(r:Play,at:Point,...calls:[number,number,string][]) {
  const connect=receiver(r,at)
  r.frame(p=>connect(calls.find(([a,b])=>p>=a&&p<b)?.[2]))
}
