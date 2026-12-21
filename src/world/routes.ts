import type { Point, Stage } from './stage'
import { clearance, clearSegment, walkable } from './movement'

const { min, max, floor, ceil, round, hypot } = Math
const stride = .18 // narrower than the observer's diameter, even on a paper-thin wall
type Plan = Pick<Stage, 'bounds' | 'walls'>

type Grid = { w: number; d: number; solid: Uint8Array; queue: Int32Array; parent: Int32Array }
const maps = new WeakMap<Plan, Grid>()

// Reuse the search buffers, not the obstacles: crossing traffic can open
// one path and close another between two walks on the very same stage.
function chart(plan: Plan) {
  const { bounds:[l,h,b,f], walls } = plan
  const w = floor((h-l)/stride)+1, d = floor((f-b)/stride)+1
  let map = maps.get(plan)
  if (!map || map.w !== w || map.d !== d) {
    map = { w, d, solid: new Uint8Array(w*d), queue: new Int32Array(w*d), parent: new Int32Array(w*d) }
    maps.set(plan,map)
  }
  const { solid } = map
  solid.fill(0)
  for (const [x1,x2,z1,z2] of walls) {
    const first = max(0,ceil((x1-clearance-l)/stride))
    const last = min(w-1,floor((x2+clearance-l)/stride))
    const back = max(0,ceil((z1-clearance-b)/stride))
    const front = min(d-1,floor((z2+clearance-b)/stride))
    if (first > last) continue
    for (let k=back; k<=front; k++) solid.fill(1,k*w+first,k*w+last+1)
  }
  return map
}

// Search from the visitor, not the destination. A guide can point to an
// occupied chair, a moving vehicle, or a lighthouse beyond the water. In
// those cases stop at the closest *reachable* viewpoint.
function detour(plan: Plan, from: Point, goal: Point) {
  const [l,,b] = plan.bounds
  const { w,d,solid,queue,parent } = chart(plan)
  const [x,z] = from, [u,v] = goal
  const j = round((x-l)/stride), k = round((z-b)/stride)
  parent.fill(-1)
  let tail = 0, nearest = -1, closest = (x-u)**2+(z-v)**2
  const point = (a: number, c: number): Point => [l+a*stride,b+c*stride]
  function visit(i: number, previous: number) {
    if (solid[i] || parent[i] !== -1) return
    parent[i] = previous
    queue[tail++] = i
  }
  for (let r=max(0,k-1); r<=min(d-1,k+1); r++) {
    for (let c=max(0,j-1); c<=min(w-1,j+1); c++) {
      if (clearSegment(from,point(c,r),plan.walls)) visit(r*w+c,-2)
    }
  }
  for (let i=0; i<tail; i++) {
    const index = queue[i], c = index%w, r = floor(index/w)
    const distance = (l+c*stride-u)**2+(b+r*stride-v)**2
    if (distance < closest) {
      nearest = index
      closest = distance
      if (distance < stride*stride*.51) break
    }
    if (c>0) visit(index-1,index)
    if (c+1<w) visit(index+1,index)
    if (r>0) visit(index-w,index)
    if (r+1<d) visit(index+w,index)
  }
  if (nearest < 0) return []
  const turns: Point[] = []
  let heading = 0
  for (let i=nearest; i>=0; i=parent[i]) {
    if (!heading || parent[i]<0 || heading !== parent[i]-i) turns.push(point(i%w,floor(i/w)))
    heading = parent[i]-i
  }
  // Include the exact endpoint when simplifying. Otherwise its final
  // fraction of a grid cell would consume the entire viewing distance.
  if (walkable(u,v,plan.bounds,plan.walls) && clearSegment(turns[0],goal,plan.walls)) turns.unshift(goal)
  // String-pull the grid path so the visitor walks diagonally through a
  // doorway instead of following each little axis-aligned step.
  const result: Point[] = []
  let origin = from
  for (let i=turns.length-1; i>=0; i--) {
    while (i>0 && clearSegment(origin,turns[i-1],plan.walls)) i--
    origin = turns[i]
    result.push(origin)
  }
  return result
}

export function route(plan: Plan, from: Point, goal: Point, standOff = 0): Point[] {
  const points = walkable(...goal,plan.bounds,plan.walls) && clearSegment(from,goal,plan.walls)
    ? [goal] : detour(plan,from,goal)
  if (standOff && points.length) {
    // Do not subtract the approach distance across a wall or around a corner.
    const end = points.at(-1)!, start = points.at(-2) ?? from
    const remaining = standOff - hypot(end[0]-goal[0],end[1]-goal[1])
    if (remaining > 0) {
      points.pop()
      const dx = start[0]-end[0], dz = start[1]-end[1]
      const f = remaining/hypot(dx,dz)
      if (f < 1) points.push([end[0]+dx*f,end[1]+dz*f])
    }
  }
  return points
}
