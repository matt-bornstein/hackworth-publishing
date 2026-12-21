import { Quaternion, Vector3, type BufferGeometry, type SkinnedMesh } from 'three'
import { Joint, Leg } from '../../../cast/rig'
import { ease, mix, point, ramp, vec, type Direction, type Performer } from '../direction'
import { bead } from './drops'
import { pin } from './room'

// Surveyed in unscaled bind metres from the fitted head/upper-arm pivots.
// Use the nearest actual vertex of the specified surface. A change of
// detail invalidates the index; it doesn't change the desired landmark.
const sites = {
  nose:['Face','head',.0006,-.0012,.1496],
  ear:['Face','head',.1191,.0353,-.0108],
  seam:['Fabric','armL',-.003,.045,.001],
  sleeve:['Fabric','armL',.012,.039,.038],
  lid:['Lower tear menisci','head',.029,.034,.117],
  cheek:['Face','head',.031,.023,.122],
  drop:['Face','head',.034,.011,.125],
} as const
type Site = keyof typeof sites
const indices = new WeakMap<BufferGeometry,Partial<Record<Site,number>>>()

export function skin(a:Performer,key:Site) {
  const [name,bone,x,y,z]=sites[key]
  const part=a.part(name) as SkinnedMesh
  const g=part.geometry
  let cache=indices.get(g)
  if(!cache) indices.set(g,cache={})
  if(cache[key]===undefined) {
    const skeleton=part.skeleton
    const i=skeleton.bones.findIndex(b=>b.name===bone)
    const wanted=new Vector3().setFromMatrixPosition(skeleton.boneInverses[i]).negate().add(vec(x,y,z))
    const p=new Vector3()
    let best=Infinity
    for(const j of g.index!.array) {
      const gap=p.fromBufferAttribute(g.attributes.position,j).distanceToSquared(wanted)
      if(gap<best) { best=gap; cache[key]=j }
    }
  }
  return part.getVertexPosition(cache[key]!,new Vector3()).applyMatrix4(part.matrixWorld)
}

// She has to bend her knees to get from the nose to the nearer ear.
// Keep the soles level rather than letting a tilted pivot bury a boot.
function feet(mesh:SkinnedMesh) {
  const bones=Object.fromEntries(mesh.skeleton.bones.map(b=>[b.name,b]))
  const hip=new Joint(bones.hips)
  const legs=[new Leg(bones,hip,-1),new Leg(bones,hip,1)]
  return {hip,legs}
}
const rig=new WeakMap<SkinnedMesh,ReturnType<typeof feet>>()
function plant(tink:Performer,right:Vector3,left:Vector3,weight:number) {
  const mesh=tink.part('Face') as SkinnedMesh
  let pair=rig.get(mesh)
  if(!pair) rig.set(mesh,pair=feet(mesh))
  pair.hip.rotation.copy(pair.hip.bone.quaternion)
  pair.hip.locate()
  const dir=vec(0,0,1).applyQuaternion(tink.pivot.quaternion)
  const ground=new Quaternion().setFromAxisAngle(vec(0,1,0),Math.atan2(dir.x,dir.z))
  const local=tink.root.getWorldQuaternion(new Quaternion()).invert().multiply(ground)
  for(const leg of pair.legs) {
    const joints=[leg.upper,leg.lower,leg.end]
    const before=joints.map(j=>j.bone.quaternion.clone())
    const target=leg.side<0?right:left
    leg.target.copy(tink.root.worldToLocal(target.clone())).sub(vec(0,-.069,.034).applyQuaternion(local))
    leg.pole.copy(vec(.16*leg.side,0,1).applyQuaternion(local))
    leg.solve()
    leg.end.orient(local)
    joints.forEach((joint,i)=>joint.bone.quaternion.slerp(before[i],1-weight))
  }
}

export function perch(boy:Performer,tink:Performer,weight:number,bite:number,cross:number,whisper:number) {
  if(!weight) return
  boy.pivot.updateMatrixWorld(true)
  const support=skin(boy,'seam')
  const shoe=tink.at('footR',0,-.069,.034)
  pin(tink,shoe,support,weight)
  const nose=skin(boy,'nose')
  const ear=skin(boy,'ear')
  const arch=boy.at('head',.152,.027,.117)
  const destination=nose.lerp(ear,cross).lerp(arch,4*cross*(1-cross))
  const flight=Math.max(bite,whisper)
  // Pivot round the planted shoe first. A last effort of the wings
  // reaches the very tip; the whisper is just outside the folded ear.
  if(flight) {
    const axis=tink.at('lips').sub(support).normalize()
    const q=new Quaternion().setFromUnitVectors(axis,destination.clone().sub(support).normalize())
    tink.pivot.quaternion.premultiply(new Quaternion().slerp(q,flight))
    pin(tink,tink.at('footR',0,-.069,.034),support,flight)
    pin(tink,tink.at('lips'),destination,flight)
  }
  plant(tink,support,skin(boy,'sleeve'),weight)
  tink.hand('right',boy.at('head',.103,-.006,.066),.81*weight,.24,.1)
}

// A short run over the fitted cheek, an unsupported fall, then a lens
// travelling from the end of the actual fingernail to its first joint.
// Both drops are recoverable even at a direct entry after the first.
export function tears(d:Direction,boy:Performer,tink:Performer,meet:number) {
  const beads=[bead(d.s.live,'First tear'),bead(d.s.live,'Second tear')]
  const strike=d.phase(meet)
  const up=vec(0,1,0)
  return (t:number,reach:number)=>{
    if(!reach && (t<strike-1.156 || t>strike+1.29)) {
      for(const tear of beads) {
        tear.visible=false
        tear.position.set(0,0,0)
        tear.scale.setScalar(1)
        tear.quaternion.identity()
      }
      return
    }
    boy.pivot.updateMatrixWorld(true)
    const start=skin(boy,'lid'), cheek=skin(boy,'cheek'), release=skin(boy,'drop')
    const perch=tink.part('Tear perch')
    const wanted=release.clone().setY(.933)
    const hand=wanted.clone().add(vec(0,-.004,-.011))
    const forward=vec(.12,.14,1)
    if(reach) {
      // Correct for the difference between a grip centre and a nail.
      const grip=tink.hand('right',hand,reach,.81,.024,vec(0,-1,0),forward)
      wanted.add(grip).sub(point(perch))
      tink.hand('right',wanted,reach**4,.81,.024,vec(0,-1,0),forward)
    }
    const land=point(perch), q=perch.getWorldQuaternion(new Quaternion())
    const finger=tink.at('f23R').sub(land)
    for(const [i,tear] of beads.entries()) {
      const dt=t-strike-.741*i
      const size=i?.00211:.00262
      const squash=1-.453*ease(dt,0,.097)
      const r=size*ease(dt,-1.156,-.721)*(1-ease(dt,.353,.549))
      const height=r*squash, width=r/Math.sqrt(squash)
      const centre=land.clone().addScaledVector(up.clone().applyQuaternion(q),height)
      const fall=Math.sqrt(2*Math.max(.001,release.y-centre.y)/9.81)
      const run=ease(dt,.037,.418)
      const axis=ease(dt,-fall,0)
      tear.quaternion.identity().slerp(q,axis)
      tear.visible=r>0
      tear.scale.set(width,height,width)
      if(dt< -fall) {
        const u=ease(dt,-.948,-fall)
        tear.position.copy(start).lerp(cheek,Math.min(1,u*2)).lerp(release,Math.max(0,2*u-1))
      } else if(dt<0) {
        const u=ramp(dt,-fall,0)
        tear.position.copy(release).lerp(centre,u*u)
      } else {
        tear.position.copy(centre).addScaledVector(finger,run)
        tear.position.y-=.008*run**4
      }
    }
  }
}

// Both knees down, toes behind. Copy the measured bend of the supported
// leg rather than putting the raised foot through the plinth below the
// fairy room. Recover the other leg as Peter rises on the first appeal.
export function knees(a:Performer,weight:number) {
  for(const joint of ['thigh','calf','foot']) {
    const q=a.part(joint+'R').quaternion.clone()
    q.y*=-1
    q.z*=-1
    a.part(joint+'L').quaternion.slerp(q,weight)
  }
}

export function cradle(tink:Performer,sit:number) {
  // Roll up on one elbow; the blanket is only 130 mm wide. Keep the
  // shoulder below the head and the long pair of wings off the quilt.
  const roll=mix(Math.PI/2,.03,sit)
  const turn=.39*(1-sit)
  const thigh=.088
  const x=2.996+thigh*Math.sin(roll)
  const y=.926-mix(thigh,.054,sit)*Math.cos(roll)
  tink.place(x,-4.085,0,y,turn,roll)
  tink.rest(1-sit)
  tink.pose('sit',sit)
  tink.mood.nod=-.38*(1-sit)
}
