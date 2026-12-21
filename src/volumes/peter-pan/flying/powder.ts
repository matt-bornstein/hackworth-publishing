import {
  BackSide, BoxGeometry, Color, DynamicDrawUsage, InstancedMesh, Matrix4, Mesh,
  Quaternion, ShaderMaterial, SphereGeometry,
} from 'three'
import { brass, ebony, gilt, paint, silver, walnut } from '../../../furniture/finishes'
import { model, pi, radial } from '../../../furniture/workshop'
import { clamp, ease, hold, peak, vec, type Direction } from '../direction'
import { stock } from '../materials'
import { cos, indicate, sin, type Land } from './air'
import { flecks } from './wake'

// A second scene, in depth: the watchers have been following the last
// glimmer long before the report. The telescope has its own leather grip
// and real objective and eyepiece; it moves with the watch's eye.
export function watch(d:Direction,set:Land) {
  const [x,y,z]=set.watch, [gx,gy,gz]=set.gunner
  const lookout=d.actor('starkey',x,z,-.27,'idle',y)
  const hand=d.actor('bill',gx,gz,.3,'idle',gy)
  const glass=model('The last glimmer · telescope',m=>{
    m.at([0,0,0],[pi/2,0,0],()=>{
      m.turn(ebony,[0,0,0],[[0,.031],[.012,.033],[.019,.024],[.034,.023]],24)
      const lens=paint('prism',0x719995)
      m.bead(lens,[0,.005,0],[.022,.006,.022],24,8)
      for (let i=0;i<3;i++) {
        const r=.024+.008*i
        m.turn(i===1 ? walnut : brass,[0,.029+.129*i,0],
          [[0,r+.003],[.007,r+.003],[.009,r],[.12,r],[.123,r+.005],[.132,r+.005]],32)
        for (const h of [.045,.053,.146]) m.hoop(gilt,[0,.129*i+h,0],r,.0023,36)
      }
      m.turn(brass,[0,.416,0],[[0,.044],[.112,.046],[.116,.051],[.129,.051],[.128,.042],[.08,.042]],32,1,false)
      m.bead(lens,[0,.523,0],[.042,.011,.042],32,12)
      radial(17,a=>m.bead(silver,[.05*sin(a),.536,.05*cos(a)],.0026))
    })
  })
  const match=model('Slow match · glowing end',m=>{
    m.rod(walnut,[0,-.14,0],[0,1.17,0],.021,.013,14)
    m.rod(ebony,[0,1.16,0],[0,1.23,0],.014)
    m.tube(paint('satin',0x9e7653),[[0,1.13,0],[.036,1.2,0],[0,1.27,0]],.009,12,22,false,.024)
    m.bead(paint('filament',0xff7434),[0,1.27,0],.013,14,8)
  })
  d.s.live.add(glass,match)
  const shot=d.phase(d.at(120,'tremendous crash'))
  const eyeLine=vec(0,2.15,0), muzzle=vec(...set.muzzle)
  const vent=muzzle.clone().addScaledVector(eyeLine.clone().sub(muzzle).normalize(),-3.02)
  vent.y+=.17
  d.block((p,t)=>{
    const age=t-shot
    lookout.watch(eyeLine)
    lookout.mood.lids=peak(age,-.01,.15,.61)
    lookout.mood.bend=.11-.29*peak(age,0,.43,1.42)
    hand.watch(vent)
    hand.pose('brace',hold(age,-1.7,-.21,.85,2.41),ease(age,-1.3,.21))
    hand.mood.bend=.23*hold(p,100,102,120,121)
    hand.mood.lids=peak(age,-.05,.14,.54)
  })
  d.contact((_,t)=>{
    const age=t-shot
    const axis=eyeLine.clone().sub(lookout.at('eyeR')).normalize()
    axis.y-=.57*hold(age,-.04,.38,1.24,2.87)
    axis.x+=.09*sin(t*1.42)
    axis.normalize()
    glass.position.copy(lookout.at('eyeR')).addScaledVector(axis,.056)
    glass.quaternion.setFromUnitVectors(vec(0,0,1),axis)
    lookout.hand('right',glass.position.clone().addScaledVector(axis,.139),1,.83)
    lookout.hand('left',glass.position.clone().addScaledVector(axis,.312),1,.73)
    indicate(hand,'right',vent,hold(age,-1.73,-.59,0,.52))
    const arm=hold(age,-.97,-.01,.013,.37)
    const grip=hand.local(.21,1.12,.28)
    const butt=vent.clone().add(grip.clone().sub(vent).setLength(1.27))
    const at=hand.hand('left',grip.lerp(butt,arm),1,.93)
    const reach=vent.clone().sub(at)
    const pose=vec(.41,.71,.61).normalize().lerp(reach.clone().normalize(),arm).normalize()
    // Slide the wood in the palm to seat the ember, keeping the staff rigid.
    match.position.copy(at).addScaledVector(pose,arm*(reach.length()-1.27))
    match.quaternion.setFromUnitVectors(vec(0,1,0),pose)
  })
}

// The pressure front outruns the combustion products. Integrate the
// latter through closed, independently moving volumes; no camera cards.
const volume=`
varying vec3 edge,eye;
varying float seed;
void main(){
  mat4 shape=modelMatrix*instanceMatrix;
  eye=(inverse(shape)*vec4(cameraPosition,1.)).xyz;
  edge=position;
  seed=float(gl_InstanceID);
  gl_Position=projectionMatrix*viewMatrix*shape*vec4(edge,1.);
}`
const billow=`
uniform float age,density;
varying vec3 edge,eye;
varying float seed;
float hash(vec3 p){
  return fract(sin(dot(p,vec3(31.2,78.54,118.8)))*412.64);
}
float chaff(vec3 p){
  vec3 v=floor(p), w=fract(p);
  w*=w*(3.-2.*w);
  const vec3 x=vec3(1.,0.,0.),y=x.zxy,z=x.yzx;
  return mix(mix(mix(hash(v),hash(v+x),w.x),mix(hash(v+y),hash(v+x+y),w.x),w.y),
             mix(mix(hash(v+z),hash(v+x+z),w.x),mix(hash(v+y+z),hash(v+x+y+z),w.x),w.y),w.z);
}
void main(){
  vec3 ray=normalize(edge-eye);
  float along=-dot(eye,ray), square=1.-dot(eye+ray*along,eye+ray*along);
  if(square<=0.) discard;
  float reach=sqrt(square), nearSide=max(0.,along-reach);
  float stepSize=(along+reach-nearSide)/9., plume=0.;
  for(int j=0;j<9;j++){
    vec3 at=eye+ray*(nearSide+(float(j)+.5)*stepSize);
    vec3 p=at*2.6+vec3(seed,-age*.74,seed*5.);
    float turbulence=chaff(p)+.3*chaff(2.1*p);
    plume+=smoothstep(.26,.8,turbulence+.41-dot(at,at))*stepSize;
  }
  float warm=exp(-age*3.)*max(0.,2.-seed*.057);
  vec3 colour=mix(vec3(.12,.145,.19),vec3(.62,.65,.67),smoothstep(-1.,1.,edge.y));
  gl_FragColor=vec4(colour+vec3(2.6,.83,.21)*warm,1.-exp(-density*plume));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

export function discharge(d:Direction,set:Land,crash:number) {
  const muzzle=vec(...set.muzzle), through=vec(0,2.15,0).sub(muzzle)
  const axis=through.clone().normalize()
  const flash=d.s.lightAt(...set.muzzle,0xffbc69,0,34)
  flash.name='Long Tom · flash at the muzzle'
  const ball=new Mesh(new SphereGeometry(.081,36,20),stock('iron',0x50565c,.27,.6))
  ball.name='Long Tom · round shot'
  ball.castShadow=ball.receiveShadow=true
  const haze=new ShaderMaterial({
    uniforms:{age:{value:0},density:{value:0}},
    side:BackSide,transparent:true,depthWrite:false,vertexShader:volume,fragmentShader:billow,
  })
  const smoke=new InstancedMesh(new BoxGeometry(2,2,2),haze,24)
  smoke.name='Long Tom · the hanging bank of powder smoke'
  smoke.frustumCulled=false
  smoke.instanceMatrix.setUsage(DynamicDrawUsage)
  d.s.live.add(smoke,ball)
  const fire=flecks(d,'Long Tom · escaping flame',182,0xffcd78,true)
  const sparks=flecks(d,'Long Tom · burning wadding',119,0xff9635,true)
  const embers=new Color(0xff9d4c), glare=new Color(0xffefc4)
  const mat=new Matrix4(),size=vec(1,1,1),rot=new Quaternion()
  d.after((_,t)=>{
    const age=t-d.phase(crash)
    const light=peak(age,-.041,0,.42)
    flash.intensity=1860*light
    flash.color.copy(embers).lerp(glare,light)
    d.s.exposure=1.12+light*.73-.19*peak(age,.24,.58,1.76)
    ball.visible=age>=0 && age<.77
    ball.position.copy(muzzle).addScaledVector(through,clamp(age/.176,0,4.5))
    ball.position.y-=1.8*clamp(age,0,.8)**2
    const u=clamp(age/.52)
    fire(light,i=>{
      const a=i*2.4, f=.27+.72*(i%17)/16
      const plume=axis.clone().add(vec(.23*cos(a),.26*sin(a),0))
      return [muzzle.clone().addScaledVector(plume,(1.17+3.1*u)*f),.064*(1-u)*f,4.7,plume]
    })
    const c=clamp(age/1.67)
    sparks(sin(c*pi),i=>{
      const speed=3.4+4*sin(11*i), v=axis.clone().multiplyScalar(8+speed)
      v.x+=speed*cos(i*19)
      v.y+=speed*sin(i*19)-6*c
      return [muzzle.clone().addScaledVector(v,c),.013*(1-c),4,v]
    })
    smoke.visible=age>=0 && age<11
    if (smoke.visible) {
      haze.uniforms.age.value=age
      haze.uniforms.density.value=.84*hold(age,0,.17,1.63,11)
      const swell=1-Math.exp(-age*2.21)
      for (let i=0;i<smoke.count;i++) {
        const a=i*2.399963, r=(.19+.13*(i%7))*swell+.086*age
        const at=muzzle.clone().addScaledVector(axis,(.29+.13*i)*swell)
        at.add(vec(r*cos(a)+age*.44,r*sin(a)+age*.26,age*.15))
        size.setScalar(.09+.87*r+.4*swell)
        size.z*=1.26
        smoke.setMatrixAt(i,mat.compose(at,rot,size))
      }
      smoke.instanceMatrix.needsUpdate=true
    }
  })
}
