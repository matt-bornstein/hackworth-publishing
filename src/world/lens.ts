import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import type { Stage } from './stage'

const vertex = /* glsl */`
varying vec2 screenUv;
void main() {
  screenUv = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}`

const common = /* glsl */`
uniform sampler2D image;
uniform vec2 pixel;
varying vec2 screenUv;
float lightness(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
`

// Reconstruct the visible surface from depth, avoiding a normal pre-pass on
// all the foliage and skinned actors. The same half-resolution pass extracts
// HDR highlights into RGB and stores the contact shadow in alpha.
const contacts = common + /* glsl */`
uniform sampler2D depths;
uniform vec2 projectionScale;
uniform vec2 clipRange;
uniform float detailRadius;
vec3 pointAt(vec2 st) {
  float z = texture2D(depths, st).x;
  float d = clipRange.x * clipRange.y / mix(clipRange.y, clipRange.x, z);
  return vec3((st*2.-1.) * projectionScale, -1.) * d;
}
vec3 tangentAt(vec3 p, vec2 direction) {
  vec3 forward = pointAt(screenUv + direction) - p;
  vec3 reverse = p - pointAt(screenUv - direction);
  return abs(forward.z) < abs(reverse.z) ? forward : reverse;
}
float shade(vec3 p) {
  if (p.z < -26.) return 1.;
  vec3 dx = tangentAt(p, vec2(2.0*pixel.x, 0.));
  vec3 dy = tangentAt(p, vec2(0., 2.0*pixel.y));
  vec3 normal = normalize(cross(dx,dy) + vec3(0.,0.,1e-10));
  float rotation = 6.28319 * fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.00583))));
  vec2 offset = vec2(cos(rotation), sin(rotation));
  vec2 radius = min(vec2(.12), .5 * detailRadius / (projectionScale * -p.z));
  float occlusion = 0.;
  for (int i = 0; i < 12; ++i) {
    float d = (float(i)+.89) / 12.;
    vec3 delta = pointAt(screenUv + offset * radius * d*d) - p;
    float r = max(length(delta),.0001);
    float facing = max(0., (dot(delta,normal)-.003)/r-.065);
    occlusion += facing * (1.-smoothstep(detailRadius*.18, detailRadius, r));
    offset = mat2(-.73737,.67549,-.67549,-.73737) * offset;
  }
  return 1. - min(.63, .257 * occlusion) * (1. - smoothstep(13.,26.,-p.z));
}
void main() {
  vec3 sceneColor = max(vec3(0.), texture2D(image,screenUv).rgb);
  vec3 brights = min(sceneColor,vec3(5.)) * smoothstep(.77,2.4,lightness(sceneColor));
  gl_FragColor = vec4(brights, shade(pointAt(screenUv)));
}`

const spread = common + /* glsl */`
void main() {
  vec2 p = pixel * 1.36;
  vec4 b = texture2D(image,screenUv) * 4.;
  b += texture2D(image,screenUv+p) + texture2D(image,screenUv-p);
  b += texture2D(image,screenUv+vec2(p.x,-p.y)) + texture2D(image,screenUv+vec2(-p.x,p.y));
  gl_FragColor = b*.125;
}`

const print = (film?: string) => common + /* glsl */`
uniform sampler2D contactMap;
uniform sampler2D bloom;
uniform sampler2D halation;
uniform vec3 source;
uniform vec3 grade;
uniform float glow;
${film ? `uniform sampler2D depths;\n${film}\n` : ''}
// Filter high-contrast edges in the direction of their local tangent.
vec3 resolveEdges(vec2 p) {
  vec3 c = texture2D(image,p).rgb;
  vec3 e = texture2D(image,p+vec2(pixel.x,0.)).rgb;
  vec3 w = texture2D(image,p-vec2(pixel.x,0.)).rgb;
  vec3 n = texture2D(image,p+vec2(0.,pixel.y)).rgb;
  vec3 s = texture2D(image,p-vec2(0.,pixel.y)).rgb;
  float l = lightness(c);
  float edge = max(abs(lightness(e-w)),abs(lightness(n-s)));
  float local = lightness((e+w+n+s)*.25);
  if (edge < max(.055,.155*l) && abs(local-l) < max(.095,l*.24)) return c;
  vec2 tangent = vec2(lightness(n-s),lightness(w-e));
  vec2 dir = tangent * (.92/max(.0001, length(tangent))) * pixel;
  vec3 blend = .5*(texture2D(image,p+dir).rgb + texture2D(image,p-dir).rgb);
  return mix(c,blend,.54) * .86 + .035*(e+w+n+s);
}

void main() {
  vec2 p = screenUv;
  vec3 hdr = resolveEdges(p);
  vec4 detail = texture2D(contactMap,p);
  vec2 blur = pixel * 1.7;
  float ao = detail.a * .28 + .18 * (
    texture2D(contactMap,p+blur).a + texture2D(contactMap,p-blur).a +
    texture2D(contactMap,p+vec2(-blur.x,blur.y)).a + texture2D(contactMap,p+vec2(blur.x,-blur.y)).a
  );
  hdr *= mix(ao,1.,smoothstep(.43,1.41,lightness(hdr)));
  ${film ? 'vec3 color = expose(hdr,p);' : /* glsl */`vec3 glowColor = texture2D(halation,p).rgb;
  hdr += glow * (texture2D(bloom,p).rgb * .43 + glowColor * .93);
  // Sample bright gaps in the canopy, rather than painting rays over
  // foreground objects or illuminating the backs of buildings.
  if (source.z > .001) {
    vec2 ray = source.xy - p;
    float beams = 0.;
    for (int i = 1; i <= 8; ++i) {
      vec2 v = p + ray * (float(i)*.098);
      beams += min(1.,lightness(texture2D(bloom,v).rgb));
    }
    hdr += vec3(1.,.755,.477)*beams*source.z*.036*(1.-smoothstep(.16,1.16,length(ray)));
  }
  hdr *= grade;
  vec3 color = mix(vec3(lightness(hdr)),hdr,1.047);`}
  gl_FragColor = vec4(max(vec3(0.),color),1.);
  #include <tonemapping_fragment>
  ${film ? '' : 'gl_FragColor.rgb = gl_FragColor.rgb * 1.033 + vec3(.003,.006,.009) - .019;'}
  #include <colorspace_fragment>
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.00583)))) - .5;
  gl_FragColor.rgb += grain * .009;
}`

function buffer(depth: boolean) {
  return new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType, depthBuffer: depth,
    depthTexture: depth ? new T.DepthTexture(1,1,T.UnsignedIntType) : null,
  })
}

function filter(name: string, body: string, input: T.WebGLRenderTarget, more: Record<string,T.IUniform> = {}, toneMapped = false) {
  return new T.ShaderMaterial({
    name, uniforms: { image: { value: input.texture }, pixel: { value: new T.Vector2() }, ...more },
    vertexShader: vertex, fragmentShader: body, depthWrite: false, depthTest: false, toneMapped,
  })
}

/** A single scene render feeds the lens. No second geometry pass to gather
 * bright objects and no duplicate copy of character/foliage depth shaders. */
export class Lens {
  private frame = buffer(true)
  private half = buffer(false)
  private quarter = buffer(false)
  private eighth = buffer(false)
  private quad = new FullScreenQuad()
  private local = filter('Local occlusion', contacts, this.frame, {
    depths: { value: this.frame.depthTexture }, projectionScale: { value: new T.Vector2() },
    clipRange: { value: new T.Vector2() }, detailRadius: { value: .51 },
  })
  private light = filter('Light spread', spread, this.half)
  private haze = filter('Halation', spread, this.quarter)
  private grade = filter('Film response', print(), this.frame, {
    contactMap: { value: this.half.texture }, bloom: { value: this.quarter.texture },
    halation: { value: this.eighth.texture }, source: { value: new T.Vector3() },
    grade: { value: new T.Vector3() }, glow: { value: .25 },
  }, true)
  private stocks = new WeakMap<Stage,T.ShaderMaterial>()

  resize(w: number, h: number) {
    for (const [target, divisor] of [[this.frame,1],[this.half,2],[this.quarter,4],[this.eighth,8]] as const) {
      target.setSize(Math.max(1, Math.floor(w/divisor)), Math.max(1, Math.floor(h/divisor)))
    }
    this.local.uniforms.pixel.value.set(1/w,1/h)
    this.light.uniforms.pixel.value.set(2/w,2/h)
    this.haze.uniforms.pixel.value.set(5/w,5/h)
    this.grade.uniforms.pixel.value.set(1/w,1/h)
  }

  render(renderer: T.WebGLRenderer, stage: Stage, camera: T.PerspectiveCamera) {
    const source: T.Vector3 = this.grade.uniforms.source.value
    source.copy(stage.sun).transformDirection(camera.matrixWorldInverse)
    if (source.z < -.54 && stage.light !== 'rain' && !stage.late) {
      source.applyMatrix4(camera.projectionMatrix)
      source.set(.5+source.x*.5,.5+source.y*.5,stage.inside ? .37 : .57)
    } else source.set(0,0,0)
    const warm = stage.light === 'dusk' || stage.light === 'morning'
    this.grade.uniforms.grade.value.set(warm ? 1.054 : 1.007, 1, stage.late ? 1.04 : warm ? .941 : .984)
    this.grade.uniforms.glow.value = stage.late ? .294 : stage.inside ? .17 : .207
    const projection = camera.projectionMatrix.elements
    this.local.uniforms.projectionScale.value.set(1/projection[0],1/projection[5])
    this.local.uniforms.clipRange.value.set(camera.near,camera.far)
    this.local.uniforms.detailRadius.value = stage.inside ? .41 : .71
    renderer.setRenderTarget(this.frame)
    renderer.render(stage.scene,camera)
    this.apply(renderer,this.half,this.local)
    this.apply(renderer,this.quarter,this.light)
    this.apply(renderer,this.eighth,this.haze)
    this.apply(renderer,null,this.response(stage,camera))
  }

  // Bind the *current frame's* depth and shadows, including on the very
  // first render. No additional target or full-screen pass is needed.
  private response(stage: Stage, camera: T.PerspectiveCamera) {
    if (!stage.film) return this.grade
    stage.film.update(camera)
    const cached = this.stocks.get(stage)
    if (cached) return cached
    const stock = filter('Film response', print(stage.film.fragment), this.frame, {
      ...this.grade.uniforms, depths: this.local.uniforms.depths, ...stage.film.uniforms,
    }, true)
    this.stocks.set(stage, stock)
    stage.cleanup.push(() => {
      if (this.quad.material === stock) this.quad.material = this.grade
      this.stocks.delete(stage)
      stock.dispose()
    })
    return stock
  }

  private apply(renderer: T.WebGLRenderer, target: T.WebGLRenderTarget | null, material: T.ShaderMaterial) {
    renderer.setRenderTarget(target)
    this.quad.material = material
    this.quad.render(renderer)
  }

  release() {
    for (const target of [this.frame,this.half,this.quarter,this.eighth]) target.dispose()
  }
}
