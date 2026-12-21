import {
  BufferGeometry, DynamicDrawUsage, Float32BufferAttribute, Mesh, Quaternion, Vector3,
  type Material, type Object3D,
} from 'three'
import { sequence, tau } from '../../../furniture/workshop'

/** A small deforming sweep for the two kinds of thread in the nursery.
 * Keep the seam when a strand bends back over itself. Frames are transported
 * down this sample's centreline, never carried over from a previous pose. */
export function strand(parent: Object3D, name: string, finish: Material, steps: number, plies = false) {
  const sides = plies ? 15 : 12, row = sides + 1
  const g = new BufferGeometry(), count = row * (steps + 1)
  const attribute = (key: string, size: number) => {
    const a = new Float32BufferAttribute(new Float32Array(count * size), size).setUsage(DynamicDrawUsage)
    g.setAttribute(key, a)
    return a
  }
  const position = attribute('position', 3), normal = attribute('normal', 3), uv = attribute('uv', 2)
  const indices = []
  for (let i = 0; i < steps; i++) for (let j = 0; j < sides; j++) {
    const k = i * row + j
    indices.push(k, k + 1, k + row, k + row + 1, k + row, k + 1)
  }
  g.setIndex(indices)
  const mesh = new Mesh(g, finish)
  mesh.name = name
  mesh.receiveShadow = mesh.castShadow = !finish.transparent
  parent.add(mesh)
  const points = sequence(steps + 1, () => new Vector3())
  const shaft = new Vector3(), rim = new Vector3(), second = new Vector3()
  const prior = new Vector3(), q = new Quaternion(), n = new Vector3()

  function shape(path: (u: number, out: Vector3) => void, radius: (u: number) => number) {
    for (let i = 0; i <= steps; i++) path(i / steps, points[i])
    let length = 0
    for (let i = 0; i <= steps; i++) {
      const p = points[i]
      shaft.subVectors(points[Math.min(steps, i + 1)], points[Math.max(0, i - 1)])
      if (shaft.lengthSq() < 1e-16) shaft.set(0, 1, 0)
      shaft.normalize()
      if (!i) rim.set(1, Math.abs(shaft.x) > .97 ? 1 : 0, 0)
      else {
        length += points[i - 1].distanceTo(p)
        rim.applyQuaternion(q.setFromUnitVectors(prior, shaft))
      }
      second.crossVectors(shaft, rim).normalize()
      rim.crossVectors(second, shaft)
      prior.copy(shaft)
      for (let j = 0; j <= sides; j++) {
        const a = tau * j / sides, k = i * row + j
        const ply = plies ? Math.cos(3 * a - tau * length / .009) : 0
        const r = radius(i / steps) * (1 + .13 * ply)
        n.copy(rim).multiplyScalar(Math.cos(a)).addScaledVector(second, Math.sin(a))
        normal.setXYZ(k, n.x, n.y, n.z)
        position.setXYZ(k, p.x + r * n.x, p.y + r * n.y, p.z + r * n.z)
        uv.setXY(k, length, a * r)
      }
    }
    position.needsUpdate = normal.needsUpdate = uv.needsUpdate = true
    g.computeBoundingSphere()
    g.boundingBox = null
  }
  return { mesh, shape }
}
