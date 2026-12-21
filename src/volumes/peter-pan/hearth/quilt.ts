import { BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Float32BufferAttribute, Mesh } from 'three'
import { clamp, ease, mix, type Direction, type Performer } from '../direction'
import { stock } from '../materials'
import { berth, cos, pi, sin } from './house'

const cols=8*24, rows=40
const gaussian = (v: number) => Math.exp(-v*v)

/** A single quilt over the row, accordion-folded at the foot. The top
 * edge opens a berth at a time. The rises in the ticking follow real feet
 * and bent knees and are recalculated on both sides of the signal to turn. */
export function quilt(d: Direction, boys: Performer[], tucked: (p:number,i:number)=>number) {
  const g=new BufferGeometry()
  const surface=new Float32BufferAttribute(new Float32Array((cols+1)*(rows+1)*3),3).setUsage(DynamicDrawUsage)
  const ink:number[]=[], faces:number[]=[], uv:number[]=[]
  const tint = new Color()
  for (let j=0;j<=rows;j++) for (let i=0;i<=cols;i++) {
    const k=j*(cols+1)+i
    surface.setXYZ(k,mix(-2.55,2.045,i/cols),.497,mix(-2.91,-1.772,j/rows))
    const tile = Math.floor(i/8)+Math.floor(j/6)
    const binding = i%24===0||j===4||j===36
    const dye=j<4?0xf5e8cc:binding?0xd89f54:j<7||j>35?0x8f4034:tile%2?0x4d7a75:0x799489
    ink.push(...tint.setHex(dye).multiplyScalar(.93+.05*cos(i+4*j)).toArray())
    uv.push(i*4.58/cols,j*1.28/rows)
    if (i&&j) faces.push(k-cols-2,k-1,k,k-cols-2,k,k-cols-1)
  }
  g.setAttribute('position',surface)
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setAttribute('color',new Float32BufferAttribute(ink,3))
  g.setIndex(faces)
  g.computeVertexNormals()
  const textile=stock('linen',0xfff5ed,.36).clone()
  textile.vertexColors=true
  textile.side=DoubleSide
  const cloth=new Mesh(g,textile)
  cloth.name='Sleeping in a row · one quilt'
  cloth.castShadow=cloth.receiveShadow=true
  d.s.live.add(cloth)
  const listening=boys.length===7
  d.after(p=>{
    const shapes=boys.map((a,i)=>{
      const u=tucked(p,i)
      if (!u) return {u,x:berth(i),foot:0,knee:0,height:0}
      const left=a.at('footL'),right=a.at('footR'), knee=a.at('calfL')
      return {u,x:berth(i),foot:(left.z+right.z)*.5,knee:knee.z,
        height:clamp(Math.max(left.y,right.y)-.394,.092,.272)}
    })
    cloth.visible=shapes.some(({u})=>u>0)
    if (!cloth.visible) return
    for (let i=0;i<=cols;i++) {
      const x=mix(-2.55,2.045,i/cols), u=i/24
      const k=clamp(Math.floor(u-.5),0,shapes.length-1)
      const a=shapes[k], b=shapes[Math.min(k+1,shapes.length-1)]
      const spread=mix(a.u,b.u,ease(u,k+.5,k+1.5))
      const person=Math.abs(a.x-x)<Math.abs(b.x-x)?a:b
      const radius=(x-person.x)/.269
      const curve=gaussian(radius**4)
      for (let j=0;j<=rows;j++) {
        const v=j/rows
        const ripple=.005*sin(u*32+11*v)+.004*sin(39*v+5*u)
        const fold=8*pi*v+.5*sin(4*u)
        const z=mix(-1.954+.234*v-.032*sin(fold),-2.91+v*1.138,spread)+ripple
        const crown = listening ? .123+.194*gaussian((v-.13)/.172):.232*gaussian((v-.05)/.56)
        const knee = .145*gaussian((z-person.knee)/.22)
        const boot = person.height*gaussian((z-person.foot)/.16)
        const loft = curve*Math.max(crown,knee,boot)*(1-ease(v,.75,1))
        const seam=.008*Math.pow(cos((2*u+4*v)*pi),12)
        const y=mix(.527+.027*sin(pi*v)-.027*cos(fold),.509+loft,spread)+ripple-seam
        surface.setXYZ(j*(cols+1)+i,x,y,z)
      }
    }
    surface.needsUpdate=true
    g.computeVertexNormals()
    g.computeBoundingSphere()
  })
}
