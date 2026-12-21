import * as T from 'three'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'

type Fixture = T.PointLight | T.SpotLight

// Three's PCF targets are comparison textures, not packed RGBA. The
// distance on a cube face is measured along its axis, NOT along the ray.
// Leave the unshadowed volume inside the near planes to the modeled wick.
const cube = /* glsl */`
uniform samplerCubeShadow lampMap;
float visibility(vec3 fromLamp, float r) {
  vec3 a = abs(fromLamp);
  float z = max(a.x,max(a.y,a.z));
  if (z <= lampClip.x || z > lampClip.y) return 0.;
  float reference = lampClip.z + lampClip.w/z;
  float clear = smoothstep(1.73*lampClip.x,1.73*lampClip.x+.095,r);
  return clear * texture(lampMap,vec4(fromLamp,reference));
}`

const cone = /* glsl */`
uniform sampler2DShadow lampMap;
uniform mat4 intoLamp;
uniform vec3 axis;
uniform vec2 penumbra;
float visibility(vec3 fromLamp, float r) {
  vec4 q = intoLamp * vec4(lampPosition + fromLamp,1.);
  if (q.w <= 0.) return 0.;
  vec3 st = q.xyz/q.w;
  if (any(lessThan(st,vec3(0.))) || any(greaterThan(st,vec3(1.)))) return 0.;
  float lit = smoothstep(penumbra.x,penumbra.y,dot(axis,fromLamp)/r);
  return lit * texture(lampMap,vec3(st.xy,st.z+lampBias));
}`

const lamp = /* glsl */`
uniform vec3 lampPosition, lampFlux;
uniform vec4 lampClip;
uniform float lampBias, airTime;
uniform vec2 medium;

// Same smooth finite range as the surfaces receiving the light.
float windowAt(float r2) {
  float x = r2 / (lampClip.y*lampClip.y);
  float w = max(0.,1.-x*x);
  return w*w;
}

// Normalized Henyey-Greenstein phase function; strongest looking toward
// the incoming light. g is smaller for the finer aerosol in the vaults.
float phaseAt(float cosine, float g) {
  float d = 1.+g*g-2.*g*clamp(cosine,-1.,1.);
  return .07957747*(1.-g*g)*inversesqrt(d)/d;
}`

const lantern = /* glsl */`
uniform sampler3D currents;

// A slowly moving field in world metres, with a narrower, rising current
// above the fuel. No screen-space noise moving with the reader's head.
float density(vec3 offset) {
  vec3 drift = (lampPosition+offset)*vec3(.092,.124,.087) - airTime*vec3(.002,.005,-.001);
  float billow = textureLod(currents,drift,0.).r;
  float base = medium.x*(.57+.86*billow);
  if (offset.y < .06 || offset.y > 1.54 || medium.y == 0.) return base;
  float rise = smoothstep(.06,.37,offset.y)*(1.-smoothstep(.45,1.54,offset.y));
  vec2 core = (offset.xz + (billow-.5)*vec2(.31,-.19))/(.14+.17*offset.y);
  float turbulence = textureLod(currents,drift*3.1-vec3(0.,airTime*.053,0.),0.).r;
  return base + medium.y*rise*exp(-dot(core,core))*(.3+1.4*turbulence);
}

// Intersect both the camera depth and the lamp's sphere. Equiangular
// quadrature concentrates samples by the wick where 1/r^2 changes quickly.
// A finite core keeps the transform well-conditioned even looking straight
// into the lamp; the Jacobian restores the actual inverse-square falloff.
vec3 pool(vec3 eye, vec3 ray, float endOfRay, float jitter) {
  vec3 toLamp = lampPosition-eye;
  float along = dot(toLamp,ray);
  vec3 foot = along*ray-toLamp;
  float b2 = dot(foot,foot);
  float span = sqrt(max(0.,lampClip.y*lampClip.y-b2));
  float begin = max(0.,along-span);
  float end = min(endOfRay,along+span);
  if (end <= begin || dot(lampFlux,lampFlux) == 0.) return vec3(0.);
  float width = sqrt(b2+max(.0225,lampClip.x*lampClip.x));
  float first = atan((begin-along)/width);
  const int taps = 20;
  float stride = (atan((end-along)/width)-first)/float(taps);
  float integral = 0.;
  for (int i = 0; i < taps; ++i) {
    float u = width*tan(first+(float(i)+jitter)*stride);
    vec3 offset = foot+ray*u;
    float r2 = max(dot(offset,offset),1e-7);
    float r = sqrt(r2);
    float lit = visibility(offset,r);
    if (lit <= 0.) continue;
    float ds = stride*(width*width+u*u)/width;
    float flux = lit * windowAt(r2) / max(.01,r2);
    float transmittance = exp(-medium.x*(along+u+r));
    integral += ds * flux * phaseAt(-u/r,.38) * density(offset) * transmittance;
  }
  return lampFlux * integral;
}`

// Only above ground. Follow the actual shadow window through openings;
// samples outside the map are not evidence of a clear path to the sun.
const sunlight = /* glsl */`
uniform mat4 intoSun;
uniform sampler2DShadow sunMap;
uniform vec3 daylight, towardSun;
uniform float sunBias, sunReach;
vec3 shaft(vec3 eye, vec3 ray, float endOfRay, float jitter) {
  float reach = min(sunReach,endOfRay);
  vec3 start = (intoSun*vec4(eye,1.)).xyz;
  vec3 travel = (intoSun*vec4(ray*reach,0.)).xyz;
  float light = 0.;
  const int taps = 16;
  for (int i = 0; i < taps; ++i) {
    vec3 st = start + travel*((float(i)+jitter)/float(taps));
    if (all(greaterThan(st,vec3(0.))) && all(lessThan(st,vec3(1.)))) {
      light += texture(sunMap,vec3(st.xy,st.z+sunBias));
    }
  }
  return daylight * phaseAt(dot(ray,towardSun),.49) *
    (1.-exp(-medium.x*reach)) * (light/float(taps));
}`

const response = /* glsl */`
uniform mat4 fromClip, fromEye;
vec3 expose(vec3 hdr, vec2 uv) {
  // This pass draws an orthographic quad; use the observer's true signed
  // perspective transform, not the post camera or a linear depth fraction.
  float depth = texture2D(depths,uv).x;
  vec4 view = fromClip * vec4(uv*2.-1.,depth*2.-1.,1.);
  vec3 path = mat3(fromEye)*view.xyz/view.w;
  float reach = length(path);
  vec3 ray = path/max(.0001,reach);
  vec3 eye = fromEye[3].xyz;
  float jitter = fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  hdr *= exp(-medium.x*min(reach,16.));
  hdr += pool(eye,ray,reach,jitter);
  #ifdef ABOVE_GROUND
    hdr += shaft(eye,ray,reach,jitter);
  #endif

  // Restrained optical spread from *visible* highlights. Preserve the
  // toe in unlit stone and soften very hot, saturated fuel before ACES.
  hdr += .048*texture2D(bloom,uv).rgb + vec3(.034,.022,.016)*texture2D(halation,uv).rgb;
  float y = lightness(hdr);
  hdr = mix(vec3(y),hdr,.79+.21*smoothstep(.005,.13,y));
  #ifndef ABOVE_GROUND
    // The local probe sees a roof, not the brighter fallback sky. Give
    // dark cloth and wet stone more of the film's toe. This monotone
    // curve leaves zero black and adds under 2% at skin midtones (Y=.13).
    float toe = y/.015;
    hdr *= 1.+1.44/(1.+toe*toe);
  #endif
  float peak = max(hdr.r,max(hdr.g,hdr.b));
  float excess = max(0.,peak-.82);
  return hdr * min(1.,(.82+excess/(1.+excess*.14))/max(.0001,peak));
}`

function currents() {
  const n = 32, rng = random(1846)
  const data = Uint8Array.from({ length:n**3 }, () => rng()*256)
  const field = new T.Data3DTexture(data,n,n,n)
  field.format = T.RedFormat
  field.wrapS = field.wrapT = field.wrapR = T.RepeatWrapping
  field.minFilter = field.magFilter = T.LinearFilter
  field.needsUpdate = true
  return field
}

// Shadow maps are allocated inside renderer.render, not at the cut.
// Suppress scattering rather than sample a stale or non-comparison map.
function depth(light: Fixture | T.DirectionalLight) {
  const map = light.shadow.map?.depthTexture
  if (!light.castShadow || map?.compareFunction !== T.LessEqualCompare) return null
  for (let o: T.Object3D | null = light; o; o = o.parent) if (!o.visible) return null
  return map
}

export function scatter(s: Stage, key: Fixture, sun: T.DirectionalLight, underground: boolean) {
  const spot = key instanceof T.SpotLight
  const u = {
    airTime: { value:0 }, medium: { value:new T.Vector2() },
    lampPosition: { value:new T.Vector3() }, lampFlux: { value:new T.Color(0) },
    lampMap: { value:null as T.DepthTexture | null }, lampClip: { value:new T.Vector4() },
    lampBias: { value:key.shadow.bias }, intoLamp: { value:key.shadow.matrix },
    penumbra: { value:new T.Vector2() }, axis: { value:new T.Vector3() },
  }
  function bindLamp() {
    const { camera, bias } = key.shadow
    const projection = camera.projectionMatrix.elements
    u.lampMap.value = depth(key)
    u.lampFlux.value.copy(key.color).multiplyScalar(u.lampMap.value ? key.intensity : 0)
    u.lampPosition.value.setFromMatrixPosition(key.matrixWorld)
    // OpenGL view-space -Z, then NDC [-1,1] to depth [0,1].
    u.lampClip.value.set(camera.near,camera.far,.5-.5*projection[10]+bias,.5*projection[14])
    if (spot) {
      u.lampBias.value = bias
      u.axis.value.setFromMatrixPosition(key.target.matrixWorld).sub(u.lampPosition.value).normalize()
      u.penumbra.value.set(Math.cos(key.angle),Math.cos(key.angle*(1-key.penumbra)))
    }
  }
  const stock = {
    ...u, fromEye: { value:new T.Matrix4() }, fromClip: { value:new T.Matrix4() },
    currents: { value:null as T.Data3DTexture | null },
    sunMap: { value:null as T.DepthTexture | null }, intoSun: { value:sun.shadow.matrix },
    sunBias: { value:sun.shadow.bias }, towardSun: { value:s.sun }, daylight: { value:new T.Color() },
    sunReach: { value:sun.shadow.camera.right*.95 },
  }
  const fixture = lamp + (spot ? cone : cube)
  s.film = {
    fragment: fixture + lantern + (underground ? '' : '\n#define ABOVE_GROUND\n'+sunlight) + response,
    uniforms: stock,
    update(camera) {
      bindLamp()
      stock.fromEye.value.copy(camera.matrixWorld)
      stock.fromClip.value.copy(camera.projectionMatrixInverse)
      stock.currents.value ??= currents()
      if (!underground) {
        stock.sunMap.value = depth(sun)
        stock.daylight.value.copy(sun.color).multiplyScalar(stock.sunMap.value ? sun.intensity : 0)
      }
    },
  }
  s.cleanup.push(() => stock.currents.value?.dispose())
  return { fixture, uniforms:u, bindLamp }
}
