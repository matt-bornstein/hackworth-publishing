import type { Material } from 'three'
import type { PortraitFit } from '../../portrait'
import type { Principal } from '../sittings'
import { complexionPlate, follicles } from './epidermis'

// Wrap only the diffuse part of each already attenuated, shadowed light.
// Red travels farther through the dermis than blue. The width grows over
// thin cartilage and at grazing incidence; the backlight is not emissive.
const diffusion = /* glsl */`
  #include <lights_physical_pars_fragment>
  vec3 poeDermalNormal;
  float poeSkin, poeThin, poeBlood;

  void poeDirect(IncidentLight lamp, vec3 point, vec3 n, vec3 view, vec3 film,
      PhysicalMaterial surface, inout ReflectedLight light) {
    vec3 before = light.directDiffuse;
    RE_Direct_Physical(lamp, point, n, view, film, surface, light);
    float edge = 1. - saturate(dot(poeDermalNormal, view));
    float incoming = dot(poeDermalNormal, lamp.direction);
    vec3 width = vec3(.308, .138, .072) * (.71 + .56 * poeThin + .48 * edge);
    vec3 kernel = max(vec3(0.), incoming + width) / ((1. + width) * (1. + width));
    vec3 energy = lamp.color * BRDF_Lambert(surface.diffuseContribution);
    vec3 scatter = poeSkin * vec3(.47, .29, .17) * (.84 + .19 * edge + .21 * poeBlood);
    light.directDiffuse = mix(light.directDiffuse, before + kernel * energy, scatter);
    float through = pow2(saturate(-dot(lamp.direction, view))) * saturate(.25 - incoming);
    light.directDiffuse += energy * vec3(.28, .051, .016) * through * poeThin * (.54 + .46 * edge);
  }
  #undef RE_Direct
  #define RE_Direct poeDirect

  float poeZone(vec2 p, vec2 radius) {
    vec2 q = p / radius;
    return exp(-dot(q, q));
  }

  // Millimetre relief from compressed tissue. Ages and the two sides of
  // each face differ. Keep the creases on the *neutral* chart and take
  // derivatives on the deformed skin, so a smile actually moves the fold.
  float poeFolds(vec2 p, vec2 eye, float lip, float ageing, float grain) {
    float x = abs(p.x);
    float side = sign(p.x);
    float squeeze = saturate(.44*vPoeAction.x + .65*vPoeAction.w + max(0.,vPoeAction.y));
    float frown = saturate(.69*vPoeAction.w - min(0.,vPoeAction.z));
    float rise = max(0.,vPoeAction.z);
    float weight = .61 + .39*ageing;
    float h = eye.y + .52*side + .18*sin(.88*p.x) + .72*grain;
    float bag = h + 10.4 + 2.8*ageing - .011*pow2(eye.x-2.) - .052*eye.x;
    float eyelid = h - 8.7 + .016*pow2(eye.x-1.) - .06*eye.x;
    float crease = (.17 + .23*squeeze) * poeZone(vec2(eye.x,bag), vec2(15.,1.35))
      + (.098 + .081*squeeze) * poeZone(vec2(eye.x-2.,bag+2.8), vec2(14.,.62))
      + (.17 + .21*rise) * poeZone(vec2(eye.x,eyelid),vec2(13.,.95));
    float furrow = x - (3.7+.105*h+.8*side+.44*sin(.31*h));
    crease += (.07 + .34*frown) * poeZone(vec2(furrow,h-16.),vec2(1.18,11.));
    float nasolabial = x - (20.5 + 9.1*sin((29.-lip)*.052) - .091*lip + .68*side + 1.3*grain);
    crease += (.087 + .125*ageing + .26*squeeze) *
      poeZone(vec2(nasolabial,lip-7.),vec2(1.84,19.));
    float lines = h - 33. + .002*pow2(x-16.) + .78*sin(.213*p.x) + .94*sin(.081*p.x);
    for(int i=0;i<3;i++) {
      float k = float(i);
      float brow = lines - k*7.1 + .39*k*sin(.37*p.x + k);
      crease += (.072 + .175*rise) * poeZone(vec2(p.x + 6.*side,brow),vec2(48.-4.*k,.81));
    }
    return weight * crease;
  }

  // Transform metric slopes through the *current* displaced triangles.
  // A crease stays registered on a speaking lip, a blink or a new LOD.
  vec2 poeSlope(vec2 p, vec2 slope) {
    return vec2(dot(dFdx(p), slope), dot(dFdy(p), slope));
  }

  vec3 poeRelief(vec2 slope, vec3 n) {
    vec3 x = dFdx(-vViewPosition) * 1000.;
    vec3 y = dFdy(-vViewPosition) * 1000.;
    vec3 u = cross(y, n);
    vec3 v = cross(n, x);
    float area = dot(u, x);
    vec3 perturbation = u * slope.x + v * slope.y;
    float norm = max(area * area, 3. * dot(perturbation, perturbation));
    return perturbation * sign(area) * inversesqrt(max(1.e-14, norm));
  }
`

const epidermis = /* glsl */`
  // Position in the neutral head, in millimetres. Roll the sides around
  // the zygoma and let the stock scalp map continue round the back.
  vec3 poeP = vPoeBind.xyz;
  float poeX = abs(poeP.x);
  vec2 poeXY = vec2(poeX, poeP.y);
  vec2 poeChart = poeP.xy;
  poeChart.x += sign(poeP.x) * smoothstep(37., 74., poeX) * .64 * max(0., -poeP.z - 4.);
  vec2 poePores = poeChart + vec2(.217, -.301) * poeP.z;
  vec4 poeMeso = texture2D(poeFacePlate, (poeChart + vec2(120., 136.)) / 240.) - .5;
  vec4 poeMicro = texture2D(poeFollicles, poePores / 32.);
  vec4 poeFine = texture2D(poeFollicles, vec2(-poePores.y, poePores.x) / 20. + .29);
  // Exclude the separate teeth, lashes, brows and tongue from skin optics.
  poeSkin = 1. - step(.95, vColor.a);
  float poeFace = poeSkin * smoothstep(-125., -105., poeP.y) * smoothstep(-76., -22., poeP.z)
    * (1. - smoothstep(81., 103., poeP.y)) * (1. - smoothstep(93., 118., abs(poeChart.x)));
  float poeEar = poeSkin * smoothstep(62., 80., poeX) * poeZone(poeP.yz + vec2(31., 83.), vec2(37., 29.));
  float poeCheek = poeZone(poeXY - vec2(poeFeatures.x + 11., -31.), vec2(24., 20.));
  float poeNose = poeZone(poeXY + vec2(0., 35.), vec2(18., 17.));
  float poeBrow = poeZone(poeXY - vec2(0., 35.), vec2(54., 33.));
  vec2 poeEye = poeXY - vec2(poeFeatures.x, 0.);
  float poeSocket = poeZone(poeEye + vec2(0., 9.), vec2(18., 9.));
  float poeLid = poeZone(poeEye + vec2(0., 6.3 - .011 * pow2(poeEye.x)), vec2(13., 1.9));
  float poeLipX = poeX / poeFeatures.z;
  float poeLipY = poeP.y - poeFeatures.y + 1.6;
  float poeBow = 6.7 + 1.35 * exp(-pow2((poeX - 5.7) * .27));
  float poeLipH = (poeLipY > 0. ? poeBow : 9.65) * (1. + .092 * poeFeatures.w)
    * max(.18, 1. - .53 * poeLipX * poeLipX);
  float poeLip = (1. - smoothstep(.62, 1.08, abs(poeLipY) / poeLipH)) *
    (1. - smoothstep(.76, 1.05, poeLipX)) * smoothstep(11., 21., poeP.z);
  float poeBlanch = poePulse.y;
  float poeHeat = poePulse.x * (1. - poeBlanch);
  float poeCrease = poeFace * poeFolds(poeChart,poeEye,poeLipY,poeFeatures.w,poeMeso.b);
  float poeNear = 1. - smoothstep(.67,2.75,length(fwidth(poeChart)));
  float poeFleck = poeNear * poeFace * (.66 + .34*poeFeatures.w);
  float poeCirculation = saturate(.87 * poeCheek + .91 * poeNose + .21 * poeBrow + .39 * poeSocket);
  poeBlood = poeFace * (poeMeso.b * (1. + .61*poeFleck) + poeCirculation * (.41 * poeHeat + .044 * poeFeatures.w)
    + .12 * poeLid + .18 * poeLip) + poeEar * (.21 + .22 * poeHeat);
  poeBlood *= 1. - .77 * poeBlanch;
  poeThin = saturate(poeEar + poeFace * (.78 * poeLip + .4 * poeNose + .53 * poeLid));
  vec3 poeAbsorb = vec3(.052, -.71, -.52) * max(0., poeBlood)
    + vec3(.75, .53, .08) * min(0., poeBlood) - vec3(.71, .97, 1.14) * poeMeso.a * poeFace;
  float poeGrain = poeFace * (1. - .83 * poeLip) * (1. - .64 * poeSocket);
  poeAbsorb -= vec3(.27, .38, .42) * poeGrain * (poeMicro.b + .36 * poeFine.b);
  poeAbsorb -= vec3(.63,.78,.86) * poeCrease * poeNear;
  poeAbsorb -= vec3(.51,.67,.69) * poeFleck * poeMeso.a;
  poeAbsorb += vec3(.032, .185, .249) * poeBlanch * poeSkin * (.4 + .6 * poeFace);
  diffuseColor.rgb *= exp(poeAbsorb);

  // Irregular film on the T-zone, isolated drops and a constantly damp
  // inner lip. The dry skin lobe and the surface water have different normals.
  float poeOil = saturate(.88 * poeNose + .46 * poeBrow + .19 * poeCheek);
  float poeDamp = poePulse.z * (.31 + .69 * poeOil);
  float poeBead = poeDamp * smoothstep(.38, .91, poeMicro.a);
  // A film pools against the lid and draws down the tear trough.
  float poeTrack = poeEye.x+8.2+.13*(poeEye.y+8.)+.44*sin(poeP.y*.79)+.71*poeMeso.r;
  float poeTrail = smoothstep(.63,.96,poePulse.w) * poeZone(vec2(poeTrack,poeEye.y+9.),vec2(.83,5.3));
  float poeWet = poeFace * saturate(.17 * poeOil + poeTrail + poeLip * (.38 + .29 * exp(-abs(poeLipY) * .26))
    + poeLid * (.31 + .51 * poePulse.w) + poeDamp * (.15 + .79 * poeFine.a) + poeBead);
  vec2 poeDepth = poeSlope(poeChart, poeMeso.rg) * (1.22 + .48 * vPoeBind.w) * poeFace;
  poeDepth += vec2(dFdx(poeCrease),dFdy(poeCrease)) * poeNear;
  vec2 poeDots = (poeMicro.rg - .5) + vec2(poeFine.g - .5, .5 - poeFine.r) * .42;
  poeDepth += poeSlope(poePores, poeDots) * poeGrain * (1.15 + .61 * poeNose);
  vec3 poeReliefN = poeRelief(poeDepth, nonPerturbedNormal);
  float poeWater = .17*poeBead + .22*poeTrail;
  vec3 poeDropletN = poeRelief(-vec2(dFdx(poeWater),dFdy(poeWater)), nonPerturbedNormal);
  normal = normalize(normal + poeReliefN);
  poeDermalNormal = normalize(mix(nonPerturbedNormal, normal, .32));
  clearcoatNormal = normalize(nonPerturbedNormal + .48 * poeReliefN + poeFace * poeDropletN);
  roughnessFactor = clamp(roughnessFactor + poeFace * (.073 * poeMicro.b - .115 * poeOil) - .131 * poeWet, .18, 1.);
  #include <lights_physical_fragment>
  material.clearcoat = poeWet;
  material.clearcoatF0 = vec3(.0204);
  material.clearcoatRoughness = clamp(.292 - .178 * poeWet + geometryRoughness, .117, .7);
  #ifdef USE_SHEEN
    material.sheenColor *= 1. - .76 * poeWet;
  #endif
`

export function scatter(f: PortraitFit, who: Principal) {
  const { p, face } = f
  const shapes = face.morphTargetDictionary!
  const centre = p.eyeL.clone().lerp(p.eyeR, .5)
  const eye = (p.eyeL.x - centre.x) * 1000, lip = (p.lips.y - centre.y) * 1000
  const features = [eye, lip, who === 'Fortunato' ? 26 : 23, Number(who === 'Fortunato')]
  const skin = complexionPlate(who, eye, lip), grain = follicles(who)
  // Only the cached template owns textures; its disposal means *last* user.
  face.material.addEventListener('dispose', () => { skin.dispose(); grain.dispose() })
  face.material.clearcoat = .1
  return (shader: Parameters<Material['onBeforeCompile']>[0]) => {
    shader.uniforms.poeFacePlate = { value: skin }
    shader.uniforms.poeFollicles = { value: grain }
    shader.uniforms.poeCentre = { value: centre }
    shader.uniforms.poeFeatures = { value: features }
    shader.vertexShader = 'uniform vec3 poeCentre;\nvarying vec4 vPoeBind, vPoeAction;\n' +
      shader.vertexShader.replace('#include <morphtarget_vertex>', /* glsl */`
        #include <morphtarget_vertex>
        vPoeBind = vec4(1000. * (position - poeCentre), min(1., 310. * length(transformed - position)));
        vPoeAction = vec4(morphTargetInfluences[${shapes.blink}], morphTargetInfluences[${shapes.smile}],
          morphTargetInfluences[${shapes.brow}], morphTargetInfluences[${shapes.grief}]);
      `)
    shader.fragmentShader = /* glsl */`
      varying vec4 vPoeBind, vPoeAction;
      uniform sampler2D poeFacePlate, poeFollicles;
      uniform vec4 poeFeatures;
    ` + shader.fragmentShader.replace('#include <lights_physical_pars_fragment>', diffusion)
      .replace('#include <lights_physical_fragment>', epidermis)
  }
}
