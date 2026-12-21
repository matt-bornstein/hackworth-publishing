import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGFormat, SRGBColorSpace,
  type MeshPhysicalMaterial,
} from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { material, random } from '../../../world/workshop'
import { centre, clamp, coat, ink, mark, mount, piece } from './bench'
import { cellar } from './liquid'

const { abs, cos, max, PI, sin } = Math
const recipes = {
  cristallo: [.112,.143,1.508],
  mallet: [.57,.243,1.526],
  flagon: [.49,.228,1.514],
  fracture: [.427,.275,1.526],
  bubbles: [.185,.112,1.351],
  engraving: [1,1,1.508],
}

// Leave the moving hand and liquid in the framebuffer. Refract the distant
// set from the actual local probe, not a second full-scene transmission
// render. Absorption increases at grazing angles; a narrow specular glint
// is reflected at the interface and mustn't be dimmed by the glass opacity.
const interfaceLight = /* glsl */`
  float facing = max(.04,abs(dot(normal,geometryViewDir)));
  float loss = 1.-pow(max(.0,1.-diffuseColor.a),inversesqrt(facing));
  vec3 through = vec3(0.);
  #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_PMREM)
    vec3 bend = refract(-geometryViewDir,normal,1./ior);
    vec3 worldRay = transformDirectionByInverseViewMatrix(bend,viewMatrix);
    through = textureLod(envMap,envMapRotation*worldRay,roughnessToMip(material.roughness)).rgb;
    through *= diffuseColor.rgb * envMapIntensity;
  #endif
  vec3 reflection = outgoingLight - totalDiffuse;
  outgoingLight = mix(through,totalDiffuse,.35 + .52*material.roughness) + reflection/max(.06,loss);
  diffuseColor.a = loss;
  #include <opaque_fragment>
`

// Water shares the optical interface, but not a bottle's pigment,
// striations or roughness maps.
export function refract(m: MeshPhysicalMaterial) {
  m.onBeforeCompile = shader=>{
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>',interfaceLight)
  }
  m.customProgramCacheKey = ()=>'Amontillado · blown glass'
  return m
}

export function glass(kind: keyof typeof recipes) {
  return material(`Amontillado · glass · ${kind}`,()=>{
    const m = coat('glass').clone()
    m.name = `Hand-blown glass · ${kind}`
    const [opacity,roughness,ior] = recipes[kind]
    Object.assign(m,{opacity,roughness,ior,transparent:true,depthWrite:false,envMapIntensity:1.37})
    m.flatShading = kind==='fracture'
    if (kind==='engraving') wheel(m)
    return refract(m)
  }) as MeshPhysicalMaterial
}

// One 64 mm repeat around the bowl. Simulate a copper wheel of variable
// width cutting oval facets, with the scratched floor going milky. Relief
// and frost follow the same cuts. No canvas, lettering or flat decal.
function wheel(m: MeshPhysicalMaterial) {
  const n = 512, mm = n/64, rng = random(1766)
  const cut = new Float32Array(n*n)
  const at = (x: number,y: number)=>(x & 511)+n*(y & 511)
  function oval(x: number,y: number,w: number,h: number,a=0,depth=1) {
    const c = cos(a), s = sin(a), d = max(w,h)*mm
    const cx = x*mm, cy = y*mm
    for (let j=Math.floor(cy-d); j<=cy+d; j++) for (let i=Math.floor(cx-d); i<=cx+d; i++) {
      const u = ((i-cx)*c+(j-cy)*s)/(w*mm), v = ((j-cy)*c-(i-cx)*s)/(h*mm)
      const k = at(i,j)
      cut[k] = max(cut[k],depth*max(0,1-u*u-v*v)**.67)
    }
  }
  for (let i=0; i<512; i++) {
    const x = i/mm
    oval(x,57,.21,.18,0,.73)
    oval(x,54.82,.22,.28)
    oval(x,36+7*cos(tau*x/64),.39,.39)
    oval(x,34.3+6.9*cos(tau*x/64),.2,.2,0,.7)
  }
  // A bunch of grapes suspended from a swag with opposed leaves and
  // coiling tendrils. Each berry takes a second glancing cut.
  for (let j=0; j<5; j++) for (let i=0; i<5-j; i++) {
    const x = 32+3.67*(i-(4-j)*.5)+rng()-.5, y = 23.4-j*3.47+.44*cos(i*2)
    oval(x,y,1.53,1.85,x*.16,.67)
    oval(x-.5,y+.7,.57,.85,-.18)
  }
  for (const k of signs) {
    for (let i=0;i<152;i++) {
      const t = i/151, a = t*2.65*PI, r = 6.6*(1-.86*t)
      oval(32+k*(14-r*cos(a)),26-r*sin(a),.23,.25)
      oval(32+k*3.9*t,23+8*t,.25,.36)
      oval(32+k*19*t,29+14*t,.27,.22)
    }
    for (let i=0; i<6; i++) {
      const x = 32+k*(2.2+i*3), y = 30.4+i*2.29
      oval(x,y+3.8,1.15,3.59,k*.14,.86)
      oval(x+k*3.68,y-.16,3.21,1.08,k*.12,.9)
    }
  }
  for (let j=0; j<4; j++) {
    radial(8,a=>oval(8+16*j+2.57*sin(a),49+2.4*cos(a),.65,1.6,-a))
    oval(8+16*j,49,.71,.71)
    oval(16*j,49.31,1.09,2.18)
  }
  const tint = new Uint8Array(n*n*4), normal = new Uint8Array(n*n*2), arm = new Uint8Array(n*n*4)
  for (let j=0; j<n; j++) for (let i=0; i<n; i++) {
    const k = at(i,j), frost = clamp(cut[k]*2.67), dust = rng()-.5
    const dx = cut[at(i+1,j)]-cut[at(i-1,j)], dy = cut[at(i,j+1)]-cut[at(i,j-1)]
    const cord = .033*sin(j*.11+cos(i*tau/n)+.31*sin(7*i*tau/n))
    normal[2*k] = 127+121*dx+2*dust
    normal[2*k+1] = 127+121*(dy+cord)+2*dust
    arm[4*k] = 255
    arm[4*k+1] = 19+133*frost+8*dust
    arm[4*k+2] = arm[4*k+3] = 255
    tint[4*k] = 229+19*frost
    tint[4*k+1] = 243+9*frost
    tint[4*k+2] = 246
    tint[4*k+3] = 24+frost*(123+26*dust)
  }
  const [map,relief,rough] = [tint,normal,arm].map((data,i)=>{
    const texture = new DataTexture(data,n,n,i===1 ? RGFormat : undefined)
    texture.name = `Vine engraving · ${['frost','wheel cuts','roughness'][i]}`
    if (!i) texture.colorSpace = SRGBColorSpace
    texture.wrapS = RepeatWrapping
    texture.repeat.setScalar(1/.064)
    texture.anisotropy = 8
    texture.magFilter = LinearFilter
    texture.minFilter = LinearMipmapLinearFilter
    texture.generateMipmaps = texture.needsUpdate = true
    return texture
  })
  m.normalScale.setScalar(.72)
  m.map = map
  m.normalMap = relief
  m.aoMap = m.roughnessMap = rough
}

const bowl: P[] = [
  [17,0,.78],[17.2,6,.88],[18.6,11,.92],[21,17,1],[24,23,1],[27,27.6,1],[31,31.8,1],
  [35,35,1],[39,37.4,1],[44,39.1,1],[49,40.1,1],[55,40.69,1],[63,40.9,1],[73,40.13,1],
  [83,38.55,1],[92,36.68,1],[100,35.13,1],[104,34.63,1],[107,34.5,1],
]
const inside: P[] = [
  [21,0,.82],[21.7,8,.87],[24.1,15,.91],[27,21.8,.92],[30,26.5,.94],[34,30.7,.95],
  [38,33.96,.96],[43,36.5,.96],[49,38.25,.98],[55,38.87,1],[63,39.22,1],[73,38.49,1],
  [83,37,1],[92,35.24,1],[100,33.8,1],[104,33.41,1],[107,33.24,1],
]
const crystal = ink(0xe3f2e9), foil = ink(0xe5be73)

function stem(m: Workshop) {
  // A folded foot, baluster knop, and pulled stem. The second lip under
  // the foot encloses an air ring with a small opening at the fold.
  m.turn(crystal,centre,[[-74,0],[-74,10],[-75.3,18],[-78.6,26.3],[-79.9,29.1],[-80,30.9],
    [-79,31.7],[-78,31.4],[-77.6,30.2],[-78.36,30],[-78.54,29.34],[-77.3,28.1],
    [-76.8,30.6],[-77.6,32.3],[-77.28,33.13],[-76.3,33],[-75.34,30.7],[-73.6,23],
    [-71.3,14.2],[-69.3,9.4],[-67,6.2],[-65.8,7.2],[-64,7.81],[-62.8,6.7],[-61,5.58],
    [-58,5.12],[-45,5.09],[-42,6.1],[-40,8.92],[-37,10.6],[-34,10.93],[-31,10.13],
    [-28,7.81],[-26,6.1],[-23,5.32],[-7,5.11],[4,5.32],[7,5.81],[9,8],[11,8.22],
    [12,6.58],[14.5,5.75],[17,8.5],[19,11.45],[19.1,0]],72,1,false)
  m.turn(crystal,centre,[[107,34.5],[107.7,34.35],[108,33.83],[107.69,33.32],
    ...inside.slice().reverse()],96,1,false)
}

function canes(m: Workshop) {
  // Latticino canes inside the glass, not a spiral painted on its skin.
  const milk = ink(0xf7ead7), cobalt = ink(0x506d87)
  radial(6,(a,i)=>{
    m.tube(i%3 ? milk : cobalt,sequence(76,j=>{
      const y = -65+1.096*j, theta = a+.127*y, r = 3.46+3.2*max(0,1-abs(y+35)/9)
      return [r*sin(theta),y,r*cos(theta)]
    }),[.26,.44,.51,.49,.25],6)
  })
  radial(9,a=>{
    m.tube(tone(milk,.84),sequence(34,i=>{
      const t = i/33, r = 7.1+22*t, q = a+.73*t
      return [r*sin(q),-71.86-5.42*t**1.32,r*cos(q)]
    }),[.17,.52,.19],6)
  })
}

function gild(m: Workshop) {
  for (const [y,r,w] of [[-76.93,33,.41],[-64.6,7.4,.36],[-41,7.7,.49],
    [-26.6,6.77,.48],[10,8.06,.45],[107.23,34.4,.36]]) m.hoop(foil,[0,y,0],r,w,80,7)
  radial(14,a=>{
    m.bead(foil,[10.7*sin(a),-35.1,10.7*cos(a)],.77,8,4)
  })
  // Little pulled pearls between the moulded ribs near the bowl's keel.
  radial(16,a=>{
    m.bead(tone(foil,.8),[31.7*sin(a),31.02,31.7*cos(a)],[.54,.63,.54],9,5)
  })
}

export function goblet(s: Stage) {
  const root = mount(s.live,'Venetian tasting glass')
  const mouth = mark(root,'Goblet lip',0,.108,0)
  piece(root,'Cristallo · folded foot and inner wall',glass('cristallo'),stem)
  piece(root,'Cristallo · wheel-cut garlands',glass('engraving'),m=>{
    m.patch(crystal,128,bowl.length-1,(u,_v,_i,j)=>{
      const a = tau*u, [y,r,light] = bowl[j]
      const rib = .82*clamp((44-y)/10)*clamp((y-17)/8)
      const radius = r + rib*(.5-.5*cos(16*a))
      return [radius*sin(a),y,radius*cos(a),light,u*256,y-44]
    },true)
  }).renderOrder = 1
  piece(root,'Latticino · opal and cobalt canes',coat('glass'),canes)
  piece(root,'Vermeil · chased lips and pearls',coat('bronze'),gild)
  piece(root,'Goblet · pulled air bells',glass('bubbles'),m=>{
    const rng = random(31)
    for (let i=0; i<42; i++) {
      const a = rng()*tau, r = 1+2.97*rng()
      m.bead(crystal,[r*sin(a),mix(-62,14,rng()),r*cos(a)],[.28,.49+1.53*rng(),.28],7,4)
    }
    for (const k of signs) m.bead(crystal,[4.87*k,-35.3,0],[1.9,4.24,2.07],16,8)
  })
  const contents = cellar(root,0x82142a,inside.map(([y,r])=>[y+.12,max(0,r-.23),max(0,r-.23)]))
  const fill = (amount: number) => contents(false,amount,0)
  fill(.36)
  return { root, mouth, fill }
}
