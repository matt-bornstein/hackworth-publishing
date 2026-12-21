import { Mesh, Vector3, type Group } from 'three'
import { brass, gilt, paint, rosewood } from '../../../furniture/finishes'
import { column } from '../../../world/workshop'
import { clamp, ease, mix, point, vec, type Direction } from '../direction'
import { half, join, piece, type Nursery } from './room'
import type { shadow } from './shadow'

export type Shadow = ReturnType<typeof shadow>

/** Lift the heels. Where there isn't room to hang straight, turn the
 * fabric round a moving quarter circle and let the rest trail on the
 * rug. The fold travels over the woven surface, not along a fixed hinge
 * in the design. Run on freshly sampled cloth, including the sockets. */
export function drape(cloth: Shadow, origin: Vector3, yaw: number, pinch: number, fall = 1,
  liftedFinger?: Vector3, lift = 0) {
  const { root } = cloth
  root.position.copy(origin)
  root.rotation.set(0, yaw, 0)
  const g = (root.getObjectByName('The frayed edge') as Mesh).geometry
  const { position, uv } = g.attributes
  const height = Math.max(.001, origin.y - .009)
  const radius = Math.min(.124, height / 2)
  const ledge = height - radius
  const p = new Vector3()
  function hang(v: Vector3) {
    const s = -v.z, across = v.x
    const a = clamp((s - ledge) / radius, 0, half)
    const tail = Math.max(0, s - ledge - half * radius)
    const r = radius - Math.min(.65 * radius, v.y)
    const y = -Math.min(s, ledge) - r * Math.sin(a)
    const z = r * Math.cos(a) - radius - tail
    const bite = pinch * (1 - ease(s, 0, .243))
    v.x *= 1 - .87 * bite
    v.y = mix(v.y, y + .003 * bite * Math.sin(96 * across), fall)
    v.z = mix(v.z, z - .017 * bite * Math.sin(83 * across), fall)
  }
  const finger = root.getObjectByName('shadow finger')!.position
  hang(finger)
  const delta = liftedFinger ? root.worldToLocal(liftedFinger.clone()).sub(finger).multiplyScalar(lift) : undefined
  if (delta) finger.add(delta)
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i)
    hang(p)
    // A second support raises just this side. The opposite hand still
    // trails on the carpet and the heels remain caught in the mouth.
    if (delta) p.addScaledVector(delta, ease(-uv.getX(i), .019, .426) * ease(uv.getY(i), .471, .849))
    position.setXYZ(i, p.x, p.y, p.z)
  }
  for (const name of ['forehead', 'heelR', 'heelL', 'fold']) hang(root.getObjectByName(name)!.position)
  position.needsUpdate = true
  g.computeVertexNormals()
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

export function stored(n: Nursery) {
  return point(n.drawers[0], 0, -.04, .17)
}

/** Inward pull on both outward-opening casements. A bell-pull ring slips
 * over the nurse's lower jaw, the divided cord running through two brass
 * eyes. No contact with the boy. When lifted over the sill the ring will
 * also serve as a peg to leave his property on. */
export function cords(d: Direction, n: Nursery) {
  const flax = paint('batiste', 0xd4b582)
  const loop = piece(d.s.live, 'Nana · return ring', m => {
    m.at([0, 0, 0], [half, 0, 0], () => m.hoop(brass, [0, 0, 0], .046, .0055, 35, 9))
    m.turn(rosewood, [0, .044, 0], [[0, .011], [.009, .019], [.022, .013], [.045, .009]], 17)
    m.hoop(gilt, [0, .073, 0], .011, .002)
    for (let j = 0; j < 8; j++) m.hoop(flax, [0, .078 + j * .002, 0], .0091, .0014)
  })
  const sides = [n.left, n.right].map((leaf, i) => {
    const k = i ? 1 : -1
    const stop = piece(d.s.live, 'Nana · cord eye', m => {
      m.rod(brass, [0, -.047, 0], [0, -.01, 0], .0045)
      m.disc(brass, [0, -.049, 0], .017, .006)
      m.at([0, 0, 0], [half, 0, 0], () => m.hoop(gilt, [0, 0, 0], .012, .003, 16))
    })
    stop.position.set(k * .816, .793, -4.427)
    const lines = [0, 1, 2].map(() => column(d.s.live, 0xc6ab72, .0034, 1, 0, 0, 0))
    return () => {
      const meet = point(stop)
      join(lines[0], point(leaf, -k * .785, .783, .05), meet)
      join(lines[1], meet, point(loop, 0, .09, 0))
      const raised = loop.position.y > .891
      lines[2].visible = raised
      if (raised) join(lines[2], point(leaf, -k * 1.034, 1.589, .035), point(loop, 0, .09, 0))
    }
  })
  const rest = vec(.064, .797, -4.333)
  return {
    loop, rest,
    cast(at: Vector3) {
      loop.position.copy(at)
      sides.forEach(fn => fn())
    },
  }
}

// The two ends come apart at slightly different moments. A few strands
// stay taut for an instant after the bang, then recoil into the dark cloth.
export function fastening(d: Direction, cloth: Shadow) {
  const lines = Array.from({ length: 14 }, (_, i) => {
    const line = column(d.s.live, i % 3 ? 0x2a253e : 0x9d97af, .0017, 1, 0, 0, 0)
    line.name = 'Heel thread'
    return line
  })
  return (foot: (side: string) => Vector3, strain: number, torn: number) => {
    lines.forEach((line, i) => {
      const side = i % 2 ? 'R' : 'L'
      const u = i / lines.length, loose = ease(torn, u * .64, .35 + .64 * u)
      line.visible = strain > 0 && loose < 1
      if (!line.visible) return
      const heel = point(cloth.root.getObjectByName('heel' + side)!, .03 * (u - .5), 0, 0)
      const end = foot('foot' + side).add(vec(.039 * (u - .5), -.023, .021))
      end.lerp(heel, loose)
      end.y += .126 * Math.sin(Math.PI * loose) * strain
      join(line, heel, end)
    })
  }
}
/** The roll is a transverse coil. Hands can meet both ends without
 * having to aim at a point displaced by the winding radius. */
export const rollerEnd = (root: Group, k: number) => point(root.getObjectByName('fold')!, k * .102, 0, 0)
