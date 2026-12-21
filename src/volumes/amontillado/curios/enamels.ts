import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, MeshPhysicalMaterial, MeshStandardMaterial,
  RepeatWrapping, SRGBColorSpace, Vector2,
} from 'three'
import { material, random } from '../../../world/workshop'
import { paint, type Paint } from '../../../furniture/finishes'

// Keep the gold in three states: dark in cut recesses, fire-gilt on broad
// surfaces, freshly burnished on high edges. All three share a draw call.
export const bronze = paint('metal',0x814927), gold = paint('metal',0xe4a54e)
export const bright = paint('metal',0xffdd96), copper = paint('metal',0xcb7846)
export const steel = paint('metal',0x495c70), silver = paint('metal',0xd4d5cd)
export const patina = paint('metal',0x468576)
const enamel = (hex:number) => paint('lacquer',hex)
export const lapis = enamel(0x163d6e), wine = enamel(0x792332), ink = enamel(0x171b24)
export const ruby = enamel(0xbf213a), amber = enamel(0xe4961a), jade = enamel(0x176758)
export const ivory = paint('satin',0xf5e5c6), chalk = paint('satin',0xbdb29c)

const { cos,sin,round } = Math
const size=256
const index=(x:number,y:number)=>(x & 255)+(y & 255)*size

function sheet(name:string,data:Uint8ClampedArray,colour=false) {
  const t=new DataTexture(new Uint8Array(data.buffer),size,size)
  t.name=name
  if(colour)t.colorSpace=SRGBColorSpace
  t.repeat.setScalar(1/.082)
  t.wrapS=t.wrapT=RepeatWrapping
  t.magFilter=LinearFilter
  t.minFilter=LinearMipmapLinearFilter
  t.anisotropy=8
  t.generateMipmaps=t.needsUpdate=true
  return t
}

// One 82 mm tile for each stock. The file cuts and pinholes break both the
// reflection and the colour, and expose the base alloy under lost gilding.
// Maps belong to this set's workshop; Stage.dispose releases them together.
export function finish(key:Paint['finish']) {
  const gilt=key==='metal', fired=key==='lacquer'
  const name=`Montresor · ${gilt?'chased metal':fired?'fired enamel':'carved ivory'}`
  return material(name,()=>{
    const randomAt=random(gilt?1778:fired?1846:1832)
    const height=Float32Array.from({length:size*size},()=>randomAt()*.068)
    const stain=new Float32Array(height.length)
    for(let i=0;i<(gilt?1050:370);i++) {
      const a=randomAt()*6.28, x=randomAt()*size, y=randomAt()*size
      const cut=gilt && i<250, r=cut?1:1+randomAt()**5*8
      const length=cut?5+randomAt()**2*59:1
      const depth=randomAt()*(gilt?.49:.17)
      for(let k=0;k<length;k++) {
        const u=x+k*cos(a), v=y+k*sin(a)
        for(let j=round(v-r);j<=v+r;j++)for(let l=round(u-r);l<=u+r;l++) {
          const d=Math.max(0,1-((u-l)**2+(v-j)**2)/(r*r))
          const h=d*depth*(.62+randomAt()*.38), p=index(l,j)
          height[p]-=cut?h:.63*h
          stain[p]+=cut?.31*h:h
        }
      }
    }
    const colour=new Uint8ClampedArray(height.length*4)
    const relief=new Uint8ClampedArray(colour.length), wear=new Uint8ClampedArray(colour.length)
    for(let y=0;y<size;y++)for(let x=0;x<size;x++) {
      const i=index(x,y), h=height[i], pit=stain[i]
      const wash=247+27*h+3*cos((3*x+7*y)*Math.PI/128)
      const dx=height[index(x-1,y)]-height[index(x+1,y)]
      const dy=height[index(x,y-1)]-height[index(x,y+1)]
      colour[4*i]=wash-277*pit
      colour[4*i+1]=wash-(gilt?53:212)*pit
      colour[4*i+2]=wash-(gilt?85:249)*pit
      relief[4*i]=128+147*dx
      relief[4*i+1]=128+147*dy
      relief[4*i+2]=255
      wear[4*i]=255-186*pit
      wear[4*i+1]=148-115*h+131*pit
      wear[4*i+2]=255-225*pit
      colour[4*i+3]=relief[4*i+3]=wear[4*i+3]=255
    }
    const orm=sheet(`${name} · polish`,wear)
    const options={
      name,vertexColors:true,map:sheet(`${name} · tarnish`,colour,true),
      normalMap:sheet(`${name} · tool marks`,relief),normalScale:new Vector2(.47,.47),
      roughness:gilt?.49:fired?.46:.79,roughnessMap:orm,aoMap:orm,
      metalness:gilt?.79:.03,metalnessMap:gilt?orm:null,
    }
    return fired
      ?new MeshPhysicalMaterial({...options,clearcoat:.76,clearcoatRoughness:.143})
      :new MeshStandardMaterial(options)
  }) as MeshStandardMaterial
}
