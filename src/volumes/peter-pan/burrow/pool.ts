import { BufferAttribute, Mesh, MeshPhysicalMaterial, PlaneGeometry } from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { paint, tone } from '../../../furniture/finishes'
import { front, pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { half, put, random, texture } from '../../../world/workshop'
import { ash, bark, board, brass, bronze, china, clamp, flax, indigo, iron,
  moss, nail, oak, scarlet, shale, stone, string, whipping, zero, type Lodge } from './atelier'
import { cut, rock, root } from './bark'
import { poolX, poolZ, reach } from './shell'

const { cos, sin, sqrt } = Math
const level = -.129, period = 2.41
const impactX = 9.48, impactZ = -2.72

/** Small drops from the beard of the root. The same instant starts the
 * travelling disturbance and ends each drop's free fall. */
const vertex = /* glsl */`
  uniform mat4 textureMatrix;
  uniform float time, age;
  attribute float sounding;
  varying vec3 pool;
  varying vec4 mirror;
  varying vec2 slope;
  varying float depth;
  #include <common>
  #include <shadowmap_pars_vertex>
  #include <fog_pars_vertex>
  void main() {
    vec4 worldPosition = modelMatrix*vec4(position,1.);
    mirror = textureMatrix*worldPosition;
    vec2 p = worldPosition.xz-vec2(${impactX},${impactZ});
    float r = max(length(p),.003);
    float x = r-1.07*age;
    float ripple = .0062*exp(-11.*x*x-1.88*age)*smoothstep(.0,.037,age);
    float a = 5.2*p.x + 2.84*p.y - 1.162*time;
    float b = -2.42*p.x + 8.73*p.y - 1.784*time;
    worldPosition.y += .0024*sin(a)+.0018*sin(b)+ripple*sin(41.*x);
    slope = .0024*cos(a)*vec2(5.2,2.84)+.0018*cos(b)*vec2(-2.42,8.73)
          + ripple*(41.*cos(41.*x)-22.*x*sin(41.*x))*p/r;
    pool = worldPosition.xyz;
    depth = max(.0,pool.y-sounding);
    vec3 transformedNormal = mat3(viewMatrix)*normalize(vec3(-slope.x,1.,-slope.y));
    vec4 mvPosition = viewMatrix*worldPosition;
    gl_Position = projectionMatrix*mvPosition;
    #include <shadowmap_vertex>
    #include <fog_vertex>
  }`

// Not a second blue floor. Where the reflected ray misses its glint,
// the bank, the line and the shoal beneath it remain visible. Keep the
// separate shadows of the sky and the local point practical on the wave.
const fragment = /* glsl */`
  #include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <fog_pars_fragment>
  uniform sampler2D mirrorSampler,normalSampler;
  uniform float time;
  varying vec3 pool;
  varying vec4 mirror;
  varying vec2 slope;
  varying float depth;
  void main() {
    vec2 a = texture2D(normalSampler,.482*pool.xz+time*vec2(.013,.021)).xy-.5;
    vec2 b = texture2D(normalSampler,.234*pool.zx-time*vec2(.025,-.018)).xy-.5;
    vec2 wave = .15*a+.18*b-slope;
    vec3 n = normalize(vec3(wave.x,1.,wave.y));
    vec3 v = normalize(cameraPosition-pool);
    vec3 ray = reflect(-v,n);
    vec2 at = mirror.xy/mirror.w;
    vec3 reflection = texture2D(mirrorSampler,clamp(at+.058*wave,.001,.999)).rgb;
    float shine = .0204+.9796*pow(1.-saturate(dot(n,v)),5.);
    float air = exp(-.72*depth/max(.36,v.y));
    float cover = 1.-air*(1.-shine);
    float sun = 1.;
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      DirectionalLightShadow sky = directionalLightShadows[0];
      sun = getShadow(directionalShadowMap[0],sky.shadowMapSize,sky.shadowIntensity,
        sky.shadowBias,sky.shadowRadius,vDirectionalShadowCoord[0]);
    #endif
    vec3 tint = vec3(.014,.141,.118)*(.47+.53*sun);
    vec3 glint = vec3(0.);
    #if NUM_POINT_LIGHTS > 0
      IncidentLight spot;
      vec3 surface = (viewMatrix*vec4(pool,1.)).xyz;
      vec3 direction = normalize(mat3(viewMatrix)*ray);
      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
        getPointLightInfo(pointLights[i],surface,spot);
        #if defined(USE_SHADOWMAP) && UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS && (defined(SHADOWMAP_TYPE_PCF) || defined(SHADOWMAP_TYPE_BASIC))
          {
            PointLightShadow bulb = pointLightShadows[i];
            spot.color *= getPointShadow(pointShadowMap[i],bulb.shadowMapSize,bulb.shadowIntensity,
              bulb.shadowBias,bulb.shadowRadius,vPointShadowCoord[i],bulb.shadowCameraNear,bulb.shadowCameraFar);
          }
        #endif
        glint += spot.color*(.38*pow(saturate(dot(direction,spot.direction)),192.)+.002);
      }
      #pragma unroll_loop_end
    #endif
    vec3 body = mix((1.-air)*tint,reflection,shine)+glint;
    gl_FragColor=vec4(body/max(cover,.02),cover);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`

function spring(lodge: Lodge) {
  const {s}=lodge
  const surface = new PlaneGeometry(4.46,4.16,128,114)
  const p=surface.attributes.position, depths=new Float32Array(p.count)
  for(let j=0;j<p.count;j++) {
    const r=reach(poolX+p.getX(j),poolZ-p.getY(j))
    depths[j]=-.76*clamp((1-r)*2.95)-.12*clamp((.68-r)*2)
  }
  surface.setAttribute('sounding',new BufferAttribute(depths,1))
  const map = texture('water',true)
  const mirror = put(s.live,new Water(surface,{
    textureWidth:1024,textureHeight:1024,waterNormals:map,fog:true,
  }),poolX,level,poolZ)
  mirror.name='Water in the dug earth'
  mirror.receiveShadow=true
  mirror.rotation.x=-half
  mirror.renderOrder=1
  const mat=mirror.material
  mat.vertexShader=vertex
  mat.fragmentShader=fragment
  mat.transparent=true
  mat.depthWrite=false
  mat.uniforms.age={value:0}
  s.reflections.add(mat.uniforms.mirrorSampler.value)
  s.cleanup.push(()=>map.dispose())

  const hang=2.341, travel=sqrt((hang-level)/4.905)
  lodge.piece('The dripping root',[impactX,0,impactZ],0,m=>{
    root(m,[[-.68,3.61,-.11],[-.371,3.294,.066],[-.25,3.008,.126],[-.033,2.67,0],
      [0,hang,0]],[.133,.093,.064,.032,.005],18)
    for (let i=0;i<13;i++) {
      const a=i*2.21
      m.tube(moss,[[-.29,3.07,.107],[-.19+.106*sin(a),2.931,.14*cos(a)],
        [-.22+.143*sin(a),2.613+.16*sin(a*3),.17*cos(a)]],[.013,.007,.002],6,11)
    }
  })
  const bead = lodge.draw(s.live,'The falling drop',m=>m.bead(china,zero,1,12,8),[impactX,hang,impactZ])
  const skin = new MeshPhysicalMaterial({
    name:'Groundwater',color:0xacf4ff,metalness:.34,roughness:.073,
    envMapIntensity:2.4,ior:1.333,transparent:true,opacity:.68,depthWrite:false,
  })
  const drop = bead.children[0] as Mesh
  drop.material=skin
  drop.castShadow=false
  s.script?.details.push(t=>{
    mat.uniforms.time.value=t
    const age=t%period
    mat.uniforms.age.value=age
    const flight=Math.max(0,age+travel-period)
    const r=.0002+.009*clamp(age/(period-travel))
    bead.scale.set(r,r*(1.14+flight*.67),r)
    bead.position.y=hang-4.905*flight*flight
  })
}

function minnow(m: Detail) {
  const back = paint('metal',0x79b39d), flank = paint('metal',0xfbe8a7)
  m.patch(back,30,26,(u,v)=>{
    const a=tau*u, t = pi*v
    const r=.002+.03*sin(t)**.7
    return [r*.61*sin(a),r*cos(a),.096-v*.187,.92-.52*cos(a),v*.187,u*.174]
  },true)
  for(const k of signs) {
    for(let i=0;i<24;i++) {
      const y=.008*sin(i*.89),z=.047-.0048*i
      m.bead(i%3?flank:bronze,[k*(.015-.192*z*z),y,z],[.003,.004,.005])
    }
    m.bead(flank,[k*.012,.004,.072],[.005,.007,.007],11,8)
    m.bead(tone(iron,.07),[k*.015,.005,.073],.004)
    m.patch(indigo,9,8,(u,v)=>[k*(.014+u*.026),-.006-.02*u*v,.026-.033*u-.024*v,.75,u*.03,v*.03])
  }
  m.patch(flax,17,6,(u,v)=>[0,.023+.011*v*sin(u*pi),-.036+.064*u,.65+.25*cos(57*u),u*.064,v*.013])
}

function shoal(lodge: Lodge) {
  const {s}=lodge
  const school = sequence(7,i=>{
    const fish=lodge.copy(s.live,'A back of silver scales',minnow,zero)
    fish.scale.setScalar(.66+.22*sin(i*7))
    const tail=lodge.copy(fish,'Forked tail',m=>{
      for(const k of signs) m.patch(indigo,12,5,(u,v)=>
        [0,k*(.003+.021*v*u),-u*(.021+.016*v),.83+.17*sin(26*v),.024*v,.031*u])
    },[0,0,-.086])
    return { fish,tail }
  })
  s.script?.details.push(t=>{
    school.forEach(({fish,tail},i)=>{
      const a = .62*t+i*.51+.136*sin(.462*t+i)
      const x = (.68+.043*i)*sin(a), z=(.55+.062*i)*cos(a)
      fish.position.set(poolX+x,-.34-.039*i+.052*cos(a*5+i),poolZ+z)
      fish.rotation.y=a+half+.071*cos(7*a+i)
      tail.rotation.y=.52*sin(9.5*t+i*7)
    })
  })
}

/** The lip of the dug pool is supported by wet stakes. The last metre
 * of the little jetty actually spans water; none of it is a walking proxy. */
function landing(lodge: Lodge) {
  const {s}=lodge
  s.walls.push([6.823,11.21,-4.27,-1.211],[6.823,8.51,-1.211,.008],[9.53,11.21,-1.211,.008])
  lodge.piece('Two feet over water',[poolX,0,-.46],0,m=>{
    for(let i=0;i<10;i++) {
      const z=(i-4.5)*.164
      m.block(tone(board,.65+.24*cos(i*7)),[0,-.033,z],[1.225+.033*cos(9*i),.069,.161],.007,.012)
      for(const k of signs) for(const j of signs) nail(m,[.507*k,.002,z+.057*j],.006)
    }
    for(const k of signs) {
      m.beam(oak,[k*.506,-.129,-.789],[k*.506,-.129,.788],.087,.117,.009)
      m.turn(bark,[k*.548,0,-.707],[[-.857,.067],[.082,.046],[.16,.049]],26)
      whipping(m,[k*.548,.107,-.707],.051,.006,5)
      cut(m,[k*.548,.161,-.707],.051,8)
    }
  })
  // Wrapped cane, a small centrepin reel and a length of gut running
  // through each guide. A stop knot holds the float to one depth.
  const tip:P=[9.83,.749,-2.481]
  lodge.piece('A line from the landing',zero,0,m=>{
    const cane = (t: number): P => [9.572+.254*t,.126+1.081*t-.458*t**3,-.862-1.619*t]
    m.tube(ash,sequence(32,j=>cane(j/31)),[.016,.012,.011,.004],13)
    m.tube(string,sequence(32,j=>{
      const [x,y,z]=cane(j/31)
      return [x+.007,y-.014,z]
    }),.0015,6)
    m.at(cane(.103),[0,0,-half],()=>{
      m.disc(iron,[0,.042,0],.051,.036)
      for(const h of [.019,.062]) m.hoop(brass,[0,h,0],.052,.005,28)
      m.disc(bronze,[0,.062,0],.013,.029)
      m.block(oak,[.026,.073,0],[.064,.007,.013],.002)
      m.disc(ash,[.052,.089,0],.01,.036)
    })
    for(const t of [.247,.381,.528,.727,.936,1]) {
      const [x,y,z]=cane(t)
      m.at([x+.004,y-.013,z],front,()=>m.hoop(bronze,zero,.013,.0018,13,5))
    }
    m.tube(string,[tip,[9.864,.321,-2.463],[9.839,-.118,-2.458],[9.852,-.39,-2.467]],.0013,6,21)
    m.bead(scarlet,[9.839,-.113,-2.458],[.023,.046,.023],18,10)
    m.disc(china,[9.839,-.108,-2.458],.023,.014)
    m.disc(ash,[9.839,-.058,-2.458],.004,.087)
  })
}

function weed(m: Detail) {
  radial(9,(a,i)=>m.at(zero,[0,a,0],()=>{
    const h=.23+.117*sin(i*7)
    m.patch(tone(moss,.76+.25*cos(i*11)),5,13,(u,v)=>{
      const a=2*u-1
      return [a*(.002+.021*sin(v*pi)),h*v,.019*a*a+.051*v*v+.032*sin(i+v*4),
        .72+.21*v-.21*a*a,.046*u,h*v]
    })
  }))
}

export function fishing(lodge: Lodge) {
  spring(lodge)
  shoal(lodge)
  landing(lodge)
  const rand=random(698)
  for(let i=0;i<118;i++) {
    const a = tau*i/118
    const w = 1.01+.042*sin(7*a)+.054*cos(3*a)+.022*sin(13*a)
    const x=poolX+1.92*w*cos(a), z=poolZ+1.78*w*sin(a)
    if (Math.abs(x-poolX)<.721 && z>poolZ) continue
    const kind=i%4
    lodge.stamp(`Water-polished rim · ${kind}`,m=>rock(m,kind%2?stone:shale,zero,[.144,.112,.118],kind),
      [x,-.052,z],a,[.74+.7*rand(),.68+.79*rand(),.71+.69*rand()],.59+.3*rand())
    if(i%5===0) lodge.stamp('Arrowgrass',weed,[x,-.071,z],a,.67+.54*rand())
  }
  for(let i=0;i<165;i++) {
    const a=tau*rand(),d=1.21*sqrt(rand())
    lodge.stamp('Gravel under the water',m=>rock(m,stone,zero,[.112,.086,.094],7,11),
      [poolX+d*cos(a),-.84,poolZ+d*sin(a)],a,.74+.68*rand(),.58+.35*rand())
  }
}
