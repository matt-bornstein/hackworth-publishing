import { ease, hold, mix, peak, vec } from '../direction'
import { breast, ear } from './bed'
import { atKit, bindles, pickups } from './bindles'
import { glance, mark, onCouch, up, type Boy, type Company, type Mark } from './company'
import { afterDefence } from './defender'

export const petition: Record<Boy | 'wendy' | 'peter', Mark> = {
  wendy: [.316, 1.36, -2.874], john: [.98, 1.584, -2.887], michael: [-.368, 1.717, 2.611],
  curly: [-1.397, 1.017, 1.359], twin1: [-1.531, .112, .954], twin2: [-.935, -.611, .636],
  tootles: [.081, -.692, .132], nibs: [1.136, -.739, -.41], slightly: [1.809, .131, -.904],
  peter: [3.062, -3.435, Math.PI],
}

export function courier(c: Company) {
  const { d, set, wendy: w, john, michael: m, peter, nibs, tink, curly, twin1, twin2, slightly, tootles } = c
  const seam = vec(3.04, 1.023, -3.91), moulding = vec(2.74, 1.06, -3.88)
  d.s.view(3.478, 1.783, 2.234, -.927, 1.051)
  d.guide(peter)
  mark(d, 'Tinker Bell’s curtain', true, () => seam.clone().add(vec(0, .223, .094)))
  w.look('wendyCloak')
  john.look('johnIsland')
  m.look('michaelIsland')
  const instructions = d.cue(d.start, 'Peter takes the open lane to the right of the household.')
  const stride = d.word(85, 'striding', 'Out to the end of the lane. Turn on the near heel.')
  const guidance = d.word(85, 'guide you', 'Recross it, tracing a safe passage among the trees.')
  const tired = d.word(85, 'flying tires', 'A small, almost solicitous glance at Wendy.')
  const thanks = d.cue(86, 'She acknowledges the trouble with a bow.')
  const then = d.cue(87, 'An abrupt about-turn. The captain again.')
  const sharp = d.word(87, 'short sharp', 'Nibs recognises the voice of command and straightens.')
  const name = d.word(87, 'Tinker Bell', 'As the arm goes up, Nibs follows it down the side of the bed.')
  const wake = d.word(87, 'Wake her', 'A flick at the alcove. Make ready on the lacquered jamb.')
  const nib = d.cue(88, 'Nibs draws the knuckles back; beyond the slit a bright eye is already open.')
  const knock = d.word(88, 'knock', 'A timid first contact at the white enamel.')
  const twice = d.word(88, 'twice', 'A second, brisker rap against exactly the same spot.')
  const answer = d.word(88, 'answer', 'Nibs takes his ear down to curtain height. A warm light pricks through.')
  const sitting = d.word(88, 'sitting up', 'A very alert Tink straightens on the edge of the Queen Mab.')
  const listen = d.word(88, 'listening', 'The hand that cups her ear drops hurriedly.')
  const who = d.cue(89, 'The smallest voice in the house sends the tallest boy backwards.')
  const dare = d.word(89, 'dare', 'Both of Tink’s elbows go out.')
  const away = d.word(89, 'Go away', 'A furious sweep. John changes his shirt and sights his pack.')
  const summons = d.cue(90, 'Nibs leans back in to deliver the message.')
  const journey = d.word(90, 'journey', 'Point over his shoulder at the three intending travellers.')
  const glad = d.cue(91, 'Tink cannot repress a tiny shiver of delight.')
  const going = d.word(91, 'Wendy was going', 'Both hands together. Wendy does up her cloak.')
  const courier = d.word(91, 'her courier', 'The very idea! Fold the arms, turn her back on the slit.')
  const offence = d.word(91, 'offensive language', 'Nibs scarcely knows where to look.')
  const sleep = d.word(91, 'asleep', 'Flop sideways on the pillow. Darken the whole little room.')
  const refusal = d.cue(92, 'Nibs twists to call down the room.')
  const aghast = d.word(92, 'aghast', 'He appeals to the whole company, palms upwards.')
  const relief = d.word(92, 'whereupon', 'Make way for the captain along the bed side of the aisle.')
  const stern = d.word(92, 'went sternly', 'Peter advances close enough to take the silk.')
  const order = d.cue(93, 'He addresses the seam, his nose almost against the folds.')
  const now = d.word(93, 'at once', 'The pretended sleeper opens her eyes a crack.')
  const open = d.word(93, 'open', 'His hand approaches the right curtain, very slowly.')
  const curtains = d.word(93, 'curtains', 'The finger and thumb stop on the braid. He has not pulled it.')
  const see = d.word(93, 'all see', 'His eyes go to the audience of boys, then come back to the seam.')
  const fright = d.cue(94, 'A flare behind the fabric. Peter snatches his fingers away.')
  const leap = d.word(94, 'leap', 'Over the side of the couch in a single bound.')
  const floor = d.word(94, 'floor', 'Both feet on the little carpet. Tink pulls her own curtain aside.')
  const protest = d.word(94, 'wasn’t getting up', 'She objects from ground level, chin tipped up to the great boy.')
  const ready = [john, m] as const
  const rap = (p: number) => peak(p, knock - .03, knock, knock + .023)
    + peak(p, twice - .024, twice, twice + .03)

  d.block(p => {
    const peek = hold(p, twice, answer, courier, sleep)
    const pretend = hold(p, offence, sleep, see, fright)
    const spring = ease(p, fright, floor)
    const land = peak(p, leap, floor, protest)
    const flare = peak(p, see, fright, protest)
    set.curtains(.05 + .294 * peek - .043 * pretend + .07 * ease(p, floor, protest))
    peter.route(p, [instructions, ...afterDefence.peter], [stride, 2.893, .436, .101],
      [85.362, 2.752, 1.807, -.633], [85.419, 2.682, 1.838, -2.772],
      [guidance, 2.64, .946, 3.038], [tired, 2.697, -.897, -1.963],
      [thanks, 2.697, -.897, -.871], [then, 2.84, -.409, .013],
      [sharp, 2.858, .884, -.184], [name, 2.609, 1.354, -2.919], [wake, 2.414, .534, -3.061],
      [glad, 2.534, -.026, 2.934], [refusal, 2.333, .081, 2.983],
      [relief, 2.422, .153, 2.922], [stern, 3.114, -1.239, 3.042],
      [92.896, 3.231, -2.827, -3.058], [order, ...petition.peter])
    const close = hold(p, 92.908, order, see, fright)
    peter.mood.bend = .117 * peak(p, stride, guidance, tired) + .239 * close - .13 * flare
    peter.mood.brow = -.22 - .414 * peak(p, then, sharp, wake) - .56 * peak(p, aghast, order, open)
    peter.mood.tilt = .092 * peak(p, guidance, tired, then) - .138 * peak(p, now, open, see)
    peter.mood.nod = .222 * peak(p, instructions, stride, guidance) - .092 * peak(p, open, curtains, see)
    peter.mood.smile = -.14 + .187 * peak(p, guidance, tired, then) + .35 * peak(p, floor, protest, 95)
    peter.mood.twist = -.23 * peak(p, name, wake, knock) + .476 * peak(p, curtains, see, fright)
    glance(d, p, peter, w, [guidance, vec(4.74, 1.54, 1.12)], [tired, w], [name, seam], [wake, nibs],
      [sitting, w], [who, nibs], [journey, w], [offence, nibs], [stern, seam], [see, nibs], [fright, tink])

    nibs.route(p, [instructions, ...afterDefence.nibs], [sharp, 1.818, -.768, 1.136],
      [name, 1.976, -.791, 2.102], [87.712, 2.635, -1.473, 3.07],
      [wake, 2.821, -3.078, 3.138], [nib, 2.9, -3.538, Math.PI],
      [sitting, 2.9, -3.538, Math.PI], [dare, 2.769, -3.194, 2.9],
      [summons, 2.846, -3.39, 2.86], [courier, 2.846, -3.39, 2.86],
      [sleep, 2.778, -3.11, 2.842], [refusal, 2.728, -2.851, .189],
      [aghast, 2.573, -2.429, -.059], [relief, 2.432, -1.514, -.113],
      [stern, 1.742, -.915, -.715], [order, ...petition.nibs])
    const stoop = hold(p, twice, answer, listen, who) + .79 * hold(p, away, summons, courier, offence)
    const disbelief = peak(p, offence, refusal, relief)
    nibs.pose('crouch', .642 * stoop)
    nibs.mood.bend = -.21 * peak(p, who, dare, summons) - .137 * disbelief
    nibs.mood.twist = -.433 * peak(p, summons, journey, going)
    nibs.mood.tilt = .353 * peak(p, twice, answer, who) - .196 * peak(p, sleep, aghast, relief)
    nibs.mood.smile = .071 - .27 * hold(p, who, away, offence, sleep)
    nibs.mood.lids = .68 * peak(p, listen, who, dare)
    nibs.mood.jaw = .37 * peak(p, courier, offence, refusal)
    nibs.mood.brow = .293 * stoop + .839 * disbelief
    nibs.mood.nod = -.088 * rap(p)
    glance(d, p, nibs, peter, [name, moulding], [answer, tink], [journey, w], [glad, tink],
      [offence, seam], [refusal, peter], [curtains, w])

    if (p < fright) {
      onCouch(tink, 1 - pretend)
    } else {
      tink.place(3.04, mix(-4.093, -3.993, spring), mix(-.11, .056, spring),
        mix(.862, .82, spring) + .082 * Math.sin(Math.PI * spring))
      tink.pose('sit', 1 - ease(p, fright, leap))
      tink.fly(Math.sin(Math.PI * spring), .19)
      tink.pose('brace', .67 * land)
    }
    tink.mood.lids = .997 * pretend - .389 * peak(p, now, open, see)
    tink.mood.bend = .329 * peek - .14 * peak(p, who, dare, away)
    tink.mood.tilt = -.274 * peak(p, wake, answer, listen) + .229 * peak(p, glad, going, courier)
    tink.mood.brow = -.674 * hold(p, listen, who, away, summons) - .736 * peak(p, going, courier, sleep)
      + .882 * flare - .615 * peak(p, floor, protest, 95)
    tink.mood.smile = .085 + .811 * peak(p, journey, going, courier) - .34 * peak(p, going, offence, sleep)
    tink.mood.flush = .71 * peak(p, journey, courier, sleep) + .79 * flare
    tink.mood.glow = .281 + .184 * rap(p) + .638 * peek + .682 * peak(p, who, dare, summons)
      - .243 * pretend + 1.08 * flare + .67 * spring
    tink.mood.twist = -.661 * peak(p, going, courier, sleep)
    tink.mood.shake = .34 * peak(p, dare, away, summons) - .276 * peak(p, courier, offence, sleep)
    tink.mood.jaw = .437 * peak(p, courier, offence, sleep)
    glance(d, p, tink, w, [wake, nibs], [journey, w], [courier, nibs], [order, peter])

    w.route(p, [instructions, ...afterDefence.wendy], [then, .742, .783, 1.868],
      [nib, .518, 1.726, .194], [listen, .114, 2.311, -.77], [away, -.431, 2.787, -.217],
      [glad, -.431, 2.787, -.217], [going, -.623, 2.778, -1.13],
      [offence, -.129, 2.17, 2.71], [aghast, ...petition.wendy])
    if (p >= going) w.wear('wendyCloak')
    w.mood.bend = .264 * peak(p, tired, thanks + .214, then) + .142 * peak(p, glad, going, courier)
    w.mood.tilt = .14 * peak(p, then, sharp, name) - .16 * peak(p, glad, going, offence)
    w.mood.smile = .09 + .19 * peak(p, tired, thanks, then)
    w.mood.grief = .136 + .21 * peak(p, journey, going, offence)
    glance(d, p, w, peter, [name, seam], [answer, m], [who, john], [glad, vec(-.78, 1, 2.817)],
      [going, m], [sleep, nibs], [now, peter])
    for (const [i, boy] of (['john', 'michael'] as const).entries()) {
      const a = ready[i], change = i ? 90.167 : away
      const [down, grip, , loaded] = pickups[boy]
      const [x, z] = atKit(boy)
      a.route(p, [instructions, ...afterDefence[boy]], [wake, ...afterDefence[boy]],
        [answer, i ? -1.467 : 1.97, 2.329, i ? -.72 : .68],
        [who, x, z, 0], [loaded, x, z, 0], [offence, i ? -1.37 : 1.577, 2.718, i ? 2.256 : -2.717],
        [relief, ...petition[boy]])
      if (p >= change) a.wear(i ? 'michaelIsland' : 'johnIsland')
      glance(d, p, a, peter, [wake, w], [answer, vec(x, .31, z + .426)], [loaded, w], [refusal, nibs])
      a.mood.tilt = (i ? -.177 : .13) * peak(p, listen, change, down)
      a.mood.brow = .3 * peak(p, grip, loaded, offence)
      a.mood.smile = .05 + .29 * peak(p, grip, loaded, refusal)
    }
    for (const [i, boy] of (['curly', 'twin1', 'twin2', 'tootles', 'slightly'] as const).entries()) {
      const a = c[boy]
      a.route(p, [instructions, ...afterDefence[boy]], [wake, ...afterDefence[boy]],
        [who, ...petition[boy]])
      a.mood.brow = .399 * peak(p, twice, who, summons) - .23 * peak(p, glad, going, sleep)
      a.mood.grief = (.49 - .043 * i) * ease(p, journey, sleep)
      a.mood.smile = .16 * (1 - ease(p, name, who))
      glance(d, p, a, peter, [name, nibs], [answer, seam], [journey, w],
        [offence, i % 2 ? m : john], [refusal, nibs], [order, peter], [protest, w])
    }
    curly.mood.lean = -.236 * peak(p, summons, glad, courier)
    twin1.mood.tilt = .261 * peak(p, glad, going, offence)
    twin2.mood.twist = -.31 * peak(p, name, wake, answer)
    slightly.mood.nod = .202 * peak(p, going, offence, refusal)
    tootles.mood.bend = .185 * peak(p, knock, answer, away)
  })

  d.contact(p => {
    peter.hand('right', peter.local(-.44, 1.316, .411), peak(p, stride, guidance, tired), .714, .041)
    peter.hand('left', peter.local(.19, 1.203, .421), peak(p, sharp, name, wake), .819, .014)
    peter.hand('right', peter.local(-.216, 1.281, .543), peak(p, name, wake, nib), .876, .012)
    w.hand('left', breast(w), peak(p, glad, going, offence), .434)
    w.hand('right', w.at('neck', .033, -.054, .12), peak(p, journey, going, courier), .721, .214)
    const rapAt = rap(p)
    nibs.hand('left', vec(2.74, 1.06 + .085 * (1 - rapAt), -3.723 - .141 * rapAt),
      hold(p, wake, nib, twice, answer), .986)
    nibs.hand('right', ear(nibs, -1), peak(p, twice, answer, who), .179)
    nibs.hand('right', nibs.local(-.484, 1.135, -.243), peak(p, summons, journey, glad), .693, .028)
    for (const k of [-1, 1]) {
      const side = k > 0 ? 'left' : 'right'
      nibs.hand(side, nibs.local(k * .436, 1.163, .191), peak(p, sleep, aghast, relief), .114, .084, up())
      tink.hand(side, tink.local(k * .187, .911, .087), peak(p, who, dare, away), .847)
      tink.hand(side, tink.local(k * .069, 1.093, .308), peak(p, journey, going, courier), .136)
      tink.hand(side, tink.local(-k * .123, .884 + .067 * k, .197), peak(p, going, courier, offence), .263)
    }
    tink.hand('left', ear(tink, 1), hold(p, wake, twice, sitting, listen), .17)
    tink.hand('right', tink.local(-.544, 1.187, .143), peak(p, dare, away, summons), .113)
    peter.hand('right', vec(3.071, 1.069, -3.882), hold(p, now, curtains, see, fright), .573, .181)
    tink.hand('left', vec(3.044 + .026 * ease(p, floor, protest), .96, -3.907),
      hold(p, leap, floor, protest, 95), .476)
  })
  bindles(c)
}
