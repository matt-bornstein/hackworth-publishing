import { ease, hold, peak, ramp, vec, type Direction, type Performer } from '../direction'
import { touch } from '../return/room'
import { follow, inBed, rug, sit, weddingBand, words, type Nursery } from './company'
import { cuff, dagger, workbasket } from './fittings'

const { sin, PI } = Math
const boards = vec(-.961, .057, .737)

// Two catches close together, then a much slower release of the breath.
// The second episode is almost silent; the third is the one Jane hears.
function sob(boy: Performer, t: number, weight: number, ...marks: number[]) {
  let squeeze = 0
  for (const at of marks) squeeze += peak(t, at - .23, at, at + .29)
    + .61 * peak(t, at + .146, at + .36, at + 1.084)
  boy.pose('sitWeep', weight)
  boy.mood.bend += (.236 + .086 * squeeze) * weight
  boy.mood.lean -= .063 * squeeze * weight
  boy.mood.nod += (.115 + .168 * squeeze) * weight
  boy.mood.lids += (.7 + .267 * squeeze) * weight
  boy.mood.jaw += (.093 + .356 * squeeze) * weight
  boy.mood.grief += (.767 + .196 * squeeze) * weight
  boy.mood.flush += (.53 + .247 * squeeze) * weight
}

export function truth(d: Direction, n: Nursery) {
  d.cue(d.start, 'The boy is out of her reach. Wendy stays bent, arms still describing the space he would have filled.')
  const w = d.actor('wendyGrown', 3.116, -.52, -1.479), boy = d.actor('peter', 1.747, .052, 2.034)
  const j = inBed(d, n), word = words(d), belt = dagger(d, boy)
  weddingBand(d, w)
  follow(d, boy, j)
  d.s.view(1.643, 2.934, 2.091, -.037, 1.184)
  const again = word(139, 'again', 'He glances at each arm separately before glancing up to ask again.')
  const tell = word(140, 'tell him', 'She lets her hands fall and swallows once.')
  const old = word(141, 'old', 'She has to say the word without smiling.')
  const twenty = word(141, 'twenty', 'Open one hand, counting off years far beyond the number of fingers.')
  const ago = word(141, 'long ago', 'Fold the fingers in. The boy looks for some mistake in her count.')
  const promise = word(142, 'promised', 'He catches the empty air where a promise ought to be.')
  const help = word(143, 'couldn’t', 'Draw the cuff back, perhaps he will believe the gold.')
  const married = word(143, 'married woman', 'She turns the left ring finger out and touches the narrow rim.')
  const no = word(144, 'No', 'A flat refusal; he will not look at it.')
  const girl = word(145, 'little girl', 'With the same hand she shows him the sleepy little figure.')
  const baby = word(145, 'my baby', 'The hand rests over Wendy’s heart. Peter looks back, then at Jane again.')
  const second = word(146, 'No', 'Less certainty in this denial. He cannot look away from the pillow.')
  const belief = word(147, 'supposed', 'His fingers close over the pommel, half without knowing it.')
  const step = word(147, 'a step', 'One step only. There are still several boards between him and the foot rail.')
  const child = word(147, 'sleeping child', 'He sees the breathing beneath the counterpane.')
  const steel = word(147, 'dagger upraised', 'Hold the little point up and away to his right; no forward movement.')
  const never = word(147, 'did not strike', 'The shoulder gives way. Return the blade to its sheath.')
  const down = word(147, 'sat down', 'His legs go out under him. The heels come forward on the boards.')
  const cry = word(147, 'sobbed', 'Suddenly a child, hands to mouth and eyes, quite overcome.')
  const lost = word(147, 'did not know', 'Wendy bends instinctively to the familiar task and draws a blank.')
  const comfort = word(147, 'comfort him', 'Let the fingertips hover just short of the little shoulder.')
  const once = word(147, 'easily once', 'A second, almost imperceptible attempt, checked by another sob.')
  const now = word(147, 'only a woman', 'Her hand returns to her own mouth. Up again.')
  const leave = word(147, 'ran out', 'Run through the open doors and turn away down the landing.')
  const think = word(147, 'to think', 'No reply from the door. For a moment he holds his breath.')
  const seated = (t: number) => ease(t, down - .31, down + 1.01)
  const offer = (t: number) => peak(t, lost - .51, comfort, once - .77)
    + .74 * peak(t, once - .81, once + .084, now)
  d.block((p, t) => {
    const kneel = hold(t, lost - .51, comfort, once, now + .22)
    const ring = hold(t, help - .46, married, no, girl)
    const childLook = hold(t, no, girl, second, step)
    const run = ease(t, now, leave)
    w.route(p,
      [139, 3.116, -.52, -1.479], [140.89, 2.984, -.42, -1.188],
      [142.6, 2.684, -.25, -1.138], [144.85, 2.446, -.173, -1.227],
      [145.925, 2.186, .057, -1.267], [147.15, 1.78, .112, -1.352],
      [147.344, 1.325, .55, -1.424], [147.5, .769, 1.079, -1.711],
      [147.585, .061, .976, -2.128], [147.814, .061, .976, -2.128],
      [147.882, .17, 1.421, -.03], [147.974, .19, 5.953, .131],
      [148, .73, 6.812, 1.1])
    w.visible = w.z < 6.68
    w.pose('kneel', kneel)
    w.watch(j, childLook)
    w.watch(vec(2.327, 1.10, -.179), ring)
    w.watch(boy, 1 - childLook - ring - run)
    w.mood.bend = .156 * (1 - ease(t, again, tell)) + .079 * ring + .133 * offer(t)
    w.mood.tilt = -.062 * peak(t, again, old, twenty) + .114 * kneel
    w.mood.nod = .157 * peak(t, again, tell, old) + .101 * peak(t, no, girl, baby)
    w.mood.shake = .075 * peak(t, promise, help, married) - .087 * peak(t, help, married, no)
    w.mood.smile = .084 + .18 * peak(t, girl, baby, second)
    w.mood.grief = .413 - .24 * ring + .31 * ease(t, cry, now)
    w.mood.brow = .33 * peak(t, child, steel, never) + .25 * offer(t)
    w.mood.lids = .38 * peak(t, again, tell, old) + .7 * peak(t, once, now, leave)
    w.mood.tears = .911 + .088 * kneel
    w.mood.pupil = 1.654 + .512 * run
    const downOnRug = seated(t), crying = ease(t, down + .46, cry)
    if (t >= down - .32) sit(boy, -.47, .61, -1.249, downOnRug)
    else boy.route(p,
      [139, 1.747, .052, 2.034], [141.41, 1.764, .07, 1.938],
      [142.26, 1.91, .095, 1.861], [144, 1.626, .242, 1.949],
      [145.21, 1.361, .46, -.01], [145.65, .97, .434, -1.336],
      [146.975, .13, .476, -1.431], [147.093, .13, .476, -1.431],
      [d.at(147, 'sleeping child'), -.47, .61, -1.249])
    const fists = hold(t, again, old, ago, promise)
    const lookDown = hold(t, girl - .25, baby, never, down)
    const search = peak(t, d.phase(139), again, tell)
    boy.watch(vec(2.619, 1.076, -.392), search)
    boy.watch(w, 1 - search - fists - lookDown - downOnRug)
    boy.watch(vec(2.426, 1.193, -.185), fists + ring)
    boy.watch(j, lookDown)
    boy.watch(boards, downOnRug)
    boy.pose('brace', .56 * (1 - ease(t, again, tell)))
    boy.mood.nod = -.108 * (1 - downOnRug) + .099 * peak(t, ago, promise, help)
    boy.mood.bend = -.137 * (1 - ease(t, again, tell)) + .19 * peak(t, ago, promise, help)
    boy.mood.shake = .15 * sin(2 * PI * ramp(t, no - .39, no + .64))
      + .078 * sin(PI * 2 * ramp(t, second - .33, belief))
    boy.mood.brow = .48 - .84 * peak(t, ago, promise, help) - .73 * peak(t, step, steel, never)
    boy.mood.grief = (.771 - .613 * ease(t, tell, steel)) * (1 - crying)
    boy.mood.lids = .39 * peak(t, married, no, girl) + .71 * peak(t, steel, never, down)
    boy.mood.smile = -.078
    boy.mood.tears = .655 + .345 * ease(t, baby, cry)
    boy.mood.pupil = 1.343 + 1.037 * ease(t, second, cry)
    sob(boy, t, crying, cry, comfort + .16, once, think + .11)
  })
  d.contact((_, t) => {
    const downOnRug = seated(t)
    rug(boy, downOnRug)
    const count = hold(t, old, twenty, ago, promise)
    w.hand('left', w.at('chest', .054, .095, .323), count, .098 + .64 * ease(t, twenty, ago),
      .083, vec(0, 1, 0))
    w.hand('right', w.at('f22L').lerp(w.at('f52L'), ease(t, twenty, ago)),
      count, .49, .11)
    cuff(w, hold(t, promise + .31, help, married, no), ease(t, help, married))
    const gold = hold(t, help + .24, married, no, girl)
    w.hand('left', w.at('chest', .048, .076, .315), gold, .137, .043, vec(0, -.19, -.93))
    const band = w.at('f41L').lerp(w.at('f42L'), .43)
    touch(w, 'R', band.add(vec(.008, .012, .004)), gold, .427, vec(0, -1, 0))
    const show = hold(t, no, girl, baby, second + .37)
    w.hand('left', w.local(.082, 1.133, .549).lerp(w.at('chest', -.02, .037, .16), ease(t, girl, baby)),
      show, .28, .062)
    for (const k of [-1, 1]) {
      const hand = k > 0 ? 'left' : 'right'
      w.hand(hand, w.local(.161 * k, .962, .414), 1 - ease(t, again, tell), .072)
      boy.hand(hand, boy.local(.21 * k, 1.452, .47), peak(t, ago, promise + .117, help), .73)
    }
    boy.hand('left', boy.at('chest', -.087, .116, .129), peak(t, step, steel, down), .62)
    const grip = hold(t, belief - .376, step, down + .053, down + .493)
    const draw = hold(t, step, child, never + .53, down + .053)
    const raised = hold(t, child, steel, never, never + .53)
    belt(downOnRug, grip, draw, raised)
    const shoulder = boy.at('armL').add(vec(.107, .138, .031))
    w.hand('right', shoulder, offer(t), .158, .121)
    w.hand('right', w.at('lips', .011, -.012, .066), peak(t, once, now, leave), .265)
  })
}

export function newBows(d: Direction, n: Nursery) {
  d.cue(d.start, 'In the silence after the running feet, Peter is crying on the boards.')
  const word = words(d)
  const cry = word(148, 'cry', 'The little hands separate to take a breath, then come together again.')
  const audible = word(148, 'sobs', 'The last loud sob. The pillow stirs under Jane.')
  const wake = word(148, 'woke Jane', 'Open the eyes, squeeze them shut, then take stock.')
  const up = word(148, 'sat up', 'Press on the quilt to get upright. The feet stay where they were.')
  const interest = word(148, 'interested', 'The chin comes forward; there is no alarm at all.')
  const boyWord = word(149, 'Boy', 'The exact enquiring tilt of the storyteller. His hands come away from his eyes.')
  const why = word(149, 'why are you', 'She looks straight into the face behind them.')
  const rose = word(150, 'rose', 'He gets to his feet, finding time to straighten the leaves.')
  const bow = word(150, 'bowed', 'Right hand at the heart, turn the other back, fold at the waist.')
  const returnBow = word(150, 'bowed', 'A measured answering bow, from the hips but still sitting in the bed.', 2)
  const hello = word(151, 'Hullo', 'A faintly astonished look now that they are at the same height.')
  const answer = word(152, 'Hullo', 'His salutation returned as precisely as the bow.')
  const name = word(153, 'Peter Pan', 'No more tears. Present himself with a sweep of the leaf cuff.')
  const know = word(154, 'know', 'Jane beats him to the name with a nod.')
  const mother = word(155, 'mother', 'Peter shows the empty way down the landing.')
  const land = word(155, 'Neverland', 'Then a swift, upward tracing of the other way, through the window.')
  const knew = word(156, 'know', 'Turn the same palm up that Wendy wrote on.')
  const waiting = word(156, 'waiting for you', 'Jane offers it. Peter steps in, holding his hand just above hers.')
  const boy = d.actor('peter', -.47, .61), j = inBed(d, n, wake, up)
  const belt = dagger(d, boy)
  follow(d, boy, j)
  d.s.view(-1.838, 4.021, -1.49, .73, 1.042)
  const down = (t: number) => 1 - ease(t, rose - .51, bow - .09)
  const first = (t: number) => peak(t, bow - .22, bow + .407, returnBow - .24)
  const second = (t: number) => peak(t, returnBow - .23, returnBow + .49, hello)
  d.block((p, t) => {
    const crying = 1 - ease(t, boyWord, why)
    if (t < bow) sit(boy, -.47, .61, -1.249, down(t))
    else boy.route(p,
      [d.at(150, 'bowed'), -.47, .61, -1.249], [151.6, -.586, .656, -1.52],
      [153.5, -.982, .82, -1.496], [155.432, -1.271, .971, -.23],
      [155.948, -1.49, 1.127, -2.42], [156.573, -1.806, 1.427, -1.935],
      [157, -2.869, 1.448, -2.934])
    const passage = peak(t, know, mother, land), sky = peak(t, mother, land, knew)
    boy.watch(boards, crying)
    boy.watch(j, 1 - crying - passage - sky)
    boy.watch(vec(0, 1.54, 5.3), passage)
    boy.watch(vec(0, 1.844, -4.6), sky)
    boy.mood.bend = .653 * first(t) - .068 * peak(t, answer, name, know) + .17 * ease(t, knew, waiting)
    boy.mood.nod = .254 * first(t) - .104 * peak(t, returnBow, hello, answer)
    boy.mood.tilt = -.108 * peak(t, boyWord, why, rose) + .092 * second(t)
    boy.mood.brow = .44 * peak(t, boyWord, why, rose) + .286 * peak(t, returnBow, hello, name)
    boy.mood.lids = .456 * first(t)
    boy.mood.smile = -.078 + .328 * ease(t, hello, name) + .174 * ease(t, knew, waiting)
    boy.mood.tears = 1 - .81 * ease(t, why, name)
    boy.mood.pupil = 2.38
    sob(boy, t, crying, cry, audible)
    j.watch(boy, ease(t, wake, interest))
    j.mood.tilt += .124 * peak(t, interest, boyWord + .34, rose) - .087 * first(t)
    j.mood.brow = .5 * peak(t, wake, interest, why) + .186 * first(t)
    j.mood.bend += .153 * peak(t, up, interest, boyWord) + .54 * second(t)
    j.mood.nod = .223 * second(t) + .138 * peak(t, hello, answer, name)
      + .136 * peak(t, name, know, mother) + .09 * peak(t, land, knew, waiting)
    j.mood.lids += .336 * second(t)
    j.mood.smile += .133 * ease(t, interest, boyWord) + .245 * ease(t, know, waiting)
  })
  d.contact((_, t) => {
    rug(boy, down(t))
    belt(down(t))
    for (const k of [-1, 1]) {
      j.hand(k > 0 ? 'left' : 'right', vec(-3.168, .637, .72 - .168 * k),
        hold(t, wake, up, up + .52, interest + .14), .149, .067, vec(0, -1, 0))
    }
    boy.hand('right', boy.at('waist', .048, .034, .138), peak(t, why, rose, bow), .614)
    boy.hand('right', boy.at('chest', .039, .04, .145), first(t), .211, .103)
    boy.hand('left', boy.at('hips', .182, .056, -.173), first(t), .14)
    j.hand('right', j.at('chest', .039, .04, .148), second(t), .217, .129)
    j.hand('left', vec(-3.086, .794, .591), second(t), .634)
    cuff(boy, peak(t, answer, name, know), ease(t, answer, name))
    boy.hand('left', boy.local(.234, 1.372, .464), peak(t, know, mother, land), .43, .05)
    boy.hand('right', boy.local(-.135, 1.699, .367), peak(t, mother, land, knew), .61, .06)
    const present = ease(t, land, waiting)
    j.hand('right', vec(-3.02, .989, 1.023), present, .19, .086, vec(0, 1, 0))
    boy.hand('left', j.grip('right').add(vec(.011, .025, .034)),
      ease(t, knew, d.phase(d.end)), .193, .113, vec(0, -1, 0))
  })
}

export function afterLight(d: Direction, n: Nursery) {
  n.gas(1)
  n.fire(.84)
  d.block(() => { d.s.exposure = .971 })
  workbasket(d)()
}
