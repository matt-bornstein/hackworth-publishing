import { Euler, Quaternion } from 'three'
import { sequence } from '../../../furniture/workshop'
import { ease, hold, mix, peak, vec, type Performer } from '../direction'
import { prop } from '../props'
import { brass, flax, ink, joint, oak, work } from '../props/bench'
import { boys, half, up, type Boy, type Company, type Mark } from './company'

// Two low hurdles under the climbing trees. Keep a central aisle; a
// laden stick rests on TWO cross-pieces, the parcel hanging clear of both.
function hurdles({ d: { s } }: Company) {
  for (const side of [-1, 1]) {
    const rack = joint(s.fixed, 'A hurdle for the walking sticks', 1.682 * side, 0, 4.52)
    s.block(rack.position.x, 4.52, 2.546, .715)
    work(rack, 'Split ash · rails and trestle feet', 'oak', m => {
      for (const k of [-1, 1]) {
        m.rod(oak, [-1252, 270, 193 * k], [1252, 270, 193 * k], 28, 29, 24)
        for (const j of [-1, 1]) {
          m.rod(ink(0xbf8854), [1188 * k, -4, 264 * j], [1164 * k, 333, 186 * j], 39, 27, 19)
          m.rod(oak, [1167 * k, 193, 229 * j], [1167 * k, 193, 0], 23, 24, 17)
          m.rod(oak, [1192 * k, 32, 261 * j], [818 * k, 266, 222 * j], 18, 18, 16)
        }
        // Pairs of shallow stops keep the round handles from rolling.
        for (let j = 0; j < 4; j++) for (const edge of [-1, 1]) {
          const x = 685 * (j - 1.5) + 23 * edge
          m.rod(ink(0x583823), [x, 289, 193 * k], [x, 314, 193 * k], 6, 7, 12)
        }
      }
    })
    work(rack, 'Racking turns and brass nails', 'cloth', m => {
      for (const k of [-1, 1]) for (const j of [-1, 1]) {
        m.tube(flax, sequence(177, i => {
          const a = Math.PI * i / 12
          return [k * (1164 + 43 * Math.sin(a)), 235 + .304 * i, j * (204 + 42 * Math.cos(a))]
        }), 3.9, 7)
        m.bead(brass, [1182 * k, 192, 241 * j], [7, 7, 4], 12, 8)
      }
    })
  }
}

const places: Boy[] = ['michael', 'curly', 'twin1', 'twin2', 'tootles', 'nibs', 'slightly', 'john']
export const carryingHand = (name: Boy) => places.indexOf(name) < 4 ? 'left' : 'right'
export function atKit(name: Boy): Mark {
  const i = places.indexOf(name), k = i < 4 ? 1 : -1
  return [-k * (1.682 + .14) + .685 * (i % 4 - 1.5), 3.833, 0]
}
type Lift = [reach: number, grip: number, rise: number, carry: number]
export const pickups: Record<Boy, Lift> = {
  michael: [90.31, 90.66, 90.819, 91.03], john: [89.38, 89.712, 89.94, 90.37],
  curly: [103.147, 103.196, 103.214, 103.257],
  twin1: [103.207, 103.254, 103.274, 103.337],
  twin2: [103.189, 103.229, 103.253, 103.301],
  tootles: [103.239, 103.298, 103.328, 103.39],
  nibs: [103.113, 103.163, 103.191, 103.239],
  slightly: [103.271, 103.339, 103.381, 103.441],
}

/** A laden shoulder, measured on the current travelling costume. The
 * knuckles and the weight of the pole yield a little with each footfall. */
function carry(a: Performer, sign: number, lean: number, appeal: number, lower: number) {
  const support = a.at(sign > 0 ? 'armL' : 'armR')
  support.y += .073 * a.scale
  const palm = a.local(sign * (.194 + .058 * appeal), 0, .298 + .217 * appeal)
  palm.y = support.y + a.scale * (-.142 + lean + .159 * appeal - .423 * lower)
  return { support, palm }
}

/** After all other hand business. As the hands stretch to Peter the
 * staffs stay in them; the knots hang vertically, not along the poles. */
export function bindles(c: Company, reach = (_p: number, _i: number) => 0, drop = (_p: number, _i: number) => 0) {
  const { d } = c
  hurdles(c)
  for (const [i, name] of boys.entries()) {
    const a = c[name], hand = carryingHand(name), sign = hand === 'left' ? 1 : -1
    const pole = prop(d.s, 'satchel'), knot = pole.getObjectByName('bundle')!
    pole.name = `Hazel stick · ${name}`
    const [x, z] = atKit(name)
    const rest = vec(x + sign * .14, .311, z + .38)
    const ready = name === 'john' || name === 'michael' ? 85 : 103
    const visit = d.chapter === 12 ? 129 : d.start
    const [down, grip, rise, carryAt] = pickups[name]
    const onFloor = new Quaternion().setFromAxisAngle(vec(1, 0, 0), half)
    const size = [.92, .84, .88, .97, 1.02, 1.06, 1.1, .78][i]
    const knock = d.v.beat === 'parting' && (name === 'twin1' || name === 'twin2') ? d.at(116, 'sticks over') : 0
    knot.scale.set(size, size * .77 + .23, 1)
    if (visit === ready) d.block(p => {
      const bow = hold(p, down, grip, rise, carryAt)
      a.pose('kneel', bow)
      a.mood.bend += .42 * bow
      a.mood.nod += .19 * bow
      a.mood.lean -= sign * .071 * bow
      a.mood.swing += sign * .61 * Math.sin(Math.PI * ease(p, rise, carryAt))
    })
    d.contact(p => {
      const take = visit === ready ? d.u(p, down, grip) : Number(visit > ready)
      const lift = visit === ready ? d.u(p, rise, carryAt) : take
      const lurch = Math.sin(lift * Math.PI)
      const appeal = reach(p, i), lower = drop(p, i)
      const lean = .031 * Math.sin(1.73 * i) + .026 * a.mood.swing
      const { support, palm } = carry(a, sign, lean, appeal, lower)
      palm.x += sign * .171 * lurch
      if (knock) {
        // The sound at XI.116 is two cut ends meeting. Work back from
        // the end of each shaft to its grip, 140 mm nearer the shoulder.
        const hit = peak(p, knock - .078, knock, knock + .051)
        const heel = vec(-1.037, .946, .756 + (name === 'twin1' ? .012 : -.012))
        const toward = support.clone().sub(heel).setLength(.14)
        palm.lerp(heel.add(toward), hit)
      }
      const target = rest.clone().lerp(palm, lift)
      const palmAt = a.hand(hand, target, take, .962)
      // The handle is already travelling in the palm target. Interpolating
      // a second time would leave the staff behind the rising hand.
      pole.position.copy(take === 1 ? palmAt : rest)
      const axis = support.sub(palmAt)
      if (lower) axis.lerp(vec(0, .61, 0), .8 * lower)
      const shoulder = new Quaternion().setFromUnitVectors(up(), axis.normalize())
      pole.quaternion.copy(onFloor).slerp(shoulder, lift)
      const swaying = lift * (.043 * a.mood.swing + .18 * lurch + .114 * appeal + .087 * lower)
      const upright = new Quaternion().setFromEuler(new Euler(swaying, a.yaw * lift,
        mix(0, .057 * Math.sin(i * 1.04) + .135 * lurch * sign, lift), 'YXZ'))
      knot.quaternion.copy(pole.quaternion).invert().multiply(upright)
    })
  }
}
