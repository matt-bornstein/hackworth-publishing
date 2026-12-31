import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  Box3, DataTexture, LOD, Mesh, MeshPhysicalMaterial, NoColorSpace, PerspectiveCamera, Raycaster,
  SkinnedMesh, SRGBColorSpace, Vector3, type BufferGeometry, type Object3D,
} from 'three'
import { looseJacket, looseShoe, rabbit, type Bunny, type Coat, type Rabbit } from '../src/cast/peter-rabbit/rabbits'
import { settings } from '../src/volumes/peter-rabbit/story'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

type Skin = SkinnedMesh<BufferGeometry,MeshPhysicalMaterial>
type Section = {name: string; start: number; end: number}
const sections = (m: Mesh) => m.geometry.userData.sections as Section[]
const v = (x=0,y=0,z=0) => new Vector3(x,y,z)
const at = (o: Object3D) => o.getWorldPosition(v())

function stage(t: TestContext) {
  localStage(t)
  const s = new Stage({...settings[0][0], async load() { throw new Error('Family rehearsal only') }})
  t.after(() => s.dispose())
  return s
}

function layer(a: Rabbit, name: string) {
  const m = a.root.getObjectByName(name)
  assert.ok(m instanceof SkinnedMesh,`${a.root.name}: ${name}`)
  return m as Skin
}

/** Use the actual visible triangles, including the fine work. Box3 on the
 * group would include the unworn garments and previously cached bounds. */
function measure(root: Object3D, section?: string, mark=v()) {
  const p = v(), box = new Box3()
  let n = 0, gap = Infinity
  root.traverseVisible(m => {
    if (!(m instanceof Mesh)) return
    for (const {name,start,end} of sections(m)) {
      if (section && section!==name) continue
      for (let i=start; i<end; i++) {
        m.getVertexPosition(i,p).applyMatrix4(m.matrixWorld)
        box.expandByPoint(p)
        gap = Math.min(gap,mark.distanceTo(p))
        n++
      }
    }
  })
  assert.ok(n,`${root.name}: ${section}`)
  return {box,n,gap}
}

function snapshot(a: Rabbit) {
  const values: number[] = []
  a.root.traverse(node => {
    values.push(...node.matrixWorld.elements,Number(node.visible))
    if (node instanceof Mesh) values.push(...node.material.color.toArray(),node.material.roughness)
  })
  assert.ok(values.every(Number.isFinite))
  return values
}

function checkStreams(m: Skin) {
  const {geometry:g,material:mat} = m
  assert.ok(m.castShadow && m.receiveShadow && mat instanceof MeshPhysicalMaterial && mat.vertexColors)
  if (m.name!=='Eyes') {
    assert.ok(mat.map instanceof DataTexture && mat.normalMap instanceof DataTexture)
    assert.ok(mat.roughnessMap instanceof DataTexture && mat.map.generateMipmaps)
    assert.ok(mat.map.image.width>=512 && mat.map.anisotropy>=4)
    assert.equal(mat.map.colorSpace,SRGBColorSpace)
    assert.equal(mat.normalMap.colorSpace,NoColorSpace)
    assert.equal(mat.roughnessMap.colorSpace,NoColorSpace)
  }
  const {position, normal, uv, color, skinIndex:b, skinWeight:w} = g.attributes
  const n = position.count, p = v()
  assert.ok(n<65535 && g.index?.array instanceof Uint16Array && g.index.array.every(j => j<n))
  assert.ok([normal,uv,color,b,w].every(stream => stream.count===n))
  assert.ok(position.array.every(Number.isFinite) && b.array.every(j => j<m.skeleton.bones.length))
  let shared = 0
  for (let i=0; i<n; i++) {
    if (!(Math.abs(p.fromBufferAttribute(normal,i).lengthSq()-1)<.017)) assert.fail(`${m.name}: normal ${i}`)
    const j = i*4
    if (w.array[j]+w.array[j+1]+w.array[j+2]+w.array[j+3]!==255) assert.fail(`${m.name}: weights ${i}`)
    if (b.array[j]!==b.array[j+1] && w.array[j] && w.array[j+1]) shared++
  }
  return shared
}

// Cut horizontal sections of the unscaled bind geometry. Neither ears nor
// hair nor anything sewn onto the actors can distinguish these silhouettes.
function contours(a: Rabbit, skull: boolean) {
  const m = layer(a,skull ? 'Face' : 'Pelt')
  const {start,end} = sections(m).find(row => row.name ===
    (skull ? 'Vault, bridge and cheeks' : 'Haunches, saddle and bib'))!
  const pos = m.geometry.attributes.position, ids = m.geometry.index!.array
  const heights = Array.from({length:10},(_,i) => skull ? .775+.02*i : .178+.059*i)
  const rows = heights.map(() => [0,0,0])
  for (let i=0; i<ids.length; i++) {
    const j = ids[i], k = ids[i+(i%3===2 ? -2 : 1)]
    if (j<start || j>=end || pos.getY(k)<=pos.getY(j)) continue
    heights.forEach((h,n) => {
      const f = (h-pos.getY(j))/(pos.getY(k)-pos.getY(j))
      if (f<0 || f>1) return
      const p = v().fromBufferAttribute(pos,j).lerp(v().fromBufferAttribute(pos,k),f)
      rows[n][0] = Math.max(rows[n][0],p.x)
      rows[n][1] = Math.max(rows[n][1],p.z)
      rows[n][2] = Math.min(rows[n][2],p.z)
    })
  }
  assert.ok(rows.every(([x,z,b]) => x>0 && z>0 && b<0))
  return rows.flat()
}

function eye(a: Rabbit, side: 'L' | 'R') {
  const axis = v(side==='L' ? .705 : -.705,.209,.678).transformDirection(a.head.matrixWorld)
  const start = at(a.root.getObjectByName(`eye${side}`)!).addScaledVector(axis,.21)
  const hit = new Raycaster(start,axis.negate(),0,.21).intersectObjects([layer(a,'Face'),layer(a,'Eyes')],false)[0]
  assert.ok(hit?.face,`${a.root.name}: eye ${side}`)
  return sections(hit.object as Mesh).find(row => hit.face!.a>=row.start && hit.face!.a<row.end)?.name
}

test('Potter · five distinct family studies, batched fitted skins, blinking eyes and reversible coats', t => {
  const s = stage(t), report: string[] = []
  const heights: [Bunny,Coat,number][] = [
    ['Peter','blue',1.25], ['Flopsy','red',1.2], ['Mopsy','red',1.14],
    ['Cotton-tail','red',1.13], ['Mrs. Rabbit','outing',1.82],
  ]
  const shapes = [new Map<string,number[]>(),new Map<string,number[]>()]
  for (const [id,coat,height] of heights) {
    const a = rabbit(s,id)
    assert.equal(a.root.parent,s.live)
    assert.equal(a.root.name,id)
    const skeleton = layer(a,'Face').skeleton
    assert.ok(skeleton.bones.length>=50 && skeleton.bones.length<256)
    assert.equal(new Set(skeleton.bones.map(b => b.name)).size,skeleton.bones.length)
    // Direct entry in motion, a hold, a different look, then the same cue.
    const cue = {phase:2.819,coat,shoes:3,steps:-.61,hop:.73,lean:.46,turn:-.36,pitch:.25,cry:.3,chew:.74,wet:.63}
    a.pose(cue)
    const actual = snapshot(a)
    a.pose(cue)
    assert.deepEqual(snapshot(a),actual)
    a.pose({phase:108,coat:id==='Mrs. Rabbit' ? 'apron' : 'bare',blink:1})
    assert.notDeepEqual(snapshot(a),actual)
    if (id==='Mrs. Rabbit') assert.ok(layer(a,'House dress').visible && !layer(a,'Outing').visible)
    if (coat==='red') assert.equal(layer(a,'Red cloak').visible,false)
    a.pose(cue)
    assert.deepEqual(snapshot(a),actual)
    a.pose({phase:0,coat,shoes:3,blink:0})
    let triangles=0, draws=0, shared=0
    a.root.traverse(o => {
      if (!(o instanceof SkinnedMesh)) return
      assert.equal(o.skeleton,skeleton)
      shared += checkStreams(o as Skin)
      if (o.visible) { triangles += o.geometry.index!.count/3; draws++ }
    })
    assert.ok(triangles>340000 && shared>5000 && draws<=14,`${id}: ${triangles}, ${shared}, ${draws}`)
    const {box} = measure(a.root)
    assert.ok(Math.abs(box.max.y-height)<.041 && Math.abs(box.min.y)<.0001,`${id}: ${box.min.y} to ${box.max.y}`)
    if (id==='Peter') assert.ok(Math.abs(at(a.root.getObjectByName('eyeL')!).y-.88)<.012)
    if (id==='Mrs. Rabbit') {
      assert.ok(!layer(a,'House dress').visible && layer(a,'Outing').visible)
      for (const coat of ['apron','outing'] as const) for (const lean of [0,.5,1]) {
        a.pose({phase:3,coat,lean,hop:.31,steps:.16})
        const dress = layer(a,coat==='apron' ? 'House dress' : 'Outing')
        const ray = new Raycaster(at(a.tail).add(v(0,0,-.4)),v(0,0,1),0,.4)
        const hit = ray.intersectObjects([dress,layer(a,'Pelt'),layer(a,'Tufts')],false)[0]
        assert.equal(hit?.object.name,dress.name,`tail through ${dress.name} at ${lean}`)
      }
    }
    if (coat==='red') assert.ok(layer(a,'Red cloak').visible)
    for (const which of [0,1]) shapes[which].set(id,contours(a,!which))
    for (const blink of [0,1]) {
      a.pose({phase:1.31,coat,blink,turn:.37,pitch:-.18})
      for (const side of ['L','R'] as const)
        assert.equal(eye(a,side),`${blink ? 'Almond lids' : 'Chestnut iris'} ${side}`)
    }
    report.push(`${id} ${triangles}/${draws}`)
  }
  shapes.forEach((cuts,i) => {
    let closest = Infinity
    for (const [a,x] of cuts) for (const [b,y] of cuts) if (a<b) {
      const rms = 1000*Math.sqrt(x.reduce((sum,v,k) => sum+(v-y[k])**2,0)/x.length)
      assert.ok(rms>=(i ? 4 : 2),`${a}/${b}: ${rms} mm`)
      closest = Math.min(closest,rms)
    }
    t.diagnostic(`Closest unscaled ${i ? 'torso' : 'skull'}: ${closest.toFixed(2)} mm RMS`)
  })
  assert.equal(s.ticks.length,0)
  t.diagnostic(`Near triangles/draws: ${report.join(', ')}`)
})

test('Potter · at the warning both the fingers and the brass stud meet the moving buttonhole', t => {
  const s = stage(t), boy = rabbit(s,'Peter'), mother = rabbit(s,'Mrs. Rabbit')
  s.live.position.set(1.57,.14,-2.7)
  s.live.rotation.y = -.413
  mother.root.position.z = .831
  mother.root.rotation.y = Math.PI
  let first: Vector3 | undefined
  for (const fasten of [0,.5,1,.5,0]) {
    boy.pose({phase:5.96,coat:'blue',fasten,shoes:3})
    const stud = at(boy.button)
    if (!first) first = stud
    if (fasten===0) assert.ok(stud.distanceTo(first)<1e-6)
    else assert.ok(stud.distanceTo(first)>.041)
    assert.ok(measure(boy.root,'Gilt shank and face 1',stud).gap<.00001)
    const slit = measure(boy.root,'Hand-worked buttonholes',stud).gap
    assert.ok(fasten===1 ? slit<.013 : slit>.064)
    mother.pose({phase:5.96,coat:'apron',lean:.94,gripL:mother.root.worldToLocal(stud.clone()).toArray()})
    assert.ok(stud.distanceTo(at(mother.left))<1e-6)
    assert.ok(measure(mother.root,'Fingers and dewclaw L',stud).gap<.005)
  }
})

test('Potter · the hazel crosspiece fits through the open sleeves; the lost shoes really are empty', t => {
  const s = stage(t), coat = looseJacket(s.live)
  coat.position.set(1,.81,.19)
  coat.rotation.z = -.47
  coat.updateMatrixWorld(true)
  const button = at(coat.getObjectByName('button')!)
  assert.ok(measure(coat,'Gilt shank and face 1',button).gap<.00001)
  assert.ok(measure(coat).box.getSize(v()).x>.64)
  assert.equal(coat.children.some(o => o instanceof SkinnedMesh),false)
  const ray = (start: Vector3, dir: Vector3) => new Raycaster(coat.localToWorld(start),
    dir.transformDirection(coat.matrixWorld),0,1.16).intersectObject(coat)
  for (let i=0; i<16; i++) {
    const a = Math.PI*i/8
    assert.equal(ray(v(-.58,-.112+.026*Math.sin(a),.026*Math.cos(a)),v(1)).length,0)
  }
  for (const k of [1,-1] as const) {
    for (const up of [1,-1]) {
      const hit = ray(v(k*.383,-.112,0),v(0,up))[0]
      assert.ok(hit && hit.distance>.026 && hit.distance<.07)
    }
    const empty = looseShoe(s.live,k)
    empty.updateMatrixWorld(true)
    const down = (z: number) => new Raycaster(v(0,.17,z),v(0,-1,0)).intersectObject(empty)[0].point.y
    assert.ok(Math.abs(down(-.024)-.013)<.0001 && down(.076)>.045)
  }
})

test('Potter · the departing shoes match their soles; walking and four-foot bounds plant by distance', t => {
  const s = stage(t), a = rabbit(s,'Peter')
  for (const [steps,crouch,foot] of [[.07,0,a.footL],[.04,1,a.footR],[.55,1,a.left]] as const) {
    const take = (cycle: number) => {
      a.root.position.z = a.stride*cycle
      a.pose({phase:2+cycle,coat:'blue',shoes:crouch ? 0 : 3,steps:cycle,hop:1,crouch})
      return at(foot)
    }
    const plant = take(steps)
    assert.ok(plant.distanceTo(take(steps+.105))<1e-6)
    assert.ok(take(steps+.6).y>plant.y+.08)
  }
  a.root.position.set(-.38,0,.817)
  a.root.rotation.y = -.956
  a.pose({phase:7,coat:'blue',hop:1,steps:.638,shoes:3})
  for (const [k,sole,name] of [[1,a.footL,'Shoe L'],[-1,a.footR,'Shoe R']] as const) {
    const empty = looseShoe(s.live,k), shoe = empty.getObjectByName(name)
    assert.ok(shoe instanceof Mesh && !(shoe instanceof SkinnedMesh))
    const worn = layer(a,name)
    empty.position.copy(at(sole))
    sole.getWorldQuaternion(empty.quaternion)
    empty.updateMatrixWorld(true)
    assert.equal(worn.geometry.attributes.position.count,shoe.geometry.attributes.position.count)
    for (let i=0; i<worn.geometry.attributes.position.count; i+=19) {
      const p = worn.getVertexPosition(i,v()).applyMatrix4(worn.matrixWorld)
      const q = shoe.getVertexPosition(i,v()).applyMatrix4(shoe.matrixWorld)
      assert.ok(p.distanceTo(q)<.000001)
    }
  }
  for (const shoes of [3,1,0,2,3]) {
    a.pose({phase:7,coat:'blue',shoes})
    assert.equal(layer(a,'Shoe L').visible,!!(shoes&1))
    assert.equal(layer(a,'Shoe R').visible,!!(shoes&2))
  }
})

test('Potter · ear cups, nibbling, tears, the watering can and both slides beneath the gate', t => {
  const s = stage(t), a = rabbit(s,'Peter')
  a.pose({phase:0,coat:'blue',shoes:3})
  const bite = at(a.mouth), neck = at(a.head), dry = layer(a,'Face').material.roughness
  const ear = measure(a.root,'Cupped pinna L').box
  assert.ok(ear.max.y-neck.y>.37 && ear.getSize(v()).z>.048)
  assert.ok(measure(a.root,'Rose nose and cleft',at(a.nose)).gap<.00001)
  assert.ok(measure(a.root,'Whisker roots and pen lines L').box.getSize(v()).x>.17)
  assert.ok(measure(a.root,'tearL').box.getSize(v()).y<.00006)
  a.pose({phase:0,coat:'blue',chew:1,liftL:1,reachR:1})
  assert.ok(measure(a.root,'Rose nose and cleft',at(a.nose)).gap<.00001)
  assert.ok(at(a.mouth).y<bite.y-.006)
  assert.ok(at(a.mouth).distanceTo(at(a.left))<.058 && at(a.right).z>.39)
  assert.ok(measure(a.root,'Lips, incisors and tongue',at(a.mouth)).gap<.009)
  a.pose({phase:.25,coat:'bare',cry:1,wet:1})
  assert.ok(!layer(a,'Blue jacket').visible && !layer(a,'Brass buttons').visible)
  assert.ok(layer(a,'Face').material.roughness<dry-.2)
  assert.ok(measure(a.root,'tearL').box.getSize(v()).y>.028)
  assert.ok(measure(a.root,'chin bead R').box.getSize(v()).y>.009)
  a.root.rotation.z = Math.PI-.19
  a.pose({phase:.25,coat:'blue',turn:.78,cry:1,blink:.43,ears:1})
  for (const name of ['tearL','tearR']) {
    const root = at(a.root.getObjectByName(name)!)
    const {box} = measure(a.root,name)
    assert.ok(box.min.y<root.y-.028 && Math.abs(root.y-box.max.y)<.001,`inverted ${name}`)
  }
  a.root.rotation.z = 0
  const heights: number[] = []
  for (const coat of ['bare','blue'] as const) for (const t of [0,.39,.72,1]) {
    a.pose({phase:t*23,coat,shoes:coat==='blue' ? 3 : 0,flat:1,hop:t,crouch:t,
      pitch:t-.5,turn:.63-t,steps:t,wet:t,cry:t,chew:t})
    const {box} = measure(a.root)
    assert.ok(Math.abs(box.min.y)<.0001 && box.max.y<.38,`${coat} ${t}: ${box.min.y}..${box.max.y}`)
    assert.ok(box.max.z-box.min.z>1 && at(a.mouth).z>.48)
    assert.ok(measure(a.root,'Cupped pinna L').box.min.z<at(a.head).z-.23)
    heights.push(box.max.y)
  }
  t.diagnostic(`Full slide: ${Math.min(...heights).toFixed(3)}–${Math.max(...heights).toFixed(3)} m high`)
})

test('Potter · near hairs drop away without moving the grips or soaking a second rabbit', t => {
  localStage(t)
  const s = new Stage({...settings[0][0],async load() { throw new Error('Family rehearsal only') }})
  const boy = rabbit(s,'Peter'), girl = rabbit(s,'Flopsy')
  girl.pose({phase:.5,coat:'red'})
  const dry = snapshot(girl)
  boy.pose({phase:9.2,coat:'bare',wet:1,gripR:[-.037,.612,.26]})
  assert.deepEqual(snapshot(girl),dry)
  const face = layer(boy,'Face'), map = face.material.map!
  assert.notEqual(face.material,layer(girl,'Face').material)
  assert.equal(map,layer(girl,'Face').material.map)
  const grip = at(boy.right)
  const lod = boy.root.getObjectByName('Loose guard hairs'), camera = new PerspectiveCamera()
  assert.ok(lod instanceof LOD)
  for (const distance of [10,2]) {
    camera.position.z = distance
    camera.updateMatrixWorld(true)
    lod.update(camera)
    assert.equal(lod.levels[0].object.visible,distance<7)
    assert.ok(at(boy.right).equals(grip))
  }
  const texture = face.skeleton.computeBoneTexture().boneTexture!
  let disposed = 0
  for (const resource of [texture,map,face.geometry]) resource.addEventListener('dispose',() => disposed++)
  s.dispose()
  assert.equal(disposed,3)
})
