import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, MeshPhysicalMaterial,
  MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, Vector2, type WebGLProgramParametersWithUniforms,
} from 'three'
import { material, random } from '../../../world/workshop'
import { clamp } from './carving'

type Skin = 'ivory' | 'gilding' | 'enamel' | 'glass'
const recipes = {
  ivory:   { name: 'Old ivory · buried cortex', span: .228, rough: .91, metal: 0, strength: .81 },
  gilding: { name: 'Burnished leaf · water gilding', span: .316, rough: .64, metal: .73, strength: .71 },
  enamel:  { name: 'Salt-cracked enamel', span: .603, rough: .71, metal: .1, strength: .53 },
  glass:   { name: 'Bottle · cellar bloom', span: .257, rough: .68, metal: .07, strength: .43 },
}
const n = 512
const at = (x: number,y: number) => (x & (n-1))+n*(y & (n-1))
const byte = (x: number) => Math.round(clamp(x)*255)
const ease = (t: number) => t*t*(3-2*t)

// The CPU plates are shared across visits. GPU textures, like the stock
// they belong to, follow the ordinary stage disposal lifecycle.
const plates = new Map<Skin,Uint8Array[]>()
function etch(kind: Skin) {
  const old = plates.get(kind)
  if (old) return old
  const rng = random(4179), field = Float32Array.from({ length:n*n },()=>rng()-.5)
  const noise = (u: number,v: number,w: number,h = w) => {
    const x = w*u+w, y = h*v+h, i = Math.floor(x), j = Math.floor(y)
    const a = ease(x-i), b = ease(y-j)
    const l = i%w, r = (i+1)%w, t = (j%h)*n, d = ((j+1)%h)*n
    return (1-b)*((1-a)*field[t+l]+a*field[t+r])+b*((1-a)*field[d+l]+a*field[d+r])
  }
  const height = new Float32Array(n*n)
  const pigment = new Uint8Array(n*n*4), normal = new Uint8Array(n*n*4), arm = new Uint8Array(n*n*4)
  for (let y=0; y<n; y++) for (let x=0; x<n; x++) {
    const i = at(x,y), u = x/n, v = y/n
    const grit = rng()-.5, wash = noise(u,v,5)+.51*noise(u,v,14)
    const salt = noise(u,v,42), grain = noise(u,v,153)
    const warp = u+.053*wash+.01*salt
    const edge = Math.abs(noise(warp,v,13)+.051*grain)
    const pit = clamp(6*(grain+.23*salt+.16*grit-.304))**2
    let r: number, g: number, b: number, rough: number, occlusion: number, metal = 0
    if (kind==='ivory') {
      // Tea-coloured seepage follows the vascular grain. Pitting clusters
      // at the stained edges; the polished high points stay almost white.
      const fibre = noise(u,v+.017*wash+.004*salt,24,215)
      const stain = clamp(.26+.83*wash+.37*salt+.28*fibre)
      const fissure = clamp(1-edge*49)*clamp(stain*2.1)
      const pores = pit*(.33+stain)
      r = .984-.184*stain+.066*fibre+.071*grain+.045*grit-.206*fissure-.33*pores
      g = r-.105*stain-.024*fissure
      b = g-.126*stain+.017*salt
      rough = .76+.16*stain+.18*grain+.12*grit+.24*pores
      height[i] = .12*fibre+.091*grain+.051*grit-.44*pores-.14*fissure
      occlusion = 1-.38*pores-.14*fissure
    } else if (kind==='gilding') {
      const dent = noise(warp,v,67)
      const loss = clamp((.47*salt+.09*grit+.44*wash+.36*dent-.191)*7)
      r = .973-.27*loss+.055*grit+.063*dent
      g = r-.117*loss+.046*wash
      b = g-.15*loss
      height[i] = .317*dent+.068*grain+.047*grit-.21*loss
      rough = .47+.22*grain+.25*loss+.18*grit+.15*wash
      occlusion = 1-.33*loss
      metal = 1-.92*loss
    } else {
      // Mottled smalt and bottle glass both have a glossy skin broken by
      // entrained bubbles. Lime salts gather much more thickly on the former.
      const glaze = kind==='enamel'
      const crack = glaze ? clamp(1-edge*45)*clamp(.42-wash) : 0
      const haze = clamp((wash+.76*salt+.22*grain-.11)*1.67)
      r = .91+.087*grit+.118*salt-.36*crack-.23*pit
      g = r+.058*wash
      b = g-.074*haze
      height[i] = .168*salt+.05*grain-.24*pit-.17*crack+.041*grit
      rough = (glaze ? .53 : .24)+.39*haze+.093*grit+.21*grain+.16*crack
      occlusion = 1-.17*pit-.26*crack
    }
    pigment[4*i] = byte(r); pigment[4*i+1] = byte(g); pigment[4*i+2] = byte(b)
    arm[4*i] = byte(occlusion); arm[4*i+1] = byte(rough); arm[4*i+2] = byte(metal)
    pigment[4*i+3] = arm[4*i+3] = 255
  }
  for (let y=0; y<n; y++) for (let x=0; x<n; x++) {
    const i = 4*at(x,y)
    const dx = height[at(x-1,y)]-height[at(x+1,y)]
    const dy = height[at(x,y-1)]-height[at(x,y+1)]
    const s = .5/Math.hypot(dx,dy,1)
    normal[i] = byte(.5+dx*s); normal[i+1] = byte(.5+dy*s)
    normal[i+2] = byte(.5+s); normal[i+3] = 255
  }
  const result = [pigment,normal,arm]
  plates.set(kind,result)
  return result
}

// Use the individual stain to cut a different swatch for each impression.
// Unlike draw order or position this key survives the LOD regrouping and
// the flight from the mound to the wall. A cloned finish keeps the cut.
class Cortex extends MeshStandardMaterial {
  override customProgramCacheKey() { return 'montresor-cortex' }
  override onBeforeCompile(shader: WebGLProgramParametersWithUniforms) {
    shader.vertexShader = shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      #ifdef USE_INSTANCING_COLOR
        vec2 swatch = fract(vec2(8.52, 17.79) * instanceColor.rg + 3.14 * instanceColor.gb);
        vMapUv += swatch;
        vNormalMapUv += swatch;
        vRoughnessMapUv += swatch;
        vAoMapUv += swatch;
      #endif
    `)
  }
}

export function patina(kind: Skin) {
  return material(`Montresor · ${kind}`,()=>{
    const {name,span,rough,metal,strength} = recipes[kind]
    const [map,normalMap,roughnessMap] = etch(kind).map((bytes,i)=>{
      const t = new DataTexture(bytes,n,n)
      t.name = `${name} · ${['pigment','relief','cavity'][i]}`
      if (!i) t.colorSpace = SRGBColorSpace
      t.wrapS = t.wrapT = RepeatWrapping
      t.repeat.setScalar(1/span)
      t.magFilter = LinearFilter
      t.minFilter = LinearMipmapLinearFilter
      t.anisotropy = 8
      t.generateMipmaps = t.needsUpdate = true
      return t
    })
    const options = { name, vertexColors: true, map, normalMap, normalScale:new Vector2(strength,strength),
      aoMap:roughnessMap, roughnessMap, roughness:rough, metalness:metal,
      metalnessMap:kind==='gilding' ? roughnessMap : null }
    if (kind==='ivory') return new Cortex(options)
    return kind==='glass'
      ? new MeshPhysicalMaterial({ ...options, clearcoat:.74, clearcoatRoughness:.173, envMapIntensity:1.35 })
      : new MeshStandardMaterial(options)
  }) as MeshStandardMaterial
}
