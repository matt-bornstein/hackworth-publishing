import { BufferAttribute, DynamicDrawUsage, InstancedMesh, Matrix4, MeshStandardMaterial,
  PlaneGeometry, SphereGeometry, Vector3 } from 'three'
import { Water } from 'three/addons/objects/Water.js'
import type { Stage } from '../../../world/stage'
import { half, put, random, texture } from '../../../world/workshop'
import { beam, bow, stern } from './hull'
import { greenEye } from './lamps'
import { clamp } from './yard'

export const waterline = -1.65
export function beach(z: number) {
  const d=z+1.65
  const side=clamp((Math.abs(d)-3)/5)
  return 20+side*side*(3-2*side)*(2.43*Math.sin(.18*d)+.29*Math.sin(1.37*d)+.0034*d*d)
}
export const headland=(z: number)=>-29+3.54*Math.cos(z*.16)+.59*Math.sin(1.1*z)-.0057*z*z

// Cluster samples round the ship and the water crossing, running a much
// broader mesh out to the horizon. Leave a dry pocket round the open hold.
function grid() {
  const g=new PlaneGeometry(2,2,408,438), p=g.attributes.position
  const indices: number[]=[]
  const flood=new Uint8Array(p.count), soundings=new Float32Array(p.count*2)
  for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=-p.getY(i)
    const x=26*u+143*u**13,z=33*v+136*v**15
    p.setXY(i,x,-z)
    const section=beam(Math.min(stern,Math.max(bow,z)))
    const edge=Math.max(Math.abs(x)-section-.079,z-stern+.61,bow-z+.59)
    flood[i]=Number(edge>-.69)
    soundings[2*i]=edge
    soundings[2*i+1]=Math.max(Math.abs(z)-54,Math.min(beach(z)-x,x-headland(z)))
  }
  const index=g.index!
  for(let i=0;i<index.count;i+=3) {
    const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2)
    if(flood[a]||flood[b]||flood[c]) indices.push(a,b,c)
  }
  g.setIndex(indices)
  g.setAttribute('sounding',new BufferAttribute(soundings,2))
  return g
}

// Wave vectors, radian frequencies, amplitude on the river and extra height
// at sea. Use one field for displacement, normals, shadows and thrown spray.
const waves=[
  [.264,.416,2.44,0,.321],
  [.528,.832,4.88,0,.064],
  [-.594,.226,2.13,0,.171],
  [-.19,1.27,2.55,.027,.067],
  [.84,-2.19,2.26,.019,.024],
  [3.46,1.53,3.02,.009,.014],
]
const vertex = /* glsl */`
#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
attribute vec2 sounding;
uniform mat4 textureMatrix;
uniform float time, underWay;
varying vec4 projected;
varying vec3 surface;
varying vec2 slope, clearance;
varying float crest;

void roll(vec2 k, float amplitude, float rate) {
  float phase = dot(k, surface.xz) - rate * time;
  surface.y += amplitude * sin(phase);
  slope += amplitude * k * cos(phase);
}
void main() {
  vec4 worldPosition = modelMatrix * vec4(position,1.);
  projected = textureMatrix * worldPosition;
  clearance = sounding;
  surface = worldPosition.xyz;
  slope = vec2(0.);
  ${waves.map(([x,z,rate,base,gain])=>
    `roll(vec2(${x},${z}), ${base.toFixed(3)} + ${gain}*underWay, ${rate});`).join('\n  ')}
  crest = surface.y - worldPosition.y;
  worldPosition.xyz = surface;
  vec3 transformedNormal = mat3(viewMatrix) * normalize(vec3(-slope.x,1.,-slope.y));
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  #include <shadowmap_vertex>
  #include <fog_vertex>
}`

const fragment = /* glsl */`
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <fog_pars_fragment>
uniform sampler2D mirrorSampler, normalSampler;
uniform vec3 sunDirection, beacon;
uniform float time, underWay;
varying vec4 projected;
varying vec3 surface;
varying vec2 slope, clearance;
varying float crest;

float overhead() {
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow s = directionalLightShadows[0];
    return getShadow(directionalShadowMap[0],s.shadowMapSize,s.shadowIntensity,
      s.shadowBias,s.shadowRadius,vDirectionalShadowCoord[0]);
  #else
    return 1.;
  #endif
}

vec3 lantern(vec3 ray) {
  #if defined(USE_SHADOWMAP) && NUM_SPOT_LIGHT_SHADOWS > 0
    IncidentLight lamp;
    getSpotLightInfo(spotLights[0],(viewMatrix*vec4(surface,1.)).xyz,lamp);
    if(lamp.visible) {
      SpotLightShadow s = spotLightShadows[0];
      float lit = getShadow(spotShadowMap[0],s.shadowMapSize,s.shadowIntensity,
        s.shadowBias,s.shadowRadius,vSpotLightCoord[0]);
      vec3 w = transformDirectionByInverseViewMatrix(lamp.direction,viewMatrix);
      return lamp.color * lit * (.013+.29*pow(saturate(dot(ray,w)),168.));
    }
  #endif
  return vec3(0.);
}

void main() {
  vec2 p = surface.xz;
  vec3 toEye = cameraPosition-surface;
  float reach = max(.01,length(toEye));
  vec3 v = toEye/reach;
  vec2 drift = vec2(.25,.65+1.83*underWay)*time;
  vec2 a = texture2D(normalSampler, (p-.39*drift)*.096).xy-.5;
  vec2 b = texture2D(normalSampler, (p+.087*drift).yx*.258).xy-.5;
  vec2 c = texture2D(normalSampler, (p-.23*drift)*.574).xy-.5;
  vec2 rough = -slope + (.49*a+.32*b+.26*c)*(.68+.47*underWay);
  vec3 n = normalize(vec3(rough.x,1.,rough.y));
  vec3 ray = reflect(-v,n);

  // A breaking crest, lace on the shoal and the V running off the cutwater.
  // No bow wave at anchor, no strand at sea.
  float fizz = saturate(.45 + 1.6*a.x - 1.25*b.y + .9*c.y);
  float strand = 1.-smoothstep(.19,.92,abs(clearance.y+4.*crest));
  float bow = abs(abs(p.x)-.369*(p.y+21.)-.8);
  float bowWake = (1.-smoothstep(.13,1.34,bow)) * smoothstep(-21.4,-12.,p.y)
                * (1.-smoothstep(2.,29.,p.y));
  float churn = smoothstep(16.,19.,p.y)*(1.-smoothstep(21.,44.,p.y))
              * (1.-smoothstep(1.,3.9,abs(p.x+1.7*b.x)));
  float hull = 1.-smoothstep(.05,.38+.3*underWay,max(0.,clearance.x));
  float wind = smoothstep(.35,.61,crest+.064*fizz);
  float blown = underWay*max(wind,.71*bowWake+.67*churn);
  float foam = saturate(max(blown,(1.-underWay)*strand*.61)+hull*(.18+.57*underWay))
             * smoothstep(.13,.77,fizz);

  float lit = overhead();
  float shoal = (1.-underWay)*(1.-smoothstep(.34,3.7,max(0.,clearance.y)));
  vec3 deep = mix(vec3(.004,.021,.037)+shoal*vec3(.024,.068,.041),
                  vec3(.006,.107,.163)+vec3(.019,.17,.127)*saturate(.5+crest),underWay);
  deep *= (.28+.72*lit)*(.94+.15*n.x);
  vec2 uv = projected.xy/projected.w + (rough+.28*a)*(.016+.16/(reach+1.));
  vec3 image = texture2D(mirrorSampler,clamp(uv,.001,.999)).rgb;
  float fresnel = .02037+.97963*pow(1.-saturate(dot(n,v)),5.);
  // Only the transmitted part picks up the shadow of the ship. The mirror
  // already saw shading on the hull, running gear and opposite bank.
  vec3 water = mix(deep,image,fresnel);
  vec3 white = mix(vec3(.187,.321,.405),vec3(1.19,1.27,1.21),underWay);
  water = mix(water,white*(.38+.62*lit),foam);
  vec3 glint = lantern(ray);
  #if NUM_DIR_LIGHTS > 0
    float shine = saturate(dot(ray,sunDirection));
    glint += lit*directionalLights[0].color*(.143*pow(shine,37.)+3.19*pow(shine,522.));
  #endif
  vec3 green = beacon-surface;
  float eye = saturate(dot(ray,normalize(green)));
  glint += (1.-underWay)*vec3(.014,.79,.284)*smoothstep(4.,6.,p.x)
         * (1.21*pow(eye,411.)+.23*pow(eye,72.))/(1.+.008*dot(green,green));
  // Glimpse the greenish top of a submerged back through a shallow path.
  float transmit = .22 * (1.-fresnel)*(1.-foam)*(1.-underWay)*smoothstep(.2,.72,v.y);
  gl_FragColor = vec4(water + (1.-foam*.78)*glint,1.-transmit);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`

function spindrift(s: Stage) {
  const rng=random(16001)
  const spray=Array.from({length:2512},(_,i)=>{
    const k=i%2?1:-1,z=-20.83+7.82*rng(),x=k*(beam(z)+.27)
    return {x,z,delay:1.93*rng(),speed:3.21+5.23*rng(),drift:.69+1.61*rng(),
      aft:1.15+1.67*rng(),r:.005+.017*rng()**2}
  })
  const drops=new InstancedMesh(new SphereGeometry(1,6,4),new MeshStandardMaterial({
    color:0xe1f8fb,roughness:.16,metalness:.19,opacity:.69,transparent:true,depthWrite:false,
  }),spray.length)
  drops.name='Spindrift · the bows meeting a crest'
  drops.instanceMatrix.setUsage(DynamicDrawUsage)
  drops.receiveShadow=true
  drops.frustumCulled=false
  s.live.add(drops)
  const m=new Matrix4(), size=new Vector3()
  s.ticks.push(t=>{
    let visible=0
    for(const d of spray) {
      const age=(t+d.delay)%1.93, launch=t-age
      let crest=0
      for(const [x,z,rate,base,gain] of waves) crest+=(base+gain)*Math.sin(x*d.x+z*d.z-rate*launch)
      if(crest<.02) continue
      const velocity=d.speed*clamp((crest+.13)*1.91)
      const h=crest+(velocity-4.905*age)*age
      if(h<-.17) continue
      const x=d.x+Math.sign(d.x)*d.drift*age
      m.makeRotationX(Math.atan2(d.aft,velocity-9.81*age)).scale(size.set(d.r,d.r*1.93,d.r))
      m.setPosition(x,waterline+h,d.z+d.aft*age)
      drops.setMatrixAt(visible++,m)
    }
    drops.count=visible
    drops.instanceMatrix.needsUpdate=true
  })
}

export function seaway(s: Stage) {
  const normal=texture('water',true)
  const sea=put(s.live,new Water(grid(),{
    textureWidth:1536,textureHeight:1152,waterNormals:normal,fog:true,sunDirection:s.sun,
  }),0,waterline,0)
  sea.rotation.x=-half
  sea.receiveShadow=true
  sea.name=s.late?'Kidd’s Creek · the black tide':'Three bells · a big sea running'
  const mat=sea.material
  mat.transparent=s.late
  mat.vertexShader=vertex
  mat.fragmentShader=fragment
  mat.uniforms.underWay={value:Number(!s.late)}
  mat.uniforms.beacon={value:new Vector3(...greenEye)}
  mat.uniforms.sunDirection={value:s.sun}
  s.reflections.add(mat.uniforms.mirrorSampler.value)
  s.cleanup.push(()=>normal.dispose())
  s.ticks.push(t=>{mat.uniforms.time.value=t})
  if (!s.late) spindrift(s)
}
