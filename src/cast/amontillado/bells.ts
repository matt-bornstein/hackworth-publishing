import { Group, Quaternion, type Object3D, type Vector3 } from 'three'
import type { PortraitFit } from '../portrait'
import { disk, fade, mm, Piece, tau, v, type Pin } from '../fitting/pattern'
import { finish, gilt, latten, rigid } from './loom'
import type { DressState } from './sittings'

const { sin, cos, max, min } = Math
const pin = (x: number, y: number, z: number): Pin => ({ p: v(x, y, z).multiplyScalar(mm), bind: 'head' })

// Local millimetres below a pierced lug. Two real interlocking rings, a
// chased, hollow latten shell with a return on the lip, and a suspended
// iron tongue whose head reaches the rim independently of the casting.
export function bell(f: PortraitFit, parent: Group, n: number, at: Vector3, angle: number) {
  const hanger = new Group(), joint = new Group()
  hanger.name = `Suspension ${n}`
  hanger.position.copy(at).sub(f.p.head)
  hanger.rotation.y = angle
  hanger.scale.setScalar(n === 5 ? 1.12 : .89 + .023 * n)
  joint.name = `Bell ${n}`
  joint.userData.chime = n
  hanger.add(joint)
  parent.add(hanger)
  const shell = new Piece(), tongue = new Piece()
  const base = n % 2 ? 0xd89c48 : 0xe4af57
  const profile = [
    [2.7, -12], [4.6, -12.3], [5, -13], [4.8, -14.1], [5.3, -14.4],
    [7.8, -15.6], [9.4, -17.3], [10.3, -19.7], [10.6, -21.1], [10.8, -23.5],
    [11, -26.2], [11.4, -28.8], [12.7, -31.1], [14.1, -32.9], [14.8, -33.3],
    [15.1, -34.1], [14.7, -34.8], [13.7, -34.9], [12.9, -34.3],
    [11.4, -32.4], [10, -29.6], [9.2, -26], [8.9, -21.8], [7.8, -19.2],
    [6.6, -17.6], [4.1, -16.1], [2.7, -15.8], [2.7, -12],
  ]
  const rows = profile.length - 1
  shell.patch(32, rows, (u, t) => {
    const j = Math.round(t * rows), a = tau * u
    const [radius, y] = profile[j], tool = .073 * cos(a * 11 + n) + .049 * sin(8 * a)
    const r = radius + tool
    const wear = .91 + .078 * sin(7 * a + n) + .08 * cos(t * 28 + a)
    return [pin(r * sin(a), y, r * cos(a)), fade(base, (j > 17 ? .51 : 1) * wear)]
  })
  for (const [r, y] of [[10.61, -21.1], [11.46, -29.1], [14.24, -33]]) {
    shell.cord(gilt, .42, u => pin(r * sin(tau * u), y, r * cos(tau * u)), 32, 5)
  }
  for (const k of [-1, 1]) shell.cord(k > 0 ? latten : gilt, .31, u => {
    const a = tau * u, d = 2.68 * k * sin(7 * a)
    const r = 10.97 - d * .106
    return pin(r * sin(a), -24.9 + d, r * cos(a))
  }, 84, 4)
  shell.cord(gilt, 1.08, u => pin(4.1 * cos(tau * u), -3.1 + 4.3 * sin(tau * u), 0), 19)
  shell.cord(base, 1.13, u => pin(0, -9.7 + 4.1 * cos(tau * u), 3.8 * sin(tau * u)), 18)
  shell.stud(pin(0, -13, 0), v(0, 1), 3.2, latten, 1.7)
  const casting = rigid(joint, `Hammered bell ${n}`, shell, finish(f, 'filigree'))
  casting.material.roughness = .261 + n * .014

  tongue.cord(0x584237, 1.03, u => pin(0, -19.7 * u, 0), 5)
  for (const s of [-1, 1]) tongue.patch(6, 6, (u, t) => {
    const { a, r } = disk(u, t)
    return [pin(r * 4.11 * sin(a), -19.7 + s * Math.sqrt(max(0, 1 - r * r)) * 4.8, r * 4.11 * cos(a) * s),
      s < 0 ? 0x967456 : 0x635040]
  })
  const striker = rigid(joint, `Clapper ${n}`, tongue, finish(f, 'filigree'))
  striker.position.y = -.015
}

/** Resolve gravity in each lug's frame. Phase modulates the reaction to
 * a stride, nod or shock; at rest there is no free-running bell loop. */
export function chimes(root: Object3D) {
  const pendulums: { pivot: Object3D, clapper: Object3D, n: number }[] = []
  root.traverse(pivot => {
    const n = pivot.userData.chime
    if (n) pendulums.push({ pivot, clapper: pivot.getObjectByName(`Clapper ${n}`)!, n })
  })
  const rotation = new Quaternion(), down = v()
  return ({ swing, phase, shock, breath }: DressState) => {
    for (const { pivot, clapper, n } of pendulums) {
      pivot.parent!.getWorldQuaternion(rotation)
      down.set(0, -1, 0).applyQuaternion(rotation.invert())
      const a = phase * (12.5 + n * .67) + n * 2.4
      const impulse = swing * (.73 + .49 * sin(a)) + shock * .34 * sin(1.61 * a)
      const arc = Math.atan2(down.x, -down.y) + impulse * .57 + .017 * breath
      const pitch = Math.atan2(-down.z, -down.y) + .25 * impulse * cos(a)
      pivot.rotation.set(max(-.8, min(.277, pitch)), .21 * impulse, max(-.88, min(.88, arc)), 'ZXY')
      const strike = Math.tanh(swing * 3.6 * sin(1.46 * a) + shock * 1.45 * sin(2.39 * a))
      clapper.rotation.set(.128 * impulse, 0, .449 * strike)
    }
  }
}
