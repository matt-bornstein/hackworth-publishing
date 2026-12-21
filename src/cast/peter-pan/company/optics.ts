import { MeshPhysicalMaterial, type Material } from 'three'
import { ease } from '../../fitting/cut'
import type { PortraitFit } from '../../portrait'
import { plates, pores } from './plates'
import type { Fitting } from './studies'

type Shader = Parameters<Material['onBeforeCompile']>[0]

// Cloning for a new actor must retain both shader callbacks, but never
// capture another performer's pulse. Texture handles stay out of userData.
export class Surface extends MeshPhysicalMaterial {
  override copy(other: Material) {
    super.copy(other)
    this.onBeforeCompile = other.onBeforeCompile
    this.customProgramCacheKey = other.customProgramCacheKey
    return this
  }
}

function apply(part: PortraitFit['face'], program: string, patch: (shader: Shader) => void) {
  const old = part.material.onBeforeCompile
  const material = part.material = new Surface().copy(part.material)
  material.customProgramCacheKey = () => 'peter-pan:company:' + program
  // circulation, sea spray, tears, pupil radius in mm; then expression.
  material.userData.tide = { value: [0, 0, 0, 2.1] }
  material.userData.effort = { value: [0, 0] }
  material.onBeforeCompile = function (shader, renderer) {
    old.call(this, shader, renderer)
    shader.uniforms.ppTide = this.userData.tide
    shader.uniforms.ppEffort = this.userData.effort
    shader.fragmentShader = 'uniform vec4 ppTide;\nuniform vec2 ppEffort;\n' + shader.fragmentShader
    patch(shader)
  }
  return material
}

// Diffuse red transmits through thin cartilage before green and blue.
// Preserve attenuation, shadowing and specular response of the individual
// sources. Nothing illuminates the face when all the lights are extinguished.
const scattering = /* glsl */`
  #include <lights_physical_pars_fragment>
  float ppSkin, ppThin;
  vec3 ppMatte;
  void ppScatter(IncidentLight light, vec3 pos, vec3 n, vec3 v, vec3 coat,
     PhysicalMaterial surface, inout ReflectedLight outLight) {
    vec3 before = outLight.directDiffuse;
    RE_Direct_Physical(light, pos, n, v, coat, surface, outLight);
    float rim = 1. - saturate(dot(ppMatte,v));
    float direction = dot(ppMatte, light.direction);
    vec3 width = vec3(.32, .156, .081) * (.62 + .6 * ppThin + .4 * rim);
    vec3 lobe = max(vec3(0.), direction + width) / ((1.+width)*(1.+width));
    vec3 lambert = BRDF_Lambert(surface.diffuseContribution) * light.color;
    float back = pow2(saturate(-dot(v,light.direction))) * saturate(.24 - direction);
    outLight.directDiffuse = mix(outLight.directDiffuse, before + lobe * lambert,
      ppSkin * vec3(.41, .27, .19)) + ppThin * lambert * vec3(.247, .059, .017) * back;
  }
  #undef RE_Direct
  #define RE_Direct ppScatter

  float ppZone(vec2 where, vec2 extent) {
    vec2 q = where / extent;
    return exp(-dot(q,q));
  }
  // A metric heightfield anchored to the REST face; apply slopes via
  // derivatives of the displaced, speaking and blinking surface.
  vec3 ppRelief(vec2 slope, vec3 nonPerturbedNormal) {
    vec3 du = dFdx(-vViewPosition)*1000., dv = dFdy(-vViewPosition)*1000.;
    vec3 u = cross(dv, nonPerturbedNormal), v = cross(nonPerturbedNormal, du);
    float scale = dot(du,u);
    vec3 d = slope.x*u + slope.y*v;
    return d * sign(scale) * inversesqrt(max(1.e-12, max(scale*scale, 4.*dot(d,d))));
  }
`

const blush = /* glsl */`
  vec3 restHead = vPPHead;
  float ppX = abs(restHead.x);
  vec2 xy = restHead.xy;
  xy.x += sign(xy.x)*.58*smoothstep(35.,73.,ppX)*max(0.,-restHead.z-4.);
  vec2 q = xy + vec2(.217,-.35)*restHead.z;
  vec4 wash = texture2D(ppPigment, (xy + vec2(124.,136.)) / 248.) - .5;
  vec4 pores = texture2D(ppPores, q/24.);
  vec2 orbit = vec2(ppX - ppFeatures.x, xy.y);
  float cheek = ppZone(orbit - vec2(12.,-30.), vec2(25.,22.));
  float brow = ppZone(xy - vec2(0.,31.), vec2(58.,27.));
  float eye = ppZone(orbit + vec2(0.,6.), vec2(19.,14.));
  float nose = ppZone(xy + vec2(0.,34.), vec2(17.,18.));
  float lip = ppZone((xy-vec2(0.,ppFeatures.y)) / vec2(ppFeatures.z, 1.), vec2(23.,9.));
  float age = ppFeatures.w;
  ppSkin = 1. - step(.95,vColor.a);
  float ppHeadMask = ppSkin*smoothstep(-105.,-55.,restHead.z)*(1.-smoothstep(93.,120.,abs(xy.x))) *
    smoothstep(-133.,-109.,xy.y)*(1.-smoothstep(82.,109.,xy.y));
  float pinna = ppSkin * smoothstep(63.,85.,ppX) * ppZone(restHead.yz + vec2(28.,84.),vec2(33.,26.));
  float flow = ppTide.x * (.54*cheek + .22*nose + .11*brow + .19*eye);
  float blood = wash.b + flow + .156*lip + .087*eye + age*.06*nose;
  ppThin = saturate(pinna + ppHeadMask*(.47*eye+.8*lip+.44*nose));
  float giggle = saturate(ppEffort.x + .47*ppEffort.y);
  float skinCrease = (1.+giggle*cheek+ppEffort.y*brow)*ppHeadMask;
  float closeView = 1.-smoothstep(.47,2.7,length(fwidth(xy)));
  float textureWeight = ppHeadMask*(1.-.87*lip)*(1.-.59*eye);
  vec3 pigment = vec3(.12,-.73,-.51)*blood - vec3(.94,1.29,1.5)*wash.a;
  float drying = (.58+.37*age)*pores.b;
  diffuseColor.rgb *= exp(ppHeadMask*pigment + vec3(.05,-.21,-.17)*pinna -
    textureWeight*drying*vec3(.24,.33,.37));
  // The densest washes are the blue-black of Jukes's compass marks.
  float ink = ppInk * ppHeadMask * smoothstep(.32,.48,wash.a);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.025,.043,.049), ink*.84);
  vec2 slope = wash.rg*skinCrease*(.63+.44*age);
  vec2 small = (pores.rg-.5) * textureWeight * (.65+.56*age+.32*nose);
  vec2 pad = vec2(dot(dFdx(xy),slope)+dot(dFdx(q),small),dot(dFdy(xy),slope)+dot(dFdy(q),small));
  float trench = orbit.y + 8.7 - .01*pow2(orbit.x-2.);
  float crease = ppHeadMask*(.09+.13*age+.16*giggle)*ppZone(vec2(orbit.x,trench), vec2(16.,1.2));
  pad += closeView * vec2(dFdx(crease),dFdy(crease));
  vec3 relief = ppRelief(pad, nonPerturbedNormal);
  normal = normalize(normal+relief);
  ppMatte = normalize(mix(nonPerturbedNormal,normal,.28));
  float run = ppZone(vec2(orbit.x+7.9+.136*(orbit.y+9.)+.36*sin(orbit.y*.47), orbit.y+13.),
    vec2(1.1,11.6))*smoothstep(.58,.98,ppTide.z);
  float moisture = run + smoothstep(.25,.91,pores.a)*ppTide.y;
  float oil = .58*nose + .23*brow + .15*cheek;
  float film = ppSkin * saturate(.14*ppTide.y + ppHeadMask*(.11*oil + moisture + .56*lip + (.24+.41*ppTide.z)*eye));
  vec3 drop = ppRelief(.2*vec2(dFdx(moisture), dFdy(moisture)), nonPerturbedNormal);
  clearcoatNormal = normalize(nonPerturbedNormal + .31*relief - ppHeadMask*drop);
  roughnessFactor = clamp(roughnessFactor + .057*drying*ppHeadMask - .11*ppHeadMask*oil - .16*film, .19, 1.);
  #include <lights_physical_fragment>
  material.clearcoatF0 = vec3(.0204);
  material.clearcoat = film;
  material.clearcoatRoughness = clamp(.31-.22*film+geometryRoughness, .12, .64);
`

// The iris rotates with its real globe. The eyelid's shadow is measured in
// the unrotated socket frame. A convex anterior surface refracts rays into
// the stroma; glints come solely from the current lights and reflection probe.
const ocular = /* glsl */`
  vec2 centreUV = vec2(vMapUv.x < .5 ? .25 : .75, .5);
  vec2 chartSize = vec2(76.,38.);
  vec2 localEye = (vMapUv - centreUV)*chartSize;
  float rEye = length(localEye);
  float window = 1. - smoothstep(5.1,6.7,rEye);
  float zEye = sqrt(max(.01,7.8*7.8 - dot(localEye,localEye)));
  vec3 cornea = normalize(vec3(localEye,zEye));
  vec3 incoming = transpose(vPPLens) * -normalize(vViewPosition);
  vec3 bent = refract(incoming, cornea, 1./1.376);
  vec2 inEye = localEye + window*bent.xy * (max(0.,zEye-4.89)/max(.49,-bent.z));
  float radius = length(inEye);
  float movable = saturate(radius/ppTide.w)*saturate((6.1-radius)/(6.1-ppTide.w));
  inEye += movable*(2.1-ppTide.w)*inEye/max(.0001,radius);
  vec3 iris = texture2D(map, centreUV + inEye/chartSize).rgb;
  float lid = smoothstep(-3.,4.4,vPPSocket.y+.013*pow2(vPPSocket.x-1.3));
  float corner = smoothstep(6.,11.,-vPPSocket.x);
  iris *= (1.-.4*lid-.12*corner) * (1.-vec3(.04,.26,.21)*(.38+corner)*ppTide.x*(1.-window));
  diffuseColor.rgb *= mix(iris,vec3(.19,.2,.21),(.009+.031*ppTide.z));
`

export function enamel(f: PortraitFit, fitting: Fitting) {
  const { eyes, face, p } = f, { study } = fitting.sitter
  const dyes = plates(fitting, f), relief = pores()
  const middle = p.eyeL.clone().lerp(p.eyeR, .5)
  const features = [(p.eyeL.x - middle.x) * 1000, (p.lips.y - middle.y) * 1000,
    1 + .01 * study.mouth[0], ease(16, 60, study.pigment[2])]
  const ink = Number(fitting.who === 'bill')
  const skin = apply(face, 'cheeks', shader => {
    shader.uniforms.ppMid = { value: middle }
    shader.uniforms.ppPigment = { value: dyes.face }
    shader.uniforms.ppPores = { value: relief }
    shader.uniforms.ppFeatures = { value: features }
    shader.uniforms.ppInk = { value: ink }
    shader.vertexShader = 'varying vec3 vPPHead;\nuniform vec3 ppMid;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vPPHead = (position-ppMid)*1000.;`)
    shader.fragmentShader = `varying vec3 vPPHead;\nuniform vec4 ppFeatures;\nuniform float ppInk;
      uniform sampler2D ppPigment, ppPores;\n` + shader.fragmentShader
      .replace('#include <lights_physical_pars_fragment>', scattering)
      .replace('#include <lights_physical_fragment>', blush)
  })
  skin.clearcoat = .1
  skin.addEventListener('dispose', () => { dyes.face.dispose(); relief.dispose() })
  const { position, uv } = eyes.geometry.attributes
  const k = fitting.sitter.frame[8] * (fitting.sitter.young ? 1.056 : 1)
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), pivot = x > 0 ? p.eyeL : p.eyeR
    uv.setXY(i, (x > 0 ? .75 : .25) + (x - pivot.x) / (.076 * k), .5 + (position.getY(i) - pivot.y) / (.038 * k))
  }
  eyes.material.map?.dispose()
  eyes.material.map = dyes.eye
  const joint = f.ids.head, left = p.eyeL, right = p.eyeR
  const lens = apply(eyes, 'lens', shader => {
    shader.uniforms.ppHeadJoint = { value: joint }
    shader.uniforms.ppLeft = { value: left }
    shader.uniforms.ppRight = { value: right }
    const varies = 'varying mat3 vPPLens;\nvarying vec2 vPPSocket;\n'
    shader.vertexShader = varies + 'uniform float ppHeadJoint;\nuniform vec3 ppLeft, ppRight;\n' +
      shader.vertexShader.replace('#include <skinnormal_vertex>', /* glsl */`
        #include <skinnormal_vertex>
        mat3 turnEye = mat3(skinMatrix);
        mat3 frameEye = normalMatrix * turnEye;
        vPPLens = mat3(normalize(frameEye[0]),normalize(frameEye[1]),normalize(frameEye[2]));
        mat3 skullEye = mat3(bindMatrixInverse * getBoneMatrix(ppHeadJoint) * bindMatrix);
        vec3 centreEye = position.x > 0. ? ppLeft : ppRight;
        vPPSocket = (transpose(skullEye)*turnEye*(position-centreEye)).xy*vec2(sign(position.x),1.)*1000.;
      `)
    shader.fragmentShader = varies + shader.fragmentShader
      .replace('#include <map_fragment>', ocular)
      .replace('#include <lights_physical_fragment>', /* glsl */`
        normal = normalize(mix(normal,vPPLens*normalize(vec3(-.043*localEye,1.)),.87*window));
        clearcoatNormal = normalize(mix(clearcoatNormal,vPPLens*cornea,window));
        #include <lights_physical_fragment>
        material.clearcoatF0 = vec3(.0204);
        material.clearcoat = (.82+.17*ppTide.z)*(1.-.32*lid);
        float footprint = min(.75,length(fwidth(clearcoatNormal)));
        material.clearcoatRoughness = sqrt(.014+.3*footprint+.007*(1.-window));
      `)
  })
  lens.clearcoat = .83
  lens.roughness = .38
  lens.specularIntensity = .21
  lens.name = `${fitting.sitter.name} · cornea`
}
