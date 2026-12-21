import assert from 'node:assert/strict'
import { SkinnedMesh, SpotLight, Vector3 } from 'three'
import type { BoundVisit } from '../src/volumes/edition'
import { buildStage } from '../src/world/production'
import type { Stage } from '../src/world/stage'
import { checkApproach } from './expansion'
import { floorPlan } from './floor-plan'
import { checkCastPath, checkLighting } from './lighting'
import { budget } from './scene-budget'
import { arrangements, checkHorizon, checkRoomAccess } from './set-dressing'
import { checkEntrance } from './stage-environment'

/** One production at a time. Do not keep references to the loaded scenery
 * in the report: some of these scores contain hundreds of individual sets. */
export async function tour(visit: BoundVisit, issues: string[], rehearse: (stage: Stage) => void) {
  const s=await buildStage(visit)
  try {
    s.scene.updateMatrixWorld()
    const faces: SkinnedMesh[]=[]
    s.live.traverseVisible(node=>{
      if (node instanceof SkinnedMesh && node.name==='Face') faces.push(node)
    })
    const eyes=faces.map(face=>face.skeleton.getBoneByName('eyeL')!.getWorldPosition(new Vector3()))
    assert.deepEqual(s.directions.map(d=>d.line),visit.turn ? [visit.line,visit.turn] : [visit.line])
    // A ship or a machine can be the only subject of the shot.
    // Check its real guide mark in lieu of a face.
    if (!eyes.length) {
      const {anchor,y}=s.directions[0]
      const point=anchor.getWorldPosition(new Vector3())
      eyes.push(point.clone().add(new Vector3(0,y,0)))
      if (point.y>.25) eyes.push(point)
    }
    checkEntrance(s,eyes,issues)
    if (visit.horizon!=='custom') checkHorizon(s,new Set())
    if (s.inside) {
      checkRoomAccess(s)
      assert.ok(arrangements(s)>=3,'missing room furnishings')
    }
    const lamp=checkLighting(s)
    assert.ok(lamp?.castShadow && lamp.name,'missing practical light')
    if (lamp instanceof SpotLight && faces.length) checkCastPath(s,lamp)
    const floor=floorPlan(s)
    assert.ok(floor.area>30,`only ${floor.area} m² of connected floor`)
    const cost=budget(s,false)
    assert.ok(Number.isSafeInteger(cost.total) && cost.inView>0 && cost.sets>50000 && cost.shadow>0)
    checkApproach(s,floor,issues)
    assert.ok(s.discovery?.title && s.discovery.joke)
    for (const time of [0,1.2,5.7,7.1,12.4]) {
      const at=time===5.7 || time===7.1 ? visit.turn ?? visit.line : visit.line
      s.tick(time-s.elapsed,at)
      s.scene.updateMatrixWorld()
      const target=s.directions.findLast(d=>d.line<=at)!
      assert.ok(target.label && target.anchor.getWorldPosition(new Vector3()).toArray().every(Number.isFinite))
      assert.ok(faces.every(face=>face.skeleton.bones.every(b=>b.matrixWorld.elements.every(Number.isFinite))))
      assert.ok(s.live.matrixWorld.elements.every(Number.isFinite))
    }
    rehearse(s)
    return { area:floor.area, actors:faces.length, triangles:cost.total, spot:lamp instanceof SpotLight,
      title:s.discovery.title, joke:s.discovery.joke, cost }
  } finally {
    s.dispose()
  }
}
