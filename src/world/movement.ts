import type { Point, Rect } from './stage'

export const clearance = .127

export function walkable(x: number, z: number, bounds: Rect, walls: Rect[]) {
  const [left, right, back, front] = bounds
  if (x < left || x > right || z < back || z > front) return false
  const r = clearance
  return !walls.some(([l, h, b, f]) => x > l - r && x < h + r && z > b - r && z < f + r)
}

// A continuous segment test catches thin partitions and the space occupied
// by the viewer on the inside of a turn. Endpoints are in the same floor.
export function clearSegment([x,z]: Point, [u,v]: Point, walls: Rect[], r = clearance, ignore?: Rect) {
  const dx = u-x, dz = v-z
  for (const wall of walls) {
    if (wall===ignore) continue
    const [l,h,b,f] = wall
    if (Math.max(x,u) <= l-r || Math.min(x,u) >= h+r ||
        Math.max(z,v) <= b-r || Math.min(z,v) >= f+r) continue
    if (!dx || !dz) return false
    const a = (l-r-x)/dx, c = (h+r-x)/dx, e = (b-r-z)/dz, g = (f+r-z)/dz
    if (Math.max(Math.min(a,c),Math.min(e,g)) < Math.min(Math.max(a,c),Math.max(e,g))) return false
  }
  return true
}

// Keep the observer out of scenery while allowing sliding along walls.
export function move(pos: Point, dx: number, dz: number, bounds: Rect, walls: Rect[]): Point {
  let [x, z] = pos
  if (!dx && !dz) return pos
  // Follow a clear diagonal exactly. Splitting it into X then Z advances
  // can graze the inside corner of a door even when the segment is clear.
  const next: Point = [x+dx,z+dz]
  if (walkable(...next,bounds,walls) && clearSegment(pos,next,walls)) return next
  const steps = Math.ceil(Math.hypot(dx, dz) / .1)
  for (let i = 0; i < steps; i++) {
    if (walkable(x + dx / steps, z, bounds, walls)) x += dx / steps
    if (walkable(x, z + dz / steps, bounds, walls)) z += dz / steps
  }
  return [x, z]
}
