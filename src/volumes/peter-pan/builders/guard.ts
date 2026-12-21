import { Euler, Quaternion, SkinnedMesh, type Vector3 } from 'three'
import { oval } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, ramp, vec, type Direction, type Performer } from '../direction'
import { animal } from '../fauna'
import { prop } from '../props'
import { brass, bronze, flax, ink, joint, stitches, work } from '../props/bench'
import { east, north, path, west, type House } from './people'

const { PI, sin } = Math

function sheath(d:Direction) {
  const g = joint(d.s.live, 'By the jamb · scabbard', .617, .68, 1.376)
  work(g, 'Scabbard · waxed hide', 'hide', m => {
    const leather = ink(0x6c4938)
    m.mould(leather, [0, 0, 0], [
      [-616, oval(21, 13, 6)], [-571, oval(26, 16, 6)], [-340, oval(35, 17, 6)],
      [-71, oval(47, 19, 6)], [-68, oval(43, 17, 6)], [-71, oval(37, 11, 5)],
      [-340, oval(31, 11, 5)], [-563, oval(22, 9, 4)],
    ], false)
    for (const side of [-1, 1]) stitches(m, flax, 66, .59, (u, lift) =>
      [side * (19 - 9 * u), -81 - 513 * u, 9.52 - 1.94 * u + lift])
  })
  work(g, 'Scabbard · chape and lugs', 'brass', m => {
    m.mould(bronze, [0, 0, 0], [[-627, oval(15, 13, 6)], [-613, oval(27, 18, 6)], [-575, oval(29, 19, 6)]])
    for (const y of [-583, -97, -80]) {
      m.outline(brass, [0, y, 0], oval(y < -500 ? 29 : 48, 21, 7), 2.2, 9)
      m.rod(bronze, [0, y, -9], [0, y, -152], 5)
    }
  })
  return g
}

/** A grip aimed at the origin of the head would miss by several fairy
 * arm-lengths. Measure the projecting tip in the fitted head's bind frame.
 * It moves with the bone; changing the look direction can't unseat it. */
function nose(peter:Performer) {
  const mesh = peter.part('Face') as SkinnedMesh
  const index = mesh.skeleton.bones.findIndex(b => b.name === 'head')
  const { position, skinIndex } = mesh.geometry.attributes
  const local = mesh.skeleton.boneInverses[index]
  const top = peter.part('eyeL').position.y
  const bottom = peter.part('lips').position.y
  const v = vec(0, 0, 0), tip = vec(0, 0, -Infinity)
  for (let j = 0; j < position.count; j++) {
    if (skinIndex.getX(j) !== index) continue
    v.fromBufferAttribute(position, j).applyMatrix4(local)
    if (Math.abs(v.x) < .021 && v.y < top + .004 && v.y > bottom + .004 && v.z > tip.z) tip.copy(v)
  }
  if (!Number.isFinite(tip.z)) throw new Error('Peter has lost his nose')
  return tip
}

/** Finish the long last paragraph, from 135: “and Peter kept watch”. */
export function guard(d:Direction, peter:Performer, h:House, start:number) {
  const sentry = d.word(135, 'watch', 'The bedroom is warm. Peter takes up the cold post on the other side of the door.')
  const drawn = d.word(135, 'drawn sword', 'Lift the steel clean out of its case before turning it towards the wood.')
  const pirates = d.word(135, 'pirates', 'One hand at his ear. There is singing somewhere a very long way away.')
  const wolves = d.word(135, 'wolves', 'An entirely different sound to the left. Two grey backs steal between the trees.')
  const safe = d.word(135, 'cosy', 'The blade checks them; they go back. Turn to look at what he has been guarding.')
  const hot = d.word(135, 'bright light', 'Open one small hand against the warm yellow leaves.')
  const smoke = d.word(135, 'chimney', 'Look up for another puff of smoke. His eyelids have grown very heavy.')
  const stand = d.word(135, 'standing on guard', 'Recover with a start. For one moment he is perfectly erect.')
  const late = d.word(135, 'After a time', 'One knee buckles; he puts his free hand behind him to break the fall.')
  const asleep = d.word(135, 'asleep', 'Roll into the fairy path. The sword lies flat by his side, his fingers still round it.')
  const unsteady = d.word(135, 'unsteady', 'Two travelling lights, one icy blue, one lavender, on very unsteady legs.')
  const climb = d.word(135, 'climb', 'Mab puts her foot over the shin. Cobweb takes the much steeper way over the ribs.')
  const home = d.word(135, 'way home', 'Both come down on the other side; the second nearly lands on the first.')
  const pathAt = d.word(135, 'fairy path', 'Double back along the line of the sleeper, balancing as though on a single thread.')
  const trouble = d.word(135, 'mischiefed', 'Mab holds up a warning hand. Come round to either side of his head.')
  const tweak = d.word(135, 'tweaked', 'Together catch the tip, thumb and finger each. A little upward tug.')
  const noseAt = d.word(135, 'nose', 'The nose turns; the mouth puckers, but the eyes stay shut.')
  const past = d.word(135, 'passed', 'Let go. Two pinpricks of colour are on their way again.')

  const casework = sheath(d), sword = prop(d.s, 'sword')
  const wolvesAt = [animal(d.s, 'wolf'), animal(d.s, 'wolf')]
  const visitors = [d.actor('mab', 0, 0), d.actor('cobweb', 0, 0)]
  const pinch = (p:number) => peak(p, tweak, noseAt, past)
  const rest = (p:number) => ease(p, late, asleep)
  const take = (p:number) => ease(p, sentry - .012, sentry)
  const touch = joint(d.s.live, 'Fairy path · tip of the nose')
  let tip:Vector3
  d.block((p, t) => {
    wolvesAt.forEach((wolf, i) => {
      const u = ramp(p, pirates + .019 * i, safe + .021 * i)
      const stalk = peak(u, 0, .51, 1), wheel = ease(u, .41, .58)
      wolf.root.visible = u > 0 && u < 1
      wolf.root.position.set(mix(-12.1, -3.93 - 1.28 * i, stalk), 0, 2.43 + .57 * i - .35 * wheel)
      wolf.root.rotation.y = east + PI * wheel
      wolf.sample({ phase:t, walk:1, stride:(8.17 - i * 1.28) * (u > .51 ? 2 - stalk : stalk) / .92,
        crouch:.59 * stalk, tail:.35 * (1 - wheel), turn:-.49 * stalk, bite:.18 * stalk })
    })
    if (p >= start) {
      peter.route(p, [start, .47, 1.73, north], [drawn, .47, 1.73, north],
        [pirates, .88, 2.07, east], [wolves, -.41, 2.13, west], [safe, -1.41, 1.98, west],
        [hot, -1.13, 1.6, north], [smoke, -.89, 1.83, 3.09],
        [stand, .44, 2.18, east], [late, .54, 2.2, east],
        [asleep, .62, 2.22, east, .119, -east])
      peter.watch(vec(4.3, 1.6, -1), peak(p, drawn, pirates, wolves))
      peter.watch(wolvesAt[0].root, peak(p, pirates, wolves, safe))
      peter.watch(h.punches[0], peak(p, safe, hot, smoke))
      peter.watch(h.vent, peak(p, hot, smoke, stand))
      peter.mood.brow = -.36 * hold(p, sentry, pirates, wolves, safe)
      peter.mood.lids = .86 * peak(p, hot, smoke, stand) + rest(p)
      peter.mood.smile = .46 * peak(p, wolves, hot, stand) + .19 * pinch(p)
      peter.mood.tilt = -.24 * peak(p, drawn, pirates, wolves) + .17 * pinch(p)
      peter.mood.nod = -.18 * peak(p, smoke, stand, late) - .092 * pinch(p)
      peter.mood.round = .46 * pinch(p)
      peter.pose('sit', .82 * peak(p, late, mix(late, asleep, .42), asleep))
      peter.rest(rest(p))
    }
    visitors.forEach((a, i) => {
      const k = i ? -1 : 1
      const up = hold(p, climb - .009 + i * .005, climb + .002 + i * .004, home - .009, home)
      const hover = ease(p, pathAt, trouble)
      const trudge = ramp(p, unsteady, pathAt)
      const stagger = sin(6.7 * t + i * 2.1)
      const at = path(p, [unsteady, vec(.17 - i * .43, .012, 3.23 + .14 * i)],
        [climb - .007, vec(.14 - i * .37, .007, 2.46 + i * .04)],
        [climb + .006, vec(.12 - i * .34, .019, 2.21 + .04 * i)],
        [home, vec(.13 - i * .31, .006, 2.02)], [pathAt, vec(-.34 + i * .13, .005, 1.93)],
        [trouble, vec(-.57 + i * .13, .123, 2.23 + .12 * k)],
        [past, vec(-.56 + i * .13, .123, 2.23 + .12 * k)], [136, vec(-1.26 - i * .14, .71 + .31 * i, 1.71)])
      a.visible = p >= unsteady
      // They arrive from opposite sides. Turn each right shoulder towards
      // the tip; even a few centimetres would put it out of Cobweb's reach.
      const face = mix(north, i ? 0 : north, hover)
      a.place(at.x + .041 * stagger * (1 - hover), at.z, mix(face, west, ease(p, past, 136)),
        at.y + up * (.177 + .031 * i), .21 * up, .25 * stagger * (1 - hover))
      a.stride(1.69 * trudge, hold(p, unsteady, climb, home, pathAt))
      a.fly(hover, .28)
      a.pose('brace', .53 * peak(p, climb, home, pathAt))
      a.mood.tilt = .21 * stagger
      a.mood.smile = .78 * ease(p, home, trouble)
      a.mood.glow = (.61 + .41 * up + .58 * pinch(p)) * ease(p, unsteady, climb - .015)
      a.watch(peter)
    })
  })
  d.contact(p => {
    const release = ease(p, drawn, pirates)
    const unsheathe = ease(p, sentry, drawn)
    const at = point(casework, 0, .567 * unsheathe, 0)
    const reach = peter.local(-.33, 1.09, .31).lerp(vec(-.04, .053, 2.55), rest(p))
    const grip = peter.hand('right', at.clone().lerp(reach, release), take(p), .96)
    sword.position.copy(at).lerp(grip, unsheathe)
    const up = new Quaternion().setFromEuler(new Euler(.39 + .76 * peak(p, pirates, wolves, safe), peter.yaw, .1, 'YXZ'))
    const flat = new Quaternion().setFromEuler(new Euler(-east, 0, -east, 'YXZ'))
    sword.quaternion.setFromAxisAngle(vec(1, 0, 0), PI).slerp(up, release).slerp(flat, rest(p))
    peter.hand('left', peter.at('head', .113, -.018, -.021), peak(p, drawn, pirates, wolves), .21)
    peter.hand('left', point(h.punches[0], .14, -.08, .081), peak(p, safe, hot, smoke), .14)
    peter.hand('left', vec(-.12, .06, 1.97), peak(p, late, mix(late, asleep, .72), asleep), .14)

    tip ??= nose(peter)
    touch.position.copy(point(peter.part('head'), tip.x, tip.y, tip.z))
    for (const [i, a] of visitors.entries()) {
      const k = i ? -1 : 1
      const close = hold(p, trouble, tweak, noseAt, past)
      const target = touch.position.clone().add(vec(.003, .002, .004 * k))
      const perch = target.clone().add(vec(-.017 * k, -1.31 * a.scale, .037 * k))
      a.pivot.position.lerp(perch, close)
      a.hand('right', target, close, .75, .22 + .56 * pinch(p))
      a.hand('left', target.clone().add(vec(-.018, -.018, .029 * k)), close, .24)
      a.hand('left', a.local(.34, 1.64, .17), peak(p, pathAt, trouble, tweak), .86, .05)
    }
  })
  return touch
}
