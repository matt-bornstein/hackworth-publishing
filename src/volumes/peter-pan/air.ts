import * as T from 'three'
import type { Stage } from '../../world/stage'
import { random } from '../../world/workshop'
import { scatter } from '../amontillado/air/scatter'
import type { Venue, Visit } from './story'

// Extinction per metre and extra density in a rising plume over the wick.
// The sky crossing has its own clouds. Leave a wide, clear view through
// them. The lamps in the forest and burrow have their own lighting cues.
const media: Partial<Record<Venue,[number,number]>> = {
  garden: [.0016,0], london: [.0021,.001], nursery: [.0027,.006],
  roofs: [.0012,.002], wind: [.0014,0], island: [.0018,.002],
  ship: [.0031,.004], lagoon: [.0028,0],
}

// A roomful of almost invisible fibres. Illumination, not the camera,
// reveals them. Close to the curtain, the window draught draws them in;
// above the fireplace, they spiral upward. Positions and drift phase are
// functions of the text alone so a close look at a pause is quite still.
const float = /* glsl */`
attribute vec4 seed;
uniform float airTime, halfHeight, draught;
uniform vec3 flowOrigin;
varying vec3 fleck;
varying float glint;
void main() {
  vec3 fromFire = position-flowOrigin;
  float hot = exp(-1.6*dot(fromFire.xz,fromFire.xz));
  float time = airTime*(.26+.29*seed.y);
  float a = time*(1.+hot) + 25.17*seed.x;
  float h = fract(seed.w + time*(.023+.051*hot+.027*seed.z));
  vec2 curl = .105*vec2(sin(a+.63*time),cos(a+.07*time));
  fleck = position + vec3(curl.x,h*2.54+.11,curl.y);
  fleck.z += draught*(.38*seed.z+.43*h+.13*cos(a))*smoothstep(1.05,4.6,-position.z);
  vec4 eye = viewMatrix*vec4(fleck,1.);
  gl_Position = projectionMatrix*eye;
  float dist = max(.05,-eye.z);
  float width = (.00052+.00153*seed.y*seed.y)*halfHeight*projectionMatrix[1][1]/dist;
  gl_PointSize = clamp(.9+width,1.5,7.);
  float cover = min(1.,width/gl_PointSize);
  glint = cover*cover*smoothstep(.23,.77,dist)*smoothstep(0.,.072,min(h,1.-h))*
          (.45+.55*pow(abs(cos(a*.67)),9.));
}`

const reveal = /* glsl */`
uniform vec3 fairyAt, fairyFlux;
varying vec3 fleck;
varying float glint;
void main() {
  vec2 st = 2.*gl_PointCoord-1.;
  float shell = 1.-dot(st,st);
  if (shell<=0. || glint<=0.) discard;
  vec3 r = fleck-lampPosition;
  float d = length(r);
  vec3 eye = normalize(cameraPosition-fleck);
  vec3 flux = vec3(0.);
  if (d>lampClip.x && d<lampClip.y)
    flux += lampFlux*visibility(r,d)*windowAt(d*d)*phaseAt(dot(eye,r/d),.43)/(d*d);
  vec3 f = fleck-fairyAt;
  float r2 = dot(f,f);
  if (r2<1.69)
    flux += fairyFlux*(1.-smoothstep(.09,1.69,r2))*phaseAt(dot(eye,f)*inversesqrt(max(r2,.0001)),.28)/max(.018,r2);
  gl_FragColor = vec4(min(vec3(3.2),flux),.37*glint*shell*shell);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

export function fibres(s:Stage, v:Visit, beam:ReturnType<typeof scatter>) {
  const room = v.venue==='nursery'
  const rand = random(room ? 14 : 1911)
  const bounds = room ? [-4,4,-3.66,5] : [-4.2,4.2,-3.55,4]
  const points: number[] = [], args: number[] = []
  for (let i=0;i<1610;i++) {
    const x = T.MathUtils.lerp(bounds[0],bounds[1],rand())
    const z = T.MathUtils.lerp(bounds[2],bounds[3],rand())
    points.push(x,s.heightAt(x,z),z)
    args.push(rand(),rand(),rand(),rand())
  }
  const field = new T.BufferGeometry()
  field.setAttribute('position',new T.Float32BufferAttribute(points,3))
  field.setAttribute('seed',new T.Float32BufferAttribute(args,4))
  field.computeBoundingSphere()
  field.boundingSphere!.radius += 3
  const flowOrigin = room ? new T.Vector3(3.72,.4,-2.05) : new T.Vector3(-4.33,.34,.32)
  const fairy = s.scene.getObjectByName('Tinker Bell · living light') as T.PointLight | undefined
  const u = {
    ...beam.uniforms, halfHeight:{ value:0 }, flowOrigin:{ value:flowOrigin },
    draught:{ value:0 }, fairyAt:{ value:new T.Vector3() }, fairyFlux:{ value:new T.Color(0) },
  }
  const motes = new T.Points(field,new T.ShaderMaterial({
    name:'Light through floating fibres', transparent:true, depthWrite:false, blending:T.AdditiveBlending,
    uniforms:u, vertexShader:float, fragmentShader:beam.fixture+reveal,
  }))
  const viewport = new T.Vector4()
  motes.name = room ? 'A draught at the casement' : 'Flax in the firelight'
  motes.onBeforeRender = renderer=>{
    // The same shadow comparison and near plane as the lamp itself, not
    // a glow painted across bedside furniture. Works without the HDR lens.
    beam.bindLamp()
    u.halfHeight.value = renderer.getCurrentViewport(viewport).w*.5
    u.draught.value = room ? .53+.18*Math.sin(.43*u.airTime.value) : 0
    if (fairy) {
      u.fairyAt.value.copy(fairy.position)
      u.fairyFlux.value.copy(fairy.color).multiplyScalar(fairy.intensity)
    }
  }
  s.live.add(motes)
}

/** Install after the light designer has placed the real fixture and
 * illuminate() has installed the sky. Forest shafts have their own score. */
export function air(s:Stage, v:Visit) {
  const medium = media[v.venue]
  if (!medium) return
  let beam: ReturnType<typeof scatter> | undefined
  return (_p:number, t:number) => {
    if (!beam) {
      if (s.film) return
      const sun = s.scene.children.find((o):o is T.DirectionalLight=>o instanceof T.DirectionalLight && o.castShadow)
      let lamp: T.PointLight | T.SpotLight | undefined
      s.scene.traverse(o=>{
        if (o.castShadow && (o instanceof T.PointLight || o instanceof T.SpotLight)) lamp = o
      })
      if (!sun || !lamp) return
      beam = scatter(s,lamp,sun,false)
      if (v.venue==='nursery') fibres(s,v,beam)
    }
    beam.uniforms.airTime.value = t
    beam.uniforms.medium.value.set(...medium)
  }
}
