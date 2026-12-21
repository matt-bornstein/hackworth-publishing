import * as T from 'three'
import type { Stage } from '../stage'
import { boat } from '../../vehicles/index'
import { lantern } from '../architecture'
import { water } from '../atmosphere'
import { box, column, group, half, lit, material, mesh, metal, PI, put, random, rod, spark, surface, turned, type Finish, type XYZ } from '../workshop'
import { pier } from './pier'
import { painter } from './pier-rope'
import { floatingStage, headland } from './prospect'
import { ferry } from './ferry'

export function cable(g: T.Object3D, mat: Finish, radius: number, knots: XYZ[], segments = 18) {
  const line = new T.CatmullRomCurve3(knots.map(p => new T.Vector3(...p)))
  return mesh(g, new T.TubeGeometry(line, segments, radius, 8), mat, 0, 0, 0)
}

const cosine = Math.cos

export function dock(s: Stage, edge: number, center: number) {
  const g = group(s.fixed, center, 0, edge)
  const hemp = pier(g)
  box(g,surface('pier',0x493721),2.453,.039,9.581,0,-.085,-4.61)
  const on = s.late || s.light === 'dusk'
  for (const k of [-1,1]) {
    lantern(g,1.163*k,1.868,0,on).scale.setScalar(.79)
    if (!on) continue
    if (k === -1 && ['light','coast','cody','beach'].includes(s.id)) {
      s.practical('Pier lantern', {
        parent: g, at: [-1.163,1.868,0], aim: [s.id === 'light' ? 0 : -2.08,.39,1.92],
        color: 0xffbd77, intensity: 10.8, range: 7,
      })
    } else s.lightAt(center+1.163*k,1.868,edge,0xffc786,2.2,4)
  }
  const craft = put(s.live,boat('rowboat'),center+2.38,-.44,edge-4.72,.05)
  const follow = painter(s.live, craft, center, edge, hemp)
  s.ticks.push(t => {
    craft.position.y = -.44 + .045 * Math.sin(1.9*t)
    craft.rotation.z = Math.sin(t*1.23)*.044
    follow()
  })
  for (const k of [-1,1]) s.block(center+k*.52,edge-8.601,.337,.149)
  s.block(center-1.012,edge-6.184,.169,.897)
}

function beacon(s: Stage, x: number, z: number) {
  const g = group(s.fixed,x,0,z)
  box(g,surface('pier'),2.62,.26,14,0,.053,-6.5)
  for (const k of [-1,1]) {
    for (let j=0;j<6;j++) column(g,0x554330,.142,2.33,1.176*k,0,-j*2.45)
    box(g,0x453729,.083,.077,12.5,k*1.176,.91,-6.12)
  }
  const steel = metal(0x34494a)
  column(g,steel,.117,1.446,0,.902,0)
  column(g,steel,.318,.152,0,1.525,0)
  column(g,steel,.347,.237,0,2.164,0,.037)
  const core = lit(0x3afc94,8)
  column(g,core,.23,.497,0,1.81,0)
  for (let i = 0; i < 7; i++) column(g,core,.285,.022,0,1.615+i*.064,0)
  const beam = group(s.live,x,1.79,z+.41)
  // The water shader paints the reflection; the lamp also lights the
  // boards and uprights that hold it, independently of the viewing angle.
  s.lightAt(x,1.81,z,0x39ff9b,6.1,5.2).name = 'Green light'
  const aura = spark(beam,0,0,.14,0x2bfc97,6.77,.82)
  spark(beam,0,0,.16,0x95ffde,2.96,.95)
  s.ticks.push(t => { aura.scale.setScalar(7.2 + .58*cosine(t*1.7)) })
}

function sloop(s: Stage, x: number, z: number, scale: number) {
  const g = group(s.live,x,-.346,z,-1.34)
  g.scale.setScalar(scale)
  const rig = 0x6b4930
  const cloth = material('sails', () => new T.MeshStandardMaterial({
    side:T.DoubleSide, color:0xf9eccb, roughness:.94,
  }))
  const hull = turned(g,0xe4e1cc,[[.16,-.382],[.671,.028],[.943,.517],[.91,.63],[.83,.581],[.61,.08]],0,0,0,28)
  hull.scale.z = 3.78
  rod(g,rig,.044,[0,.374,0],[0,7.34,0],.022)
  for (const k of [-1,1]) {
    const reach = k > 0 ? 2.914 : 2.643
    const h = k>0 ? 6.198 : 7.11
    const geo = new T.PlaneGeometry(1,1,16,16)
    const p = geo.getAttribute('position'), uv = geo.getAttribute('uv')
    for (let i=0;i<p.count;i++) {
      const u=uv.getX(i),v=uv.getY(i)
      p.setXYZ(i,.287*Math.sin(PI*u)*(1-v),1.145+v*(h-1.145),k*(.071+reach*u*(1-v*.995)))
    }
    geo.computeVertexNormals()
    mesh(g,geo,cloth,0,0,0)
    rod(g,rig,.007,[0,.516,k*3.43],[0,7.13,0])
  }
  if (s.id==='sound'&&x===-18) {
    g.name='The small white sail'
    return
  }
  s.ticks.push(t => {
    g.rotation.z = .12+.059*Math.sin(.93*t+x)
    g.position.x = x+3.6*Math.sin(.076*t+x)
    g.position.y = -.462+.064*Math.sin(1.25*t+x)
  })
}

// Banking gulls follow different elliptic paths over the bay. The primaries
// lag the wrist through the downward stroke; on the upstroke the wing folds.
function gulls(s: Stage, edge: number) {
  const shape = new T.BufferGeometry()
  const n = 24
  const positions = new T.BufferAttribute(new Float32Array((n*2+1)*3*3),3)
  const indices = [], colors = []
  for(let i = 0; i <= n*2; i++) {
    const k = i*3
    const tone = Math.abs(i-n)/n > .845 ? .12 : .96
    for(let j=0;j<3;j++) colors.push(tone,tone,tone*.92)
    if (i) indices.push(k-3,k-2,k,k-2,k+1,k,k-2,k-1,k+1,k-1,k+2,k+1)
  }
  shape.setAttribute('position',positions)
  shape.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  shape.setIndex(indices)
  const wings = new T.MeshLambertMaterial({ side:T.DoubleSide, vertexColors:true })
  const count = 7
  const flock = new T.InstancedMesh(shape,wings,count)
  const bodies = new T.InstancedMesh(new T.SphereGeometry(1,16,10),
    new T.MeshLambertMaterial({color:0xf2f1db}),count)
  flock.frustumCulled = bodies.frustumCulled = false
  s.live.add(flock,bodies)
  const transform = new T.Object3D()
  s.ticks.push(t=>{
    const flap = .66 * (1-Math.cos(t*1.53))*.5
    for(let i=0;i<=2*n;i++) {
      const u = (i-n)/n, r=Math.abs(u), bend=Math.sin(r*PI)
      const chord = .133*(1-r**2)+.012
      const rise = .153*bend - .045*r + flap*r*Math.sin(t*9-r*1.96)
      const sweep = .089*bend - .197*r*r
      positions.setXYZ(i*3,u*.736,rise,sweep-chord)
      positions.setXYZ(i*3+1,u*.736,rise+.028*bend,sweep)
      positions.setXYZ(i*3+2,u*.736,rise,sweep+chord)
    }
    positions.needsUpdate = true
    shape.computeVertexNormals()
    for(let j=0;j<count;j++) {
      const p=t*(.153+.004*j)+j*.274
      transform.position.set(Math.sin(p)*21+j*1.68,4.61+Math.sin(p*3)+j*.535,edge-17+Math.cos(p)*6.5-j*1.54)
      transform.rotation.set(.04*Math.sin(p),Math.atan2(Math.cos(p)*21,-Math.sin(p)*6.5),.239*Math.sin(p),'YXZ')
      transform.scale.setScalar(.87)
      transform.updateMatrix()
      flock.setMatrixAt(j,transform.matrix)
      transform.scale.set(.068,.07,.268)
      transform.updateMatrix()
      bodies.setMatrixAt(j,transform.matrix)
    }
    flock.instanceMatrix.needsUpdate = bodies.instanceMatrix.needsUpdate = true
  })
}

export function bay(s: Stage, edge: number, open = false) {
  water(s,0,-.44,edge-106,420,215)
  if (!open) {
    headland(s,s.fixed,edge,-.44,s.shelter)
    beacon(s,-3.5,edge-61)
    ferry(s,edge)
    if (s.id!=='beach') floatingStage(s,12.72,edge-11.61)
  }
  if (!s.late && s.light !== 'rain') gulls(s,edge)
  if (s.id !== 'beach') {
    sloop(s,-18,edge-35,1.08)
    sloop(s,12,edge-48,.72)
    sloop(s,29,edge-46,.89)
  }
  const launch = put(s.live,boat('launch'),11,-.44,edge-19,half)
  const foam = new T.PointsMaterial({
    color:0xe2eeee, opacity:.67, transparent:true, size:.066, depthWrite:false,
  })
  const ripples = new T.BufferGeometry()
  const positions = new T.BufferAttribute(new Float32Array(666*3),3)
  ripples.setAttribute('position',positions)
  const wash = new T.Points(ripples,foam)
  wash.frustumCulled = false
  launch.add(wash)
  const rng = random(1922)
  const seeds = Array.from({length:positions.count},() => [rng(),rng(),rng()])
  s.ticks.push(t => {
    const phase = t*.058
    launch.position.x = 9 + Math.sin(phase)*29
    launch.position.y = -.44 + Math.sin(t*2)*.038
    launch.position.z = edge-25 - cosine(phase)*7
    launch.rotation.z = .03*Math.sin(t*1.7)
    launch.rotation.y = Math.atan2(cosine(phase),.24*Math.sin(phase))
    for (let i=0;i<seeds.length;i++) {
      const [a,b,c] = seeds[i]
      const age = (a+t*.287)%1
      const x = (.74+b*.22+age*(1.47+b*.6))*(i%2 ? 1 : -1)
      positions.setXYZ(i,x,.106*c+.09*(1-age)-.15*age*age, .95-age*7.63)
    }
    positions.needsUpdate = true
  })
}
