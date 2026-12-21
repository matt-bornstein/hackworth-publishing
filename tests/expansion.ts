import type { TestContext } from 'node:test'
import { Mesh, PerspectiveCamera, Raycaster, SkinnedMesh, Vector3 } from 'three'
import { canSeeCurio } from '../src/world/discovery'
import { clearSegment, walkable } from '../src/world/movement'
import { route } from '../src/world/routes'
import type { Point, Stage } from '../src/world/stage'
import { floorPlan } from './floor-plan'
import original from './original-stages.json' with { type: 'json' }

// For the pre-expansion edition: reachable m², desktop triangles, visible
// rigged actors at the opening cue, then the old [left,right,back,front].
const before: Record<string,number[]> = original

export function survey(t: TestContext, issues: string[]) {
  let area = 0, oldArea = 0, actors = 0, oldActors = 0, tris = 0, oldTris = 0
  const ratios: number[] = []

  function check(s: Stage, triangles: number) {
    const issue = (reason: string) => issues.push(`${s.id}: ${reason}`)
    const [previous,geometry,cast,left,right,back,front] = before[s.id]
    const floor = floorPlan(s)
    const ratio = floor.area/previous
    ratios.push(ratio)
    area += floor.area
    oldArea += previous
    if (ratio<3.55 || ratio>4.55) issue(`connected area is ${ratio.toFixed(2)}× the original`)
    tris += triangles
    oldTris += geometry
    if (triangles <= geometry) issue('no additional geometry')
    let count = 0
    s.live.traverseVisible(o=>{ if (o instanceof SkinnedMesh && o.name==='Face') count++ })
    actors += count
    oldActors += cast
    if (count < cast) issue(`lost ${cast-count} performers`)
    if (s.secret) {
      const { x,z } = s.secret
      if (x>=left && x<=right && z>=back && z<=front) issue('discovery inside the old set')
    }
    checkApproach(s,floor,issues)
  }

  function report() {
    t.diagnostic(`Reachable floor: ${oldArea.toFixed(2)} → ${area.toFixed(2)} m² ` +
      `(${(area/oldArea).toFixed(3)}× total, ${Math.min(...ratios).toFixed(3)}–${Math.max(...ratios).toFixed(3)}× per visit)`)
    t.diagnostic(`Entrance totals: ${oldTris} → ${tris} triangles; ${oldActors} → ${actors} visible rigged performers`)
  }

  return { check,report }
}

// New titles have no historical footprint to compare against. Apply the
// same physical route, floor and sightline tests to their finished sets.
export function checkApproach(s: Stage, floor: ReturnType<typeof floorPlan>, issues: string[]) {
  const issue = (reason: string) => issues.push(`${s.id}: ${reason}`)
  const solids: Mesh[] = [], decks: Mesh[] = []
  let relief = false
  s.fixed.traverseVisible(o=>{
    if (!(o instanceof Mesh) || o.material.transparent || o.material.alphaTest) return
    solids.push(o)
    if (o.material.customProgramCacheKey().startsWith('hand-finish:')) relief = true
  })
  if (!relief) issue('missing detail textures on the set')
  if (!s.secret || !s.discovery) return issue('no discovery')
  const { x,y,z,yaw,footprint } = s.secret
  const [l,r,b,f] = footprint
  // The physical top is 0.847 × 0.732 m, just inside the reserved space.
  if (s.walls.some(w => w!==footprint && w[0]<r-.035 && w[1]>l+.035 && w[2]<f-.035 && w[3]>b+.035)) {
    issue('discovery overlaps another footprint')
  }

  // Test the approach from the front of the actual desk, not a point on
  // the opposite side of a wall, or the desk's own blocked footprint.
  const frontRow: Point = [x+1.45*Math.sin(yaw),z+1.45*Math.cos(yaw)]
  if (!walkable(...frontRow,s.bounds,s.walls) || !floor.reaches(...frontRow)) issue('no walk-up view')
  let last = s.start
  for (const point of route(s,s.start,frontRow)) {
    if (!clearSegment(last,point,s.walls)) issue('route cuts through scenery')
    last = point
  }
  if (Math.hypot(last[0]-frontRow[0],last[1]-frontRow[1])>.3) issue('walk ends short')
  const camera = new PerspectiveCamera(59,1.6,.04,420)
  const target = new Vector3(x,y+1.09,z)
  function look([u,v]: Point) {
    camera.position.set(u,s.heightAt(u,v)+1.588,v)
    camera.lookAt(target)
    camera.updateMatrixWorld()
    return canSeeCurio(s,camera)
  }
  if (look(s.start)) issue('discovery revealed from the entrance')
  if (!look(frontRow)) issue('no reveal at the front of the desk')
  const eye = camera.position
  const ray = new Raycaster(eye,target.clone().sub(eye).normalize(),.01,target.distanceTo(eye)-.02)
  if (ray.intersectObjects(solids,false).length) issue('solid scenery obscures the miniature')
  ray.ray.direction.set(0,-1,0)
  ray.far = 1.88
  // Some roads and bridge decks roll past a stationary vehicle.
  s.live.traverseVisible(o=>{
    if (o instanceof Mesh && !(o instanceof SkinnedMesh) && o.receiveShadow) decks.push(o)
  })
  const ground = ray.intersectObjects(solids,false)[0] ?? ray.intersectObjects(decks,false)[0]
  if (!ground || ground.distance<1.298) issue('approach has no usable floor')
}
