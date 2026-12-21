import type { Stage, Point } from '../stage'
import { type House, house } from '../architecture'
import { carSize } from '../../vehicles'
import { motor } from '../acting'
import { hedge, palm, tree, urn } from '../garden'
import { standard } from '../grounds/forge'

const { abs, sin, cos, min, max } = Math

/** Project a local plan onto the observer's axis-aligned collision grid.
 * Clip oblique walls into strips: a single AABB would swallow the path
 * between Nick's fence and the belfry, or the walk behind the chapel. */
export function footprint(s: Stage, x: number, z: number, w: number, d: number, yaw = 0) {
  const a = sin(yaw), b = cos(yaw)
  const width = abs(b)*w + abs(a)*d, depth = abs(b)*d + abs(a)*w
  if (min(abs(a),abs(b)) < .001 || max(width,depth) < 1.6) {
    s.block(x,z,width,depth)
    return
  }
  const corners = [[-1,-1], [1,-1], [1,1], [-1,1]].map(([u,v]) =>
    [x+(u*b*w+v*a*d)/2, z+(v*b*d-u*a*w)/2])
  const count = Math.ceil(depth/.35)
  for (let j = 0; j < count; j++) {
    const lo = z + depth*(j/count-.5), hi = lo+depth/count
    const xs: number[] = []
    corners.forEach(([u,v],i) => {
      if (v >= lo && v <= hi) xs.push(u)
      const [p,q] = corners[(i+1)%4]
      for (const edge of [lo,hi]) {
        if (edge >= min(v,q) && edge <= max(v,q)) xs.push(u+(p-u)*(edge-v)/(q-v))
      }
    })
    s.block((min(...xs)+max(...xs))/2,(lo+hi)/2,max(...xs)-min(...xs),hi-lo)
  }
}

/** The plan origin, like the joinery, is the front door facing local +Z. */
export function site(s: Stage, x: number, z: number, yaw: number) {
  const a = sin(yaw), b = cos(yaw)
  const at = (u: number, v: number): Point => [x+u*b+v*a, z+v*b-u*a]
  const solid = (u: number, v: number, w: number, d: number) => footprint(s,...at(u,v),w,d,yaw)
  const landing = (height: (u: number, v: number) => number) => {
    const floor = s.heightAt
    s.heightAt = (p,q) => max(floor(p,q),height((p-x)*b-(q-z)*a,(q-z)*b+(p-x)*a))
  }
  const steps = (width = 6.16, reach = 1.95) => landing((u,v) => {
    for (let j=2; j>=0; j--) {
      if (v>0 && v<=reach-.375*j && abs(u)<width/2-.24*j) return .12*(1+j)
    }
    return 0
  })
  return { at, solid, landing, steps }
}

export function estate(s: Stage, type: Exclude<House,'fay'>, x: number, z: number, yaw = 0, bright = false) {
  const { solid, landing, steps } = site(s,x,z,yaw)
  if (type === 'nick') {
    solid(0,-2.466,9.25,5.7)
    for (const k of [-1,1]) {
      solid(k*2.58,1.83,2.94,.46)
      solid(k*3.8,.91,.33,1.84)
      solid(k*2.57,.3,1.98,.51)
    }
    landing((u,v) => abs(u)<4.18 && v>=0 && v<2.04 ? .134 : abs(u)<1.24 && v>2 && v<2.33 ? .076 : 0)
  } else {
    steps()
    if (type === 'gatsby') {
      solid(0,-4.25,25.31,7.95)
      solid(0,-4.18,7.25,9.03)
      solid(-11.2,-.95,4.79,4.79)
      solid(10.4,-.081,4.56,1.348)
      solid(10.4,.878,3.36,1.096)
      for (const k of [-1,1]) solid(2.277*k,1.405,.84,.84)
    } else {
      solid(0,-4.22,21.8,8.13)
      solid(0,-4.53,9.62,9.85)
      // Unlatched French casements swing into the walk along each wing.
      for (const k of [-1,1]) {
        if (!bright) {
          solid(k*6.11,-.108,1.606,.733)
          solid(k*2.942,.332,1.601,.636)
        }
        solid(k*10.706,-4.208,.722,1.682)
      }
      for (const u of [-3.8,-1.58,1.58,3.8]) solid(u,2.38,1.016,1.016)
    }
  }
  return house(s.fixed,type,x,z,yaw,bright)
}

export function parked(...args: Parameters<typeof motor>) {
  const [s,kind,x,z,yaw] = args
  footprint(s,x,z,...carSize(kind),yaw)
  return motor(...args)
}

export function oak(s: Stage, x: number, z: number, h: number, autumn = false) {
  s.block(x,z,.079*h,.079*h)
  return tree(s.fixed,x,z,h,autumn)
}

export function clipped(s: Stage, x: number, z: number, length: number, h: number, yaw = 0) {
  footprint(s,x,z,length,.72,yaw)
  return hedge(s.fixed,x,z,length,h,yaw)
}

export function planter(s: Stage, x: number, z: number, fronds = false) {
  s.block(x,z,fronds ? .51 : .71,fronds ? .51 : .71)
  return (fronds ? palm : urn)(s.fixed,x,z)
}

export function lamppost(s: Stage, x: number, z: number, on: boolean, triple = false) {
  s.block(x,z,.42,.42)
  standard(s.fixed,x,z,on,triple)
  if (on) s.lightAt(x,triple ? 2.53 : 2,z,0xffc079,triple ? 12 : 7,7)
}
