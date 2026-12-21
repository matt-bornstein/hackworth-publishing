import { ease, hold, mix, peak, vec } from '../direction'
import { breast, countThree, ear, storyCircle } from './bed'
import { glance, mark, up, type Company } from './company'

/** Two hands play the parents. Each has its own height, bow and side of
 * the imaginary nursery, so even the interruptions have a physical object. */
export function descendants(c: Company) {
  const { d, wendy: w, peter: p, michael: m, john: j, curly, nibs, tootles: t,
    slightly: s, twin1: a, twin2: b } = c
  d.s.view(2.87, 2.79, -.53, -1.56, .99)
  storyCircle(c)
  d.guide(w)
  mark(d, 'Mr and Mrs Darling', true, () => w.grip('right').lerp(w.grip('left'), .5).add(vec(0, .13, 0)))
  const listen = d.cue(d.start, 'Wendy waits for Michael to settle, palm out to the bed.')
  const settle = d.word(1, 'settling down', 'Find the centre of the mushroom. One last look at the littlest.')
  const nestled = d.word(1, 'at her feet', 'Michael brings one arm round his bent knee.')
  const seven = d.word(1, 'seven boys', 'Count the expectant faces from Curly to Slightly.')
  const once = d.word(1, 'There was once', 'Raise the right hand in the shape of a very erect gentleman.')
  const rather = d.cue(2, 'Curly sees the wrong person. Offer to replace him.')
  const lady = d.word(2, 'lady', 'Incline a pretty head over an imaginary full skirt.')
  const wish = d.cue(3, 'Nibs puts both paws up, eyes bright.')
  const rat = d.word(3, 'white rat', 'Twitch two fingers, very close to the nose.')
  const quiet = d.cue(4, 'A quick finger at the lips arrests both objections.')
  const also = d.word(4, 'lady also', 'The lady arrives more modestly on the left.')
  const mummy = d.cue(5, 'First Twin sits bolt upright. The past tense!')
  const is = d.word(5, 'there is', 'Ask for a correction, holding up one finger.')
  const dead = d.word(5, 'not dead', 'Pull the hand back to the chest; his brother looks the same way.')
  const no = d.cue(6, 'Wendy makes the left hand bob a very living curtsey.')
  const relief = d.cue(7, 'Tootles lets out a breath large enough for two.')
  const john = d.word(7, 'Are you glad', 'Nudge John’s sleeve for a declaration.')
  const course = d.cue(8, 'John lifts his chin, too old to be asked.')
  const askNibs = d.cue(9, 'Tootles swivels across his knees, towards Nibs.')
  const answer = d.cue(10, 'Nibs gives an emphatic thumb at his own heart.')
  const twins = d.cue(11, 'Now past John, to the matched faces.')
  const glad = d.cue(12, 'The twins give a joint answer, hands meeting in the middle.')
  const sigh = d.cue(13, 'The narrator loses both of her characters into her lap.')
  const ruling = d.cue(14, 'Peter, still on his mushroom, cuts across the enquiries.')
  const fair = d.word(14, 'fair play', 'Cede the floor to the storyteller with an imperious hand.')
  const beastly = d.word(14, 'beastly', 'Catch himself about to stop his ears again.')
  const gentleman = d.cue(15, 'The gentleman bows to the whole bed.')
  const mr = d.word(15, 'Mr. Darling', 'The boys look to the tall hand.')
  const mrs = d.word(15, 'Mrs. Darling', 'Turn him to meet the smaller one.')
  const knew = d.cue(16, 'John lays personal claim to the pair, watching Second Twin.')
  const annoy = d.word(16, 'annoy', 'Look away at just the moment the others look round.')
  const think = d.cue(17, 'Michael cranes upwards and tries John’s pose.')
  const doubtful = d.word(17, 'doubtfully', 'His certainty fails. The hand slides away.')
  const marriage = d.cue(18, 'Wendy brings finger to finger for a ring.')
  const ring = d.word(18, 'married', 'Join the Darlings. Michael forgets to be worried.')
  const guess = d.word(18, 'what do you think', 'Separate the hands to discover what is between them.')
  const rats = d.cue(19, 'Two white rats this time: Nibs sets them loose.')
  const flat = d.cue(20, 'A flat hand disposes of them.')
  const puzzle = d.cue(21, 'Tootles screws up his eyes, performing the effort of thought.')
  const heart = d.word(21, 'by heart', 'Peep to see if Nibs has been taken in.')
  const enough = d.cue(22, 'Wendy stills him with a look.')
  const three = d.word(22, 'three descendants', 'Uncurl exactly three fingers on the story hand.')
  const what = d.cue(23, 'Second Twin counts them again, none the wiser.')
  const one = d.cue(24, 'Fold down two fingers and point the last at him.')
  const hear = d.cue(25, 'He touches John for the honour of the announcement.')
  const pride = d.word(25, 'I am', 'Replicate John’s boast, with twice the chest.')
  const children = d.cue(26, 'John waves away the distinction. Second Twin subsides.')

  d.block(q => {
    const sweep = hold(q, nestled, seven, once, rather)
    const correction = peak(q, mummy, dead, relief)
    const resume = hold(q, gentleman, mr, mrs, knew)
    const tally = hold(q, enough, three, one, hear)
    glance(d, q, w, m, [seven, curly], [once, s], [rather, curly], [wish, nibs], [also, a],
      [relief, t], [course, j], [answer, nibs], [glad, a], [sigh, m], [ruling, p],
      [gentleman, j], [mrs, b], [knew, j], [think, m], [guess, t], [rats, nibs],
      [puzzle, t], [three, a], [what, b], [children, j])
    w.mood.bend = .23 * peak(q, listen, settle, seven) + .135 * correction
      + .32 * peak(q, glad, sigh, fair) + .11 * peak(q, think, doubtful, marriage)
      - .09 * resume - .14 * tally
    w.mood.twist = .28 * sweep - .32 * peak(q, seven, once, rather)
      - .29 * peak(q, wish, quiet, also) - .62 * hold(q, sigh, ruling, fair, gentleman)
      - .68 * peak(q, knew, think, marriage) + .174 * peak(q, three, one, hear)
    w.mood.brow = -.61 * peak(q, rat, quiet, also) + .46 * correction
      + .21 * peak(q, sigh, fair, gentleman) + .61 * peak(q, ring, guess, rats)
      - .72 * peak(q, rats, flat, puzzle) - .38 * peak(q, heart, enough, three)
    w.mood.smile = .18 + .52 * peak(q, dead, no, john) + .24 * resume
      + .31 * peak(q, doubtful, ring, guess) - .33 * peak(q, rats, flat, heart)
    w.mood.tilt = .13 * peak(q, settle, nestled, seven) - .22 * peak(q, is, dead, no)
      - .19 * peak(q, marriage, guess, rats) + .17 * peak(q, what, one, hear)
    w.mood.lids = .82 * peak(q, glad, sigh + .23, ruling) + .45 * peak(q, rats, flat, puzzle)
    w.mood.shake = -.11 * peak(q, dead, no, no + .37) + .104 * peak(q, no, no + .51, relief)
    w.mood.nod = .126 * peak(q, gentleman, mr, mrs) - .129 * peak(q, enough, three, what)

    const silenced = hold(q, ruling, ruling + .19, fair, beastly)
    const cut = peak(q, sigh, ruling + .05, fair)
    const ears = peak(q, fair, beastly, gentleman)
    glance(d, q, p, vec(.57, .54, 0), [rat, nibs], [no, w], [john, t], [glad, b],
      [sigh, t], [fair, w], [beastly, vec(4.2, .9, -1.17)], [knew, j], [think, m],
      [ring, w], [rats, nibs], [flat, w], [puzzle, t], [one, b], [children, j])
    p.mood.lids = .26 - .24 * cut + .45 * ears
    p.mood.brow = -.19 - .63 * cut - .37 * peak(q, rats, flat, puzzle)
    p.mood.bend = .245 * cut - .126 * ears - .081 * peak(q, marriage, ring, rats)
    p.mood.twist = .177 * peak(q, twins, ruling, fair) + .39 * peak(q, ruling, fair, beastly) - .42 * ears
    p.mood.shake = .09 * peak(q, john, twins, ruling) - .17 * peak(q, puzzle, hear, 27)
    p.mood.smile = -.07 - .26 * ears

    const curtsey = peak(q, rather, lady, wish)
    glance(d, q, curly, w, [wish, nibs], [also, w], [mummy, a], [no, w], [twins, t],
      [ruling, p], [gentleman, w], [knew, j], [rats, nibs], [puzzle, t], [what, b])
    curly.mood.tilt = .31 * curtsey - .192 * peak(q, wish, rat, quiet)
    curly.mood.bend = .266 * curtsey - .13 * silenced + .122 * peak(q, guess, rats, flat)
    curly.mood.smile += .46 * curtsey + .48 * peak(q, wish, rat, also)
    curly.mood.twist = .29 * peak(q, lady, rat, quiet) + .37 * peak(q, twins, glad, sigh)
    curly.mood.brow = .47 * peak(q, once, rather, lady) - .36 * peak(q, knew, annoy, think)

    const mouse = peak(q, wish, rat, quiet)
    const ratsOut = peak(q, guess, rats + .09, flat)
    glance(d, q, nibs, w, [rather, curly], [wish, w], [relief, t], [course, j],
      [askNibs, t], [glad, a], [ruling, p], [fair, w], [knew, j], [doubtful, w],
      [puzzle, t], [three, w], [pride, b])
    nibs.mood.brow = .41 * mouse + .78 * ratsOut - .35 * peak(q, knew, annoy, doubtful)
    nibs.mood.smile = .27 + .43 * mouse + .53 * peak(q, askNibs, answer, twins)
      + .32 * ratsOut - .48 * peak(q, rats, flat, puzzle)
    nibs.mood.nod = .094 * mouse + .27 * peak(q, answer, answer + .4, twins)
      - .16 * ratsOut + .112 * peak(q, flat, puzzle, heart)
    nibs.mood.bend = .19 * mouse - .16 * silenced + .29 * ratsOut
    nibs.mood.twist = -.27 * peak(q, askNibs, answer, glad) - .22 * peak(q, puzzle, heart, enough)
    nibs.mood.lean = -.146 * peak(q, knew, annoy, think) + .17 * peak(q, flat, heart, enough)

    const reliefAt = peak(q, dead, relief + .18, john)
    const pretend = hold(q, flat, puzzle + .12, heart, enough)
    glance(d, q, t, w, [mummy, a], [no, w], [john, j], [askNibs, nibs], [twins, b],
      [ruling, p], [fair, w], [knew, j], [think, m], [marriage, w], [rats, nibs],
      [puzzle, vec(t.x, 1.85, -1.99)], [heart, nibs], [enough, w], [hear, b])
    t.mood.tilt = -.097 * reliefAt + .19 * peak(q, relief, john, course)
      - .175 * peak(q, course, askNibs, answer) + .236 * pretend
    t.mood.bend = -.21 * reliefAt + .23 * peak(q, answer, twins, glad) - .21 * silenced + .145 * pretend
    t.mood.twist = -.431 * hold(q, relief, john, course, askNibs)
      + .493 * peak(q, course, askNibs + .42, twins) - .493 * peak(q, answer, twins + .55, sigh)
    t.mood.brow = .42 * reliefAt + .46 * hold(q, relief, john, glad, ruling) - .58 * pretend
    t.mood.smile = .13 + .64 * hold(q, dead, relief, glad, ruling) + .33 * peak(q, puzzle, heart, enough)
    t.mood.lids = .67 * reliefAt + .72 * peak(q, flat, puzzle + .31, heart)
    t.mood.flush = .47 * silenced

    const claim = peak(q, mrs, knew + .22, annoy)
    const shrug = peak(q, pride, children + .19, 27)
    glance(d, q, j, w, [john, t], [course, w], [twins, a], [ruling, p], [fair, w],
      [mrs, b], [annoy, vec(-.6, 2.84, 0)], [think, m], [ring, w], [rats, nibs],
      [three, w], [hear, b], [children, w])
    j.mood.nod = -.192 * peak(q, john, course, askNibs) - .19 * claim - .154 * shrug
    j.mood.bend = -.145 * claim + .195 * peak(q, think, doubtful, marriage)
    j.mood.twist = .33 * peak(q, john, course, askNibs) - .24 * claim + .139 * shrug
    j.mood.brow = .163 * claim - .34 * peak(q, what, pride, 27)
    j.mood.smile = .069 + .48 * hold(q, mrs, knew, annoy, think) + .23 * shrug
    j.mood.lids = .29 * peak(q, john, course, askNibs) + .42 * shrug

    const dubious = peak(q, think, doubtful, ring)
    glance(d, q, m, w, [rather, curly], [rat, nibs], [also, w], [course, j], [glad, b],
      [ruling, p], [gentleman, w], [knew, j], [doubtful, w], [rats, nibs], [enough, w])
    m.mood.bend = .19 * peak(q, settle, nestled, once) - .171 * peak(q, annoy, think, doubtful)
    m.mood.twist = -.32 * peak(q, seven, wish, also) - .37 * peak(q, knew, think, doubtful)
    m.mood.nod = -.13 * peak(q, mr, mrs, knew) + .172 * dubious
    m.mood.tilt = .241 * dubious - .184 * peak(q, flat, puzzle, enough)
    m.mood.smile = .24 - .32 * dubious + .284 * peak(q, ring, guess, flat)
    m.mood.brow = .64 * dubious + .235 * peak(q, three, what, hear)

    const shared = peak(q, twins, glad + .23, sigh)
    const boast = peak(q, hear, pride, children)
    glance(d, q, a, w, [wish, nibs], [also, w], [relief, t], [twins, b], [glad, t],
      [ruling, p], [gentleman, w], [knew, j], [think, m], [marriage, w], [what, b], [children, j])
    a.mood.bend = -.162 * peak(q, also, mummy, is) + .241 * correction + .15 * shared
    a.mood.grief = .61 * correction
    a.mood.smile = .125 - .23 * correction + .44 * peak(q, dead, no + .6, john) + .56 * shared
    a.mood.brow = .62 * hold(q, also, mummy, dead, no) + .26 * boast
    a.mood.twist = .34 * shared - .132 * silenced + .32 * peak(q, what, pride, 27)
    glance(d, q, b, w, [mummy, a], [dead, w], [john, j], [twins, t], [glad, a], [sigh, w],
      [ruling, p], [gentleman, w], [knew, j], [guess, w], [hear, j])
    b.mood.bend = .16 * correction + .088 * shared + .19 * peak(q, three, what, one)
      - .23 * boast + .28 * peak(q, children, children + .56, 27)
    b.mood.twist = -.26 * shared + .46 * boast
    b.mood.brow = .316 * correction + .73 * peak(q, three, what, one) - .52 * shrug
    b.mood.tilt = -.211 * peak(q, three, what, one) + .173 * peak(q, pride, children, 27)
    b.mood.smile = .23 + .5 * shared + .48 * boast - .47 * shrug
    // Still sore from his own failed story, Slightly rehearses the answer
    // on his knee, but doesn't risk another public contribution.
    glance(d, q, s, vec(1.04, .72, -2.68), [once, w], [rat, nibs], [is, a],
      [john, t], [answer, nibs], [ruling, p], [gentleman, w], [knew, j],
      [guess, vec(1, .72, -2.68)], [flat, w], [pride, b])
    s.mood.bend = .16 * (1 - ease(q, seven, once)) + .23 * peak(q, ring, rats, flat) - .19 * silenced
    s.mood.brow = -.31 * peak(q, wish, rat, quiet) + .48 * peak(q, guess, rats, flat)
    s.mood.smile = .032 + .21 * peak(q, quiet, also, mummy) + .29 * peak(q, pride, children, 27)
    s.mood.tilt = -.14 * peak(q, answer, twins, ruling) + .162 * peak(q, three, what, hear)
  })

  d.contact((q, clock) => {
    const quietHand = peak(q, rat, quiet + .071, also)
    w.hand('left', w.local(.4, 1.047, .348), hold(q, listen, settle, nestled, seven), .046)
    w.hand('right', w.local(-.237, 1.288, .266), peak(q, seven, once + .21, quiet), .67, .096)
    w.hand('right', w.at('lips', 0, -.065, .06), quietHand, .76, .01)
    const bow = peak(q, dead, no + .18, relief)
    w.hand('left', w.local(.174, 1.09 - .12 * bow, .338), hold(q, quiet, also, no, sigh), .36)
    const present = hold(q, gentleman, mr, mrs, think)
    const pair = hold(q, think, marriage, ring, guess)
    w.hand('right', w.local(-.138, 1.248 - .157 * peak(q, gentleman, mr, mrs), .35), present, .61, .12)
    w.hand('left', w.local(.168, 1.043, .319), hold(q, mr, mrs, knew, think), .317)
    const ringed = w.hand('left', w.local(.046, 1.048, .297), pair, .179)
    w.hand('right', ringed.add(vec(.037, .009, 0)), pair, .592, .267)
    for (const sign of [-1, 1]) {
      const side = sign > 0 ? 'left' : 'right'
      const width = mix(.158, .37, ease(q, ring, guess))
      w.hand(side, w.local(sign * width, .961, .337), peak(q, ring, guess, rats), .097, .11, up())
      const paws = peak(q, wish, rat, quiet)
      const twitch = .011 * Math.sin(21 * (clock - d.phase(rat))) * paws
      nibs.hand(side, nibs.at('lips', sign * .067, -.056 + sign * twitch, .102),
        paws, .712, .38)
      nibs.hand(side, nibs.local(sign * .239, 1.091 + .122 * sign, .354),
        peak(q, guess, rats + .12, flat), .678, .28)
      curly.hand(side, curly.local(sign * .263, .712, .276), peak(q, rather, lady, wish), .55)
      p.hand(side, ear(p, sign), peak(q, fair, beastly, gentleman) * .68, .113)
    }
    w.hand('left', w.local(.09, .931, .49), peak(q, rats, flat, puzzle), .081, .071, vec(0, -1, 0))
    w.hand('right', w.local(-.134, 1.234, .358), hold(q, enough, three, one, hear), .86, .01)
    countThree(w, hold(q, enough, three, what, one))
    w.hand('right', w.local(-.247, 1.058, .533), peak(q, what, one + .23, hear), .73, .03)
    a.hand('left', a.local(.202, 1.236, .27), peak(q, mummy, is, dead), .84, .024)
    a.hand('right', breast(a), peak(q, is, dead, no), .204)
    const touch = hold(q, twins, glad, glad + .56, sigh)
    const palm = a.hand('left', vec(-1.459, 1.045, -2.878), touch, .088, .096, vec(1, 0, 0))
    b.hand('right', palm.add(vec(.017, .002, 0)), touch, .074, .073, vec(-1, 0, 0))
    p.hand('right', p.local(-.32, 1.184, .387), peak(q, sigh, ruling + .09, fair), .69, .02)
    p.hand('left', p.local(.17, .937, .52), peak(q, ruling, fair, beastly), .13, .17, up())
    t.hand('right', j.at('armL', .072, -.013, .027), peak(q, relief, john, course), .392)
    t.hand('left', nibs.at('armR', -.056, -.019, 0), peak(q, course, askNibs + .29, answer), .21)
    t.hand('right', t.local(-.43, 1.104, .219), peak(q, answer, twins + .44, glad), .064)
    t.hand('left', t.at('head', .117, .127, .061), hold(q, flat, puzzle + .12, heart, enough), .671, .02)
    nibs.hand('left', breast(nibs), peak(q, askNibs, answer + .16, twins), .73)
    j.hand('right', breast(j), peak(q, mrs, knew + .16, annoy), .098)
    j.hand('left', j.local(.319, .978, .245), peak(q, pride, children + .28, 27), .062, .07, up())
    m.hand('left', m.at('calfL', .011, -.018, -.051), hold(q, settle, nestled, knew, think), .432)
    m.hand('right', breast(m), peak(q, annoy, think + .19, doubtful), .137)
    b.hand('left', j.at('armR', -.064, -.094, 0), peak(q, one, hear + .067, pride), .292)
    b.hand('right', breast(b), peak(q, hear, pride, children), .161)
    s.hand('right', s.local(-.043, .911, .26), peak(q, ring, rats, flat), .711, .064)
  })
}
