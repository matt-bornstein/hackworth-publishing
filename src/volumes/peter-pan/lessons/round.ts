import { ease, hold, mix, peak, turn, vec, type Direction, type Performer } from '../direction'
import { snatch } from './articles'
import { eyes, glance, glide, half, mark, type Air, type Room } from './room'

const { PI, sin, cos, atan2 } = Math
const order = { john: 0, peter: half, wendy: PI, michael: -half, tink: .912 }
export type Flier = keyof typeof order
export const fliers = Object.keys(order) as Flier[]

// One line in a winding dance. The head leads into a turn, the outside
// leg sweeps back. In elevation the four strands cross twice in a circuit;
// in plan they retain their quarter-turn intervals. Tink has an inner lane.
export function orbit(d: Direction, p: number, who: Flier): Air {
  const offset = order[who], t = d.phase(p)
  const phase = 2 * PI * (t - d.phase(176)) / (d.phase(177) - d.phase(176))
  const a = phase + offset + .076 * sin(phase + offset * 1.4)
  const fairy = who === 'tink', lead = who === 'peter'
  const rx = fairy ? .85 : 1.689, rz = fairy ? 1.241 : 2.256
  const x = rx * sin(a), z = .137 + rz * cos(a)
  const y = (fairy ? 2.703 : 1.61) + (fairy ? .228 : .473) * sin(2 * a + .57 * offset)
  const yaw = atan2(rx * cos(a), -rz * sin(a))
  return [p, x, y, z, yaw, (lead ? .937 : .74) - .123 * cos(a * 2), -.309 - .121 * cos(a)]
}

export function turnIn(a: Performer, at: Air, weight = 1) {
  const [, x, y, z, bearing, pitch, roll] = at
  a.place(mix(a.x, x, weight), mix(a.z, z, weight), turn(a.yaw, bearing, weight),
    mix(a.y, y, weight), mix(a.pivot.rotation.x, pitch, weight), mix(a.pivot.rotation.z, roll, weight))
}

export function topper(r: Room) {
  const { d, peter, john, michael, wendy, tink, hat } = r
  d.s.view(.023, 4.617, .049, .449, 2.128)
  mark(d, 'John', () => eyes(john), false)
  mark(d, 'The Sunday hat', () => hat.position)
  d.cue(d.start, 'The four keep winding round one another. John breaks formation to look out.')
  const out = d.word(177, 'go out', 'Point into the curtained bay, legs still trying to run.')
  const lure = d.word(178, 'luring', 'Peter glides on as if the thought had never occurred to him; the smile gives him away.')
  const ready = d.word(179, 'ready', 'Michael shoots ahead on the inside.')
  const billion = d.word(179, 'billion', 'Straighten both little legs to make the longest possible mile.')
  const hesitate = d.word(179, 'hesitated', 'Wendy turns upright, pulling the heels beneath her, and looks back at the three beds.')
  const tails = d.word(180, 'Mermaids', 'Peter brings his two hands together in the old promise of a fin.')
  const yes = d.word(181, 'Oo', 'Her arms and chin lift again, a little before the rest of her.')
  const pirates = d.word(182, 'pirates', 'Peter looks straight at John and mimes drawing a blade.')
  const echo = d.word(183, 'Pirates', 'John breaks the outside circle in an abrupt dive at the top of the chest.')
  const grab = d.word(183, 'seizing', 'Hook the fingers of his right hand under the curled brim. Thumb on top.')
  const crown = d.word(183, 'hat', 'Swing it up and settle the lining on his curls.')
  const go = d.word(183, 'at once', 'Screw the brim down and with one great kick rejoin the flight.')
  d.block(p => {
    const dart = hold(p, lure, ready, billion, hesitate)
    const pause = peak(p, billion, hesitate, yes)
    const stalk = hold(p, yes, pirates, crown, 184)
    for (const who of fliers) {
      const a = r[who]
      turnIn(a, orbit(d, p, who))
      a.fly(1, who === 'peter' ? .09 : .39)
      a.mood.wind = .82
      a.mood.smile = .38
    }
    // Peel off at different heights. John checks himself just before the
    // brass knobs; his shoulder is down at the level of the silk band.
    const peel = hold(p, yes, pirates, go - .072, 184)
    const round = orbit(d, p, 'john')
    glide(d, john, p,
      [yes, -.275, 1.44, 1.96, -1.632, .82, -.233],
      [pirates, -1.371, 1.593, -.21, -2.346, 1.108, .392],
      [echo, -2.311, 1.147, -1.674, -2.374, .788, .223],
      [grab, -3.541, .167, -2.744, 3.028, .133, -.071],
      [crown, -3.385, .419, -2.531, 1.261, .172, .093],
      [go, -1.935, 1.316, -2.154, .871, .676, -.395],
      orbit(d, 184, 'john'))
    turnIn(john, round, 1 - peel)
    john.mood.tilt = .14 * peak(p, out, lure, ready) + .096 * peak(p, grab, crown, go)
    john.mood.smile = .24 + .36 * stalk
    john.mood.brow = .31 * peak(p, 177, out, lure) + .71 * peak(p, pirates, echo, grab)
    const focus = hold(p, pirates - .021, echo, grab, crown)
    glance(john, peter, [vec(.09, 1.81, -3.51), peak(p, 177, out, lure)],
      [vec(-3.49, 1.074, -3.24), focus])
    peter.mood.smile = .234 + .481 * peak(p, out, lure, ready)
    peter.mood.brow = -.21 * peak(p, yes, pirates, grab)
    glance(peter, wendy, [john, ease(p, yes, pirates)])
    const fast = orbit(d, p + .318 * dart, 'michael')
    fast[1] *= 1 - .313 * dart
    fast[2] += .359 * dart
    fast[5] = mix(fast[5], 1.24, dart)
    turnIn(michael, fast)
    michael.fly(1, .576 - .51 * dart)
    michael.mood.jaw = .35 * dart
    michael.mood.smile = .519
    michael.watch(john, .424)
    turnIn(wendy, [hesitate, -.824, 1.134, -.835, -1.69, .046, -.041], pause)
    wendy.fly(1, .45 - .389 * pause)
    wendy.mood.smile = .44 - .391 * pause
    wendy.mood.brow = .294 * pause
    wendy.mood.nod = -.139 * peak(p, tails, yes, pirates)
    glance(wendy, peter, [r.n.wendy.pillow, pause])
    tink.watch(john)
    tink.mood.glow = 1.16
  })
  d.contact((p, t) => {
    snatch(r, p, t, grab, crown)
    john.hand('left', vec(0, 2.147, -3.332), peak(p, 177, out, lure), .761, .054)
    for (const side of ['right', 'left'] as const) {
      peter.hand(side, peter.at('chest', side === 'left' ? .023 : -.023, .184, .341),
        peak(p, hesitate, tails, yes), .163, .074)
      wendy.hand(side, wendy.at('chest', side === 'left' ? .19 : -.19, .412, .337),
        peak(p, tails, yes, pirates), .141, .067)
    }
    peter.hand('right', peter.at('chest', -.263, .289, .205), peak(p, yes, pirates, grab), .866)
    michael.part('calfL').rotateX(-.137 * peak(p, ready, billion, hesitate))
    michael.part('calfR').rotateX(-.254 * peak(p, ready, billion, hesitate))
  })
}
