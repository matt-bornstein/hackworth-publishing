import * as T from 'three'
import type { P, XY } from '../../furniture/workshop'
import { random } from '../workshop'

type Bond = 'buff' | 'gray' | 'brick' | 'stone' | 'ivory'
type Cut = [center: number, sill: number, width: number, height: number]
type Sample = [left: number, top: number, width: number, height: number]

// Crops between the mortar joints of the existing scans, measured on the
// local occlusion maps. The yellow brick is a recolouring of the gray scan.
// Each face gets the grain and pits of one brick, never a second set of seams.
const clay: Sample[] = [[34,7,32,11],[71,35,33,10],[128,49,33,11],[74,64,31,10],[38,93,30,11],[128,108,32,10]]
const samples: Record<Bond,Sample[]> = {
  gray: clay,
  buff: clay,
  brick: [[42,12,81,21],[93,43,81,21],[317,74,85,23],[302,136,81,23],[355,170,86,22],[252,236,80,21]],
  stone: [[82,44,88,31],[110,131,89,36],[96,184,73,29],[264,264,87,29]],
  ivory: [[88,36,49,24],[143,36,90,24],[119,70,60,17],[169,147,58,18]],
}

// The relief stands proud of a continuous bed of mortar. Rings run up the
// reveal, over two bevels and into a slightly crowned face. Deliberately
// displace the arrises, not just the interpolated normals, on older brick.
function block(kind: Bond, sample: Sample, seed: number, w: number, h: number, depth: number) {
  const rand=random(431*seed+31)
  const scale=kind==='brick' || kind==='stone' ? 448 : 288
  const [left,top,width,height]=sample
  const fired=kind!=='stone' && kind!=='ivory'
  const r=fired ? .005 : .011
  const a=w*.5, b=h*.5
  const edge:XY[]=[
    [-a,-b+r],[-a+r,-b],[-a*.32,-b],[a*.39,-b],[a-r,-b],[a,-b+r],
    [a,b-r],[a-r,b],[a*.27,b],[-a*.44,b],[-a+r,b],[-a,b-r],
  ]
  const chips=edge.map(() => fired ? .31+rand()**3*1.38 : .76+.12*rand())
  const positions:number[]=[], uv:number[]=[], colors:number[]=[], indices:number[]=[]
  function vertex(x:number,y:number,z:number,t:number) {
    positions.push(x,y,z)
    uv.push((left+width*(x/w+.5))/scale, 1-(top+height*(.5-y/h))/scale)
    colors.push(t,t,t)
  }
  const profile=[[-.24,0,.33],[.46,0,.53],[.78,.38,.82],[.99,1,1]]
  for (const [j,[z,inset,t]] of profile.entries()) {
    for (const [i,[x,y]] of edge.entries()) {
      const wear=r*inset*chips[i]
      vertex(x*(1-wear/a), y*(1-wear/b), z*depth+(rand()-.5)*.0017, t)
      if(j===profile.length-1) continue
      const k=i+edge.length*j, next=(i+1)%edge.length+edge.length*j
      indices.push(k,next,k+edge.length,next,next+edge.length,k+edge.length)
    }
  }
  const center=edge.length*profile.length
  vertex(0,0,depth*1.056,1.02)
  for(let i=0;i<edge.length;i++) indices.push(center-edge.length+i,center-edge.length+(i+1)%edge.length,center)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

type Unit = { matrix: T.Matrix4; tint: number }

/** A bond shared across all the walls in one building or street row. Half
 * bricks, cut returns and whole stones reuse the same small set of moulds. */
export class Masonry {
  private kind: Bond
  private finish: T.Material
  private brick: boolean
  private width: number
  private height: number
  private projection: number
  private courses: Unit[][]
  private random: () => number

  constructor(kind: Bond, source: T.Material, seed = 991) {
    this.kind=kind
    this.brick=kind==='brick' || kind==='gray' || kind==='buff'
    this.width=this.brick ? .276 : .768
    this.height=this.brick ? .101 : .356
    this.projection=this.brick ? .019 : .036
    this.finish=source.clone()
    this.finish.vertexColors=true
    this.finish.name=`${kind} relief`
    this.courses=samples[kind].map(()=>[])
    this.random=random(seed)
  }

  // Centre of the bottom edge, with the facing normal along local +Z.
  wall([x,y,z]: P, w:number, h:number, yaw=0, openings:Cut[]=[]) {
    const rand=this.random
    const rows=Math.max(1,Math.round(h/this.height)), rise=h/rows
    const columns=Math.max(1,Math.round(w/this.width))
    const seam=this.brick ? .0072 : .009
    const cuts=[...openings].sort((a,b)=>a[0]-b[0])
    const dx=Math.cos(yaw), dz=-Math.sin(yaw)
    for(let j=0;j<rows;j++) {
      const base=y+j*rise
      const header=this.brick && j%7===6
      const pitch=w/(header ? 2*columns : columns)
      const first=-w*.5-(j%2 ? pitch*.5 : 0)
      const runs:XY[]=[]
      let start=-w*.5
      for(const [cx,cy,breadth,height] of cuts) {
        if(base+rise<=cy || base>=cy+height) continue
        if(start<cx-breadth*.5) runs.push([start,cx-breadth*.5])
        start=Math.max(start,cx+breadth*.5)
      }
      if(start<w*.5) runs.push([start,w*.5])
      for(const [lo,hi] of runs) {
        for(let u=first+pitch*Math.floor((lo-first)/pitch);u<hi;u+=pitch) {
          const left=Math.max(u,lo), right=Math.min(u+pitch,hi)
          if(right-left<seam+.025) continue
          const cx=(left+right)*.5
          const sx=(right-left-seam)/this.width
          const sy=(rise-seam)/this.height
          const sz=this.brick ? .69+.48*rand() : .82+.232*rand()
          const matrix=new T.Matrix4().set(
            sx*dx,0,-sz*dz,x+cx*dx,
            0,sy,0,base+rise*.5,
            sx*dz,0,sz*dx,z+cx*dz,
            0,0,0,1,
          )
          const tint=this.brick ? .81+.3*rand() : .903+.16*rand()
          this.courses[Math.floor(rand()*this.courses.length)].push({matrix,tint})
        }
      }
    }
  }

  mount(parent:T.Object3D) {
    const rgb=new T.Color()
    this.courses.forEach((units,i)=>{
      if(!units.length) return
      const geo=block(this.kind,samples[this.kind][i],i,this.width,this.height,this.projection)
      const row=new T.InstancedMesh(geo,this.finish,units.length)
      row.name=`Boroughs · ${this.kind} ${this.brick ? 'brickwork' : 'ashlar'}`
      units.forEach(({matrix,tint},j)=>{
        row.setMatrixAt(j,matrix)
        row.setColorAt(j,rgb.setScalar(tint))
      })
      row.castShadow=row.receiveShadow=true
      parent.add(row)
      units.length=0
    })
  }
}
