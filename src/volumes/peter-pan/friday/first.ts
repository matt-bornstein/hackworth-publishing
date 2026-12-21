import { ease, hold, mix, peak, point, turn, vec, type Direction } from '../direction'
import { half, nurse, reach, type Nursery } from '../firsts/room'
import { doses, down, family, gaze, glassRest, meniscus, passGlass, spoonAtJaw, spoonRest, up } from './family'
import { tumbler } from './grasp'

/** The measure never touches his lip. When the two are compared he has to
 * get down to Michael's height; by the end their postures are mirror images. */
export function first(d: Direction, n: Nursery) {
  const r = family(d, n), { father: g, michael: m, wendy: w, john: j } = r
  const { spoon, glass } = doses(r)
  const breath = d.cue(d.start, 'Wendy comes to a halt. Keep the glass upright against the last two pants.')
  const pant = d.word(61, 'panted', 'Offer the bottom of the glass on the right palm; let go with the left.')
  const retort = d.cue(62, 'A courtly inclination of George’s head; his fingers stay open a moment too long.')
  const quick = d.word(62, 'quick', 'Take over the weight and raise the first evidence against him.')
  const sting = d.word(62, 'vindictive', 'Look over the rim at Wendy. She is delighted to be so useful.')
  const insist = d.word(62, 'Michael first', 'Dispatch the boy with one finger. Michael takes the handle from Nana.')
  const counter = d.cue(63, 'Michael takes a step back, carefully reversing both spoon and order.')
  const doubt = d.word(63, 'suspicious', 'Keep his eyes on his father’s throat, not on the glass.')
  const sick = d.cue(64, 'The father claps a hand to his middle and makes the room swim.')
  const rally = d.cue(65, 'John comes up under the elbow with a little encouraging push.')
  const rap = d.cue(66, 'Hold him off short, the left palm almost on John’s nose.')
  const puzzle = d.cue(67, 'Wendy’s smile unravels; look from John to Father.')
  const easy = d.word(67, 'quite easily', 'She mimes one swift effortless swallow.')
  const refuse = d.cue(68, 'George interrupts with a small cut across the invisible line of the dose.')
  const pointAt = d.word(68, 'The point is', 'Lower to Michael’s level; present the graduations to the court.')
  const glassful = d.word(68, 'my glass', 'The tip of the forefinger traces the height of the charge.')
  const silver = d.word(68, 'Michael’s spoon', 'Slide the tiny spoon up beside it. There is no comparison.')
  const bursting = d.word(68, 'nearly bursting', 'Draw the measure back against a rapidly swelling chest.')
  const unfair = d.word(68, 'isn’t fair', 'The left fist opens in appeal, wrist turned all the way over.')
  const dying = d.word(68, 'last breath', 'Hand to heart; spare enough breath to insist again.')
  const cold = d.cue(69, 'Michael plants his other hand on his hip. The spoon remains very still.')
  const also = d.cue(70, 'His father copies the hand and plants a foot a little further forward.')
  const custard = d.cue(71, 'The boy cocks his head and lets the last syllable hang on a curled lip.')
  const echo = d.cue(72, 'George copies that too. The filled measure rocks dangerously.')
  const fear = d.cue(73, 'Michael draws himself up to every inch of his height.')
  const neither = d.cue(74, 'George pulls in his chin; the boy is still watching his throat.')
  const dare = d.cue(75, 'Michael offers his empty hand to take the empty glass.')
  const returnDare = d.cue(76, 'George points to the still-full hollow of the spoon.')
  const idea = d.cue(77, 'Wendy breaks the symmetry by bringing her hands smartly together.')
  const both = d.word(77, 'both', 'Separate the hands, one palm over each contestant, then lift them together.')
  const assent = d.cue(78, 'A large nod. He lets himself think a way out has presented itself.')
  const ready = d.word(78, 'ready', 'Arms bent; look to the starter. Nana waits beside the boy.')
  const nana = nurse(d, [breath, -1.299, 1.032, half], [62.919, -1.299, 1.032, half],
    [doubt, -1.457, 1.113, 1.96], [easy, -1.457, 1.113, 1.96],
    [silver, -1.38, 1.219, 2.07], [cold, -1.38, 1.219, 2.07],
    [ready, -1.433, 1.23, 1.913])
  d.s.view(1.274, 3.349, -.134, .698, 1.156)
  d.follow(w, g)
  const meet = 62.876
  d.block((p, t) => {
    r.mother.visible = false
    const inspect = hold(p, refuse, pointAt, silver + .056, bursting)
    const pinch = hold(p, custard, custard + .61, fear, fear + .32)
    const green = peak(p, sick, 64.46, rally)
    const avoid = peak(p, rally, rap, puzzle)
    const copy = hold(p, also, also + .364, neither, neither + .773)
    const chance = peak(p, returnDare, idea + .174, both)
    nana.move(p, { bite: .123 * (1 - ease(p, meet, counter)), tail: .22 + .31 * chance,
      pitch: -.162 * peak(p, counter, sick, puzzle) + .23 * inspect,
      turn: -.243 * avoid + .22 * pinch + .24 * peak(p, assent, ready, 79) })
    g.route(p, [breath, .36, .10, -.96], [quick, .36, .1, -.96],
      [insist, .36, .1, -.62], [rally, .36, .1, -.62],
      [rap, .324, .07, .28], [puzzle, .36, .1, -.46], [pointAt, .27, .202, -.66],
      [silver, .27, .202, -.66], [unfair, .36, .1, -.62],
      [also, .36, .1, -.62], [custard, .32, .182, -.62], [both, .32, .182, -.62],
      [ready, .36, .1, -.62])
    g.pose('kneel', inspect)
    g.mood.bend = .21 * peak(p, breath, retort, sting) + .14 * inspect + .27 * green -
      .086 * peak(p, silver, bursting, unfair) + .136 * peak(p, echo, echo + .433, fear)
    g.mood.grief = .31 * green + .48 * peak(p, bursting, dying, cold)
    g.mood.brow = -.45 * peak(p, retort, sting, insist) - .78 * avoid - .56 * inspect +
      .63 * peak(p, bursting, unfair, cold) - .624 * copy + .49 * chance
    g.mood.smile = .52 * peak(p, breath, quick, sting) - .27 * green +
      .38 * peak(p, echo, echo + .624, fear) + .31 * peak(p, both, assent, ready)
    g.mood.flush = .26 * inspect + .81 * peak(p, silver, dying, also) + .29 * copy
    g.mood.lean = -.139 * green - .11 * avoid + .093 * copy
    g.mood.tilt = -.161 * peak(p, custard + .27, echo + .68, fear)
    g.mood.nod = .227 * peak(p, retort, quick, sting) + .137 * peak(p, neither, neither + .474, dare) +
      .25 * peak(p, assent, assent + .18, ready)
    const spoonTest = vec(-.116, .805, .608)
    gaze(d, p, g, w, [sting, m], [rally, j], [puzzle, w], [pointAt, spoonTest],
      [bursting, m], [idea, w], [ready, m])
    m.route(p, [breath, -.27, 1.03, -half], [meet, -.27, 1.03, -half],
      [counter, -.261, 1.164, -2.523], [doubt, -.179, 1.064, 2.64],
      [refuse, -.179, 1.064, 2.64], [glassful, -.124, .883, 2.59],
      [silver, -.124, .883, 2.59], [bursting, -.27, 1.03, 2.535],
      [cold, -.27, 1.03, 2.535], [fear, -.246, .984, 2.535],
      [dare, -.229, .948, 2.535], [ready, -.27, 1.03, 2.535])
    m.mood.tilt = -.185 * pinch + .15 * peak(p, counter, doubt, sick)
    m.mood.smile = -.18 * peak(p, counter, sick, rally) + .519 * pinch
    m.mood.brow = -.568 * peak(p, counter, doubt, sick) + .426 * avoid - .51 * peak(p, cold, custard, echo)
    m.mood.nod = -.137 * peak(p, fear, fear + .466, neither)
    m.mood.bend = .12 * peak(p, insist, meet, counter) + .13 * inspect - .079 * peak(p, echo, fear, dare)
    gaze(d, p, m, w, [insist, nana.jaw], [counter, g], [glassful, spoonTest], [bursting, g],
      [both, w], [ready, g])
    w.route(p, [breath, -.43, .36, 1.59], [quick, -.43, .36, 1.59],
      [insist, -.769, .14, 1.014], [assent, -.769, .14, 1.014],
      [ready, -.618, .267, .926])
    w.mood.bend = .059 * (1 - ease(p, breath, retort)) + .112 * peak(p, retort, quick, sting) +
      .091 * peak(p, pointAt, silver, bursting) + .15 * chance
    w.mood.jaw = .481 * peak(p, pant, 61.926, retort) + .298 * chance
    w.mood.round = .71 * peak(p, pant, 61.926, retort)
    w.mood.flush = .39 * (1 - ease(p, breath, quick))
    w.mood.smile = .531 * peak(p, retort, sting, rally) + .643 * peak(p, idea, both, ready)
    w.mood.brow = .638 * peak(p, rap, puzzle, refuse) - .279 * inspect + .74 * chance
    w.mood.tilt = -.216 * peak(p, rap, puzzle, easy)
    gaze(d, p, w, g, [insist, m], [sick, g], [rally, j], [puzzle, g], [pointAt, spoonTest],
      [bursting, g], [cold, m], [also, g], [custard, m], [echo, g], [dare, m], [returnDare, g], [ready, m])
    j.route(p, [breath, 1.01, .86, -2.09], [sick, 1.01, .86, -2.09],
      [rally + .38, .766, .526, -2.437], [rap, .766, .526, -2.437],
      [rap + .382, 1.044, .872, -2.358], [dare, 1.044, .872, -2.358],
      [ready, .916, 1.172, -2.357])
    j.mood.brow = .78 * avoid + .41 * peak(p, echo, fear, neither)
    j.mood.bend = .16 * peak(p, sick, rally + .39, rap) - .191 * peak(p, rap, rap + .343, puzzle)
    j.mood.smile = .357 * peak(p, sick, rally, rap) + .317 * peak(p, custard, echo, fear)
    j.mood.lids = .9 * peak(p, rap, rap + .093, rap + .237)
    j.mood.shake = .053 * pinch * Math.sin(3.41 * t)
    gaze(d, p, j, w, [retort, g], [counter, m], [sick, g], [puzzle, w],
      [glassful, spoonTest], [bursting, g], [custard, m], [echo, g], [idea, w])
  })
  d.contact((p, t) => {
    if (p < 62.35) passGlass(r, glass, p, t)
    else {
      const rock = peak(p, echo, echo + .46, fear)
      const lift = hold(p, 62.35, sting, insist, counter)
      const charge = reach(p, [62.35, glassRest(g)], [sting, g.local(-.104, 1.403, .331)],
        [insist, glassRest(g)], [64.391, g.local(-.326, 1.103, .317)],
        [rap, g.local(-.291, 1.13, .144)], [refuse, glassRest(g)],
        [glassful, vec(-.103, .877, .455)], [silver, vec(-.12, .814, .514)],
        [bursting, g.local(-.081, 1.299, .231)], [unfair, g.local(-.238, 1.257, .396)],
        [dying, g.local(-.171, 1.138, .256)], [cold, glassRest(g)],
        [echo + .46, g.local(-.179, 1.336, .376)], [neither, glassRest(g)],
        [dare, g.local(-.317, 1.141, .21)], [returnDare, g.local(-.28, 1.12, .317)], [both, glassRest(g)])
      const wobble = .052 * peak(p, sick, 64.48, rally) + .037 * peak(p, bursting, dying, cold)
      const base = .009 * (1 - ease(p, 62.35, sting))
      charge.y += .009 * rock * Math.sin(10 * t)
      glass.rotation.set(.174 * rock + .076 * lift + wobble * Math.sin(15 * t), -.34,
        .131 * rock * Math.cos(5.77 * t), 'YXZ')
      glass.position.copy(tumbler(g, glass, charge, 1, base))
      meniscus(glass, t, 1, .178 * rock + .79 * wobble)
    }
    const give = ease(p, insist - .057, meet)
    spoonAtJaw(spoon, nana)
    const shared = spoon.position.clone().add(vec(.045, 0, 0))
    const spoonGrip = reach(p, [meet, shared], [counter, m.local(-.198, 1.136, .255)],
      [doubt, spoonRest(m)], [pointAt, spoonRest(m)], [glassful, vec(.004, .766, .686)],
      [silver, vec(.007, .806, .638)], [bursting, spoonRest(m)],
      [custard + .348, m.local(-.239, 1.217, .281)], [fear, spoonRest(m)],
      [dare, m.local(-.18, 1.319, .341)], [both, spoonRest(m)])
    const hand = m.hand('right', spoonGrip, give, .81, .593)
    if (p >= meet) {
      spoon.position.copy(hand).x -= .045 * (1 - ease(p, meet, counter))
      spoon.rotation.set(-half, turn(-half, m.yaw, ease(p, meet, doubt)), 0, 'YXZ')
    }
    spoon.userData.fill(1, t)
    const present = hold(p, pointAt, glassful, silver, bursting)
    g.hand('left', m.at('head', 0, .03, .115), peak(p, sting, insist, counter), .87, .003)
    g.hand('left', g.at('waist', .032, -.023, .193), peak(p, sick, 64.503, rally), .125)
    j.hand('left', g.at('elbowL', .029, .025, .01), peak(p, rally, rally + .377, rap), .33)
    g.hand('left', j.at('lips', -.03, .039, .065), peak(p, 65.733, rap + .092, puzzle), .181, .037)
    j.hand('right', j.at('lips', .017, 0, .058), hold(p, rap, rap + .291, puzzle, easy), .28)
    w.hand('right', w.at('lips', 0, -.031, .084), peak(p, 67.336, easy, refuse), .68)
    const fingertip = point(glass, .046, -.028 + .055 * ease(p, pointAt, glassful), 0)
      .lerp(point(spoon, .034, .105, .045), ease(p, glassful, silver))
    g.hand('left', fingertip, present, .77, .04, down())
    g.hand('left', g.local(.396, 1.318, .393), peak(p, bursting, unfair, dying), .135, .04, up())
    g.hand('left', g.at('chest', .06, .118, .135), peak(p, unfair, dying, cold), .22)
    g.hand('left', g.at('hips', .213, .05, .035), hold(p, also, also + .311, neither, dare), .6)
    m.hand('left', m.at('hips', .206, .065, .047), hold(p, cold, cold + .393, fear, neither), .61)
    m.hand('left', m.local(.213, 1.325, .47), peak(p, dare, dare + .364, returnDare), .109, .01, up())
    g.hand('left', g.local(.068, 1.033, .493), peak(p, returnDare, returnDare + .429, idea), .88, .02)
    for (const k of [-1, 1]) {
      const clap = ease(p, idea - .12, idea + .182)
      const spread = ease(p, idea + .223, both)
      const hand = w.local(k * mix(.218 - .184 * clap, .342, spread),
        1.259 + .263 * peak(p, both, 77.872, assent), .347)
      w.hand(k < 0 ? 'right' : 'left', hand, hold(p, idea - .233, idea + .168, 77.866, ready),
        .111, .043, vec(-k, -.42 * spread, 0))
    }
  })
}
