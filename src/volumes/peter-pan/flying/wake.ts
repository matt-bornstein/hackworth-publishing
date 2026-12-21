import {
  AdditiveBlending, BufferGeometry, Color, DynamicDrawUsage, Float32BufferAttribute, IcosahedronGeometry,
  InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, Quaternion, TorusGeometry, type Vector3,
} from 'three'
import { clamp, ease, vec, type Direction } from '../direction'
import { cos, PI, sin } from './air'

/** A draw per material, including the unseen side of a spray. All the
 * particles have a closed-form age; none are emitted by a tick. */
export function flecks(d:Direction,name:string,n:number,colour:number,hot=false) {
  const m=hot ? new MeshBasicMaterial({
    color:colour,transparent:true,blending:AdditiveBlending,depthWrite:false,
  }) : new MeshPhysicalMaterial({
    color:colour,metalness:.26,roughness:.1,clearcoat:.89,clearcoatRoughness:.07,
    transparent:true,opacity:.79,depthWrite:false,envMapIntensity:1.65,
  })
  const particles=new InstancedMesh(new IcosahedronGeometry(1,hot ? 0 : 1),m,n)
  d.s.live.add(particles)
  particles.name=name
  particles.frustumCulled=false
  particles.instanceMatrix.setUsage(DynamicDrawUsage)
  const tint=new Color()
  for (let i=0;i<n;i++) particles.setColorAt(i,tint.setRGB(1,.82+.18*cos(3*i),.76+.24*sin(i)))
  const rotation=new Quaternion(), up=vec(0,1,0), matrix=new Matrix4(), size=vec(1,1,1)
  return (amount:number, draw:(i:number)=>[position:Vector3,r:number,stretch?:number,axis?:Vector3])=>{
    particles.visible=amount>1e-4
    if (!particles.visible) return
    m.opacity=(hot ? .9 : .82)*clamp(amount)
    particles.count=0
    for (let i=0;i<n;i++) {
      const [at,r,stretch=1,axis]=draw(i)
      if (r<1e-5) continue
      if (axis) rotation.setFromUnitVectors(up,axis.normalize())
      else rotation.identity()
      particles.setMatrixAt(particles.count++,matrix.compose(at,rotation,size.set(r,r*stretch,r)))
    }
    particles.instanceMatrix.needsUpdate=true
  }
}

export function spray(d:Direction,name:string) {
  const draw=flecks(d,name,116,0xc3eaff)
  const rings=[0,1,2].map(()=>{
    const mat=new MeshPhysicalMaterial({
      name:'Foam',color:0xf4ffff,metalness:.22,roughness:.21,transparent:true,depthWrite:false,
    })
    const ring=new Mesh(new TorusGeometry(1,.009,6,64),mat)
    ring.rotation.x=PI/2
    d.s.live.add(ring)
    return ring
  })
  return (u:number,origin:Vector3,height:number,width:number,water:number)=>{
    const age=clamp(u), burst=sin(PI*age)
    draw(burst,i=>{
      const a=i*2.399963, q=.45+.55*(.5+.5*cos(31*i))
      const v=clamp((age-(1-q)*.23)*1.25)
      const r=width*q*v, y=height*q*4*v*(1-v)
      return [origin.clone().add(vec(r*sin(a),y,r*cos(a))),
        width*.008*q*sin(PI*v),1.3+q*1.88,vec(sin(a),3*(1-2*v),cos(a))]
    })
    rings.forEach((ring,i)=>{
      const v=clamp(age*1.23-.108*i)
      ring.visible=v>0 && v<1
      ring.material.opacity=.54*sin(PI*v)*(1-.18*i)
      ring.position.set(origin.x,water+.07+.038*sin(v*12+i),origin.z)
      ring.scale.setScalar(width*(.19+1.23*v))
    })
  }
}

/** Short-lived sparks curl away from a fairylight, recording where she
 * has just been. Asking the path for t−age also works on a cold seek. */
export function trail(d:Direction,name:string,path:(t:number)=>Vector3,span:number) {
  const draw=flecks(d,name,124,0xffdc89,true)
  return (t:number,light:number)=>{
    draw(light,i=>{
      const u=(i+.4)/124, at=path(t-span*u)
      const w=.012+.047*u, r=(1-u)*(.007+.005*cos(i*41))
      at.x+=w*sin(i*1.713)
      at.z+=w*cos(i*2.307)
      at.y+=w*sin(t*3.1+i*23)-.17*u*u
      return [at,r,.84+.77*ease(u,0,.76)]
    })
  }
}

/** Three concentric filaments for the persistent part of the halo.
 * Sweep the actual orbit, varying the radius and opacity by age, rather
 * than putting a flat ring around people on different vertical paths. */
export function haloLight(d:Direction,path:(t:number)=>Vector3,span:number) {
  const dust=trail(d,'The moving halo',path,span)
  const geometry=new BufferGeometry(), colours:number[]=[], indices:number[]=[]
  const facets=8, sections=112, radii=[.007,.021,.064]
  for (const [k] of radii.entries()) {
    for (let i=0;i<=sections;i++) for (let j=0;j<facets;j++) {
      const vertex=colours.length/4
      colours.push(1,.78,.33,[.91,.25,.053][k]*(1-i/sections)**1.22)
      if (!i) continue
      const next=vertex+1-(j===facets-1 ? facets : 0)
      indices.push(vertex-facets,vertex,next,next,next-facets,vertex-facets)
    }
  }
  const b=new Float32BufferAttribute(new Float32Array(colours.length*.75),3)
  b.setUsage(DynamicDrawUsage)
  geometry.setAttribute('position',b)
  geometry.setAttribute('color',new Float32BufferAttribute(colours,4))
  geometry.setIndex(indices)
  const filament=new Mesh(geometry,new MeshBasicMaterial({
    vertexColors:true,blending:AdditiveBlending,transparent:true,depthWrite:false,
  }))
  filament.frustumCulled=false
  filament.name='One turn of fairy light'
  d.s.live.add(filament)
  const up=vec(0,1,0), radial=vec(1,0,0), other=vec(0,0,1), tangent=vec(0,0,0), at=vec(0,0,0)
  return (t:number,light:number)=>{
    dust(t,light)
    filament.visible=light>.001
    if (!filament.visible) return
    filament.material.opacity=light
    let a=path(t), c=path(t-span/sections)
    for (let i=0;i<=sections;i++) {
      tangent.subVectors(c,a).normalize()
      radial.crossVectors(tangent,up).normalize()
      other.crossVectors(radial,tangent)
      for (const [k,r] of radii.entries()) for (let j=0;j<facets;j++) {
        const angle=2*PI*j/facets
        at.copy(a).addScaledVector(radial,r*cos(angle)).addScaledVector(other,r*sin(angle))
        b.setXYZ((k*(sections+1)+i)*facets+j,at.x,at.y,at.z)
      }
      a=c
      c=path(t-span*(i+2)/sections)
    }
    b.needsUpdate=true
  }
}
