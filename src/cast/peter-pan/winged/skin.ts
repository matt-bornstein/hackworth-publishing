import { MeshPhysicalMaterial, RepeatWrapping, SRGBColorSpace, type Material } from 'three'
import { byte, field, plate, seed, Wash } from '../../amontillado/dermis/plate'
import { bell, ease, mix, sides, tau } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { studies, swimmer, type Person } from './studies'

const { sin, cos, PI, abs, hypot, atan2, min, max } = Math
type Shader = Parameters<Material['onBeforeCompile']>[0]

// A separate chart for each pair of eyes. Wavy radial cords emerge from
// a dark, notched collarette. No painted catchlight: that follows the lamp.
function irises(who: Person) {
  const { study, seed: id, dye } = studies[who]
  const colour = study.pigment[1], pearl = dye[2]
  const n = 512, data = new Uint8Array(8 * n * n)
  for (const side of sides) {
    const random = seed(3 * id + side), noise = field(random)
    const red = new Wash(n, 38), gold = new Wash(n, 38)
    for (let j = 0; j < 62; j++) {
      const a = (j % 2) * PI + (random() - .5) * 1.9, r = 12 + 4 * random()
      red.vessel(random, cos(a) * r, sin(a) * r, a + PI + .3 * sin(j), r - 6 - 3 * random(),
        .055 + .097 * random(), .4 + .5 * random(), 2)
    }
    for (let j = 0; j < 90; j++) {
      const a = random() * tau, r = 2.8 + 2.65 * random()
      gold.spot(r * cos(a), r * sin(a), .065 + .26 * random() ** 1.4, random() * .86)
    }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, u = (x + .5) / n, v = (y + .5) / n
      const p = (u - .5) * 38, q = (v - .5) * 38, r = hypot(p, q), a = atan2(q, p) / tau
      const rim = ease(5.8, 13.9, r), corner = ease(5, 14, -side * p)
      const blood = red.values[i] * ease(6.1, 7.8, r) + .27 * corner
      const cloud = noise(u, v, 61), whites = 221 - 24 * rim + 11 * cloud
      const start = 4 * (2 * n * y + x + (side > 0 ? n : 0))
      data[start] = whites + 10 - 14 * blood
      data[start + 1] = whites - 64 * blood - 7 * rim
      data[start + 2] = whites - 6 - 53 * blood
      data[start + 3] = 255
      if (r > 6.65) continue
      const spoke = a + .015 * noise(a, r * .1, 28, 9) + .0041 * sin(r * 3.9)
      const island = noise(spoke, r * .15, 23, 4), curl = noise(spoke, r * .23, 97, 5)
      const wire = noise(spoke, r * .13, 233, 6)
      const edge = 3.66 + island * .75 + curl * .46
      const pit = ease(.07, .36, island - .2 * curl) * bell(r, edge, .52)
      const lobe = .23 * ease(edge + .4, edge - .4, r) + .14 * bell(r, edge - .43, .127)
      const folds = sin(19 * r + island * 4.7) * ease(3.96, 5.21, r)
      const value = 1 + .51 * curl + .65 * wire + .44 * island + .08 * folds - .55 * pit
      const fleck = min(.9, gold.values[i] + lobe)
      const border = 1 - .64 * ease(5.09, 6.01, r + .21 * island)
      for (let c = 0; c < 3; c++) {
        const shift = 16 - 8 * c
        const iris = mix(colour >> shift & 255, pearl >> shift & 255, fleck) * value * border
        const pupil = mix(8, iris, ease(2.02, 2.19, r + .047 * wire))
        data[start + c] = byte(mix(pupil, data[start + c], ease(5.94, 6.59, r + .086 * curl)) / 255)
      }
    }
  }
  const map = plate(`${who} · iris, limbus and sclera`, data, 2 * n, n)
  map.colorSpace = SRGBColorSpace
  return map
}

// 0.20 mm per texel. Draw in bind millimetres so the lower lip carries
// its vertical grooves through speech and a freckle stays on its cheek.
function pigment(who: Person, eye: number, lip: number) {
  const { seed: id, study } = studies[who]
  const n = 1152, span = 232, random = seed(id), noise = field(random)
  const data = new Uint8Array(4 * n * n), age = ease(25, 62, study.pigment[2])
  const relief = new Wash(n, span, -16), blood = new Wash(n, span, -16), flecks = new Wash(n, span, -16)
  for (const k of sides) {
    for (let i = 0; i < 54; i++) {
      const x = k * (i < 12 ? 4 + 11 * random() : 21 + 34 * random())
      blood.vessel(random, x, -14 - 28 * random(), tau * random(), 2.7 + 7.6 * random(),
        .086 + .12 * random(), .19 + .16 * random(), 2)
    }
    for (let i = 0; i < 9; i++) {
      blood.vessel(random, k * (eye + 17 * random()), -7 - 6 * random(), -1.25 * k,
        6 + 6 * random(), .47 + .41 * random(), -.1, 1)
    }
    const freckles = who === 'tink' ? 468 : who === 'mermaid3' ? 189 : 79
    for (let i = 0; i < freckles; i++) {
      const x = k * (4 + 58 * random()), y = (i % 7 ? -29 : 39) + (random() - .5) * (23 + abs(x) / 3)
      flecks.spot(x, y, .13 + 1.49 * random() ** 3, .11 + .36 * random(), .78 + .58 * random())
    }
    // Smile fans, fold under the orbital rim, and a shorter inner set
    // turned up at the mouth rather than parallel cuts across the cheek.
    for (let row = 0; row < 11; row++) {
      const phase = random() * tau, rise = 7.2 - 3.1 * row, length = 11 + random() * 12
      for (let j = 0; j < 160; j++) {
        const t = j / 160, arch = sin(PI * t)
        const wave = .23 * cos(7 * t + phase) + .069 * sin(43 * t + phase)
        const x = row < 6 ? eye + 11 + length * t : row < 8 ? eye - 13 + 34 * t :
          14 + 12 * sin(1.4 * t) + 1.6 * (row - 8)
        const y = row < 6 ? -.67 * row + rise * t :
          row < 8 ? -6.9 - 2.1 * (row - 6) - 4 * arch : lip + 26 - (row === 8 ? 39 : length) * t
        relief.spot(k * x, y + wave, row === 8 ? 1.47 : .46, (.039 + .085 * age) * arch)
      }
    }
  }
  for (let j = 0; j < 98; j++) {
    const x = (random() - .5) * 38, h = (4 + 3.7 * random()) * (1 - .5 * (x / 20) ** 2)
    for (let i = 0; i < 48; i++) {
      const t = i / 48
      relief.spot(x + .21 * sin(j + 4.6 * t) + .03 * x * t, lip - 1.5 + (j % 2 ? t : -t) * h,
        .21 + .07 * sin(j), .097 * sin(PI * t))
    }
  }
  const h = relief.values
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, u = x / n, v = y / n
    const cloud = noise(u, v, 19), grain = noise(u + cloud * .017, v, 65), fine = noise(u, v, 189)
    data[i * 4 + 2] = byte(.5 + blood.values[i] + .105 * cloud + .098 * grain + .072 * fine)
    data[i * 4 + 3] = byte(.5 + flecks.values[i] + .071 * cloud - .063 * grain + .052 * fine + h[i])
    h[i] += .081 * grain + .03 * fine
  }
  for (let i = 0; i < h.length; i++) {
    const dx = i % n && i % n !== n - 1 ? h[i + 1] - h[i - 1] : 0
    const dy = i >= n && i + n < h.length ? h[i + n] - h[i - n] : 0
    data[i * 4] = byte(.5 + dx * n / (2 * span))
    data[i * 4 + 1] = byte(.5 + dy * n / (2 * span))
  }
  return plate(`${who} · creases, capillaries and freckles`, data, n)
}

// Thirty-two millimetres of stratum corneum. Keep the displaced rim of
// each pore and its occlusion separate from the rounded water adhering
// to it. Only that last channel should grow with the tide.
function pores(who: Person) {
  const n = 768, density = n / 32, random = seed(studies[who].seed + 127), noise = field(random)
  const data = new Uint8Array(n * n * 4), depth = new Float32Array(n * n)
  const at = (x: number, y: number) => (x + n) % n + n * ((y + n) % n)
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, u = x / n, v = y / n
    const line = min(abs(noise(u, v, 71, 29)), abs(noise(u, u + v, 37, 83)))
    depth[i] = .012 * bell(line, 0, .061) + .0047 * (random() - .5)
    data[4 * i + 3] = byte(.18 + .21 * noise(u, v, 13))
  }
  for (let j = 0; j < 4580; j++) {
    const drop = j > 4324
    const x = random() * n, y = random() * n, tilt = .44 * (random() - .5)
    const width = density * (drop ? .092 + .56 * random() ** 3 : .069 + .18 * random() ** 2)
    const length = width * (drop ? 1.32 : .73 + random() * .44)
    const radius = Math.ceil(1.56 * width), strength = .57 + .43 * random()
    for (let b = Math.floor(y) - radius; b <= y + radius; b++) {
      for (let a = Math.floor(x) - radius; a <= x + radius; a++) {
        const r = ((a - x + tilt * (b - y)) / width) ** 2 + ((b - y) / length) ** 2
        if (r >= 1) continue
        const i = at(a, b)
        if (drop) data[4 * i + 3] = max(data[4 * i + 3], byte(.2 + strength * (1 - r) ** 1.4))
        else {
          depth[i] += .042 * strength * (1 - r) ** 2 * (1 - 3.4 * r)
          data[4 * i + 2] = max(data[4 * i + 2], byte(strength * (1 - r) ** 4))
        }
      }
    }
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x
    data[4 * i] = byte(.5 + .5 * density * (depth[at(x + 1, y)] - depth[at(x - 1, y)]))
    data[4 * i + 1] = byte(.5 + .5 * density * (depth[at(x, y + 1)] - depth[at(x, y - 1)]))
  }
  const map = plate(`${who} · follicles and salt water`, data, n)
  map.wrapS = map.wrapT = RepeatWrapping
  return map
}

// Material.copy doesn't copy compile hooks. Only the cached template owns
// the extra map. A performance clone gets new numbers, not new texels.
class Living extends MeshPhysicalMaterial {
  override copy(m: Material) {
    super.copy(m)
    this.onBeforeCompile = m.onBeforeCompile
    this.customProgramCacheKey = m.customProgramCacheKey
    return this
  }
}

function layer(m: PortraitFit['face'], who: Person, program: (shader: Shader) => void) {
  const previous = m.material.onBeforeCompile, key = `peter-pan:winged:${m.name}:1:${m.material.customProgramCacheKey()}`
  const skin = m.material = new Living().copy(m.material)
  skin.name = `peter-pan:${who}:${m.name}`
  skin.userData.pulse = { value: [0, 0, 0, 2.1] }
  skin.customProgramCacheKey = () => key
  skin.onBeforeCompile = function (shader, renderer) {
    previous.call(this, shader, renderer)
    shader.uniforms.ppPulse = this.userData.pulse
    shader.fragmentShader = 'uniform vec4 ppPulse;\n' + shader.fragmentShader
    program(shader)
  }
  return skin
}

// Keep the shadowed microfacet lobe. Only the diffuse path spreads
// around a terminator, more strongly in red than in blue.
const diffusion = /* glsl */`
  #include <lights_physical_pars_fragment>
  float ppLiving, ppThin;
  vec3 ppDeep;
  void ppDiffuse(IncidentLight lamp, vec3 point, vec3 n, vec3 eye, vec3 film,
      PhysicalMaterial surface, inout ReflectedLight light) {
    vec3 base = light.directDiffuse;
    RE_Direct_Physical(lamp, point, n, eye, film, surface, light);
    float nl = dot(ppDeep, lamp.direction);
    float glow = pow2(saturate(dot(-eye, lamp.direction))) * saturate(.28 - nl);
    vec3 width = vec3(.27, .135, .076) * (.87 + .74 * ppThin);
    vec3 incident = BRDF_Lambert(surface.diffuseContribution) * lamp.color;
    vec3 profile = max(vec3(0.), width + nl) / ((1. + width) * (1. + width));
    light.directDiffuse = mix(light.directDiffuse, base + profile * incident,
      vec3(.42, .26, .18) * ppLiving);
    light.directDiffuse += incident * vec3(.27, .061, .026) * glow * ppThin;
  }
  #undef RE_Direct
  #define RE_Direct ppDiffuse
  float ppPatch(vec2 p) { return exp(-dot(p,p)); }
`

const moisture = /* glsl */`
  vec3 bind = vPpSkin;
  vec2 p = vec2(abs(bind.x), bind.y);
  vec2 q = bind.xy;
  q.x += .59 * sign(q.x) * smoothstep(42., 71., p.x) * max(0., -bind.z);
  vec4 stain = texture2D(ppChart, (q + vec2(116., 132.)) / 232.) - .5;
  vec2 ppUV = q + vec2(.21, -.37) * bind.z;
  vec4 ppGrain = texture2D(ppPores, ppUV / 32.);
  ppLiving = 1. - step(.95, vColor.a);
  float mask = ppLiving * smoothstep(-118., -92., p.y) * smoothstep(-76., -24., bind.z)
    * (1. - smoothstep(74., 99., p.y)) * (1. - smoothstep(90., 115., abs(q.x)));
  float cheek = ppPatch((p - vec2(ppEye.x + 9., -27.)) / vec2(22., 16.));
  float nose = ppPatch((p - vec2(0., -33.)) / vec2(15., 21.));
  vec2 socket = p - vec2(ppEye.x, 0.);
  float lid = ppPatch(vec2(socket.x/16., (socket.y + 6. - .012*pow2(socket.x))/2.2));
  float lipY = p.y - ppEye.y + 1.7;
  float lip = (1. - smoothstep(.61, 1.08, length(vec2(p.x/23., lipY/9.8))))
    * smoothstep(6., 17., bind.z);
  float ear = ppLiving * smoothstep(58., 81., p.x) * ppPatch((bind.yz + vec2(24., 91.)) / vec2(32., 28.));
  ppThin = saturate(ear + mask * (.91*lip + .35*nose + .75*lid));
  float blood = mask * (stain.b + .22 * lip + .12 * lid +
    (.077 + .41 * ppPulse.x) * saturate(cheek + .72*nose)) + ear * (.12 + .28 * ppPulse.x);
  diffuseColor.rgb *= exp(vec3(.027,-.67,-.5) * blood - mask * stain.a * vec3(.76,1.12,1.29));
  float ppBare = mask * (1. - .78*lip) * (1. - .58*lid);
  diffuseColor.rgb *= 1. - ppBare * vec3(.24,.37,.43) * ppGrain.b;
  float bead = ppBare * ppPulse.y * smoothstep(.38,.95,ppGrain.a);
  float film = ppPulse.y * (.37 + .43 * nose + .17 * cheek + .53 * ppGrain.a);
  float pool = ppPulse.z * ppPatch(vec2((socket.x + 7. + .14*socket.y)/.91, (socket.y+10.)/7.));
  float wet = ppLiving * saturate(film + bead + mask * (.56 * lip + .41 * lid + pool));
  // The chart is neutral, the derivatives are on the deformed cheeks.
  vec2 xy = stain.rg * mask * (1. + .63*vPpSmile);
  vec3 x = dFdx(-vViewPosition) * 1000.;
  vec3 y = dFdy(-vViewPosition) * 1000.;
  vec3 s = cross(y, nonPerturbedNormal);
  vec3 t = cross(nonPerturbedNormal, x);
  float area = dot(s,x);
  vec3 slope = s * dot(xy,dFdx(q)) + t * dot(xy,dFdy(q));
  vec2 ppGrainSlope = (ppGrain.rg - .5) * ppBare * (1.12 + .69*nose);
  slope += s * dot(ppGrainSlope,dFdx(ppUV)) + t * dot(ppGrainSlope,dFdy(ppUV));
  slope *= sign(area) * inversesqrt(max(1.e-15, max(4. * dot(slope,slope),area*area)));
  vec3 beadSlope = -.16 * (s * dFdx(bead) + t * dFdy(bead));
  beadSlope *= sign(area) * inversesqrt(max(1.e-15, max(3.*dot(beadSlope,beadSlope),area*area)));
  normal = normalize(normal + slope);
  ppDeep = normalize(mix(nonPerturbedNormal, normal, .31));
  clearcoatNormal = normalize(nonPerturbedNormal + .51 * slope + beadSlope);
  roughnessFactor = max(.21, roughnessFactor - .13*wet - mask * .084*nose);
  #include <lights_physical_fragment>
  material.clearcoatF0 = vec3(.0204);
  material.clearcoat = wet;
  material.clearcoatRoughness = min(.65, .27 - .16*wet + geometryRoughness);
`

const refraction = /* glsl */`
  vec2 singleEye = vec2(vMapUv.x < .5 ? .25 : .75, .5);
  vec2 ppXY = (vMapUv - singleEye) * vec2(76., 38.);
  float ppR = length(ppXY);
  float ppDome = sqrt(max(.001, 7.8*7.8 - dot(ppXY,ppXY)));
  vec3 ppOuter = normalize(vec3(ppXY,ppDome));
  vec3 ppRay = refract(transpose(vPpFrame) * -normalize(vViewPosition), ppOuter, 1./1.376);
  float ppLens = 1. - smoothstep(5.2,6.46,ppR);
  vec2 ppAt = ppXY + ppRay.xy * ppLens * max(0., ppDome - 4.91) / max(.54,-ppRay.z);
  // Pupil radius 1.35–3.25 mm. Stretch fibres, never the outer limbus.
  float ppSize = clamp(ppPulse.w,1.35,3.25);
  float ppDist = length(ppAt);
  float ppRing = saturate((6.08 - ppDist)/(6.08 - ppSize));
  ppAt += (2.11 - ppSize) * ppRing * ppAt / max(ppSize, ppDist);
  vec3 ppIris = texture2D(map, singleEye + ppAt / vec2(76.,38.)).rgb;
  ppIris *= 1. - vec3(.061,.21,.19) * ppPulse.x * (1. - ppLens);
  diffuseColor.rgb *= ppIris * (1. - .38*smoothstep(-2.93,3.81,vPpLid));
`

export function skin(f: PortraitFit, who: Person) {
  const { face, eyes, p, ids } = f
  const centre = p.eyeL.clone().lerp(p.eyeR, .5)
  const marks = [(p.eyeL.x - centre.x) * 1000, (p.lips.y - centre.y) * 1000]
  const map = pigment(who, marks[0], marks[1]), grain = pores(who)
  const shapes = face.morphTargetDictionary!
  const material = layer(face, who, shader => {
    shader.uniforms.ppOrigin = { value: centre }
    shader.uniforms.ppEye = { value: marks }
    shader.uniforms.ppChart = { value: map }
    shader.uniforms.ppPores = { value: grain }
    const varying = 'varying vec3 vPpSkin;\nvarying float vPpSmile;\n'
    shader.vertexShader = varying + 'uniform vec3 ppOrigin;\n' +
      shader.vertexShader.replace('#include <morphtarget_vertex>', /* glsl */`
        #include <morphtarget_vertex>
        vPpSkin = 1000. * (position - ppOrigin);
        vPpSmile = saturate(morphTargetInfluences[${shapes.smile}] + .57*morphTargetInfluences[${shapes.grief}]);
      `)
    shader.fragmentShader = varying + 'uniform vec2 ppEye;\nuniform sampler2D ppChart, ppPores;\n' +
      shader.fragmentShader.replace('#include <lights_physical_pars_fragment>', diffusion)
        .replace('#include <lights_physical_fragment>', moisture)
  })
  material.clearcoat = .18
  material.addEventListener('dispose', () => { map.dispose(); grain.dispose() })

  const { uv, position } = eyes.geometry.attributes
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), eye = x > 0 ? p.eyeL : p.eyeR
    uv.setXY(i, (x > 0 ? .75 : .25) + (x - eye.x) / .076, .5 + (position.getY(i) - eye.y) / .038)
  }
  const lens = layer(eyes, who, shader => {
    shader.uniforms.ppLeft = { value: p.eyeL }
    shader.uniforms.ppRight = { value: p.eyeR }
    shader.uniforms.ppHead = { value: ids.head }
    const varying = 'varying mat3 vPpFrame;\nvarying float vPpLid;\n'
    shader.vertexShader = varying + 'uniform vec3 ppLeft, ppRight;\nuniform float ppHead;\n' +
      shader.vertexShader.replace('#include <skinnormal_vertex>', /* glsl */`
        #include <skinnormal_vertex>
        mat3 socket = mat3(bindMatrixInverse * getBoneMatrix(ppHead) * bindMatrix);
        mat3 turn = mat3(skinMatrix);
        vec3 d = position - (position.x > 0. ? ppLeft : ppRight);
        vPpLid = 1000. * (transpose(socket) * turn * d).y;
        mat3 optic = normalMatrix * turn;
        vPpFrame = mat3(normalize(optic[0]),normalize(optic[1]),normalize(optic[2]));
      `)
    shader.fragmentShader = varying + shader.fragmentShader
      .replace('#include <map_fragment>', refraction)
      .replace('#include <lights_physical_fragment>', /* glsl */`
        clearcoatNormal = normalize(mix(clearcoatNormal, vPpFrame * ppOuter, ppLens));
        #include <lights_physical_fragment>
        material.clearcoatF0 = vec3(.0204);
        material.clearcoat = .77 + .2*ppPulse.z;
        material.clearcoatRoughness = sqrt(.012 + .27 * min(.52,length(fwidth(clearcoatNormal))));
      `)
  })
  lens.map?.dispose()
  lens.map = irises(who)
  lens.roughness = .42
  lens.clearcoat = .79
  lens.specularIntensity = .16
  if (swimmer(who)) material.sheenColor.set(studies[who].dye[3])
}
