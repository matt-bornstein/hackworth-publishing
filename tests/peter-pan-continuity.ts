import assert from 'node:assert/strict'
import { Mesh, type Object3D } from 'three'
import type { Stage } from '../src/world/stage'

// Comparing only the cast at the opening and closing marks misses such
// things as a needle left in the previous hand, a second copy of a hat,
// or a piece of furniture with a stale collision box. Do a second pass
// through the middle of each cut on the same live graph, without advancing
// the ambient clock. Allow errors smaller than a hundredth of a millimetre.
export function rewindPerformance(s:Stage) {
  const cues = s.script!.cues
  const prefix = s.setting.line-cues[0][0]
  const mid = prefix+cues[Math.floor(cues.length/2)][0]
  function seek(line:number) {
    s.tick(0,line)
    s.scene.updateMatrixWorld(true)
  }
  function state(node:Object3D) {
    return [...node.matrixWorld.elements,...(node instanceof Mesh ? node.morphTargetInfluences ?? [] : [])]
  }
  function matches(a:number[], b:number[]) {
    return a.length === b.length && a.every((n,i)=>Math.abs(b[i]-n)<1e-5)
  }
  seek(mid)
  const at = new Map<Object3D,number[]>()
  s.live.traverseVisible(node=>at.set(node,state(node)))
  const positions = s.walls.flat(), guide = s.focus.anchor, exposure = s.exposure
  assert.ok(s.film && exposure>0 && Number.isFinite(exposure),`${s.id}: no film response`)
  seek(prefix+cues.at(-1)![0])
  seek(mid)
  assert.ok(matches(s.walls.flat(),positions),`${s.id}: obstacle failed to rewind`)
  assert.ok(s.focus.anchor===guide && s.exposure===exposure,`${s.id}: guide or light changed on rewind`)
  s.live.traverseVisible(node=>{
    const expected = at.get(node)
    assert.ok(expected && matches(state(node),expected),
      `${s.id}: ${node.parent?.name}/${node.name || node.type} changed on reverse seek at ${mid}`)
    at.delete(node)
  })
  assert.equal(at.size,0,`${s.id}: lost a visible part on reverse seek at ${mid}`)
  seek(s.setting.line)
}
