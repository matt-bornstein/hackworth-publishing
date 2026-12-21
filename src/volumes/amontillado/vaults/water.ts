import {
  BufferAttribute, DynamicDrawUsage, Float32BufferAttribute, LatheGeometry, MeshPhysicalMaterial, RingGeometry,
  SphereGeometry, Vector2, Vector3, type Object3D,
} from 'three'
import type { P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, half, material, mesh } from '../../../world/workshop'
import { refract } from '../objects/glass'
import { ease, mix, phase } from '../phrasing'

const { atan2, cos, exp, hypot, max, min, sin, sqrt } = Math

export const saltTip: P = [-.289,3.14,.622]

// Unlike the ambient drips, this one has to arrive on a particular
// syllable and stay on the moving palm until the wipe. The contact and
// normal are measured on Montresor's hand in the local handR frame.
export function caughtDrop(s:Stage, touch:number, wipe:number) {
  const water=refract(new MeshPhysicalMaterial({
    color:0xe0f4ff,roughness:.05,ior:1.333,envMapIntensity:2.94,
    transparent:true,opacity:.114,depthWrite:false,
  }))
  const drop=mesh(s.live,new SphereGeometry(1,32,20),water,0,0,0)
  drop.name='Groundwater · in Montresor’s palm'
  const up=new Vector3(0,1,0), axis=new Vector3()
  const [x,y,z]=saltTip, impact=phase(touch), end=phase(wipe)
  const halfG=4.905, hang=.009, radius=.0058, flight=sqrt((y-hang-radius-1.5892)/halfG)
  return (t:number,hand:Object3D)=>{
    const dt=t-impact, growth=ease(dt,-flight-1.12,-flight)
    const wet=1-ease(t,end-.47,end)
    drop.visible=growth>0 && wet>0
    drop.quaternion.identity()
    drop.position.set(x,y,z)
    drop.scale.setScalar(1)
    if (!drop.visible) return
    if (dt<0) {
      // Surface tension pulls the elongated bead round after it breaks
      // free. Conserve volume and let the centre follow the ballistic arc.
      const fall=max(0,dt+flight)
      const height=mix(hang,radius,ease(fall,0,.073))
      const width=radius*sqrt(radius/height)*growth
      drop.scale.set(width,height*growth,width)
      drop.position.y-=hang*growth+halfG*fall**2
      return
    }
    const settle=ease(dt,0,.055), depth=mix(radius,.00078,settle)
    const height=depth*wet, spread=radius*sqrt(radius/depth)*wet
    hand.localToWorld(drop.position.set(-.0208,-.0575,.0734))
    axis.set(.7719,-.5457,-.3261).transformDirection(hand.matrixWorld).lerp(up,1-settle).normalize()
    drop.position.addScaledVector(axis,height)
    drop.quaternion.setFromUnitVectors(up,axis)
    drop.scale.set(spread,height,spread)
  }
}

// A shallow lens on the flags, not a second floor. Capillary undulations
// displace its vertices and normals at the actual moment of impact. No
// extra planar reflection pass: use the production's interior cube probe.
export function drip(s: Stage, [x,y,z]: P, rx: number, rz: number,
  vessel?: { surface: number; yaw: number; centre: [number, number] }) {
  const surface = vessel?.surface ?? s.heightAt(x,z)+.006
  const g = group(s.live,x,surface,z,vessel?.yaw)
  g.name = 'Groundwater · from the seam to the flags'
  const fall = y-surface, time = sqrt(fall/4.905), seed = x*35+z*17
  const period = time+1.762+.544*sin(seed), offset = .5+.47*cos(seed)
  const water = material('crypt:meniscus',()=>new MeshPhysicalMaterial({
    vertexColors:true,transparent:true,depthWrite:false,metalness:.18,roughness:.076,
    envMapIntensity:2.34,ior:1.333,clearcoat:.57,clearcoatRoughness:.089,
  }))
  const geometry = new RingGeometry(0,1,64,32).rotateX(-half)
  const {position,normal} = geometry.attributes
  const colour = new Float32Array(position.count*4), radii = new Float32Array(position.count)
  for (let i=0;i<position.count;i++) {
    const u = position.getX(i), v = position.getZ(i), a = atan2(v,u), r = hypot(u,v)
    const rim = vessel ? 1 : 1+r*(.11*sin(5*a+seed)+.084*cos(11*a-seed)+.031*cos(23*a))
    const dx = rx*u*rim+(vessel?.centre[0]??0), dz = rz*v*rim+(vessel?.centre[1]??0)
    position.setXYZ(i,dx,0,dz)
    radii[i] = hypot(dx,dz)
    colour.set([.066,.093,.094,vessel?.91:.58*min(1,(1-r)*6)],i*4)
  }
  geometry.setAttribute('color',new Float32BufferAttribute(colour,4))
  if (position instanceof BufferAttribute) position.setUsage(DynamicDrawUsage)
  if (normal instanceof BufferAttribute) normal.setUsage(DynamicDrawUsage)
  const pool = mesh(g,geometry,water,0,0,0)
  pool.receiveShadow = true
  pool.name = 'Groundwater · spreading ripples'
  const bead = material('crypt:drop',()=>new MeshPhysicalMaterial({
    color:0xdff4fa,metalness:.41,roughness:.079,ior:1.333,envMapIntensity:3.14,
    transparent:true,opacity:.58,depthWrite:false,
  }))
  const section = [[0,-1],[.52,-.84],[.74,-.53],[.769,-.23],[.55,.17],[.28,.61],[.07,.88],[0,1]]
  const drop = mesh(g,new LatheGeometry(section.map(([r,h])=>new Vector2(r,h)),12),bead,0,fall,0)
  drop.name = 'Groundwater · falling bead'
  const edge = max(.106,min(rx,rz)*.72)
  s.ticks.push(t=>{
    const phase = (t+offset*period)%period
    const dt = phase-time, growth = dt<0 ? 1 : min(1,dt/(period-time))
    drop.scale.setScalar(growth*.0083+.0004)
    drop.scale.y *= dt<0 ? 1+phase*1.65 : 1.37
    drop.position.y = fall-(dt<0?4.905*phase*phase:drop.scale.y)
    const since = dt<0 ? dt+period : dt
    for (let i=0;i<position.count;i++) {
      const r = radii[i], u = position.getX(i), v = position.getZ(i)
      const wave = r/edge-since*1.52
      const amplitude = .0034*exp(-9*wave*wave-1.95*since)*min(1,since*76)
      const slope = amplitude*(36*cos(36*wave)-18*wave*sin(36*wave))/edge
      const gain = 1/sqrt(1+slope*slope)
      const k = -gain*slope/max(.015,r)
      normal.setXYZ(i,k*u,gain,k*v)
      position.setY(i,amplitude*sin(36*wave))
    }
    position.needsUpdate = normal.needsUpdate = true
  })
}
