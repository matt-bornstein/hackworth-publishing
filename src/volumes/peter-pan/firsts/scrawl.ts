import { chair } from '../../../furniture'
import { paint } from '../../../furniture/finishes'
import { sequence, signs, type P } from '../../../furniture/workshop'
import { spark } from '../../../world/workshop'
import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { asleep, eyes, focus, half, nurse, pi, piece, seat, type Nursery } from './room'
import { ink, lettering } from './writing'

const { sin, cos } = Math

function islandOfChairs(d: Direction) {
  const island = piece(d.s.live, 'The table-cloth island', m => {
    const lace = paint('batiste', 0xfbf4d3), stripe = paint('damask', 0x995350)
    const drop = (u: number, v: number): P => {
      const t = 2 * u - 1
      const hang = ease(Math.abs(t), .72, 1)
      const fold = .016 * cos(u * 8 + v * 30)
      return [
        .935 * sin(t * half) + t * hang * (.12 + fold),
        .941 - .115 * cos(t * half) ** 2 - hang * (.68 + .041 * sin(21 * v)) + fold,
        .28 + (v - .5) * .866,
      ]
    }
    for (const side of signs) m.patch(lace, 72, 45, (u, v) =>
      [...drop(u, v), .93 + .07 * cos(v * 30), 3.37 * u, .866 * v], false, side > 0)
    for (const v of [.01, .04, .085, .95, .99])
      m.tube(stripe, sequence(121, i => drop(i / 120, v)), .0043, 7)
    for (const u of [.02, .05, .95, .98])
      m.tube(stripe, sequence(60, i => drop(u, i / 59)), .0032, 7)
  })
  const stops = signs.map(k => {
    const seat = chair()
    seat.position.set(.667 * k, 0, .28)
    seat.rotation.y = -k * half
    island.add(seat)
    d.s.block(.67 * k, .28, .54, .54)
    return d.s.walls.at(-1)!
  })
  return (on: boolean) => {
    island.visible = on
    stops.forEach((rect, i) => {
      const x = on ? .667 * signs[i] : d.s.bounds[1] + 1
      rect[0] = x - .27
      rect[1] = x + .27
      rect[2] = .01
      rect[3] = .55
    })
  }
}

export function scrawl(d: Direction, n: Nursery) {
  d.cue(20, 'A child’s reach from shore to shore. John brings his entire island under two chair backs.')
  const day = d.word(20, 'play at it by day', 'Wendy and John hold the striped hem high for Michael to crawl out.')
  const minute = d.word(20, 'two minutes', 'The same three faces on their pillows now; the room grows enormously high.')
  const light = d.word(20, 'night-lights', 'Three pin-points of reassurance, and a last small start from John.')
  d.cue(21, 'Mary passes from bed to bed, each sleeper hiding the answer to a puzzle.')
  const perplex = d.word(21, 'most perplexing', 'A bright stroke begins above John; Mary brings a finger to the loop.')
  const first = d.word(21, 'word Peter', 'The last letter kicks higher than the rest.')
  const second = d.word(21, 'John and Michael', 'The same signature is forming over Michael, at a different angle.')
  const more = d.word(21, 'Wendy’s began', 'Count them on the cover. A third and a fourth cross each other.')
  const bold = d.word(21, 'bolder letters', 'The large one tilts up, as if its nose were in the air.')
  const cocky = d.word(21, 'oddly cocky', 'Mary tilts her own head by exactly as much.')
  const regret = d.word(22, 'rather cocky', 'Wendy comes up on her elbows and owns to it with a rueful nod.')
  d.cue(23, 'Mary sits down where she can see Wendy properly and opens both hands.')
  d.cue(24, 'A proper name at last. Wendy taps the place where the writing was.')
  const remember = d.word(25, 'thinking back', 'The mother’s attention travels beyond the bed, years away.')
  const spirits = d.word(25, 'the fairies', 'A procession of wandering lights about two very small figures.')
  const walk = d.word(25, 'part of the way', 'The older takes the smaller by the hand for the dark part of the passage.')
  const rest = d.word(25, 'not be frightened', 'Now leave the hand in the ring of little lights.')
  const doubt = d.word(25, 'quite doubted', 'The figures fade into the curtains. Mary recalls her respectable years.')
  const high = d.word(26, 'grown up', 'A flat hand marks the height of a man.')
  const contradict = d.word(27, 'isn’t grown up', 'Shake the curls quite hard. Wendy arrests the ascending hand.')
  const size = d.word(27, 'just my size', 'Measure against her own crown instead.')
  const certain = d.word(27, 'just knew it', 'Come to rest, quite certain; look up as the door swings.')
  d.cue(28, 'George has come to hear the difficulty at the end of the bed.')
  const smile = d.word(28, 'smiled pooh-pooh', 'A finger wagged under his nose sweeps the problem aside.')
  const dog = d.word(28, 'nonsense Nana', 'Lay the whole thing at the feet of the nurse. She looks from him to Wendy.')
  const blow = d.word(28, 'blow over', 'Wave the last little stroke away towards the polished window.')
  const shock = d.word(29, 'troublesome boy', 'The loop writes itself again behind his back. Mary sees it.')

  const wendy = d.actor('wendySchool', -.59, .9).look('wendy')
  const john = d.actor('johnSchool', .64, .87).look('john')
  const michael = d.actor('michaelSchool', 0, .36).look('michael')
  const mary = d.actor('mary', 2.8, 1.19)
  const george = d.actor('george', 0, 6.6)
  const peter = d.actor('peter', -.53, -2.34)
  const other = d.actor('boy', .18, -2.38)
  const nana = nurse(d, [minute, -2.45, 4.21, half, .1], [size, -2.45, 4.21, half, .1],
    [certain, -1.35, 4.21, half], [smile, -1.24, 2.9, pi], [dog, -.97, 1.49, -2.81])
  const play = islandOfChairs(d)
  const lights = sequence(11, i => spark(d.s.live, 0, 0, 0, i % 3 ? 0xffd381 : 0xbdf3dd, .145, .8))
  const signatures = [
    [3.09, 1.09, 2.01, .74, perplex, first], [-3.03, 1.04, .84, .67, first, second],
    [-3.32, 1.09, -1.34, .68, second, more], [-2.79, .97, -.93, .77, more, bold],
    [-3.2, 1.27, -1.18, 1.03, more + .026, bold + .03], [-2.78, 1.44, -1.1, 1.31, bold, cocky],
    [-.07, 1.2, -3.41, 1.63, shock, 29.98],
  ].map(([x, y, z, scale, a, b], i) => {
    const label = piece(d.s.live, `A name above the pillow · ${i}`)
    const show = ink(label, 'Peter', lettering('Peter', -265, -57, 11), 4.1, true)
    label.scale.setScalar(scale)
    return (p: number, t: number) => {
      const done = ease(p, a, b)
      const spun = .18 * sin(i * 4.12) + .26 * done
      label.rotation.set(half, i ? .37 : -.4, spun, 'YXZ')
      label.position.set(x, y + .038 * sin(t * 1.42 + i), z)
      show(done)
      label.visible = p >= a && (i === 6 || p < 22 + i * .082)
    }
  })
  d.s.view(.13, 4.28, -.26, .35, .98)
  focus(d, 'A name in the night', false, p => eyes(p < minute ? wendy : mary).add(vec(0, .19, 0)))
  focus(d, 'Peter Pan?', true, p => p >= shock ? vec(-.07, 1.54, -3.41) :
    eyes(p < 28 ? wendy : george).add(vec(0, .16, 0)))
  d.block((p, t) => {
    const before = p < minute
    const dusk = ease(p, day, minute)
    const sit = ease(p, cocky, 22.17)
    const glimpsed = hold(p, remember, spirits, rest, doubt)
    play(before)
    n.gas(.95 - .88 * dusk)
    n.nights(ease(p, minute, light), ease(p, minute + .031, light), ease(p, light - .052, light + .017))
    n.wendy.tuck(before ? 0 : 1 - sit)
    n.michael.tuck(before ? 0 : 1)
    n.john.tuck(before ? 0 : 1)
    n.door(ease(p, size, certain))
    d.s.exposure = 1.07 - .16 * dusk + .2 * glimpsed
    signatures.forEach(show => show(p, t))
    mary.visible = nana.root.visible = !before
    george.visible = p >= size
    nana.move(p, { sleep: 1 - ease(p, size, certain), turn: .45 * peak(p, dog, blow, shock), tail: .13 })
    george.route(p, [size, 0, 6.6, pi], [certain, 0, 4.68, pi], [28, -.14, 1.18, -2.88],
      [smile, -1.16, -.36, -2.16], [dog, -1.31, -.55, -.63], [blow, -1.31, -.55, -1.81])
    george.watch(p < dog || p > blow ? mary : nana.jaw)
    george.mood.smile = .41 * hold(p, certain, smile, dog, shock)
    george.mood.shake = .2 * peak(p, 28, smile, dog)
    if (before) {
      wendy.place(-.59, .943, 2.55)
      john.place(.61, .928, -2.49)
      wendy.watch(michael)
      john.watch(michael)
      michael.route(p, [20, 0, .25, 0], [day, 0, .79, 0], [minute, .1, 1.34, -.96])
      michael.pose('crouch', 1 - ease(p, day, minute))
      michael.mood.smile = .65
      john.mood.bend = .34 * peak(p, 20, day, minute)
    } else {
      wendy.wear('wendy')
      john.wear('john')
      michael.wear('michael')
      asleep(john, 'john', ease(p, minute, light + .072))
      asleep(michael, 'michael', ease(p, minute, 21))
      john.mood.nod = .19 * peak(p, minute, light, 21)
      // Keep her pelvis over the same place as she sits up.
      wendy.place(mix(-2.56, -3.31, sit), mix(-1.18, -1.07, sit), half - .74 * sit,
        mix(.666, seat(wendy, .55), sit) + .076 * sin(pi * sit), -half * (1 - sit))
      wendy.rest(1 - sit)
      wendy.pose('sit', sit)
      wendy.watch(p < 28 ? mary : george, sit)
      wendy.mood.lids = ease(p, minute, 21) * (1 - ease(p, bold, cocky))
      wendy.mood.grief = .29 * peak(p, 22, regret, 23)
      wendy.mood.shake = .21 * peak(p, high, contradict, size) * sin(11 * t)
      wendy.mood.nod = .21 * (peak(p, regret, 22.62, 23) + peak(p, 24, 24.4, 25))
    }
    mary.route(p, [minute, 2.81, 1.16, 0], [perplex, 3.02, 1.16, .04],
      [first, 1.58, .92, -2.09], [second - .05, -1.83, -.23, -half], [second, -3, -.23, -.19],
      [more, -3.05, -.23, -2.97], [bold, -2.84, -.25, -2.74],
      [22, -2.69, -.26, -2.67], [23, -2.645, -.79, -.99, seat(mary, .55)],
      [remember, -2.645, -.79, -.99, seat(mary, .55)], [spirits, -2.645, -.79, -1.32, seat(mary, .55)],
      [contradict, -2.645, -.79, -1.32, seat(mary, .55)], [size, -2.744, -.798, -1.29, seat(mary, .55)],
      [certain, -2.69, -.79, -.98, seat(mary, .55)], [28, -2.65, -.79, .693, seat(mary, .55)])
    mary.pose('sit', ease(p, 22, 23))
    mary.watch(p < first ? vec(3.09, 1.09, 2.01) : p < second ? vec(-3.03, 1.04, .84) :
      p < cocky ? vec(-2.78, 1.44, -1.1) : p < 28 ? wendy : p < shock ? george : vec(-.07, 1.2, -3.41))
    mary.watch(peter, glimpsed)
    mary.mood.tilt = .27 * peak(p, bold, cocky, 23) - .14 * glimpsed
    mary.mood.grief = .35 * glimpsed
    mary.mood.brow = .62 * ease(p, shock, 30)
    mary.mood.jaw = .39 * ease(p, shock, 30)
    mary.mood.twist = -.89 * glimpsed + .61 * hold(p, size, 28, dog, 29)
    mary.mood.bend = .17 * peak(p, contradict, size, certain)
    peter.visible = other.visible = glimpsed > .01
    const away = ease(p, spirits, rest), bye = ease(p, rest, doubt)
    peter.place(-.53 + .54 * away - .44 * bye, -2.29 - 1.8 * away, 2.86 - bye * 1.67, .16 * away + .35 * bye)
    other.place(.11 + .54 * away, -2.28 - 1.8 * away - .17 * bye, 2.91, .19 * away)
    peter.fly(away * .66, .08)
    other.stride(1.87 * away, glimpsed)
    peter.watch(other)
    other.watch(peter)
    n.curtains(.99 * bye * (1 - ease(p, doubt, high)))
    lights.forEach((sp, i) => {
      const a = i * 2.4 + t * .77
      sp.visible = peter.visible
      sp.position.set(other.x + cos(a) * .39, .31 + i * .133 + .08 * sin(1.91 * t), other.z + sin(a) * .24)
      sp.scale.setScalar(.147 * glimpsed)
    })
  })
  d.contact(p => {
    if (p < minute) {
      wendy.hand('right', vec(-.39, .86, .704), 1, .52)
      john.hand('left', vec(.39, .86, .704), 1, .6)
    }
    const touch = hold(p, 21, perplex, perplex + .012, first)
    mary.hand('left', vec(3.03, 1.142, 1.728), touch, .49, .016)
    mary.hand('right', vec(-2.98, 1.14, .259), peak(p, second - .04, second, more), .45, .046)
    if (p >= 22) {
      for (const k of signs) mary.hand(k > 0 ? 'left' : 'right', mary.local(k * .298, .97, .344),
        peak(p, 22.8, 23.44, 24.18), .081, .027, vec(0, 1, 0))
      wendy.hand('right', vec(-2.97, .641, -.96), peak(p, 24, 24.55, remember), .56, .032)
      const measure = hold(p, 26, high, size, certain)
      const height = wendy.at('head', .014, .164, .031)
      const low = ease(p, contradict, size)
      const adult = mary.hand('right', vec(-2.907, 1.69, -.94).lerp(height, low), measure, .14, .084, vec(0, -1, 0))
      wendy.hand('left', adult.clone().add(vec(.013, .018, .016)), hold(p, contradict, size, size + .09, certain), .42)
      const link = hold(p, spirits, walk, rest, rest + .04)
      if (link) {
        const hand = peter.hand('right', peter.at('armR').lerp(other.at('armL'), .5).add(vec(0, -.24, 0)), link, .65)
        other.hand('left', hand.add(vec(0, -.013, 0)), link, .54)
      }
      const wave = peak(p, dog, blow, 29)
      george.hand('right', point(george.pivot, -.29 + .37 * wave, 1.32, .377),
        Math.max(wave, peak(p, 28, smile, dog)), .2, .011)
    }
  })
}
