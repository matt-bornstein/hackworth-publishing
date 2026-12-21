import assert from 'node:assert/strict'
import { FogExp2, Group, Mesh, MeshBasicMaterial, Vector3 } from 'three'
import type { Stage } from '../src/world/stage'
import { walkable } from '../src/world/movement'

/** Flood the same collision rectangles used by keyboard, joystick and guide
 * movement. An actor or prop can be inside furniture, so the target is the
 * observation distance used by the guide, not the object's own coordinates. */
export function checkRoomAccess(stage: Stage) {
  const [left, right, back, front] = stage.bounds
  const [x,z] = stage.start
  const interval = .1
  const cols = Math.ceil((right-left) / interval) + 2
  const rows = Math.ceil((front-back) / interval) + 2
  const visited = new Set<number>()
  const queue: number[] = []
  const targets = stage.directions.map(target => ({
    name: target.label, position: target.anchor.getWorldPosition(new Vector3()),
  }))
  const baseX = x-Math.floor((x-left)/interval)*interval
  const baseZ = z-Math.floor((z-back)/interval)*interval
  const visit = (c: number, r: number) => {
    if (c < 0 || c >= cols || r < 0 || r >= rows) return
    const index = c+r*cols
    if (visited.has(index)) return
    visited.add(index)
    const u = baseX+c*interval, v = baseZ+r*interval
    if (!walkable(u,v,stage.bounds,stage.walls)) return
    queue.push(index)
    for (let i=targets.length-1; i>=0; i--) {
      const p = targets[i].position
      if (Math.hypot(u-p.x,v-p.z) <= 2.6) targets.splice(i,1)
    }
  }
  visit(Math.round((x-baseX)/interval),Math.round((z-baseZ)/interval))
  for (let i=0; i<queue.length && targets.length; i++) {
    const c = queue[i] % cols, r = Math.floor(queue[i]/cols)
    visit(c-1,r)
    visit(c+1,r)
    visit(c,r-1)
    visit(c,r+1)
  }
  assert.deepEqual(targets.map(target=>target.name), [], `Unreachable indoor marks in ${stage.id}`)
}

export function checkHorizon(stage: Stage, plates: Set<string>) {
  const fog = stage.scene.fog
  assert.ok(fog instanceof FogExp2)
  const obscured = 1 - Math.exp(-((fog.density * 40) ** 2))
  assert.ok(obscured < .14, `${stage.id}: the middle distance is lost in haze`)
  let count = 0
  stage.scene.traverse(o => {
    if (!(o instanceof Mesh) || !o.name.startsWith('Horizon · ')) return
    const mat = o.material
    assert.ok(mat instanceof MeshBasicMaterial && !mat.fog && mat.map && mat.alphaTest > 0)
    plates.add(mat.map.name)
    count++
    const p = o.geometry.attributes.position
    for (let i=0;i<p.count;i++) {
      const v = new Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
      assert.ok(v.length() < 220 && Math.hypot(v.x,v.z) > 55, `${stage.id}: backdrop outside sky or too close`)
    }
  })
  assert.ok(stage.id === 'lift' ? count === 0 : count >= 1, `${stage.id}: missing exterior plate`)
}

export function arrangements(stage: Stage) {
  // The parent is the footprint or mounting point. Its named drawing group
  // remains addressable after the solid meshes are batched by finish.
  return stage.fixed.children.filter(g =>
    g instanceof Group && g.name && g.children.some(child => child instanceof Group && child.name === g.name)
  ).length
}
