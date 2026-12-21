import {
  Color, DynamicDrawUsage, InstancedMesh, Matrix4, MeshPhysicalMaterial, SphereGeometry,
  type Vector3,
} from 'three'
import { group, random } from '../../../world/workshop'
import { clamp, mix, vec, type Direction, type Performer } from '../direction'
import type { lagoon } from '../lagoon'

export type Lagoon = ReturnType<typeof lagoon>
export const east = Math.PI/2, west = -east
const { sin, cos, PI } = Math

export function children(d: Direction) {
  const boys = (['peter','johnIsland','michaelIsland','tootles','nibs','slightly','curly','twin1','twin2'] as const)
    .map(who => d.actor(who,0,0))
  const [peter,john,michael,tootles,nibs,slightly,curly,twin1,twin2] = boys
  const wendy = d.actor('wendyIsland',0,0)
  return { boys,peter,john,michael,tootles,nibs,slightly,curly,twin1,twin2,wendy }
}

/** Use a point where a subject changes, disappears, or ducks below the surface. */
export function mark(d: Direction, label: string, second: boolean) {
  const target = group(d.s.live)
  target.name = label
  d.guide(target,label,second,0)
  return target.position
}

// Set the position of the head, not of feet dangling in a deep channel.
// A sculling swimmer can lift his chin, duck or stretch out into a stroke
// without the change of inclination moving his head a metre backwards.
export function swim(a: Performer, x: number, z: number, yaw: number, crown: number, pitch=.21, roll=0) {
  const length = 1.72 * a.scale
  const fore = length * sin(pitch) * cos(roll), across = -length*sin(roll)
  a.place(x - fore*sin(yaw) - across*cos(yaw), z - fore*cos(yaw) + across*sin(yaw), yaw,
    crown - length*cos(pitch)*cos(roll),pitch,roll)
  a.mood.damp = 1
  a.mood.bend = -.31*pitch
  a.mood.nod = -.47*pitch
}

/** One pair of hands sweeping the water; outside elbow leads on recovery.
 * Swimming is followed by the object or partner grip, never the reverse. */
export function scull(a: Performer, stroke: number, reach=1) {
  for (const side of [-1,1]) {
    const f = stroke + (side>0 ? PI : 0)
    const at = a.local(side*(.36+.14*cos(f)),1.16+.16*sin(f),.23+.28*sin(f+.4))
    a.hand(side<0?'right':'left',at,reach,.07,.03,vec(-side*.3,-1,.2))
  }
}

/** Water caught in a sleeve, or thrown off a breaking film. A seeded
 * impulse rather than a simulation, so it can collect itself on rewind. */
export function droplets(d: Direction, name: string, count: number, seed: number) {
  const rng = random(seed)
  const wet = new MeshPhysicalMaterial({
    name:'Sea beads',color:0xd0f3fc,roughness:.045,clearcoat:1,clearcoatRoughness:.03,
    iridescence:.23,ior:1.333,transparent:true,depthWrite:false,opacity:.82,envMapIntensity:2.4,
  })
  const drops = new InstancedMesh(new SphereGeometry(1,9,6),wet,count)
  drops.name = name
  drops.renderOrder = 3
  drops.instanceMatrix.setUsage(DynamicDrawUsage)
  drops.frustumCulled = false
  drops.receiveShadow = true
  d.s.live.add(drops)
  const frame = new Matrix4()
  const seeds = Array.from({length:count},(_,i)=>{
    const a = 2*PI*rng(), r=.25+.75*rng(), h=rng()
    drops.setColorAt(i,new Color().setHSL(rng(),.59,.91))
    return {x:r*sin(a),z:r*cos(a),h,wait:rng(),size:.003+rng()**2*.009}
  })
  function jet(origin: Vector3, age: number, radius: number, span: number, lift: number, spread=1) {
    let n=0
    for (const bead of seeds) {
      const t=age-span*bead.wait
      if (t<0 || t>1.25) continue
      const speed = lift*(.23+.77*bead.h)
      const y = origin.y + (speed - 4.905*t)*t
      if (y<-.42) continue
      const r=radius+t*spread, w=bead.size*clamp(1-t*.78)
      frame.makeScale(w,w*(1+Math.abs(speed-9.81*t)*.68),w)
      frame.setPosition(origin.x+bead.x*r,y,origin.z+bead.z*r)
      drops.setMatrixAt(n++,frame)
    }
    drops.count=n
    drops.visible=n>0
    drops.instanceMatrix.needsUpdate=true
  }
  return jet
}

/** Drops on the wet cast catch the sky at different instants. Tiny solid
 * lenses remain attached to the limbs throughout the jump or the pinch. */
export function glints(d: Direction, cast: Performer[]) {
  const parts = ['elbowL','elbowR','calfL','calfR','footR','handR','armL']
  const wet = new MeshPhysicalMaterial({
    color:0x99dceb, name:'Lagoon · wet cuffs', roughness:.026, clearcoat:1,
    metalness:.36,envMapIntensity:2.8, emissive:0x95cff2, emissiveIntensity:.38,
  })
  const beads = new InstancedMesh(new SphereGeometry(1,12,7),wet,cast.length*parts.length)
  beads.name='Salt in the sun'
  beads.frustumCulled=false
  beads.instanceMatrix.setUsage(DynamicDrawUsage)
  d.s.live.add(beads)
  const m=new Matrix4()
  return (t:number, intensity:number)=>{
    let n=0
    for (const [i,a] of cast.entries()) if (a.visible) {
      for (const [j,part] of parts.entries()) {
        const dx = j%2 ? -.05 : .05
        const p = a.at(part,dx,.012,j<4?.068:.043)
        const shimmer = clamp(cos(t*mix(1.75,2.4,j/parts.length)+j*4.36+i*17.9))**10
        const size = .003+.012*shimmer*intensity
        beads.setMatrixAt(n++,m.makeScale(size*.83,size,size).setPosition(p))
      }
    }
    wet.emissiveIntensity=.09+intensity*1.7
    beads.count=n
    beads.instanceMatrix.needsUpdate=true
  }
}
