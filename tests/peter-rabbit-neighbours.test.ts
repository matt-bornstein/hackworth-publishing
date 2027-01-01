import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  Box3, DataTexture, LOD, MeshPhysicalMaterial, NoColorSpace, PerspectiveCamera, Raycaster,
  SkinnedMesh, SRGBColorSpace, Vector3, type BufferGeometry,
} from 'three'
import { neighbour, type Neighbour, type NeighbourModel, type NeighbourPose } from '../src/cast/peter-rabbit/neighbours'
import type { Section } from '../src/cast/peter-rabbit/neighbours/figure'
import { settings } from '../src/volumes/peter-rabbit/story'
import { Stage } from '../src/world/stage'

const v = (x=0,y=0,z=0) => new Vector3(x,y,z)
type Skin = SkinnedMesh<BufferGeometry,MeshPhysicalMaterial>
const rows = (skin: Skin) => skin.geometry.userData.sections as Section[]

function stage(t?: TestContext) {
  const visit = settings[0].find(v => v.beat==='pond')!
  const s = new Stage({...visit,load:async () => { throw new Error('Cast-only rehearsal') }})
  t?.after(() => s.dispose())
  return s
}

function pose(a: NeighbourModel, p: Partial<NeighbourPose> = {}) {
  a.pose({phase:0,...p})
  a.root.updateMatrixWorld(true)
}

function snapshot(a: NeighbourModel) {
  const matrices: number[][] = []
  a.root.traverse(node => {
    const m = node.matrixWorld.toArray()
    assert.ok(m.every(Number.isFinite),node.name)
    matrices.push(m)
  })
  return matrices
}

function skins(a: NeighbourModel) {
  const all: Skin[] = []
  a.root.traverse(node => { if (node instanceof SkinnedMesh) all.push(node as Skin) })
  return all
}

function at(a: NeighbourModel, name: string) {
  const joint = a.root.getObjectByName(name)
  assert.ok(joint,`No ${name} on ${a.root.name}`)
  return joint.getWorldPosition(v())
}

/** Always measure the posed skin, including the individual hairs. A socket
 * moving without its passenger should fail the contact tests below. */
function sample(a: NeighbourModel, name: string, mark = v()) {
  const p = v(), ink = v(), box = new Box3()
  let n = 0, nearest = Infinity, vertex = 0
  let piece: Skin
  for (const skin of skins(a)) for (const row of rows(skin)) {
    if (row.name!==name) continue
    for (let i=row.start; i<row.end; i++) {
      skin.getVertexPosition(i,p).applyMatrix4(skin.matrixWorld)
      box.expandByPoint(p)
      const distance = mark.distanceTo(p)
      if (distance<nearest) {
        nearest = distance
        piece = skin
        vertex = i
        ink.fromBufferAttribute(skin.geometry.attributes.color,i)
      }
      n++
    }
  }
  assert.ok(n,`No ${name} on ${a.root.name}`)
  const track = () => piece.getVertexPosition(vertex,v()).applyMatrix4(piece.matrixWorld)
  return {box,nearest,ink,n,track}
}

function visible(a: NeighbourModel, name: string, yaw: number) {
  const f = v(Math.sin(yaw),0,Math.cos(yaw)).transformDirection(a.head.matrixWorld)
  const start = at(a,name).addScaledVector(f,.47)
  const hit = new Raycaster(start,f.negate(),0,.48).intersectObjects(skins(a),false)[0]
  assert.ok(hit?.face,`${a.root.name}: missing ${name}`)
  const index = hit.face.a
  return rows(hit.object as Skin).find(row => row.start<=index && row.end>index)?.name
}

// Near triangles, height range and viewing axis at the iris.
const cast: Record<Neighbour,[number,number,number,number]> = {
  sparrow:[162_000,.232,.255,1.018],robin:[162_000,.255,.275,1.018],blackbird:[162_000,.319,.35,1.018],
  mouse:[194_000,.193,.219,.892],cat:[408_000,1.07,1.124,.264],goldfish:[92_000,.15,.163,1.227],
}

test('Potter · the neighbours have finite, packed skins, brush maps and reversible poses', t => {
  const s = stage(t), report: string[] = []
  for (const id of Object.keys(cast) as Neighbour[]) {
    const [minimum,lo,hi,yaw] = cast[id]
    const a = neighbour(s,id), parts = skins(a)
    assert.equal(a.root.parent,s.live)
    for (const key of ['head','mouth','tailTip'] as const) assert.equal(a[key],a.root.getObjectByName(key))
    assert.ok(parts.length>=2 && parts.length<=10)
    const skeleton = parts[0].skeleton
    assert.ok(skeleton.bones.length>=14 && skeleton.bones.length<256)
    assert.equal(new Set(skeleton.bones.map(b => b.name)).size,skeleton.bones.length)
    // First visit is in the middle of the action, with a director's
    // transform that must survive both the hold and reverse seek.
    a.root.position.set(2.217,.081,-1.44)
    a.root.rotation.y = -1.1
    const first = {phase:7.234,steps:-.438,walk:.62,wings:.676,turn:.235,pitch:-.164,tail:.87,pea:1,call:.45}
    pose(a,first)
    const held = snapshot(a)
    pose(a,first)
    assert.deepEqual(snapshot(a),held)
    pose(a,{phase:24,blink:1})
    assert.notDeepEqual(snapshot(a),held)
    pose(a,first)
    assert.deepEqual(snapshot(a),held)
    assert.equal(a.root.rotation.y,-1.1)
    assert.ok(a.root.position.equals(v(2.217,.081,-1.44)))
    a.root.position.set(0,0,0)
    a.root.rotation.y = 0
    pose(a)
    const bounds = new Box3(), p = v()
    let triangles = 0, blended = 0
    for (const m of parts) {
      assert.equal(m.skeleton,skeleton)
      assert.ok(m.castShadow && m.receiveShadow)
      const g = m.geometry, mat = m.material
      assert.ok(mat instanceof MeshPhysicalMaterial && mat.vertexColors)
      if (mat.clearcoat!==1) {
        assert.ok(mat.map instanceof DataTexture && mat.normalMap instanceof DataTexture)
        assert.ok(mat.roughnessMap instanceof DataTexture && mat.map.image.width>=512)
        assert.ok(mat.map.generateMipmaps && mat.map.anisotropy>=4)
        assert.equal(mat.map.colorSpace,SRGBColorSpace)
        assert.equal(mat.normalMap.colorSpace,NoColorSpace)
        assert.equal(mat.roughnessMap.colorSpace,NoColorSpace)
      }
      const {position,normal,uv,color,skinWeight:w,skinIndex:b} = g.attributes
      const n = position.count
      assert.ok(n<65535 && g.index?.array instanceof Uint16Array)
      assert.ok([normal,uv,color,w,b].every(stream => stream.count===n))
      assert.ok(g.index.array.every(j => j<n) && b.array.every(j => j<skeleton.bones.length))
      triangles += g.index.count/3
      for (let i=0; i<n; i++) {
        if (!(Math.abs(p.fromBufferAttribute(normal,i).lengthSq()-1)<.017)) assert.fail(`${m.name}: normal ${i}`)
        m.getVertexPosition(i,p)
        if (!m.boundingSphere!.containsPoint(p)) assert.fail(`${m.name}: bounds ${i}`)
        bounds.expandByPoint(p)
        const j = 4*i
        if (w.array[j]+w.array[j+1]+w.array[j+2]+w.array[j+3]!==255) assert.fail(`${m.name}: weights ${i}`)
        if (b.array[j]!==b.array[j+1] && w.array[j] && w.array[j+1]) blended++
      }
    }
    assert.ok(triangles>minimum && blended>300,`${id}: ${triangles} triangles, ${blended} blended vertices`)
    assert.ok(bounds.max.y>lo && bounds.max.y<hi && bounds.min.y>-.0001 && bounds.min.y<.004,id)
    assert.ok(at(a,'mouth').z>at(a,'head').z && at(a,'tailTip').z<0)
    assert.equal(visible(a,'eyeL',yaw),'Iris L')
    pose(a,{blink:1,turn:-.36})
    assert.equal(visible(a,'eyeR',-yaw),id==='goldfish' ? 'Iris R' : 'Lids R')
    report.push(`${id} ${triangles}/${parts.length}`)
  }
  assert.equal(s.ticks.length,0)
  t.diagnostic(`Near triangles/draws: ${report.join(', ')}`)
})

test('Potter · folded remiges open, claws grip the handle and the sparrows call', t => {
  const s = stage(t)
  for (const id of ['sparrow','robin','blackbird'] as const) {
    const a = neighbour(s,id)
    pose(a)
    const closed = at(a,'mouth')
    const plumage = 'Nape, collar and breast'
    assert.ok(at(a,'wingTipL').x<.09 && at(a,'wingTipL').z<-.11)
    assert.ok(sample(a,'Twelve rectrices',at(a,'tailTip')).nearest<.00015)
    assert.ok(sample(a,'Four toes and claws L').box.min.y>0)
    if (id==='robin') {
      const bib = sample(a,plumage,v(0,.172,.127)).ink
      const belly = sample(a,plumage,v(0,.092,.084)).ink
      assert.ok(bib.x>.64 && bib.z<.1 && belly.z>.61)
    } else {
      const hen = neighbour(s,id,1), second = neighbour(s,id,2)
      pose(hen); pose(second)
      const chin = id==='sparrow' ? v(0,.178,.109) : v(0,.25,.151)
      assert.ok(sample(hen,plumage,chin).ink.x>sample(a,plumage,chin).ink.x+.35)
      assert.ok(at(hen,'eyeL').y<at(a,'eyeL').y && at(hen,'eyeL').x>at(second,'eyeL').x+.004)
      assert.ok(at(second,'head').y>at(a,'head').y)
    }
    if (id==='sparrow') {
      pose(a,{turn:.41,pitch:1.06})
      assert.equal(visible(a,'mouth',0),'Bill, gape and tongue')
      assert.ok(Math.abs(at(a,'soleL').y)<1e-6 && at(a,'head').z>.075)
    }
    pose(a,{perch:1,call:1})
    const claws = sample(a,'Four toes and claws L').box
    assert.ok(claws.min.y<-.018 && claws.min.z<-.023 && claws.max.z>.035)
    if (id==='robin') {
      // The D-handle is 46 mm in radius and runs across the bird's X.
      // Both the hallux and the forward digits meet the wood from above.
      assert.ok(at(a,'tailTip').y<-.092 && at(a,'tailTip').z<-.046)
      for (const side of ['L','R']) {
        const contact = [Infinity,Infinity], p = v()
        for (const m of skins(a)) for (const row of rows(m)) {
          if (row.name!==`Four toes and claws ${side}`) continue
          for (let i=row.start; i<row.end; i++) {
            m.getVertexPosition(i,p)
            const j = p.z<0 ? 0 : 1
            contact[j] = Math.min(contact[j],Math.hypot(p.y+.046,p.z))
          }
        }
        assert.ok(contact.every(r => Math.abs(r-.046)<.0003),`${side}: ${contact}`)
      }
    }
    assert.ok(at(a,'mouth').y<closed.y-.016)
    assert.ok(sample(a,'Bill, gape and tongue',at(a,'mouth')).nearest<.001)
    pose(a,{wings:1})
    const flat = at(a,'wingTipL')
    assert.ok(flat.distanceTo(at(a,'wingTipR'))>(id==='blackbird' ? .83 : .58))
    assert.ok(at(a,'soleL').y>.065)
    assert.ok(sample(a,'Remiges L',flat).nearest<.00015 && sample(a,'Barbs L').n>16000)
    pose(a,{phase:.049,wings:1})
    assert.ok(at(a,'wingTipL').y>flat.y+.126)
  }
})

test('Potter · a planted mouse foot and a pea that stays between the teeth during the shake', t => {
  const a = neighbour(stage(t),'mouse')
  pose(a,{walk:1,steps:.19,pea:1})
  const foot = at(a,'sole hindL')
  assert.ok(Math.abs(foot.y)<1e-6 && at(a,'sole hindR').y>.007)
  a.root.position.z = .135*.17
  pose(a,{walk:1,steps:.36,pea:1})
  assert.ok(foot.distanceTo(at(a,'sole hindL'))<1e-6)
  assert.ok(at(a,'head').y<.089)
  a.root.position.z = 0
  for (const turn of [-.55,0,.55]) {
    pose(a,{pea:1,turn,pitch:-.23})
    const centre = at(a,'pea'), bite = at(a,'mouth')
    const pea = sample(a,'The large pea',bite)
    assert.ok(pea.box.getSize(v()).y>.043 && pea.nearest<.001)
    assert.ok(Math.abs(sample(a,'Lips and paired incisors',centre).nearest-.022)<.001)
    assert.ok(Math.abs(centre.x)>.038 || !turn)
    assert.ok(sample(a,'Ringed pink tail',at(a,'tailTip')).nearest<.0004)
    assert.ok(at(a,'sole foreL').y>.07)
    pose(a,{pea:1,turn,pitch:-.23,call:1})
    assert.ok(bite.equals(at(a,'mouth')) && centre.equals(at(a,'pea')))
  }
  pose(a)
  assert.ok(sample(a,'The large pea').box.getSize(v()).length()<.0001)
})

test('Potter · the cat does not move, even when the actual tip changes direction', t => {
  const cat = neighbour(stage(t),'cat')
  pose(cat)
  const first = snapshot(cat), tip = at(cat,'tailTip')
  const trunk = sample(cat,'White shoulders and chest').box
  const tail = 'The tip of her tail'
  assert.ok(trunk.max.y>.91 && sample(cat,'Rose pads').box.min.y<.0001)
  assert.ok(sample(cat,'White shoulders and chest · hairs').n>28000)
  assert.ok(sample(cat,'Whisker fans').box.getSize(v()).x>.62)
  pose(cat,{phase:15.23,steps:.82,walk:1})
  assert.deepEqual(snapshot(cat),first)
  const rest = at(cat,'tail flexion')
  const end = sample(cat,tail,tip).track, base = sample(cat,tail,v(.424,.066,-.44)).track
  const before = base()
  pose(cat,{phase:15.23,tail:1})
  assert.ok(end().distanceTo(tip)>.095 && end().distanceTo(at(cat,'tailTip'))<.0005)
  assert.ok(base().equals(before))
  assert.ok(at(cat,'tail flexion').equals(rest) && sample(cat,'White shoulders and chest').box.equals(trunk))
  pose(cat,{phase:41.23})
  assert.deepEqual(snapshot(cat),first)
})

test('Potter · each goldfish has overlapping scales, breathing gills and an articulated fork', t => {
  const s = stage(t), lengths = new Set<number>()
  for (let i=0; i<5; i++) {
    const a = neighbour(s,'goldfish',i)
    pose(a,{walk:0,call:0})
    const length = at(a,'mouth').z-at(a,'tailTip').z
    assert.ok(length>.31 && length<.39)
    lengths.add(length)
    const skin = sample(a,'Silk belly').box, scales = sample(a,'Overlapping gold scales')
    assert.ok(scales.n>30000 && scales.box.max.x>skin.max.x+.001)
    assert.ok(sample(a,'Dorsal sail').box.max.y>skin.max.y+.022)
    const gill = sample(a,'Gill cover L').box, lip = at(a,'mouth')
    pose(a,{walk:0,call:1})
    assert.ok(at(a,'mouth').y<lip.y-.004 && sample(a,'Gill cover L').box.max.x<gill.max.x-.001)
    pose(a,{steps:0})
    const tip = at(a,'tailTip'), fin = sample(a,'pectoralL').box
    pose(a,{steps:.5})
    assert.ok(!sample(a,'pectoralL').box.equals(fin))
    assert.ok(tip.distanceTo(at(a,'tailTip'))>.1)
    assert.ok(sample(a,'Forked tail',at(a,'tailTip')).nearest<.0001)
  }
  assert.equal(lengths.size,5)
})

test('Potter · the flock shares cuts but never joints; LOD and disposal stay local', () => {
  const s = stage(), a = neighbour(s,'sparrow'), b = neighbour(s,'sparrow')
  const left = skins(a), right = skins(b)
  assert.ok(left.every((m,i) => m.geometry===right[i].geometry && m.skeleton!==right[i].skeleton))
  pose(a,{wings:1}); pose(b)
  const fixed = snapshot(b)
  const camera = new PerspectiveCamera()
  camera.position.z = 11
  camera.updateMatrixWorld(true)
  const lod = a.root.getObjectByName('Individual filaments')
  assert.ok(lod instanceof LOD)
  lod.update(camera)
  assert.ok(!lod.levels[0].object.visible)
  pose(a,{phase:3,wings:1,turn:.5})
  assert.deepEqual(snapshot(b),fixed)
  camera.position.z = 2
  camera.updateMatrixWorld(true)
  lod.update(camera)
  assert.ok(lod.levels[0].object.visible)
  const rig = left[0].skeleton.computeBoneTexture()
  let freed = 0
  for (const resource of [rig.boneTexture!,left[0].geometry,left[0].material.map!]) {
    resource.addEventListener('dispose',() => freed++)
  }
  s.dispose()
  assert.equal(freed,3)
})
