import { ease, hold, mix, peak, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { pin } from './gear'
import { east } from './steps'

const { sin, PI } = Math

/** The men have left the heavy chair on the trail. Keep both wings of
 * the search alive over the cut from “Scatter” to “disappeared”. */
export function search(d: Direction, hook: Performer) {
  const roles = ['starkey', 'cecco', 'giant', 'cookson', 'bill', 'mullins',
    'turley', 'noodler', 'alf', 'foggerty', 'scourie', 'teynte'] as const
  const chase = d.at(30, 'disappearing'), order = d.at(37, 'Scatter')
  const close = d.at(38, 'alone'), signal = d.at(34, 'Tiger Lily')
  const start = d.phase(order), end = d.phase(close)
  const men = roles.map((name, i) => {
    const a = d.actor(name, 0, 0, east)
    const x = i ? -.69 - Math.floor((i - 1) / 2) * 1.22 - (i % 2 ? .11 : .74) : .25
    const z = i ? (i % 2 ? -1.1 : 1.61) + .33 * sin(i * 5) : .62
    const weapon = i ? prop(d.s, i % 3 ? 'dagger' : 'cutlass') : null
    return { a, x, z, weapon }
  })
  const starkey = men[0].a
  d.block((p, t) => {
    men.forEach(({ a, x, z }, i) => {
      const forward = i === 0 || i % 2 === 1
      const to = forward ? east : -east
      const lane = i === 0 ? 2.81 : forward ? -1.73 + .38 * sin(i * 6) : 1.48 + .53 * sin(i * 6)
      const pause = start + .055 * (i % 4)
      const away = ramp(t, pause, end - .106 * (i % 5))
      const back = i === 0 ? .82 : 2.83
      const march = ease(t - .086 * i, d.phase(30), d.phase(chase))
      const about = ease(away, 0, .23)
      const leaving = !i && p >= order
      const face = i ? east - .15 + .25 * sin(i) : leaving ? -1.93 : east
      const from = leaving ? 1.57 : x
      const span = (forward ? 11.2 : -17.4) - from
      const distance = span * away
      a.place(from - back * (1 - march) + distance, mix(leaving ? 1.48 : z, lane, about), turn(face, to, about))
      a.visible = away < 1
      a.stride(back * march + Math.abs(distance), Math.max(hold(march, 0, .17, .83, 1), hold(away, 0, .11, .9, 1)), away > 0)
      if (!i) return
      const hide = peak(t - i * .17, d.phase(signal), d.phase(signal) + .88, d.phase(35))
      a.pose('crouch', (i % 3 ? .32 : .59) * hide)
      a.mood.bend = .064 + .09 * hide + .13 * away
      a.mood.shake = .42 * sin(i) * peak(p, 31, 32, 33)
      a.mood.brow = -.37 * peak(p, 30, 31, 32)
      a.mood.tilt = .15 * sin(i * 2) * peak(p, 34, 35, 36)
      a.watch(i % 3 ? hook : starkey, 1 - about)
      a.watch(vec(x + 1.65, 1.6, lane * 2), hide)
    })
  })
  d.contact(() => {
    men.forEach(({ a, weapon }, i) => {
      if (!weapon) return
      pin(weapon, a, 'hips', [-.233, .08, .109], PI + (i % 3 ? .26 : .54))
      a.hand('right', weapon.position, 1, .88)
    })
  })
  return starkey
}

export function johnny(d: Direction, smee: Performer) {
  const blade = prop(d.s, 'cutlass')
  return (draw = 0, twist = 0, hand = 0) => {
    // The frog swings back as he squats to take the mushroom. A rigid
    // vertical scabbard would bury Johnny's point in the grass.
    const sweep = .65 * ease(smee.at('hips').y, .79, .48)
    pin(blade, smee, 'hips', [-.243, .091, .132], PI + .37 + sweep)
    if (draw > 0) {
      const target = blade.position.lerp(smee.local(-.296, 1.19, .376), draw)
      blade.position.copy(smee.hand('right', target, 1, .94))
      blade.rotation.set(PI + .37 - 2.79 * draw, smee.yaw + .29 * draw, twist, 'YXZ')
    } else if (hand) smee.hand('right', blade.position, hand, .92)
  }
}
