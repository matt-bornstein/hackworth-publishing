import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Box3, Group, InstancedMesh, Matrix4, Mesh, PointLight, Quaternion, Raycaster, SkinnedMesh, Vector3, type Object3D } from 'three'
import { articulation } from '../src/volumes/amontillado/articulation'
import { Duet } from '../src/volumes/amontillado/direction'
import { at, phase } from '../src/volumes/amontillado/phrasing'
import { point, vec } from '../src/volumes/amontillado/players'
import { settings, type Beat } from '../src/volumes/amontillado/story'
import text from '../src/volumes/amontillado/text.json' with { type: 'json' }
import { cough } from '../src/volumes/amontillado/vintages'
import { slideAt, tiersAt } from '../src/volumes/amontillado/work'
import { volumes } from '../src/volumes/library'
import { buildStage } from '../src/world/production'
import { walkable } from '../src/world/movement'
import { localStage } from './stage-environment'
import { includedReading } from './reading-fixture'

const [reading] = includedReading('amontillado')
const visits = volumes.find(v=>v.id==='amontillado')!.book.settings[0]
const direct: Record<Beat,number> = {
  vow:2.659, carnival:23.403, descent:25.163, nitre:40.245, arms:51.973, sign:54.74,
  trap:71.941, wall:76.648, midnight:89.132,
}

function measure(r:Duet) {
  const {s,m,f} = r
  // Camera-facing glows have no physical surface to catch a ray.
  const solids:Mesh[] = []
  s.fixed.traverseVisible(o=>{
    if(o instanceof Mesh && (o.castShadow || o.receiveShadow)) solids.push(o)
  })
  function get(name:string) {
    const o = s.live.getObjectByName(name)
    assert.ok(o,`${s.id}: missing ${name}`)
    return o
  }
  function skin(a:typeof m, name='Face') {
    const o = a.part(name)
    assert.ok(o instanceof SkinnedMesh)
    return o
  }
  function emotion(a:typeof m,key:string) {
    const o = skin(a)
    return o.morphTargetInfluences![o.morphTargetDictionary![key]]
  }
  function seek(p:number) {
    const line = 10000+p
    assert.ok(line>=r.v.line && line<10000+r.end)
    s.tick(.1,line)
    s.scene.updateMatrixWorld()
    assert.ok(s.focus.label && s.focus.anchor.visible)
  }
  function compare() {
    const values = [s.exposure, ...s.walls.flat()]
    const add = (o:Object3D) => values.push(...o.matrixWorld.elements,Number(o.visible))
    for (const a of [m,f]) {
      add(a.pivot)
      const head = skin(a)
      for(const bone of head.skeleton.bones) add(bone)
      const eyes = skin(a,'Eyes')
      values.push(...head.morphTargetInfluences!,...head.material.userData.poePulse.value,eyes.material.userData.poePupil.value)
    }
    for(const name of ['Vintage · Medoc','Vintage · De Grave','Silk mask','Cloak clasp',
      'Bell 1','Clapper 5','The mason’s sign','Groundwater · in Montresor’s palm','Eleven courses · building stone',
      'Warded key · open bow','Flambeau · Montresor','Flambeau · Fortunato','Montresor’s rapier']) {
      const o=s.live.getObjectByName(name)
      if (!o) continue
      add(o)
      if (name.startsWith('Eleven')) o.children.forEach(add)
    }
    s.live.traverse(o=>{
      if (o instanceof PointLight && o.name.startsWith('Flambeau')) {
        add(o)
        values.push(o.intensity)
      } else if (o instanceof InstancedMesh && o.name==='Interlocking eyes') {
        values.push(...o.instanceMatrix.array)
      }
    })
    assert.ok(values.every(Number.isFinite),s.id)
    return {values,label:s.focus.label}
  }
  return {r,s,m,f,get,skin,solids,emotion,seek,compare}
}
type Marks = ReturnType<typeof measure>

function near(a:Vector3, b:Vector3, mm:number) {
  const gap = a.distanceTo(b)*1000
  assert.ok(gap<mm,`gap ${gap.toFixed(2)} mm (limit: ${mm} mm)`)
}

// Include the actor's props merged into the set (for instance the two
// cushion-cut gems) as well as the unoccupied architectural studies.
function probeSurfaces({s}:Marks) {
  const checked = new Set<Mesh['geometry']>(), v = new Vector3()
  s.fixed.traverse(o=>{
    if (!(o instanceof Mesh) || checked.has(o.geometry)) return
    checked.add(o.geometry)
    const { position, normal } = o.geometry.attributes
    for(let i=0;i<position.count;i++) {
      const p = v.fromBufferAttribute(position,i).lengthSq()
      const n = normal ? v.fromBufferAttribute(normal,i).lengthSq() : 1
      if (!Number.isFinite(p+n) || n<1e-12) assert.fail(`${s.id}: ${o.name} at vertex ${i}`)
    }
  })
}

// A reliable socket match alone still permits a fingertip through the
// glass, especially with both men holding the bottle during a handoff.
function checkFingers(a:Duet['m'], bottle:Object3D) {
  const face = a.part('Face') as SkinnedMesh
  const transform = bottle.matrixWorld.clone().invert().multiply(face.matrixWorld)
  const { skinIndex } = face.geometry.attributes
  const closest = Array(5).fill(Infinity)
  const p = new Vector3()
  for(const j of new Set(face.geometry.index!.array)) {
    const bone = face.skeleton.bones[skinIndex.getX(j)].name
    if (!/^f[1-5][1-3]R$/.test(bone)) continue
    face.getVertexPosition(j,p).applyMatrix4(transform)
    const radius = Math.hypot(p.x,p.z)
    const finger = Number(bone[1])-1
    closest[finger] = Math.min(closest[finger],radius)
    assert.ok(p.y>-.056 || radius>.081,`${a.who}: ${bone} in the shoulder`)
  }
  for(const gap of closest) assert.ok(gap>.015 && gap<.022,`${a.who}: finger radius ${gap}`)
}

// Six underground entrances have a handheld point source, not the
// spotlight tested in the common tour. Follow an actual shadow ray
// through the face to a receiving wall within the flame's finite range.
function torchPath({r,m,f,s,get,solids}:Marks) {
  if (r.v.horizon!=='cave') return
  const lamp=get('Flambeau · I')
  assert.ok(lamp instanceof PointLight && lamp.castShadow && lamp.intensity>0)
  const wick=point(lamp)
  const clear = [m,f].some(a=>[0,.065,-.041].some(dy=>{
    const face=a.part('Face') as SkinnedMesh
    const dir=a.at('eyeL').add(vec(0,dy,0)).sub(wick).normalize()
    const ray=new Raycaster(wick,dir,lamp.shadow.camera.near,lamp.distance)
    const hit=ray.intersectObject(face,false)[0]
    if (!hit || !face.castShadow) return false
    const wall=ray.intersectObjects(solids,false)[0]
    return wall && wall.distance>hit.distance && wall.object.receiveShadow
  }))
  assert.ok(clear,`${s.id}: lost the path from flambeau to face to masonry`)
}

// Deterministic entry isn't sufficient: the same pose may *always*
// snap on a change of gaze or the pickup of the next stone. Straddle
// every direction and the physical contacts between spoken words.
function continuous({m,f,r,s}:Marks) {
  const joints = ['hips','head','lips','handL','handR','footL','footR']
  const parts:Object3D[] = [m,f].flatMap(a=>joints.map(name=>a.part(name)))
  for (const name of ['Flambeau · Montresor','Flambeau · Fortunato','The mason’s sign',
    'Vintage · Medoc','Vintage · De Grave','Silk mask','Plastering trowel','Montresor’s rapier',
    'Fortunato’s sample','Montresor’s sample']) {
    const o = s.live.getObjectByName(name)
    if (o) parts.push(o)
  }
  const points = r.cues.slice(1).map(([p])=>p)
  for (const p of [37.912,38.14,39.29,39.83,42.04,42.282,43.114,
    53.898,54.038,54.154,54.206,54.655,54.825,60.71,75.949,76.038,76.372,
    76.397,76.424,76.773,76.79,76.809,78.158,78.186,78.224,78.319,78.344,
    85.79,85.903,88.164,88.246,88.378,88.57,88.71,89.045,89.132,89.142,89.154,89.169,89.221,89.262,89.499]) {
    if (p>r.start && p<r.end) points.push(p)
  }
  const angle = new Quaternion()
  for(const p of points) {
    r.sample(10000+p-1e-7)
    const before=parts.map(o=>({position:point(o),q:o.getWorldQuaternion(new Quaternion()),visible:o.visible}))
    r.sample(10000+p+1e-7)
    for (const [j,o] of parts.entries()) {
      if (!o.visible || !before[j].visible) continue
      assert.ok(point(o).distanceTo(before[j].position)<.002 &&
        o.getWorldQuaternion(angle).angleTo(before[j].q)<.01,`${s.id}: ${o.name} snaps at ${p}`)
    }
  }
}

function tasting({m,f,seek,get,emotion}:Marks) {
  assert.equal(m.root.name,'amontillado:montresor:vow')
  assert.equal(f.root.name,'amontillado:fortunato:vow')
  seek(1.173)
  const withdrawn=emotion(m,'smile')
  near(m.grip('right'),m.at('handL'),47)
  seek(at(2,'smile in his face'))
  assert.ok(emotion(m,'smile')>withdrawn+.5)
  const glass=get('Fortunato’s sample')
  assert.ok(Math.abs(glass.position.y-.9)<1e-5)
  seek(at(3,'sincere'))
  near(point(glass),f.grip('right'),.1)
  near(point(glass.getObjectByName('Goblet lip')!,0,0,-.03383),f.at('lips'),6)
  assert.ok(emotion(f,'blink')>.95)
  seek(1.1)
  near(point(glass),vec(.516,.9,-.608),.1)
}

function greeting({m,f,s,get,seek}:Marks) {
  assert.equal(f.root.name,'amontillado:fortunato:carnival')
  const mask = get('Silk mask')
  seek(at(4,'wringing'))
  const low = m.grip('right')
  near(low,f.grip('right'),45)
  seek(4.965)
  near(m.grip('right'),f.grip('right'),45)
  assert.ok(low.distanceTo(m.grip('right'))>.084)
  assert.ok(!mask.visible)
  seek(23.416)
  assert.equal(s.focus.label,'Montresor')
  near(m.grip('left'),point(mask,.071,.013,.018),1)
  const open=mask.position.clone()
  seek(23.77)
  assert.ok(mask.visible && mask.position.distanceTo(open)>.093)
  near(f.grip('left'),m.at('elbowR').lerp(m.at('armR'),.24),38)
  seek(23.917)
  assert.ok(f.z<m.z && m.z<-.9)
  seek(23.108)
  assert.ok(!mask.visible)
}

function descent({m,f,s,seek,get,skin}:Marks) {
  const a=get('Flambeau · Montresor'), b=get('Flambeau · Fortunato')
  const eyes = skin(m,'Eyes').material.userData.poePupil
  seek(24.18)
  const doorway = eyes.value
  near(point(a),vec(-1.12,1.28,-.48),.1)
  near(point(b),vec(-.74,1.28,-.48),.1)
  seek(25.1)
  assert.ok(eyes.value<doorway-.4,'pupils constrict near the two flames')
  near(m.grip('left'),point(a),.1)
  near(m.grip('right'),point(b),.1)
  seek(at(25,'Fortunato'))
  near(f.grip('left'),point(b),78)
  near(m.grip('right'),point(b),1)
  let y=0
  for (let i=0;i<=55;i++) {
    seek(25.281+i*.011)
    assert.ok(m.pivot.position.y<=y+.002,'a tread took the actor uphill')
    y=m.pivot.position.y
    for(const a of [m,f]) {
      assert.ok(walkable(a.x,a.z,s.bounds,s.walls),`stair obstruction at ${a.x},${a.z}`)
      assert.equal(a.pivot.position.y,s.heightAt(a.x,a.z))
    }
    near(m.grip('left'),point(a),.1)
    near(f.grip('left'),point(b),.1)
  }
  assert.ok(y< -4.8)
  assert.ok(eyes.value>doorway+.3,'pupils dilate on descent')
  // Both feet are on a different tread at each of these marks. While
  // the free foot swings, its partner stays put in world coordinates,
  // even on the winders and through Montresor's backward glance.
  for (const [walker,side,p] of [[m,'R',25.475],[m,'L',25.564],[f,'R',25.554],[f,'L',25.611]] as const) {
    seek(p)
    const foot = 'foot'+side, planted=walker.at(foot)
    const other = side==='R' ? 'footL' : 'footR', free=walker.at(other)
    const sole = planted.y-s.heightAt(planted.x,planted.z)
    assert.ok(sole>.073 && sole<.081)
    seek(p+.004)
    near(walker.at(foot),planted,.1)
    assert.ok(walker.at(other).distanceTo(free)>.085)
  }
  assert.equal(a.parent,b.parent)
}

function cellar({m,f,seek,get,emotion}:Marks) {
  let bursts=0, last=0
  for(let i=0;i<=1000;i++) {
    const strength=cough(32+i/1000)
    if(last===0 && strength) bursts++
    last=strength
  }
  assert.equal(bursts,15)
  seek(32.026)
  assert.ok(emotion(f,'grief')>.5 && emotion(f,'blink')>.7)
  const glass=get('Vintage · Medoc'), neck=get('Glass · Medoc neck')
  seek(38.12)
  assert.equal(neck.parent,glass)
  near(point(glass),m.grip('right'),.1)
  seek(38.491)
  assert.notEqual(neck.parent,glass)
  assert.ok(point(neck).y<.026)
  for(const [p,giver,taker] of [[39.29,m,f],[42.04,f,m]] as const) {
    seek(p)
    near(point(glass),taker.grip('right'),.1)
    near(point(glass,0,.082,0),giver.grip('right'),.1)
    checkFingers(giver,glass)
    checkFingers(taker,glass)
  }
  for(const [p,player] of [[40.238,f],[42.645,m]] as const) {
    seek(p)
    near(point(glass),player.grip('right'),.1)
    near(point(get('Glass · Medoc lip')),player.at('lips'),7)
    checkFingers(player,glass)
  }
  seek(43.718)
  near(point(glass),vec(-1.336,1.07,.235),.1)
  seek(37)
  assert.equal(neck.parent,glass)
}

function gallery({m,f,s,seek,solids}:Marks) {
  // A correct palm position is not enough: raycast the last finger
  // segment against the finished, batched relief at each spoken word.
  for (const [p,mark] of [
    [at(47,"d'or"),vec(1.631,1.789,-.448)],
    [at(47,'azure'),vec(1.496,1.865,-.544)],
    [at(47,'crushes'),vec(2.04,1.58,-.526)],
    [at(47,'fangs'),vec(1.565,1.674,-.476)],
  ] as const) {
    seek(p)
    const tip=m.at('f23R'), direction=tip.clone().sub(m.at('f22R')).normalize()
    const hit=new Raycaster(tip,direction,0,.5).intersectObjects(solids,false)[0]
    assert.ok(hit && hit.distance>.05,`lost the relief at ${p}`)
    near(hit.point,mark,2)
  }
  assert.equal(s.focus.label,'The Montresor arms')
  assert.ok(m.grip('right').x>1.47)
  seek(51.974)
  assert.equal(s.focus.label,'Fortunato')
  near(point(s.focus.anchor),f.at('head',0,.27,0),1)
  near(m.grip('right'),f.at('elbowL').lerp(f.at('armL'),.24),26)
  seek(49)
  assert.equal(s.focus.label,'The Montresor arms')
}

function sign({m,f,s,get,seek,skin,solids}:Marks) {
  const drop=get('Groundwater · in Montresor’s palm')
  const impact=at(52,'trickle'), rate=phase(53)-phase(52)
  seek(impact-.69/rate)
  assert.ok(drop.visible)
  const tip=point(drop,0,1,0)
  const seam=new Raycaster(tip.clone().add(vec(0,-.05,0)),vec(0,1,0),0,.08).intersectObjects(solids,false)[0]
  assert.ok(seam)
  near(tip,seam.point,1)
  seek(impact-.2/rate)
  const falling=drop.position.clone()
  const volume=drop.scale.x*drop.scale.y*drop.scale.z
  assert.ok(falling.y<tip.y-.5 && falling.y>2)
  seek(impact)
  const ray=new Raycaster(tip,vec(0,-1,0),0,1.65)
  const palm=ray.intersectObject(skin(m),false)[0]
  assert.ok(palm)
  near(point(drop,0,-1,0),palm.point,1)
  const contact=m.part('handR').worldToLocal(palm.point.clone())
  seek(impact+.55/rate)
  assert.ok(drop.visible && drop.scale.y<.002 && drop.scale.x>.015)
  assert.ok(Math.abs(drop.scale.x*drop.scale.y*drop.scale.z/volume-1)<1e-6)
  near(m.part('handR').worldToLocal(point(drop,0,-1,0)),contact,1)
  seek(53)
  assert.ok(!drop.visible)
  seek(impact-.2/rate)
  assert.ok(drop.visible && falling.equals(drop.position))
  const glass=get('Vintage · De Grave'), tool=get('The mason’s sign')
  seek(54.154)
  near(point(glass),f.grip('right'),.1)
  near(point(glass,0,.082,0),m.grip('right'),.1)
  checkFingers(m,glass)
  checkFingers(f,glass)
  seek(54.293)
  near(point(glass),f.grip('right'),.1)
  near(point(get('Glass · De Grave lip')),f.at('lips'),7)
  checkFingers(f,glass)
  const liquor=glass.getObjectByName('Wine · free surface and meniscus') as Mesh
  assert.ok(liquor.visible)
  seek(54.74)
  assert.ok(!liquor.visible && point(glass).distanceTo(f.grip('right'))>.421)
  seek(55.67)
  near(point(glass),f.grip('right'),.1)
  assert.ok(!tool.visible)
  seek(65.758)
  assert.ok(tool.visible)
  near(point(tool),m.grip('right'),.1)
  const distance=m.pivot.position.distanceTo(f.pivot.position)
  seek(66.62)
  assert.ok(m.pivot.position.distanceTo(f.pivot.position)>distance+.49)
  seek(67.462)
  assert.ok(!tool.visible)
  near(f.grip('left'),m.at('elbowR').lerp(m.at('armR'),.24),28)
  const lamp=get('Flambeau · I') as PointLight
  const bright=lamp.intensity
  seek(67.989)
  assert.ok(m.pivot.position.y < -2 && f.pivot.position.y < -2)
  assert.equal(m.pivot.position.y,s.heightAt(m.x,m.z))
  assert.ok(lamp.intensity<bright*.56)
  assert.ok(!get('Flambeau · sparks').visible)
}

function trap({m,f,s,get,seek}:Marks) {
  const key=get('Warded key · open bow'), chain=get('Interlocking eyes')
  assert.ok(chain instanceof InstancedMesh)
  const link = () => {
    const frame = new Matrix4()
    chain.getMatrixAt(chain.count-1,frame)
    return new Vector3().setFromMatrixPosition(frame.premultiply(chain.matrixWorld))
  }
  seek(71.25)
  assert.ok(f.z<-.81 && m.z>0)
  const hanging=link()
  seek(71.684)
  assert.equal(s.focus.label,'The iron chain')
  near(m.grip('left'),link(),3)
  seek(71.795)
  near(m.grip('right'),link(),3)
  seek(71.937)
  near(m.grip('right'),point(key),1)
  assert.ok(link().distanceTo(hanging)>.6)
  seek(72.011)
  assert.ok(!key.visible && m.z>.5 && f.z<-.79)
  seek(71.052)
  assert.ok(key.visible)
  near(link(),hanging,.1)
}

// Invert the course count at the pickup, swing and landing of each
// load. Test the hewn surface itself, including the two little jambs.
function lifts(m:Duet['m'], stones:Object3D, seek:Marks['seek'], first:number, end:number) {
  for(let i=first;i<end;i++) for(const part of [.132,.483,.738,.886]) {
    const tier=i<18 ? (i+part)/2 : 9+(i+part-18)/4
    let a=75,b=78.344
    for(let step=0;step<32;step++) {
      const mid=(a+b)/2
      if (tiersAt(mid)<tier) a=mid
      else b=mid
    }
    seek(b)
    const stone=stones.children[i]
    assert.equal(stone.name,'active')
    const ray=new Raycaster(point(stone,0,0,.25),vec(0,0,-1).applyQuaternion(stone.quaternion),0,.22)
    const surface=ray.intersectObject(stone)[0]
    assert.ok(surface)
    near(surface.point,m.grip('left'),6)
  }
}

function courses({m,f,get,seek,emotion}:Marks) {
  const stones=get('Eleven courses · building stone')
  const chain=get('Interlocking eyes') as InstancedMesh
  const seated = 76.651
  seek(75.64)
  assert.ok(stones.children.every(o=>o.position.x<-.45))
  lifts(m,stones,seek,0,14)
  for(const [p,tier] of [[76.14,1],[76.501,4],[76.934,7]]) {
    seek(p)
    assert.equal(tiersAt(p),tier)
    assert.equal(stones.children.filter(o=>Math.abs(o.position.x)<.455).length,2*tier)
  }
  seek(76.494)
  const links = chain.instanceMatrix.array.slice()
  seek(seated)
  near(m.at('hips'),vec(-1.26,.54,1.79),1)
  near(m.at('hips'),point(get('Mound of bones · seat')),1)
  assert.notDeepEqual(links,chain.instanceMatrix.array)
  seek(76.973)
  near(m.grip('left'),point(get('Flambeau · Montresor')),.1)
  near(m.grip('right'),point(get('Flambeau · Fortunato')),.1)
  assert.ok(point(get('Wick · Montresor')).y>1.33)
  seek(77.13)
  assert.ok(emotion(f,'speak')>.55 && emotion(m,'speak')<.08)
  seek(77.43)
  near(m.grip('right'),point(get('Montresor’s rapier')),.1)
  assert.ok(point(get('Rapier point')).z<.09 && point(get('Rapier point')).y>1.34)
  seek(77.898)
  assert.ok(emotion(m,'speak')>.71)
}

// A check at the push and another at the floor would miss the sleeve
// swinging into the wall as the wrist drops. Follow the actual skin,
// shirt and coat between cues, not just the two grip centres.
function clearRelease({m,seek}:Marks, stones:Object3D, brand:Object3D) {
  const courses=stones.children.map(o=>new Box3().setFromObject(o,true))
  const wall=new Box3()
  for(const b of courses.slice(0,22)) wall.union(b)
  const last=courses[22]
  const surfaces:{part:SkinnedMesh; vertices:number[]}[]=[]
  m.root.traverseVisible(part=>{
    if (!(part instanceof SkinnedMesh)) return
    const {skinIndex}=part.geometry.attributes
    const vertices=[...new Set<number>(part.geometry.index!.array)].filter(i=>
      /^(?:arm|elbow|twist|hand|f\d\d)[LR]$/.test(part.skeleton.bones[skinIndex.getX(i)].name))
    if(vertices.length) surfaces.push({part,vertices})
  })
  assert.ok(surfaces.some(o=>o.part.name==='Face') && surfaces.some(o=>o.part.name==='Fabric'))
  const p=new Vector3(), q=new Vector3(), inverse=new Matrix4()
  for(const line of [85.77,85.87,85.94,86,87,88,88.145,88.38,88.47,88.57,88.68,88.71,
    88.78,88.85,88.877,88.91,88.95,88.995,89.032,89.065,89.092,89.119,89.128,89.132,
    89.135,89.139,89.142,89.15,89.16,89.17,89.18,89.19,89.21,89.235,89.26]) {
    seek(line)
    inverse.copy(brand.matrixWorld).invert()
    let closest=Infinity
    for(const {part,vertices} of surfaces) for(const i of vertices) {
      part.getVertexPosition(i,p).applyMatrix4(part.matrixWorld)
      if(p.z<0 || p.z<wall.max.z && Math.abs(p.x)<.458 || last.containsPoint(p))
        assert.fail(`${part.name} crosses the pier or stone at ${line}`)
      q.copy(p).applyMatrix4(inverse)
      if(q.y>-.21 && q.y<.26) closest=Math.min(closest,Math.hypot(q.x,q.z))
    }
    assert.ok(closest>.013,`hand or sleeve through the shaft at ${line}`)
    if (line>=88.57 && line<=89.119) assert.ok(closest<.021,`lost the shaft at ${line}`)
    if (line>=89.15) assert.ok(closest>.075,`hand followed the falling torch at ${line}`)
    // The lip of the basket clears the pier before the torch tilts.
    // Only the central opening may admit it, never a neighbouring joint.
    for(let j=-21;j<=47;j++) {
      p.set(0,j*.01,0).applyMatrix4(brand.matrixWorld)
      const radius=j<29 ? .019 : .035
      if (p.z>wall.max.z+radius || p.z<wall.min.z-radius) continue
      assert.ok(courses.every(b=>b.distanceToPoint(p)>radius),`torch hits masonry at ${line}`)
    }
  }
}

function midnight(marks:Marks) {
  const {m,f,s,get,seek}=marks
  const stones=get('Eleven courses · building stone')
  const brand=get('Flambeau · Fortunato')
  const before = new Raycaster(vec(.196,1.991,.9),vec(0,0,-1),.001,1.05)
  lifts(m,stones,seek,14,22)
  seek(78.58)
  assert.equal(stones.children.length,23)
  const slab = stones.children[22]
  assert.ok(slab.position.y>1.97)
  for(const p of [78.438,78.491,78.536,78.58,89.506,89.61]) {
    seek(p)
    near(m.grip('left'),point(slab,-.216,-.009,.13),6)
    near(m.grip('right'),point(slab,.216,-.009,.13),6)
  }
  seek(88.583)
  assert.equal(slideAt(88.583),.5)
  assert.equal(before.intersectObject(stones).length,0)
  assert.equal(s.focus.label,'The aperture')
  clearRelease(marks,stones,brand)
  seek(89.132)
  const wick=get('Wick · Fortunato')
  assert.ok(point(wick).z<-.25 && point(wick).y>1.92)
  near(m.grip('right'),point(brand,0,-.19,0),2)
  seek(89.154)
  assert.ok(m.grip('right').z>.34 && m.grip('right').y>1.91)
  seek(89.18)
  assert.ok(m.grip('right').z>.4 && m.grip('right').y<1.8)
  seek(89.25)
  assert.ok(point(brand).z<-.22 && point(brand).y<.07)
  const clapper = get('Clapper 5').quaternion.clone()
  seek(at(89,'jingling'))
  assert.ok(clapper.angleTo(get('Clapper 5').quaternion)>.034)
  seek(89.651)
  assert.ok(!f.pivot.visible && before.intersectObject(stones).length>0)
  seek(89.985)
  assert.ok(!m.pivot.visible && !brand.visible)
  assert.equal(s.focus.label,'The old rampart')
  assert.ok(!walkable(0,.36,s.bounds,s.walls))
  seek(83.271)
  assert.ok(f.pivot.visible && m.pivot.visible && brand.visible)
  assert.equal(before.intersectObject(stones).length,0)
}

const cases:Record<Beat,(stage:Marks)=>void> = {
  vow:tasting,carnival:greeting,descent,nitre:cellar,arms:gallery,sign,trap,wall:courses,midnight,
}

test('Poe · lips move on quoted words, not narrative attributions or the final Latin',()=>{
  const spoken = (n:number,s:string) => Math.max(...Array.from({length:401},(_,i)=>articulation(n+i/402,s)[0]))
  assert.ok(spoken(1,'Montresor')===0 && spoken(89,'Montresor')===0)
  for (const n of [8,10,12]) {
    assert.ok(spoken(n,'Fortunato')>.48)
    assert.equal(spoken(n,'Montresor'),0)
  }
  assert.deepEqual(articulation(at(31,'replied')+.03,'Montresor'),[0,0,0])
  assert.ok(articulation(at(31,'cough')+.015,'Montresor')[1]>.3)
  assert.notEqual(at(32,'ugh!',2),at(32,'ugh!',3))
})

test('Poe · both seals of “pipe”, the vowel glide and all 681 words of dialogue',()=>{
  const pipe = (u:number)=>articulation(at(27,'pipe')+u*4/text[0][26].length,'Fortunato')
  assert.equal(pipe(.09)[0],0)
  assert.ok(pipe(.31)[0]>.58 && pipe(.61)[2]>.12)
  assert.equal(pipe(.83)[0],0)
  const inventory=new Set<string>()
  let count=0
  for(const [i,line] of text[0].entries()) {
    for(const [j,span] of line.split('"').entries()) {
      if (!(j%2)) continue
      for (const word of span.toLowerCase().match(/[a-z]+(?:[-'][a-z]+)*/g) ?? []) {
        inventory.add(word)
        count++
      }
    }
    let quoting=false
    const speakers=new Set<string>()
    for(let k=0;k<line.length;k++) {
      if(line[k]==='"') { quoting=!quoting; continue }
      for(const name of ['Montresor','Fortunato']) {
        const pose=articulation(i+1+(k+.5)/line.length,name)
        assert.ok(pose.every(Number.isFinite))
        if(!quoting) assert.deepEqual(pose,[0,0,0])
        if(pose[0]>.1) speakers.add(name)
      }
    }
    assert.equal(quoting,false)
    assert.equal(speakers.size,Number(line.includes('"')))
  }
  assert.equal(count,681)
  assert.equal(inventory.size,252)
})

test('Poe · acting, contact and consequence at every direct entry, hold and reverse seek',async t=>{
  localStage(t)
  assert.equal(visits.length,9)
  let cues=0
  const covered = new Set<number>()
  for(const [i,v] of visits.entries()) {
    const beat=settings[0][i].beat
    await t.test(beat,async ()=>{
      const mark=direct[beat]
      // Jump inside a source paragraph, accounting for any split captions.
      const row = 10000+Math.floor(mark)
      const lines=reading.cues.filter(c=>c[0]===row)
      const offset=reading.cues.slice(0,lines[0][1]).reduce((n,[line,,text],j)=>
        n+text.length+Number(line===reading.cues[j+1][0]),0)
      const width=lines.reduce((n,c)=>n+c[2].length+1,-1)
      const stage=await buildStage(v,10000+mark,offset+width*(mark%1))
      try {
        const r=stage.script
        assert.ok(r instanceof Duet && r.m.pivot instanceof Group)
        cues+=r.cues.length
        for(const [p] of r.cues) covered.add(Math.floor(p))
        stage.scene.updateMatrixWorld()
        const marks=measure(r)
        const directPose=marks.compare()
        stage.tick(3,10000+mark)
        stage.scene.updateMatrixWorld()
        assert.deepEqual(marks.compare(),directPose)
        marks.seek(r.start)
        probeSurfaces(marks)
        torchPath(marks)
        cases[beat](marks)
        marks.seek(r.end-.001)
        marks.seek(mark)
        assert.deepEqual(marks.compare(),directPose)
        marks.seek(r.start)
        for (const [p] of r.cues) if (p<mark) marks.seek(p)
        marks.seek(mark)
        assert.deepEqual(marks.compare(),directPose)
        continuous(marks)
      } finally { stage.dispose() }
    })
  }
  assert.ok(cues>=360)
  assert.deepEqual([...covered],Array.from({length:89},(_,i)=>i+1))
  t.diagnostic(`${cues} passage directions across all 89 paragraphs`)
})
