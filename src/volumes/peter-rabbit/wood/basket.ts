import { Vector3, type Object3D } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { front, radial, ring, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { ash, brass, cream, draw, flax, iron, joint, oak, origin, sepia } from './ink'

const { sin, cos, PI } = Math

/** In plate 15 the split willow winds OVER the even staves, returning
 * UNDER them on the next course. The two pins carry the whole moving bow. */
function weave(m: Detail) {
  const rods = 32, n = 160
  const wall = (t: number, a: number, d = 0): P => [
    (.262 + .083 * t + .022 * sin(PI * t) + d) * sin(a),
    .024 + .264 * t,
    (.197 + .065 * t + .017 * sin(PI * t) + d) * cos(a),
  ]
  m.turn(ash, origin, [[.005, .25], [.022, .266], [.032, .263]], 64, .755)
  for (let i = 0; i < 15; i++) {
    const f = (i + .5) / 15
    m.patch(tone(ash, .87 + .12 * sin(i)), n, 4, (u, v) => {
      const a = tau * u
      const d = .011 * cos(rods * .5 * a + i * PI) + .0016 * sin(v * PI)
      const [x, y, z] = wall(f + (v - .5) * .062, a, d)
      return [x, y, z, .81 + .21 * sin(PI * v) + d * 18, 1.83 * u, y]
    }, true)
  }
  radial(rods, (a, i) => {
    m.tube(i % 4 ? ash : tone(oak, 1.43), sequence(18, j => wall(j / 17, a)), .008, 6)
  })
  for (const end of [0, 1]) {
    const path = (d: number) => sequence(n, i => wall(end, tau * i / n, d))
    m.tube(oak, path(0), .014, 10, 0, true)
    for (const k of signs) {
      m.tube(tone(ash, 1.14), path(k * .013), .006, 5, 0, true)
      m.tube(ash, sequence(256, i => {
        const angle = tau * 43 * i / 256
        const [x, y, z] = wall(end, tau * i / 256, .016 * cos(angle) * k)
        return [x, y + .013 * sin(angle) * k, z]
      }), .0043, 5, 0, true)
    }
  }
  for (const sign of signs) {
    m.rod(brass, [0, .293, sign * .232], [0, .293, sign * .291], .011)
    m.bead(oak, [0, .293, sign * .286], .021, 12, 6)
    m.at([0, .293, sign * .292], front, () => m.hoop(brass, origin, .014, .003))
  }
  m.face(flax, [0, .034, 0], ring(.26, 42, .195))
  for (let j = 0; j < 10; j++) m.outline(tone(cream, .97), [0, .035, 0], ring(.017 + .024 * j, 35, .012 + .019 * j), .0019)
}

const bowHeight = .334
function bow(m: Detail) {
  const at = (t: number, d: number, x: number): P => {
    const a = PI * t
    return [x, (bowHeight + d) * sin(a), (.268 + d) * cos(a)]
  }
  m.tube(ash, sequence(51, i => at(i / 50, 0, 0)), .018, 12)
  for (const k of signs) {
    m.tube(oak, sequence(57, i => at(i / 56, 0, .016 * k)), .007, 7)
    m.tube(tone(ash, 1.2), sequence(267, j => {
      const t = j / 266, a = tau * t * 29
      return at(t, .018 * k * cos(a), .021 * k * sin(a))
    }), .0043, 6)
  }
  m.rod(oak, [0, bowHeight, -.067], [0, bowHeight, .067], .027, .027, 18)
  for (const k of signs) m.at([0, bowHeight, k * .063], front, () => m.hoop(brass, origin, .026, .0039))
}

export function basket(parent: Object3D, name: string, size = 1) {
  const root = draw(parent, name, weave)
  root.scale.setScalar(size)
  const handle = draw(root, `${name} · pinned bow`, bow, [0, .293, 0])
  const grip = joint(handle, `${name} · hand rest`, [0, bowHeight, 0])
  const rest = new Vector3()
  return {
    root, handle, grip,
    // Keep the staves upright as the shoulder turns, and free the mouth
    // for the bread by swinging only the handle towards Mother's sleeve.
    carry(at: Vector3, yaw: number, tilt: number) {
      root.position.set(0, 0, 0)
      root.rotation.y = yaw
      handle.rotation.z = tilt
      grip.getWorldPosition(rest)
      root.position.subVectors(at, rest)
    },
  }
}

/** The origin is the narrow ebony handle, not the point. Ten long green
 * gores fold in alternate directions and draw into the buttoned strap. */
export function umbrella(m: Detail) {
  const green = paint('batiste', 0x78915e), pine = paint('batiste', 0x415f47)
  m.turn(sepia, origin, [[-.937, .006], [-.803, .016], [-.033, .014], [.08, .019]], 19)
  m.tube(oak, [[0, .013, 0], [0, .112, 0], [.045, .155, 0], [.118, .143, 0],
    [.133, .095, 0], [.118, .058, 0]], [.017, .022, .017], 13, 39)
  m.bead(brass, [.118, .058, 0], .021, 14, 8)
  m.flutes(oak, origin, 13, [[-.071, .021, .003], [-.053, .018, .003], [.035, .019, .003], [.081, .022, .002]])
  for (const h of [-.788, -.112, -.071, .047]) m.hoop(brass, [0, h, 0], .019, .005, 25)
  m.turn(iron, origin, [[-.954, .005], [-.932, .009], [-.884, .011]], 18)
  const fold = (i: number, u: number, t: number) => {
    const a = tau * (i + u) / 10 + .283 * t
    const bow = sin(PI * t)
    const r = .017 + .039 * t + .045 * bow - .018 * Math.exp(-((t - .8) ** 2) / .003)
      + (.009 * cos(u * tau) + .003 * sin(u * tau * 2)) * (.077 + .92 * t)
    return [r * sin(a), -.81 + t * .673 - .036 * sin(u * PI) * t ** 3, r * cos(a)] as P
  }
  for (let i = 0; i < 10; i++) {
    m.patch(i % 3 ? green : pine, 12, 38, (u, t) => {
      const [x, y, z] = fold(i, u, t)
      return [x, y, z, .78 + .21 * cos(u * tau) + .14 * t, u * .17, t]
    })
    m.tube(pine, sequence(35, j => fold(i, 0, j / 34)), .0028, 5)
    m.bead(brass, fold(i, 0, 1), .0064)
  }
  m.turn(pine, origin, [[-.29, .066], [-.281, .067], [-.252, .064], [-.247, .061]], 37, 1, false)
  m.bead(brass, [0, -.267, .066], [.012, .012, .005], 14, 7)
}
