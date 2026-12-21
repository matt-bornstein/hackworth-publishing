import { DoubleSide, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three'
import { brass, bronze, paint, rosewood, tone, type Paint } from '../../../furniture/finishes'
import { front, oval, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { material } from '../../../world/workshop'
import { stock } from '../materials'

// Use the palazzo shop's indexed carving and instance press. Only the tools
// are shared; none of its plates or objects belong in the Darlings' house.
export { Palace as House, carve, origin } from '../../amontillado/palazzo/shop'

export const cut = (tint = 0xffffff) => paint('satin', tint)
export const blued = paint('metal', 0x3d454d)
export const milk = paint('lacquer', 0xffefd7)
export const petrol = paint('lacquer', 0x255b60)
export const thread = paint('batiste', 0xf1dec3)
export const honey = paint('batiste', 0xd9a75f)
export const clamp = (t: number) => Math.min(1, Math.max(0, t))

export function scan(...args: Parameters<typeof stock>) {
  return material(`No. 14 · ${args.join(':')}`, () => {
    const mat = stock(...args).clone()
    mat.vertexColors = true
    if (args[0] === 'linen') mat.side = DoubleSide
    return mat
  }) as MeshStandardMaterial
}

/** Reserve a stable slot; a hidden object must leave the route open. */
export function footprint(s: Stage) {
  const x0 = s.bounds[1] + 1
  s.block(x0, 0, 0, 0)
  const rect = s.walls.at(-1)!
  return (x: number, z: number, w: number, d: number, yaw = 0, visible = true) => {
    const c = Math.abs(Math.cos(yaw)) / 2, a = Math.abs(Math.sin(yaw)) / 2
    const u = c * w + a * d, v = c * d + a * w
    rect[0] = visible ? x - u : x0
    rect[1] = visible ? x + u : x0
    rect[2] = visible ? z - v : 0
    rect[3] = visible ? z + v : 0
  }
}

// Several short bounds follow a swinging shutter rather than closing the
// entire rectangle between the hinge and the handle mid-swing.
export function hinge(s: Stage, pivot: Group, reach: number, thickness = .082) {
  const stops = Array.from({ length: 6 }, () => footprint(s))
  return (angle: number) => {
    pivot.rotation.y = angle
    stops.forEach((place, i) => {
      const d = reach * (i + .5) / stops.length
      place(pivot.position.x + Math.cos(angle) * d, pivot.position.z - Math.sin(angle) * d,
        Math.abs(reach) / stops.length, thickness, angle)
    })
  }
}

/** A raised and fielded panel seen from local +Z. */
export function panel(m: Workshop, p: Paint, [x, y, z]: P, w: number, h: number, line = brass) {
  m.at([x, y, z], front, () => {
    const path = (r: number) => oval(w - 2 * r, h - 2 * r, .006)
    m.mould(p, [0, 0, 0], [
      [0, path(0), .72], [.009, path(.004)], [.017, path(.015)],
      [.012, path(.021), .74], [.009, path(.026)], [.022, path(.054)],
    ])
    m.outline(line, [0, .017, 0], path(.012), .0031, 7)
    m.outline(tone(p, .68), [0, .021, 0], path(.054), .0037)
  })
}

export function knob(m: Workshop, at: P, finish = rosewood) {
  m.at(at, front, () => {
    m.turn(bronze, [0, 0, 0], [[0, .029], [.003, .032], [.006, .027], [.011, .012], [.023, .011]], 22)
    m.hoop(brass, [0, .007, 0], .024, .002)
    m.turn(finish, [0, 0, 0], [[.017, .009], [.021, .019], [.031, .024], [.039, .023],
      [.045, .015], [.047, .008]], 22)
    m.bead(brass, [0, .047, 0], [.007, .003, .007], 12)
    for (const k of signs) m.bead(brass, [.022 * k, .006, 0], .003)
  })
}

type Warp = (x: number, y: number, z: number) => P

/** Registered cloth shapes. Move *all* of a piece's geometry (including
 * piping, stitched appliqué and fringe) with the same warp. Transport the
 * original normals with its cofactor so sewn edges don't become flat. */
export function pleat(root: Group, shapes: Warp[]) {
  const parts: Mesh[] = []
  const a = new Vector3(), b = new Vector3(), c = new Vector3()
  const q = new Vector3(), n = new Vector3(), cross = new Vector3()
  root.traverse(o => {
    if (!(o instanceof Mesh)) return
    const g = o.geometry, p = g.attributes.position, normal = g.attributes.normal
    g.morphAttributes.position = []
    g.morphAttributes.normal = []
    for (const warp of shapes) {
      const pos = new Float32BufferAttribute(new Float32Array(p.count * 3), 3)
      const norm = new Float32BufferAttribute(new Float32Array(p.count * 3), 3)
      for (let i = 0; i < p.count; ++i) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
        q.set(...warp(x, y, z))
        pos.setXYZ(i, q.x, q.y, q.z)
        a.set(...warp(x + .0001, y, z)).sub(q)
        b.set(...warp(x, y + .0001, z)).sub(q)
        c.set(...warp(x, y, z + .0001)).sub(q)
        n.crossVectors(b, c).multiplyScalar(normal.getX(i))
          .addScaledVector(cross.crossVectors(c, a), normal.getY(i))
          .addScaledVector(cross.crossVectors(a, b), normal.getZ(i)).normalize()
        norm.setXYZ(i, n.x, n.y, n.z)
      }
      g.morphAttributes.position.push(pos)
      g.morphAttributes.normal.push(norm)
    }
    o.updateMorphTargets()
    parts.push(o)
  })
  const set = (first: number, second: number) => {
    for (const part of parts) {
      part.morphTargetInfluences![0] = first
      part.morphTargetInfluences![1] = second
    }
  }
  set.ground = (amount: number) => {
    for (const part of parts) part.morphTargetInfluences![2] = amount
  }
  return set
}
