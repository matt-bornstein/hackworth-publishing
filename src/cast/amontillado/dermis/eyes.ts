import { SRGBColorSpace, type Material } from 'three'
import { bell, ease, mix, tau } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import type { Principal } from '../sittings'
import { byte, field, plate, seed, Wash } from './plate'

const { PI, atan2, sin, cos, hypot } = Math

// A separate 38 mm plate for each globe. These colours are in sRGB. Neither
// the glint nor the shadow of the upper lid belongs in the rotating map.
function irises(who: Principal, iris: number) {
  const n = 512, pixels = new Uint8Array(8 * n * n), florid = who === 'Fortunato'
  const red = iris >> 16, green = (iris >> 8) & 255, blue = iris & 255
  for (const side of [-1, 1]) {
    const random = seed((florid ? 18723 : 48643) + side)
    const noise = field(random), vessels = new Wash(n, 38), flecks = new Wash(n, 38)
    for (let j = 0; j < (florid ? 94 : 51); j++) {
      const a = j % 3 ? PI * (j % 2) + (random() - .5) * 1.17 : random() * tau
      const r = 13.4 + random() * 3.5, turn = .54 * (random() - .5)
      vessels.vessel(random, cos(a) * r, sin(a) * r, a + PI + turn, r - 7.3 + random() * 3.4,
        .06 + random() ** 1.4 * (florid ? .129 : .089), .32 + random() * .61, 2)
    }
    for (let j = 0; j < 106; j++) {
      const a = random() * tau, r = 2.7 + random() * 2.7
      flecks.spot(r * cos(a), r * sin(a), .07 + .24 * random(), random() - .4, .54 + random())
    }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = x + n * y, u = (x + .5) / n, v = (y + .5) / n
      const a = (u - .5) * 38, b = (v - .5) * 38, r = hypot(a, b)
      const t = atan2(b, a) / tau
      const grain = noise(u, v, 185)
      const root = ease(6.1, 14, r), nasal = ease(5.8, 13, -side * a)
      const limb = bell(r, 6.08, .78)
      const net = vessels.values[i] * ease(5.88, 7.25, r)
      const tint = .92 * root + .39 * nasal + .11 * noise(u, v, 19)
      const wash = 7 * grain - 17 * limb - 14 * tint
      let R = 229 + wash - 18 * net
      let G = 222 + wash - tint * (florid ? 39 : 22) - net * (florid ? 101 : 67)
      let B = 213 + wash + 11 * limb - tint * (florid ? 34 : 21) - net * (florid ? 82 : 58)
      if (r < 6.42) {
        // Irregular collarette, pale radial trabeculae over dark crypts,
        // concentric contraction furrows and a softly feathered limbus.
        const ray = t + .016 * noise(t, r * .19, 27, 6) + .005 * sin(2.1 * r)
        const spoke = noise(ray, r * .125, 146, 5), filament = noise(ray, r * .12, 251, 7)
        const sector = noise(ray, r * .22, 13, 3)
        const ring = 3.28 + .61 * noise(t, 0, 46) + .18 * noise(t, 0, 113) + .37 * sector
        const crypt = bell(r, ring + .25, .55) * ease(.025, .34, noise(ray, r * .1, 62, 5))
        const furrow = ease(3.84, 5.25, r) * sin(23 * r + noise(t, r, 27, 3) * 3) * (.57 + sector)
        const umber = ease(ring + .74, ring - .34, r) * (.67 + .79 * sector) + .32 * bell(r, ring, .18)
        const shade = 1 + .31 * sector + .57 * spoke + .44 * filament + .12 * grain + .098 * furrow - .43 * crypt
          + .79 * flecks.values[i] - (florid ? .46 : .57) * ease(4.97, 5.77, r + .18 * spoke)
          - .28 * bell(r, 2.23, .17)
        const pupil = ease(2.03, 2.19, r + .054 * filament), white = ease(5.67, 6.4, r + .07 * spoke)
        R = mix(mix(10, (red + 26 * umber - 6) * shade, pupil), R, white)
        G = mix(mix(8, (green + (florid ? -9 : 8) * umber) * shade, pupil), G, white)
        B = mix(mix(10, (blue - 11 * umber + 4) * shade, pupil), B, white)
      }
      const k = 4 * (x + (side > 0 ? n : 0) + 2 * y * n)
      pixels[k] = byte(R / 255)
      pixels[k + 1] = byte(G / 255)
      pixels[k + 2] = byte(B / 255)
      pixels[k + 3] = 255
    }
  }
  const map = plate(`${who} · irises and conjunctiva`, pixels, n * 2, n)
  map.colorSpace = SRGBColorSpace
  return map
}

const frame = /* glsl */`
  varying mat3 vPoeOptic;
  varying vec2 vPoeSocket;
`

// The socket stays with the skull, whereas the lens rotates on its own joint.
// Both transforms come from this frame's skin matrices, even on a direct seek.
const orientation = /* glsl */`
  float poeSide = sign(position.x);
  vec3 poeOrigin = poeSide > 0. ? poeLeftEye : poeRightEye;
  mat3 poeTurn = mat3(1.);
  mat3 poeHead = mat3(1.);
  #ifdef USE_SKINNING
    poeTurn = mat3(skinMatrix);
    poeHead = mat3(bindMatrixInverse * getBoneMatrix(poeHeadJoint) * bindMatrix);
  #endif
  vPoeSocket = (transpose(poeHead) * poeTurn * (position - poeOrigin)).xy * vec2(poeSide, 1.) * 1000.;
  mat3 poeFrame = normalMatrix * poeTurn;
  vPoeOptic = mat3(normalize(poeFrame[0]), normalize(poeFrame[1]), normalize(poeFrame[2]));
`

// A recessed iris seen through a convex, refracting 7.8 mm anterior surface.
// The existing globe has a hollow iris; using *its* normals for the outside
// of the tear film would turn the reflected flambeau inside out.
const lens = /* glsl */`
  vec2 poeScale = vec2(76., 38.);
  vec2 poeQ = (vMapUv - vec2(vMapUv.x < .5 ? .25 : .75, .5)) * poeScale;
  float poeR = length(poeQ);
  float poeZ = sqrt(max(.01, 7.8 * 7.8 - dot(poeQ, poeQ)));
  vec3 poeDome = normalize(vec3(poeQ, poeZ));
  vec3 poeRay = refract(transpose(vPoeOptic) * -normalize(vViewPosition), poeDome, 1. / 1.376);
  float poeLens = 1. - smoothstep(5.05, 6.64, poeR);
  float poeDepth = max(0., poeZ - 4.8) * poeLens;
  vec2 poeOffset = poeRay.xy * (poeDepth / max(.51, -poeRay.z));
  // The dark opening changes size behind the front of the cornea.
  // Remap only the radial fibres: neither sclera nor limbus is stretched.
  vec2 poeAt = poeQ + poeOffset;
  float poeRadius = length(poeAt);
  float poeInner = min(1., poeRadius / poePupil);
  float poeOuter = saturate((6.08 - poeRadius) / (6.08 - poePupil));
  poeOffset += poeAt / max(.001,poeRadius) * (2.11 - poePupil) * poeInner * poeOuter;
  vec3 poePigment = texture2D(map, vMapUv + poeOffset / poeScale).rgb;
  float poeHood = smoothstep(-3.3, 3.45, vPoeSocket.y + .012 * pow2(vPoeSocket.x - 1.8));
  float poeCorner = smoothstep(5.4, 11.1, -vPoeSocket.x);
  float poeInflamed = (1. - poeLens) * (.45 + .55 * poeCorner) * poePulse.x * (1. - poePulse.y);
  poePigment *= 1. - vec3(.035, .25, .21) * poeInflamed;
  float poePool = 1. - smoothstep(-6., -1.5, vPoeSocket.y);
  float poeFilm = (.007 + .022 * poeRheum + (.031 + .11 * poePool) * poePulse.w);
  poePigment = mix(poePigment, vec3(.21, .204, .189), poeFilm);
  diffuseColor.rgb *= poePigment * (1. - .42 * poeHood - .13 * poeCorner);
`

const cornea = /* glsl */`
  normal = normalize(mix(normal, vPoeOptic * normalize(vec3(-.052 * poeQ, 1.)), .87 * poeLens));
  clearcoatNormal = normalize(mix(clearcoatNormal, vPoeOptic * poeDome, poeLens));
  #include <lights_physical_fragment>
  material.clearcoatF0 = vec3(.0204);
  material.clearcoat = (.80 + .16 * poePulse.w + .035 * poeRheum) * (1. - .33 * poeHood);
  // Integrate the highlight over the projected footprint of a pixel. The
  // glints come from Three's shadowed lights and the actual environment.
  float poeFootprint = min(.55, length(fwidth(clearcoatNormal)));
  material.clearcoatRoughness = sqrt(.013 + .31 * poeFootprint + .009 * (1. - poeLens));
`

export function glaze(f: PortraitFit, who: Principal, iris: number) {
  const { eyes, p, ids } = f, { position, uv } = eyes.geometry.attributes
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), pivot = x > 0 ? p.eyeL : p.eyeR
    uv.setXY(i, (x > 0 ? .75 : .25) + (x - pivot.x) / .076, .5 + (position.getY(i) - pivot.y) / .038)
  }
  eyes.material.map?.dispose()
  eyes.material.map = irises(who, iris)
  eyes.material.roughness = .38
  eyes.material.specularIntensity = .18
  eyes.material.clearcoat = .86
  return (shader: Parameters<Material['onBeforeCompile']>[0]) => {
    shader.uniforms.poeLeftEye = { value: p.eyeL }
    shader.uniforms.poeRightEye = { value: p.eyeR }
    shader.uniforms.poeHeadJoint = { value: ids.head }
    shader.uniforms.poeRheum = { value: Number(who === 'Fortunato') }
    shader.vertexShader = frame + 'uniform vec3 poeLeftEye, poeRightEye;\nuniform float poeHeadJoint;\n' +
      shader.vertexShader.replace('#include <skinnormal_vertex>', `#include <skinnormal_vertex>\n${orientation}`)
    shader.fragmentShader = frame + 'uniform float poeRheum, poePupil;\n' + shader.fragmentShader
      .replace('#include <map_fragment>', lens)
      .replace('#include <lights_physical_fragment>', cornea)
  }
}
