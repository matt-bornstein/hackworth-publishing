import * as T from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { oval, Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { build, face, frame, scan, stucco } from './atelier'

/** In an elevation, facing +Z. Doors are the openings with zero sill. */
export type Opening = [centre:number, sill:number, width:number, height:number]
type Stock = 'brick'|'limestone'|'granite'|'paving'|'slate'

/** Template for a single dressed face. Four planes round the arris leave
 * the mortar in shadow; the knocks come out of the lip, not the bedding.
 * Also used on its back as a sett, with the outer face at walk height. */
function dress(w:number, h:number, ease:number, seed:number) {
  const m = new Workshop(), rng = random(seed+2231), p = paint('satin')
  const path = oval(w,h,ease*2.14,1).map<XY>(([x,y])=>[x,-y])
  const chip = Math.floor(rng()*path.length)
  const noise = path.map((_,i)=>ease*((i===chip ? .66 : 0)+rng()*.245))
  const profile = [[-.034,0,.46],[-ease*1.38,0,.71],[-ease*.37,ease*.72,.92],[0,ease*1.62,1]]
  const course = (i:number,j:number): XY => {
    const [x,y] = path[i], bevel = profile[j][1]+noise[i]
    return [x*(1-2*bevel/w),y*(1-2*bevel/h)]
  }
  m.patch(p,path.length,profile.length-1,(_u,_v,i,j)=>{
    const [x,y] = course(i%path.length,j), [z,,shade] = profile[j]
    return [x,y,z,shade,x+.58*z,y+.71*z]
  },true)
  face(m,p,0,path.map((_,i)=>course(i,3)))
  return m.batches.get('satin')!.mesh('satin').geometry
}

// Cache the cutters, not the many thousands of impressions. The material
// key lives only as long as the stage; there is no cross-visit scene cache.
const dies = new WeakMap<T.Material, Map<string,T.BufferGeometry>>()

export function course(g:T.Object3D, name:string, kind:Stock, w:number, h:number, wet:number,
  places:T.Matrix4[], colors:T.Color[], seed=1) {
  if (!places.length) return
  const mat = scan(kind,kind==='brick' ? .84 : 1.52,wet)
  if (!dies.has(mat)) dies.set(mat,new Map())
  const shelf = dies.get(mat)!, k = `${w}:${h}:${seed}`
  const bevel = Math.min(.009,.057*h,.046*w)
  if (!shelf.has(k)) shelf.set(k,dress(w,h,bevel,seed))
  const pieces = new T.InstancedMesh(shelf.get(k)!,mat,places.length)
  pieces.castShadow = pieces.receiveShadow = true
  pieces.name = name
  places.forEach((tr,i)=>{
    pieces.setMatrixAt(i,tr)
    pieces.setColorAt(i,colors[i])
  })
  g.add(pieces)
}

// Split the wall on the actual sill and lintel elevations. Course ends
// run into reveals, never across glazing, open arches or street doors.
function bays(w:number, y:number, cuts: Opening[]) {
  const segments: XY[] = []
  let cursor = -w/2
  for (const [x,sill,width,height] of cuts) {
    if (y<sill || y>=sill+height) continue
    if (x-width/2>cursor+.001) segments.push([cursor,x-width/2])
    cursor = x+width/2
  }
  if (cursor<w/2-.001) segments.push([cursor,w/2])
  return segments
}

export function bond(parent:T.Group, w:number, h:number, openings:Opening[], tint:number,
  kind:Stock='brick', thickness=.255) {
  const cuts = openings.slice().sort(([a],[b])=>a-b)
  const joints = [...new Set([0,h,...cuts.flatMap(([,y,,rise])=>[y,y+rise])])].sort((a,b)=>a-b)
  const rng = random((w*3387+h*7443+tint)|0)
  const brick = kind==='brick', width = brick ? .225 : .68, height = brick ? .078 : .295
  const gap = brick ? .008 : .006
  const places:T.Matrix4[] = [], colors:T.Color[] = []
  let row = 0
  build(parent,'Lime bedding · deep window and door reveals',m=>{
    for (let j=1;j<joints.length;j++) {
      const a = joints[j-1], b = joints[j]
      if (b-a<.001) continue
      const courses = Math.max(1,Math.round((b-a)/height)), dy = (b-a)/courses
      const parts = bays(w,(a+b)/2,cuts)
      for (const [l,r] of parts) {
        m.block(tone(stucco,brick ? .61 : .48),[(l+r)/2,(a+b)/2,-thickness/2],[r-l,b-a,thickness])
      }
      for (let k=0;k<courses;k++,row++) {
        const y = a+(k+.5)*dy
        for (const [l,r] of parts) {
          // Alternate stretchers and headers; close each interrupted bond
          // with a cut end rather than stretching a whole row to fit.
          let x = l
          for (let i=0;x<r-.01;i++) {
            let length = width
            if (i===0 && row%2) length *= .51
            else if (brick && row%6===3) length *= .506
            if (r-x<length+width*.23) length=r-x
            const centre = x+length/2, d = .013+(rng()-.51)*.005
            const pose = frame(centre,y,d,0,0,(rng()-.56)*.008)
            pose.scale(new T.Vector3((length-gap)/(width-gap),(dy-gap)/(height-gap),1))
            places.push(pose)
            const fade = .9+.16*Math.min(1,y/1.45)+.061*Math.cos(1.97*y+centre*.59)
            const color = new T.Color(tint).multiplyScalar(fade*(.79+.31*rng()))
            if (brick && rng()<.068) color.multiply(new T.Color(0xc4ccd6))
            colors.push(color)
            x += length
          }
        }
      }
    }
  })
  course(parent,brick?'London stock · snapped headers':'Ashlar · drafted margins',kind,width-gap,
    height-gap,.19,places,colors)
}

/** One source for the walker's and the stonecutter's openings. Permit
 * sill projections in the footprint, not a solid wall across the doors. */
export function wall(s:Stage, name:string, x:number, z:number, yaw:number, w:number,h:number,
  cuts:Opening[], tint:number, kind:Stock='brick', outset=.27) {
  const g = group(s.fixed,x,0,z,yaw)
  g.name = name
  bond(g,w,h,cuts,tint,kind)
  const sin = Math.sin(yaw), cos = Math.cos(yaw)
  for (const [l,r] of bays(w,.01,cuts.slice().sort(([a],[b])=>a-b))) {
    const u = (l+r)/2, v = (outset-.29)/2
    const width = r-l, depth = outset+.29
    s.block(x+u*cos+v*sin,z-u*sin+v*cos,Math.abs(width*cos)+Math.abs(depth*sin),
      Math.abs(width*sin)+Math.abs(depth*cos))
  }
  return g
}
