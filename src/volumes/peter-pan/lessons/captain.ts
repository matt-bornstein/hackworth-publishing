import { ease, hold, mix, peak, ramp, vec } from '../direction'
import { ankle, bathroom, eyes, glance, mark, palmUp, seat, sleeper, type Room } from './room'

const { PI, sin } = Math

export function chair({ d, n, wendy, peter, john, tink }: Room) {
  d.s.view(.23, 2.474, 2.52, -1.88, .984)
  d.guide(wendy)
  mark(d, 'John and his blankets', () => eyes(john))
  d.cue(d.start, 'Side by side in the wing chair; Wendy takes the outer corner to see his face.')
  const gardens = d.word(82, 'Kensington Gardens', 'She sketches a route from the window; he clips off the end of her question.')
  const sometimes = d.word(83, 'Sometimes', 'A sideways wobble of the hand: only sometimes.')
  const where = d.word(84, 'mostly', 'Pin him to one place with the point of a finger.')
  const lost = d.word(85, 'lost boys', 'Let the name do the work, hands firmly on knees.')
  const who = d.word(86, 'Who', 'Move closer. Her eyebrows and her voice go up together.')
  const fall = d.word(87, 'fall out', 'A passenger tumbles from one cupped hand over the side of the other.')
  const pram = d.word(87, 'perambulators', 'Steer the pram with both fists at the same height.')
  const away = d.word(87, 'other way', 'Turn to look behind, quite unaware anything has fallen out.')
  const seven = d.word(87, 'seven days', 'Five fingers; then two more. Wendy silently checks his arithmetic.')
  const far = d.word(87, 'far away', 'Launch the passenger past the end of the armrest.')
  const captain = d.word(87, 'captain', 'Arms fold and chin goes up in sudden command.')
  const fun = d.word(88, 'fun', 'She half rises on the edge of the seat. Stop her there with a look.')
  const lonely = d.word(89, 'lonely', 'He clears a space in the air beside him. A sigh for the empty place.')
  const girls = d.word(90, 'girls', 'She points to herself as an example.')
  const clever = d.word(91, 'too clever', 'Turn the gallant compliment with an open hand.')
  const pleased = d.word(92, 'immensely', 'She draws her ankles together and suppresses a smile.')
  const there = d.word(92, 'John there', 'Point down the room at the sleeping brother. Peter sights along the finger.')
  const up = d.word(93, 'rose', 'Off the armchair in a single, rather too eager bound.')
  const start = d.word(93, 'kicked', 'Shift all his weight to the left, raise the right knee and uncoil it.')
  const toe = d.word(93, 'out of bed', 'Catch the hanging side of the blue counterpane with his toe.')
  const edge = d.word(93, 'blankets', 'The quilt skids across the mattress with the sleeping child still in its folds.')
  const floor = d.word(93, 'one kick', 'A soft landing, a tiny rebound and no second kick.')
  const forward = d.word(93, 'forward', 'Wendy gets down at once. Peter draws his hands behind him.')
  const forbid = d.word(93, 'not captain', 'Up goes her forefinger. He hangs his head, looking sideways at John.')
  const sleep = d.word(93, 'placidly', 'They bend to listen to a remarkably contented sleeper.')
  const kind = d.word(93, 'kind', 'She straightens and releases him with a smile.')
  const kiss = d.word(93, 'give me', 'Wendy steps up to him. His hand goes to the fold holding the silver.')
  d.block((p, t) => {
    bathroom(tink, t)
    const run = ease(p, up, start)
    const move = ease(p, edge - .032, edge + .017)
    const drop = ramp(p, edge, floor) ** 2
    sleeper(john, n, move, drop, peak(p, floor, floor + .006, floor + .017))
    peter.route(p,
      [up, 2.76, -1.99, -.794, seat(peter, .45)],
      [start, 2.985, .999, .03], [toe, 2.985, 1.061, .034], [edge, 2.97, 1.127, -.21],
      [forward, 2.363, .796, -1.94], [forbid, 1.86, .531, -1.41],
      [sleep, 1.839, 1.361, .529], [kind, 1.72, .839, -1.69], [kiss, 1.662, .636, -1.32])
    const leave = ease(p, toe, 93.222)
    wendy.route(p,
      [toe, 2.40, -2.21, -.279, seat(wendy, .45)],
      [93.222, 1.736, -1.209, .54], [forward, 1.356, -.153, .733],
      [forbid, 1.331, .43, 1.213], [sleep, 1.392, 1.207, .743],
      [kind, 1.16, .719, 1.719], [kiss, 1.148, .707, 1.64])
    const kick = hold(p, start, toe, toe + .006, edge + .027)
    const pramWatch = hold(p, who, fall, away, seven)
    const count = peak(p, away, seven, far)
    const proud = hold(p, far, captain, fun, lonely)
    const countenance = hold(p, clever, pleased, there, up)
    const scold = peak(p, forward, forbid, sleep)
    const hush = peak(p, forbid, sleep, kind)
    const peer = hold(p, there, up, forward, forbid) + hush
    const knees = peak(p, floor, forward, forbid)
    peter.pose('sit', 1 - run)
    peter.fly(2.04 * run * (1 - run), .3)
    peter.pose('brace', .22 * knees)
    wendy.pose('sit', 1 - leave)
    wendy.pose('brace', .53 * peak(p, 93.196, 93.234, forward))
    wendy.pose('argue', .71 * scold, ramp(p, forward, sleep))
    peter.mood.lean = .15 * peak(p, sometimes, where, lost) + .146 * pramWatch - .201 * kick
    peter.mood.bend = -.17 * proud + .17 * peak(p, fun, lonely, girls) + .27 * hush - .12 * kick
    peter.mood.nod = .18 * count - .132 * proud + .229 * scold
    peter.mood.shake = .36 * peak(p, pram, away, seven)
    peter.mood.smile = .19 + .27 * proud - .37 * peak(p, fun, lonely, girls) - .24 * scold
    peter.mood.brow = .22 * peak(p, girls, clever, there) - .46 * kick
    wendy.mood.smile = .14 + .29 * peak(p, captain, fun, lonely) + .389 * countenance - .24 * scold
    wendy.mood.brow = .58 * peak(p, lost, who, fall) + .78 * peak(p, start, floor, forward) - .58 * scold
    wendy.mood.tilt = -.14 * peak(p, gardens, sometimes, where) + .169 * peak(p, fun, lonely, clever)
    wendy.mood.bend = .22 * peak(p, lost, who, fall) + .13 * peak(p, captain, fun, lonely) + .28 * hush
    wendy.mood.twist = .29 * hold(p, 81, gardens, where, lost) + .41 * peak(p, pleased, there, up)
    wendy.mood.flush = .23 * countenance + .31 * scold
    glance(wendy, peter, [john, peer], [vec(2.545, .86, -1.69), pramWatch + count])
    glance(peter, wendy, [john, peer], [vec(3.86, 1.264, -2.44), peak(p, pram, away, seven)])
  })
  d.contact((p, t) => {
    const roll = peak(p, who, fall, pram), handle = hold(p, fall, pram, away, seven)
    const count = hold(p, away, seven, seven + .041, far)
    const carry = peak(p, seven, far, captain)
    const fold = hold(p, far, captain, fun, lonely)
    const flatter = peak(p, girls, clever, pleased)
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left', other = k < 0 ? 'L' : 'R'
      const at = peter.at('chest', k * (.154 - .091 * roll), -.123 + .247 * count, .334 + .058 * carry)
      if (k < 0) {
        at.y -= .195 * roll - .223 * carry
        at.z += .095 * roll + .092 * carry
      }
      at.lerp(peter.at('arm' + other, 0, -.179 + k * .041, .084), fold)
      const two = k < 0 ? count : 0
      peter.hand(side, at, Math.max(roll, handle, count, carry, fold), .15 + .74 * handle + .69 * two,
        .14 + .71 * handle, vec(-k * .89 * handle, 1 - handle, .21 * handle + .98 * count))
      if (two) {
        // The middle finger joins the index; the last two stay folded.
        for (const joint of ['f31R', 'f32R', 'f33R']) {
          const q = peter.part(joint).quaternion
          q.slerp(q.clone().identity(), .93 * two)
        }
      }
      peter.hand(side, peter.at('waist', k * .11, -.028, -.159), peak(p, floor, forward, forbid), .41)
    }
    peter.hand('right', peter.at('chest', -.209, .042, .316), peak(p, gardens, sometimes, where),
      .083, .03, vec(.23, 1, .254 * sin(t * 7)))
    peter.hand('right', wendy.at('armL', .072, .052, 0), flatter, .19, .058, palmUp())
    peter.hand('left', peter.at('chest', .362, .034, .264), peak(p, fun, lonely, girls), .22, .071, palmUp())
    wendy.hand('right', wendy.at('chest', -.43, .193, .256), peak(p, 81, gardens, sometimes), .64, .032)
    wendy.hand('left', peter.at('thighR', -.057, .135, .084), peak(p, sometimes, where, lost), .73, .042)
    wendy.hand('left', wendy.at('chest', .024, .099, .142), peak(p, lonely, girls, clever), .24)
    wendy.hand('left', vec(2.559, .883, -1.526), hold(p, pleased, there, up, toe), .72, .034)
    wendy.part('calfL').rotateZ(-.23 * peak(p, clever, pleased, there))
    peter.hand('right', peter.at('waist', -.102, .046, .102), ease(p, kind, kiss), .22)

    const tuck = hold(p, start, toe, toe + .004, edge + .014)
    const stretch = ease(p, start, toe)
    const swept = ease(p, toe, edge)
    const ankleY = .571 + .072 * sin(stretch * PI) + .056 * swept
    ankle(peter, 'R', vec(2.884, ankleY, mix(1.168, 1.473, stretch) + .125 * swept), tuck, -.012)
  })
}
