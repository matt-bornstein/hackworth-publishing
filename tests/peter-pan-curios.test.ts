import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import {
  Box3, DataTexture, Group, Matrix4, Mesh, MeshPhysicalMaterial, MeshStandardMaterial,
  PerspectiveCamera, PointLight, Vector3,
} from 'three'
import { volumes } from '../src/volumes/library'
import { cabinet, curio } from '../src/volumes/peter-pan/curios'
import { settings } from '../src/volumes/peter-pan/story'
import text from '../src/volumes/peter-pan/text.json'
import { mountCurio } from '../src/world/curios'
import { tableHeight } from '../src/world/curios/stands'
import { canSeeCurio } from '../src/world/discovery'
import { surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

const bound=volumes.find(v=>v.id==='peter-pan')!.book.settings
const yaw=.721

test('the 193 cards cite real lines inside their cuts; no title, note or builder is reused',()=>{
  const visits=settings.flat()
  assert.equal(visits.length,193)
  assert.deepEqual(Object.keys(cabinet).sort(),visits.map(v=>v.beat).sort())
  const titles=new Set(),notes=new Set(),builders=new Set()
  for(const v of visits) {
    const [paragraph,phrase,title,joke,period,fit]=cabinet[v.beat]
    assert.ok(paragraph>=v.start && paragraph<v.end,`${v.beat} · ${paragraph} outside [${v.start},${v.end})`)
    assert.ok(phrase && text[v.chapter-1][paragraph-1].includes(phrase),`${v.beat} · ${v.chapter}:${paragraph} · ${phrase}`)
    assert.ok(title.trim() && joke.trim() && title!==v.title && Number.isFinite(period) && period>0,v.beat)
    titles.add(title.trim().toLowerCase())
    notes.add(joke.trim().toLowerCase())
    builders.add(fit)
  }
  for(const set of [titles,notes,builders])assert.equal(set.size,visits.length)
})

// Compare the *moving* work independently of the case and the plaque.
// Compare relative movement of the joints, independent of where they start.
// A different period, layout or paint job is not different choreography.
const models=new Map<string,string>(),motions=new Map<string,string>()
function distinct(seen:Map<string,string>,digest:string,id:string) {
  assert.ok(!seen.has(digest),`${id} duplicates ${seen.get(digest)}`)
  seen.set(digest,id)
}

function discovery(s:Stage) {
  const {x,y,z}=s.secret!
  const camera=new PerspectiveCamera(59,1.66,.04,420)
  const sight=(d:number,away=false)=>{
    camera.position.set(x+d*Math.sin(yaw),y+1.588,z+d*Math.cos(yaw))
    camera.lookAt(x,y+1.14,z)
    if(away)camera.rotateY(Math.PI)
    camera.updateMatrixWorld()
    return canSeeCurio(s,camera)
  }
  assert.ok(!sight(2.73) && !sight(1.45,true) && sight(1.45),s.id)
  s.block(x+.94*Math.sin(yaw),z+.94*Math.cos(yaw),.48,.48)
  assert.ok(!sight(1.45),`${s.id} · note visible through a wall`)
}

// Split the actual swan neck from the shade. The combined box would
// incorrectly exclude the space on the bench underneath the light.
function lamp(s:Stage,local:Matrix4) {
  const p=new Vector3(),frame=new Matrix4(),stem=new Box3(),shade=new Box3()
  s.fixed.traverseVisible(o=>{
    if(!(o instanceof Mesh) || o.material.transparent)return
    const a=o.geometry.attributes.position
    frame.multiplyMatrices(local,o.matrixWorld)
    for(let i=0;i<a.count;i++) {
      p.fromBufferAttribute(a,i).applyMatrix4(frame)
      if(p.y>.012)(p.y<.66?stem:shade).expandByPoint(p)
    }
  })
  assert.ok(!stem.isEmpty() && !shade.isEmpty())
  assert.ok(s.scene.children.some(o=>o instanceof PointLight && o.intensity>0))
  return [stem.expandByScalar(.01),shade.expandByScalar(.01)]
}

function inspect(model:Group) {
  const parts:Mesh[]=[],stocks=new Set<MeshStandardMaterial>()
  const joints=new Set<Group>()
  const n=new Vector3()
  let triangles=0
  model.traverseVisible(o=>{
    if(!(o instanceof Mesh))return
    const mat=o.material,g=o.geometry
    assert.ok(o.castShadow && o.receiveShadow && g.index && g.attributes.uv && g.attributes.color,o.name)
    assert.ok(mat instanceof MeshStandardMaterial && mat.vertexColors && !mat.transparent)
    assert.ok(mat.map instanceof DataTexture && mat.normalMap instanceof DataTexture &&
      mat.roughnessMap instanceof DataTexture && mat.aoMap instanceof DataTexture,o.name)
    assert.ok(mat.customProgramCacheKey().startsWith('hand-finish:'),o.name)
    stocks.add(mat)
    for(const key of ['position','uv','color'])assert.ok(g.attributes[key].array.every(Number.isFinite),o.name)
    for(let i=0;i<g.attributes.normal.count;i++) {
      if(!(Math.abs(n.fromBufferAttribute(g.attributes.normal,i).lengthSq()-1)<1e-5))
        assert.fail(`${o.name} · invalid normal ${i}`)
    }
    triangles+=g.index.count/3
    g.computeBoundingBox()
    parts.push(o)
    assert.ok(o.parent instanceof Group)
    joints.add(o.parent)
  })
  assert.ok([...stocks].some(m=>m instanceof MeshPhysicalMaterial && m.clearcoat>.5))
  assert.ok([...stocks].some(m=>m.metalness>.5) && stocks.size<=4)
  for(const joint of joints) {
    const meshes=joint.children.filter(o=>o instanceof Mesh)
    assert.equal(new Set(meshes.map(m=>m.material)).size,meshes.length,`unbatched ${joint.name}`)
  }
  return {parts,joints:[...joints],triangles}
}

for(const [chapter,cuts] of settings.entries())test(`chapter ${chapter+1} · mounted automata through a full turn and rewind`,async t=>{
  localStage(t)
  const counts:number[]=[],draws:number[]=[],moving:number[]=[]
  for(const v of cuts) {
    const s=new Stage(bound[chapter].find(w=>w.id===v.id)!)
    try {
      s.hideaway(3.25,-1.78,yaw,.43)
      mountCurio((s,root)=>curio(s,root,v))(s)
      assert.equal(s.directions.length,0)
      const {model,title,joke}=s.discovery!
      const [,,label,note,period]=cabinet[v.beat]
      assert.equal(title,label)
      assert.equal(joke,note)
      assert.equal(model.children[0].name,title)
      assert.equal(model.position.y,s.secret!.y+tableHeight)
      await s.prepare()
      surfaceDetail(s)
      s.scene.updateMatrixWorld()
      discovery(s)
      const local=model.matrixWorld.clone().invert(),obstacles=lamp(s,local)
      const {parts,joints,triangles}=inspect(model)
      counts.push(triangles)
      draws.push(parts.length)
      assert.ok(triangles>35000,`${v.beat} · ${triangles} triangles`)
      const initial=joints.map(g=>g.matrixWorld.clone()),active=new Set<Group>()
      const inverseRest=joints.map(g=>g.matrix.clone().invert())
      const paths=joints.map(()=>createHash('sha256'))
      const articulated=new Set<Group>()
      const swept=new Box3(),bounds=new Box3(),frame=new Matrix4(),p=new Vector3()
      const sample=(u:number)=>{
        s.tick(u*period-s.elapsed,v.line)
        model.updateMatrixWorld()
      }
      // Broad phase: a transformed local AABB is a conservative bound.
      // Use actual vertices at a possible near miss, e.g. an oblique wing.
      for(let j=0;j<=120;j++) {
        sample(j/120)
        joints.forEach((g,i)=>{
          if(!initial[i].equals(g.matrixWorld))active.add(g)
          frame.multiplyMatrices(inverseRest[i],g.matrix)
          const relative=frame.elements.map((x,k)=>Math.round(1e5*(x-(k%5===0?1:0))))
          if(relative.some(x=>x!==0)) {
            articulated.add(g)
            paths[i].update(`${j}:${relative.join(',')};`)
          }
        })
        for(const o of parts) {
          if(j && o.parent===model.children[0])continue
          const floor=o.parent===model.children[0]?0:.06
          frame.multiplyMatrices(local,o.matrixWorld)
          bounds.copy(o.geometry.boundingBox!).applyMatrix4(frame)
          if(bounds.min.y<floor-.000001 || bounds.min.x<-.423 || bounds.max.x>.423 ||
            bounds.min.z<-.365 || bounds.max.z>.365 || obstacles.some(box=>box.intersectsBox(bounds))) {
            const a=o.geometry.attributes.position
            bounds.makeEmpty()
            for(let k=0;k<a.count;k++)bounds.expandByPoint(p.fromBufferAttribute(a,k).applyMatrix4(frame))
          }
          if(!(bounds.min.y>floor-.000001 && bounds.min.x>-.4235 && bounds.max.x<.4235 &&
            bounds.min.z>-.366 && bounds.max.z<.366 && obstacles.every(box=>!box.intersectsBox(bounds))))
            assert.fail(`${v.beat} · ${o.name} at ${j}/120 · stand/lamp clearance ${JSON.stringify(bounds)}`)
          swept.union(bounds)
        }
      }
      assert.ok(Math.abs(swept.min.y)<1e-6 && swept.max.y>.15,v.beat)
      const world=swept.clone().applyMatrix4(model.matrixWorld)
      const [x0,x1,z0,z1]=s.secret!.footprint
      assert.ok(world.min.x>=x0 && world.max.x<=x1 && world.min.z>=z0 && world.max.z<=z1,v.beat)
      moving.push(active.size)
      assert.ok(active.size>=3,`${v.beat} · ${active.size} moving links`)
      assert.ok(articulated.size>=2,`${v.beat} · only a single rigid movement`)
      const shape=createHash('sha256'),motion:string[]=[]
      joints.forEach((g,i)=>{
        if(articulated.has(g))motion.push(paths[i].digest('hex'))
        if(!active.has(g))return
        for(const o of g.children)if(o instanceof Mesh)shape.update(o.geometry.attributes.position.array)
      })
      distinct(models,shape.digest('hex'),v.beat)
      distinct(motions,motion.sort().join(':'),v.beat)
      // Check the sample just *before* the barrel wraps. Minute particles
      // such as drops may be recycled at the bottom of their travel.
      sample(1-1e-9)
      joints.forEach((g,i)=>{
        if(g.matrixWorld.getMaxScaleOnAxis()<.00005)return
        g.matrixWorld.elements.forEach((x,j)=>{
          if(!(Math.abs(x-initial[i].elements[j])<1e-6))assert.fail(`${v.beat} · ${g.name} jumps at loop`)
        })
      })
      sample(.381)
      const direct=joints.map(g=>g.matrixWorld.clone())
      for(const phase of [.808,.04,1.87,.381])sample(phase)
      joints.forEach((g,i)=>g.matrixWorld.elements.forEach((x,j)=>{
        if(!(Math.abs(x-direct[i].elements[j])<1e-8))assert.fail(`${v.beat} · ${g.name} failed rewind`)
      }))
    } finally { s.dispose() }
  }
  const range=(values:number[])=>`${Math.min(...values)}–${Math.max(...values)}`
  t.diagnostic(`${cuts.length} inventions: ${range(counts)} triangles, ${range(draws)} batches, ${range(moving)} moving links`)
})
