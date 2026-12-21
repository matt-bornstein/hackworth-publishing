import {
  BufferGeometry, DoubleSide, DynamicDrawUsage, Float32BufferAttribute, Mesh,
  MeshStandardMaterial, type Group, type Object3D, type Vector3,
} from 'three'
import { brass, paint, satinwood, silver, tone, walnut } from '../../../furniture/finishes'
import { model, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { clamp, ease, mix, point, turn, vec, type Direction, type Performer } from '../direction'
import { stock } from '../materials'
import { prop } from '../props'
import { basket, cos, pi, reach, sin } from './house'

export function make(d: Direction, name: string, draw: (m: Workshop)=>void) {
  const g = model(`Hearth · ${name}`,draw)
  d.s.live.add(g)
  return g
}

export function socket(g: Group, name: string) {
  return point(g.getObjectByName(name)!)
}

/** A strand or a selvaged strip with moving ends. Keep a single indexed
 * buffer, and carry the grain continuously round the bend at each sample. */
export function thread(parent: Object3D, name: string, radius: number, tint: number, width=radius) {
  const n = 24, sides = 8
  const geometry = new BufferGeometry()
  const xyz = new Float32BufferAttribute(new Float32Array((n+1)*(sides+1)*3),3).setUsage(DynamicDrawUsage)
  const uv: number[] = [], triangles: number[] = []
  for (let i=0; i<=n; i++) for (let j=0; j<=sides; j++) {
    uv.push(i/n,j/sides*.08)
    const k = i*(sides+1)+j
    xyz.setXYZ(k,radius*cos(2*pi*j/sides),width*sin(2*pi*j/sides),i/n)
    if (i<n && j<sides) triangles.push(k,k+1,k+sides+1,k+1,k+sides+2,k+sides+1)
  }
  geometry.setAttribute('position',xyz)
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
  geometry.setIndex(triangles)
  geometry.computeVertexNormals()
  const linen = stock('linen',tint,.185)
  const finish = new MeshStandardMaterial({
    name:'Plied flax',color:tint,side:DoubleSide,roughness:.88,
    map:linen.map,normalMap:linen.normalMap,roughnessMap:linen.roughnessMap,
  })
  const line = new Mesh(geometry,finish)
  line.name = name
  line.castShadow = line.receiveShadow = true
  parent.add(line)
  const tangent = vec(0,0,0), across = vec(0,0,0), normal = vec(0,0,0), center = vec(0,0,0)
  return (visible: boolean, a: Vector3, control: Vector3, b: Vector3) => {
    line.visible = visible
    if (!visible) return
    for (let i=0; i<=n; i++) {
      const t = i/n, u = 1-t
      center.copy(a).multiplyScalar(u*u).addScaledVector(control,2*u*t).addScaledVector(b,t*t)
      tangent.copy(b).multiplyScalar(t).addScaledVector(control,u-t).addScaledVector(a,-u)
      if (tangent.lengthSq()<1e-12) tangent.set(1,0,0)
      tangent.normalize()
      if (!i) across.set(0,0,1)
      if (Math.abs(across.dot(tangent))>.998) {
        if (Math.abs(tangent.y)<.8) across.set(0,1,0)
        else across.set(1,0,0)
      }
      normal.crossVectors(tangent,across).normalize()
      across.crossVectors(normal,tangent)
      for (let j=0; j<=sides; j++) {
        const x = width*cos(2*pi*j/sides), y = radius*sin(2*pi*j/sides)
        xyz.setXYZ(i*(sides+1)+j,
          center.x+x*across.x+y*normal.x,center.y+x*across.y+y*normal.y,center.z+x*across.z+y*normal.z)
      }
    }
    xyz.needsUpdate = true
    geometry.computeVertexNormals()
    geometry.computeBoundingSphere()
  }
}

/** The left fingers keep the patch under tension. On each draw the right
 * thumb comes away on the diagonal and the loose loop becomes a line.
 * `course` is the count of stitches completed, not elapsed time. */
export function sewing(d: Direction, w: Performer) {
  const cloth = prop(d.s,'sewing'), needle = prop(d.s,'needle')
  const silk = thread(d.s.live,'Running stitch',.00091,0xf2b353)
  const seam = sequence(13,i=>{
    const tack = model('Hearth · gold cross stitch',m=>{
      const yarn = paint('batiste',0xf9c05d)
      for (const k of signs) m.tube(yarn,[[-.0021,.0031*k,-.0003],[0,0,.001],[.0021,-.0031*k,0]],.00064,6,7)
    })
    tack.position.set((i-6)*.005,.03,.0128)
    cloth.add(tack)
    return tack
  })
  const stitch = vec(0,0,0)
  let weight=0, slack=0, twist=0
  // The needle stays between her fingers even if a remark interrupts the
  // stitch and the last gesture moves that hand away from the work.
  d.after(()=>{
    needle.position.lerp(w.grip('right'),weight)
    needle.quaternion.setFromUnitVectors(vec(0,1,0),stitch.clone().sub(needle.position).normalize())
    const eye = socket(needle,'eye')
    const bend = eye.clone().lerp(stitch,.5)
    bend.y -= slack
    bend.z += twist
    silk(true,stitch,bend,eye)
  })
  return (course: number, grasp=1, heel=0, lift=0) => {
    cloth.rotation.set(mix(-1.39,-.83+lift*.36,grasp),turn(-1.43,w.yaw+pi,grasp),.24*heel+.048*sin(course*pi),'YXZ')
    const left = reach(w,.128,.654+.037*heel+.15*lift,.214)
    const edge = vec(-.096,-.018,0).applyQuaternion(cloth.quaternion)
    const folded = basket.clone().add(vec(.065,.035,-.074))
    const grip = w.hand('left',folded.clone().add(edge).lerp(left,grasp),grasp,.69)
    cloth.position.copy(folded).lerp(grip.sub(edge),grasp)
    const n = Math.floor(course), t = course-n
    const pull = ease(t,0,.58)-ease(t,.65,1)
    stitch.copy(socket(cloth,'stitch'))
    const next = clamp(n+ease(t,.33,.94),0,seam.length-1)
    stitch.add(vec((next-6)*.005,.0026*cos(pi*next),0).applyQuaternion(cloth.quaternion))
    seam.forEach((tack,i)=>tack.visible=i<n)
    const draw = vec(-.65,.34,.73).lerp(reach(w,-.215,.775+.075*heel,.182).sub(stitch),grasp).normalize()
    needle.position.copy(stitch).addScaledVector(draw,.037+.143*pull*grasp)
    w.hand('right',needle.position,grasp,.86,.6)
    weight=grasp
    slack=(.07-.062*pull)*grasp
    twist=.024*sin(2*pi*t)*grasp
  }
}

/** A two-man saw. Teeth project from the +Z edge of the steel, hand
 * holes clear the blade. Its only two supports are the two players. */
export function crosscut(d: Direction) {
  const saw = make(d,'Morning and evening saw',m=>{
    const black = paint('enamel',0x39474b)
    m.block(black,[0,0,0],[.89,.007,.105],.002)
    for (let i=0; i<39; i++) {
      const x = (i-19)*.021
      m.mould(silver,[x,0,.051],[[-.002,[[0,.021],[.009,0],[-.009,0]]],[.002,[[0,.021],[.009,0],[-.009,0]]]])
    }
    for (const s of signs) {
      const x = s*.455
      m.turn(walnut,[x,0,0],[[-.018,.023],[0,.033],[.048,.032],[.064,.022],
        [.128,.019],[.175,.022],[.19,.031],[.211,.028],[.218,.016]],26)
      for (const h of [.026,.054,.186]) m.hoop(brass,[x,h,0],h>.05&&h<.1?.03:.032,.0035)
      m.block(brass,[x,-.009,0],[.079,.012,.078],.004)
      for (const j of signs) m.disc(silver,[x-s*.029,.006,j*.027],.006,.009)
    }
  })
  const filings = sequence(22,()=>make(d,'Curl of fresh wood',m=>{
    m.tube(satinwood,sequence(18,j=>[.012*cos(j*.36),.01*sin(j*.36),.001*j]),[.001,.003,.002],5)
  }))
  return (a: Performer,b: Performer,cut: number) => {
    const active = cut>0 && cut<1
    saw.visible = active
    const stroke = holdSaw(cut)
    saw.position.set(.091*sin(cut*8*pi),.041+.135*(1-stroke),mix(-.19,.14,cut))
    saw.rotation.set(.037*cos(8*pi*cut),0,0)
    if (active) {
      a.hand('right',point(saw,-.455,.129,0),stroke)
      b.hand('right',point(saw,.455,.129,0),stroke)
    }
    filings.forEach((chip,i)=>{
      const t = (cut*3+i/22)%1
      chip.visible = stroke>.35
      chip.position.set((i%2?1:-1)*(.124+.25*t),.032+.142*sin(pi*t),saw.position.z+.19*sin(i)*t)
      chip.rotation.set(7*t,i,13*t)
    })
  }
}

export const holdSaw = (u: number) => ease(u,0,.16)-ease(u,.84,1)

/** Ridge down each hazel shell, scar where the leaf cup pulled away. */
export function nut(d: Direction, i: number) {
  const g = make(d,'Hazelnut',m=>{
    const shell = paint('veneer',0xb35324), scar = paint('satin',0xf0c47c)
    m.turn(shell,[0,0,0],[[-.012,.007],[-.011,.011],[-.006,.014],[.002,.0145],
      [.011,.0115],[.016,.006],[.02,.00082]],26,.91)
    for (let j=0; j<17; j++) {
      const a = j*pi*2/17
      const trace = (r:number,y:number):P => [r*sin(a),y,r*.91*cos(a)]
      m.tube(tone(shell,j%3?.75:1.24),[trace(.011,-.011),trace(.0144,-.005),trace(.0147,.002),
        trace(.0117,.011),trace(.002,.019)],.00039,5,12)
    }
    m.bead(scar,[0,-.011,0],[.009,.003,.008],16,6)
    for (let j=0; j<5; j++) m.hoop(tone(scar,.78),[0,-.014+j*.00039,0],.0013*j+.001,.00034)
  })
  g.scale.setScalar(1+.088*sin(i*4))
  return g
}
