import {
  AdditiveBlending, BoxGeometry, Color, Data3DTexture, DirectionalLight, DynamicDrawUsage,
  HemisphereLight, InstancedMesh, LinearFilter, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  Object3D, OctahedronGeometry, PointLight, RepeatWrapping, ShaderMaterial,
} from 'three'
import { tone } from '../../../furniture/finishes'
import { front, radial, ring, signs, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { scroll } from '../../../world/boroughs/relief'
import { half, lit, random, spark, turned } from '../../../world/workshop'
import { scatter } from '../../amontillado/air/scatter'
import { fibres } from '../air'
import type { Visit } from '../story'
import { brass, bronze, clamp, glass, iron, joint, zero, type Lodge } from './atelier'
import { rock, root } from './bark'

const { cos, sin, sqrt, PI } = Math

// The smoke-black hood encloses a whole grate, not a set of camera-facing
// candle sprites. Trace the four plumes through one rising noise field.
const vertex = /* glsl */`
  varying vec3 nearPoint, eye;
  void main() {
    nearPoint = position;
    eye = (inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`

const coalFire = /* glsl */`
  varying vec3 nearPoint, eye;
  uniform highp sampler3D eddies;
  uniform float phase, heat;
  void main() {
    vec3 dir = normalize(nearPoint-eye);
    vec3 wall = mix(vec3(-1.,0.,-1.),vec3(1.),step(vec3(0.),dir));
    vec3 travel = abs(wall-nearPoint)/max(abs(dir), vec3(1.e-6));
    const int n = 34;
    float stride = min(min(travel.x,travel.z),travel.y)/float(n);
    vec3 fire = vec3(0.);
    float air = 1.;
    for (int j=0;j<n;j++) {
      vec3 p = nearPoint+(float(j)+.5)*stride*dir;
      vec3 field = p*vec3(.084,.163,.258) - vec3(.032,.421,.007)*phase;
      vec3 gust = textureLod(eddies,field,0.).xyz-.5;
      vec3 curl = textureLod(eddies,field*3.07+.064*gust,0.).wyz-.5;
      vec2 st = p.xz + (.061+.59*p.y)*gust.xz + .105*curl.xy;
      float h = p.y+.25*gust.y+.106*curl.z;
      float flame = 0.;
      for (int k=0;k<4;k++) {
        float u = float(k);
        vec2 axis = vec2(.23*cos(2.1*u+3.*p.y),-.61+.391*u+.04*sin(7.*h+u));
        float a = 1.-smoothstep(.17,.77+.16*sin(2.*u+phase*2.5),h);
        float r = length((st-axis)*vec2(1.3,3.1));
        flame = max(flame, max(0.,1.-r/(.052+.71*a))*a);
      }
      float foot = smoothstep(.0,.052,p.y)*(1.-smoothstep(.82,1.,p.y));
      foot *= 1.-smoothstep(.78,.998,max(abs(p.x),abs(p.z)));
      float hot = clamp((flame-.21*gust.z)*1.23,0.,1.);
      vec3 hue = mix(vec3(2.12,.167,.009),vec3(8.3,3.15,.29),hot);
      hue += vec3(1.,2.31,2.07)*hot*hot*hot;
      float absorb = 1.-exp(-stride*foot*flame*(8.+53.*hot));
      fire += hue*air*absorb;
      air *= 1.-absorb;
    }
    if (air>.998) discard;
    gl_FragColor = vec4(fire/max(.002,1.-air),heat*(1.-air));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`

function burning(lodge: Lodge) {
  const {s} = lodge
  const at: P = [-4.33,.34,.32], rand = random(741)
  const field = new Data3DTexture(Uint8Array.from({length:4*32**3},()=>rand()*256),32,32,32)
  field.wrapS = field.wrapT = field.wrapR = RepeatWrapping
  field.minFilter = field.magFilter = LinearFilter
  field.needsUpdate = true
  s.cleanup.push(()=>field.dispose())
  const uniforms = { eddies:{value:field}, phase:{value:0}, heat:{value:1} }
  const flames = new Mesh(new BoxGeometry(2,1,2).translate(0,.5,0),new ShaderMaterial({
    uniforms, vertexShader:vertex, fragmentShader:coalFire, transparent:true, depthWrite:false,
  }))
  flames.name = 'Updraught · the four tongues'
  const fuel = joint(s.live,'The romantic fire',at)
  fuel.add(flames)
  const coal = new MeshStandardMaterial({
    name:'Banked coals', roughness:.92, vertexColors:true, emissive:0xff3704,
  })
  const embers = lodge.draw(fuel,'Cinders · banked under the billets',m=>{
    for (let i=0;i<106;i++) {
      const r=.013+rand()*.031
      rock(m,tone(iron,.21),[(rand()-.5)*.42,-.047+rand()*.077,(rand()-.5)*1.12],
        [r,.78*r,1.31*r],i,9)
    }
  })
  const cinders = embers.children[0] as Mesh
  cinders.material = coal
  const sparks = new InstancedMesh(new OctahedronGeometry(1),
    new MeshBasicMaterial({ transparent:true, blending:AdditiveBlending, depthWrite:false }),33)
  sparks.name='Hot sparks in the chimney throat'
  sparks.instanceMatrix.setUsage(DynamicDrawUsage)
  sparks.frustumCulled=false
  fuel.add(sparks)
  const ember = new Object3D(), hue = new Color()
  const fire = s.lightAt(...at,0xff8531,6.1,6.5)
  fire.name = 'Firelight on the stockings'
  return (t: number, heat: number, tilt: number) => {
    const flutter = .081*sin(8.3*t+cos(t*9))+.046*cos(t*17.2)+.029*sin(27.6*t)
    uniforms.phase.value=t
    uniforms.heat.value=sqrt(heat)
    flames.visible=sparks.visible=heat>0
    flames.rotation.z=sparks.rotation.z=tilt
    flames.scale.set(.32,(.083+.72*heat)*(1+flutter),.757)
    coal.emissiveIntensity = 2.03*heat*(1+flutter)
    const height=heat*(.217+.083*flutter)
    fire.position.set(at[0]+.086+.036*sin(t*3.81)-height*sin(tilt),
      at[1]+height*cos(tilt),at[2]+.17*cos(t*2.94))
    fire.intensity = 6.8*heat*(1+flutter)
    for (let i=0;i<sparks.count;i++) {
      const age=(t*(.46+.115*(i%6))+i*.61803)%1
      const a=5.84*age+37*i, size=heat*sin(age*PI)*(.46+.39*cos(i+t*.6))
      ember.position.set(.156*sin(a),age*1.308*heat,.46*sin(i*3.22)+age*.08*cos(a))
      ember.rotation.z=.41*cos(a)
      ember.scale.set(.002,.006,.002).multiplyScalar(size)
      ember.updateMatrix()
      sparks.setMatrixAt(i,ember.matrix)
      sparks.setColorAt(i,hue.setRGB(3.76,1.87-1.37*age,.07))
    }
    sparks.instanceMatrix.needsUpdate = sparks.instanceColor!.needsUpdate = true
  }
}

/** One gimballed oil cup, suspended over the bed. An open cage leaves
 * the near field of the wick clear. The blown chimney runs up through
 * the crown; the carved birds are the counterweights to the bail. */
export function lantern(m: Detail) {
  m.turn(bronze,zero,[[-.156,.028],[-.153,.048],[-.147,.061],[-.143,.059],[-.14,.048],
    [-.128,.052],[-.107,.093],[-.093,.109],[-.088,.111],[-.083,.11],[-.08,.105],
    [-.076,.115],[-.07,.116],[-.067,.111],[-.077,.088],[-.081,.04]],52)
  m.turn(brass,zero,[[-.089,.071],[-.071,.07],[-.061,.042],[-.055,.018],
    [-.043,.019],[-.04,.012]],34)
  m.disc(tone(iron,.41),[0,-.034,0],.009,.017)
  for (const [y,r] of [[-.134,.052],[-.118,.076],[-.083,.111],[-.077,.114],[.118,.086]]) {
    m.hoop(brass,[0,y,0],r,.0026,46,7)
  }
  m.turn(glass,zero,[[-.068,.058],[-.063,.064],[-.061,.065],[-.058,.063],
    [-.044,.061],[-.012,.068],[.009,.068],[.027,.064],[.053,.053],[.08,.046],
    [.14,.046],[.15,.049],[.153,.048],[.153,.046],[.147,.045]],55,1,false)
  // Goose-neck crown and pierced fret. Air passes through the holes.
  m.turn(bronze,zero,[[.107,.097],[.112,.107],[.119,.105],[.124,.085],
    [.138,.071],[.152,.066],[.152,.06],[.14,.058]],46,1,false)
  radial(14,(a,i)=>m.at(zero,[0,a,0],()=>{
    m.tube(i%2?brass:bronze,[[0,-.072,.103],[0,-.037,.101],
      [0,.015,.099],[0,.072,.091],[0,.115,.082]],.0029,8,21)
    m.tube(bronze,[[0,.111,.091],[.012,.091,.091],[.021,.089,.091],[.04,.111,.084]],.0026,7,12)
    m.bead(brass,[0,-.089,.109],[.006,.004,.004],9,6)
  }))
  for (const k of signs) {
    m.tube(brass,[[k*.105,-.074,0],[k*.134,.004,0],[k*.126,.115,0],
      [k*.073,.184,0],[0,.217,0]],.0054,12,21)
    scroll(m,bronze,[k*.123,-.063,0],.032,-k*.67,k)
    m.bead(brass,[k*.122,-.024,0],[.013,.009,.007],17,9)
    m.bead(brass,[k*.13,-.012,.002],.0064)
    m.rod(bronze,[k*.13,-.012,.007],[k*.132,-.014,.022],.004,.0007)
  }
  m.at([0,.22,0],front,()=>m.hoop(bronze,zero,.016,.003,23,8))
}

function oil(lodge: Lodge) {
  const {s} = lodge
  const pivot = joint(s.live,'The lamp swings',[.6,3.96,-1.35])
  lodge.draw(pivot,'Laid brass chain',m=>{
    for (let i=0;i<36;i++) m.at([0,-.0254*i,0],i%2 ? [0,0,half] : front,
      ()=>m.outline(i%3?brass:bronze,zero,i%2?ring(.0147,20,.0078):ring(.0078,20,.0147),.0025,7))
  })
  const bowl = lodge.draw(pivot,'One oil lamp',lantern,[0,-1.13,0])
  const wick = joint(bowl,'Oil wick',[0,-.03,0])
  turned(wick,lit(0xffb440,4.8),[[0,0],[.009,.006],[.013,.021],[.012,.033],[.005,.056],[0,.082]],0,0,0,21)
  spark(wick,0,.032,0,0xffc66c,.608,.31)
  return { pivot, bowl, wick }
}

// A chipped pocket of moon-coloured quartz lets light leak between the
// forked roots even at the very end of 13:19. It is not a second oil lamp.
const seam: P = [-1.91,3.48,1.28]
function quartz(lodge: Lodge) {
  lodge.piece('A seam of quartz between the roots',seam,0,m=>{
    for (const k of signs) {
      root(m,[[-.86,.66,.066*k],[-.58,.28,.16*k],[.024,.12,.237*k],
        [.55,.176,.16*k],[.82,.62,.046*k]],[.126,.084,.072,.112,.134],k)
    }
    for (let i=-8;i<=8;i++) {
      const x = i*.049
      m.at([x,.136,.082*sin(2.9*i)],[sin(i*8)*.13,3*i,.25*cos(i)],()=>{
        m.turn(glass,zero,[[-.121-.076*cos(i*8),.004],[-.047,.063],[.361,.079]],7)
      })
    }
  })
  const crystal = joint(lodge.s.fixed,'Light through the roots',seam)
  turned(crystal,lit(0x98dafa,lodge.s.late?.43:1.14),[[.027,-.013],[.104,.044],[.132,.14],[.058,.237]],
    0,.027,0,24).scale.x=2.84
}

/** Transfer the one shadow budget to a real second source at the exact
 * extinguishing cue. The wick, its halo and amber radiance then all go
 * to zero, and there is still a cool, raking key to find the closed door. */
export function lighting(lodge: Lodge, v: Visit) {
  const {s}=lodge
  const { pivot,bowl,wick } = oil(lodge), burn = burning(lodge)
  quartz(lodge)
  const key = s.practical('Oil lamp above the bed',{at:[.60,2.83,-1.35],color:0xffcd85,
    intensity:19.1,range:10.5,near:.235}) as PointLight
  const fill = s.lightAt(...seam,0xa7c9ff,2.1,10.5)
  const hot = new Color(0xffd492), low = new Color(0xff8736)
  const daylight = !s.late && s.light!=='dusk'
  const beam = daylight ? 11.2 : s.late ? 2.67 : 5.87
  const moon = new Color(daylight ? 0xc6e5ff : 0x89b9ff)
  let phase=0, fuel=1, flame=1, draught=0
  let air: ReturnType<typeof scatter> | undefined
  function light() {
    const flutter = .031*sin(phase*6.7)+.039*cos(phase*13.46)+.011*cos(phase*29.24)
    const oil = flame>0 ? key : fill
    const quartz = flame>0 ? fill : key
    quartz.name = 'Pale light between the roots'
    quartz.position.set(...seam)
    quartz.color.copy(moon)
    quartz.intensity=beam
    oil.name='Oil lamp above the bed'
    bowl.getWorldPosition(oil.position)
    oil.color.lerpColors(low,hot,clamp(.3+.7*flame+flutter))
    oil.intensity=19.1*flame*(1+flutter)
    wick.visible=flame>0
    wick.rotation.z=-pivot.rotation.z+flutter*1.45
    wick.scale.set(1,1+flutter*1.9,1).multiplyScalar(.21+.79*sqrt(flame))
    if (air) air.uniforms.medium.value.set(.00263,.005*flame)
  }
  function lamp(brightness: number, swing = 0) {
    flame=clamp(brightness)
    pivot.rotation.z=swing
    light()
  }
  function fire(brightness: number, tilt = 0) {
    fuel=clamp(brightness)
    draught=tilt
    burn(phase,fuel,draught)
  }
  s.script?.details.push(t=>{
    phase=t
    // The common sky and bounce are installed between construction and
    // the first sample. Use the same response for the direct renderer.
    if (!air) {
      const sun = s.scene.children.findLast(o=>o instanceof DirectionalLight && o.castShadow)
      if (sun instanceof DirectionalLight) {
        sun.intensity=daylight?.35:.112
        for (const o of s.scene.children) {
          if (o instanceof HemisphereLight) {
            o.intensity=daylight?.61:.47
            o.color.setHex(0xb0c0cf)
            o.groundColor.setHex(0x927260)
          }
          if (o instanceof DirectionalLight && !o.castShadow) {
            o.color.setHex(s.late?0x95a5c7:0xffceb2)
            o.intensity=daylight?.38:.178
          }
        }
        air=scatter(s,key,sun,true)
        fibres(s,v,air)
      }
    }
    if (air) air.uniforms.airTime.value=t
    light()
    burn(t,fuel,draught)
  })
  lamp(1)
  fire(1)
  return {lamp,fire}
}
