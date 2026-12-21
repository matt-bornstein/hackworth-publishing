import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, MeshPhysicalMaterial, MeshStandardMaterial,
  RepeatWrapping, SRGBColorSpace, Vector2,
} from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import { material, random } from '../../../world/workshop'

// Four processes, many colours: the shop presses the stains and glazes into
// the vertex stream. A hundred separate fish scales needn't cost 100 draws.
export const brass=paint('metal',0xe6ab52), gilt=paint('metal',0xffde84)
export const umber=paint('metal',0x79401f), rose=paint('metal',0xd7835f)
export const blueSteel=paint('metal',0x465877), nickel=paint('metal',0xd3e1e1)
export const walnut=paint('veneer',0x84432b), ebony=paint('veneer',0x382326)
export const boxwood=paint('veneer',0xf3bd73), teak=paint('veneer',0xb45f32)
export const paper=paint('satin',0xffedc5), milk=paint('satin',0xfff7e5)
const glaze=(n:number)=>paint('lacquer',n)
export const cherry=glaze(0xcc263b), coral=glaze(0xf97854), damson=glaze(0x772349)
export const sky=glaze(0x78cede), jade=glaze(0x108276), sea=glaze(0x13659a)
export const leaf=glaze(0x72a041), lemon=glaze(0xffca33), lilac=glaze(0xb398e6)
export const ink=glaze(0x171932), plum=glaze(0x44386c), pink=glaze(0xffada2)

const n=256, tau=2*Math.PI
const idx=(x:number,y:number)=>(x & (n-1))+n*(y & (n-1))

// A tile covers just 96 mm at the bench. Use the *same* cuts in the relief,
// the colour and the very small bare patches in the brass. All noise wraps.
function surface(name:string,key:Paint['finish']) {
  const metal=key==='metal', wood=key==='veneer', enamel=key==='lacquer'
  const rand=random(metal?1844:wood?1896:enamel?1904:1911)
  const height=new Float32Array(n*n), damage=new Float32Array(n*n)
  const fibres=Float32Array.from({length:n},rand)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++) {
    const u=tau*x/n,v=tau*y/n
    const bend=y+1.4*Math.sin(3*u+Math.sin(v))+3.1*Math.cos(u+2*v)
    const grain=fibres[Math.floor(bend)&255]-.5
    const growth=Math.sin(19*bend*tau/n)**12
    const h=wood ? .14*grain-.077*growth :
      metal ? .022*Math.sin(86*v+.52*Math.cos(3*u)) :
      enamel ? .014*Math.cos(7*u+Math.sin(6*v))*Math.sin(11*v) :
      .035*(Math.sin(63*u+Math.cos(v))+Math.cos(57*v+Math.sin(u)))
    height[idx(x,y)]=h+.057*(rand()-.5)
  }
  for(let j=0;j<(metal?550:290);j++) {
    const x=rand()*n,y=rand()*n
    const scratch=metal && j%3!==0
    const w=scratch?1.1:1+rand()**3*4, d=rand()*(metal?.62:.24)
    const a=rand()*tau,length=scratch?5+Math.floor(rand()**3*66):1
    for(let i=0;i<length;i++) {
      const u=x+i*Math.cos(a),v=y+i*Math.sin(a)
      for(let b=Math.ceil(v-w);b<=v+w;b++)for(let c=Math.ceil(u-w);c<=u+w;c++) {
        const p=idx(c,b)
        damage[p]=Math.max(damage[p],d*(1-((b-v)**2+(c-u)**2)/(w*w)))
      }
    }
  }
  for(let i=0;i<n*n;i++)height[i]-=damage[i]
  const map=new Uint8ClampedArray(n*n*4)
  const normal=new Uint8ClampedArray(map.length),orm=new Uint8ClampedArray(map.length)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++) {
    const i=idx(x,y), a=4*i, wear=damage[i]
    const shade=244+height[i]*(wood?198:60)
    map[a]=shade-244*wear
    map[a+1]=shade-(metal?38:193)*wear
    map[a+2]=shade-(metal?62:225)*wear
    normal[a]=128+178*(height[idx(x-1,y)]-height[idx(x+1,y)])
    normal[a+1]=128+178*(height[idx(x,y-1)]-height[idx(x,y+1)])
    normal[a+2]=255
    orm[a]=255-110*wear
    orm[a+1]=164-167*height[i]+65*wear
    orm[a+2]=255-246*wear
    orm[a+3]=normal[a+3]=map[a+3]=255
  }
  function tile(data:Uint8ClampedArray,label:string) {
    const t=new DataTexture(new Uint8Array(data.buffer),n,n)
    t.name=`${name} · ${label}`
    if(data===map)t.colorSpace=SRGBColorSpace
    t.repeat.setScalar(1/.096)
    t.wrapS=t.wrapT=RepeatWrapping
    t.magFilter=LinearFilter
    t.minFilter=LinearMipmapLinearFilter
    t.anisotropy=8
    t.generateMipmaps=t.needsUpdate=true
    return t
  }
  const polish=tile(orm,'worn polish')
  const options={
    name,vertexColors:true,map:tile(map,'stain'),normalMap:tile(normal,'relief'),
    normalScale:new Vector2(.44,.44),roughnessMap:polish,aoMap:polish,
    metalness:metal?.82:0,metalnessMap:metal?polish:null,roughness:metal?.46:enamel?.37:wood?.61:.85,
  }
  return enamel
    ?new MeshPhysicalMaterial({...options,clearcoat:.72,clearcoatRoughness:.16})
    :new MeshStandardMaterial(options)
}

export function finish(key:Paint['finish']) {
  const name=`Kensington toys · ${key==='metal'?'lathe brass':key==='lacquer'?'kiln enamel':key==='veneer'?'veneer':'satin'}`
  return material(name,()=>surface(name,key)) as MeshStandardMaterial
}
