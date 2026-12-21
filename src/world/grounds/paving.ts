import * as T from 'three'
import { material, paint } from '../../furniture/finishes'
import { sequence, tau, type XY } from '../../furniture/workshop'
import { PI, random, surface } from '../workshop'
import { cast, mount } from './forge'

type Finish = 'flagstone' | 'marble' | 'parquet'
const { sin, cos, min } = Math
// Centers of individual slabs in marble.webp (top-left image origin).
// The dressed edges come from the mesh; no second bond on the texture.
const marbleCuts = [[.176,.102],[.492,.102],[.835,.105],[.263,.326],[.688,.794]]

/** Cross section of an eased paving stone, from hidden skirt to face.
 * Keep a narrow land on the top edge, then roll down into the mortar.
 * The same cutter makes much finer breaks at the edges of parquet. */
function cutter(span: number, count: number, bevel: number) {
  const lip = [[0,-2.26],[.027,-.812],[.115,-.479],[.286,-.214],[.604,-.05],[1,0]]
  return sequence(count+1,i=>{
    const k = min(i,count-i)
    const [offset,h] = lip[k] ?? [1+(k-5)/(count-10)*(span/bevel-2),0]
    return [(span/2-offset*bevel)*(i<count/2 ? -1 : 1),h*bevel] as const
  })
}

function paver(type: Finish, width: number, length: number, cut: number) {
  const seed = 81+cut*8473
  const sawn = type==='parquet'
  const rough = type==='flagstone'
  const nx = sawn ? 12 : 16, nz = sawn ? 16 : 18
  const bevel = rough ? .012 : sawn ? .0016 : .0036
  const shape = new T.PlaneGeometry(1,1,nx,nz)
  const xs = cutter(width,nx,bevel), zs=cutter(length,nz,bevel)
  const { position,uv } = shape.attributes
  const colors = new Float32Array(position.count*3)
  const rand=random(seed)
  const chip = Math.round((.21+.58*rand())*nz), corner = rand()>.5 ? nx : 0
  const phase = rand()
  for (let j=0; j<=nz; j++) {
    const [z,dz] = zs[j]
    for (let i=0; i<=nx; i++) {
      const n = i+j*(nx+1)
      const [x,dx] = xs[i]
      const wear = rough ? .47*Math.exp(-.4*(j-chip)**2-.176*(i-corner)**2) : 0
      const bow = sin(seed+9*x)*cos(11*z-4*x)
      const y = dx + dz + bevel*((rough ? .134 : .026)*bow-wear)
      position.setXYZ(n,x*(1-.024*wear),y,z)
      const gain = .98+.025*bow+.19*min(0,y/bevel)
      colors.fill(gain,n*3,n*3+3)
      // Grain travels with the board. A different crop on each casting
      // prevents the same knot or fissure lining up across the courses.
      if (type==='marble') {
        const [u,v] = marbleCuts[cut]
        uv.setXY(n,u+.212*z/length,1-v+.161*x/width)
      } else {
        uv.setXY(n,phase+z/(sawn ? 1.76 : 2.27),phase+x/(sawn ? 1.09 : 2.27))
      }
    }
  }
  shape.setAttribute('color',new T.BufferAttribute(colors,3))
  shape.computeVertexNormals()
  return shape
}

/** Depart from a straight run by providing a centre line. Local +Z is
 * along the joints; left and right half-tiles finish the running bond. */
export function pave(parent: T.Object3D, type: Finish, width: number, length: number, y: number,
  line?: T.CatmullRomCurve3) {
  const rand = random(2741)
  const wood = type==='parquet', stone = type==='flagstone'
  const cols = Math.max(1,Math.round(width/(stone ? .286 : wood ? .135 : .568)))
  const rows = Math.max(1,Math.round(length/(stone ? .417 : wood ? .88 : .596)))
  const w=width/cols, d=length/rows, gap=stone ? .007 : wood ? .0012 : .0037
  const surfaceLayer = stone ? surface('plaster',0xb5a28a,.76) : wood ?
    material('veneer') : surface('marble',0xfffdfa,.53)
  surfaceLayer.vertexColors = true
  const forms = marbleCuts.map(()=>[] as T.Matrix4[])
  for(let i=0;i<cols;i++) {
    const across = ((i+.5)/cols-.5)*width
    const stagger = (i%2) && type!=='marble' ? .5 : 0
    for(let j=0;j<rows+stagger;j++) {
      const start = Math.max(0,j-stagger), end = min(rows,j+1-stagger)
      const t = (start+end)/(2*rows)
      const r = line?.getTangentAt(t)
      const a = r ? Math.atan2(r.x,r.z) : 0
      const p = line?.getPointAt(t)
      const tile = mount((p?.x ?? 0)+across*cos(a), y+(rand()-.5)*(stone ? .004 : .00044),
        (p?.z ?? (t-.5)*length)-across*sin(a),a+(rand()<.5 ? PI : 0))
      if(end-start < 1) tile.scale(new T.Vector3(1,1,(d*(end-start)-gap)/(d-gap)))
      forms[Math.floor(rand()*forms.length)].push(tile)
    }
  }
  forms.forEach((places,k)=>{
    if (!places.length) return
    const piece = paver(type,w-gap,d-gap,k)
    const group = new T.InstancedMesh(piece,surfaceLayer,places.length)
    group.name = `Jointed ${type}`
    group.receiveShadow = true
    places.forEach((tr,i)=>{
      group.setMatrixAt(i,tr)
      const tint = new T.Color(wood ? 0x9b643d : rand()>.57 ? 0xfff7eb : 0xf3f2f0)
      group.setColorAt(i,tint.multiplyScalar(.911+rand()*(wood ? .327 : stone ? .471 : .196)))
    })
    parent.add(group)
  })
}

// Fan-cut voussoirs at the fountain and the Santa Barbara sun terrace.
export function radialPaving(parent: T.Object3D, x: number, y: number, z: number, inside: number, outside: number) {
  const courses = Math.ceil((outside-inside)/.364)
  const depth = (outside-inside)/courses
  const shades = [0xb09b7f,0xb7a98f,0xcbb899].map(c=>paint('alabaster',c))
  for (let i=0; i<courses; i++) {
    const r = inside+i*depth
    const n = Math.max(5,Math.round(tau*(r+.5*depth)/.336))
    const places = sequence(n,j=>mount(x,y,z,tau*(j+(i%2)*.5)/n))
    const edge = (radius: number, inset: number) => sequence<XY>(7,k=>{
      const angle = (PI/n - inset/radius)*(k/3-1)
      return [radius*sin(angle),radius*cos(angle)]
    })
    const wedge = (inset: number) =>
      edge(r+depth-inset,inset).concat(edge(r+inset,inset).reverse())
    cast(parent,'Radial paving',places,m=>{
      m.mould(shades[i%3],[0,0,0],[
        [-.019,wedge(.004),.56],[.003,wedge(.004),.74],[.009,wedge(.007),.95],[.01,wedge(.011)],
      ])
    })
  }
}
