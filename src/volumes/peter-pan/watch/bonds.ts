import { InstancedMesh, Matrix4, Vector3 } from 'three'
import { brass, bronze, ebony, silver, tone } from '../../../furniture/finishes'
import { front, mix, pi, ring, sequence, signs, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group } from '../../../world/workshop'
import type { Performer } from '../direction'
import { bolt, carve, clamp, hemp, iron, joint, zero } from '../ship/yard'

const { sin, cos, sqrt } = Math
function rise(t: number) {
  const u = clamp(t)
  return u*u*(3-2*u)
}

/** Two hollow, rolled cuffs; the hasp on the left takes the cabin key.
 * Fit against the actual forearm, not the orientation of a gripped prop. */
export function manacles(s: Stage) {
  const root = joint(s,'The prisoners · wrist irons',0,0,0)
  const cuffs = signs.map(k=>{
    const cuff = group(root)
    cuff.name = k>0 ? 'Iron · left' : 'Iron · right'
    carve(cuff,'Iron · hinge and bow',m=>{
      m.turn(iron,zero,[[-.019,.046],[-.017,.049],[.017,.049],[.019,.046],[.019,.042],
        [.017,.04],[-.017,.04],[-.019,.042],[-.019,.046]],28,1,false)
      for (const j of signs) {
        m.hoop(bronze,[0,.015*j,0],.048,.002)
        bolt(m,[.046,.019*j,0],.005,brass)
      }
      m.disc(bronze,[.047,0,0],.006,.043)
      m.block(iron,[-.048,0,0],[.015,.032,.019],.002)
      m.at([0,0,.056],[0,0,pi/2],()=>m.hoop(iron,zero,.014,.004,16,7))
    })
    return cuff
  })
  const lock=group(cuffs[1],-.068,0,0)
  lock.name='Iron · keyhole'
  lock.rotation.y=-pi/2
  carve(lock,'Iron · warded lock',m=>{
    m.block(bronze,[0,0,-.009],[.034,.044,.017],.003,.009)
    m.at([0,0,.0002],front,()=>{
      m.hoop(brass,zero,.013,.0017,22)
      m.disc(ebony,[0,0,-.003],.005,.001)
      for (const k of signs) bolt(m,[0,0,k*.017],.0024,silver)
    })
    m.block(ebony,[0,-.005,0],[.005,.011,.001])
  })
  const count=15, stock = group(root)
  carve(stock,'Iron · alternating eyes',m=>{
    const path: P[] = []
    for (const sign of signs) for(let i=0;i<=10;i++) {
      const a=i*pi/10
      path.push([sign*(.011+.0105*sin(a)),sign*.0105*cos(a),0])
    }
    m.tube(iron,path,.0031,9,0,true)
  },sequence(count,()=>new Matrix4()))
  const links=stock.children[0] as InstancedMesh
  const chain = sequence(count+1,()=>new Vector3()), m = new Matrix4()
  const centres = [new Vector3(), new Vector3()]
  const delta = new Vector3(), along = new Vector3(), across = new Vector3(), width = new Vector3()
  function fit(boy: Performer) {
    for (const [i,cuff] of cuffs.entries()) {
      const side = i ? 'L' : 'R', wrist = boy.at(`hand${side}`), elbow=boy.at(`elbow${side}`)
      const axis = along.subVectors(elbow,wrist).normalize()
      // Seat the chain eye below the arm, even while the fist rises.
      across.set(0,-1,0)
      if (Math.abs(axis.y)>.945) across.set(sin(boy.yaw),0,cos(boy.yaw))
      width.crossVectors(axis,across).normalize()
      across.crossVectors(width,axis)
      cuff.quaternion.setFromRotationMatrix(m.makeBasis(width,axis,across))
      cuff.scale.setScalar(boy.scale)
      cuff.position.copy(wrist).lerp(elbow,.081)
      centres[i].copy(cuff.position).addScaledVector(across,.064*boy.scale)
    }
    // Pay out a fixed length of chain. Equal-length sampling on the bent
    // line leaves the end links on the two swivels, including on a seek.
    const [a,b]=centres
    const dx=b.x-a.x, dy=b.y-a.y, dz=b.z-a.z
    const total=.036*count
    function length(sag: number, to=1) {
      const h2=dx*dx+dz*dz
      let sum=0
      for(let i=0;i<24;i++) sum+=sqrt(h2+(dy-4*sag*(1-(i+.5)*to/12))**2)
      return sum*to/24
    }
    let lo=0, hi=total/2
    for(let j=0;j<12;j++) {
      const test=(lo+hi)/2
      if (length(test)<total) lo=test
      else hi=test
    }
    const sag=(lo+hi)/2, run=length(sag)
    chain[0].copy(a)
    chain[count].copy(b)
    for(let i=1;i<count;i++) {
      let left=0, right=1
      for(let j=0;j<12;j++) {
        const mid=(left+right)/2
        if (length(sag,mid)<run*i/count) left=mid
        else right=mid
      }
      const u=(left+right)/2
      chain[i].lerpVectors(a,b,u).y-=4*u*(1-u)*sag
    }
    for(let i=0;i<count;i++) {
      along.subVectors(chain[i+1],chain[i])
      const stretch = Math.max(.84,along.length()/.036)
      along.normalize()
      // All bends are in the plane through the two wrists and gravity.
      across.set(-dz,0,dx)
      if (across.lengthSq()<1e-9) across.set(1,0,0)
      across.normalize()
      width.crossVectors(along,across)
      if (i%2) {
        across.copy(width)
        width.crossVectors(along,across)
      }
      delta.lerpVectors(chain[i],chain[i+1],.5)
      links.setMatrixAt(i,m.makeBasis(along.multiplyScalar(stretch),across,width).setPosition(delta))
    }
    links.instanceMatrix.needsUpdate=true
    links.boundingBox=links.boundingSphere=null
  }
  return { root, fit, lock }
}

/** Three bights, already reeved at the mast foot. Smee lifts them in
 * order. The cut in XV opens both ends at the knot before they drop. */
export function lashing(s: Stage) {
  const root = joint(s,'Smee · mast turns',0,0,-3.55)
  const knot = group(root,.21,.77,.65)
  knot.name = 'Smee · knot'
  carve(knot,'Two round turns and a tucked end',m=>{
    for (const k of signs) {
      m.at([.013*k,0,0],[.21,.3,pi/2-.29*k],()=>{
        m.outline(hemp,zero,ring(.044,40,.026),.011,12)
      })
      m.tube(tone(hemp,.89),[[.034*k,.021,0],[-.015*k,-.018,.026],
        [.038*k,-.056,.03],[.029*k,-.108,.016],[.052*k,k*.038-.167,.022]],.0107,13,58,false,.062)
      for (let j=-1;j<=1;j++) m.tube(tone(hemp,1.14),[
        [.052*k,k*.038-.167,.022],[.057*k+j*.005,k*.038-.18,.02+j*.006],
        [.058*k+j*.009,k*.038-.19,.017+j*.01]], [.004,.003,.001],6,5)
    }
  })
  const loops = sequence(3,i=>signs.map(k=>{
    const half=group(root)
    // The two halves join behind the mast, well clear of its .31 m radius.
    // Sweep around Wendy's cloak, not around an imaginary circular waist.
    const marks: P[] = sequence(13,j=>{
      const a=pi*j/24
      return [k*.337*sin(a),0,-.337*cos(a)]
    })
    marks.push([.327*k,.004,.215],[.282*k,.006,.438],[.25*k,.003,.576])
    if (k===-1) marks.push([-.172,0,.637],[.03,-.004,.663])
    marks.push([.21,(1-i)*.009,.65])
    // Hinge the ends at the aftermost line on the mast, not through it.
    half.position.z=-.337
    carve(half,'Hemp · worked strands',m=>{
      m.tube(hemp,marks.map(([x,y,z])=>[x,y,z+.337]),.013,15,206,false,.083)
    })
    return half
  }))
  function fit(tied: number, cut=0) {
    const slip=rise(cut/.55)
    for (const [i,pair] of loops.entries()) {
      const weight=rise((tied-.173*(2-i))/.59)*(1-rise((cut-.06*i)/.88))
      for (const [j,half] of pair.entries()) {
        half.position.y=mix(.017+.025*i,.77+.031*(i-1),weight)
        half.rotation.y=signs[j]*slip*(.28+.09*i)
        half.rotation.x=-.07*sin(pi*weight)
      }
    }
    const closed=rise((tied-.66)/.34)
    knot.position.set(.21+.21*slip,mix(.038,.77,rise(tied/.64))*(1-rise(cut))+.045*cut,
      .65+.19*sin(pi*cut))
    knot.rotation.set(-1.41*rise(cut),.41*slip,.42*(1-closed)+.63*slip)
    knot.scale.setScalar(.54+.46*closed)
    knot.visible=tied>0
  }
  fit(1)
  return {root,knot,fit}
}
