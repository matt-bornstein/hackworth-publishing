import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { align, asleep, eyes, focus, half, pi, reach, seat, type Nursery } from './room'

const { sin, cos } = Math

// The trail leads *in* from the unbroken sill, not from the nursery door.
// The first leaf is the one Mary will hold up to the light in both cuts.
export function trail(d: Direction) {
  const spots = [[-.24, -3.79], [.13, -4.34], [.44, -4.04], [.17, -3.66],
    [-.72, -3.7], [.11, -3.32], [.41, -2.96], [.02, -2.8]]
  return spots.map(([x, z], i) => {
    const leaf = prop(d.s, 'leaf')
    leaf.name = `Skeleton leaf · ${i + 1}`
    leaf.position.set(x, .012, z)
    leaf.rotation.set(-half, 2.08 * i, 0, 'YXZ')
    leaf.scale.setScalar(1 + .13 * sin(3.8 * i))
    return leaf
  })
}
export function liftLeaf(mary: Performer, leaf: ReturnType<typeof prop>, grip: number, lift: number, tilt: number) {
  const ground = vec(-.24, .012, -3.79)
  const near = mary.at('lips', -.119, -.184, .211)
  const hand = mary.hand('right', ground.clone().lerp(near, lift), grip, .63, .41)
  leaf.position.copy(ground).lerp(hand, grip)
  leaf.rotation.set(mix(-half, -.27 + .21 * tilt, lift), (mary.yaw + .53 * tilt) * lift,
    -.29 * lift, 'YXZ')
}

export function leaves(d: Direction, n: Nursery) {
  d.cue(30, 'Wendy has no more sense of a mystery than she has of a crease in her sleeve.')
  const mention = d.word(30, 'remember to mention', 'An afterthought interrupts a game of catch; turn back to the window.')
  const game = d.word(30, 'a game with him', 'One last, perfectly ordinary throw into her own two hands.')
  const look = d.word(30, 'disquieting revelation', 'Across the nursery Mary has stopped walking.')
  const find = d.word(30, 'leaves of a tree', 'One, two, a little scattering of them. Follow the trail towards the pane.')
  const bend = d.word(30, 'not there', 'Go down and pick one up from the floor by its stem.')
  const inspect = d.word(30, 'puzzling over them', 'Hold it between the light and her eyes.')
  const peter = d.word(31, 'Peter again', 'Wendy points to her own coverlet as if the explanation were obvious.')
  d.cue(32, 'Mary turns slowly away from the light, holding the leaf very still.')
  const feet = d.word(33, 'wipe his feet', 'Demonstrate a proper scrape of each sole. Finish with a tiny sigh.')
  const came = d.word(34, 'sometimes came', 'Fall back into the remembered hour. A small visitor is coming down from the window.')
  const sit = d.word(34, 'sat on the foot', 'The visitor balances on the low rail of the sleeping girl’s bed.')
  const blow = d.word(34, 'played on his pipes', 'Hands either side of the reeds. Bring a different bore under the lower lip.')
  const sleep = d.word(34, 'never woke', 'Wendy only rolls her head. He takes the tune down to nothing.')
  const knew = d.word(34, 'she just knew', 'Back to the ridiculous morning certainty; the rail is empty again.')
  const knock = d.word(35, 'without knocking', 'Mary knocks twice on the wood below the glass, looking at the door.')
  const sash = d.word(36, 'by the window', 'Wendy brings her mother’s attention right back to that glass.')
  const three = d.word(37, 'three floors up', 'A disbelieving look down; three measures with a falling palm.')
  const foot = d.word(38, 'foot of the window', 'Wendy’s finger traces the scatter backwards, to its first leaf.')
  d.cue(39, 'Mary follows the finger. The first leaf nearly touches the skirting.')
  const natural = d.word(40, 'so natural', 'The objection she was about to make will not do. Lower the hand.')
  const cry = d.word(41, 'why did you not', 'Reach for Wendy before she can slip away.')
  const forgot = d.word(42, 'forgot', 'Slip through the appeal with a little shrug.')
  const hurry = d.word(42, 'hurry', 'A bright change of direction and a flying exit for breakfast.')
  d.cue(43, 'The child gone, Mary looks up at the impossible window, then at the thing in her fingers.')

  const mary = d.actor('mary', 1.44, .18)
  const wendy = d.actor('wendy', -1.32, -1.16)
  const guest = d.actor('peter', 0, -5.45)
  const pipes = prop(d.s, 'pipes'), ball = prop(d.s, 'ball')
  const leaves = trail(d)
  const memory = (p: number) => p >= came && p < knew
  d.s.view(1.22, 2.44, -.79, -2.05, 1.08)
  focus(d, 'An untidy visitor', false, p =>
    eyes(memory(p) ? guest : p < look ? wendy : mary).add(vec(0, .18, 0)))
  focus(d, 'The foot of the window', true, p =>
    eyes(p < 39 ? wendy : mary).add(vec(0, .18, 0)))
  d.block((p, t) => {
    const nightly = memory(p)
    const scrape = peak(p, 33, feet, 33.77)
    const crouch = hold(p, find, bend - .015, inspect, peter)
    const threeSteps = hold(p, 37, three, 38, foot)
    guest.visible = pipes.visible = nightly
    mary.visible = !nightly
    n.window(nightly ? 1 : 0)
    n.nights(+nightly, +nightly, +nightly)
    n.gas(0)
    n.fire(nightly ? .49 : .22)
    n.wendy.tuck(+nightly)
    d.s.exposure = nightly ? .48 : 1
    leaves.forEach(l => { l.visible = !nightly })
    ball.visible = p < hurry
    mary.route(p, [30, 1.44, .18, -2.7], [game, .83, -1.34, -2.93], [look, .41, -2.18, -2.72],
      [find, -.44, -3.36, pi], [inspect, -.44, -3.36, pi], [32.32, -.44, -3.12, -.44],
      [knew, -.44, -3.12, -.44], [knock, .31, -4.11, -2.98], [sash, .34, -4.07, -1.87],
      [three, .34, -4.07, -2.98], [39, .27, -3.91, -2.03],
      [natural, .12, -3.51, -.77], [cry, -.36, -3.036, -.68], [forgot, -.34, -3, -.61],
      [43, -.39, -3.13, -.22], [43.79, -.42, -3.23, 2.81])
    mary.pose('kneel', crouch)
    mary.pose('crouch', .66 * peak(p, 35, knock, 36))
    mary.mood.bend = 1.535 * hold(p, find, bend - .012, bend + .004, inspect) + .29 * threeSteps +
      .35 * peak(p, foot, 39, natural) + .48 * hold(p, 41, cry, forgot, hurry)
    mary.mood.tilt = -.23 * peak(p, inspect, peter, 33) + .18 * peak(p, 39, natural, cry)
    mary.mood.brow = -.39 * peak(p, look, inspect, 32) + .43 * ease(p, natural, cry)
    mary.watch(p < inspect ? vec(-.24, .05, -3.79) : p < knew ? wendy : p < 36 ? vec(0, 1.35, 5.2) :
      p < 40 ? vec(.13, .08, -4.34) : p < 43.29 ? wendy : vec(.09, 1.35, -4.6))
    if (nightly) {
      asleep(wendy, 'wendy')
      wendy.mood.tilt += .24 * ease(p, blow, sleep)
      const approach = ease(p, came, sit)
      guest.place(mix(0, -2.17, approach ** 1.5), mix(-4.47, -1.18, approach), -half,
        mix(.99, seat(guest, .83), approach) + .28 * sin(pi * approach))
      guest.fly(1 - approach)
      guest.pose('sit', approach)
      guest.mood.round = hold(p, sit, blow, sleep, knew)
      guest.mood.nod = .068 * sin(t * 4.35)
      guest.watch(wendy)
    } else {
      wendy.route(p, [30, -1.32, -1.16, 1.03], [mention, -1.09, -.81, 1.45], [game, -1.11, -.86, 2.6],
        [inspect, -1.21, -2.32, 2.37], [came, -1.21, -2.32, 2.37], [knew, -1.21, -2.32, 2.37],
        [knock, -.42, -3.17, 2.5], [foot, -.43, -3.94, 2.97], [39, -.45, -3.82, 2.13],
        [natural, -.78, -2.69, 2.11], [forgot, -.7, -2.55, 2.17], [hurry, -.56, -2.27, .16],
        [43.14, -.08, 1.84, .02], [43.62, 0, 5.38, 0], [44, .12, 7.84, .11])
      wendy.visible = p < 43.97
      if (scrape) wendy.stride(1.13 * scrape, scrape)
      wendy.mood.nod = .18 * peak(p, feet, 33.84, 34)
      wendy.mood.smile = .37 * peak(p, bend, peter, 32) + .58 * peak(p, cry, forgot, 43)
      wendy.mood.twist = -.42 * peak(p, 31, peter, 32)
      wendy.watch(p < mention ? vec(-1.06, 1.17, -.69) :
        p >= sash && p < 39 ? vec(.13, .018, -4.34) : p > hurry ? vec(0, .9, 6) : mary)
    }
  })
  d.contact((p, t) => {
    const toss = ease(p, mention, game)
    const rest = vec(-1.83, .046, -.99)
    const drop = ease(p, game, look)
    if (p < look) {
      const catchAt = wendy.local(.26 * cos(pi * toss), .985, .332)
      const hand = wendy.hand(toss < .5 ? 'left' : 'right', catchAt, 1, .37)
      ball.position.copy(hand).lerp(rest, drop)
      ball.position.y += .46 * sin(pi * toss) + .21 * sin(pi * drop)
    } else ball.position.copy(rest)
    liftLeaf(mary, leaves[0], ease(p, bend - .036, bend), ease(p, bend + .004, inspect),
      .41 * cos(t * 2.7) + peak(p, 39, natural, cry))
    if (memory(p)) {
      const note = hold(p, sit, blow, sleep, knew)
      pipes.rotation.set(-.19, guest.yaw, .032 * sin(3.78 * t), 'YXZ')
      const mouth = guest.at('lips', .028 * sin(t * 3.9) * note, -.006, .029)
      align(pipes, 'mouth', guest.local(-.173, 1.013, .21).lerp(mouth, note))
      guest.hand('right', point(pipes, -.057, .013, 0), 1, .68, .52)
      guest.hand('left', point(pipes, .058, .021, 0), note, .64, .37)
      return
    }
    const rap = hold(p, 35.27, knock, knock + .08, 36)
    const knocks = peak(p, knock - .038, knock, knock + .029) + peak(p, knock + .032, knock + .078, knock + .116)
    mary.hand('left', vec(.18, .628, -4.34 - .104 * knocks), rap, .98)
    const count = ease(p, 37, 38)
    mary.hand('left', vec(.13, 1.38 - .59 * count + .066 * sin(6 * pi * count), -4.41),
      hold(p, 37, three, 38, foot), .09, .01, vec(0, -1, 0))
    const appeal = hold(p, 41, cry, forgot, hurry)
    mary.hand('left', wendy.at('armL', 0, -.012, .036), appeal, .47)
    wendy.hand('left', wendy.local(.31, 1.38, .52), peak(p, 31, peter, 32), .56, -.03)
    const trace = hold(p, 36, sash, foot, 39.37)
    wendy.hand('right', reach(p, [sash, vec(-.21, 1.136, -3.57)], [three, vec(-.193, 1.181, -4.008)],
      [foot, vec(-.19, .776, -4.186)]), trace, .61, -.04)
  })
}
