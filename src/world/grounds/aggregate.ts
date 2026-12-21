import * as T from 'three'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { paint } from '../../furniture/finishes'
import { material, PI, random, texture } from '../workshop'
import { cast, mount } from './forge'

const { abs, cos, max, sin } = Math

// Measure in the stone's own bedding plane. Broad cleavage planes and
// wave-worn shoulders change the outline, the joints pick out darker grain.
function splitStone(seed: number, detail: number) {
  const source = new T.IcosahedronGeometry(1, detail)
  source.deleteAttribute('normal')
  source.deleteAttribute('uv')
  const shape = mergeVertices(source)
  const p = shape.attributes.position
  const tint = new Float32Array(p.count*3)
  const uv = new Float32Array(p.count*2)
  const size = new T.Vector3(), color = new T.Color()
  for (let j=0;j<p.count;j++) {
    const {x,y,z} = size.fromBufferAttribute(p,j)
    const split = abs(.77*x + .39*y + .152*z + .24*sin(seed*13))
    const strata = y + .24*x + .122*z + .067*sin(7*z+seed)
    const grain = cos(17*x+seed)*sin(18*y-6*z)
    const k = 1 / max(.84, abs(.86*x+.19*z), abs(.73*z+.63*y), abs(.96*y-.22*x))
    const cleavage = max(0, 1-split*10)
    const r = k*(.813+.065*sin(seed+3*z)*cos(x*4.1)+.049*sin(x*8+z*4+seed)
      +.016*grain-.077*cleavage+.029*sin(24*strata))
    p.setXYZ(j,x*r,(y+.147*x+.042*sin(6*z+seed))*r,z*r)
    const seam = T.MathUtils.smoothstep(cos(strata*11+seed),.946,1)
    const gain = (.79+.24*y+.061*grain-.27*cleavage)*(1+.55*seam)
    color.setRGB(gain,gain*(1-.099*seam),gain*(1-.169*seam)).toArray(tint,j*3)
    uv[2*j]=x*.64+.32*y
    uv[2*j+1]=z*.59+.25*y
  }
  shape.setAttribute('uv',new T.BufferAttribute(uv,2))
  shape.setAttribute('color',new T.BufferAttribute(tint,3))
  shape.computeVertexNormals()
  return shape
}

// Hundreds of stones, but only a handful of unique, welded meshes. Keep
// very small gravel out of the shadow pass; it still receives shadows.
export class Aggregate {
  private beds = new Map<number, { matrix: T.Matrix4, tint: T.Color }[]>()

  add(x: number, y: number, z: number, r: number, yaw: number, tint: number, variation: number) {
    const key = variation + (r > .126 ? 8 : r > .036 ? 4 : 0)
    let collection = this.beds.get(key)
    if (!collection) {
      collection = []
      this.beds.set(key, collection)
    }
    const m = mount(x,y,z,yaw)
    m.scale(new T.Vector3(r*(1.23+.31*sin(yaw*11)),r*(.68+.22*cos(yaw*5)),r))
    collection.push({ matrix:m, tint: new T.Color(tint) })
  }

  place(parent: T.Object3D) {
    for(const [key,bed] of this.beds) {
      const size = Math.floor(key/4)
      const finish = material(`aggregate:${size}`,()=>new T.MeshStandardMaterial({
        vertexColors: true, roughness: [.869,.569,.372][size],
        normalMap: size ? texture('ashes-n',true) : null, normalScale: new T.Vector2(.36,.36),
      }))
      const shape = splitStone(key,[1,4,10][size])
      const stones = new T.InstancedMesh(shape,finish,bed.length)
      stones.name = ['Loose aggregate','Shingle','Veined shore rocks'][size]
      stones.castShadow=size===2
      stones.receiveShadow=true
      bed.forEach(({matrix,tint},i)=>{
        stones.setMatrixAt(i,matrix)
        stones.setColorAt(i,tint)
      })
      parent.add(stones)
    }
  }
}

export function shellBank(parent: T.Object3D, edge: number, level: (x: number, z: number) => number) {
  const rng = random(33208)
  const shells = Array.from({length:87},()=>{
    const x = (rng()-.5)*24, z = edge+1.32+rng()*1.34
    const frame=mount(x,level(x,z)-.003+.004*rng(),z,rng()*2*PI)
    return frame.scale(new T.Vector3().setScalar(.424+.749*rng()))
  })
  cast(parent,'Fluted scallop shells',shells,m=>{
    const pearl = paint('alabaster',0xf2d0a9)
    const umber = paint('alabaster',0xa36846)
    for (const side of [-1,1]) {
      m.patch(side>0 ? pearl : umber,52,9,(u,v)=>{
        const a=(u-.5)*2.219, rib=.5-.5*cos(26*PI*u)
        const r=.003+v*(.079+.003*rib-.009*a*a)
        const arch=sin(PI*v)*(.021-.011*a*a) + .0038*v*rib
        return [r*sin(a),arch+.0012*side,.042-r*cos(a),.61+.35*rib+.15*sin(v*14)]
      },false,side<0)
    }
  })
}
