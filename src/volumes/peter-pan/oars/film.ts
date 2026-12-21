import {
  Color, DoubleSide, DynamicDrawUsage, Float32BufferAttribute, InstancedMesh,
  Matrix4, MeshPhysicalMaterial, SphereGeometry, TorusGeometry, type Vector3,
} from 'three'
import { group, lit, mesh, random, spark } from '../../../world/workshop'
import { clamp, ease, hold, mix, peak, ramp, vec, type Direction } from '../direction'
import { droplets } from './waterline'

const { PI, sin, cos, abs } = Math
const tau=2*PI
export const size=.174

// Thin oily swirls showing a different colour on each side. Alpha rises
// at grazing incidence; each film still shows the view through the other.
function iridescence() {
  const shell=new SphereGeometry(1,56,36)
  const p=shell.getAttribute('position'), colours:number[]=[]
  for(let i=0; i<p.count; i++) {
    const x=p.getX(i), y=p.getY(i), z=p.getZ(i)
    const depth=1+y*.61+.085*sin(4*x+1.7*cos(5*z+3*y))
    const sheen=new Color().setHSL(depth,.68,.62+.14*cos(11*depth))
    colours.push(sheen.r,sheen.g,sheen.b)
  }
  shell.setAttribute('color',new Float32BufferAttribute(colours,3))
  const coat = new MeshPhysicalMaterial({
    name:'Rainbow water · thinning film', transparent:true, opacity:.53, depthWrite:false,
    side:DoubleSide, vertexColors:true, roughness:.04, ior:1.331, iridescence:1,
    iridescenceIOR:1.337,iridescenceThicknessMinimum:310,iridescenceThicknessMaximum:820,
    clearcoat:1,clearcoatRoughness:.027,envMapIntensity:2.42,
  })
  coat.onBeforeCompile = shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float rim = 1. - abs(dot(normalize(vViewPosition),normal));
      diffuseColor.a *= .31 + 1.24*rim;
      outgoingLight += diffuseColor.rgb * (.02 + 1.36*rim*rim);
      #include <opaque_fragment>
    `)
  }
  return {shell,coat}
}

/** The bubbles have finite lives. An endpoint may be a posed socket:
 * keep that measurement local to the collision so a subsequent dive
 * doesn't pull a departing ball away from its trajectory. */
export type Hit = [at: number, position: Vector3, arc: number, contact?: () => Vector3]
export function rainbow(d: Direction) {
  const {shell,coat}=iridescence()
  const ball=group(d.s.live)
  ball.name='Rainbow water · ball in play'
  const film=mesh(ball,shell,coat,0,0,0)
  film.renderOrder=4
  const pint=lit(0xe9f7ff,2.31)
  for(const [latitude,start,len] of [[.49,.61,.48],[-.41,-2.13,.23],[.72,.88,.32]]) {
    const gleam=mesh(ball,new TorusGeometry(Math.sqrt(1-latitude**2),.008,6,23,len),pint,0,0,latitude)
    gleam.rotation.z=start
  }
  spark(ball,.48,.73,.484,0xfff3d6,.53,.76)
  const glow=d.s.lightAt(0,0,0,0xffe7b2,0,1.41)
  glow.name='Lagoon · colours on the players'
  const burst=droplets(d,'Film flying apart',119,8256)
  const v=vec(0,0,0)

  function volley(t: number, ...hits: Hit[]) {
    const first=hits[0][0], [last,end]=hits.at(-1)!
    const i=Math.min(hits.length-2,Math.max(0,hits.findLastIndex(([at])=>t>=at)))
    const [a,from,h,toA]=hits[i], [b,to,,toB]=hits[i+1]
    const k=ramp(t,a,b), x=from.clone(), y=to.clone()
    const leave=1-ease(t-a,.01,.55), arrive=1-ease(b-t,.01,.55)
    if(toA && leave) x.lerp(toA(),leave)
    if(toB && arrive) y.lerp(toB(),arrive)
    v.lerpVectors(x,y,k)
    v.y+=4*k*(1-k)*h
    v.z+=.24*sin(2*PI*k)
    ball.position.copy(v)
    ball.visible=t>=first && t<last
    // The surface meets the player at full radius; the squash travels
    // across it on the rebound, not while the two are still separated.
    const change=toA ? .19*peak(t-a,0,.047,.14) : 0
    const inflate=clamp(.11+ease(t,first,first+.41))+.32*ease(t,last-.08,last)
    const r=size*inflate
    ball.scale.set(r*(1+change*.57),r*(1-change),r*(1+change*.57))
    ball.rotation.set(.17*sin(3*t),.39*t,.88*sin(1.73*t))
    glow.position.copy(v)
    glow.color.setHSL(.13*t,.77,.64)
    glow.intensity=ball.visible?.33+2.07*change:0
    burst(end,t-last,.14,.038,1.82,1.18)
    return v
  }
  return {volley,ball}
}

// Behind the main rally, smaller films pass one another at different
// heights; rain draining from the bow feeds the games in both channels.
export function shoal(d: Direction, flare: number, calm: number, rain: number, gone: number) {
  const {shell,coat}=iridescence()
  const rng=random(88891)
  const balls=new InstancedMesh(shell,coat,49)
  balls.name='Refractions · a dozen games'
  balls.renderOrder=3
  balls.instanceMatrix.setUsage(DynamicDrawUsage)
  balls.frustumCulled=false
  d.s.live.add(balls)
  const points=Array.from({length:balls.count},(_,i)=>({
    a:tau*i/balls.count,shade:rng(),speed:rng(),lag:rng(),rad:.047+.073*rng(),
  }))
  const m=new Matrix4()
  d.after((_p,t)=>{
    const dream=1-ease(t,flare,calm)
    let count=0
    for(const [i,b] of points.entries()) {
      const q=(t*.21+b.lag)%1
      const u=b.a+.67*sin(.253*t+b.a)
      const w=hold(t,rain+b.lag*7,rain+b.lag*7+.68,gone-b.lag*2,gone)
      if (!dream && !w) continue
      const r=1.7+.47*sin(u*4+t*.37)+.75*b.shade
      const z=dream ? 1.03+r*sin(u)*.36 : (i%3===0 ? -.77 : -1.69)+.29*sin(b.a+q*PI)
      const play=i<12 ? .25*t+.44*b.speed*t+b.a : q*PI
      const x=dream ? r*cos(u) : i<12 ? 4.43*cos(play) : (i%2?1:-1)*(3.57+2.18*b.speed+.5*sin(u))
      const y=dream ? .43+b.speed*.57+.23*sin(3*u+t*.4)
        : i<12 ? -.18+abs(sin(play))*(1.78+b.shade*1.66) : -.4+q*(1.14+2.17*b.shade)
      const size=b.rad*(dream ? dream*(.66+b.speed*1.3) : w*(i<12?1:sin(q*PI)*.43))
      const scale=mix(1,1.21,dream)
      balls.setMatrixAt(count++,m.makeScale(scale*size,size,size).setPosition(x,y,z))
    }
    balls.count=count
    balls.visible=count>0
    balls.instanceMatrix.needsUpdate=true
  })
}
