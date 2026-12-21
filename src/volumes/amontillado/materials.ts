import { MeshStandardMaterial, ShaderChunk, type Texture, type WebGLProgramParametersWithUniforms } from 'three'
import { material, texture } from '../../world/workshop'

export type Stock = 'limestone' | 'brick' | 'plaster' | 'timber' | 'granite' | 'paving' | 'iron' | 'marble'

// A scale is just a view of the workshop's image, not another download,
// decode or GPU allocation. A new Stage gets new workshop textures, even
// if a previous stage with the same scans is still waiting for its images.
const scales = new WeakMap<Texture, Map<number, Texture>>()
function sheet(name: string, metres: number, linear = false) {
  const image = texture(`amontillado/${name}`, linear)
  let sizes = scales.get(image)
  if (!sizes) scales.set(image, sizes = new Map())
  let view = sizes.get(metres)
  if (!view) {
    view = metres === 1 ? image : image.clone()
    view.anisotropy = 8
    view.repeat.setScalar(1 / metres)
    view.updateMatrix()
    sizes.set(metres, view)
  }
  return view
}

// Stochastic tiling on a triangular lattice. Translate, never rotate, the
// cuts: even where three patches meet, the oak grain runs along the board
// and the same tangent frame works for all three normals. Use derivatives
// from *before* the offsets, so tile boundaries don't turn into mip lines.
const field = /* glsl */`
  varying vec3 vStockPoint;
  uniform float stockWet, stockSalt;

  vec2 fleck(vec2 p) {
    vec3 h = fract(.197 + p.x*vec3(.413569, .713521, .185939) + p.y*vec3(.618034, .312359, .597817));
    h *= 23.7 + h.yzx;
    return fract(h.xy * h.zz + h.yz);
  }

  float wash(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3. - 2.*f);
    return mix(mix(fleck(i).x, fleck(i + vec2(1.,0.)).x, f.x),
               mix(fleck(i + vec2(0.,1.)).x, fleck(i + 1.).x, f.x), f.y);
  }

  vec3 cuts(sampler2D sheet, vec3 w, vec2 a, vec2 b, vec2 c, vec2 dx, vec2 dy) {
    return w.x * textureGrad(sheet, a, dx, dy).rgb
         + w.y * textureGrad(sheet, b, dx, dy).rgb
         + w.z * textureGrad(sheet, c, dx, dy).rgb;
  }
`

const sample = /* glsl */`
  // Two projections, so the tide mark crosses the floor and climbs the
  // masonry. Stay in the assembly's frame when a prop is picked up.
  vec2 bed = vStockPoint.xz + vec2(.43, -.74) * vStockPoint.y;
  vec2 face = vec2(vStockPoint.x + .79 * vStockPoint.z, vStockPoint.y + .36 * vStockPoint.z);
  float cloud = wash(bed * .71 + 13.8);
  float stain = wash(face * 2.37 + cloud);
  float runs = wash(face * vec2(16.2, 2.1) + stain * .83);
  vec2 grid = vec2(vMapUv.x - .57735*vMapUv.y, 1.1547*vMapUv.y)
            + .57 * bed + .26 * vec2(cloud, stain);
  vec2 cell = floor(grid), part = fract(grid);
  float upper = step(1., part.x + part.y);
  vec2 d = abs(part - upper);
  vec3 w = vec3(1. - d.x - d.y, d);
  w = w*w*w;
  w /= dot(w, vec3(1.));
  vec2 a = vMapUv + fleck(cell + upper);
  vec2 b = vMapUv + fleck(cell + vec2(1. - upper, upper));
  vec2 c = vMapUv + fleck(cell + vec2(upper, 1. - upper));
  vec2 dx = dFdx(vMapUv), dy = dFdy(vMapUv);
  vec3 body = cuts(map, w, a, b, c, dx, dy);
  vec3 arm = cuts(roughnessMap, w, a, b, c, dx, dy);
  vec3 pores = cuts(normalMap, w, a, b, c, dx, dy) * 2. - 1.;

  // Restore variance about the last mip's mean. Otherwise the overlap
  // itself draws a grid of blurry, low-contrast patches.
  float contrast = inversesqrt(dot(w,w));
  vec3 mean = textureLod(map, vec2(.5), 12.).rgb;
  body = mean + (body - mean) * contrast;

  // Water darkens absorbent material before a film forms. Rough salt
  // collects along the drying front rather than on the shiniest patch.
  float water = .43*cloud + .34*stain + .23*runs + .32*(1. - arm.r) - .09*arm.g;
  float soak = stockWet * (.24 + .76 * smoothstep(.19, .64, water));
  float film = stockWet * smoothstep(.38, .69, water);
  float deposit = stockSalt * stockWet * (1. - smoothstep(.0,.072,abs(water - .35)))
                * smoothstep(.45, .89, runs + .32 * (1. - arm.r));
  body *= 1. + .24 * (cloud - .5) + .16 * (stain - .5);
  body *= 1. - soak * (.44 - .32 * metalness * arm.b);
  diffuseColor.rgb *= mix(clamp(body, .002, .94), vec3(.76,.718,.605), deposit * .51);
`

// Keep the standard BRDF, lighting, specular occlusion and the shared
// patina hook. Only three samplers are needed for all five PBR channels.
// A subclass also preserves the treatment on vertex-coloured clones.
class Venetian extends MeshStandardMaterial {
  override customProgramCacheKey() { return 'amontillado-stock' }

  override onBeforeCompile(shader: WebGLProgramParametersWithUniforms) {
    shader.uniforms.stockWet = { value: this.userData.wet }
    shader.uniforms.stockSalt = { value: this.userData.salt }
    shader.vertexShader = 'varying vec3 vStockPoint;\n' + shader.vertexShader.replace('#include <uv_vertex>', `
      #include <uv_vertex>
      vStockPoint = position;
      #ifdef USE_INSTANCING
        // Vary every casting by identity, not by the changing matrix
        // of e.g. a swinging link. The oxidized patches move with it.
        vec3 cut = fract(vec3(.754878, .569840, .438581) * float(gl_InstanceID));
        vStockPoint += 7.5 * cut;
        vMapUv += cut.xy;
      #endif
    `)
    shader.fragmentShader = field + shader.fragmentShader
      .replace('#include <map_fragment>', sample)
      .replace('#include <roughnessmap_fragment>', `
        float roughnessFactor = mix(roughness * arm.g, .077 + .118*arm.g, film);
        roughnessFactor = mix(roughnessFactor, .92, deposit);
      `)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metalness * arm.b;')
      .replace('#include <normal_fragment_maps>', `
        pores.xy *= normalScale * (1. - .54*film) * contrast;
        normal = normalize(tbn * vec3(pores.xy, max(.12, pores.z)));
      `)
      .replace('#include <aomap_fragment>', ShaderChunk.aomap_fragment.replace('texture2D( aoMap, vAoMapUv ).r', 'arm.r'))
  }
}

/**
 * Shared within this stage; clone before changing flags, e.g. vertexColors.
 * `tint` multiplies the scan (white leaves it alone). `repeat` is metres
 * per tile on metre UVs including workshop.box/plane; for raw unit UVs use
 * the inverse desired tile count. Timber follows U. `wet` runs from 0 to 1.
 * The block faces have no baked mortar: model the courses and gaps.
 */
export function stock(kind: Stock, tint = 0xffffff, repeat = 1, wet = 0): MeshStandardMaterial {
  if (!Number.isFinite(repeat) || repeat <= 0) throw new RangeError('Expected a positive stock repeat')
  if (!Number.isFinite(wet)) throw new RangeError('Expected finite stock wetness')
  wet = Math.max(0, Math.min(1, wet))
  return material(`amontillado:${kind}:${tint}:${repeat}:${wet}`, () => {
    const arm = sheet(`${kind}-arm`, repeat, true)
    const m = new Venetian({
      name: kind === 'paving' ? 'stone_paving' : kind,
      color: tint, map: sheet(kind, repeat), normalMap: sheet(`${kind}-n`, repeat, true),
      aoMap: arm, aoMapIntensity: .89, roughnessMap: arm, roughness: 1 - .14 * wet,
      metalness: kind === 'iron' ? 1 : 0, metalnessMap: kind === 'iron' ? arm : null,
    })
    // Box/plane author metre UVs; only the scan transform changes scale.
    // The workshop's close-up patina therefore keeps its physical size.
    m.userData.repeat = 1
    m.userData.wet = wet
    m.userData.salt = kind === 'iron' || kind === 'timber' ? 0 : kind === 'marble' ? .2 : 1
    return m
  }) as MeshStandardMaterial
}
