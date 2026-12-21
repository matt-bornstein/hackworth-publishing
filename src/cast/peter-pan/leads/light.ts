import { MeshPhysicalMaterial, type BufferGeometry, type Material, type SkinnedMesh } from 'three'
import { clamp, ease } from '../../fitting/cut'
import type { Actor } from '../../index'
import type { PortraitFit } from '../../portrait'
import { waterline } from './expression'
import { complexion, irises, pores } from './plates'
import { child, scale, type LeadState, type Sitting } from './studies'

type Shader = Parameters<Material['onBeforeCompile']>[0]
type Patch = (shader: Shader) => void

// `makeActor` gives each player a clone of Face. Three deliberately
// doesn't copy custom callbacks: keep the (immutable) plate closure on
// that clone, but look up its live uniforms via `this` at compile time.
class Surface extends MeshPhysicalMaterial {
  override copy(source: Material) {
    super.copy(source)
    this.onBeforeCompile = source.onBeforeCompile
    this.customProgramCacheKey = source.customProgramCacheKey
    return this
  }
}

function coat(mesh: PortraitFit['face'], name: string, paint: () => Patch) {
  const before = mesh.material.onBeforeCompile, key = mesh.material.customProgramCacheKey()
  const m = mesh.material = new Surface().copy(mesh.material)
  m.name = `Barrie · ${name}`
  m.userData.pulse = { value: [0, 0, 0, 0] }
  m.userData.expression = { value: [0, 0] }
  if (name === 'cornea') m.userData.pupil = { value: 2.2 }
  const patch = paint()
  m.customProgramCacheKey = () => `peter-pan:leads:${name}:1:${key}`
  m.onBeforeCompile = function (shader, renderer) {
    before.call(this, shader, renderer)
    shader.uniforms.ppPulse = this.userData.pulse
    shader.uniforms.ppExpression = this.userData.expression
    if (name === 'cornea') shader.uniforms.ppPupil = this.userData.pupil
    const shared = 'uniform vec4 ppPulse;\nuniform vec2 ppExpression;\n'
    shader.vertexShader = shared + shader.vertexShader
    shader.fragmentShader = shared + shader.fragmentShader
    patch(shader)
  }
}

// Retain the ordinary specular lobe, pigment atlas, and shadowed lighting.
// Only diffuse energy is redistributed. Thin areas (ears, lids, nostrils)
// have a warmer response when the source is behind the subject.
const diffuse = /* glsl */`
  #include <lights_physical_pars_fragment>
  vec3 ppLowNormal;
  float ppTissue, ppThin, ppBlush;
  void ppDirect(IncidentLight source, vec3 p, vec3 n, vec3 v, vec3 film,
      PhysicalMaterial mat, inout ReflectedLight light) {
    vec3 old = light.directDiffuse;
    RE_Direct_Physical(source, p, n, v, film, mat, light);
    float incidence = dot(source.direction, ppLowNormal);
    float rim = 1. - saturate(dot(ppLowNormal, v));
    vec3 reach = vec3(.31,.132,.067) * (.8 + .49*rim + .54*ppThin);
    vec3 kernel = max(vec3(0.),incidence + reach) / ((1.+reach)*(1.+reach));
    vec3 amount = source.color * BRDF_Lambert(mat.diffuseContribution);
    vec3 share = ppTissue * vec3(.46,.29,.17)*(.91+.21*rim+.2*ppBlush);
    light.directDiffuse = mix(light.directDiffuse, old+kernel*amount, share);
    float behind = pow2(saturate(-dot(source.direction,v))) * saturate(.26-incidence);
    light.directDiffuse += amount * vec3(.28,.062,.024) * ppThin * behind * (.55+.45*rim);
  }
  #undef RE_Direct
  #define RE_Direct ppDirect

  float ppPatch(vec2 p, vec2 radius) {
    vec2 q = p/radius;
    return exp(-dot(q,q));
  }

  // Pull a neutral-chart slope onto the current posed triangle, including
  // after the detail worker has changed its tessellation under a blink.
  vec2 ppSlope(vec2 chart, vec2 tilt) {
    return vec2(dot(dFdx(chart),tilt), dot(dFdy(chart),tilt));
  }
  vec3 ppHeight(vec2 d, vec3 n) {
    vec3 x = -1000.*dFdx(vViewPosition), y = -1000.*dFdy(vViewPosition);
    vec3 a = cross(y,n), b = cross(n,x);
    vec3 dn = d.x*a + d.y*b;
    float area = dot(x,a);
    return sign(area)*dn*inversesqrt(max(1.e-14,max(area*area,3.*dot(dn,dn))));
  }
`

const skin = /* glsl */`
  vec3 p = vPPNeutral;
  float age = ppFeature.w;
  float x = abs(p.x), side = sign(p.x);
  vec2 ppChart = p.xy;
  ppChart.x += side * smoothstep(37.,75.,x) * .6 * max(0.,-p.z-3.);
  vec2 pore = ppChart + p.z*vec2(.23,-.296);
  vec4 marks = texture2D(ppMarks, (ppChart+vec2(120.,136.))/240.)-.5;
  vec4 pits = texture2D(ppPores, pore/32.);
  vec4 dust = texture2D(ppPores, vec2(-pore.y,pore.x)/19.+.46);
  ppTissue = 1.-step(.95,vColor.a);
  float face = ppTissue * smoothstep(-123.,-101.,p.y) * smoothstep(-80.,-21.,p.z)
    * (1.-smoothstep(83.,100.,p.y)) * (1.-smoothstep(98.,117.,abs(ppChart.x)));
  vec2 eye = vec2(x-ppFeature.x,p.y);
  vec2 mouth = vec2(x,p.y-ppFeature.y+1.1);
  float ear = ppTissue * smoothstep(58.,78.,x) * ppPatch(p.yz+vec2(29.,82.),vec2(41.,31.));
  float nose = ppPatch(vec2(x,p.y-ppFeature.y*.59),vec2(17.,17.));
  float pink = ppPatch(eye+vec2(-12.,27.),vec2(25.,18.));
  float brow = ppPatch(p.xy-vec2(0.,38.),vec2(53.,32.));
  float bag = ppPatch(eye+vec2(0.,10.),vec2(18.,8.));
  float rim = ppPatch(eye+vec2(0.,5.92-.012*pow2(eye.x)),vec2(13.,2.25));
  float lipX = x/ppFeature.z;
  float bow = (mouth.y>0. ? 6.21+1.41*exp(-pow2((x-5.5)*.26)) : 9.1);
  float lip = (1.-smoothstep(.69,1.07,abs(mouth.y)/(bow*max(.24,1.-.59*pow2(lipX)))))
    * (1.-smoothstep(.78,1.1,lipX))*smoothstep(11.,20.,p.z);

  // The child has full cheeks, a supple forehead and almost no resting
  // lines. The habitual fold at the corners develops as Wendy grows.
  float laugh = max(ppExpression.x,vPPAction.y);
  float sad = max(ppExpression.y,vPPAction.w);
  float squeeze = saturate(vPPAction.x*.58 + laugh*.62 + sad*.71);
  float furrow = saturate(.72*sad - min(0.,vPPAction.z));
  float h = eye.y + .52*side + .73*marks.b + .22*sin(.78*p.x);
  float crease = (.073+.24*squeeze+.15*age) *
    ppPatch(vec2(eye.x,h+9.7+age*3.-.012*pow2(eye.x-1.)),vec2(14.,1.21));
  crease += (.094+.175*max(0.,vPPAction.z)) *
    ppPatch(vec2(eye.x,h-8.+.013*pow2(eye.x-2.)),vec2(12.,.88));
  crease += (.032+.32*furrow+.054*age) *
    ppPatch(vec2(x-(4.+.106*h+.54*side),h-17.),vec2(1.28,11.));
  float fold = x-(18.8 + 9.2*sin((28.-mouth.y)*.052) - .074*mouth.y + .61*side + marks.r);
  crease += (.041+.2*age+.27*laugh)*ppPatch(vec2(fold,mouth.y-5.),vec2(1.59,18.));
  crease *= face * (.38+.62*age);
  float close = 1.-smoothstep(.67,2.61,length(fwidth(ppChart)));
  float heat = ppPulse.x*(1.-ppPulse.y);
  float zone = saturate(.91*pink + .84*nose + .23*brow + .34*bag);
  ppBlush = face*(marks.b*(1.+.42*close) + (.058+.42*heat+.093*laugh)*zone + .13*rim + .18*lip)
    + ear*(.19+.26*heat);
  ppBlush *= 1.-.73*ppPulse.y;
  float ppGrain = face*(.66+.52*age)*(1.-.86*lip)*(1.-.52*bag);
  vec3 stain = vec3(.064,-.68,-.51)*max(0.,ppBlush)+vec3(.65,.42,.09)*min(0.,ppBlush);
  stain -= face*vec3(.78,1.,1.13)*marks.a*(.86+.57*close);
  stain -= vec3(.26,.32,.39)*ppGrain*(pits.b+.34*dust.b);
  stain -= vec3(.66,.76,.83)*crease*close;
  stain -= face*bag*ppWear*vec3(.27,.34,.21);
  stain += ppTissue*vec3(.041,.17,.215)*ppPulse.y;
  diffuseColor.rgb *= exp(stain);

  // A wave, perspiration and crying all wet different parts of the face.
  // Carry the tear down the fold, not down a screen-space vertical.
  float oil = saturate(.89*nose+.49*brow+.21*pink);
  float damp = ppPulse.z*(.35+.65*oil);
  float bead = damp*smoothstep(.36,.94,pits.a);
  float line = eye.x+7.46+.136*(eye.y+7.)+.66*marks.r+.44*sin(.51*eye.y);
  float lengthWet = smoothstep(.21,.97,ppPulse.w);
  float track = lengthWet * ppPatch(vec2(line,eye.y+10.+12.*lengthWet),vec2(1.14,7.+14.*lengthWet));
  float wet = face*saturate(.13*oil+.71*track+.52*lip+rim*(.29+.48*ppPulse.w)+damp*(.24+.61*dust.a)+bead);
  vec2 relief = ppSlope(ppChart,marks.rg)*face*(1.17+.67*squeeze);
  relief += vec2(dFdx(crease),dFdy(crease))*close;
  vec2 micro = pits.rg-.5+.41*vec2(dust.g-.5,.5-dust.r);
  relief += ppSlope(pore,micro)*ppGrain*(1.05+.58*nose);
  vec3 bumps = ppHeight(relief, nonPerturbedNormal);
  float film = .18*bead+.24*track;
  vec3 water = ppHeight(-vec2(dFdx(film),dFdy(film)), nonPerturbedNormal);
  normal = normalize(normal+bumps);
  ppLowNormal = normalize(mix(nonPerturbedNormal,normal,.32));
  clearcoatNormal = normalize(nonPerturbedNormal+.41*bumps+water*face);
  roughnessFactor = clamp(roughnessFactor+face*(.079*pits.b-.11*oil)-.16*wet,.18,1.);
  #include <lights_physical_fragment>
  material.clearcoat = wet;
  material.clearcoatF0 = vec3(.0204);
  material.clearcoatRoughness = clamp(.299-.19*wet+geometryRoughness,.11,.68);
`

function dermis(f: PortraitFit, s: Sitting): Patch {
  const { p, face } = f
  const key = face.morphTargetDictionary!, origin = p.eyeL.clone().lerp(p.eyeR, .5)
  const unit = scale(s) / s.head[0] * 1000
  const eye = p.eyeL.x * unit, lip = (p.lips.y - p.eyeL.y) * unit
  const marks = complexion(s, eye, lip), micro = pores()
  face.material.addEventListener('dispose', () => { marks.dispose(); micro.dispose() })
  face.material.clearcoat = .13
  face.material.normalScale.setScalar(child(s) ? .23 : .37)
  return shader => {
    shader.uniforms.ppOrigin = { value: origin }
    shader.uniforms.ppUnit = { value: unit }
    shader.uniforms.ppMarks = { value: marks }
    shader.uniforms.ppPores = { value: micro }
    shader.uniforms.ppFeature = { value: [eye, lip, 22.7 * (1 + s.study.mouth[0] / 100), ease(12, 69, s.study.pigment[2])] }
    shader.uniforms.ppWear = { value: f.role.endsWith('Waiting') ? .8 : .11 }
    const vary = 'varying vec3 vPPNeutral;\nvarying vec4 vPPAction;\n'
    shader.vertexShader = vary + 'uniform vec3 ppOrigin;\nuniform float ppUnit;\n' + shader.vertexShader
      .replace('#include <morphtarget_vertex>', /* glsl */`
        #include <morphtarget_vertex>
        vPPNeutral = (position - ppOrigin)*ppUnit;
        vPPAction = vec4(morphTargetInfluences[${key.blink}],morphTargetInfluences[${key.smile}],
          morphTargetInfluences[${key.brow}],morphTargetInfluences[${key.grief}]);`)
    shader.fragmentShader = vary + /* glsl */`
      uniform sampler2D ppMarks, ppPores;
      uniform vec4 ppFeature;
      uniform float ppWear;
    ` + shader.fragmentShader.replace('#include <lights_physical_pars_fragment>', diffuse)
      .replace('#include <lights_physical_fragment>', skin)
  }
}

// The iris is recessed behind a convex anterior lens. Dilate only its
// radial fibres; keep the limbus, sclera and the shadow of the brow fixed.
const lens = /* glsl */`
  vec2 ppSpan = vec2(76.,38.);
  vec2 ppQ = (vMapUv-vec2(vMapUv.x < .5 ? .25 : .75,.5))*ppSpan;
  float ppR = length(ppQ);
  float ppSag = sqrt(max(.01,7.8*7.8-dot(ppQ,ppQ)));
  vec3 ppDome = normalize(vec3(ppQ,ppSag));
  vec3 ppRay = refract(transpose(vPPOptic)*-normalize(vViewPosition),ppDome,1./1.376);
  float ppLens = 1.-smoothstep(5.06,6.62,ppR);
  vec2 ppRayShift = ppRay.xy * (max(0.,ppSag-4.82)*ppLens/max(.53,-ppRay.z));
  vec2 ppAt = ppQ + ppRayShift;
  float ppRadius = length(ppAt);
  float ppContraction = min(1.,ppRadius/ppPupil)*saturate((6.-ppRadius)/(6.-ppPupil));
  ppRayShift += ppAt/max(.001,ppRadius) * (2.1-ppPupil)*ppContraction;
  vec3 ppInk = texture2D(map,vMapUv+ppRayShift/ppSpan).rgb;
  float ppHood = smoothstep(-3.4,3.54,vPPSocket.y+.012*pow2(vPPSocket.x-1.5));
  float ppCorner = smoothstep(5.28,11.7,-vPPSocket.x);
  ppInk *= 1.-vec3(.027,.21,.18)*(1.-ppLens)*(.5+.5*ppCorner)*ppPulse.x;
  float ppPool = 1.-smoothstep(-6.,-1.62,vPPSocket.y);
  ppInk = mix(ppInk,vec3(.21,.19,.18),.006+(.025+.091*ppPool)*ppPulse.w);
  diffuseColor.rgb *= ppInk * (1.-.39*ppHood-.14*ppCorner);
  // V:12 and XV:42. A spark deep in each of Hook's blue eyes, not
  // two red lamps replacing the corneal highlights.
  float ppSpark = ppHook*smoothstep(.67,.99,ppPulse.x)*exp(-dot(ppAt,ppAt)*.69);
  totalEmissiveRadiance += vec3(1.41,.051,.009)*ppSpark;
`

function cornea(f: PortraitFit, s: Sitting): Patch {
  const { p, eyes } = f
  const { position, uv } = eyes.geometry.attributes
  // Keep a child's iris near adult size. Project each globe onto its own
  // half of the atlas in physical millimetres *after* fitting the sockets.
  const unit = 1000 * scale(s)
  for (let i = 0; i < position.count; i++) {
    const left = position.getX(i) > 0, pivot = left ? p.eyeL : p.eyeR
    uv.setXY(i, (left ? .75 : .25) + (position.getX(i) - pivot.x) * unit / 76,
      .5 + (position.getY(i) - pivot.y) * unit / 38)
  }
  eyes.material.map?.dispose()
  eyes.material.map = irises(s)
  eyes.material.specularIntensity = .16
  eyes.material.roughness = .38
  eyes.material.clearcoat = .94
  return shader => {
    shader.uniforms.ppLeft = { value: p.eyeL }
    shader.uniforms.ppRight = { value: p.eyeR }
    shader.uniforms.ppHead = { value: f.ids.head }
    shader.uniforms.ppUnit = { value: unit }
    shader.uniforms.ppHook = { value: Number(s.person === 'hook') }
    const vary = 'varying mat3 vPPOptic;\nvarying vec2 vPPSocket;\n'
    shader.vertexShader = vary + 'uniform vec3 ppLeft, ppRight;\nuniform float ppHead, ppUnit;\n' + shader.vertexShader
      .replace('#include <skinnormal_vertex>', /* glsl */`
        #include <skinnormal_vertex>
        mat3 ppEye = mat3(skinMatrix);
        mat3 ppSkull = mat3(bindMatrixInverse*getBoneMatrix(ppHead)*bindMatrix);
        float ppSide = sign(position.x);
        vec3 ppOffset = position - (ppSide>0. ? ppLeft : ppRight);
        vPPSocket = (transpose(ppSkull)*ppEye*ppOffset).xy*vec2(ppSide,1.)*ppUnit;
        mat3 ppView = normalMatrix*ppEye;
        vPPOptic = mat3(normalize(ppView[0]),normalize(ppView[1]),normalize(ppView[2]));
      `)
    shader.fragmentShader = vary + 'uniform float ppPupil, ppHook;\n' + shader.fragmentShader
      .replace('#include <map_fragment>', lens)
      .replace('#include <lights_physical_fragment>', /* glsl */`
        normal = normalize(mix(normal,vPPOptic*normalize(vec3(-.051*ppQ,1.)),.86*ppLens));
        clearcoatNormal = normalize(mix(clearcoatNormal,vPPOptic*ppDome,ppLens));
        #include <lights_physical_fragment>
        material.clearcoatF0 = vec3(.0204);
        material.clearcoat = (.81+.17*ppPulse.w)*(1.-.29*ppHood);
        material.clearcoatRoughness = sqrt(.012+.29*min(.55,length(fwidth(clearcoatNormal)))+.009*(1.-ppLens));
      `)
  }
}

function tears(shader: Shader) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <morphnormal_vertex>', /* glsl */`
      #include <morphnormal_vertex>
      objectNormal.y /= 1. + .56*ppPulse.w*uv.y;
    `)
    .replace('#include <morphtarget_vertex>', /* glsl */`
      #include <morphtarget_vertex>
      transformed.y += .00038*ppPulse.w*uv.y*uv.y;
    `)
  shader.fragmentShader = shader.fragmentShader.replace('#include <lights_physical_fragment>', /* glsl */`
    #include <lights_physical_fragment>
    material.clearcoatF0 = vec3(.0204);
    material.clearcoatRoughness = .108+min(.19,.21*geometryRoughness);
    diffuseColor.a += .29*ppPulse.w;
  `)
}

export function light(f: PortraitFit, s: Sitting) {
  coat(f.face, 'skin', () => dermis(f, s))
  coat(f.eyes, 'cornea', () => cornea(f, s))
  coat(f.face.parent!.getObjectByName(waterline) as PortraitFit['face'], 'tear film', () => tears)
}

/** Cloned eye and tear shaders share the actor's live pulse, not the
 * template's. Cleanup runs on release of this actor's private Face. */
export function response(actor: Actor, skin: MeshPhysicalMaterial) {
  const { pulse, expression } = skin.userData, pupil = { value: 2.2 }
  for (const key of ['Eyes', waterline]) {
    const mesh = actor.root.getObjectByName(key) as SkinnedMesh<BufferGeometry, Surface>
    const m = mesh.material = mesh.material.clone()
    m.userData.pulse = pulse
    m.userData.expression = expression
    if (key === 'Eyes') m.userData.pupil = pupil
    skin.addEventListener('dispose', () => m.dispose())
  }
  return (state: LeadState) => {
    const heat = clamp(state.flush || 0), grief = clamp(state.grief || 0)
    const mood = expression.value, values = pulse.value
    values[0] = heat
    values[1] = clamp(Math.max(-(state.flush || 0), .31 * grief))
    values[2] = clamp(state.damp || 0)
    values[3] = clamp(state.tears || 0)
    mood[0] = clamp(state.smile || 0)
    mood[1] = grief
    pupil.value = Math.min(4.4, Math.max(1.25, state.pupil || 2.2))
  }
}
