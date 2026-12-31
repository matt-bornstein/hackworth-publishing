import * as T from 'three'
import { Water } from 'three/addons/objects/Water.js'
import type { Stage } from './stage'
import { half, put, texture } from './workshop'

// The mirror camera uses the undisturbed water plane; the reflected image
// is broken up by three long waves and two independent scales of capillary
// ripples. Their normals are analytic, so small swells catch the sun at range.
const waves = /* glsl */`
uniform float time;
uniform float enclosed;
uniform mat4 textureMatrix;
varying vec4 projected;
varying vec3 world;
varying vec2 slope;
#include <common>
#include <shadowmap_pars_vertex>
#include <fog_pars_vertex>

void swell(vec2 direction, float frequency, float strength, float speed, inout vec3 v) {
  float phase = frequency*dot(direction, v.xz) + speed*time;
  v.y += strength * sin(phase);
  slope += strength * frequency * cos(phase) * direction;
}
void main() {
  vec4 pos = modelMatrix * vec4(position, 1.);
  projected = textureMatrix * pos;
  world = pos.xyz;
  float scale = mix(1., .16, enclosed);
  slope = vec2(0.);
  swell(vec2(.37,.928),1.7,.039*scale,1.62,world);
  swell(vec2(-.60,.8),3.18,.018*scale,1.97,world);
  swell(vec2(.13,-.992),5.28,.009*scale,2.16,world);
  vec4 worldPosition = vec4(world, 1.);
  vec4 mvPosition = viewMatrix * worldPosition;
  vec3 transformedNormal = mat3(viewMatrix) * normalize(vec3(-slope.x, 1., -slope.y));
  gl_Position = projectionMatrix * mvPosition;
  #include <shadowmap_vertex>
  #include <fog_vertex>
}`

const reflection = /* glsl */`
uniform sampler2D normalSampler, mirrorSampler, mosaic;
uniform vec3 sunDirection, sunColor, waterColor;
uniform vec2 beacon;
uniform float time, enclosed, moonlit, green, alpha;
varying vec4 projected;
varying vec3 world;
varying vec2 slope;
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <fog_pars_fragment>

// A pier blocks sunlight, not the light of its own lantern. Sample the two
// shadow maps independently; the reflected scene is already shaded.
float sunlight() {
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow s = directionalLightShadows[0];
    return getShadow(directionalShadowMap[0], s.shadowMapSize, s.shadowIntensity,
      s.shadowBias, s.shadowRadius, vDirectionalShadowCoord[0]);
  #else
    return 1.;
  #endif
}

vec3 lampLight(vec3 n, vec3 v) {
  #if defined(USE_SHADOWMAP) && NUM_SPOT_LIGHT_SHADOWS > 0
    IncidentLight lamp;
    getSpotLightInfo(spotLights[0], (viewMatrix * vec4(world,1.)).xyz, lamp);
    if (lamp.visible) {
      SpotLightShadow s = spotLightShadows[0];
      float visible = getShadow(spotShadowMap[0], s.shadowMapSize, s.shadowIntensity,
        s.shadowBias, s.shadowRadius, vSpotLightCoord[0]);
      vec3 direction = transformDirectionByInverseViewMatrix(lamp.direction, viewMatrix);
      float glint = pow(max(dot(reflect(-v,n),direction),0.),112.);
      return visible * lamp.color * (.18*glint + .15*waterColor*max(dot(n,direction),0.));
    }
  #endif
  return vec3(0.);
}

void main() {
  vec2 at = world.xz;
  vec3 eye = cameraPosition - world;
  float range = max(.01,length(eye));
  vec3 v = eye/range;
  vec2 a = texture2D(normalSampler, at*.086 + time*vec2(.021,.009)).xy-.5;
  vec2 b = texture2D(normalSampler, at.yx*.227 - time*vec2(-.035,.028)).xy-.5;
  vec2 c = texture2D(normalSampler, at*.438 + time*vec2(-.034,.054)).xy-.5;
  vec2 ripple = -slope + (a*.623+b*.413+c*.241) * (1.-enclosed*.21);
  vec3 n = normalize(vec3(ripple.x, 1., ripple.y));
  vec2 refUV = projected.xy / projected.w;
  refUV += (ripple + .4*a) * (.014 + .19 / (range+1.)) * (1.-enclosed*.45);
  vec3 reflected = texture2D(mirrorSampler,clamp(refUV,.001,.999)).rgb;
  float fresnel = .118 + .877 * pow(1.-clamp(dot(n,v),0.,1.),4.);
  float sun = max(dot(reflect(-v,n),sunDirection),0.);
  float direct = sunlight();
  vec3 image = waterColor * (.81 + .12*n.z) * mix(.44,1.,direct);
  if (enclosed > .5) {
    // Rippled refraction across the floor of the marble swimming pool.
    vec2 tileUV = (at - .4*v.xz/max(v.y,.13) + ripple*.19)*.47;
    vec3 tile = texture2D(mosaic,tileUV).rgb;
    float caustic = pow(1.-min(1.,abs(a.x + b.y + .29*c.y)*4.),6.);
    float lip = smoothstep(0.,.47,min(5.48-abs(at.x), 3.08-abs(at.y)));
    image *= (tile * 2.43 + .645) * (.54 + .57*lip + .57*caustic*direct);
  }
  image = mix(image,reflected,fresnel);
  image += direct * sunColor * (.24*pow(sun,30.) + (6.7-moonlit*3.)*pow(sun,495.));
  image += lampLight(n,v);
  if (green > .5) {
    vec3 toLamp = vec3(beacon.x-world.x,2.2,beacon.y-world.z);
    float falloff = 1.0 / (1.0 + .0012*dot(toLamp,toLamp));
    float glimmer = max(dot(reflect(-v,n),normalize(toLamp)),0.);
    image += vec3(.012,.95,.37) * falloff * (1.3*pow(glimmer,823.)+.1*pow(glimmer,156.));
  }
  #ifdef SHALLOW_WATER
    // Reveal the actual bed through the pond, retaining grazing reflections.
    gl_FragColor = vec4(image,mix(alpha,1.,fresnel));
  #else
    // The flight over the sea inserts its foam and lantern light here.
    gl_FragColor = vec4(image,1.);
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`

function waterGrid(w: number, d: number, pool: boolean) {
  if (pool) return new T.PlaneGeometry(w,d,92,58)
  const grid = new T.PlaneGeometry(w,d,222,133)
  const p = grid.attributes.position
  // Cluster the vertices close to the shore where crests are most visible.
  for (let i=0;i<p.count;i++) {
    const u = p.getX(i)/w*2, v = p.getY(i)/d+.5
    p.setX(i, (.146*u+.854*u**3)*w*.5)
    p.setY(i, (.143*v+.857*v**3-.5)*d)
  }
  return grid
}

export function water(stage: Stage, x: number, y: number, z: number, w: number, d: number, pool = false) {
  const normal = texture('water', true)
  const tile = pool ? texture('tile') : normal
  const mirror = new Water(waterGrid(w, d, pool), {
    textureWidth: 1280, textureHeight: 1024,
    waterNormals: normal, waterColor: pool ? 0x208994 : stage.late ? 0x081b30 : 0x254e5a,
    sunColor: stage.late ? 0x7589c8 : 0xffd8a2, fog: true,
  })
  mirror.name = pool ? 'Pool mosaic and caustics' : 'Long water'
  mirror.receiveShadow = true
  put(stage.live, mirror, x, y, z).rotation.x = -half
  const m = mirror.material
  m.vertexShader = waves
  m.fragmentShader = reflection
  Object.assign(m.uniforms, {
    enclosed: { value: pool ? 1 : 0 },
    mosaic: { value: tile },
    moonlit: { value: Number(stage.late) },
    sunDirection: { value: stage.sun },
    green: { value: Number(y === -.44 && stage.id !== 'coast' && stage.id !== 'cody') },
    beacon: { value: new T.Vector2(-3.5,z+45) },
  })
  stage.ticks.push(t => { m.uniforms.time.value = t })

  stage.reflections.add(m.uniforms.mirrorSampler.value)
  stage.cleanup.push(() => {
    normal.dispose()
    if (pool) tile.dispose()
  })
  return mirror
}
