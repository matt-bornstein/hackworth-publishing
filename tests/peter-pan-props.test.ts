import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import {
  Box3, DataTexture, Group, Mesh, MeshPhysicalMaterial, PointLight, Raycaster, ShaderMaterial,
  SpotLight, Vector3, type Object3D, type Vector3Tuple,
} from 'three'
import { prop, type Prop } from '../src/volumes/peter-pan/props'
import { settings } from '../src/volumes/peter-pan/story'
import { surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const world = (o: Object3D) => o.getWorldPosition(new Vector3())
const bounds = (o: Object3D) => new Box3().setFromObject(o,true)
const close = (a: number,b: number,tolerance = 1e-6) =>
  assert.ok(Math.abs(a-b)<tolerance,`${a} ≠ ${b} within ${tolerance}`)
function part(o: Object3D,name: string) {
  const p = o.getObjectByName(name)
  assert.ok(p,`${o.name} missing ${name}`)
  return p
}
function mesh(o: Object3D,name: string) {
  const piece = part(o,name)
  assert.ok(piece instanceof Mesh)
  return piece
}
function studio(t: TestContext) {
  localStage(t)
  const s = new Stage({ ...settings[0][0],async load() { throw Error('prop workshop only') } })
  t.after(() => s.dispose())
  return s
}
function hit(root: Object3D, from: Vector3Tuple, direction: Vector3Tuple = [0,0,-1], far = 1, solid = false) {
  const meshes: Mesh[] = []
  root.updateWorldMatrix(true,true)
  root.traverseVisible(o => {
    if (o instanceof Mesh && (!solid || !o.material.transparent)) meshes.push(o)
  })
  const ray = new Raycaster(new Vector3(...from),new Vector3(...direction).normalize(),.00001,far)
  return ray.intersectObjects(meshes,false)[0]?.point
}

test('V–VI: the cord, arrow slot and brass button meet on the actual moving surfaces',t => {
  const s = studio(t), bow = prop(s,'bow'), spare = prop(s,'bow')
  const arrow = prop(s,'arrow'), button = prop(s,'acorn')
  const limbs = mesh(bow,'Bow · bending heartwood and horn tips')
  const other = mesh(spare,limbs.name)
  assert.equal(limbs.geometry,other.geometry)
  assert.notEqual(limbs.morphTargetInfluences,other.morphTargetInfluences)
  const slot = part(arrow,'nock'), nock = part(bow,'nock')
  assert.equal(hit(arrow,[0,-.27,.011]),undefined,'slot filled in')
  assert.ok(hit(arrow,[.003,-.27,.011]))
  bow.position.set(.29,1.27,-.16)
  bow.rotation.set(.74,1.13,-.26,'YXZ')
  bow.add(arrow)
  arrow.rotation.x = Math.PI/2
  for (const u of [1,.067,.42,0,1]) {
    bow.userData.draw(u)
    arrow.position.copy(nock.position)
    arrow.position.z += .27
    close(nock.position.z,-.14-.315*u)
    close(world(slot).distanceTo(world(nock)),0)
    const tip = world(part(arrow,'tip'))
    const rest = world(part(bow,'rest'))
    close(tip.distanceTo(rest)+rest.distanceTo(world(nock)),.61)
    close(limbs.morphTargetInfluences![0],u)
    close(other.morphTargetInfluences![0],0)
    const string = mesh(bow,'Bow · twisted cord and serving')
    const edge = string.getVertexPosition(0,new Vector3())
    close(edge.distanceTo(nock.position),.001,.00016)
  }
  const chain = part(button,'chain')
  assert.equal(chain.visible,false)
  const face = part(button,'face')
  close(hit(button,[0,0,.05])!.z,face.position.z)
  chain.visible = true
  assert.ok(bounds(chain).min.z<-.118 && bounds(chain).max.y>.134)
  s.live.add(arrow)
  arrow.rotation.x = -Math.PI/2
  arrow.position.copy(face.position)
  arrow.position.z += .34
  close(bounds(arrow).min.z,face.position.z)
  button.add(arrow)
  button.position.set(-1.07,.216,.62)
  button.rotation.set(-1.16,.76,.28)
  close(world(part(arrow,'tip')).distanceTo(world(face)),0)
  close(button.worldToLocal(world(part(button,'nape'))).distanceTo(new Vector3(0,.134,-.12)),0)
  assert.equal(part(prop(s,'acorn'),'chain').visible,false)
})

test('Peter and Hook have different reach, ground fullers and real openings through the guard',t => {
  const s = studio(t)
  for (const [kind,reach,pommel] of [
    ['sword',.60,-.086],['dagger',.29,-.075],['cutlass',.76,-.098],['rapier',.96,-.115],
  ] as const) {
    const blade = prop(s,kind)
    close(bounds(blade).max.y,reach)
    close(bounds(blade).min.y,pommel)
    close(world(part(blade,'tip')).distanceTo(new Vector3(0,reach,0)),0)
    const grip = hit(blade,[0,0,.04])!
    assert.ok(grip.z>.008 && grip.z<.017)
    if (kind==='rapier') {
      const a = Math.PI/36
      assert.ok(hit(blade,[0,.14,.048],[0,-1,0],.09))
      assert.equal(hit(blade,[.048*Math.sin(a),.14,.048*Math.cos(a)],[0,-1,0],.09),undefined)
    }
    if (kind==='sword') {
      const flute = hit(blade,[0,.2,.03])!, flat = hit(blade,[.004,.2,.03])!
      const edge = hit(blade,[.014,.2,.03])!
      assert.ok(flat.z>flute.z+.0004 && flat.z>edge.z+.0015)
    }
    if (kind==='cutlass') {
      assert.ok(hit(blade,[-.04,.41,.03]))
      assert.equal(hit(blade,[0,.41,.03]),undefined)
    }
  }
  const pistol = prop(s,'pistol'), muzzle = part(pistol,'muzzle')
  close(hit(pistol,[.012,.072,.38])!.z,muzzle.position.z)
  assert.ok(hit(pistol,[0,.072,.38])!.z<muzzle.position.z-.03)
  for (const name of ['hammer','trigger']) {
    const hinge = part(pistol,name), initial = bounds(hinge)
    hinge.rotation.x = .45
    assert.ok(!bounds(hinge).equals(initial))
    hinge.rotation.x = 0
    assert.ok(bounds(hinge).equals(initial))
  }
})

test('instruments have bores, cut stops, and open lace between the loose leaf’s veins',t => {
  const s = studio(t), pan = prop(s,'pipes'), whistle = prop(s,'flute')
  const leaf = prop(s,'leaf')
  close(world(part(pan,'mouth')).y,.08)
  let previous = -.122
  for (let i=-4; i<=4; i++) {
    const x = i*.016
    const floor = hit(pan,[x+.0008,.1,0],[0,-1,0])!.y
    assert.ok(floor>previous && floor<-.005)
    previous = floor
    close(hit(pan,[x+.0068,.1,0],[0,-1,0])!.y,.08)
  }
  for (const y of [-.087,-.065,-.041,-.012,.011,.033,.069])
    close(hit(whistle,[0,y,.04])!.z,-.00625,.00002)
  close(hit(whistle,[0,-.017,.04])!.z,.0106)
  assert.ok(hit(leaf,[0,.0725,.04]))
  assert.equal(hit(leaf,[.003,.0725,.04]),undefined)
  assert.ok(hit(leaf,[.008,.0725,.04]))
  const sprig = mesh(pan,'Pipes · last green leaf')
  const relief = bounds(sprig)
  assert.ok(relief.max.z>.016 && relief.min.z<.013)
  const comb = prop(s,'comb')
  assert.ok(hit(comb,[-.076,-.024,.01]))
  assert.equal(hit(comb,[-.0732,-.024,.01]),undefined)
})

test('hats are empty inside; the Sunday tip knocks clear and the tarpaulin carries both eggs',t => {
  const s = studio(t)
  for (const [kind,x,z,height,edge] of [
    ['topper',.083,.099,.166,.142],['hat',.11,.122,.15,.22],['hookHat',.119,.14,.129,.22],
  ] as const) {
    const hat = prop(s,kind)
    close(hit(hat,[0,.018,0],[1,0,0])!.x,x,.0008)
    close(hit(hat,[0,.018,0],[0,0,1])!.z,z,.0008)
    close(hit(hat,[.007,-.1,.005],[0,1,0])!.y,height)
    close(world(part(hat,'inside')).y,height)
    close(world(part(hat,'brim')).z,edge)
    close(hit(hat,[0,.1,edge],[0,-1,0])!.y,0,.003)
    if (kind==='topper') {
      const crown = part(hat,'crown')
      crown.visible = false
      for (const dx of [-.057,0,.057])
        assert.equal(hit(hat,[dx,-.1,.005],[0,1,0]),undefined)
      crown.visible = true
      close(hit(hat,[.007,-.1,.005],[0,1,0])!.y,height)
    }
    if (kind==='hat') {
      hat.rotation.x = Math.PI
      hat.position.y = .085
      for (const dx of [-.044,.044]) close(hit(hat,[dx,.11,0],[0,-1,0])!.y,-.065,.0001)
      assert.ok(hit(hat,[.18,.11,0],[0,-1,0])!.y>0)
    }
  }
})

test('the sewing eye is pierced, the thimble punched and the corner actually on the piping',t => {
  const s = studio(t), needle = prop(s,'needle'), thimble = prop(s,'thimble')
  const patch = prop(s,'sewing'), pillow = prop(s,'pillow')
  const eye = part(needle,'eye')
  assert.equal(hit(needle,[0,eye.position.y,.03]),undefined)
  assert.ok(hit(needle,[.0012,eye.position.y,.03]))
  close(bounds(needle).max.y,part(needle,'tip').position.y)
  close(hit(thimble,[.002,-.04,0],[0,1,0])!.y,.01266,.00005)
  const groove = hit(thimble,[0,.00438,.02])!, lip = hit(thimble,[.0011,.00438,.02])!
  assert.ok(lip.z-groove.z>.0003)
  for (const x of [-.03,0,.03]) close(hit(patch,[x,.03,.04])!.z,part(patch,'stitch').position.z)
  const corner = part(pillow,'corner').position
  const seam = hit(pillow,[corner.x,.07,corner.z],[0,-1,0])!
  assert.ok(seam.distanceTo(corner)<.003)
  assert.ok(hit(pillow,[0,.07,0],[0,-1,0])!.y>.052)
})

// Signed volume in ml, measured from the actual draw range. The moving
// surface must remain level in world space: a scaled disc wouldn't pass.
function dose(item: Group) {
  const liquid = mesh(item,'liquid')
  liquid.updateWorldMatrix(true,false)
  const e = liquid.matrixWorld.elements, up = new Vector3(e[1],e[5],e[9]).normalize()
  const { attributes:{ position,normal },drawRange,index } = liquid.geometry
  const a = new Vector3(), b = new Vector3(), c = new Vector3()
  let volume = 0, flat = 0, high = -Infinity
  for (let j=0; j<drawRange.count; j+=3) {
    a.fromBufferAttribute(position,index!.getX(j))
    b.fromBufferAttribute(position,index!.getX(j+1))
    c.fromBufferAttribute(position,index!.getX(j+2))
    volume += a.dot(b.cross(c))
  }
  for (let j=0; j<drawRange.count; j++) {
    const i = index!.getX(j)
    if (up.dot(a.fromBufferAttribute(normal,i))<.9996) continue
    flat++
    high = Math.max(high,up.dot(b.fromBufferAttribute(position,i)))
  }
  assert.ok(flat>90,`${item.name} has no horizontal surface`)
  return { volume:volume*1e6/6,high }
}

test('the spoon, cork and loop handle work; four independent doses follow gravity and rewind',t => {
  const s = studio(t)
  const spoon = prop(s,'spoon'), bottle = prop(s,'bottle'), glass = prop(s,'glass'), cup = prop(s,'cup')
  spoon.rotation.x = -Math.PI/2
  close(dose(cup).high,.026,.00001)
  assert.ok(dose(glass).volume>10*dose(spoon).volume)
  assert.equal(hit(cup,[.056,.009,.09]),undefined)
  close(hit(cup,[.074,.011,.09])!.z,0,.006)
  const cork = part(bottle,'cork')
  assert.ok(hit(bottle,[0,.15,0],[0,-1,0],.09))
  cork.visible = false
  assert.equal(hit(bottle,[0,.15,0],[0,-1,0],.09),undefined)
  const spare = prop(s,'cup')
  assert.notEqual(mesh(cup,'liquid').geometry,mesh(spare,'liquid').geometry)
  for (const item of [spoon,glass,bottle,cup]) {
    const { volume } = dose(item)
    const liquid = mesh(item,'liquid'), base = item.rotation.x
    const { position } = liquid.geometry.attributes
    for (const tilt of [0,.32,1.43,2.5]) {
      item.rotation.set(base+tilt,.8,.12)
      item.userData.fill(.43)
      close(dose(item).volume/volume,.43,.013)
    }
    const wet = position.array.slice()
    item.userData.fill(0)
    assert.equal(liquid.geometry.drawRange.count,0)
    assert.ok(!liquid.visible)
    item.userData.fill(.43)
    assert.ok(liquid.visible)
    assert.equal(liquid.geometry.attributes.position,position)
    assert.deepEqual(position.array,wet)
  }
  close(dose(spare).high,.026,.00001)
})

test('the lantern shield aims real light and both flames extinguish, hold and relight',async t => {
  const s = studio(t), lamp = prop(s,'lantern'), taper = prop(s,'candle')
  const body = part(lamp,'body'), shield = part(lamp,'shield'), beam = part(lamp,'beam')
  assert.ok(beam instanceof SpotLight && !beam.castShadow)
  close(world(part(lamp,'base')).y,-.365)
  const ray = (side: number) => hit(lamp,[0,-.247,0],[0,0,side],.15,true)
  assert.ok(ray(-1) && !ray(1) && world(beam.target).z>.99)
  shield.rotation.y = Math.PI
  assert.ok(!ray(-1) && ray(1) && world(beam.target).z<-.99)
  const pin = world(body)
  body.rotation.x = .63
  close(pin.distanceTo(world(body)),0)
  assert.ok(world(part(lamp,'base')).z<-.15)
  await s.prepare()
  for (const item of [lamp,taper]) {
    const flame = part(item,'flame'), light = part(item,'light')
    const mantle = mesh(item,'Flame · blue foot and amber mantle')
    assert.ok(mantle.material instanceof ShaderMaterial)
    assert.ok(light instanceof PointLight && !light.castShadow && light.parent===flame)
    item.position.set(.42,.94,-.53)
    item.rotation.set(.41,.29,.71)
    const state = () => [light.intensity,...world(light).toArray(),...mantle.quaternion.toArray(),
      mantle.scale.y,mantle.material.uniforms.phase.value]
    item.userData.burn(2.71,.9,.31)
    const lit = state(), w = world(flame), l = world(light)
    close(l.x,w.x)
    close(l.z,w.z)
    assert.ok(l.y>w.y+.008 && light.intensity>.5 && light.color.r>light.color.b)
    if (item===lamp) {
      const aim = world(beam.target).sub(world(beam)).normalize()
      close(aim.dot(shield.getWorldDirection(new Vector3())),1)
      close(world(beam).distanceTo(l),0)
    }
    s.tick(3,s.setting.line)
    assert.deepEqual(state(),lit)
    item.userData.burn(4.31,0)
    assert.ok(!flame.visible && light.intensity===0)
    if (item===lamp) assert.equal(beam.intensity,0)
    item.userData.burn(2.71,.9,.31)
    assert.ok(flame.visible && light.intensity>0)
    if (item===lamp) assert.ok(beam.intensity>0)
    assert.deepEqual(state(),lit)
  }
})

test('the ledger opens on the left; marks, parcels and desk fittings move independently',t => {
  const s = studio(t), ledger = prop(s,'book'), board = prop(s,'slate')
  const cover = part(ledger,'cover'), pin = world(cover)
  const initial = bounds(ledger)
  cover.rotation.y = -Math.PI
  assert.ok(bounds(ledger).min.x<initial.min.x-.15)
  close(pin.distanceTo(world(cover)),0)
  cover.rotation.y = 0
  assert.ok(bounds(ledger).equals(initial))
  close(hit(board,[0,0,.03])!.z,part(board,'surface').position.z)
  assert.ok(hit(board,[.125,0,.03])!.z>.008)
  const crosses = part(board,'crosses')
  assert.ok(!crosses.visible)
  crosses.visible = true
  assert.ok(hit(board,[-.079,.041,.03])!.z>.0055)
  for (const kind of ['pencil','pen','umbrella','rope'] as const) {
    const item = prop(s,kind)
    close(bounds(item).max.y,world(part(item,'tip')).y,.0007)
  }
  const bag = prop(s,'satchel'), knot = part(bag,'bundle')
  bag.rotation.x = -1.8
  knot.rotation.x = 1.8
  close(knot.getWorldQuaternion(knot.quaternion.clone()).w,1)
  close(world(knot).distanceTo(world(bag)),.67)
  assert.ok(bounds(knot).min.y<world(knot).y-.23)
  const coin = prop(s,'coin')
  assert.ok(hit(coin,[0,0,.01])!.z>hit(coin,[.014,0,.01])!.z+.0003)
})

test('two copies share static buffers but release each stage resource just once', t => {
  localStage(t)
  const s = new Stage({ ...settings[0][0],async load() { throw Error('prop workshop only') } })
  const one = prop(s,'lantern'), two = prop(s,'lantern')
  const cage = mesh(one,'Lantern · ventilated cap, cage, burner and tank')
  const glow = mesh(one,'Flame · blue foot and amber mantle')
  assert.equal(cage.geometry,mesh(two,cage.name).geometry)
  assert.notEqual(glow.material,mesh(two,glow.name).material)
  one.userData.burn(1,0)
  assert.ok(part(two,'flame').visible)
  const resources = [cage.geometry,cage.material,cage.material.map,glow.geometry,glow.material]
  const releases = resources.map(() => 0)
  resources.forEach((o,i) => o.addEventListener('dispose',() => releases[i]++))
  s.dispose()
  assert.deepEqual(releases,resources.map(() => 1))
})

// These are per-item ceilings on finish draws, not minimum poly counts.
// A new joint must justify its own batch; 36 silver loops must not.
const maxDraws: Record<Prop,number> = {
  sword:4, dagger:4, cutlass:4, rapier:4, pistol:5, bow:3, arrow:3, rope:1, satchel:3, pipes:3, flute:2,
  hat:2, hookHat:4, topper:3, acorn:3, thimble:2, needle:1, sewing:1, handkerchief:1, pillow:1,
  umbrella:3, comb:2, ball:1, bottle:3, cup:2, glass:2, spoon:2, lantern:6, candle:3, book:4,
  slate:4, pen:2, pencil:3, coin:1, leaf:1,
}
test('all hand pieces have finite indexed geometry, meter UVs and a single batch per joint and finish',t => {
  const s = studio(t)
  for (const kind of Object.keys(maxDraws) as Prop[]) {
    const root = prop(s,kind)
    assert.ok(root instanceof Group && root.parent===s.live && root.visible)
    close(world(part(root,'grip')).length(),0)
    const batches = new Set<string>()
    let count = 0
    root.traverse(o => {
      if (!(o instanceof Mesh)) return
      count++
      const key = `${o.parent!.id}:${o.material.id}`
      assert.ok(!batches.has(key),`${kind}: unbatched finish`)
      batches.add(key)
      const { attributes:{ position:p,normal,uv },index,morphAttributes } = o.geometry
      assert.ok(index && index.count>0 && p.count===normal.count && p.count===uv.count)
      for (let i=0; i<p.count; i++) {
        if (!Number.isFinite(p.getX(i)+p.getY(i)+p.getZ(i)+uv.getX(i)+uv.getY(i)))
          assert.fail(`${o.name} · invalid position or uv ${i}`)
      }
      for (const n of [normal,...morphAttributes.normal??[]]) for (let i=0; i<n.count; i++) {
        if (!(Math.abs(n.getX(i)**2+n.getY(i)**2+n.getZ(i)**2-1)<1e-5))
          assert.fail(`${o.name} · invalid normal ${i}`)
      }
      if (o.material instanceof MeshPhysicalMaterial) {
        assert.ok(o.material.map instanceof DataTexture && o.material.normalMap && o.material.roughnessMap)
        if (!o.material.transparent) assert.ok(o.castShadow && o.receiveShadow)
      } else assert.ok(o.material instanceof ShaderMaterial)
    })
    assert.ok(count && count<=maxDraws[kind],`${kind} · ${count} batches`)
  }
  assert.equal(s.ticks.length,0)
  assert.ok(surfaceDetail(s).size>=5)
})
