import { DynamicDrawUsage, InstancedMesh, Matrix4, MeshPhysicalMaterial, SphereGeometry } from 'three'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { clamp, ease, type Performer } from '../direction'

const {cos,sin,PI,max} = Math

/** A falling man raises a jet on the far side of his entry. The shorter
 * beads rebound from the hull; the thin bubble collar spreads and breaks.
 * No particle history: even seeking into a splash starts at its true age. */
export function wash(s: Stage, name: string, x: number, z: number) {
  const burst = group(s.live,x,-1.65,z)
  burst.name = name
  const rand = random(7712+Math.round(39*x+7*z))
  const drops = Array.from({length:276},(_,i) => ({
    a: i*2.399963, r: .08+rand()*.21, delay: rand()*.071,
    vy: 1.46+rand()*3.47, speed: .31+1.43*rand(), size: .004+rand()**2*.026,
  }))
  const water = new MeshPhysicalMaterial({
    name: 'Hollow drops · moonlit sea glass', color: 0xc4e5ec, roughness: .13,
    clearcoat: .97, transparent: true, depthWrite: false, opacity: .77,
  })
  const beads = new InstancedMesh(new SphereGeometry(1,9,7),water,drops.length)
  beads.instanceMatrix.setUsage(DynamicDrawUsage)
  beads.receiveShadow = true
  beads.frustumCulled = false
  burst.add(beads)
  const matrix = new Matrix4()
  return (elapsed: number) => {
    burst.visible = elapsed >= 0 && elapsed < 2.3
    if (!burst.visible) return
    let n = 0
    for (const [i,drop] of drops.entries()) {
      const t = elapsed-drop.delay
      if (t < 0) continue
      const {a,r,vy,speed,size} = drop
      const foam = i >= 154
      const h = foam ? .04+.026*sin(a+5*t) : t*(vy-4.905*t)
      if (h < 0) continue
      const radius = r + (foam ? .83*t**.74 : speed*t)
      const w = size * (foam ? 2.64*(1-ease(t,.35,2.21)) : 1)
      if (w < .001) continue
      const length = foam ? .42*w : w*(1+.61*Math.abs(vy-9.81*t))
      matrix.makeScale(w,length,w).setPosition(Math.sign(x)*(.28*t+radius*cos(a)),h,1.27*radius*sin(a))
      beads.setMatrixAt(n++,matrix)
    }
    beads.count = n
    beads.instanceMatrix.needsUpdate = true
  }
}

/** The inboard toe is the last part to leave the cap. A survivor comes
 * up for air outside the chain plates and strikes out along the hull. */
export function overboard(a: Performer, dt: number, x: number, z: number, from: number, swims: boolean) {
  const side = Math.sign(x), u = clamp(1+dt/1.032), lift = 1.86*u-4.53*u*u
  const land = ease(dt,0,.34), stroke = max(0,dt-.22)
  const swim = swims ? ease(dt,.27,1.06) : 0
  a.place(from+(x-from)*u+side*swim*.65, z-stroke*swim*1.86,
    side*PI/2*(1-swim)+side*PI*swim, 1.02+lift-1.84*land+.72*swim,
    .19*u+.42*swim, -.11*side*sin(PI*u))
  a.pose('jump',1-land,.24+.68*u)
  a.rest(land*(1-swim))
  if (swims) {
    a.pose('pull',.84*swim,.5+.46*sin(stroke*4.1))
    a.mood.damp = land
    a.mood.nod -= .36*swim
  }
  a.visible = dt < (swims ? 8.23 : .43)
}
