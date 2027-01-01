import * as T from 'three'
import type { Stage } from '../../world/stage'
import { random } from '../../world/workshop'

const size = 512
let master: Uint8Array | undefined

// A tile of cold-pressed paper. Lay overlapping, wet, elliptical brush marks
// on the laid fibres. Pigment collects at a stroke's drying edge, not in the
// middle. Wrap the deposits themselves, not just the finished texture.
function paper() {
  if (!master) {
    const pixels = size * size, rand = random(1902)
    const wash = new Float32Array(pixels), rim = wash.slice(), fibre = wash.slice()
    const index = (x: number, y: number) => (x & (size - 1)) + size * (y & (size - 1))
    function stroke(x: number, y: number, w: number, h: number, tilt: number, dry: boolean) {
      const c = Math.cos(tilt), s = Math.sin(tilt), dye = rand() - .5
      const rx = Math.ceil(Math.abs(c*w) + Math.abs(s*h)), ry = Math.ceil(Math.abs(s*w) + Math.abs(c*h))
      for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) {
        const u = (c*i + s*j)/w, v = (c*j - s*i)/h
        const d = u*u + v*v
        if (d >= 1) continue
        const k = index(x+i, y+j)
        if (dry) fibre[k] += (1-d) * dye
        else {
          wash[k] += dye * Math.min(1, (1-d)*3)
          rim[k] += Math.max(0, 1 - 7*Math.abs(d-.84)) * Math.abs(dye)
        }
      }
    }
    for (let i = 0; i < 25000; i++) {
      const x = Math.floor(rand()*size), y = Math.floor(rand()*size)
      if (i < 2100) {
        const w = 3 + 38*rand()**3
        stroke(x,y,w,w*(.22+rand()*.54),.55*rand()-.68,false)
      } else stroke(x,y,1.8+rand()*7,.48+rand(),rand()*Math.PI,true)
    }
    const data = new Uint8ClampedArray(4*pixels)
    for (let k = 0; k < pixels; k++) {
      data[4*k] = 128 + 61*wash[k]
      data[4*k+1] = 186*rim[k]
      data[4*k+2] = 128 + 87*fibre[k] + 74*(rand()-.5)
      data[4*k+3] = 255
    }
    master = new Uint8Array(data.buffer)
  }
  const sheet = new T.DataTexture(master, size, size)
  sheet.name = 'Potter · cold-pressed paper and drying washes'
  sheet.wrapS = sheet.wrapT = T.RepeatWrapping
  sheet.minFilter = T.LinearMipmapLinearFilter
  sheet.magFilter = T.LinearFilter
  sheet.anisotropy = 4
  sheet.generateMipmaps = sheet.needsUpdate = true
  return sheet
}

// Object-space strokes stay on a running coat, and on leaves as the wind
// bends them. The nib uses the original form normal, not the woven relief;
// otherwise the warp and weft turn black at a distance. This underpainting
// also runs in the direct (no floating point render target) path.
const pigment = /* glsl */`
{
  vec3 wet = texture2D(potterPaper, potterUV * .63).rgb;
  vec3 dry = texture2D(potterPaper, potterUV.yx * 2.77 + .26).rgb;
  float stain = .21*(wet.r-.5) + .18*(dry.r-.5) - .18*wet.g - .11*dry.g + .11*(dry.b-.5);
  vec3 pigment = max(vec3(0.), outgoingLight + .105*diffuseColor.rgb);
  float tone = dot(pigment, vec3(.24,.65,.11));
  float page = smoothstep(.018,.4,tone);
  pigment = .97*pigment + .158*sqrt(pigment);
  pigment += mix(vec3(.012,.014,.019),vec3(.057,.053,.039),page);
  pigment *= 1. + stain*(1.-.64*smoothstep(.42,1.7,tone));
  float cosine = abs(dot(normalize(vViewPosition), nonPerturbedNormal));
  float outline = 1. - smoothstep(.018,.19 + .13*wet.r,cosine);
  float nib = outline * (.56+.34*dry.b) * (1. - smoothstep(5.,24.,length(vViewPosition)));
  vec3 sepia = min(pigment,vec3(.088,.046,.028) * (.72 + wet.r));
  outgoingLight = mix(pigment,sepia,nib);
}
#include <opaque_fragment>
`

function brush(m: T.Material, sheet: T.DataTexture) {
  const previous = m.onBeforeCompile.bind(m), key = m.customProgramCacheKey()
  m.onBeforeCompile = (shader, renderer) => {
    previous(shader, renderer)
    shader.uniforms.potterPaper = { value: sheet }
    shader.vertexShader = 'varying vec2 potterUV;\n' + shader.vertexShader.replace('#include <uv_vertex>', `
      #include <uv_vertex>
      vec3 laid = position;
      #ifdef USE_INSTANCING
        laid = (instanceMatrix * vec4(laid, 1.)).xyz;
      #endif
      potterUV = vec2(laid.x + .47*laid.z, laid.y - .89*laid.z + .13*laid.x);
    `)
    shader.fragmentShader = 'varying vec2 potterUV;\nuniform sampler2D potterPaper;\n' +
      shader.fragmentShader.replace('#include <opaque_fragment>', pigment)
  }
  m.customProgramCacheKey = () => `watercolour:${key}`
}

// A very thin, broken brown pen line on the *near* side of an occlusion.
// Depth in metres distinguishes e.g. a whisker from a painted stripe.
// Subtract the opposed slope so the flat ground isn't inked at the horizon.
const pen = /* glsl */`
uniform vec2 potterClip;
uniform sampler2D potterPaper;
float distanceOnPage(vec2 uv) {
  float z = texture2D(depths,uv).r;
  return potterClip.x * potterClip.y / mix(potterClip.y,potterClip.x,z);
}
float edgeOfPage(vec2 uv, vec2 stepUV, float z) {
  vec2 ds = vec2(distanceOnPage(uv + stepUV),distanceOnPage(uv - stepUV)) - z;
  return max(0., max(ds.x,ds.y) - abs(min(ds.x,ds.y)));
}
vec3 expose(vec3 radiance, vec2 uv) {
  vec3 paper = texture2D(potterPaper,gl_FragCoord.xy/512.).rgb;
  float z = distanceOnPage(uv);
  vec2 nib = pixel * (1.25 + .61*paper.r);
  float edge = max(edgeOfPage(uv,vec2(nib.x,0.),z),edgeOfPage(uv,vec2(0.,nib.y),z));
  float ink = smoothstep(.002,.018,edge/max(z,.15)) * (1.-smoothstep(6.,32.,z));
  vec3 wash = texture2D(halation,uv).rgb;
  radiance += glow*(.42*texture2D(bloom,uv).rgb + .68*wash);
  vec3 colour = mix(radiance * grade, vec3(lightness(radiance)),.059);
  colour *= vec3(1.04,1.005,.936) * (1. + .079*(paper.b-.5) + .051*(paper.r-.5) - .04*paper.g);
  vec3 line = min(colour,vec3(.079,.043,.026) * (.68 + paper.r));
  return mix(colour,line,ink * (.51 + .41*paper.b));
}`

export function watercolour(s: Stage) {
  const sheet = paper()
  const clip = new T.Vector2()
  s.film = {
    fragment: pen, uniforms: { potterClip: { value: clip }, potterPaper: { value: sheet } },
    update: camera => { clip.set(camera.near,camera.far) },
  }
  // Include the fitted company, all LODs, the discovery and the batched
  // scenery. The shared microfinish then wraps these very same materials.
  s.cast.push(Promise.all(s.cast).then(() => {
    const seen = new Set<T.Material>()
    const furniture = new Map<T.Material,T.Material>()
    function local(m: T.Material) {
      // Unlike the stage workshop, the furniture atelier caches the stand's
      // stock across books. Never put a Potter shader on the shared copy.
      if (!m.name.startsWith('Atelier · ')) return m
      if (!furniture.has(m)) furniture.set(m, m.clone())
      return furniture.get(m)!
    }
    s.scene.traverse(node => {
      if (!(node instanceof T.Mesh)) return
      node.material = Array.isArray(node.material) ? node.material.map(local) : local(node.material)
      for (const m of [node.material].flat()) {
        if (seen.has(m) || m.transparent || !(m instanceof T.MeshStandardMaterial || m instanceof T.MeshLambertMaterial)) continue
        seen.add(m)
        brush(m, sheet)
      }
    })
  }))
  s.cleanup.push(() => sheet.dispose())
}
