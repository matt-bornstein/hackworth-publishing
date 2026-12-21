import { Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace } from 'three'
import type { Portrait, PortraitFit } from '../portrait'
import { ease } from './cut'

const { abs, sin, cos, max, min, exp } = Math

// Use the spare fourth vertex byte for a continuous skin chart, also
// interpolated by the close-up worker. Atlas alpha still cuts lashes and brows.
// 1 = keep (teeth, lashes, etc), .9 = beard, .7 = skin, .5 = bare scalp.
const grade = /* glsl */`
  #if defined( USE_MAP ) && defined( USE_COLOR_ALPHA )
    float chart = vColor.a;
    float scalp = clamp((.7 - chart) * 5., 0., 1.);
    vec3 skin = diffuse * mix(sampledDiffuseColor.rgb / castGround, vec3(1.), scalp);
    vec2 cell = vMapUv * vec2(1760., 1500.);
    float grain = fract(52.982 * fract(dot(floor(cell), vec2(.06711, .00583))));
    float closeUp = 1. - smoothstep(.38, 1.1, max(fwidth(cell).x, fwidth(cell).y));
    float shadow = mix(.33, grain > .76 ? .76 : .2, closeUp);
    skin *= 1. - vec3(.93, .86, .68) * shadow * castBeard * clamp((chart - .703) * 5., 0., 1.);
    diffuseColor.rgb = (chart > .95 ? sampledDiffuseColor.rgb : skin) * vColor.rgb;
  #else
    #include <color_fragment>
  #endif
`

// The scalp, cheeks and ears form one continuous island. Isolate it using
// connectivity rather than atlas offsets (these differ between donors).
function skinIsland({ face }: PortraitFit) {
  const { index, attributes: { position } } = face.geometry
  const island = Uint16Array.from({ length: position.count }, (_, i) => i)
  function root(i: number): number {
    while (i !== island[i]) i = island[i] = island[island[i]]
    return i
  }
  const vertices = index!.array
  let top = 0
  for (let i = 0; i < vertices.length; i += 3) {
    const a = vertices[i], b = vertices[i + 1], c = vertices[i + 2]
    island[root(a)] = root(b)
    island[root(c)] = root(b)
    if (position.getY(a) > position.getY(top)) top = a
  }
  const skin = root(top)
  return (i: number) => root(i) === skin
}

function eyes({ eyes, p, role }: PortraitFit, iris: number) {
  // Project in the old orbital frame, before changing eye shape and spacing:
  // the iris then travels with its socket and turns on that socket's new pivot.
  const { position, uv } = eyes.geometry.attributes
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), at = x > 0 ? p.eyeL : p.eyeR
    uv.setXY(i, .5 + (x - at.x) / .038, .5 + (position.getY(i) - at.y) / .038)
  }
  const d = 128, pixels = new Uint8Array(4 * d * d)
  for (let i = 0; i < d * d; i++) {
    const x = (i % d) - 63.5, y = (i >> 7) - 63.5
    const r = Math.hypot(x, y), a = Math.atan2(y, x)
    const dark = r < 8.8
    const fibre = cos(71 * a + sin(27 * a) + .14 * r) + .48 * sin(167 * a - .14 * r)
    const ink = dark ? 0x09090e : r < 20.3 ? iris : r < 22.1 ? 0x2a2225 : 0xf5ebe4
    const light = dark ? 1 : r > 22 ? 1 - .29 * ease(23, 53, r) : 1 + .14 * fibre - .22 * cos(.48 * r)
    for (let j = 0; j < 3; j++) pixels[4 * i + j] = min(255, light * ((ink >> (16 - j * 8)) & 255))
    pixels[4 * i + 3] = 255
  }
  const map = new DataTexture(pixels, d, d)
  map.name = `${role} · iris`
  map.colorSpace = SRGBColorSpace
  map.magFilter = LinearFilter
  map.minFilter = LinearMipmapLinearFilter
  map.generateMipmaps = map.needsUpdate = true
  eyes.material.map = map
}

export function colourStudy(f: PortraitFit, spec: Pick<Portrait, 'study' | 'young' | 'stubble'>, midtone: number) {
  const { role, p, face } = f
  const [tone, iris, years] = spec.study.pigment
  eyes(f, iris)
  const age = spec.young ? 0 : ease(28, 73, years)
  const beard = spec.young ? 0 : min(1, max(0, spec.stubble ?? 0))
  // Divide out the atlas midtone in linear light before applying the new complexion.
  const { material } = face, base = new Color(midtone)
  material.name = `${role} · skin`
  material.color.set(tone)
  material.userData.stubble = { value: beard }
  material.onBeforeCompile = function (shader) {
    shader.uniforms.castGround = { value: base }
    shader.uniforms.castBeard = this.userData.stubble
    shader.fragmentShader = 'uniform vec3 castGround;\nuniform float castBeard;\n' +
      shader.fragmentShader.replace('#include <color_fragment>', grade)
  }
  material.roughness = .59 + age * .14
  material.normalScale.setScalar(.35 + .36 * age)
  const { position, color } = face.geometry.attributes
  const skull = skinIsland(f), shade = new Color(), clear = new Color()
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
    const w = abs(x), skin = skull(i)
    const h = y - p.eyeL.y, u = y - p.lips.y, d = z - p.eyeL.z
    // Preserve gum, tongue, lashes, brows and teeth pigmentation.
    if (!skin && h > -.125 && w < .12 && d > -.072) continue
    shade.fromBufferAttribute(color, i)
    let field = .7
    if (skin) {
      // Both diffuse and baked vertex shading carry a trace of the old cut.
      // Neutralise both right down to the nape, even on a bare scalp.
      const cap = max(ease(.032, .061, h), ease(.021, .091, -d) * ease(-.092, -.048, h))
      const weather = .94 + .034 * sin(287 * x + 7 * cos(h * 58)) * cos(h * 224 - 93 * d)
      shade.lerp(clear.setScalar(weather), cap)
      const cheek = exp(-(((w - .048) / .027) ** 2 + ((h + .03) / .016) ** 2))
      const tired = exp(-(((w - .031) / .022) ** 2 + ((h + .012) / .009) ** 2))
      const shadow = .12 + .25 * age
      shade.g *= 1 - .12 * cheek
      shade.b *= 1 - .11 * cheek
      if (d > -.019) shade.multiplyScalar(1 - shadow * tired)
      const scruff = ease(-.057, -.01, d) * ease(.03, .061, -h) *
        max(ease(.012, .021, abs(u)), ease(.023, .033, w))
      field += .2 * (beard * scruff - cap)
    }
    color.setXYZW(i, shade.r, shade.g, shade.b, field)
  }
}
