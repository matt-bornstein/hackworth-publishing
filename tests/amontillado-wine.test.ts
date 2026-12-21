import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CatmullRomCurve3, Line3, Quaternion, SkinnedMesh, Vector3, type Object3D } from 'three'
import { Duet } from '../src/volumes/amontillado/direction'
import { point, vec, type Player } from '../src/volumes/amontillado/players'
import { volumes } from '../src/volumes/library'
import { buildStage } from '../src/world/production'
import { localStage } from './stage-environment'

const visits = volumes.find(v=>v.id==='amontillado')!.book.settings[0]

// A 4 mm witness inside the flagon's irregular 5–8 mm glass loop. A
// finger can miss the straight part of the neck and still cross this.
const curve = new CatmullRomCurve3([
  vec(0,.104,-.013),vec(0,.104,-.024),vec(0,.096,-.041),vec(0,.064,-.066),
  vec(0,.020,-.074),vec(0,-.024,-.069),vec(0,-.052,-.054),vec(0,-.069,-.034),
]).getPoints(32)
const loop = curve.slice(1).map((end,i)=>new Line3(curve[i],end))

function skin(player: Player, part: string, joints: RegExp) {
  const mesh = player.part(part)
  assert.ok(mesh instanceof SkinnedMesh)
  const { skinIndex } = mesh.geometry.attributes
  const vertices = [...new Set<number>(mesh.geometry.index!.array)].filter(i=>
    joints.test(mesh.skeleton.bones[skinIndex.getX(i)].name))
  assert.ok(vertices.length>100)
  return { mesh,vertices }
}

function clearance(bottle: Object3D, samples: ReturnType<typeof skin>[], flagon: boolean, sealed: boolean) {
  const local = bottle.matrixWorld.clone().invert()
  const p = new Vector3(), foot = new Vector3()
  let gap = Infinity
  for (const {mesh,vertices} of samples) {
    const transform = local.clone().multiply(mesh.matrixWorld)
    for (const i of vertices) {
      mesh.getVertexPosition(i,p).applyMatrix4(transform)
      if (p.y<-.17 || p.y>(sealed ? .20 : .144)) continue
      const radius = p.y<-.056 ? .081 : p.y>.14 && sealed ? .02 : .0165
      gap = Math.min(gap,Math.hypot(p.x,p.z)-radius)
      if (flagon && Math.abs(p.x)<.01 && p.z<-.012) {
        for (const line of loop) {
          line.closestPointToPoint(p,true,foot)
          gap = Math.min(gap,foot.distanceTo(p)-.004)
        }
      }
    }
  }
  return gap
}

for (const kind of ['Medoc','De Grave'] as const) {
  test(`${kind} · the fitted grasp clears the glass from the rack to the last release`,async t=>{
    localStage(t)
    const flagon = kind==='De Grave'
    const [reach,take,snap,meet,land,end] = flagon
      ? [53.69,53.898,54.038,54.154,60.71,61.04]
      : [37.731,37.912,38.14,39.29,43.114,43.272]
    const direct = flagon ? 54.818 : 43.147
    const s = await buildStage(visits[flagon ? 5 : 3],10000+direct)
    t.after(()=>s.dispose())
    const r = s.script
    assert.ok(r instanceof Duet)
    const { m,f } = r
    const bottle = s.live.getObjectByName(`Vintage · ${kind}`)!
    const neck = s.live.getObjectByName(`Glass · ${kind} neck`)!
    const hand = /^(hand|f[1-5][1-3])R$/
    const his = [skin(m,'Face',hand)]
    const guest = [skin(f,'Face',hand),skin(f,'Garnet setting',/^f41R$/)]
    const head = skin(f,'Face',/^(head|neck)$/)
    const sockets = [bottle,neck,...[his[0],guest[0]].flatMap(({mesh})=>
      mesh.skeleton.bones.filter(b=>hand.test(b.name)))]
    const pose = ()=>sockets.map(o=>({p:point(o),q:o.getWorldQuaternion(new Quaternion())}))
    const entry = pose()
    function seek(p: number) {
      s.tick(0,10000+p)
      s.scene.updateMatrixWorld()
    }
    function sweep(a:number,b:number,steps:number,parts:typeof his) {
      for (let i=0; i<=steps; i++) {
        const p = a+(b-a)*i/steps
        seek(p)
        const gap = clearance(bottle,parts,flagon,p<snap)
        assert.ok(gap>=0,`${kind} at ${p}: ${-gap*1000} mm through the glass`)
      }
    }
    sweep(reach,take,40,his)
    assert.ok(bottle.position.distanceTo(vec(-1.33,.985,.24))<.0001)
    assert.ok(point(bottle).distanceTo(m.grip('right'))<.0001)
    assert.equal(neck.parent,bottle)
    seek(snap)
    assert.equal(neck.parent,s.live)
    assert.ok(bottle.position.distanceTo(vec(-1.338,1.013,.315))<.0001)
    if (flagon) {
      sweep(54.106,meet,30,his)
      sweep(54.206,54.441,22,guest)
      sweep(54.655,54.825,80,[...guest,head])
      for (const u of [0,.25,.5,.75,1]) {
        seek(54.655+.17*u)
        const expected = vec(.233+.116*Math.sin(Math.PI*u),1.682+4*u*(1-u)*.476,-.176)
        assert.ok(bottle.position.distanceTo(expected)<.0001)
        assert.ok(bottle.quaternion.angleTo(new Quaternion().setFromAxisAngle(vec(1,0,0),-2*Math.PI*u))<.0001)
        if (!u || u===1) assert.ok(f.grip('right').distanceTo(expected)<.0001)
        else assert.ok(f.grip('right').distanceTo(expected)>.3)
      }
      sweep(60,land,32,guest)
    }
    const rest = flagon ? vec(.848,.17,-.493) : vec(-1.336,1.07,.235)
    seek(land)
    assert.ok(point(bottle,0,flagon ? .082 : 0).distanceTo((flagon ? f : m).grip('right'))<.0001)
    sweep(land,end,44,flagon ? guest : his)
    assert.ok(bottle.position.distanceTo(rest)<.0001)

    // Include the fingertips, not just the hand node, on both sides
    // of every pickup, reparenting, flight and stationary handoff.
    for (const p of [reach,take,snap,meet,land,end,...(flagon ?
      [54.106,54.133,54.206,54.655,54.74,54.825,60,60.093,60.54] : [39.83,42.04,42.282])]) {
      seek(p-1e-7)
      const before = pose()
      seek(p+1e-7)
      for (const [j,o] of sockets.entries()) {
        assert.ok(point(o).distanceTo(before[j].p)<.002 &&
          o.getWorldQuaternion(new Quaternion()).angleTo(before[j].q)<.01,`${o.name} snaps at ${p}`)
      }
    }
    seek(direct)
    assert.deepEqual(pose(),entry)
  })
}
