import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  DoubleSide, InstancedMesh, LOD, MeshStandardMaterial, Raycaster, Vector3,
  type BufferGeometry, type Object3D,
} from 'three'
import { crops, cutting, type Crop } from '../src/volumes/peter-rabbit/crops'
import { settings } from '../src/volumes/peter-rabbit/story'
import { surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { budget } from './scene-budget'
import { localStage } from './stage-environment'

function garden(t: TestContext) {
  localStage(t)
  const stage = new Stage({ ...settings[0][5], load: async () => { throw new Error('Crop-only rehearsal') } })
  t.after(() => stage.dispose())
  return stage
}

// Diameter (X for the hedge fruits) and height above soil, at unit scale.
const size: Record<Crop,[number,number,number,number]> = {
  lettuce: [.68,.83,.37,.5], bean: [.58,.82,1.92,2.12], radish: [.31,.42,.32,.46],
  parsley: [.41,.65,.39,.51], cucumber: [.56,.83,.26,.43], cabbage: [.89,1.16,.68,.83],
  potato: [.51,.8,.49,.72], onion: [.24,.42,.45,.71], gooseberry: [1.32,1.61,1.21,1.53],
  currant: [1.3,1.68,1.24,1.54], bramble: [1.34,1.71,1.25,1.6],
}

function checkDrawing(g: BufferGeometry, rooted: boolean) {
  const { position, normal, color, uv, bend } = g.attributes
  assert.ok(position.count < 65535 && g.index?.array instanceof Uint16Array,g.name)
  assert.ok(g.index.array.every(i => i<position.count),g.name)
  assert.ok([position,normal,color,uv,bend].every(a => a.count===position.count && a.array.every(Number.isFinite)))
  assert.equal(bend.array.some(n => n!==0),rooted)
  const v = new Vector3()
  for (let i=0; i<normal.count; i++) {
    if (Math.abs(v.fromBufferAttribute(normal,i).lengthSq()-1) > 1e-5) {
      assert.fail(`${g.name}: invalid normal at vertex ${i}`)
    }
  }
  g.computeBoundingBox()
  return g.boundingBox!
}

test('Potter · eleven crops keep their silhouettes, planting marks and leaf finish through batching and LOD', async t => {
  const s = garden(t), sow = crops(s)
  assert.equal(sow,crops(s))
  const species = Object.keys(size) as Crop[]
  for (const [j,kind] of species.entries()) {
    for (let i=0; i<24; i++) {
      const spacing = size[kind][0]
      sow(kind,(i%8-3.5)*spacing,(j-5)*4+(Math.floor(i/8)-1)*spacing,1,i*.35)
    }
  }
  assert.equal(s.walls.length,0)
  await s.prepare()
  s.scene.updateMatrixWorld()
  assert.equal(surfaceDetail(s).size,1)
  const seen = new Set<BufferGeometry>(), forms = new Map<Crop,Set<BufferGeometry>>()
  let plants = 0
  for (const patch of s.fixed.children) {
    assert.ok(patch instanceof LOD)
    const tiers = patch.levels.map(level => level.object.children[0])
    const near = tiers[0]
    assert.ok(near instanceof InstancedMesh)
    const kind = near.name.split(' · ')[1] as Crop
    if (!forms.has(kind)) forms.set(kind,new Set())
    forms.get(kind)!.add(near.geometry)
    plants += near.count
    let last = Infinity
    for (const mesh of tiers) {
      assert.ok(mesh instanceof InstancedMesh)
      assert.equal(mesh.count,near.count)
      assert.deepEqual(mesh.instanceMatrix.array,near.instanceMatrix.array)
      assert.ok(mesh.castShadow && mesh.receiveShadow && mesh.frustumCulled && mesh.customDepthMaterial)
      const m = mesh.material
      assert.ok(m instanceof MeshStandardMaterial && m.map && m.vertexColors && m.side===DoubleSide)
      assert.ok(!m.transparent && !m.alphaTest)
      const g = mesh.geometry
      const triangles = g.index!.count/3
      assert.ok(triangles < last && (mesh!==near || triangles>14000))
      last = triangles
      if (seen.has(g)) continue
      seen.add(g)
      const box = checkDrawing(g,true)
      const [minW,maxW,minH,maxH] = size[kind]
      const width = box.max.x-box.min.x
      assert.ok(width>=minW && width<=maxW,`${kind} spread: ${width}`)
      assert.ok(box.min.y<=0 && box.max.y>=minH && box.max.y<=maxH,`${kind} height: ${box.max.y}`)
      if (kind==='gooseberry') assert.ok(box.max.z-box.min.z < width-.2,'fan turned across its net')
    }
  }
  assert.equal(plants,24*species.length)
  for (const kind of species) assert.equal(forms.get(kind)?.size,3,kind)
  assert.equal(seen.size,3*3*species.length)
  s.view(12,12,0,0,.6)
  const cost = budget(s,false)
  assert.ok(cost.inView<cost.total && cost.draws<plants*.65)
  assert.equal(cost.shadow,cost.total)
  t.diagnostic(`${plants} plants: ${cost.total} triangles; ${cost.inView} in view in ${cost.draws} draws`)
})

function depths(o: Object3D, x: number, y: number) {
  return new Raycaster(new Vector3(x,y,1),new Vector3(0,0,-1)).intersectObject(o).map(hit=>hit.point.z)
}

test('Potter · the five picked pieces meet the grip with the edible tip up and do not flutter', t => {
  const s = garden(t)
  const tip = { lettuce:.26, bean:.23, radish:.24, parsley:.21, bramble:.127 }
  for (const kind of Object.keys(tip) as (keyof typeof tip)[]) {
    const hand = cutting(s.live,kind)
    const duplicate = cutting(s.live,kind)
    assert.equal(hand.parent,s.live)
    assert.notEqual(hand,duplicate)
    const piece = hand.children[0], second = duplicate.children[0]
    assert.ok(piece instanceof InstancedMesh && second instanceof InstancedMesh)
    assert.equal(piece.geometry,second.geometry)
    const box = checkDrawing(piece.geometry,false)
    assert.ok(Math.abs(box.max.y-tip[kind])<.012,kind)
    assert.ok(depths(hand,0,0).some(z=>Math.abs(z)<.012),kind)
    if (kind==='lettuce') {
      // The two curled edges stand forward of the centre of the blade.
      const centre = depths(hand,0,.15)[0]
      for (const x of [-.08,.08]) assert.ok(depths(hand,x,.15)[0] > centre+.023)
    } else if (kind==='bean') {
      assert.ok(depths(hand,.02,.11).length>=2 && !depths(hand,0,.11).length,'no bend in pod')
    } else if (kind==='radish') {
      assert.ok(box.min.y<-.24 && depths(hand,0,.08)[0]>depths(hand,0,.18)[0]+.018)
    } else if (kind==='parsley') {
      assert.ok(depths(hand,.02,.11).length && !depths(hand,.04,.11).length && depths(hand,.06,.11).length)
    } else {
      for (const x of [-.04,.04]) assert.ok(depths(hand,x,.05).length>=6,'missing blackberry drupelets')
    }
  }
})
