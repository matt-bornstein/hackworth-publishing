import { BackSide, BoxGeometry, Mesh, ShaderMaterial } from 'three'
import { vec, type Direction, type Performer } from '../direction'

// Two small volumes of smoke. Integrate from the far face so the reader
// can also look up through the smoke from beside the carrying pole.
const fragment = /* glsl */ `
  varying vec3 exitPoint;
  uniform vec3 tipA, tipB;
  uniform float phase, draught;

  float curl(vec3 p, float id) {
    float h = p.y;
    if (h < 0. || h > .64) return 0.;
    float f = 23.*h - 3.1*phase + id*.61;
    vec2 centre = vec2(-.134*h, .024*h);
    centre += h * vec2(.061*sin(f+.39*cos(2.*f)),.042*cos(f+.21*sin(3.*f)));
    vec2 q = (p.xz - centre) / (.008 + .081*h);
    float filaments = .71 + .29*sin(1.61*q.x + 4.*q.y + 9.*f);
    float falloff = (1.-smoothstep(.14,.64,h));
    return exp(-dot(q,q)) * filaments * falloff * (.81 + .2*sin(f));
  }

  void main() {
    vec3 sight = normalize(exitPoint-cameraPosition);
    float depth = 0.;
    float d = .012 * fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    for (int i = 0; i < 44; ++i) {
      vec3 p = exitPoint - (d + float(i)*.022)*sight;
      depth += curl(p-tipA,0.) + curl(p-tipB,1.);
    }
    float alpha = 1. - exp(-depth*(.068+.114*draught));
    if (alpha < .003) discard;
    gl_FragColor = vec4(.68,.66,.63,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`

export function smoke(d: Direction, hook: Performer) {
  const uniforms = {
    tipA: { value: vec(0, 0, 0) }, tipB: { value: vec(0, 0, 0) },
    phase: { value: 0 }, draught: { value: 0 },
  }
  const haze = new Mesh(new BoxGeometry(.52, .72, .41), new ShaderMaterial({
    name: 'Two columns of cigar smoke', side: BackSide, transparent: true, depthWrite: false,
    uniforms, fragmentShader: fragment,
    vertexShader: /* glsl */`
      varying vec3 exitPoint;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        exitPoint = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,
  }))
  haze.name = haze.material.name
  d.s.live.add(haze)
  return (t: number, draught: number) => {
    haze.visible = hook.visible
    uniforms.phase.value = t
    uniforms.draught.value = draught
    const a = uniforms.tipA.value, b = uniforms.tipB.value
    a.copy(hook.at('Right ember'))
    b.copy(hook.at('Left ember'))
    haze.position.lerpVectors(a, b, .5).add(vec(-.048, .312, 0))
  }
}
