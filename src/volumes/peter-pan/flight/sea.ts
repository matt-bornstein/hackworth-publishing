import * as T from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { water } from '../../../world/ripples'
import type { Stage } from '../../../world/stage'
import { stock } from '../materials'
import type { Air } from './air'

// Use the same soundings as the rock and beach meshes. One metre of
// submerged shelf is a very different colour from the deep crossing.
function shoals(ground: (x: number,z: number)=>number, tide: number) {
  const n = 384, depths = new Uint8Array(n*n)
  for (let j=0;j<n;j++) for (let i=0;i<n;i++) {
    const x = (i+.5)/4-48, z = (j+.5)/4-74
    depths[j*n+i] = T.MathUtils.clamp((ground(x,z)-tide+2.5)*64,0,255)
  }
  const map = new T.DataTexture(depths,n,n,T.RedFormat)
  map.minFilter = map.magFilter = T.LinearFilter
  map.needsUpdate = true
  return map
}

// Our exposed lantern uses the point shadow cube. The light from the
// revolving optic, the green eye and the gun flash can reach the water
// independently of both its sun shadow and its reflected image.
const foam = /* glsl */`
  vec3 eyeSpace = (viewMatrix*vec4(world,1.)).xyz;
  #if NUM_POINT_LIGHTS > 0
    for (int j=0; j<NUM_POINT_LIGHTS; j++) {
      IncidentLight lamp;
      getPointLightInfo(pointLights[j],eyeSpace,lamp);
      if (!lamp.visible) continue;
      float visible = 1.;
      #if defined(USE_SHADOWMAP) && NUM_POINT_LIGHT_SHADOWS > 0
        if (j==0) {
          PointLightShadow s = pointLightShadows[0];
          visible = getPointShadow(pointShadowMap[0],s.shadowMapSize,s.shadowIntensity,s.shadowBias,
            s.shadowRadius,vPointShadowCoord[0],s.shadowCameraNear,s.shadowCameraFar);
        }
      #endif
      vec3 incoming = transformDirectionByInverseViewMatrix(lamp.direction,viewMatrix);
      float glint = pow(max(dot(reflect(-v,n),incoming),0.),114.);
      image += visible*lamp.color*(.21*glint+.15*waterColor*max(dot(incoming,n),0.));
    }
  #endif
  #if NUM_SPOT_LIGHTS > 0 && NUM_SPOT_LIGHT_SHADOWS == 0
    IncidentLight optic;
    getSpotLightInfo(spotLights[0],eyeSpace,optic);
    if (optic.visible) {
      vec3 incoming = transformDirectionByInverseViewMatrix(optic.direction,viewMatrix);
      float glint = pow(max(dot(reflect(-v,n),incoming),0.),79.);
      image += optic.color*(.39*glint+.71*waterColor*max(dot(incoming,n),0.));
    }
  #endif
  vec2 sounding = (at + vec2(48.,74.))/96.;
  float depth = 2.5 - 3.984*texture2D(shoals,sounding).r +
    world.y - tide + .185*(a.x+b.y);
  float fade = 1. - smoothstep(.45,.5,max(abs(sounding.x-.5),abs(sounding.y-.5)));
  float shelf = fade*(1.-smoothstep(.4,2.41,depth));
  float strand = 1.-smoothstep(.02,.41,abs(depth-.07));
  float backwash = 1.-smoothstep(.01,.14,abs(depth-.38-.24*sin(time*1.91)));
  float lace = (.86*strand+.38*backwash)*smoothstep(-.42,.46,a.y+2.*b.x+c.y+.26);
  float flecks = smoothstep(.15,.239,slope.x+.75*slope.y+.085*c.y);
  vec3 foam = mix(vec3(.148,.203,.32),vec3(1.,1.,.94),day)*(.31+.69*direct);
  image += shelf * vec3(.019,.39,.31)*(.15+.85*day)*(.24+.76*direct)*(1.-fresnel);
  image = mix(image,foam,clamp(fade*lace+.65*flecks,0.,.91));
  gl_FragColor = vec4(image,1.);`

/** Keep the shared reflection, shadow lookup and normal field. Re-centre
 * its clustered grid around the promontory, then add the longer sea swell
 * before the shadow coordinates are taken. ±.107 m in the rescue lane. */
export function ocean(s: Stage, air: Air, tide: number, ground: (x: number,z: number)=>number) {
  water(s,0,tide,0,432,432)
  const sea = s.live.children.find(o=>o instanceof Water)!
  const {position,uv} = sea.geometry.attributes
  const coord = (t: number) => 216*(.103*t+.897*t*t*t)
  for (let i=0;i<position.count;i++) {
    position.setXY(i,coord(2*uv.getX(i)-1),coord(2*uv.getY(i)-1))
  }
  const m = sea.material, depth = shoals(ground,tide)
  const swell = `
    swell(vec2(-.864,.503),.86,.041 + smoothstep(17.,54.,length(world.xz))*.23,1.12,world);
    vec4 worldPosition = vec4(world, 1.);`
  m.vertexShader = m.vertexShader.replace('vec4 worldPosition = vec4(world, 1.);',swell)
  m.fragmentShader = 'uniform float day,tide;\nuniform sampler2D shoals;\n' +
    m.fragmentShader.replace('gl_FragColor = vec4(image,1.);',foam)
  Object.assign(m.uniforms,{day:air.day,tide:{value:tide},shoals:{value:depth}})
  s.cleanup.push(()=>depth.dispose())
  const blue = new T.Color(0x195568)
  s.script!.details.push(()=>{
    m.uniforms.moonlit.value = 1-air.day.value
    m.uniforms.sunColor.value.copy(air.lightTint.value)
    m.uniforms.waterColor.value.setHex(0x0d233b).lerp(blue,air.day.value)
  })
}

/** A cloth flag is attached down the whole hoist. The leech lags behind
 * travelling folds. Recompute its real normals and let the same moving
 * cloth cast the shadow; the sewed bands are in warp/weft coordinates. */
export function pennant(s: Stage, at: [number,number,number], w: number, h: number, colors: number[], split = 0) {
  const geo = new T.PlaneGeometry(w,h,42,18)
  const {position,uv} = geo.attributes
  const dye = new T.Color(), tints = []
  for (let i=0;i<position.count;i++) {
    const u = uv.getX(i), v = uv.getY(i)
    const band = Math.min(colors.length-1,Math.floor(v*colors.length))
    const seam = Math.min(v,1-v)<.03 || Math.min(u,1-u)<.03
    dye.setHex(seam?0xffdb9e:colors[band]).multiplyScalar(.93+.07*Math.sin(11*u))
    tints.push(dye.r,dye.g,dye.b)
    uv.setXY(i,w*u,v*h)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  const cloth = stock('linen',0xffffff,.51,.11).clone()
  cloth.vertexColors = true
  cloth.side = T.DoubleSide
  const flag = new T.Mesh(geo,cloth)
  flag.position.set(...at)
  flag.name = 'The leech of the pennant'
  flag.castShadow = flag.receiveShadow = true
  s.live.add(flag)
  geo.boundingSphere = new T.Sphere(new T.Vector3(w/2,-h/2,0),w+h)
  s.script!.details.push(t=>{
    for (let i=0;i<position.count;i++) {
      const u = uv.getX(i)/w, v = uv.getY(i)/h
      const phase = 4.1*t+.19*at[1]-u*9.3+.7*v
      const billow = Math.sin(phase)+.24*Math.sin(2.1*phase+v*2)
      const x = u*w*(1-split*(1-Math.abs(v*2-1))*u**3)
      position.setXYZ(i,x*(.93-.025*billow),h*(v-1)+x*(.061*billow-.054),.151*x*billow)
    }
    position.needsUpdate = true
    geo.computeVertexNormals()
  })
}
