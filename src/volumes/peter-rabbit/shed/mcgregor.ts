import { CatmullRomCurve3, Vector3 } from 'three'
import { tone } from '../../../furniture/finishes'
import { pi, type P } from '../../../furniture/workshop'
import type { gardener } from '../../../cast/peter-rabbit/gardener'
import type { Point, Stage } from '../../../world/stage'
import { ease, hold, pulse, turn, u } from '../play'
import { movingPot, pot } from './geraniums'
import {
  after, back, carefully, clog, each, first, flowerpot, launch, lookUnder, perhaps, setDown, sneeze, tired, turnOver,
} from './marks'
import { biscuit, draw, floor, frame, joint, terracotta } from './paint'

const { cos, sin } = Math
type Worker = ReturnType<typeof gardener>

const search: Point = [-8.564, 11.728], facing = -1.182
const stamp: Point = [-7.537, 13.971], bearing = 1.685
const sash: Point = [-4.336, 12.17]

// The ball of the right sole lands 1.31 m ahead, .26 m to his right
// on the fitted gardener. Peter was *here*, not at the gardener's feet.
export const target: Point = [
  stamp[0] + 1.31 * sin(bearing) - .26 * cos(bearing),
  stamp[1] + 1.31 * cos(bearing) + .26 * sin(bearing),
]

function place(x: number, y: number, z: number): P {
  return [search[0] + x * cos(facing) + z * sin(facing), y, search[1] - x * sin(facing) + z * cos(facing)]
}

/** Plate 39. Two of the inverted crocks turn, one in each hand, about
 * a transverse axis through the fingers. At half-turn the mouth faces
 * McGregor and the floor beneath the pot is completely exposed. */
export function crocks(s: Stage) {
  const row = [[-1.276, 1.36, .876], [1.269, 1.464, .947], [-.92, 2.218, .964],
    [.031, 2.203, 1.027], [.921, 2.287, .845], [1.753, 2.436, .782]]
  draw(s.fixed, 'Unsearched pots in the second row', m => pot(m, .353, .759, biscuit), row.map(([x, z, size]) => {
    const p = place(x, floor + .759 * size, z)
    s.block(p[0], p[2], size * .706, size * .706)
    return frame(p, x * 3, size, pi)
  }))
  function lift(k: number, start: number, up: number, down: number) {
    const r = k < 0 ? .351 : .336, h = k < 0 ? .765 : .731
    const g = joint(s.live, k < 0 ? 'First flower-pot' : 'Second flower-pot')
    const footprint = movingPot(s, g, r, h)
    draw(g, 'Wheel-thrown earthenware', m => pot(m, r, h, tone(terracotta, 1.33 + .16 * k), 58))
    const grip = joint(g, 'McGregor’s hold on the crock')
    return (p: number) => {
      const roll = .5 * (ease(p, start, up) + ease(p, up, down))
      const high = sin(pi * roll)
      const centre = new Vector3(...place(.438 * k, floor + h / 2 + .418 * high, 1.283 - .091 * high))
      g.rotation.set(-pi * (1 - roll), facing, 0, 'YXZ')
      g.position.set(0, -h / 2, 0).applyQuaternion(g.quaternion).add(centre)
      footprint()
      // The grip socket is between the thumb and curled fingers. Follow
      // the taper under his thumb rather than bury the socket in the clay.
      const knuckle = .047 + .0065 * ease(roll, .04, .308) + .004 * ease(roll, .677, .824)
      grip.position.set(k * (.791 * r + knuckle), h / 2, 0)
      const hand = grip.getWorldPosition(new Vector3())
      const release = 1 - hold(p, start - .067, start, down, down + .047)
      return hand.add(new Vector3(k * .042, .361, -.081).multiplyScalar(release)
        .applyAxisAngle(new Vector3(0, 1, 0), facing))
    }
  }
  const right = lift(-1, first, turnOver, setDown)
  const left = lift(1, carefully, lookUnder, each)
  return (p: number) => ({ right: right(p), left: left(p) })
}

/** Distance along each curve, rather than time on the animation clock,
 * sets the stride. Separate the four walks with three stationary poses. */
function track(points: Point[], start: number, stop: number, from: number, to: number) {
  const path = new CatmullRomCurve3(points.map(([x, z]) => new Vector3(x, 0, z)))
  const steps = path.getLength() / 2.0592
  return (p: number) => {
    const t = u(p, start, stop)
    const portion = t * t * (3 - 2 * t)
    const pos = path.getPointAt(portion)
    const dir = path.getTangentAt(portion)
    const angle = Math.atan2(dir.x, dir.z)
    const yaw = turn(turn(from, angle, ease(t, 0, .198)), to, ease(t, .764, 1))
    return { pos, yaw, steps: steps * portion, walk: hold(t, 0, .117, .881, 1) }
  }
}

const enter = track([[-11.838, 7.242], [-9.442, 7.414], [-8.976, 8.593], [-8.593, 10.213], search],
  18.861, perhaps, 1.473, facing)
const chase = track([search, [-8.152, 13.027], [-7.989, 13.698], stamp], 20.499, 20.978, .114, bearing)
const follow = track([stamp, [-6.173, 14.297], [-5.028, 13.715], sash], 21.347, 21.548, bearing, 1.673)
// His broad sleeves won't fit between the besom and the wall. Retrace
// the way around the can and take the middle of the double doorway.
const leave = track([sash, [-5.047, 13.719], [-6.344, 14.304], [-7.677, 14.121],
  [-8.39, 13.311], [-8.553, 10.31], [-9.096, 7.404]], 21.747, 22, 1.673, pi)

export function mcgregor(mr: Worker, p: number, grips: ReturnType<ReturnType<typeof crocks>>) {
  const approach = p < 20.499
  const path = approach ? enter(p) : p < 21.273 ? chase(p) : p < 21.747 ? follow(p) : leave(p)
  mr.root.position.copy(path.pos)
  mr.root.rotation.y = approach ? turn(path.yaw, .114, ease(p, 20.383, 20.499)) : path.yaw
  // He enters from behind the west door, before we hear his name.
  mr.root.visible = p >= 18.861
  const bend = hold(p, perhaps, first, sneeze + .02, 20.499)
  const inspect = pulse(p, first, turnOver, setDown) + pulse(p, carefully, lookUnder, each)
  const stare = hold(p, 21.31, 21.516, 21.753, 21.867)
  const weariness = pulse(p, 21.61, tired, 21.843)
  const listen = pulse(p, sneeze, 20.469, 20.642)
  const turnHead = .604 * pulse(p, 18.997, 19.142, 19.239) - .416 * pulse(p, 19.193, 19.346, perhaps)
    - .822 * hold(p, perhaps, flowerpot, 19.773, 19.829) + .778 * hold(p, 19.776, 19.865, each, 20.217)
    + .867 * listen + .97 * hold(p, 20.545, 20.647, after + .072, 20.909)
    - .273 * pulse(p, 20.964, clog, launch) + .305 * hold(p, launch - .03, 21.277, 21.348, 21.526)
    + .248 * pulse(p, 21.79, back, 22)
  const pitch = .374 + .756 * bend - .044 * inspect + .742 * hold(p, 20.693, 20.94, launch - .017, 21.255)
    + .382 * stare + .239 * weariness - .152 * pulse(p, 20.509, 20.65, after) - .153 * pulse(p, launch, 21.31, 21.447)
  const stroke = .421 * ease(p, 20.985, clog) + .299 * u(p, clog, launch) + .28 * ease(p, launch, 21.273)
  // Reach over the side loop as Peter sneezes, then throw out the left
  // hand for balance when the right foot comes up.
  const balance = hold(p, 20.552, 20.659, 21.231, 21.273)
  const swing = hold(p, 20.965, clog, launch, 21.273)
  mr.pose({
    action: !approach && p < 21.273 ? 'stamp' : p > 21.851 ? 'idle' : 'search',
    rise: 1 - bend - .226 * weariness, stroke: approach ? inspect * .5 : stroke, turn: turnHead,
    pitch, steps: path.steps, walk: path.walk,
    right: approach ? grips.right : undefined,
    left: approach ? grips.left : balance ? mr.root.localToWorld(
      new Vector3(.326 + .105 * swing, .886 + .041 * swing, .374 - .091 * swing)) : undefined,
    reach: approach ? 1 : balance,
  })
}
