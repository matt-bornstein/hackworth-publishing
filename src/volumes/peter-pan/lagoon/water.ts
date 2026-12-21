import * as T from 'three'
import { Water } from 'three/addons/objects/Water.js'
import type { Stage } from '../../../world/stage'
import { half, put, texture } from '../../../world/workshop'
import { stock } from '../materials'
import type { Visit } from '../story'
import { lagoonGround, seaLevel } from './soundings'

// x = displacement, yz = its derivatives in the XZ plane. The western
// rollers steepen on the submerged barrier; behind it only shorter waves
// survive. Use the same travelling field on foam, in the mirror, and on
// every porous surface touched by the water.
export const waves = /* glsl */`
uniform float time, squall, seaHeight;
vec3 wave(vec2 p, vec2 k, float rate, float amplitude) {
  float a = dot(p,k) - rate*time;
  return amplitude * vec3(sin(a), k*cos(a));
}
float reefBreak(vec2 p) {
  return 1. - smoothstep(1.2,5.2,abs(p.x + 19.3 + 1.45*sin(.4*p.y)));
}
// VIII:8: the first shiver precedes the travelling shadow. It crosses
// from the open sea to the trees, then loses its edge in the full gloom.
float cloudShade(vec2 p, float night) {
  float front = -15. + 30.*night + 1.43*sin(.97*p.y) - .57*p.y;
  float shadow = smoothstep(-1.8,1.8,front-p.x) * smoothstep(.08,.60,squall);
  return 1. - .74*shadow*(1.-smoothstep(.68,1.,night));
}
vec3 swell(vec2 p) {
  float outside = smoothstep(11.,24.,-p.x);
  vec3 w = wave(p,vec2(1.87,.64),2.13,.022)
         + wave(p,vec2(1.12,-3.38),2.87,.012)
         + wave(p,vec2(-5.35,2.39),3.43,.006)
         + wave(p,vec2(1.14,9.86),5.11,.002 + .006*squall);
  w *= (.78 + 1.3*outside + .66*squall);
  vec3 roller = wave(p,vec2(.986,.139),2.03,1.);
  w += roller * (.18*outside + .17*reefBreak(p));
  w += vec3(roller.x,2.*roller.yz) * roller.x * .14 * reefBreak(p);
  return w;
}`

const vertex = /* glsl */`
#include <common>
#include <shadowmap_pars_vertex>
#include <fog_pars_vertex>
${waves}
attribute float sounding;
uniform mat4 textureMatrix;
varying vec4 mirror;
varying vec3 surface;
varying vec2 gradient;
varying float depth;
void main() {
  vec4 worldPosition = modelMatrix*vec4(position,1.);
  mirror = textureMatrix*worldPosition;
  vec3 sea = swell(worldPosition.xz);
  worldPosition.y += sea.x;
  surface = worldPosition.xyz;
  gradient = sea.yz;
  depth = max(.0, surface.y - sounding);
  vec4 mvPosition = viewMatrix*worldPosition;
  vec3 transformedNormal = mat3(viewMatrix)*normalize(vec3(-sea.y,1.,-sea.z));
  gl_Position = projectionMatrix*mvPosition;
  #include <shadowmap_vertex>
  #include <fog_vertex>
}`

const fragment = /* glsl */`
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <fog_pars_fragment>
${waves}
uniform sampler2D normalSampler, mirrorSampler;
uniform vec3 sunDirection;
uniform float night, lunarPath;
varying vec4 mirror;
varying vec3 surface;
varying vec2 gradient;
varying float depth;

// Each occluder affects its own source. In particular, the tree mustn't
// cut off the highlights from the flower hanging beneath its branches.
float throughCanopy() {
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow sun = directionalLightShadows[0];
    return getShadow(directionalShadowMap[0], sun.shadowMapSize, sun.shadowIntensity,
      sun.shadowBias, sun.shadowRadius, vDirectionalShadowCoord[0]);
  #else
    return 1.;
  #endif
}
vec3 highlights(vec3 n, vec3 reflected) {
  vec3 light = vec3(0.);
  vec3 viewPoint = (viewMatrix*vec4(surface,1.)).xyz;
  #if defined(USE_SHADOWMAP) && NUM_SPOT_LIGHT_SHADOWS > 0
    IncidentLight lamp;
    getSpotLightInfo(spotLights[0], viewPoint, lamp);
    if (lamp.visible) {
      SpotLightShadow bloom = spotLightShadows[0];
      float open = getShadow(spotShadowMap[0], bloom.shadowMapSize, bloom.shadowIntensity,
        bloom.shadowBias, bloom.shadowRadius, vSpotLightCoord[0]);
      vec3 ray = transformDirectionByInverseViewMatrix(lamp.direction, viewMatrix);
      float spec = pow(saturate(dot(ray,reflected)),143.);
      light = lamp.color * open * (.22*spec + .012*saturate(dot(n,ray)));
    }
  #endif
  // Light from the pirates' hand lantern is specular. Submerged colonies
  // shine through from the opposite side of the interface.
  #if NUM_POINT_LIGHTS > 0
    IncidentLight point;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
      getPointLightInfo(pointLights[i],viewPoint,point);
      if (point.visible) {
        vec3 direction = transformDirectionByInverseViewMatrix(point.direction,viewMatrix);
        float glint = pow(saturate(dot(direction,reflected)),137.);
        light += point.color*(.16*glint + .006*saturate(-direction.y));
      }
    }
    #pragma unroll_loop_end
  #endif
  return light;
}
void main() {
  vec2 p = surface.xz;
  vec3 toEye = cameraPosition-surface;
  float reach = max(length(toEye),.001);
  vec3 v = toEye/reach;
  vec2 a = texture2D(normalSampler, p*.116 - time*vec2(.018,-.023)).xy-.5;
  vec2 b = texture2D(normalSampler, p.yx*.277 + time*vec2(.021,-.031)).xy-.5;
  vec2 c = texture2D(normalSampler, p*.633 - time*vec2(.038,.043)).xy-.5;
  vec2 slope = -gradient + (.518*a + .382*b + .261*c) * (.77 + .53*squall);
  vec3 n = normalize(vec3(slope.x,1.,slope.y));
  vec3 ray = reflect(-v,n);
  float open = throughCanopy()*cloudShade(p,night);
  vec2 uv = mirror.xy/mirror.w + (slope+.38*a) * (.014 + .147/(reach+1.));
  vec3 reflected = texture2D(mirrorSampler,clamp(uv,.001,.999)).rgb;

  // Fresnel at the air/water interface (n=1.333). The unscattered fraction
  // transmits the REAL submerged scenery, not a second painted floor.
  float fresnel = .02037 + .97963*pow(1.-saturate(dot(n,v)),5.);
  float path = depth / max(.31,v.y);
  float scatter = 1.-exp(-.518*path);
  float shoal = exp(-depth*.65);
  vec3 water = mix(vec3(.007,.108,.174),vec3(.042,.515,.439),shoal);
  water = mix(water,vec3(.004,.024,.056) + vec3(.002,.041,.034)*shoal,night);
  water *= (.36+.64*open) * (.93+.24*n.z);

  // A lace collar curls up the wet edge; patches break away on retreat.
  float lace = .5 + a.r + .93*b.g - .69*c.r;
  float swash = (1.-smoothstep(.014,.158,depth)) * smoothstep(.22,.75,lace+.21);
  float breaker = reefBreak(p)*smoothstep(.191,.438,surface.y-seaHeight+.17*lace);
  float foam = max(swash*.64,breaker*.89);
  vec3 white = mix(vec3(1.14,1.21,1.15),vec3(.17,.33,.45),night)*(.37+.63*open);
  float sun = saturate(dot(ray,sunDirection));
  vec3 glitter = vec3(0.);
  #if NUM_DIR_LIGHTS > 0
    glitter = directionalLights[0].color * open * (.075*pow(sun,36.) + 2.83*pow(sun,514.));
  #endif
  // "Pale rays of light tiptoed across the waters" (VIII:162). A gap
  // in the cloud travels left to right, revealing only the tilted facets.
  float shaft = p.x - lunarPath - .58*(p.y + 5.8);
  float silver = exp(-.38*shaft*shaft) * smoothstep(.012,.19,slope.y+.51*slope.x);
  glitter += vec3(.46,.74,1.02) * silver * open;
  float coverage = mix(fresnel + (1.-fresnel)*scatter,1.,foam);
  vec3 body = mix(mix(water*scatter, reflected, fresnel),white,foam);
  body += (glitter + highlights(n,ray)) * (1.-.81*foam);
  gl_FragColor = vec4(body / max(.02,coverage),coverage);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`

// Most vertices are devoted to the swimmers and the reef. The skirt extends
// all the way to the offing without covering it in centimetre-scale triangles.
function grid() {
  const geometry = new T.PlaneGeometry(2, 2, 464, 408)
  const p = geometry.attributes.position
  const y = new Float32Array(p.count)
  const width = (n: number) => Math.sign(n) * (17.8 * Math.abs(n) + 132 * Math.abs(n) ** 17)
  for (let i = 0; i < p.count; i++) {
    const x = width(p.getX(i)), z = -width(p.getY(i))
    p.setXY(i, x, -z)
    y[i] = lagoonGround(x, z)
  }
  geometry.setAttribute('sounding', new T.BufferAttribute(y, 1))
  return geometry
}

let chart: T.PlaneGeometry | undefined

export function tidewater(s: Stage, v: Visit) {
  const spray = texture('water', true)
  const field = {
    time: { value: 0 }, squall: { value: 0 }, seaHeight: { value: seaLevel(v, v.start) },
    night: { value: Number(s.late) }, lunarPath: { value: -320 }, sunDirection: { value: s.sun },
    normalSampler: { value: spray },
  }
  const sea = put(s.live, new Water(chart ??= grid(), {
    textureWidth: 1536, textureHeight: 1152, waterNormals: spray, fog: true,
  }), 0, field.seaHeight.value, 0)
  sea.name = 'Lagoon · flood over Marooners’ Rock'
  sea.rotation.x = -half
  sea.receiveShadow = true
  sea.renderOrder = 1
  const m = sea.material
  m.transparent = true
  m.vertexShader = vertex
  m.fragmentShader = fragment
  Object.assign(m.uniforms, field)
  s.reflections.add(m.uniforms.mirrorSampler.value)
  s.cleanup.push(() => spray.dispose())
  s.script!.details.push((t, line) => {
    const p = line - 10000*v.chapter
    sea.position.y = field.seaHeight.value = seaLevel(v, p)
    field.time.value = t
  })
  return { sea, field }
}

export type Field = ReturnType<typeof tidewater>['field']

/** Per-fragment capillary fringe and moving lens patterns on the ground.
 * Keep the photographic pigment, normal, AO, wetness and patina hooks. */
export function tidalStock(field: Omit<Field,'lunarPath'>, kind: 'slate' | 'reef' | 'sand', tile: number, wet = .14) {
  const mat = stock(kind, 0xffffff, tile, wet).clone()
  mat.vertexColors = true
  const compile = mat.onBeforeCompile.bind(mat), key = mat.customProgramCacheKey()
  mat.customProgramCacheKey = () => `tidal:${key}`
  mat.onBeforeCompile = (shader, renderer) => {
    compile(shader, renderer)
    Object.assign(shader.uniforms, field)
    shader.vertexShader = 'varying vec3 vWashPoint;\n' + shader.vertexShader.replace(
      '#include <project_vertex>', /* glsl */`
      #include <project_vertex>
      vec4 washLocal = vec4(transformed,1.);
      #ifdef USE_INSTANCING
        washLocal = instanceMatrix * washLocal;
      #endif
      vWashPoint = (modelMatrix * washLocal).xyz;`)
    shader.fragmentShader = waves + /* glsl */`
      varying vec3 vWashPoint;
      uniform vec3 sunDirection;
      uniform float night;
      uniform sampler2D normalSampler;
    ` + shader.fragmentShader.replace('#include <color_fragment>', /* glsl */`
      #include <color_fragment>
      float waterline = seaHeight + swell(vWashPoint.xz).x - vWashPoint.y;
      float soaked = smoothstep(-.21, -.035, waterline);
      float under = smoothstep(-.008,.11,waterline);
      vec2 p = vWashPoint.xz + sunDirection.xz * (.72*waterline);
      vec2 refractA = texture2D(normalSampler,p*.143 + time*vec2(.008,.014)).xy - .5;
      vec2 refractB = texture2D(normalSampler,p.yx*.223 + time*vec2(.027,-.01)).xy - .5;
      float lens = pow(saturate(1. - 4.3*abs(refractA.x + refractB.y + .37*refractB.x)),4.);
      diffuseColor.rgb *= (1. - .32*soaked) * mix(vec3(1.),vec3(.41,.87,.89),under);
      float cloud = cloudShade(vWashPoint.xz,night);
      diffuseColor.rgb *= mix(.38,1.,cloud) + lens * under * cloud * (1.64 - .78*night);
    `).replace('#include <normal_fragment_begin>', /* glsl */`
      roughnessFactor = mix(roughnessFactor,.098+.09*under,soaked*.87);
      #include <normal_fragment_begin>`)
  }
  return mat
}
