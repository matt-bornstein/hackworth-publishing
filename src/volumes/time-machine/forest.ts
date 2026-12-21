import { Color, IcosahedronGeometry, InstancedMesh, MeshBasicMaterial, Object3D, SpriteMaterial } from 'three'
import { paint, tone } from '../../furniture/finishes'
import { radial, sequence, signs, type P, type Workshop } from '../../furniture/workshop'
import { flowerBed, grasses, tree } from '../../world/garden'
import { cast, mount as frame } from '../../world/grounds/forge'
import type { Stage } from '../../world/stage'
import { group, half, random, spark } from '../../world/workshop'
import { leaf, origin, piece } from './atelier'
import { score, type Score } from './blocking'
import { ease, fern, hills, terrain } from './land'
import { palace, skyline } from './monuments'
import type { Visit } from './story'
import { wilderness } from './wilderness'

const {sin,cos,abs,hypot}=Math
const soot=paint('veneer',0x3e312c), ash=paint('alabaster',0x686054)

/** Bent, charred boles. Individual ridges flare into the buttress roots
 * and the broken forks thin down into a lattice of crooked thorns. */
function thorn(m:Workshop,high:boolean) {
  const rng=random(high?812:762)
  const h=high?3.619:1.962
  m.turn(soot,origin,[[0,.558],[.466,.461],[.783,.341],[h*.786,.294],[h,.176]],23)
  radial(17,(a,i)=>m.at(origin,[0,a,0],()=>{
    m.tube(tone(i%5?soot:ash,.66+rng()),[[0,0,.964],[0,.183,.556],[0,.704,.317],[.116,1.316,.284],
      [.077,h*.874,.201],[.069,h+.33*rng(),.156]],[.031,.089,.069,.043,.024],7,13)
    if(i%3)return
    const r=.791+rng()
    m.tube(soot,[[0,h*.646,0],[.018,h*.677,.376],[0,h,r*.733],[.179,h*1.128,r]],
      [.167,.163,.053,.021],8,11)
    for(let j=0;j<7;j++){
      const size=rng()*.741+.466
      const p:P=[.103,h*(.78+.037*j),r*(.573+j*.052)]
      const top:P=[.518*cos(j),p[1]+size,p[2]+.644]
      m.tube(j%4?soot:ash,[p,[.31*cos(j),p[1]+.58*size,p[2]+.318],top],[.054,.028,.008],6,7)
      for(const k of signs)m.rod(soot,top,[top[0]+.391*k,top[1]+.321*rng(),top[2]+.22],.018,.0018,5)
    }
  }))
}

// Many shifting ribbons of light, no figures inside the flame envelope.
export type FireMaker=typeof fires
function fires(r:Score,places:P[],strength:(p:number,i:number)=>number,surge:(p:number,i:number)=>number=()=>0) {
  const {s,v}=r
  const small=v.beat==='ashes'
  const rng=random(175)
  const geo=new IcosahedronGeometry(1,1)
  const a=geo.attributes.position
  for(let i=0;i<a.count;i++){
    const y=a.getY(i)
    a.setXYZ(i,a.getX(i)*(.61-.32*y)+y*y*.24,y+1,a.getZ(i)*(.61-.32*y))
  }
  const tongues=new InstancedMesh(geo,new MeshBasicMaterial({color:new Color(1.8,1.07,.63)}),places.length*19)
  tongues.name='Fire front'
  tongues.frustumCulled=false
  s.live.add(tongues)
  const motes=new InstancedMesh(new IcosahedronGeometry(.014),new MeshBasicMaterial({color:new Color(3.6,.931,.24)}),places.length*22)
  motes.frustumCulled=false
  s.live.add(motes)
  const bases=places.map(([x,y,z])=>group(s.live,x,y,z))
  const points=places.flatMap(([x,y,z],i)=>{
    const h=i===0?1.081:small?.173:1.844
    const halo=spark(s.live,x,y+h,z,0xe77529,5*h,.397)
    halo.material=(halo.material as SpriteMaterial).clone()
    let blocked=false
    r.block(bases[i],1.127,1.093,()=>blocked)
    r.frame(p=>{
      const intensity=strength(p,i)
      const drift=surge(p,i)
      halo.material.opacity=(.26+.08*sin(p*71+x))*intensity
      halo.position.z=bases[i].position.z=z+drift
      blocked=intensity>.14
    })
    return sequence(22,n=>{
      if(n<19)tongues.setColorAt(i*19+n,new Color(n%3===0?0xffe48a:n%2?0xff6f29:0xed3b17))
      return {x:x+(rng()-.5)*(i?1.933:.827),y,z:z+(rng()-.5)*.818,h:h*(.462+rng()*.713),seed:rng()*8,n,i}
    })
  })
  const o=new Object3D()
  const lamp=s.practical('Glow in the clearing',{at:[0,.917,0],parent:bases[0],color:0xff9d58,intensity:16.17,range:10,near:.337})
  const fringe=signs.map(k=>{
    const [x,y,z]=places[Math.floor(places.length/2)+k*3]
    return s.lightAt(x,y+1.342,z,0xff6c33,11,8)
  })
  r.frame(p=>{
    const t=(p-r.start)*11
    const power=.907+.096*sin(11*t)+.074*cos(17*t)
    const lit=places.map((_,i)=>strength(p,i))
    lamp.intensity=.29+19*power*lit[0]
    fringe.forEach((light,i)=>{
      const j=Math.floor(places.length/2)+signs[i]*3
      light.intensity=(11+3*sin(t*7+i))*power*lit[j]
      light.position.z=bases[j].position.z
    })
    for(const {x,y,z,h,seed,n,i} of points) {
      if(n<19) {
        const u=t*7+seed
        const size=h*(.837+.236*sin(u))*lit[i]
        o.position.set(x,y-.084,z+surge(p,i))
        o.rotation.set(.113*cos(u),seed,.136*cos(u))
        o.scale.set(.317*size,size,.413*size)
        o.updateMatrix()
        tongues.setMatrixAt(i*19+n,o.matrix)
      }
      const f=(t*.272+seed)%1
      o.position.set(x+sin(t+seed)*f,y+f*7.27,z+f*cos(t+seed)+surge(p,i))
      o.scale.setScalar((1-f*.91)*lit[i])
      o.updateMatrix()
      motes.setMatrixAt(i*22+n,o.matrix)
    }
    tongues.instanceMatrix.needsUpdate=motes.instanceMatrix.needsUpdate=true
  })
}

function floor(s:Stage,v:Visit) {
  const hill=v.venue==='heath', burnt=v.beat==='ashes'
  s.bounds=[-21,21,-18,18]
  s.heightAt=(x,z)=>hills(x,z)-(hill?1.51*ease((hypot(x,z)-3.5)/4.917):0)
  terrain(s,hill?'ashes':'turf',hill?0x977c64:0xbdd28e)
  skyline(s,false,hill)
  const rng=random(hill?584:712)
  const stems=[],ferns=[]
  for(let i=0;i<9;i++)for(let j=0;j<10;j++){
    const x=-22.68+j*4.988+rng()*2,z=-20+i*4.68+rng()*1.699
    const r=hypot(x,z)
    if (r<(hill?9.68:5.341)||x>13.68&&z>11.412||!hill&&abs(x)<5.562&&abs(z)<6.382)continue
    const y=s.heightAt(x,z)
    if(hill&&(rng()>.26||burnt))stems.push(frame(x,y,z,rng()*6))
    else {
      tree(s.live,x,z,7+4.887*rng(),hill).position.y=y
      if(!hill)ferns.push(frame(x+.318,y,z-.662,rng()*6))
    }
    s.block(x,z,1.093,1.183)
  }
  cast(s.fixed,'The black stems',stems,m=>thorn(m,false))
  cast(s.fixed,'Bracken beneath the trees',ferns,fern)
  for (const k of signs) {
    if(!hill) {
      grasses(s.live,k*4.927,2.784,3.6,7.116,.218)
      if(v.beat==='dawn')flowerBed(s.live,3.651*k,-2.14,4.314,1.169,half,'wild')
    }
    const x=k*(hill?11.31:7.41)
    piece(s,'A fallen trunk',[x,s.heightAt(x,1.41),1.41],k*.267,m=>{
      m.tube(soot,[[-1.75,.133,.082],[-1.07,.258,.023],[1.262,.254,0],[1.87,.232,-.139]],[.136,.284,.231,.162],16,22)
      for(let j=0;j<8;j++)m.tube(leaf,[[.731*cos(j),.287,0],[.718*cos(j),.42,.312],[.773*cos(j),.316,.363]],.023,6)
    },3.693,.838)
  }
  if(hill){
    piece(s,'Scorched hawthorn',[0,0,-2.63],0,m=>thorn(m,true),1.412)
    piece(s,'Porcelain in the haze',[8,0,-34],-.113,m=>palace(m,true))
  }
  s.hideaway(17.853,14.639,-half)
}

export function forest(s:Stage,v:Visit) {
  floor(s,v)
  wilderness(score(s),fires)
}
