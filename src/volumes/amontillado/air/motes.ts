import * as T from 'three'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { at, phase } from '../phrasing'
import type { Visit } from '../story'
import type { scatter } from './scatter'

// Suspended salts settle slowly in the damp. Coarser grains shaken loose
// from the mound and the new mortar fall just once, with a short updraft.
const settle = /* glsl */`
attribute vec4 seed;
uniform float airTime, pixels;
varying vec3 fleck;
varying float coverage;
void main() {
  fleck = position;
  float a = seed.x*31.4 + airTime*(.23+.32*seed.y);
  float weight;
  if (seed.w < 0.) {
    float h = fract(seed.x-airTime*(.006+.013*seed.y));
    fleck.y += .057+2.87*h+.04*sin(a);
    fleck.xz += .102*vec2(sin(a*.77),cos(a*.61+seed.y*5.));
    weight = smoothstep(0.,.095,min(h,1.-h));
  } else {
    float t = clamp(airTime-seed.w,0.,4.);
    float lift = .049+.145*seed.y;
    fleck.y += lift*(1.-exp(-6.*t)) - t*(.034+.056*seed.z);
    fleck.xz += t*vec2(.08*cos(seed.x*6.28),.07*seed.y);
    weight = smoothstep(0.,.17,t)*(1.-smoothstep(1.,4.,t));
  }
  vec4 eye = viewMatrix*vec4(fleck,1.);
  gl_Position = projectionMatrix*eye;
  float d = max(.05,-eye.z);
  float size = (.001+.0022*seed.z*seed.z)*pixels*projectionMatrix[1][1]/d;
  gl_PointSize = clamp(1.22+size,1.8,6.);
  float fraction = min(1.,size/gl_PointSize);
  coverage = fraction*fraction*weight*smoothstep(.27,.83,d);
}`

const gleam = /* glsl */`
varying vec3 fleck;
varying float coverage;
void main() {
  vec2 xy = gl_PointCoord*2.-1.;
  float skirt = 1.-dot(xy,xy);
  vec3 offset = fleck-lampPosition;
  float r2 = dot(offset,offset);
  if (skirt <= 0. || coverage <= 0. || r2 < .01 || r2 > lampClip.y*lampClip.y) discard;
  float r = sqrt(r2);
  float forward = dot(normalize(cameraPosition-fleck),offset)/r;
  float scatter = phaseAt(forward,.47)*windowAt(r2)*visibility(offset,r)/r2;
  gl_FragColor = vec4(min(vec3(2.6),lampFlux*scatter),.24*coverage*skirt*skirt);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

export function motes(s: Stage, v: Visit, light: ReturnType<typeof scatter>) {
  const [l,r,b,f] = s.bounds
  const rand = random(v.venue === 'crypt' ? 1778 : v.line)
  const positions: number[] = [], seeds: number[] = []
  function grain(x: number, y: number, z: number, time = -1) {
    positions.push(x,y,z)
    seeds.push(rand(),rand(),rand(),time)
  }
  const count = Math.min(4096, Math.ceil(6*(r-l)*(f-b)))
  for (let i = 0; i < count; i++) {
    const x = l+(r-l)*rand(), z = b+(f-b)*rand()
    grain(x,s.heightAt(x,z),z)
  }
  function shake(p: number, x: number, y: number, z: number) {
    const time = phase(p)
    for (let j = 0; j < 48; j++) grain(x+.38*(rand()-.5),y+.045*rand(),z+.065*rand(),time+rand()*.46)
  }
  if (v.beat === 'wall') {
    shake(at(75,'Throwing them aside'),-1.26,.54,.88)
    shake(at(76,'second tier'),.15,.38,.185)
    shake(at(76,'fourth'),-.19,.76,.185)
    shake(at(76,'seventh tier'),.01,1.33,.185)
  } else if (v.beat === 'midnight') {
    shake(at(78,'eighth'),-.12,1.52,.185)
    shake(at(78,'tenth'),.11,1.9,.185)
    shake(at(78,'partially'),0,2.02,.185)
    shake(at(89,'its position'),0,2.02,.185)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('seed',new T.Float32BufferAttribute(seeds,4))
  g.computeBoundingSphere()
  g.boundingSphere!.radius += 3
  const pixels = { value:0 }, viewport = new T.Vector4()
  const particles = new T.Points(g,new T.ShaderMaterial({
    name:'Suspended salts', vertexShader:settle, fragmentShader:light.fixture+gleam,
    uniforms:{ ...light.uniforms, pixels }, transparent:true, blending:T.AdditiveBlending, depthWrite:false,
  }))
  particles.name = 'Salt and fallen lime'
  particles.onBeforeRender = renderer => {
    light.bindLamp()
    pixels.value = .5*renderer.getCurrentViewport(viewport).w
  }
  s.live.add(particles)
}
