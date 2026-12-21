import {
  AdditiveBlending, Color, CylinderGeometry, Data3DTexture, DoubleSide, DynamicDrawUsage,
  InstancedMesh, LinearFilter, Mesh, MeshBasicMaterial, Object3D, OctahedronGeometry,
  PlaneGeometry, RepeatWrapping, ShaderMaterial, Vector3, type PointLight,
} from 'three'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { clamp, mark, mount } from './bench'
import { brand, paired } from './brand'

const { sin, cos, max, min, PI } = Math

const vertex = /* glsl */`
  varying vec3 entry, eye;
  void main() {
    entry = position;
    eye = (inverse(modelViewMatrix) * vec4(0.,0.,0.,1.)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`

const field = /* glsl */`
  uniform highp sampler3D flow;
  uniform float phase, draught, strength;
`

// Integrate emission through a 70 mm wide volume. Both the hot inner tongues
// and the sooty envelope move in the same rising three-dimensional flow.
// In particular the fire has no cards that turn to face the observer.
const flame = field + /* glsl */`
  varying vec3 entry, eye;
  void main() {
    vec3 ray = normalize(entry-eye);
    float a = dot(ray.xz,ray.xz), b = dot(ray.xz,entry.xz);
    float c = dot(entry.xz,entry.xz) - .035*.035;
    float rim = a < .00001 ? 1. : (sqrt(max(0.,b*b-a*c))-b)/a;
    float endCap = (ray.y>0. ? .174-entry.y : entry.y+.006)/max(.00001,abs(ray.y));
    const int slices = 36;
    float ds = max(0.,min(endCap,rim))/float(slices);
    float clear = 1.;
    vec3 emission = vec3(0.);
    for (int i=0; i<slices; ++i) {
      vec3 p = entry+(float(i)+.5)*ds*ray;
      float y = (p.y+.006)/.18;
      vec3 plume = p*vec3(1.78,1.49,1.78)-vec3(.04*phase,.71*phase,.02*phase);
      vec3 roll = textureLod(flow,plume,0.).rgb-.5;
      vec3 curl = textureLod(flow,plume*2.82+roll*.052,0.).rgb-.5;
      float eddies = textureLod(flow,plume*6.17+curl*.08,0.).a-.5;
      float bend = y*(.014*draught+.006*sin(10.*y-7.1*phase));
      vec2 q = p.xz-vec2(bend,.004*y*cos(8.*y-5.22*phase));
      q += (.003+.022*y)*roll.xz + .005*curl.xy;
      float h = y+.22*roll.y+.119*curl.z+.082*eddies;
      float width = .024*(1.-.57*y)*(1.-smoothstep(.45,1.,h));
      float wall = 1.-smoothstep(.64,.99,length(p.xz)/.035);
      float fuel = smoothstep(0.,.052,y)*(1.-smoothstep(.81,1.,y));
      float r = length(q)/max(.0003,width);
      float mantle = (1.-smoothstep(.61,1.19,r+.17*curl.y))*fuel*wall;
      float heart = (1.-smoothstep(.17,.83,r))*(1.-smoothstep(.13,.79,h));
      float heat = clamp(heart-.24*roll.z+.1*curl.x,0.,1.);
      vec3 colour = mix(vec3(3.4,.37,.033),vec3(8.7,4.12,1.09),heat);
      colour += vec3(1.2,1.8,1.26)*smoothstep(.76,1.,heat);
      float blue = (1.-smoothstep(.02,.16,y))*smoothstep(.45,.92,r);
      colour = mix(colour,vec3(.64,.69,1.95),blue*.68);
      float absorbed = 1.-exp(-ds*mantle*(32.+73.*heat));
      emission += clear*absorbed*colour;
      clear *= 1.-absorbed;
    }
    float alpha = 1.-clear;
    if (alpha<.002) discard;
    gl_FragColor = vec4(emission/max(.001,alpha),alpha*strength);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

// Above the fuel the two sides of the plume curl away in opposite
// directions. In thin air the smoke starts lower and becomes more visible.
const wispVertex = field + /* glsl */`
  varying vec2 st;
  varying vec3 lookup;
  void main() {
    st = uv;
    float h = uv.y;
    float phi = 7.*h+phase*1.46;
    vec2 drift = vec2(sin(phi),cos(phi))*(.003+.019*h) + vec2(.083*draught*h,0.);
    float crosswise = (uv.x-.5)*(.031+.044*h);
    vec2 p = drift + crosswise*vec2(cos(phi+uv.x),sin(phi+uv.x));
    vec3 smoke = vec3(p.x,.004+.082*strength+.298*h,p.y);
    lookup = 1.71*smoke-vec3(.067*phase,.366*phase,.03*phase);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(smoke,1.);
  }
`
const wisp = field + /* glsl */`
  varying vec2 st;
  varying vec3 lookup;
  void main() {
    vec3 swirl = textureLod(flow,lookup,0.).rgb-.5;
    float f = textureLod(flow,lookup*2.56+swirl*.062,0.).a;
    float strand = abs(st.x-.5+.38*swirl.y+.11*(f-.5));
    float fade = smoothstep(.01,.22,st.y)*(1.-smoothstep(.21,.995,st.y));
    float alpha = fade*(1.-smoothstep(.01,.32,strand))*(.67+.56*swirl.x+.27*f);
    gl_FragColor = vec4(mix(vec3(.24,.19,.15),vec3(.081,.072,.07),st.y),
      alpha*(.227-.115*strength));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

function plume(s: Stage, tip: Object3D, secondary: boolean) {
  const up = new Vector3(0,1,0), gravity = new Vector3()
  const cloud = mount(tip,'Convection')
  const n = 32, rng = random(secondary ? 1846 : 1778)
  const data = Uint8Array.from({length: 4*n*n*n},()=>rng()*256)
  const flow = new Data3DTexture(data,n,n,n)
  flow.name = 'Pitch vapour · eddy field'
  flow.magFilter = flow.minFilter = LinearFilter
  flow.wrapS = flow.wrapT = flow.wrapR = RepeatWrapping
  flow.needsUpdate = true
  s.cleanup.push(()=>flow.dispose())
  const uniforms = {
    phase:{value:0}, strength:{value:1}, draught:{value:0}, flow:{value:flow},
  }
  const glow = new Mesh(new CylinderGeometry(.035,.035,.18,32).translate(0,.084,0),
    new ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:flame,transparent:true,depthWrite:false}))
  glow.name = 'Flambeau · turbulent flame'
  const smoke = new Mesh(new PlaneGeometry(.076,.385,4,32).translate(0,.192,0),
    new ShaderMaterial({uniforms,vertexShader:wispVertex,fragmentShader:wisp,transparent:true,
      depthWrite:false,side:DoubleSide,forceSinglePass:true}))
  smoke.name = 'Flambeau · ribbon of smoke'
  const sparks = new InstancedMesh(new OctahedronGeometry(1),
    new MeshBasicMaterial({vertexColors:false,transparent:true,blending:AdditiveBlending,depthWrite:false}),9)
  sparks.name = 'Flambeau · sparks'
  sparks.frustumCulled = false
  sparks.instanceMatrix.setUsage(DynamicDrawUsage)
  const fleck = new Object3D(), hue = new Color()
  cloud.add(glow,smoke,sparks)

  return (t: number,power: number,wind: number,flicker: number) => {
    // The plume still rises when a shaft is held nearly horizontally.
    tip.updateWorldMatrix(true,false)
    const e = tip.matrixWorld.elements
    gravity.set(e[1],e[5],e[9]).normalize()
    cloud.quaternion.setFromUnitVectors(up,gravity)
    const open = clamp((power-.31)/.56)
    uniforms.strength.value = open*(2-open)
    uniforms.draught.value = wind
    uniforms.phase.value = t
    glow.visible = sparks.visible = open>0
    smoke.visible = power>0
    glow.scale.y = (.18+.82*open)*min(1,.88*flicker)
    for (let i=0; i<sparks.count; i++) {
      const lag = t*(.69+.135*i) + 14.62*i
      const age = lag - Math.floor(lag), yaw = 2.42*i+age*4.6
      const energy = max(0,cos(t*3.11+i*4.27))*sin(age*PI)**2*open
      const drift = wind*.023*age, h = age*(.112+.007*i)
      fleck.position.set(.021*cos(yaw)+drift,.008+h,.02*sin(yaw))
      fleck.scale.set(.00074,.00186,.00062).multiplyScalar(energy)
      fleck.rotation.z = -.24*wind+.44*cos(yaw)
      fleck.updateMatrix()
      sparks.setMatrixAt(i,fleck.matrix)
      sparks.setColorAt(i,hue.setRGB(4.1,1.43-age,.11))
    }
    sparks.instanceMatrix.needsUpdate = sparks.instanceColor!.needsUpdate = true
    return cloud.quaternion
  }
}

export function flambeau(s: Stage, shadow: boolean) {
  const secondary = paired(s.live)
  const root = mount(s.live,'Flambeau'), embers = brand(root,secondary)
  const tip = mark(root,'Wick',0,.47,0)
  const colour = 0xffbc74, range = 7.8
  const name = `Flambeau · ${secondary ? 'II' : 'I'}`
  const light = shadow
    ? s.practical(name,{parent:tip,at:[0,.052,0],near:.15,range,color:colour,intensity:7.4}) as PointLight
    : s.lightAt(0,.052,0,colour,7.4,range)
  if (!shadow) tip.add(light)
  light.name = name
  const rise = plume(s,tip,secondary)
  const low = new Color(0xff873d), high = new Color(colour)
  function burn(phase: number, power: number, wind: number) {
    const t = phase + (secondary ? 4.27 : 0)
    power = clamp(power)
    wind = max(-1,min(1,wind))
    const flutter = .081*sin(14.9*t+sin(5.73*t))+.046*sin(29.7*t)+.019*cos(64.63*t)+.054*sin(4.71*t)
    const flicker = 1 + flutter*(.46+.54*power)
    const frame = rise(t,power,wind,flicker)
    const open = clamp((power-.31)/.56)
    light.position.set(wind*open*.008,.012+.04*open*flicker,.003*open*sin(6.8*t)).applyQuaternion(frame)
    light.color.copy(low).lerp(high,clamp(.08+.88*open+.4*flutter))
    light.intensity = (secondary?6.7:7.4)*flicker*power
    embers.emissiveIntensity = 3.61*Math.sqrt(power)*flicker
  }
  burn(0,1,0)
  return { root, tip, light, burn }
}
