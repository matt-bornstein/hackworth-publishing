import assert from 'node:assert/strict'
import { spawnSync, type SpawnSyncReturns } from 'node:child_process'
import { test, type TestContext } from 'node:test'
import {
  ACESFilmicToneMapping, BufferGeometry, LinearSRGBColorSpace, Mesh, NoToneMapping, PCFShadowMap,
  PointLight, Raycaster, ShaderMaterial, SRGBColorSpace, Vector3, type Object3D, type WebGLRenderer,
} from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { WebGLProgram } from 'three/src/renderers/webgl/WebGLProgram.js'
import type { P } from '../src/furniture/workshop'
import { volumes } from '../src/volumes/library'
import { burrow } from '../src/volumes/peter-pan/burrow'
import { curio } from '../src/volumes/peter-pan/curios'
import { settings } from '../src/volumes/peter-pan/story'
import { illuminate } from '../src/world/atmosphere'
import { mountCurio } from '../src/world/curios'
import { breeze } from '../src/world/garden'
import { clearSegment, walkable } from '../src/world/movement'
import { surfaceDetail } from '../src/world/patina'
import { route } from '../src/world/routes'
import { Stage, type Point } from '../src/world/stage'
import { checkApproach } from './expansion'
import { floorPlan } from './floor-plan'
import { checkLighting } from './lighting'
import { budget } from './scene-budget'
import { arrangements, checkRoomAccess } from './set-dressing'
import { checkEntrance, localStage } from './stage-environment'

function close(a: number,b: number,e=.001) { assert.ok(Math.abs(a-b)<e,`${a} != ${b} ±${e}`) }

// Capture the GLSL ES 3.00 sent to WebGL. When a local validator is
// available also compile both render paths, without starting a browser.
function shaders(s:Stage) {
  const pool=s.live.getObjectByName('Water in the dug earth')
  const heat=s.live.getObjectByName('Updraught · the four tongues')
  assert.ok(pool instanceof Water && heat instanceof Mesh)
  let count=0
  s.scene.traverseVisible(o=>{if(o instanceof PointLight) count++})
  for(const m of [pool.material,heat.material]) for(const screen of [true,false]) {
    assert.ok(m instanceof ShaderMaterial)
    const sources:string[]=[]
    const gl={createProgram(){},createShader(){},compileShader(){},attachShader(){},linkProgram(){},
      shaderSource(_:unknown,code:string) {sources.push(code)}}
    new WebGLProgram({getContext:()=>gl} as unknown as WebGLRenderer,'burrow',{
      vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,defines:m.defines,
      precision:'highp',shaderName:m.name,shaderType:m.type,vertexNormals:true,
      shadowMapEnabled:true,shadowMapType:PCFShadowMap,useFog:m.fog,fog:true,fogExp2:true,
      numDirLights:2,numDirLightShadows:1,numPointLights:count,numPointLightShadows:1,
      numSpotLights:0,numSpotLightMaps:0,numSpotLightShadows:0,numSpotLightShadowsWithMaps:0,
      numHemiLights:1,numRectAreaLights:0,numSunLights:0,numSunLightShadows:0,numLightProbeGrids:0,
      outputColorSpace:screen ? SRGBColorSpace : LinearSRGBColorSpace,
      toneMapping:screen ? ACESFilmicToneMapping : NoToneMapping,
    })
    assert.equal(sources.length,2)
    assert.doesNotMatch(sources.join('\n'),/#include|UNROLLED_LOOP_INDEX|undefined/)
    if (m===pool.material) {
      assert.match(sources[1],/getPointShadow\(pointShadowMap\[ 0 \]/)
      assert.match(sources[1],/getShadow\(directionalShadowMap/)
    }
    if (process.env.GLSLANG_VALIDATOR) for (const [i,input] of sources.entries()) {
      const out:SpawnSyncReturns<string>=spawnSync(process.env.GLSLANG_VALIDATOR,
        ['--stdin','-S',i?'frag':'vert','-l','-Daverage=threeAverage'],{input,encoding:'utf8'})
      assert.ifError(out.error)
      assert.equal(out.status,0,`${out.stdout}\n${out.stderr}`)
    }
  }
}

// Operate the real machinery without the cast or its hand properties.
// In particular, a cup in the action must not hide a discontinuous ledge.
async function set(t: TestContext, beat:'poison'|'fading'|'belief'='poison') {
  localStage(t)
  const visit=settings.flat().find(v=>v.beat===beat)!
  const book=volumes.find(v=>v.id==='peter-pan')!.book
  const s=new Stage(book.settings.flat().find(v=>v.id===visit.id)!)
  t.after(()=>s.dispose())
  s.script={cues:[],details:[],sample(line){
    for (const detail of this.details) detail(line-visit.line,line)
  }}
  const b=burrow(s,visit)
  s.point(visit.line,'The work-basket',-3.04,1.05,.46)
  s.point(visit.turn!,'The little chamber',3.04,-3.91,1.02)
  mountCurio((s,root)=>curio(s,root,visit))(s)
  breeze(s)
  illuminate(s)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  const issues:string[]=[]
  checkApproach(s,floorPlan(s),issues)
  assert.deepEqual(issues,[])
  function ray(from:P,to:P,root:Object3D=s.scene) {
    const origin=new Vector3(...from), delta=new Vector3(...to).sub(origin)
    const reach=delta.length(), r=new Raycaster(origin,delta.normalize(),.00001,reach)
    const solids: Mesh[]=[]
    root.traverseVisible(o=>{if (o instanceof Mesh && !o.material.transparent) solids.push(o)})
    return r.intersectObjects(solids,false)[0]
  }
  function at(x:number,z:number,high=1.2) {
    const hit=ray([x,high,z],[x,-.09,z])
    assert.ok(hit,`nothing below ${x},${z}`)
    return hit.point.y
  }
  return {s,b,ray,at}
}

test('The Never tree, the eight places and the basket actually meet the company',async t=>{
  const {s,b,at}=await set(t,'belief')
  const free = (x:number,z:number)=>walkable(x,z,s.bounds,s.walls)
  const before = s.walls.map(r=>r.slice())
  assert.ok(free(0,0) && free(0,-2.66))
  b.tea(1,0,0)
  s.scene.updateMatrixWorld()
  close(at(0,0),.61)
  assert.ok(!free(0,0))
  b.tea(1,1,1)
  s.scene.updateMatrixWorld()
  close(at(.327,.153),.68)
  for (const [x,y,z] of b.seats) {
    close(at(x,z),y)
    assert.ok(!free(x,z))
  }
  b.tea(0,0,0)
  b.stool(9,1)
  assert.ok(!free(1.59,0) && free(-1.59,0))
  b.stool(9,0)
  b.bed(1)
  s.scene.updateMatrixWorld()
  assert.ok(!free(0,-2.66))
  close(at(1.817,-2.641),.48,.017)
  for(let i=0;i<8;i++) {
    const x=i===7?1.82:-2.28+.55*i
    close(at(x,-3.39),.585,.007)
    b.pillow(i,false)
    close(at(x,-3.39),.48,.017)
    b.pillow(i,true)
  }
  close(at(-3.46,-1.9),.62,.005)
  close(at(3.86,3.05),.38,.007)
  b.cradle(.08)
  b.bed(.53)
  s.scene.updateMatrixWorld()
  const basket=s.live.getObjectByName('Basket cradle')!.getWorldPosition(new Vector3())
  close(basket.x,-3.46+2.662*Math.sin(.08))
  close(basket.y,3.15-2.662*Math.cos(.08))
  b.bed(0)
  b.cradle(0)
  assert.deepEqual(s.walls,before)
  for(let x=-2.45;x<3.6;x+=.125) for(let z=-3.1;z<3.6;z+=.125) {
    assert.ok(free(x,z),`dance floor blocked at ${x},${z}`)
  }
})

test('The short door, the full door and the falling light work in both directions',async t=>{
  const {s,b,ray,at}=await set(t)
  b.bed(1)
  s.scene.updateMatrixWorld()
  for (const [name,[x,,z]] of Object.entries(b.trees)) {
    const roof=ray([x,.03,z],[x,5.67,z])
    assert.ok(!roof,`${name}: ${roof?.object.name} across the vertical bore`)
    if (name==='peter'||name==='slightly') continue
    const foot:P=x>4?[x-1.06,1.22,z]:[x,1.22,z-1.06]
    assert.ok(!ray([x,1.22,z],foot),`${name}: obstructed mouth`)
  }
  close(at(4.12,-.68),1.05)
  // From Slightly’s shaft the face and draught can be seen; the short
  // door intercepts a line to its own room-side catch.
  const sight=ray([4.81,1.63,-.32],[1.82,.742,-3.296])
  assert.ok(!sight,`${sight?.object.name} cuts across the bed at ${sight?.point.toArray()}`)
  assert.ok(!ray([4.65,1.395,-.40],[4.12,1.14,-.68]))
  const low=ray([4.688,.33,-.68],[4.27,.33,-.68])
  assert.match(low.object.name,/Slightly/)
  const closed=low.point.x
  b.slightly(0,.92)
  s.scene.updateMatrixWorld()
  assert.ok(Math.abs(ray([4.688,.33,-.68],[4.27,.33,-.68]).point.x-closed)>.004)
  for(const t of [1,0]) {
    b.peter(t,t); b.slightly(t)
    s.scene.updateMatrixWorld()
    for(const y of [.06,.6,1.075,1.617,1.828]) {
      const hit=ray([4.78,y,-2.28],[3.89,y,-2.28])
      assert.equal(!!hit,!t,`Peter's door at ${y}`)
    }
    assert.equal(!!ray([4.78,.62,-.33],[3.75,.62,-.33]),!t)
  }
  for(const t of [1,0,.77,0,1]) {
    b.fire(t)
    b.lamp(t)
    s.tick(0,s.setting.line+t)
    s.scene.updateMatrixWorld()
    const lamp=checkLighting(s)
    assert.ok(lamp instanceof PointLight)
    assert.match(lamp.name,t>0?/Oil lamp/:/roots/)
    assert.equal(s.live.getObjectByName('Oil wick')!.visible,t>0)
    const light=s.scene.getObjectByName('Firelight on the stockings') as PointLight
    assert.equal(light.intensity>0,t>0)
  }
  assert.equal(s.live.children.filter(o=>o.name==='Flax in the firelight').length,1)
  const source=checkLighting(s).getWorldPosition(new Vector3())
  const head=new Vector3(1.82,.742,-3.296), path=head.clone().sub(source).normalize()
  // Start beyond the lamp's own cage and end just under the tick.
  const start=source.addScaledVector(path,.25),end=head.clone().addScaledVector(path,.62)
  const shade=ray(start.toArray(),end.toArray())
  assert.ok(shade.object.receiveShadow && shade.distance>start.distanceTo(head))
  const fire=s.scene.getObjectByName('Firelight on the stockings')!
  const x=fire.position.x
  b.fire(1,.17)
  assert.ok(fire.position.x<x-.03)
  b.fire(1)
  close(fire.position.x,x)
  b.lamp(.65,.087)
  const point=checkLighting(s).getWorldPosition(new Vector3())
  close(point.x,.6+1.13*Math.sin(.087))
  close(point.y,3.96-1.13*Math.cos(.087))
  shaders(s)
})

test('A bird-cage opening with a real curtain, a reversible bowl and a continuous approach',async t=>{
  const {s,b,ray,at}=await set(t,'fading')
  for(const t of [0,1,0,1]) {
    b.curtains(t)
    b.basin(t)
    s.scene.updateMatrixWorld()
    const hit=ray([3.04,1.036,-3.5],[3.04,1.036,-4.127])
    assert.equal(!!hit,!t)
    if (hit) assert.match(hit.object.name,/Portière/)
    close(at(3.04,-4.115,1.06),.905,.005)
    close(at(3.04,-3.99,1.04),.82,.003)
  }
  for(const name of ['Queen Mab','Puss-in-Boots','Charming the Sixth','Margery and Robin','Tiddlywinks']) {
    assert.ok(s.fixed.children.some(o=>o.name.startsWith(name)),name)
  }
  assert.ok(arrangements(s)>=12)
  b.bed(1)
  b.tea(1,1,1)
  s.scene.updateMatrixWorld()
  const room=floorPlan(s)
  const issues:string[]=[]
  checkEntrance(s,[new Vector3(0,1.08,0)],issues)
  checkRoomAccess(s)
  assert.deepEqual(issues,[])
  // Traverse the ring in both physical directions. The observer's map
  // must agree with the actual stone, wood, projecting lights and foliage.
  const circuit:Point[]=[[0,4.35],[9.02,4.35],[9.02,-.86],[9.02,8.61],[-8,8.61],
    [-8,-3.54],[-9.25,-3.54],[-8,-3.54],[-8,4.35],[0,4.35]]
  for(let i=1;i<circuit.length;i++) {
    const a=circuit[i-1],z=circuit[i]
    assert.ok(room.reaches(...z) && clearSegment(a,z,s.walls),`blocked from ${a} to ${z}`)
    close(at(...z),0,.011)
    for(const y of [.47,1.588,1.92]) {
      const obstruction=ray([a[0],y,a[1]],[z[0],y,z[1]],s.fixed)
      assert.ok(!obstruction,`${obstruction?.object.name} blocks ${a} → ${z} at ${y}`)
    }
  }
  for(const from of [[9.02,-.86],[-9.25,-3.54]] as Point[]) {
    const last=route(s,from,[3.04,-3.91]).at(-1)!
    assert.ok(Math.hypot(last[0]-3.04,last[1]+3.91)<.7)
  }
  assert.ok(!walkable(9.02,-2.12,s.bounds,s.walls))
  assert.ok(ray([9.02,0,-2.12],[9.02,-1,-2.12]).point.y<-.47)
  const cost=budget(s,false)
  t.diagnostic(`${room.area} m² connected · ${JSON.stringify(cost)}`)
  const normals:string[]=[],seen=new Set<BufferGeometry>()
  for (const area of [s.fixed,s.live]) area.traverse(o=>{
    if (!(o instanceof Mesh) || seen.has(o.geometry)) return
    const g:BufferGeometry=o.geometry
    seen.add(g)
    const { position,normal,uv }=g.attributes
    if (!normal) return
    for(const attr of [normal,...(g.morphAttributes.normal??[])]) {
      for(let i=0;i<attr.count;i++) {
        const d=attr.getX(i)**2+attr.getY(i)**2+attr.getZ(i)**2
        if (!(Math.abs(d-1)<.0001)) {
          normals.push(`${o.name} · vertex ${i}`)
          break
        }
      }
    }
    assert.ok(position.array.every(Number.isFinite),o.name)
    if (uv) assert.ok(uv.array.every(Number.isFinite),o.name)
  })
  assert.deepEqual(normals,[])
})
