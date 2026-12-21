import * as T from 'three'
import { pi, sequence, tau, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { canvasMap, put, random } from '../../../world/workshop'
import type { Visit } from '../story'
import { at, ease, hold, peak } from '../time'

/** One draw for the entire district. A small, dense wisp rolls out of each
 * pot, opens into the wind and loses opacity as the next one overtakes it. */
function fires(s:Stage,pots:P[]) {
  const rng=random(41973)
  const count=pots.length*13, seeds=new Float32Array(count*4)
  const haze=new T.ShaderMaterial({
    name:'London · chimney smoke',transparent:true,depthWrite:false,
    uniforms:{seconds:{value:0},ash:{value:new T.Color(s.late?0x7a829a:0x857d76)}},
    vertexShader:/* glsl */`
      attribute vec4 plume;
      uniform float seconds;
      varying vec2 st;
      varying float fade;
      void main() {
        float t=fract(plume.x+seconds*(.104+.051*plume.y));
        float twist=plume.w*6.283+3.*t;
        float drift=sin(9.*t+plume.y*5.)*.22 + (plume.z-.5)*2.;
        vec3 lift=vec3(t*(drift+4.2*t),t*(4.7+2.8*plume.y),t*(.27+drift*1.34));
        vec4 p=modelViewMatrix*instanceMatrix*vec4(lift,1.);
        p.xy+=position.xy*(.32+t*(1.44+1.98*plume.w));
        gl_Position=projectionMatrix*p;
        st=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*(uv-.5)*2.;
        fade=(1.-smoothstep(.01,.989,t))*smoothstep(0.,.047,t)*.246;
      }
    `,
    fragmentShader:/* glsl */`
      uniform vec3 ash;
      varying vec2 st;
      varying float fade;
      void main(){
        vec2 q=st+.063*sin(st.yx*7.+.34*sin(st.xy*11.));
        float edge=max(.0,1.-dot(q,q));
        float light=.73+.27*st.y+.089*sin(q.x*11.+q.y*8.);
        gl_FragColor=vec4(ash*light,fade*edge*edge);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  })
  const puffs=new T.InstancedMesh(new T.PlaneGeometry(),haze,count)
  puffs.name='Coal smoke · a shared wind over the roofs'
  const m=new T.Matrix4()
  pots.forEach(([x,y,z],i)=>{
    const first=rng()
    for (let j=0;j<13;j++) {
      const h=i*13+j
      seeds.set([first+j/13,rng(),rng(),rng()],h*4)
      puffs.setMatrixAt(h,m.makeTranslation(x,y,z))
    }
  })
  puffs.geometry.setAttribute('plume',new T.InstancedBufferAttribute(seeds,4))
  puffs.frustumCulled=false
  s.live.add(puffs)
  s.ticks.push(t=>{haze.uniforms.seconds.value=t})
}

function flurry(s:Stage) {
  const rng=random(3181)
  const flakes=sequence(1338,()=>[rng()*57-31,rng()*12,rng()*11.52-5.76,.411+.276*rng()])
  const geo=new T.BufferGeometry(), pos=new T.Float32BufferAttribute(new Float32Array(3*flakes.length),3)
  geo.setAttribute('position',pos)
  const snow=new T.Points(geo,new T.PointsMaterial({
    color:0xf4faff,size:.028,opacity:.78,transparent:true,depthWrite:false,
  }))
  snow.name='The last snow flurries'
  snow.frustumCulled=false
  s.live.add(snow)
  s.ticks.push(t=>{
    for (let i=0;i<flakes.length;i++) {
      const [x,y,z,rate]=flakes[i], fall=((t*rate+y)%12+12)%12
      pos.setXYZ(i,x+.18*fall+.162*Math.cos(.976*t+y),12-fall,z+.248*Math.sin(t*.878+x))
    }
    pos.needsUpdate=true
  })
}

/** The stars may watch and wink, never walk about or come down to the
 * pavement. Only the smallest is low enough to catch in the nursery pane.
 * Their flurry belongs to the clause about the door, not elapsed time. */
function stars(s:Stage,v:Visit) {
  const rng=random(60121)
  const positions:number[]=[], phases:number[]=[]
  for (let i=0;i<1043;i++) {
    const a=tau*rng(), latitude=.372+.612*rng()
    const reach=153*Math.sqrt(1-latitude*latitude)
    positions.push(reach*Math.sin(a),153*latitude,reach*Math.cos(a))
    phases.push(tau*rng())
  }
  const stars=new T.BufferGeometry()
  stars.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  const colors=new T.Float32BufferAttribute(new Float32Array(positions.length),3)
  stars.setAttribute('color',colors)
  const points=new T.Points(stars,new T.PointsMaterial({
    vertexColors:true,sizeAttenuation:false,size:2.13,transparent:true,opacity:.83,
    fog:false,blending:T.AdditiveBlending,depthWrite:false,
  }))
  points.name='The commotion in the firmament'
  s.live.add(points)
  const map=canvasMap(192,192,c=>{
    const stroke=c.createRadialGradient(96,96,0,96,96,96)
    stroke.addColorStop(0,'#ffffff')
    stroke.addColorStop(.09,'#ffffffba')
    stroke.addColorStop(.34,'#ffffff29')
    stroke.addColorStop(1,'#ffffff00')
    c.fillStyle=stroke
    c.fillRect(0,0,192,192)
    c.translate(96,96)
    for (let j=0;j<4;j++) {
      c.rotate(pi/2)
      c.fillStyle='#ffffffad'
      c.beginPath()
      c.moveTo(-5,0)
      c.lineTo(0,j%2?62:84)
      c.lineTo(5,0)
      c.fill()
    }
  })
  const fire=new T.SpriteMaterial({map,color:0xffe6a4,blending:T.AdditiveBlending,transparent:true,depthWrite:false})
  const star=put(s.live,new T.Sprite(fire),-2,10.86,-6.91)
  star.name='The smallest star · a reflection in the pane'
  const wink=at(2,103,'winking'), door=at(2,103,'closed on'), commotion=at(2,103,'commotion')
  const small=at(2,103,'smallest'), call=at(2,104,'Now')
  s.script!.details.push((t,line)=>{
    const p=line-10000*v.chapter
    const movement=hold(p,door,commotion,small,call)
    const flash=peak(p,small,call,104.93), glimmer=.184*peak(p,wink-.011,wink,wink+.013)
    for (let i=0;i<phases.length;i++) {
      const a=phases[i], old=i%5===0
      const wave=Math.max(0,Math.cos(a+t*(old?.531:1.433)+movement*9.36))**8
      const power=(.173+.514*wave)*(1+(old?.17:3.86)*movement)
      colors.setXYZ(i,power,power*.921,power*(old?.716:1.33))
    }
    colors.needsUpdate=true
    points.material.size=2.04+movement*1.13
    fire.opacity=.221+.54*ease(p,commotion,small)+.23*flash
    star.scale.setScalar(.306+glimmer+.48*movement+1.192*flash)
    fire.rotation=.099*Math.sin(t*2.71)
  })
}

export function weather(s:Stage,v:Visit,smoke:P[]) {
  fires(s,smoke)
  if (v.beat==='stars') {
    flurry(s)
    stars(s,v)
  }
}
