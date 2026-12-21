import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  Box3, BufferGeometry, DataTexture, Group, InstancedMesh, LOD, Matrix4, Mesh, MeshStandardMaterial,
  NoColorSpace, Raycaster, ShaderLib, SRGBColorSpace, Vector3, type Object3D,
  type WebGLProgramParametersWithUniforms, type WebGLRenderer,
} from 'three'
import { boneWall, crest, rack, relic, tun } from '../src/volumes/amontillado/crypt-stock'
import { settings } from '../src/volumes/amontillado/story'
import { surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { budget } from './scene-budget'
import { arrangements } from './set-dressing'
import { localStage } from './stage-environment'

function cellar(t: TestContext) {
  localStage(t)
  const stage = new Stage({ ...settings[0][4], async load() { throw new Error('stock only') } })
  t.after(()=>stage.dispose())
  return stage
}

function meshes(root: Object3D) {
  const result: Mesh[] = []
  root.traverseVisible(o=>{ if (o instanceof Mesh) result.push(o) })
  return result
}

function extent(root: Object3D) {
  // A rotated instance AABB overestimates the radius of a rolled barrel.
  // Measure its actual vertices, including the nails and the bung.
  const result = new Box3(), v = new Vector3(), frame = new Matrix4()
  for (const o of meshes(root)) {
    const p = o.geometry.attributes.position
    for (let i=0;i<(o instanceof InstancedMesh ? o.count : 1);i++) {
      frame.identity()
      if (o instanceof InstancedMesh) o.getMatrixAt(i,frame)
      frame.premultiply(o.matrixWorld)
      for (let j=0;j<p.count;j++) result.expandByPoint(v.fromBufferAttribute(p,j).applyMatrix4(frame))
    }
  }
  return result
}

function front(root: Object3D, x: number, y: number) {
  const ray = new Raycaster(new Vector3(x,y,1),new Vector3(0,0,-1))
  return ray.intersectObjects(meshes(root),false)[0]?.point.z
}

/** Include hidden LODs in the *storage* cost. A broken normal on any of
 * them can contaminate the entire reflection probe when approached. */
function inspect(root: Object3D) {
  const seen = new Set<BufferGeometry>(), v = new Vector3()
  let unique = 0
  root.traverse(o=>{
    if (!(o instanceof Mesh)) return
    assert.ok(o.castShadow && o.receiveShadow)
    const m = o.material
    assert.ok(m instanceof MeshStandardMaterial && m.vertexColors)
    assert.ok(m.map && m.normalMap && m.roughnessMap && m.aoMap)
    assert.equal(m.map.colorSpace,SRGBColorSpace)
    assert.equal(m.normalMap.colorSpace,NoColorSpace)
    const g = o.geometry
    if (seen.has(g)) return
    seen.add(g)
    assert.ok(g.index)
    unique += g.index.count/3
    const {position,normal,uv,color} = g.attributes
    assert.ok(position.count===normal.count && position.count===uv.count && position.count===color.count)
    for (let i=0;i<position.count;i++) {
      if (Math.abs(v.fromBufferAttribute(normal,i).lengthSq()-1)<1e-5 &&
        Number.isFinite(position.getX(i)+position.getY(i)+position.getZ(i)+uv.getX(i)+uv.getY(i))) continue
      assert.fail(`${g.name}: bad vertex ${i}`)
    }
  })
  return unique
}

test('the skull has deep paired sockets, nasal passages, open arches and a hinged lower arcade', t=>{
  const {live} = cellar(t)
  const studies = [0,1,2,3].map(i=>relic(live,'skull',i))
  const copy = relic(live,'skull',0)
  live.updateMatrixWorld()
  for (const model of studies) {
    const bounds = extent(model)
    assert.ok(bounds.getCenter(new Vector3()).length()<1e-6)
    assert.ok(bounds.getSize(new Vector3()).distanceTo(new Vector3(.17,.21,.2))<1e-6)
    for (const s of [-1,1]) {
      const z = (x: number,y: number)=>front(model,s*x,y)
      assert.ok(z(.032,.023)-z(.032,.003)>.041,'orbit not recessed behind brow')
      assert.ok(z(.015,-.027)-z(.006,-.027)>.029,'blocked nasal aperture')
      assert.ok(z(0,-.027)-z(.006,-.027)>.029,'missing septum')
      const ray = new Raycaster(new Vector3(s*.067,.019,.02),new Vector3(0,-1,0))
      assert.equal(ray.intersectObject(model).length,0,'filled temporal opening')
      ray.ray.origin.x = s*.076
      assert.ok(ray.intersectObject(model)[0]?.distance<.033,'missing cheek arch')
    }
  }
  const [young,old] = studies
  assert.ok(front(young,.004,-.062)>.09 && front(young,.012,-.062)>.089)
  assert.equal(front(young,.009,-.062),undefined,'incisors fused')
  assert.ok(inspect(young)>20_000 && inspect(old)<inspect(young),'age should change the teeth')
  const upper = meshes(young)[0]
  assert.equal(upper.geometry,meshes(copy)[0].geometry)
  assert.notEqual(upper.geometry,meshes(old)[0].geometry)
  const pivot = young.getObjectByName('Ossuary · mandibular hinge')!
  pivot.rotation.x = .19
  young.updateMatrixWorld()
  assert.ok(extent(young).min.y<-.116 && extent(copy).min.y>-.106)
  assert.equal(front(young,.004,-.062),front(copy,.004,-.062))
  assert.ok(upper.material instanceof MeshStandardMaterial)
  const { map,normalMap,roughnessMap } = upper.material
  for (const tex of [map,normalMap,roughnessMap]) {
    assert.ok(tex instanceof DataTexture && tex.generateMipmaps && tex.anisotropy>=4)
    assert.equal(tex.image.width,512)
    const values = new Set<number>()
    const pixels = tex.image.data!
    for (let i=1;i<pixels.length;i+=4*109) values.add(Number(pixels[i]))
    assert.ok(values.size>36,'flat cortex map')
  }
})

test('the long bones have weight-bearing ends, intercondylar notch and costal bow', t=>{
  const {live} = cellar(t)
  const femur = relic(live,'femur'), rib = relic(live,'rib')
  live.updateMatrixWorld()
  for (const [model,length] of [[femur,.44],[rib,.22]] as const) {
    const bounds = extent(model)
    assert.ok(bounds.getCenter(new Vector3()).length()<1e-6)
    assert.ok(Math.abs(bounds.getSize(new Vector3()).x-length)<1e-6)
  }
  for (const y of [-.016,.016]) assert.ok(front(femur,.211,y)-front(femur,.211,0)>.014)
  assert.ok(front(femur,-.21,.024)>.029)
  assert.equal(front(femur,0,.024),undefined)
  assert.ok(front(rib,0,0)-front(rib,.09,0)>.031)
  assert.ok(inspect(live)>5_000)
})

test('hundreds of skulls share limited dies and independently cullable deposits through preparation',async t=>{
  const s = cellar(t), gallery = new Group(), unit = new Group()
  s.fixed.add(unit,gallery)
  boneWall(unit,0,0,0,0,1,1,32)
  boneWall(gallery,0,0,0,0,10,2.7,373)
  unit.position.x = -8
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  const small = inspect(unit), full = inspect(gallery)
  assert.ok(small<40_000 && full<4*small,`one metre: ${small}, gallery: ${full}`)
  const cortex = meshes(gallery).find(m=>m.name.includes('skull'))!.material
  assert.ok(cortex instanceof MeshStandardMaterial)
  const shader = { ...ShaderLib.physical,uniforms:{} } as WebGLProgramParametersWithUniforms
  cortex.onBeforeCompile(shader,{} as WebGLRenderer)
  assert.match(shader.vertexShader,/instanceColor\.rg/)
  assert.equal(shader.vertexShader.match(/\+= swatch;/g)?.length,4,'unaligned bone maps')
  assert.ok(shader.uniforms.etchMap.value instanceof DataTexture)
  const box = new Box3().setFromObject(gallery)
  assert.ok(box.min.x>=-5.00001 && box.max.x<=5.00001 && box.min.y>=-.00001 && box.max.y<=2.70001)
  assert.ok(box.min.z>=0 && box.max.z<=.35 && box.max.z>.32)
  const cells: LOD[] = []
  gallery.traverse(o=>{ if (o instanceof LOD) cells.push(o) })
  assert.ok(cells.length>=8)
  let skulls = 0
  const heads = new Set<BufferGeometry>()
  for (const cell of cells) {
    const poses = cell.levels.map((level,j)=>{
      const ids: string[] = []
      level.object.traverse(o=>{
        if (!(o instanceof Mesh)) return
        assert.ok(o instanceof InstancedMesh && o.instanceColor)
        if (!j && o.name.includes('skull')) { skulls += o.count; heads.add(o.geometry) }
        for (let i=0;i<o.count;i++) {
          const transform = o.instanceMatrix.array.subarray(i*16,(i+1)*16)
          const tint = o.instanceColor.array.subarray(i*3,(i+1)*3)
          ids.push(`${transform}:${tint}`)
        }
      })
      return ids.sort()
    })
    assert.deepEqual(poses[0],poses[1])
    assert.deepEqual(poses[1],poses[2])
  }
  assert.ok(skulls>200 && heads.size>=3 && heads.size<=4)
  s.view(-4.5,.72,-4.5,0)
  const near = budget(s,false)
  assert.equal(new Set(cells.map(c=>c.getCurrentLevel())).size,3)
  s.view(0,14)
  const far = budget(s,false)
  assert.ok(near.total>3*far.total && far.draws<85)
  s.view(-4.5,.72,-4.5,0)
  assert.equal(budget(s,false).total,near.total)
  t.diagnostic(`${skulls} skulls; ${small} unique triangles for 1 m², ${full} for 27 m²`)
})

test('the crib bears a coopered barrel with recessed heading, chime and a raised bung',async t=>{
  const s = cellar(t)
  tun(s.fixed,0,0,0,0)
  await s.prepare()
  s.scene.updateMatrixWorld()
  const box = extent(s.fixed)
  assert.ok(Math.abs(box.min.y)<1e-6 && Math.abs(box.max.z-.6)<1e-6 && Math.abs(box.min.z+.6)<1e-6)
  assert.ok(Math.abs(box.max.x-.45)<.007 && Math.abs(box.min.x+.45)<.007)
  assert.ok(front(s.fixed,.001,.926)-front(s.fixed,.001,.788)>.04,'no chime')
  const parts = meshes(s.fixed), barrel = parts.find(m=>m.name.includes('staves'))
  assert.ok(barrel instanceof InstancedMesh)
  const frame = new Matrix4()
  barrel.getMatrixAt(0,frame)
  frame.premultiply(barrel.matrixWorld)
  function dorsal(x: number,z: number) {
    const ray = new Raycaster(new Vector3(x,.5,z).applyMatrix4(frame),new Vector3(0,-1,0).transformDirection(frame))
    return ray.intersectObjects(parts,false)[0]
  }
  assert.ok(dorsal(.043,0).distance-dorsal(0,0).distance>.012)
  assert.match(dorsal(0,.306).object.name,/hoops/)
  const under = (x: number)=>new Raycaster(new Vector3(x,-.02,.412),new Vector3(0,1,0))
    .intersectObjects(parts,false)[0].point.y
  assert.ok(under(0)>.04 && Math.abs(under(.34))<1e-6)
  assert.ok(inspect(s.fixed)>90_000)
  s.view(0,1.25)
  const near = budget(s,false)
  s.view(0,13)
  assert.ok(near.draws<=4 && near.total>10*budget(s,false).total)
})

test('the two ranks leave exactly the front centre free for both scripted wines',async t=>{
  const s = cellar(t)
  rack(s.fixed,0,0,0,0)
  await s.prepare()
  s.scene.updateMatrixWorld()
  const parts = meshes(s.fixed), bounds = extent(s.fixed)
  assert.ok(bounds.min.distanceTo(new Vector3(-.9,0,-.4))<1e-6)
  assert.ok(Math.abs(bounds.max.x-.9)<1e-6 && Math.abs(bounds.max.z-.4)<1e-6)
  const top = (x: number,z: number)=>new Raycaster(new Vector3(x,1.3,z),new Vector3(0,-1,0))
    .intersectObjects(parts,false)[0].point.y
  for (const z of [.035,.205,.367]) for (const x of [-.085,0,.085]) {
    assert.ok(Math.abs(top(x,z)-.9)<1e-6,'obstruction in the hero bottle socket')
  }
  for (let i=-4;i<=4;i++) {
    const x = i*.193
    assert.ok(top(x,-.26)>1.04)
    if (i) assert.ok(top(x,.125)>1.04 && top(x,.125)-top(x,.304)>.04)
  }
  assert.ok(front(s.fixed,.764,.22)-front(s.fixed,.396,.22)>.49,'blind arch filled')
  assert.ok(inspect(s.fixed)>37_000)
})

test('the arms have a real bite, clear azure between the jaws and raised curved lettering',async t=>{
  const s = cellar(t)
  crest(s.fixed,0,0,0,0)
  s.scene.updateMatrixWorld()
  const box = extent(s.fixed)
  assert.ok(box.min.x>=-.65 && box.max.x<=.65 && box.min.y>=-.75 && box.max.y<=.75)
  assert.ok(box.min.z>=0 && box.max.z<=.18 && box.max.z>.15)
  const part = (name: string)=>s.fixed.getObjectByName(`Montresor · ${name}`)!
  const foot = part('human foot d’or'), teeth = part('fangs embedded in heel')
  const field = part('field azure'), beast = part('serpent rampant')
  const ink = part('Nemo me impune lacessit.'), ribbon = part('folded scroll')
  assert.ok(front(foot,.296,-.044)>front(beast,.296,-.044)+.06,'foot not pressing the coil')
  assert.ok(front(beast,.271,-.127)>.09,'flat serpent')
  assert.equal(front(s.fixed,-.305,.031),front(field,-.305,.031))
  for (const [x,y,tipX,tipY] of [[-.213,.024,-.203,-.002],[-.236,.003,-.215,-.014]]) {
    assert.ok(front(teeth,x,y)>front(foot,x,y)+.02)
    assert.ok(front(teeth,tipX,tipY)<front(foot,tipX,tipY)-.01,'tooth stops outside the heel')
  }
  assert.ok(front(ink,-.456,-.474)>front(ribbon,-.456,-.474)+.001)
  assert.equal(front(ink,-.45,-.474),undefined)
  assert.ok(front(ribbon,0,-.522)-front(ribbon,-.45,-.474)>.02)
  assert.ok(inspect(s.fixed)>185_000)
  await s.prepare()
  s.scene.updateMatrixWorld()
  assert.equal(arrangements(s),1)
  assert.ok(front(s.fixed,-.213,.024)>.14,'bite lost during batching')
})
