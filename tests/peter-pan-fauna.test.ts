import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  Box3, DataTexture, LOD, MeshPhysicalMaterial, NoColorSpace, PerspectiveCamera, Raycaster,
  SkinnedMesh, SRGBColorSpace, Vector3, type BufferGeometry,
} from 'three'
import { animal, type Animal, type Pose, type Species } from '../src/volumes/peter-pan/fauna'
import type { Section } from '../src/volumes/peter-pan/fauna/armature'
import { settings } from '../src/volumes/peter-pan/story'
import { Stage } from '../src/world/stage'

const v = (x=0,y=0,z=0) => new Vector3(x,y,z)
type Skin = SkinnedMesh<BufferGeometry, MeshPhysicalMaterial>
const sections = (m: Skin) => m.geometry.userData.sections as Section[]

function stage(t: TestContext) {
  const s = new Stage({ ...settings[0][3], load: async () => { throw new Error('Puppet-only rehearsal') } })
  t.after(() => s.dispose())
  return s
}

function layers(a: Animal) {
  const list: Skin[] = []
  a.root.traverse(o => { if (o instanceof SkinnedMesh) list.push(o as Skin) })
  return list
}

function pose(a: Animal, p: Partial<Pose> = {}) {
  a.sample({phase:0,...p})
  a.root.updateMatrixWorld(true)
}

function joint(a: Animal, name: string) {
  const part = a.root.getObjectByName(name)
  assert.ok(part,`${a.root.name} missing ${name}`)
  return part
}

const point = (a: Animal,name: string) => joint(a,name).getWorldPosition(v())
function snapshot(a: Animal) {
  const pose: number[][] = []
  a.root.traverse(o => {
    const matrix = o.matrixWorld.toArray()
    assert.ok(matrix.every(Number.isFinite),o.name)
    pose.push(matrix)
  })
  return pose
}

function vertices(a: Animal,name: string,visit: (p: Vector3) => void) {
  const q = v()
  let count = 0
  for (const m of layers(a)) for (const s of sections(m)) {
    if (s.name !== name) continue
    for (let i=s.start; i<s.end; i++) {
      visit(m.getVertexPosition(i,q).applyMatrix4(m.matrixWorld))
      count++
    }
  }
  assert.ok(count,`Missing ${name}`)
  return count
}
function nearest(a: Animal,name: string,p: Vector3) {
  let best = Infinity
  vertices(a,name,q => { best = Math.min(best,p.distanceTo(q)) })
  return best
}
function bounds(a: Animal,name: string) {
  const box = new Box3()
  vertices(a,name,p => box.expandByPoint(p))
  return box
}
function pupil(a: Animal, side: 'L'|'R', yaw: number, parent='head') {
  const origin = point(a,`eye${side}`)
  const axis = v(Math.sin(yaw)*(side==='L' ? 1 : -1),0,Math.cos(yaw)).transformDirection(joint(a,parent).matrixWorld)
  const ray = new Raycaster(origin.addScaledVector(axis,.4),axis.negate(),0,.408)
  const hit = ray.intersectObjects(layers(a),false)[0]
  assert.ok(hit?.face,`${a.root.name} pupil ${side}`)
  return sections(hit.object as Skin).find(row => hit.face!.a>=row.start && hit.face!.a<row.end)?.name
}

// Species-specific checks protect the high-cost parts that would disappear
// first if a procedural cut were replaced by a scaled stand-in.
const floor: Record<Species,number> = {
  nana:450_000, wolf:180_000, whelp:180_000, lion:220_000, tiger:180_000, bear:196_000,
  horse:164_000, crocodile:309_000, shark:42_000, turtle:54_000,
  never:163_000, swallow:132_000, gull:132_000, eagle:138_000, flamingo:152_000,
}

test('Barrie · all animal skins are finite, jointed, UV cut, batched and seekable', t => {
  const s = stage(t), report: string[] = []
  for (const kind of Object.keys(floor) as Species[]) {
    const a = animal(s,kind), parts = layers(a)
    assert.equal(a.root.parent,s.live)
    assert.equal(a.jaw,joint(a,'jaw'))
    assert.ok(parts.length>1 && parts.length<=15,`${kind}: ${parts.length} draws`)
    const skeleton = parts[0].skeleton
    assert.ok(skeleton.bones.length>=12 && skeleton.bones.length<256)
    assert.equal(new Set(skeleton.bones.map(b=>b.name)).size,skeleton.bones.length)
    const p = v()
    let triangles = 0, shared = 0
    for (const m of parts) {
      const {geometry:g,material:mat} = m
      assert.equal(m.skeleton,skeleton)
      assert.ok(m.castShadow && m.receiveShadow && mat instanceof MeshPhysicalMaterial,m.name)
      if (mat.clearcoat !== 1) {
        assert.ok(mat.map instanceof DataTexture && mat.normalMap instanceof DataTexture && mat.roughnessMap,m.name)
        assert.equal(mat.map.colorSpace,SRGBColorSpace)
        assert.equal(mat.normalMap.colorSpace,NoColorSpace)
        assert.ok(mat.map.generateMipmaps && mat.map.image.width>=512 && mat.map.anisotropy>=4)
      }
      const {position,normal,uv,color,skinWeight:w,skinIndex:b} = g.attributes
      const n = position.count
      assert.ok(n>0 && n<65535 && g.index?.array instanceof Uint16Array,m.name)
      assert.ok([normal,uv,color,w,b].every(x=>x.count===n))
      assert.ok(position.array.every(Number.isFinite))
      assert.ok(g.index.array.every(i => i<n))
      assert.ok(b.array.every(id => id<skeleton.bones.length))
      triangles += g.index.count/3
      for (let i=0; i<n; i++) {
        if (!(Math.abs(p.fromBufferAttribute(normal,i).lengthSq()-1)<.017)) assert.fail(`${m.name} normal ${i}`)
        const q = i*4
        if (w.array[q]+w.array[q+1]+w.array[q+2]+w.array[q+3]!==255) assert.fail(`${m.name} weights ${i}`)
        if (w.array[q] && w.array[q+1] && b.array[q]!==b.array[q+1]) shared++
      }
    }
    assert.ok(shared>200 && triangles>floor[kind],`${kind}: ${triangles}, ${shared} blended vertices`)
    report.push(`${kind} ${triangles}/${parts.length}`)
    // First sample is *not* a rest pose. Preserve the blocking and all the
    // sockets on a hold, a reverse seek and a direct seek into the action.
    a.root.position.set(-1.073,.19,3.16)
    a.root.rotation.y = 1.207
    const first = {phase:3.082, stride:-1.263, walk:.687, wings:.833, bite:.7, tail:.24, swim:.314,
      pitch:.047, turn:-.341, tear:.52, shake:.216, broken:.431, crouch:.27}
    pose(a,first)
    const held = snapshot(a)
    pose(a,first)
    assert.deepEqual(snapshot(a),held)
    pose(a,{phase:7.282, sleep:1, cover:1, paw:1, tick:0})
    assert.notDeepEqual(snapshot(a),held)
    pose(a,first)
    assert.deepEqual(snapshot(a),held)
    pose(a)
    assert.ok(a.root.position.equals(v(-1.073,.19,3.16)))
    assert.equal(a.root.rotation.y,1.207)
    assert.ok(a.root.worldToLocal(a.jaw.getWorldPosition(v())).z>0)
    let lowest = Infinity
    for (const m of parts) for (let i=0; i<m.geometry.attributes.position.count; i++) {
      m.getVertexPosition(i,p)
      if (!m.boundingSphere!.containsPoint(p)) assert.fail(`${m.name}: vertex ${i} escaped its culling sphere`)
      lowest = Math.min(lowest,p.y)
    }
    assert.ok(lowest>-.001 && lowest<.006,`${kind}: ground at ${lowest}`)
  }
  assert.equal(s.ticks.length,0)
  t.diagnostic(`Near triangles/draws: ${report.join(', ')}`)
})

test('Nana · fitted double coat, lids, red tear, bonnet, back, collar and real medicine scoop', t => {
  const s = stage(t), a = animal(s,'nana')
  pose(a)
  const strand = 'Ribs and shoulders · guard hairs'
  const shafts: number[] = []
  for (const m of layers(a)) for (const row of sections(m)) if (row.name===strand) {
    assert.ok(m.material.map instanceof DataTexture && m.material.map.image.height===1024)
    const p = m.geometry.attributes.position
    for (let i=row.start; i<row.end; i+=18) {
      const width = (j: number) => v().fromBufferAttribute(p,j).distanceTo(v().fromBufferAttribute(p,j+9))
      const base = width(i)
      assert.ok(base>.00008 && base<.00036 && width(i+8)<base*.076)
      shafts.push(base)
    }
  }
  assert.ok(shafts.length>2000 && Math.max(...shafts)>2.5*Math.min(...shafts))
  assert.equal(pupil(a,'L',.341),'Iris and cornea L')
  const crown = bounds(a,'Gathered cambric'), before = point(a,'collar')
  assert.ok(crown.max.y>1.04 && crown.max.y<1.07 && crown.min.y<.91)
  assert.ok(nearest(a,'Chain D, tongue and buckle',before)<.0067)
  assert.ok(point(a,'back').distanceTo(v(0,.751,0))<.001)
  assert.ok(nearest(a,'Ribs and shoulders · locks',point(a,'back'))<.041)
  assert.ok(point(a,'jaw').distanceTo(v(0,.75,.729))<.001)
  assert.ok(nearest(a,'Gums, tongue and palate',point(a,'jaw'))<.004)
  assert.ok(bounds(a,'The great red tear').getSize(v()).y<.0001)
  const ear = joint(a,'earTipR').quaternion.clone()
  pose(a,{shake:1})
  assert.ok(joint(a,'earTipR').quaternion.angleTo(ear)>.083)
  assert.ok(joint(a,'jowlL').rotation.y<-.13 && joint(a,'mandible').rotation.x===0)
  const ties = ['ribbonL','ribbonR'].map(name => joint(a,name).rotation.z)
  assert.ok(ties[0]>.12 && ties[1]>.21 && ties[1]-ties[0]>.095)
  pose(a,{phase:.34,tear:1,turn:1.01,pitch:-.223})
  assert.ok(bounds(a,'The great red tear').getSize(v()).y>.019)
  assert.ok(point(a,'jaw').x>.14)
  assert.ok(point(a,'collar').distanceTo(before)>.021)
  pose(a,{sleep:1})
  assert.equal(pupil(a,'L',.341),'Lids L')
  assert.ok(bounds(a,'Gathered cambric').max.y<.82)
  pose(a,{rear:1})
  assert.ok(point(a,'collar').distanceTo(before)>.54)
  assert.ok(nearest(a,'Chain D, tongue and buckle',point(a,'collar'))<.0067)
  // Friday's actual posture and placement, the syrup surface and the
  // tongue (not the mandible socket) on each side of a stroke.
  a.root.position.set(-2.31,0,2.74)
  a.root.rotation.y = .943
  pose(a,{lap:1,pitch:.143})
  const scoop = point(a,'tongueTip')
  assert.ok(scoop.distanceTo(v(-1.69,.03,3.19))<.006)
  assert.ok(nearest(a,'Gums, tongue and palate',scoop)<.001)
  assert.ok(scoop.y<.0301 && scoop.y>.023)
  pose(a,{phase:Math.PI/17.4,lap:1,pitch:.143})
  assert.ok(point(a,'tongueTip').y>.062)
  assert.ok(point(a,'tongueTip').distanceTo(scoop)>.058)
})

test('Nana · loaded feet plant, a paw reaches the lap and both arms rise at No. 27', t => {
  const a = animal(stage(t),'nana')
  pose(a,{walk:1,stride:.09})
  const floor = point(a,'pawL'), back = point(a,'back')
  a.root.position.z = .74*.123
  pose(a,{walk:1,stride:.213})
  assert.ok(floor.distanceTo(point(a,'pawL'))<1e-6)
  assert.ok(point(a,'pawR').y>.06 && back.distanceTo(point(a,'back'))>.08)
  a.root.position.z = 0
  pose(a,{paw:1})
  assert.ok(point(a,'pawL').distanceTo(v(.177,.555,.704))<.003)
  assert.ok(nearest(a,'Elastic pads',point(a,'pawL'))<.009)
  assert.equal(point(a,'pawR').y,0)
  pose(a,{rear:1,turn:.48,pitch:-.42,shake:.3,bite:.65,phase:1.23})
  for (const k of ['L','R']) {
    const high = point(a,`paw${k}`)
    assert.ok(high.y>1.244 && nearest(a,'Elastic pads',high)<.009)
    assert.ok(point(a,`hindPaw${k}`).y<.001)
  }
  pose(a)
  assert.ok(bounds(a,'Elastic pads').min.y===0)
})

test('The procession · a shared wolf skin never shares gestures, LOD, the jaw or a skeleton texture', () => {
  const s = new Stage({ ...settings[4][2], load: async () => { throw new Error('No set') } })
  const a = animal(s,'wolf'), b = animal(s,'wolf')
  const first = layers(a), second = layers(b)
  assert.ok(first.every((m,i) => m.geometry===second[i].geometry && m.skeleton!==second[i].skeleton))
  pose(a,{tail:1,bite:.83,phase:1.4})
  pose(b,{tail:0,bite:0,phase:1.4})
  assert.ok(point(a,'tailTip').y-point(b,'tailTip').y>.37)
  assert.ok(point(a,'jaw').y<point(b,'jaw').y-.03)
  const cub = animal(s,'whelp')
  pose(cub,{phase:1.22,rear:1,tail:.96})
  const offered = point(cub,'pawL')
  assert.ok(offered.y>.59 && offered.x<.1 && offered.z<.17)
  assert.ok(nearest(cub,'Elastic pads',offered)<.006)
  const held = snapshot(b)
  const lod = joint(a,'Loose fibres')
  assert.ok(lod instanceof LOD)
  const camera = new PerspectiveCamera()
  camera.position.z=11
  camera.updateMatrixWorld(true)
  lod.update(camera)
  assert.ok(!lod.levels[0].object.visible)
  pose(a,{phase:.4,walk:1,stride:.13})
  assert.deepEqual(snapshot(b),held)
  camera.position.z=2
  camera.updateMatrixWorld(true)
  lod.update(camera)
  assert.ok(lod.levels[0].object.visible)
  const skeleton = first[0].skeleton.computeBoneTexture()
  const image = first.find(m=>m.material.map)!.material.map!
  let freed = 0
  image.addEventListener('dispose',()=>freed++)
  skeleton.boneTexture!.addEventListener('dispose',()=>freed++)
  first[0].geometry.addEventListener('dispose',()=>freed++)
  s.dispose()
  assert.equal(freed,3)
})

test('A gigantic crocodile · interleaved teeth, skin-bound shields, clock, striding and swimming', t => {
  const a = animal(stage(t),'crocodile')
  pose(a,{tick:0,tail:0})
  const teeth = 'Sixty-six teeth', body = 'Continuous belly, nape and tail'
  assert.equal(vertices(a,teeth,()=>{}),66*14*13)
  assert.ok(bounds(a,'Osteoderms').max.y>bounds(a,body).max.y+.027)
  assert.ok(point(a,'nose').z-point(a,'tailTip').z>6.27)
  assert.ok(point(a,'jaw').distanceTo(v(0,.52,2.34))<.001)
  const closed = bounds(a,teeth), still = point(a,'nose')
  pose(a,{tick:1})
  assert.ok(point(a,'nose').distanceTo(still)>.015)
  assert.ok(joint(a,'barrel').rotation.z>.03)
  pose(a,{tick:0,phase:1.5,walk:1,stride:.547})
  assert.ok(joint(a,'barrel').rotation.z===0 && Math.abs(joint(a,'stride roll').rotation.z)>.04)
  pose(a,{tick:0,phase:1.5})
  assert.ok(point(a,'nose').distanceTo(still)<.0001)
  pose(a,{tick:0,bite:1})
  const open = bounds(a,teeth)
  assert.ok(open.max.y-closed.max.y>.49 && closed.min.y-open.min.y>.27)
  assert.ok(open.max.y-open.min.y>.904)
  pose(a,{walk:1,stride:.087})
  const left = point(a,'sole foreL')
  a.root.position.z = .131*1.19
  pose(a,{walk:1,stride:.218})
  assert.ok(left.distanceTo(point(a,'sole foreL'))<1e-6)
  a.root.position.z=0
  pose(a,{swim:1,phase:0})
  const caudal = point(a,'tailTip')
  assert.ok(point(a,'sole foreL').y>.125)
  assert.ok(point(a,'eyeL').y>.59 && point(a,'jaw').y<.59)
  pose(a,{swim:1,phase:.831})
  assert.ok(caudal.distanceTo(point(a,'tailTip'))>1.12)
  assert.ok(nearest(a,body,point(a,'tailTip'))<.009)
  pose(a,{bite:1,tick:0})
  assert.ok(bounds(a,teeth).equals(open))
})

test('The Never bird · brooding, rowing the nest, addressing Peter and seeing between the feathers', t => {
  const a = animal(stage(t),'never')
  pose(a,{crouch:1})
  const seated = point(a,'jaw'), folded = point(a,'wingTipL')
  assert.ok(seated.y>.214 && seated.y<.27 && folded.x<.162)
  pose(a,{crouch:1,bite:1})
  assert.ok(point(a,'jaw').y<seated.y-.017)
  pose(a,{crouch:1,swim:1,wings:1,phase:.71})
  assert.ok(point(a,'wingTipL').y<-.12)
  pose(a,{crouch:1,swim:1,wings:1,phase:.28})
  assert.ok(point(a,'wingTipL').y>.04)
  pose(a,{wings:1,phase:.09})
  assert.ok(point(a,'wingTipL').distanceTo(point(a,'wingTipR'))>.82)
  const flight = {wings:1,pitch:.64}
  pose(a,flight)
  assert.equal(pupil(a,'R',.8),'Iris and cornea R')
  pose(a,{...flight,cover:1})
  for (const k of ['L','R'] as const) assert.match(pupil(a,k,.8)!,/coverts|flight feathers/)
  const screen = snapshot(a)
  pose(a,{...flight,cover:.42})
  assert.equal(pupil(a,'R',.8),'Iris and cornea R')
  assert.match(pupil(a,'L',.8)!,/coverts|flight feathers/)
  pose(a,{...flight,cover:1})
  assert.deepEqual(snapshot(a),screen)
})

test('From the cab to the beach · bit rings, caudal contact, burying flippers and the broken leg', t => {
  const s = stage(t)
  const cab = animal(s,'horse')
  pose(cab,{walk:1,stride:.114,turn:-.22,pitch:.236})
  for (const side of [-1,1]) {
    const ring = cab.jaw.localToWorld(v(.108*side,.039,0))
    assert.ok(nearest(cab,'Bit rings and rosettes',ring)<.009)
  }
  const plant = point(cab,'sole foreL')
  cab.root.position.z=.11*1.87
  pose(cab,{walk:1,stride:.224})
  assert.ok(plant.distanceTo(point(cab,'sole foreL'))<1e-6)
  const shark = animal(s,'shark')
  const tips = [0,.59].map(phase => {
    pose(shark,{phase,swim:1,tail:.9})
    const tip = point(shark,'tailTip')
    assert.ok(nearest(shark,'Asymmetric caudal lobes',tip)<.0003)
    assert.ok(tip.y>bounds(shark,'Falcate dorsal fins').max.y+.371)
    return tip
  })
  assert.ok(tips[0].distanceTo(tips[1])>.21)
  const turtle = animal(s,'turtle')
  pose(turtle,{walk:.63,crouch:1,stride:0})
  const scoop = point(turtle,'paddle hindL')
  pose(turtle,{walk:.63,crouch:1,stride:.5})
  assert.ok(point(turtle,'paddle hindL').distanceTo(scoop)>.19)
  const flamingo = animal(s,'flamingo')
  pose(flamingo,{broken:1,wings:.52})
  assert.ok(point(flamingo,'soleR').y>.54 && Math.abs(point(flamingo,'soleL').y)<.001)
  pose(flamingo,{wings:1})
  assert.ok(point(flamingo,'jaw').z>1.13 && point(flamingo,'soleR').z<-.69)
})
