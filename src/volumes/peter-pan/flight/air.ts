import * as T from 'three'
import { mix, tau, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import type { Visit } from '../story'
import { flightMarks } from './marks'

const { smoothstep } = T.MathUtils
const { sin,cos } = Math

// The celestial sphere is concentric with the set, not with the observer.
// Its disk, the silver lining in the clouds and the glints in the water
// all use the actual axis of the shadow light installed by illuminate().
const firmament = /* glsl */`
varying vec3 direction;
uniform vec3 horizon, zenith, source, lightTint;
uniform float day, gold;
void main() {
  vec3 d = normalize(direction);
  float height = max(0.,d.y);
  float disk = length(d-source);
  float halo = exp(-disk*5.);
  vec3 color = mix(horizon, zenith, 1.-exp(-4.36*height));
  vec3 sunset = vec3(.84,.25,.09)*exp(-abs(d.y-.107)*8.);
  color += gold * sunset * (.14 + halo);
  color += lightTint * ((.16+day*.57)*halo + 1.37*exp(-disk*54.));
  color += lightTint * (3.+day*4.) * (1.-smoothstep(.012,.013,disk));
  gl_FragColor = vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

// A periodic, four-octave volume; translating a cut through it never
// reveals a face of the box. Bake the octaves once, then filter in 3D.
function weatherField() {
  const n = 48, size = n**3, rng = random(1904)
  const data = new Float32Array(size)
  for (const step of [12,6,3,1]) {
    const cells = n/step, lobe = Float32Array.from({length:cells**3},rng)
    const at = (x: number, y: number, z: number) => lobe[x%cells + cells*(y%cells+cells*(z%cells))]
    const w = (i: number) => smoothstep(i%step,0,step)
    for (let k=0;k<size;k++) {
      const a = k%n, b = Math.floor(k/n)%n, c = Math.floor(k/n**2)
      const x = Math.floor(a/step), y = Math.floor(b/step), z = Math.floor(c/step)
      const row = (j: number, h: number) => mix(at(x,j,h),at(x+1,j,h),w(a))
      const plane = (h: number) => mix(row(y,h),row(y+1,h),w(b))
      data[k] += mix(plane(z),plane(z+1),w(c))*Math.sqrt(step)
    }
  }
  const field = new T.Data3DTexture(Uint8Array.from(data,v=>Math.min(255,30*v)),n,n,n)
  field.format = T.RedFormat
  field.minFilter = field.magFilter = T.LinearFilter
  field.wrapS = field.wrapT = field.wrapR = T.RepeatWrapping
  field.needsUpdate = true
  return field
}

// Ray through each actual cloud, in its own coordinates. Thin air at the
// bottom, a sunlit crown and a forward-scattering rim around denser folds.
// A chimney uses the same field, drawn up through a narrowing corkscrew.
const cloudVertex = /* glsl */`
varying vec3 entry, eye, key, bias;
uniform vec3 source;
void main() {
  mat4 frame = modelMatrix;
  #ifdef USE_INSTANCING
    frame *= instanceMatrix;
  #endif
  mat4 local = inverse(frame);
  eye = (local*vec4(cameraPosition,1.)).xyz;
  key = normalize(mat3(local)*source);
  bias = frame[3].xyz*.071;
  entry = position;
  gl_Position = projectionMatrix * viewMatrix * frame * vec4(position,1.);
}`
const cloudFragment = /* glsl */`
varying vec3 entry, eye, key, bias;
uniform highp sampler3D eddies;
uniform vec3 horizon, lightTint;
uniform float clock, day, strength;

float mass(vec3 p) {
  float h = p.y*.5+.5;
  #ifdef PLUME
    float turn = h*10.4-clock*1.34+bias.x;
    vec2 mid = vec2(-.57+1.02*h*h,0.) + h*vec2(.135*sin(turn),.24*cos(turn));
    vec2 dx = (p.xz-mid)*vec2(1.7,1.);
    float fade = 1.-smoothstep(.34,1.,h);
    vec3 cut = p*.66 + bias - clock*vec3(.013,.106,0.);
    float seed = texture(eddies,cut).r + .38*texture(eddies,cut*3.1).r;
    return fade * smoothstep(.24,.55, seed-length(dx)/(.124+.76*h));
  #else
    vec3 cut = p*vec3(.92,.47,.68) + bias - vec3(.021,.004,.002)*clock;
    float seed = texture(eddies,cut).r + .28*texture(eddies,cut*2.73).r;
    float body = seed + .316 - dot(p,p) - max(.41-h,0.)*.46;
    return smoothstep(.139,.57,body)*(1.-smoothstep(.79,.99,length(p)));
  #endif
}
void main() {
  vec3 ray = normalize(entry-eye);
  vec3 exitAt = (1.-sign(ray)*entry)/max(abs(ray),vec3(.00001));
  float end = min(exitAt.x,min(exitAt.y,exitAt.z));
  const int taps = 19;
  float stride = end/float(taps);
  float scatter = pow(max(dot(-ray,key),0.),4.);
  vec3 shade = horizon*.24+mix(vec3(.015,.024,.057),vec3(.24,.28,.34),day);
  float transmission = 1.;
  vec3 sum = vec3(0.);
  for (int i=0;i<taps;i++) {
    vec3 at = entry + ray*((float(i)+.5)*stride);
    float d = mass(at);
    if (d < .01) continue;
    float shell = 1.-mass(at + key*.19);
    float rim = .23*(at.y+1.) + shell*(.39+.77*scatter);
    vec3 light = shade + lightTint*(.14+.78*day)*rim;
    float absorb = 1.-exp(-d*stride*strength);
    sum += transmission*absorb*light;
    transmission *= 1.-absorb;
    if (transmission<.012) break;
  }
  float a = 1.-transmission;
  if (a<.002) discard;
  gl_FragColor = vec4(sum/a,a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

function lightAt(v: Visit, p: number) {
  if (v.venue==='roofs') return {day:0,gold:0}
  if (v.chapter===1) return {day:.88-.48*smoothstep(p,19.5,20.9),gold:.82}
  if (v.venue==='island') {
    // “It came as the arrows went”, followed by several separate losses
    // of light: fear, the huddle, finally the stillness inside the hat.
    const afterglow = 1-smoothstep(p,49.7,51)
    const dusk = 1-smoothstep(p,51,56)
    return {day:.71*afterglow+.19*dusk+.064*(1-smoothstep(p,98,118)),gold:afterglow}
  }
  // John's third night, hunger in the sunlight, then the colder sky
  // where Wendy tries to keep Peter from forgetting her.
  const day = .17+.74*smoothstep(p,6.74,7.09)-.58*smoothstep(p,7.12,7.35)
    +.67*smoothstep(p,7.4,7.86)-.61*smoothstep(p,23.8,26.4)+.36*smoothstep(p,30,32)
  return {day,gold:.74*(1-smoothstep(p,9,12))+.61*smoothstep(p,30,32)}
}

export type Air = ReturnType<typeof air>
export function air(s: Stage, v: Visit) {
  const rng = random(472)
  const u = {
    horizon:{value:new T.Color()}, zenith:{value:new T.Color()}, source:{value:s.sun},
    lightTint:{value:new T.Color()}, day:{value:0}, gold:{value:0}, clock:{value:0},
  }
  const vault = new T.Mesh(new T.SphereGeometry(212,96,48),new T.ShaderMaterial({
    side:T.BackSide, uniforms:u,
    vertexShader:'varying vec3 direction; void main(){direction = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:firmament,
  }))
  vault.name = 'From silver to amber · the turning sky'
  s.scene.add(vault)
  const stars = new T.BufferGeometry(), pos: number[] = [], color: number[] = []
  for (let i=0;i<1460;i++) {
    const az = tau*rng(), y = .055+.945*rng(), r = Math.sqrt(1-y*y)
    const brightness = (.61+1.49*rng()**4)*smoothstep(y,.044,.17)
    pos.push(191*sin(az)*r,191*y,191*cos(az)*r)
    color.push(brightness,brightness*(.8+.2*rng()),brightness*(.67+.5*rng()))
  }
  stars.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  stars.setAttribute('color',new T.Float32BufferAttribute(color,3))
  const pinpricks = new T.PointsMaterial({
    size:1.47,sizeAttenuation:false,vertexColors:true,transparent:true,depthWrite:false,fog:false,
  })
  s.scene.add(new T.Points(stars,pinpricks))

  const eddies = {value:weatherField()}, cell = new T.BoxGeometry(2,2,2)
  s.cleanup.push(()=>eddies.value.dispose())
  function bank(name: string, plume: boolean, opacity: number) {
    const mat = new T.ShaderMaterial({
      defines:plume?{PLUME:1}:{},uniforms:{...u,eddies,strength:{value:opacity}},
      transparent:true,depthWrite:false,vertexShader:cloudVertex,fragmentShader:cloudFragment,
    })
    const g = group(s.live)
    g.name = name
    return (p: P, size: P) => {
      const clump = new T.Mesh(cell,mat)
      clump.name = name
      clump.position.set(...p)
      clump.scale.set(...size)
      g.add(clump)
      return clump
    }
  }
  const billow = bank('The upper trades · banks of cloud',false,v.venue==='roofs'?1.25:2.65)
  for (let i=0;i<31;i++) {
    const a = i*2.4, r = 61+88*rng()
    const y = 6+33*rng(), h = Math.min(y*.73,3+10*rng())
    billow([r*sin(a),y,r*cos(a)],[11+27*rng(),h,9+14*rng()])
  }
  if (v.venue==='wind') {
    for (const [x,y,z] of [[-31,6,-12],[27,4,-15],[13,8,28],[-21,8,18]]) {
      billow([x,y,z],[11,4.5,5.4])
    }
    if (v.start<26 && v.end>24) {
      const graze = bank('A cloud in the way',false,1.87)(flightMarks.cloud,[1.86,1.27,1.44])
      s.script!.details.push((_,line)=>{
        const p = line-40000
        const approach = smoothstep(p,24.51,24.77), away = smoothstep(p,25.68,26.03)
        graze.material.uniforms.strength.value = 1.87*approach*(1-away)
        graze.visible = approach>0 && away<1
        graze.position.x = flightMarks.cloud[0]-.85*(1-approach)+3.5*away
      })
    }
  }
  const plume = bank('Smoke · the first curl above the fire',true,3.4)
  function smoke([x,y,z]: P, h: number) {
    const w = h*.51
    return plume([x+w*.57,y+h/2,z],[w,h*.5,h*.31])
  }
  let key: T.DirectionalLight | undefined, fill: T.HemisphereLight | undefined
  const tint = new T.Color()
  s.script!.details.push((t,line)=>{
    const {day,gold} = lightAt(v,line-v.chapter*10000)
    u.clock.value = t
    u.day.value = day
    u.gold.value = gold
    const horizon = u.horizon.value.setHex(0x334f77).lerp(tint.setHex(0xc2ddea),day).lerp(tint.setHex(0xf8bb87),gold)
    u.zenith.value.setHex(0x081431).lerp(tint.setHex(0x4088be),day).lerp(tint.setHex(0x445692),gold*.72)
    u.lightTint.value.setHex(0xa7cdff).lerp(tint.setHex(0xfff1d6),day).lerp(tint.setHex(0xffb25b),gold*.88)
    pinpricks.opacity = .82*(1-smoothstep(day,0,.6))
    if (s.scene.fog instanceof T.FogExp2) {
      s.scene.fog.color.copy(horizon)
      s.scene.fog.density = v.venue==='roofs'?.0081:.0065
    }
    key ??= s.scene.children.find(o=>o instanceof T.DirectionalLight && o.castShadow) as T.DirectionalLight
    fill ??= s.scene.children.find(o=>o instanceof T.HemisphereLight) as T.HemisphereLight
    key.color.copy(u.lightTint.value)
    key.intensity = .98+day*2.32
    fill.color.setHex(0x658dbe).lerp(tint.setHex(0xd0eaff),day)
    fill.groundColor.setHex(0x6b533f).lerp(tint.setHex(0xd3b586),day)
    s.exposure = 1.12-day*.09
  })
  return {smoke,day:u.day,lightTint:u.lightTint}
}
