import { Water } from 'three/addons/objects/Water.js'
import type { Stage } from '../../world/stage'
import { action, pulse } from './log'
import type { Visit } from './story'

// Add the local current to the existing reflective water instead of
// floating a second disc above it. The displacement, analytic derivatives,
// lamp glints and shadow receiver all refer to the same water surface.
export function current(s:Stage,v:Visit) {
  const sea=s.live.children.find(object=>object instanceof Water)
  if(!sea)return
  const {material}=sea, {venue,motif}=v
  const whirl=venue==='whirlpool'
  const storm=venue==='storm'||whirl
  if(storm) {
    const stormWaves=`
      float surge = smoothstep(4.7, 18., abs(world.z));
      swell(vec2(.265,.964), .814, .52*surge, 1.65, world);
      swell(vec2(-.6,.8), 1.482, .172*surge, 1.17, world);
    `
    const depression=`
      vec2 funnel = world.xz - vec2(0.,-20.);
      float r2 = dot(funnel,funnel);
      float hollow = 5.75 * exp(-r2 * .032);
      float lip = 1.21 * exp(-pow(abs(r2-118.)*.014,2.));
      world.y += lip - hollow;
      slope += funnel * (hollow*.064 - .000784*lip*(r2-118.));
    `
    material.vertexShader=material.vertexShader.replace('vec4 worldPosition =',
      `${stormWaves}${whirl?depression:''}\n  vec4 worldPosition =`)
  }
  const white=motif==='milk', red=motif==='red'||motif==='swallows', snow=v.horizon==='snow'
  if(white||red) {
    const bloom=material.uniforms.plankton={value:0}
    material.fragmentShader=`uniform float plankton;\n${material.fragmentShader}`
    action(s,p=>bloom.value=white?pulse(p,24.04,24.639,31.061,31.291):
      motif==='red'?pulse(p,45.606,45.935,47,48):1)
  }
  const night=motif==='hatteras'||motif==='salute'||motif==='electric'||motif==='lastChance'
  const coral=venue==='stranded'||venue==='anchorage'||venue==='pinnace'
  const wakes=venue!=='drydock'&&venue!=='brooklyn'&&venue!=='crater'&&venue!=='overboard'&&venue!=='stranded'
  const spiral=`
    vec2 undertow = at - vec2(0., -20.);
    float radius = length(undertow);
    float theta = atan(undertow.y,undertow.x);
    float rings = sin(9.*theta+1.45*radius+time*4.+2.1*ripple.x);
    float foaming = smoothstep(.29,1.,rings) * (1.-smoothstep(9.,21.,radius));
    image *= .21+.79*smoothstep(1.,11.,radius);
    image += vec3(.42,.72,.88)*foaming*smoothstep(1.3,8.,radius);
  `
  const streak=`
    float track = abs(at.y) - (4.325+max(0., -at.x)*.137);
    float foam = 1. - smoothstep(.1,1.52,abs(track+ripple.x*.63));
    foam *= smoothstep(-54.,-5.,at.x)*(1.-smoothstep(1.,14.,at.x));
    float turbulence = texture2D(normalSampler,at*.166-vec2(.24*time,.011*time)).x;
    image += (direct*.45+.18) * vec3(.57,.91,.97) * foam * smoothstep(.16,.83,turbulence);
  `
  const palette=white?`
    image = mix(image,vec3(.68,.844,.812),plankton*(.67+.09*ripple.x));
  `:red?`
    image = mix(image,vec3(.452,.114,.054),plankton*(.22+.165*sin(.82*at.x+.115*at.y+ripple.x)));
  `:snow?`
    image = mix(image,vec3(.102,.307,.446),.29);
  `:night?`
    image += .273*vec3(.056,1.,.857)*smoothstep(.58,.98,abs(ripple.x-ripple.y));
  `:coral?`
    image += vec3(.012,.181,.104)*(.73+.33*cos(at.x*.35+at.y*.074+ripple.y));
  `:''
  material.fragmentShader=material.fragmentShader.replace('image += lampLight(n,v);',
    `${palette}${whirl?spiral:wakes?streak:''}\n  image += lampLight(n,v);`)
}
