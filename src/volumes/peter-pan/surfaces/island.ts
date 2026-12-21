import { MeshStandardMaterial, ShaderChunk, type WebGLProgramParametersWithUniforms } from 'three'

// Use the rest position for the cut and the weather. A sliding dinghy,
// a turning spindle and a swaying bough must take their grain with them.
const vertex = /* glsl */`
  #include <uv_vertex>
  mat3 panAxes = mat3(modelMatrix);
  vec3 panSeed = vec3(0.);
  #ifdef USE_INSTANCING
    panAxes *= mat3(instanceMatrix);
    panSeed = fract(float(gl_InstanceID) * vec3(.754878, .569840, .438581));
    vMapUv += panSeed.xy;
  #endif
  vPanPoint = position * vec3(length(panAxes[0]), length(panAxes[1]), length(panAxes[2])) + 8. * panSeed;
`

const field = /* glsl */`
  varying vec3 vPanPoint;
  uniform vec4 panFinish;
  uniform float stockWet;

  vec2 panOffset(vec2 tile) {
    vec3 h = fract(tile.xyx * vec3(.1031, .1030, .0973));
    h += dot(h, h.yzx + 33.33);
    return fract((h.xx + h.yz) * h.zy);
  }

  float panWash(vec2 p) {
    vec2 k = floor(p), f = fract(p);
    f *= f * (3. - 2. * f);
    return mix(mix(panOffset(k).x, panOffset(k + vec2(1.,0.)).x, f.x),
               mix(panOffset(k + vec2(0.,1.)).x, panOffset(k + 1.).x, f.x), f.y);
  }

  vec3 panCuts(sampler2D plate, vec3 w, vec2 a, vec2 b, vec2 c, vec2 dx, vec2 dy) {
    return w.x * textureGrad(plate, a, dx, dy).rgb
         + w.y * textureGrad(plate, b, dx, dy).rgb
         + w.z * textureGrad(plate, c, dx, dy).rgb;
  }
`

const pigment = /* glsl */`
  vec2 panBed = vPanPoint.xz + vec2(.43, -.73) * vPanPoint.y;
  vec2 panRise = vPanPoint.xy + vec2(-.64, .37) * vPanPoint.z;
  float panPool = panWash(.77 * panBed + 13.6);
  float panRun = panWash(3.1 * panRise + panPool);
  vec3 panBody, panGrain;
  vec2 panArm;
  vec2 panDx = dFdx(vMapUv), panDy = dFdy(vMapUv);
  if (panFinish.x > 0.) {
    // The lattice, unlike the grain, is continuous in 3D across wrapped UVs.
    // Translate cuts without turning the fibres. Gradients taken before the
    // shifts keep the same mip and tangent frame on both sides of a join.
    // Equal area on a floor, end grain and either wall.
    vec2 grid = panFinish.x * (vPanPoint.xy - vPanPoint.yz)
              + .41 * vec2(panPool, panRun);
    vec2 cell = floor(grid), part = fract(grid);
    float top = step(1., part.x + part.y);
    vec2 d = abs(part - top);
    vec3 w = vec3(1. - d.x - d.y, d);
    w *= w * w;
    w /= dot(w, vec3(1.));
    vec2 a = vMapUv + panOffset(cell + top);
    vec2 b = vMapUv + panOffset(cell + vec2(1. - top, top));
    vec2 c = vMapUv + panOffset(cell + vec2(top, 1. - top));
    panBody = panCuts(map, w, a, b, c, panDx, panDy);
    panGrain = 2. * panCuts(normalMap, w, a, b, c, panDx, panDy) - 1.;
    panArm = panCuts(roughnessMap, w, a, b, c, panDx, panDy).rg;
    // Overlapping cuts otherwise wash out just where two knots or pebbles meet.
    float contrast = inversesqrt(dot(w, w));
    vec3 mean = textureLod(map, vec2(.5), 12.).rgb;
    panBody = mean + (panBody - mean) * contrast;
    panGrain.xy *= contrast;
    panBody *= 1. + .27 * (panPool - .5) + .12 * (panRun - .5);
  } else {
    panBody = textureGrad(map, vMapUv, panDx, panDy).rgb;
    panGrain = 2. * textureGrad(normalMap, vMapUv, panDx, panDy).rgb - 1.;
    panArm = textureGrad(roughnessMap, vMapUv, panDx, panDy).rg;
  }

  // forest/soil blends the path, verge and snow just before panWater.
  // Porous ground darkens first. A smooth meniscus forms in hollows
  // before it reaches the ridges. A receding tide leaves a matt salt rim;
  // wet sailcloth, in contrast, never takes on the gloss of wet slate.
  float panWater = .53 * panPool + .35 * panRun + .43 * (1. - panArm.r) - .12 * (panArm.g - .7);
  float panSoak = stockWet * (.28 + .72 * smoothstep(.16, .61, panWater));
  float panFilm = stockWet * panFinish.z * smoothstep(.34, .68, panWater);
  float panSalt = stockWet * panFinish.w * (1. - smoothstep(.0, .048, abs(panWater - .32)))
                * smoothstep(.36, .72, panRun + .4 * (1. - panArm.r));
  panBody *= 1. - panSoak * panFinish.y;
  diffuseColor.rgb *= mix(clamp(panBody, .002, .98), vec3(.74,.72,.63), panSalt * .38);
`

// One isolated standard-material program for all eight finishes, including
// vertex-tinted clones. Reuse the packed sample in Three's indirect lighting
// and specular occlusion; no special light, environment or screen pass.
export class IslandStock extends MeshStandardMaterial {
  override customProgramCacheKey() { return 'peter-pan:island-stock' }

  override onBeforeCompile(shader: WebGLProgramParametersWithUniforms) {
    shader.uniforms.panFinish = { value: this.userData.finish }
    shader.uniforms.stockWet = { value: this.userData.wet }
    shader.vertexShader = 'varying vec3 vPanPoint;\n' + shader.vertexShader.replace('#include <uv_vertex>', vertex)
    shader.fragmentShader = field + shader.fragmentShader
      .replace('#include <map_fragment>', pigment)
      .replace('#include <roughnessmap_fragment>', `
        float roughnessFactor = mix(roughness * panArm.g, .077 + .11 * panArm.g, panFilm);
        roughnessFactor = mix(roughnessFactor, .93, panSalt);
      `)
      .replace('#include <normal_fragment_maps>', `
        panGrain.xy *= normalScale * (1. - .64 * panFilm);
        normal = normalize(tbn * vec3(panGrain.xy, max(.12, panGrain.z)));
      `)
      .replace('#include <aomap_fragment>', ShaderChunk.aomap_fragment.replace('texture2D( aoMap, vAoMapUv ).r', 'panArm.r'))
  }
}
