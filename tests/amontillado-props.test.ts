import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  Box3, Data3DTexture, DataTexture, InstancedMesh, Mesh, MeshPhysicalMaterial, PointLight,
  Raycaster, ShaderMaterial, Vector3, type Object3D, type Vector3Tuple,
} from 'three'
import { flambeau, goblet, rapier, trowel, wine } from '../src/volumes/amontillado/props'
import { settings } from '../src/volumes/amontillado/story'
import { illuminate } from '../src/world/atmosphere'
import { Stage } from '../src/world/stage'
import { checkLighting } from './lighting'
import { localStage } from './stage-environment'

function studio(t: TestContext) {
  localStage(t)
  const s = new Stage({...settings[0][3],async load() { throw new Error('prop rehearsal only') }})
  t.after(()=>s.dispose())
  return s
}

const close = (a: number,b: number,epsilon=1e-6) =>
  assert.ok(Math.abs(a-b)<epsilon,`${a} ≠ ${b}`)
const bounds = (o: Object3D) => new Box3().setFromObject(o,true)
function part(root: Object3D, label: string) {
  const mesh = root.getObjectByName(label)
  assert.ok(mesh instanceof Mesh,label)
  return mesh
}

function hit(root: Object3D, from: Vector3Tuple, along: Vector3Tuple, far=1.2) {
  root.updateWorldMatrix(true,true)
  const meshes: Mesh[] = []
  root.traverseVisible(o=>{ if (o instanceof Mesh) meshes.push(o) })
  const ray = new Raycaster(new Vector3(...from),new Vector3(...along),.00001,far)
  return ray.intersectObjects(meshes,false)[0]?.point
}

test('the two wick lights, eddy fields and sparks follow a direct seek and burn down to coals', async t=>{
  const s = studio(t)
  s.inside = true
  const a = flambeau(s,true), b = flambeau(s,false)
  const flame = part(a.root,'Flambeau · turbulent flame')
  const smoke = part(a.root,'Flambeau · ribbon of smoke')
  const sparks = part(a.root,'Flambeau · sparks')
  const glow = part(a.root,'Flambeau · live bed of coals')
  assert.ok(flame.material instanceof ShaderMaterial && smoke.material instanceof ShaderMaterial)
  assert.ok(sparks instanceof InstancedMesh && glow.material instanceof MeshPhysicalMaterial)
  assert.ok(flame.material.uniforms.flow.value instanceof Data3DTexture)
  assert.equal(flame.material.uniforms.flow.value,smoke.material.uniforms.flow.value)
  assert.notEqual(glow.material,part(b.root,glow.name).material)
  assert.equal(part(a.root,'Flambeau · turned shaft').geometry,part(b.root,'Flambeau · turned shaft').geometry)
  assert.equal(s.ticks.length,0)
  illuminate(s)
  await s.prepare()
  assert.equal(checkLighting(s),a.light)
  assert.equal(b.light.castShadow,false)
  for (const {root,light,tip} of [a,b]) {
    assert.equal(root.parent,s.live)
    assert.equal(tip.parent,root)
    assert.deepEqual(tip.position.toArray(),[0,.47,0])
    assert.ok(light instanceof PointLight && light.name && light.distance>=7)
    assert.equal(light.parent,tip)
    let lo=1, hi=0, radius=0
    root.traverse(o=>{
      if (!(o instanceof Mesh) || o.material.transparent) return
      const p = o.geometry.attributes.position
      for (let i=0; i<p.count; i++) {
        lo = Math.min(lo,p.getY(i))
        hi = Math.max(hi,p.getY(i))
        radius = Math.max(radius,Math.hypot(p.getX(i),p.getZ(i)))
      }
    })
    close(lo,-.21)
    close(hi,.47)
    assert.ok(radius>.033 && radius<.035)
  }
  a.root.position.set(.43,1.22,.37)
  b.root.position.set(-.47,1.31,.41)
  const snapshot = () => [
    ...a.light.getWorldPosition(new Vector3()).toArray(),a.light.intensity,...a.light.color.toArray(),
    glow.material.emissiveIntensity,flame.scale.y,flame.material.uniforms.phase.value,
    flame.material.uniforms.draught.value,...sparks.instanceMatrix.array,
  ]
  a.burn(1.372,1,.61)
  const first = snapshot()
  assert.ok(a.light.intensity>5 && a.light.color.r>a.light.color.g && a.light.color.g>a.light.color.b)
  assert.ok(bounds(flame).max.y-a.tip.getWorldPosition(new Vector3()).y<=.18)
  const x = a.light.position.x
  a.burn(1.372,1,-.61)
  assert.ok(a.light.position.x<0 && x>0)
  a.root.rotation.z = Math.PI/2
  a.burn(4,1,-.2)
  const bulb = a.light.getWorldPosition(new Vector3())
  const wick = a.tip.getWorldPosition(new Vector3())
  assert.ok(bulb.y>wick.y+.03 && bulb.distanceTo(wick)<.07)
  const ray = new Raycaster(bulb,new Vector3(0,1.65,.2).sub(bulb).normalize(),
    a.light.shadow.camera.near,a.light.distance)
  s.scene.updateMatrixWorld()
  assert.ok(!ray.intersectObject(a.root).some(h=>(h.object as Mesh).castShadow))
  a.burn(8,.25,0)
  assert.ok(!flame.visible && !sparks.visible && smoke.visible)
  assert.ok(a.light.intensity>0 && a.light.intensity<first[3]/3 && glow.material.emissiveIntensity>0)
  a.burn(8,0,0)
  assert.equal(a.light.intensity+glow.material.emissiveIntensity,0)
  assert.ok(!smoke.visible && b.light.intensity>0)
  a.root.rotation.z = 0
  a.burn(1.372,1,.61)
  assert.deepEqual(snapshot(),first)
})

// Signed volume of the submitted triangles, including the curled meniscus.
// Use actual surface normals and heights to distinguish a world-level free
// surface from a painted stripe fixed to the moving bottle.
function volume(o: Mesh) {
  o.updateWorldMatrix(true,false)
  const e = o.matrixWorld.elements, up = new Vector3(e[1],e[5],e[9]).normalize()
  const g = o.geometry, {position:p,normal:n} = g.attributes
  const a = new Vector3(), b = new Vector3(), c = new Vector3()
  let sum = 0, high = -Infinity, flat = 0
  for (let j=0; j<g.drawRange.count; j+=3) {
    a.fromBufferAttribute(p,g.index!.getX(j))
    b.fromBufferAttribute(p,g.index!.getX(j+1))
    c.fromBufferAttribute(p,g.index!.getX(j+2))
    high = Math.max(high,up.dot(a),up.dot(b),up.dot(c))
    sum += a.dot(b.cross(c))
  }
  for (let i=0; i<g.drawRange.count; i++) {
    const k = g.index!.getX(i)
    if (up.dot(a.fromBufferAttribute(n,k))>.9995 && high-up.dot(b.fromBufferAttribute(p,k))<.0005) flat++
  }
  assert.ok(flat>60,'no horizontal wine surface')
  return sum*1e6/6
}

const claret = 'Wine · free surface and meniscus'
for (const kind of ['Medoc','De Grave'] as const) {
  test(`${kind}: the struck neck fits its open bore and the wine keeps its volume`,t=>{
    const s = studio(t), { root,neck,mouth,pour } = wine(s,kind)
    assert.equal(root.parent,s.live)
    assert.equal(neck.parent,root)
    assert.equal(mouth.parent,root)
    assert.deepEqual(neck.position.toArray(),[0,.14,0])
    assert.ok(neck.position.equals(mouth.position))
    close(bounds(root).min.y,-.17)
    close(bounds(root).max.y,.20)
    const shell = part(root,`${kind} · gather, kick and pontil`)
    assert.ok(shell.castShadow && shell.receiveShadow)
    root.traverse(o=>{
      if (!(o instanceof Mesh)) return
      const p = o.geometry.attributes.position
      let radius = 0
      for (let i=0; i<p.count; i++) radius = Math.max(radius,Math.hypot(p.getX(i),p.getZ(i)))
      assert.ok(radius<=.085,`${o.name} cannot lie in its slot`)
    })
    const outer = hit(shell,[.035,.119,0],[-1,0,0])!
    const inner = hit(shell,[0,.119,0],[1,0,0])!
    assert.ok(outer.x-inner.x>.003 && inner.x>.01)
    for (const y of [-.05,0,.07,.096]) {
      const grip = hit(shell,[.09,y,0],[-1,0,0])!
      assert.ok(grip.x>.015 && grip.x<.02,`${kind} flares into the fingers at ${y}`)
    }
    const punt = hit(shell,[.002,-.20,0],[0,1,0])!
    close(punt.y,kind==='Medoc'?-.128:-.142,.0006)
    assert.ok(hit(root,[.002,.219,0],[0,-1,0])!.y>.198)
    root.position.set(-1.33,.985,.24)
    root.rotation.z = -Math.PI/2
    pour(true,.86,3.2)
    close(bounds(root).min.y,.9,.0001)
    const liquid = part(root,claret), full = volume(liquid)
    assert.ok(kind==='Medoc' ? full>1200 : full>700 && full<900)
    const edge = part(root,`${kind} · fracture 1`), end = part(neck,`${kind} · fracture 2`)
    assert.ok(!edge.visible && !end.visible)
    root.rotation.z = 0
    root.position.set(0,0,0)
    s.live.add(neck)
    pour(false,.43,5)
    assert.ok(edge.visible && end.visible && neck.visible)
    assert.equal(neck.parent,s.live)
    const lower = edge.geometry.attributes.position, upper = end.geometry.attributes.position
    assert.ok(bounds(edge).max.y-bounds(edge).min.y>.006)
    // Five rows across the glass, 128 teeth samples and the UV seam.
    // Both edges must also meet the actual wall of the flask.
    const skin = shell.geometry.attributes.position
    const ring: number[] = []
    for (let i=0; i<skin.count; i++) if (skin.getY(i)>.13) ring.push(i)
    assert.equal(ring.length,2*129)
    for (let i=0; i<129*5; i++) {
      close(lower.getX(i),upper.getX(i))
      close(lower.getY(i),upper.getY(i)+.14)
      close(lower.getZ(i),upper.getZ(i))
      if (i<129 || i>=129*4) {
        const j = ring[i<129?i:i-3*129]
        close(lower.getX(i),skin.getX(j))
        close(lower.getY(i),skin.getY(j))
        close(lower.getZ(i),skin.getZ(j))
      }
    }
    assert.equal(hit(root,[.002,.219,0],[0,-1,0],.148),undefined)
    const g = liquid.geometry, index = g.index!, positions = g.attributes.position
    for (const tilt of [0,.91,1.57,1.72,2.114,Math.PI]) {
      root.rotation.set(-tilt,.72,tilt*.19)
      pour(false,.43,tilt)
      close(volume(liquid)/full,.5,.006)
    }
    const wet = positions.array.slice(), glints = g.attributes.normal.array.slice()
    pour(false,.43,9)
    assert.notDeepEqual(g.attributes.normal.array,glints)
    pour(false,0,11)
    assert.ok(!liquid.visible && neck.visible)
    assert.equal(g.drawRange.count,0)
    pour(false,.43,Math.PI)
    assert.equal(g.index,index)
    assert.equal(g.attributes.position,positions)
    assert.deepEqual(positions.array,wet)
    assert.deepEqual(g.attributes.normal.array,glints)
    root.add(neck)
    pour(true,.86,3.2)
    assert.ok(!edge.visible && !end.visible && neck.visible)
    assert.ok(neck.getWorldPosition(new Vector3()).equals(mouth.getWorldPosition(new Vector3())))
  })
}

test('the folded foot rests on the tasting table; the two bowls share engraving, not contents',t=>{
  const s = studio(t), his = goblet(s), mine = goblet(s)
  his.root.position.y = .9
  close(bounds(his.root).min.y,.82)
  close(bounds(his.root).max.y,1.008)
  assert.deepEqual(his.mouth.position.toArray(),[0,.108,0])
  const cut = part(his.root,'Cristallo · wheel-cut garlands')
  assert.equal(cut.geometry,part(mine.root,cut.name).geometry)
  assert.ok(cut.material.map instanceof DataTexture && cut.material.transparent)
  const pixels = cut.material.map.image.data
  let frost = 0
  for (let i=3; i<pixels.length; i+=4) if (pixels[i]>75) frost++
  assert.ok(frost>2000 && frost<pixels.length/8)
  const a = part(his.root,claret), b = part(mine.root,claret)
  assert.notEqual(a.geometry,b.geometry)
  const other = volume(b)
  his.fill(.394)
  const before = volume(a)
  his.root.rotation.set(-1.622,.87,.1)
  his.fill(.394)
  close(volume(a)/before,1,.012)
  his.fill(.254)
  close(volume(a)/before,.254/.394,.008)
  close(volume(b),other)
})

test('the trowel has a ground edge and offset; the pierced rapier slides clear of a hollow sheath',t=>{
  const s = studio(t), tool = trowel(s), { blade,sheath } = rapier(s)
  for (const root of [tool,blade,sheath]) assert.equal(root.parent,s.live)
  assert.deepEqual(tool.getObjectByName('Trowel tip')!.position.toArray(),[0,-.054,.285])
  close(bounds(tool).min.z,-.073)
  close(bounds(tool).max.z,.285)
  const flat = hit(tool,[.045,.1,.102],[0,-1,0])!
  const bevel = hit(tool,[.06,.1,.102],[0,-1,0])!
  assert.ok(flat.y>bevel.y+.001 && flat.y<-.05)
  assert.equal(hit(tool,[.045,.1,.227],[0,-1,0]),undefined)
  const tip = blade.getObjectByName('Rapier point')!
  assert.deepEqual(tip.position.toArray(),[0,0,1])
  close(bounds(blade).min.z,-.115)
  close(bounds(blade).max.z,1)
  close(bounds(sheath).min.z,.118)
  close(bounds(sheath).max.z,1.03)
  assert.ok(hit(blade,[.038,.011,.127],[0,0,-1]))
  assert.equal(hit(blade,[.038,.007,.127],[0,0,-1]),undefined)
  assert.ok(hit(sheath,[0,0,.088],[0,0,1])!.z>1)
  for (const z of [.125,.3,.647,.908,.97]) for (const x of [0,1]) {
    const y = 1-x, axis = new Vector3(x,y,0)
    const opening = hit(sheath,[0,0,z],[x,y,0])!
    const edge = hit(blade,[x*.035,y*.035,z],[-x,-y,0])!
    assert.ok(opening.sub(edge).dot(axis)>.001)
  }
  blade.position.z = -.883
  assert.ok(tip.getWorldPosition(new Vector3()).z<bounds(sheath).min.z)
})

test('the entire kit has finite relief, bounded finish batches and stage-owned GPU resources',t=>{
  localStage(t)
  const s = new Stage({...settings[0][3],async load() { throw new Error('prop rehearsal only') }})
  const torch = flambeau(s,true), cup = goblet(s), sword = rapier(s)
  const kit = [torch.root,cup.root,wine(s,'Medoc').root,wine(s,'De Grave').root,trowel(s),sword.blade,sword.sheath]
  for (const root of kit) {
    let batches = 0
    root.traverse(o=>{
      if (!(o instanceof Mesh)) return
      batches++
      const {normal,position,uv} = o.geometry.attributes
      for (let i=0; i<position.count; i++) {
        const n2 = normal.getX(i)**2+normal.getY(i)**2+normal.getZ(i)**2
        if (Math.abs(n2-1)<1e-5 && Number.isFinite(position.getX(i)+position.getY(i)+position.getZ(i)+uv.getX(i)+uv.getY(i))) continue
        assert.fail(`${o.name} · invalid vertex ${i}`)
      }
      if (!(o.material instanceof MeshPhysicalMaterial)) return
      assert.ok(o.geometry.index && o.material.map && o.material.normalMap && o.material.roughnessMap)
      if (!o.material.transparent) assert.ok(o.castShadow && o.receiveShadow)
    })
    assert.ok(batches>1 && batches<=10,`${root.name} · ${batches} finish batches`)
  }
  const flame = part(torch.root,'Flambeau · turbulent flame')
  const bowl = part(cup.root,'Cristallo · wheel-cut garlands')
  const resources = [flame.geometry,flame.material,flame.material.uniforms.flow.value,bowl.material.map,bowl.geometry]
  let releases = 0
  for (const item of resources) item.addEventListener('dispose',()=>releases++)
  s.dispose()
  assert.equal(releases,resources.length)
})
