import * as T from 'three'
import type { Stage } from './stage'
import { random } from './workshop'

type Stock = 'timber' | 'stone' | 'brushed' | 'woven' | 'glaze' | 'leaf'
const { sin, cos, PI, floor, abs, round, min, max } = Math
const size = 512, tau = 2*PI
const library = new Map<Stock,T.DataTexture>()
const applied = new WeakMap<T.MeshStandardMaterial,T.DataTexture>()

// Seamless value fields. Integer periods let a single sheet wrap around
// a chair leg, a door surround and a whole wall without a visible join.
function field(seed: number) {
  const rng = random(seed)
  const tile = Float32Array.from({ length: size*size }, () => rng()-.5)
  const ease = (x: number) => x*x*(3-2*x)
  return (u: number, v: number, w: number, h = w) => {
    const x = u*w, y = v*h, j = floor(x), k = floor(y)
    const a = ease(x-j), b = ease(y-k)
    const left = ((j%w)+w)%w, right = (left+1)%w
    const top = ((k%h)+h)%h*size, bottom = (top+size)%(size*size)
    return (1-b)*(tile[top+left]*(1-a)+tile[top+right]*a) +
      b*(tile[bottom+left]*(1-a)+tile[bottom+right]*a)
  }
}

const pixel = (x: number,y: number) => (x & (size-1)) + (y & (size-1))*size
const byte = (n: number) => min(255,max(0,round(n*255)))

// The two signed derivatives, roughness and pigment share a single sample.
// Keep the seams continuous in the derivatives as well as the colour.
export function engraving(stock: Stock) {
  const existing = library.get(stock)
  if (existing) return existing
  const rng = random(1979), noise = field(521)
  const heights = new Float32Array(size*size)
  const data = new Uint8Array(size*size*4)
  for (let y=0; y<size; y++) for (let x=0; x<size; x++) {
    const u=x/size, v=y/size, i=pixel(x,y), grit=rng()-.5
    const wash = noise(u,v,7), pits = noise(u,v,127)
    let height: number, polish: number, ink: number
    switch (stock) {
      case 'leaf': {
        // The mitred secondary veins grow from the midrib in each of the
        // botanical atlas quadrants. Fine branches fork towards the margin.
        const mid = abs(u-.5)
        const axis = v - .59*mid + .26*mid*mid + .008*wash
        const lateral = max(0, cos(13*tau*axis))**12
        const fork = max(0, cos(tau*(41*axis-6*mid)+pits))**8
        const rib = Math.exp(-mid*144) + lateral*.61 + fork*.24
        height = .23*rib + .054*pits + .045*grit
        ink = .461 + .38*min(1,rib) + .1*wash + .13*grit
        polish = .48 + .25*rib + .14*pits
        break
      }
      case 'timber': {
        // Latewood bands roll around the eye of a knot. A second, much
        // finer layer of pores follows the same warped growth rings.
        const r = Math.hypot((u-.36)*.64,v-.71)
        const eye = Math.exp(-r*r*109)
        const cut = v + .055*eye*cos(tau*5*r) + .012*wash + .004*noise(u,v,19)
        const fibres = noise(u,cut,14,309), ring = sin(tau*32*cut)*.5+.5
        const pore = max(0,noise(u,cut,69,154)-.295)
        height = .21*fibres - .14*ring**8 - .69*pore + .05*grit
        ink = .54 + .41*fibres - .21*ring**7 - .21*eye - .72*pore
        polish = .49 - .32*ring + .27*grit + 1.7*pore
        break
      }
      case 'woven': {
        const a = tau*(64*u+.075*noise(u,v,61,6))
        const b = tau*(64*v+.075*noise(u,v,5,57))
        const over = .5+.5*cos((a-b)/2)
        const stitch = cos(a)*over+cos(b)*(1-over)
        const lint = sin(3*a+b*.5)*over + sin(3*b+a*.5)*(1-over)
        height = .23*stitch + .052*lint + .046*grit
        ink = .5 + .245*stitch + .079*lint + .125*wash
        polish = .51 - .24*stitch + .24*grit
        break
      }
      case 'brushed': {
        const brush = noise(u,v,8,422)
        const burr = max(0,abs(noise(u,v+.036*sin(tau*u),4,254))-.373)
        const temper = noise(u,v,26)
        height = .084*brush + .034*grit - .85*burr + .03*temper
        ink = .53 + .21*brush - .88*burr + .12*wash
        polish = .45 + .42*brush + .27*grit + 1.9*burr + .32*temper
        break
      }
      case 'stone': {
        const chip = max(0,abs(noise(u,v,59))-.296)
        const fissure = max(0,.06-abs(noise(u+.023*pits,v,12)))
        height = .25*pits + .16*grit + .204*noise(u,v,43) - 1.14*chip - 1.1*fissure
        ink = .55 + .4*pits + .178*grit + .12*wash - chip - 1.68*fissure
        polish = .52 + .5*height - .26*pits
        break
      }
      case 'glaze': {
        const bubble = max(0,pits-.326)
        const peel = noise(u,v,83)+.37*noise(u,v,181)
        height = .083*peel + .032*grit - bubble
        ink = .5 + .18*peel - 1.3*bubble + .042*grit
        polish = .5 + .37*peel + .24*wash + .076*grit
        break
      }
    }
    heights[i] = height
    data[4*i+2] = byte(polish)
    data[4*i+3] = byte(ink)
  }
  for (let y=0; y<size; y++) for (let x=0; x<size; x++) {
    const i=pixel(x,y)
    data[4*i] = byte(.5 + heights[pixel(x-1,y)] - heights[pixel(x+1,y)])
    data[4*i+1] = byte(.5 + heights[pixel(x,y-1)] - heights[pixel(x,y+1)])
  }
  const map = new T.DataTexture(data,size,size)
  map.name = `Hand finish · ${stock}`
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.generateMipmaps = map.needsUpdate = true
  map.anisotropy = 8
  library.set(stock,map)
  return map
}

function stockFor(m: T.MeshStandardMaterial): Stock | undefined {
  if (m.transparent || m.alphaTest || m.emissiveMap || m.emissive.getHex() || m.flatShading) return
  if (m.metalness > .45 || m.name === 'metal') return 'brushed'
  const name = m.name || m.map?.name || m.normalMap?.name || ''
  if (name === 'plant-veins') return 'leaf'
  if (/oak|veneer|chalk|timber|weathered|bark|cherry|^panel|^pier/.test(name)) return 'timber'
  if (/batiste|fabric|damask|kilim|pile|rug|wallpaper|woven/i.test(name)) return 'woven'
  if (/stone|slate|alabaster|marble|ashlar|aggregate|brick|cut|terrazzo|stucco|plaster|sand|beach|drive|street|pave|ashes|cottage|garage|tile|granite|turf|lawn/.test(name)) return 'stone'
  if (/lacquer|satin|enamel|ceramic|rubber|ivory/.test(m.name) || (!m.map && !m.normalMap)) return 'glaze'
}

// This is in addition to the regular colour / normal / ARM maps. Work in
// each piece's authored UVs so the grain moves with a lifted or rotating
// object. Use the UV derivatives to construct a frame without storing new
// tangents on the repeated meshes. Mips and distance remove subpixel shimmer.
const relief = /* glsl */`
  vec2 detailUv = vEtchUv * etchScale;
  vec4 patina = texture2D(etchMap, detailUv) - .5;
  float handRange = 1. - smoothstep(2., 10., length(vViewPosition));
  vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition);
  vec2 duv1 = dFdx(detailUv), duv2 = dFdy(detailUv);
  vec3 r1 = cross(dp2, nonPerturbedNormal), r2 = cross(nonPerturbedNormal, dp1);
  vec3 fibreU = r1 * duv1.x + r2 * duv2.x;
  vec3 fibreV = r1 * duv1.y + r2 * duv2.y;
  float frameNorm = max(dot(fibreU,fibreU), dot(fibreV,fibreV));
  vec3 reliefVector = (fibreU * patina.r + fibreV * patina.g) * inversesqrt(max(1.e-18,frameNorm));
  normal = normalize(normal + reliefVector * (.47 * handRange * faceDirection));
  roughnessFactor = clamp(roughnessFactor + .27 * patina.b * handRange, .052, 1.);
  diffuseColor.rgb *= 1. + .32 * patina.a * handRange;
`

function finish(m: T.MeshStandardMaterial, stock: Stock) {
  const sheet = engraving(stock)
  const oldCompile = m.onBeforeCompile.bind(m), oldKey = m.customProgramCacheKey()
  const metres = m.userData.repeat ?? 1
  const scale = metres * ({ woven:7, brushed:1.38, stone:2.35, leaf:2, timber:3.1, glaze:3.1 }[stock])
  m.onBeforeCompile = (shader,renderer) => {
    oldCompile(shader,renderer)
    shader.uniforms.etchMap = { value: sheet }
    shader.uniforms.etchScale = { value: scale }
    shader.vertexShader = 'varying vec2 vEtchUv;\n' + shader.vertexShader.replace(
      '#include <uv_vertex>', '#include <uv_vertex>\n vEtchUv = uv;')
    shader.fragmentShader = 'varying vec2 vEtchUv;\nuniform float etchScale;\nuniform sampler2D etchMap;\n' +
      shader.fragmentShader.replace('#include <clearcoat_normal_fragment_begin>', `${relief}
        #include <clearcoat_normal_fragment_begin>`)
  }
  m.customProgramCacheKey = () => `hand-finish:${oldKey}`
  applied.set(m,sheet)
  return sheet
}

export function surfaceDetail(s: Stage) {
  const maps = new Set<T.DataTexture>()
  const materials = new Set<T.MeshStandardMaterial>()
  const treat = (o: T.Object3D) => {
    if (!(o instanceof T.Mesh) || o instanceof T.SkinnedMesh || !o.geometry.attributes.uv) return
    const mat = o.material
    if (!(mat instanceof T.MeshStandardMaterial) || materials.has(mat)) return
    materials.add(mat)
    const stock = stockFor(mat)
    if (stock) maps.add(applied.get(mat) ?? finish(mat,stock))
  }
  s.fixed.traverse(treat)
  s.live.traverse(treat)
  s.cleanup.push(() => maps.forEach(map => map.dispose()))
  return maps
}
