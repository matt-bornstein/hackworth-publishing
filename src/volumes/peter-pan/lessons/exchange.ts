import { Quaternion } from 'three'
import { ease, hold, mix, peak, point, ramp, vec } from '../direction'
import { edge } from '../friday/bed'
import { pinch, pocket } from './articles'
import { eyes, glance, half, mark, palmUp, seat, type Room } from './room'
import { splitLaugh } from './sparks'

const { sin, PI } = Math

export function exchange({ d, n, peter, wendy, pad, thimble, acorn }: Room) {
  d.s.view(-1.17, 1.24, -2.77, -.84, .979)
  mark(d, 'Wendy', () => eyes(wendy), false)
  mark(d, 'The two presents', p => point(thimble).lerp(point(acorn), ease(p, 54.16, 54.27)))
  d.cue(d.start, 'Peter waits at the foot of the bed. The quilt rises a little over Wendy’s nose.')
  const inch = d.word(48, 'every inch', 'He measures out a compliment with the smallest possible distance between two fingers.')
  const peek = d.word(48, 'peeped', 'She lets the cover slip far enough to see whether his eyes are laughing.')
  const really = d.word(49, 'really', 'Look straight up at him, holding back a smile.')
  const yes = d.word(50, 'Yes', 'An unqualified nod. The dangling foot stops swinging.')
  const sweet = d.word(51, 'sweet', 'A pleased flush spreads. Wendy releases the top of the quilt.')
  const rise = d.word(51, 'get up', 'Prop on one elbow; pivot about the hip, bringing both feet round.')
  const sit = d.word(51, 'side of the bed', 'Press into the bed beside him; wait for the mattress to settle.')
  const offer = d.word(51, 'give him', 'Tilt confidingly to him. He studies her hands for the treasure.')
  const expect = d.word(51, 'held out', 'Out comes an open right hand, quite empty, very hopeful.')
  const surprise = d.word(52, 'Surely', 'Her brows go up. He tips the palm closer.')
  const stiff = d.word(53, 'replied stiffly', 'Draw his chin back. Her eyes find the silver cap beside the pinned needle.')
  const spare = d.word(53, 'hurt his feeling', 'Pinch the rim with finger and thumb; bring it across the two laps.')
  const give = d.word(53, 'gave him', 'Hold it over his palm; he has not looked away since she picked it up.')
  const cap = d.word(53, 'thimble', 'Only as her fingers open does his hand close round the silver.')
  const now = d.word(54, 'Now', 'Slip the cap into a leaf fold. He is already choosing a present in return.')
  const please = d.word(54, 'please', 'A prim nod. He works the little brass fastening loose with his thumb.')
  const lean = d.word(54, 'inclining', 'Wendy leans towards him while he aims most deliberately for her hand.')
  const drop = d.word(54, 'dropped', 'Part the finger and thumb. The button falls free.')
  const land = d.word(54, 'hand', 'The open hand takes the weight and dips, the thumb turns over the brass.')
  const retreat = d.word(54, 'returned', 'Recover the distance with some dignity. Do not let the smile slip.')
  const kind = d.word(54, 'said nicely', 'Trace the loop at the neck with the free forefinger.')
  const fasten = d.word(54, 'chain', 'Hold the silk away from the gown until the ring catches.')
  const protect = d.word(54, 'save her life', 'The two hands fall away, leaving the button bright against white linen.')
  const lowerQuilt = edge(n.wendy)
  const work = point(pad, .072, -.009, .024)
  const meet = vec(-2.719, .876, -.541)
  const receive = vec(-2.651, .853, -.536)
  d.block(p => {
    const lift = ease(p, rise - .02, sit)
    const peep = ease(p, peek - .09, peek + .105)
    const bend = hold(p, lean - .024, lean + .037, land, retreat + .1)
    const up = peak(p, rise, rise + .108, sit)
    const take = hold(p, stiff, spare, spare + .02, give)
    const present = hold(p, 53.68, give, cap, 54.051)
    const fluster = peak(p, land - .012, land + .028, kind)
    n.wendy.tuck((2 - peep - .25 * ease(p, sweet, rise)) * (1 - lift))
    // Keep the pelvis over the mattress on the way up, rather than
    // swinging the head in a one-metre arc about the heels.
    const pitch = -half * (1 - lift)
    const yaw = mix(half, .36, ease(lift, .42, 1))
    const hip = .63 - .231 * lift
    const x = mix(-3.19, -2.932, lift) - hip * sin(pitch) * sin(yaw)
    const z = mix(-1.18, -.78, lift) - hip * sin(pitch) * Math.cos(yaw)
    wendy.place(x, z, yaw, mix(.666, .634, lift) - hip * Math.cos(pitch) + .041 * up, pitch)
    wendy.rest(1 - lift)
    wendy.pose('sit', lift)
    wendy.mood.lids = .46 * (1 - peep) + .27 * peak(p, cap, now, please)
    wendy.mood.brow = .28 * peak(p, peek, really, yes) + .67 * peak(p, expect, surprise + .23, stiff)
    wendy.mood.smile = .13 * peep + .44 * hold(p, yes, sweet, expect, surprise) + .16 * ease(p, spare, give) - .26 * fluster
    wendy.mood.flush = .41 * ease(p, really, sweet) + .37 * fluster
    wendy.mood.bend = .17 * bend + .21 * take + .16 * present
    wendy.mood.lean = .24 * take - .27 * bend - .13 * present
    wendy.mood.nod = .15 * peak(p, now, please, lean) + .08 * fluster
    wendy.mood.tilt = -.13 * peak(p, sit, offer, expect) + .14 * bend
    wendy.mood.twist = -.56 * take + .33 * present
    glance(wendy, peter, [work, take], [meet, present], [receive, hold(p, drop, land + .03, kind, fasten)])
    peter.place(-2.45, -.78, -.41 * ease(p, 48, really), seat(peter, .55))
    peter.pose('sit')
    peter.mood.brow = .42 * peak(p, offer, expect, surprise + .79) - .29 * peak(p, 53, stiff, cap)
    peter.mood.nod = .24 * peak(p, yes, yes + .29, yes + .81) - .147 * peak(p, surprise, stiff, spare)
    peter.mood.tilt = .17 * peak(p, sweet, offer, expect)
    peter.mood.smile = .36 * peep - .33 * hold(p, expect, surprise, stiff, cap)
    peter.mood.bend = .071 * present + .13 * peak(p, please, drop, retreat)
    glance(peter, wendy, [meet, hold(p, offer, expect, cap, now)], [receive, hold(p, please, lean, land, retreat)])
  })
  d.contact(p => {
    lowerQuilt(wendy, hold(p, inch, peek - .091, sweet, rise))
    const count = peak(p, 48, inch + .12, peek)
    const nod = ease(p, really, yes)
    peter.part('calfR').rotateX(.10 * sin(PI * 3 * (p - 48)) * (1 - nod))

    const tuck = ease(p, cap + .016, now + .026)
    const close = ease(p, cap - .015, cap + .034)
    const catchCap = hold(p, expect - .07, expect + .075, now + .028, now + .08)
    const home = pocket(peter)
    const brass = peter.at('chest', -.087, .076, .108)
    const hand = meet.clone().add(vec(.033 * (1 - close), -.015, 0)).lerp(home, tuck)
    const undo = ease(p, now + .043, please)
    const accost = ease(p, please, drop - .038)
    hand.lerp(brass, undo).lerp(receive.clone().add(vec(0, .096, 0)), accost)
    const free = ease(p, drop, drop + .018)
    const present = hold(p, now + .023, now + .049, land, retreat + .088)
    const target = hand.lerp(peter.at('chest', -.077, .018, .168), count)
    const clasp = mix(.12 + .69 * close, .68 - .56 * free, undo)
    const grip = peter.hand('right', target, Math.max(count, catchCap, present), clasp, clasp - .053,
      vec(.058, 1, .01).lerp(vec(.32, -.93, .08), undo))
    pinch(peter, 'right', grip, .002, count)

    const pick = hold(p, stiff, spare, cap + .01, 54.04)
    const toPalm = ease(p, spare, give)
    const giveAt = work.clone().lerp(meet, toPalm)
    giveAt.y += .135 * sin(toPalm * PI) + .024 * toPalm * (1 - close)
    const setter = hold(p, retreat, kind, fasten + .04, protect)
    const chain = wendy.at('neck', -.063, -.122, .098)
    const put = wendy.hand('right', giveAt.lerp(chain, setter), Math.max(pick, setter),
      .41, .83 - .64 * setter, vec(.23, -.96, .01))
    const silver = work.clone().lerp(put, ease(p, spare, spare + .026))
    const transfer = ease(p, give, cap)
    // The same fingers retain it throughout the journey to the leaf;
    // start the second hand-off only after they have reached the fold.
    silver.lerp(grip, transfer).lerp(home, ease(p, now + .026, now + .043))
    thimble.position.copy(silver)
    thimble.rotation.set(.29 * toPalm, .74 * toPalm, -.13 * toPalm)
    thimble.quaternion.slerp(peter.part('waist').getWorldQuaternion(new Quaternion()), tuck)
    pinch(wendy, 'right', silver, .01, hold(p, spare - .083, spare, give, cap))
    pinch(peter, 'right', silver, .01, hold(p, give, cap, now, now + .042))

    const lifted = ease(p, kind - .065, fasten - .022)
    const liftTo = wendy.at('neck', .012, -.172, .146)
    const touch = hold(p, please, lean, fasten + .046, protect)
    const catchAt = receive.clone().lerp(liftTo, lifted)
    catchAt.y -= .025 * peak(p, land - .006, land + .012, retreat)
    const take = wendy.hand('left', catchAt, touch, .16 + .51 * ease(p, land, retreat), .57 * lifted, palmUp())
    const fall = ramp(p, drop, land)
    acorn.position.copy(brass).lerp(grip, ease(p, please - .055, please))
      .lerp(take, fall * fall)
    acorn.rotation.set(.63 * sin(PI * fall), -.41 + 1.35 * fall, .24 * accost)
    pinch(peter, 'right', acorn.position, .011, hold(p, please - .062, please, drop, drop + .017))
    pinch(wendy, 'left', acorn.position, .011, hold(p, land, retreat, fasten, fasten + .04))
    pinch(wendy, 'right', chain, .001, setter)
  })
}

export function laugh(r: Room) {
  const { d, wendy, peter } = r
  d.s.view(-1.18, 1.19, -2.692, -.78, 1.095)
  d.follow(wendy, peter)
  d.cue(d.start, 'Two impeccably formal little figures; she smooths down the place where the button hangs.')
  const old = d.word(55, 'how old', 'Count imaginary birthdays on the fingers; he fails to match them.')
  const exam = d.word(55, 'examination paper', 'Look down in search of the expected answer, draw the feet in.')
  const young = d.word(56, 'quite young', 'A quick appeal to the equal height of their two heads.')
  const born = d.word(56, 'ran away', 'Take the plunge: mime the first escape with a skipping hand.')
  const touch = d.word(57, 'touch on her night-gown', 'Tap a fold on the near knee; make room on the mattress.')
  const closer = d.word(57, 'nearer', 'He shifts his weight to one hand to slide towards the other.')
  const parents = d.word(58, 'father and mother', 'Bend to confide in her; his glance goes to the unseen landing.')
  const man = d.word(58, 'became a man', 'The hand that measured his height rises in alarm far above him.')
  const refuse = d.word(58, 'ever', 'Shake himself free of the image, both hands pushing back.')
  const fun = d.word(58, 'fun', 'The feet swing forward together; give the window a conspiratorial glance.')
  const fairies = d.word(58, 'fairies', 'A negligent wave as if shooing away gnats. Wendy turns all attention.')
  const admire = d.word(59, 'admiration', 'He sits very upright under the glow of approval.')
  const questions = d.word(59, 'poured out', 'Her two hands overlap in their haste to ask the next question.')
  const nuisance = d.word(59, 'nuisance', 'He ducks an imaginary interruption, then grins at the thought of them.')
  const begin = d.word(59, 'beginning', 'Settle down to the demonstration. Hide something very small between the palms.')
  const baby = d.word(60, 'first baby', 'Cradle the first laugh, thumbs touching.')
  const split = d.word(60, 'broke', 'Open both hands at once; a thousand glints spring apart like seeds.')
  const skip = d.word(60, 'skipping', 'Lift the two forefingers in turn; her gaze races the skipping lights.')
  const home = d.word(61, 'liked it', 'Wendy gathers an imaginary fragment to the acorn.')
  const one = d.word(62, 'one fairy', 'Peter balances a light on either index, one boy, one girl.')
  const doubt = d.word(63, 'Isn’t', 'Wendy looks from the surviving light to him, no longer smiling.')
  const deny = d.word(64, 'I don’t believe', 'Quote the know-all with a sudden small tightening of the chin.')
  const fall = d.word(64, 'falls down', 'The last pinpoint slips off the forefinger. Both look down.')
  splitLaugh(r, split, skip, fall)
  d.block(p => {
    const inwards = ease(p, touch, closer)
    const push = peak(p, man, refuse, fun)
    const delight = peak(p, refuse, fun, fairies)
    const press = hold(p, 59.32, questions, 59.64, 59.89)
    const flying = hold(p, baby, split, skip, 61)
    const sinking = ease(p, deny, fall)
    wendy.place(-2.932 - .028 * inwards, -.78, .36, seat(wendy, .55))
    peter.place(-2.45 - .095 * inwards, -.78, -.41, seat(peter, .55) + .027 * sin(PI * inwards))
    wendy.pose('sit')
    peter.pose('sit')
    wendy.mood.smile = .21 + .29 * hold(p, born, touch, one, doubt) - .33 * sinking
    wendy.mood.tilt = .17 * peak(p, old, exam, young) - .16 * peak(p, fun, admire, questions)
    wendy.mood.brow = .31 * peak(p, old, young, 56.62) + .46 * peak(p, born, 57.09, touch) + .42 * peak(p, one, doubt, deny)
    wendy.mood.bend = .14 * peak(p, old, exam, born) + .17 * press + .21 * hold(p, fun, admire, 59.3, nuisance)
    wendy.mood.lean = -.108 * peak(p, parents, man, refuse) - .092 * flying
    wendy.mood.pupil = 2.12 + .57 * hold(p, fun, admire, begin, baby) - .54 * flying
    wendy.mood.nod = .26 * ease(p, fall, 65) + .108 * peak(p, 57, touch, closer)
    glance(wendy, peter, [vec(-2.7, .858, -.54), flying + ease(p, fall, 65)])
    peter.mood.smile = .11 - .29 * peak(p, old, exam, born) + .36 * delight + .32 * flying - .19 * sinking
    peter.mood.brow = -.31 * peak(p, old, exam, young) + .43 * peak(p, 59.22, questions, nuisance)
    peter.mood.bend = .19 * peak(p, old, exam, young) + .22 * peak(p, closer, parents, man) - .093 * push
      + .19 * peak(p, questions, nuisance, begin) + .13 * sinking
    peter.mood.shake = .22 * push * sin(6 * PI * ramp(p, man, fun)) - .18 * peak(p, fun, fairies, admire)
    peter.mood.tilt = -.21 * peak(p, touch, closer, parents) - .19 * peak(p, questions, nuisance, begin)
    peter.mood.nod = -.19 * peak(p, fairies, admire, questions) + .21 * ease(p, fall, 65)
    glance(peter, wendy, [vec(0, 1.54, 5.21), peak(p, closer, parents, man)],
      [vec(-2.71, .81, -.528), peak(p, old, exam, young) + peak(p, begin, baby, skip) + ease(p, fall, 65)])
  })
  d.contact((p, t) => {
    const count = peak(p, 55.25, old, exam)
    const knock = hold(p, 57.41, touch, touch + .09, closer)
    const near = peak(p, touch, closer - .08, parents)
    const height = peak(p, 56, young, born) + peak(p, parents, man, refuse)
    const wave = peak(p, young, born, 57.17) + peak(p, fun, fairies, admire)
    const push = peak(p, man, refuse, fun)
    const question = hold(p, 59.4, questions, nuisance, begin)
    const show = hold(p, begin - .09, baby, skip + .14, 61.4)
    const opened = ease(p, split - .024, split + .075)
    const each = hold(p, 62, one, deny, 65)
    const keep = peak(p, skip, home, one)
    const down = ease(p, fall, 64.985)
    for (const side of ['right', 'left'] as const) {
      const s = side === 'left' ? 1 : -1
      const right = s < 0, toes = peter.part(right ? 'calfR' : 'calfL')
      toes.rotateX(.22 * peak(p, old, exam, young) - .48 * peak(p, refuse, fun, fairies))
      const lap = wendy.at(right ? 'thighR' : 'thighL', 0, .113, .142)
      const palm = wendy.at('chest', s * .145, .004, .297)
      palm.y += .082 * question * sin(t * 6 + s * 1.27)
      const chest = wendy.at('chest', -.018, .087, .124)
      const wTarget = palm.lerp(lap, knock).lerp(chest, keep)
      wendy.hand(side, wTarget, Math.max(count, question, right ? keep : knock), count * .79 + .14,
        .18 + .19 * keep, knock ? vec(0, -1, 0) : palmUp())
      const draw = vec(-2.69 + s * (.044 + opened * .175), .914 + opened * .16, -.489)
      draw.y += .057 * sin(t * 4 + s * 1.33) * peak(p, split, skip, 61)
      const boast = peter.at('armR', -.025, .221 + .207 * ease(p, young, man), .145)
      const balance = peter.at('armL', .157, -.458, .074)
      const demonstration = peter.at('chest', s * .171, .157 - .28 * down, .375)
      const back = peter.at('chest', s * .224, .21, .39)
      back.x += .12 * wave * sin(t * 4.6)
      const at = back.lerp(draw, show).lerp(demonstration, each)
        .lerp(right ? boast : balance, right ? height : near)
      peter.hand(side, at, Math.max(wave, push, show, each, right ? height : near),
        .14 + .41 * show * (1 - opened) + .61 * each, .08,
        vec(0, 1, .12).lerp(vec(0, -.12, 1), push))
    }
  })
}
