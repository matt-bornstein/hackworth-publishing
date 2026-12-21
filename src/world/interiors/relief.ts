import * as T from 'three'
import type { Paint } from '../../furniture/finishes'
import { mix, type P, type Workshop, type XY } from '../../furniture/workshop'
import { craft } from './studio'

export type Mount = { at: P; yaw?: number; roll?: number; scale?: P; light?: number }

/** Make each mould once per finish, even when the normal static batch
 * would merge its geometry with other models in the same wood or brass. */
export function castings(
  parent: T.Object3D, title: string, mounts: Mount[], draw: (m: Workshop) => void,
  shadow = true, surface?: T.Material,
) {
  if (!mounts.length) return
  const prototype = craft(new T.Group(), title, draw)
  const matrix = new T.Matrix4(), angle = new T.Euler(), size = new T.Vector3(), tint = new T.Color()
  for (const part of prototype.children) {
    if (!(part instanceof T.Mesh)) continue
    const batch = new T.InstancedMesh(part.geometry, surface ?? part.material, mounts.length)
    batch.name = 'Relief · ' + title
    batch.castShadow = shadow && part.castShadow
    batch.receiveShadow = true
    for (const [i, { at, yaw = 0, roll = 0, scale, light }] of mounts.entries()) {
      matrix.makeRotationFromEuler(angle.set(0, yaw, roll)).setPosition(...at)
      if (scale) matrix.scale(size.set(...scale))
      batch.setMatrixAt(i, matrix)
      if (light !== undefined) batch.setColorAt(i, tint.setScalar(light))
    }
    parent.add(batch)
  }
}

/** A continuous horizontal run of moulding, viewed from local +Z. Each
 * sample is its height, projection from the face, and recess tone. */
export type Section = [height: number, depth: number, shade: number][]
export function run(m: Workshop, paint: Paint, [x,y,z]: P, width: number, shape: Section) {
  m.patch(paint, 1, shape.length - 1, (u,_v,_i,j) => {
    const [h,d,light] = shape[j]
    return [x+(u-.5)*width, y+h, z+d, light, x+u*width, y+1.73*h]
  })
}

/** Parallel inset loops for a convex, clockwise mould. The intersection of
 * the offset edge lines gives the correct mitre even for acute angles. */
function mitres(path: XY[]): XY[] {
  const normals = path.map<XY>(([x,z],i) => {
    const [a,b] = path[(i+1)%path.length], len = Math.hypot(x-a,z-b)
    return [(b-z)/len, (x-a)/len]
  })
  return normals.map(([x,z],i) => {
    const [a,b] = normals[(i+path.length-1)%path.length]
    const d = 1+x*a+z*b
    return [(a+x)/d, (b+z)/d]
  })
}

/** Dressed face of a stone, board or piece of marquetry. The edge curves
 * meet with hard normals at the corners. No buried base faces. */
export function dressed(
  m: Workshop, paint: Paint, plan: XY[], y: number, depth: number, bevel: number,
  uv: (x: number, z: number) => XY = (x,z) => [x,-z],
) {
  const slope = mitres(plan)
  const shoulder = Math.min(bevel, depth * .86)
  const offsets = [0, 0, bevel*.147, bevel*.493, bevel]
  const heights = [-depth, -shoulder, -shoulder*.5, -shoulder*.109, 0]
  const light = [.29, .48, .746, .97, 1]
  const point = (i: number, d: number): XY => [
    plan[i][0] + slope[i][0]*d, plan[i][1] + slope[i][1]*d,
  ]
  for (let i=0; i<plan.length; i++) {
    m.patch(paint, 1, 4, (_u,_v,k,j) => {
      const [x,z] = point((i+k)%plan.length, offsets[j])
      return [x, y+heights[j], z, light[j], ...uv(x,z)]
    })
  }
  m.face(paint, [0,y,0], plan.map((_,i) => point(i,bevel)), false, uv)
}

/** Raised-and-fielded panel, not a flat rectangle painted darker at the
 * edges. From the sticking at the frame it falls into a groove, climbs
 * across the bevel, and rolls over a fine quirk onto the raised table. */
export function raised(
  m: Workshop, paint: Paint, [x,y,z]: P, w: number, h: number, lift: number,
) {
  const rise = Math.min(lift, Math.min(w,h)*.102)
  const profile = [
    [0,0,.36],[.25,.14,.59],[.41,.22,.84],[.58,.21,.78],[.7,.08,.41],
    [.84,.06,.46],[1.07,.184,.76],[2.17,.81,.93],[2.28,.92,1.02],
    [2.42,.95,.87],[2.55,.89,.72],[2.69,.97,.95],[2.91,1,1],
  ]
  const corners = [[-1,1],[1,1],[1,-1],[-1,-1],[-1,1]]
  const vertex = (i: number, j: number): P => {
    const [d,r] = profile[j], [a,b] = corners[i]
    return [x+a*(w*.5-d*rise), y+b*(h*.5-d*rise), z+r*rise]
  }
  for (let edge=0; edge<4; edge++) {
    m.patch(paint, 1, profile.length-1, (_u,_v,i,j) => {
      const [u,v,d] = vertex(edge+i,j)
      return [u,v,d,profile[j][2],v,u*1.26]
    }, false, true)
  }
  const [l,t,d] = vertex(0,profile.length-1), [r,b] = vertex(2,profile.length-1)
  m.patch(paint, 1, 1, (u,v) => {
    const px = mix(l,r,u), py = mix(b,t,v)
    return [px,py,d,1,py,px*1.26]
  })
}
