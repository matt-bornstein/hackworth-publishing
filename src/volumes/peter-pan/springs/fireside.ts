import { Quaternion } from 'three'
import { ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { crow, eyes, focus, follow, inBed, rug, sit, weddingBand, words, type Nursery } from './company'
import { dagger, unusedDust, workbasket } from './fittings'

const { sin, PI } = Math
const fire = vec(3.69, .496, -2.02)
const bay = vec(.04, 1.862, -4.587)
const thirdBed = vec(3.11, .66, 2.1)

export function spring(d: Direction, n: Nursery) {
  d.cue(d.start, 'The empty nursing chair behind her. Wendy sits on the rug feeding the silk through a patch.')
  const w = d.actor('wendyGrown', 3.35, -.75), j = inBed(d, n), boy = d.actor('peter', 0, -6.32)
  const darn = workbasket(d), belt = dagger(d, boy)
  weddingBand(d, w)
  focus(d, 'Wendy Darling', false, () => eyes(w).add(vec(0, .206, 0)))
  focus(d, 'Peter Pan', true, () => boy.visible && boy.z > -4.55
    ? eyes(boy).add(vec(0, .18, 0)) : bay)
  d.s.view(1.35, 1.52, 2.64, -.87, .86)
  n.gas(0)
  const word = words(d), start = d.phase(d.start)
  const first = word(113, 'tragedy', 'Sink the point in the patch; the little eye catches the fire.')
  const draw = word(113, 'spring of the year', 'Draw out a forearm’s worth. At the end of it, think of Jane.')
  const asleep = word(113, 'asleep', 'Satisfied, Wendy lowers her eyes and takes the next stitch.')
  const floor = word(113, 'on the floor', 'Turn the work towards the brightest coal to test the colour.')
  const coal = word(113, 'close to the fire', 'Little finger steady on the selvedge, in again.')
  const mend = word(113, 'see to darn', 'Another pull. One slow blink against the glare.')
  const alone = word(113, 'no other light', 'A shorter stitch along the dark border of the darn.')
  const working = word(113, 'sat darning', 'Start to draw the last thread through.')
  const hear = word(113, 'heard a crow', 'Hold that hand absolutely still for the first notes. The eyes go before the head.')
  const open = word(113, 'window blew open', 'Both leaves fly wide. Air fills the curtains and fans the fire.')
  const dropped = word(113, 'Peter dropped', 'Bank out between the moving curtains; both heels come down.')
  const land = word(113, 'the floor.', 'Take the weight on bent knees and bounce almost up again.')
  const same = word(114, 'exactly the same', 'Peter trots into the light. Wendy takes him in from the feet up.')
  const see = word(114, 'Wendy saw', 'Her gaze holds on the mouth, not the eyes.')
  const teeth = word(114, 'first teeth', 'Open the grin all the way to the small white teeth.')
  const child = word(115, 'little boy', 'She pushes the needle through the fold without looking.')
  const woman = word(115, 'grown up', 'Find the white cloth at her own throat.')
  const shrink = word(115, 'huddled', 'Collapse towards her knees. Fold the work into the lap.')
  const guilty = word(115, 'guilty', 'The left hand stays on the work; the right hides the collar.')
  const hello = word(116, 'Hullo', 'Peter gives the old airy salute as if this were tomorrow.')
  const himself = word(116, 'chiefly of himself', 'Brush a fleck off the leaf at the shoulder and admire the effect.')
  const dress = word(116, 'white dress', 'Gather it to one shoulder; in this light it might be the old nightgown.')
  const reply = word(117, 'Hullo', 'A breath catches in the reply.')
  const small = word(117, 'small as possible', 'Turn the taller shoulder in and pull the chin down to meet it.')
  const within = word(117, 'Woman, Woman', 'Two checks of the breath; not a syllable on the lips.')
  const free = word(117, 'let go', 'The hidden fist slowly opens, finger by finger.')
  const john = word(118, 'where is John', 'Peter turns to John’s accustomed place.')
  const missing = word(118, 'third bed', 'A second, much lower look at that unoccupied strip of carpet.')
  const gasp = word(119, 'not here', 'Wendy half shakes her head, breaking off for breath.')
  const michael = word(120, 'Michael', 'A turn on the nearer foot to look at the wrong child.')
  const glance = word(120, 'careless glance', 'The eyes come back before the shoulders.')
  const lie = word(121, 'Yes', 'One involuntary nod to the boy.')
  const shame = word(121, 'untrue to Jane', 'Look past him at the child whose name she has surrendered.')
  const correct = word(122, 'not Michael', 'She raises a finger to take the nod back.')
  const judge = word(122, 'judgment', 'The finger folds away again very quickly.')
  const study = word(123, 'looked', 'He gives the pillow his whole attention now.')
  const newOne = word(123, 'new one', 'Count the exchange off on one finger.')
  const admit = word(124, 'Yes', 'A second nod, consciously given.')
  const which = word(125, 'Boy or girl', 'Peter balances the two possibilities on his hands.')
  const girl = word(126, 'Girl', 'Wendy lifts her face so he can read it.')
  const wait = word(127, 'surely', 'She holds her breath. He straightens, all innocence.')
  const nothing = word(127, 'not a bit', 'The boy’s shrug ends it. Wendy lets her shoulders go.')
  const firmer = (t: number) => ease(t, child - .49, woman)
  const lap = (t: number) => ease(t, woman, shrink + .37)
  d.block((p, t) => {
    const gust = peak(t, open, dropped, same + .53)
    n.window(ease(t, open - .04, open + .94))
    n.curtains(0, gust - .28 * peak(t, dropped, same + .53, see))
    n.fire(.84 + .16 * gust)
    d.s.exposure = .97 + .06 * gust
    const fly = 1 - ease(t, dropped + .21, land + .13)
    boy.visible = t >= hear - .36
    if (t <= land) {
      const launch = ease(t, open + .28, land)
      const descend = ease(t, dropped - .34, land)
      boy.place(.13 * launch, mix(-6.32, -2.762, launch), .72 * descend,
        1.16 * (1 - descend), .495 * sin(PI * launch), -.152 * sin(PI * launch))
    } else {
      boy.route(p,
        [d.at(113, 'the floor.'), .13, -2.762, .72],
        [114.25, .624, -1.531, 1.03], [114.79, 1.563, -.704, 1.48],
        [115.84, 1.605, -.695, 1.42], [116.157, 1.931, -.618, 1.57],
        [117.89, 1.931, -.618, 1.57], [118.19, 1.956, -.545, .474],
        [119.34, 2.074, -.4, .284], [120.19, 2.024, -.302, -.581],
        [120.87, 2.024, -.302, .436], [122.83, 2.024, -.302, .436],
        [123.23, 1.813, -.169, -1.016], [123.73, 1.811, -.171, -.852],
        [124.74, 1.924, -.206, 1.056], [126, 2.021, -.28, 1.308],
        [127.72, 2.115, -.302, 1.869])
    }
    boy.fly(fly, .136)
    boy.pose('crouch', .64 * peak(t, land - .215, land + .09, same))
    const bedroom = hold(t, john - .45, john, gasp - .34, gasp + .38)
    const sleepy = hold(t, michael - .3, michael + .14, glance, glance + .38)
      + hold(t, study - .6, study, newOne + .22, admit + .34)
    const self = peak(t, hello + .83, himself, dress)
    boy.watch(thirdBed, bedroom)
    boy.watch(j, sleepy)
    boy.watch(vec(1.91, .957, -.411), self)
    boy.watch(w, 1 - bedroom - sleepy - self - fly)
    boy.mood.bend = .063 * bedroom + .148 * peak(t, study - .22, newOne, admit)
    boy.mood.tilt = .084 * self + .13 * peak(t, john, missing, gasp) - .124 * peak(t, admit, which, girl)
    boy.mood.brow = .406 * bedroom + .263 * sleepy + .34 * peak(t, wait, nothing, d.phase(d.end))
    boy.mood.smile = .23 + .517 * peak(t, same, teeth + .12, woman) + .31 * peak(t, guilty, hello, himself)
    boy.mood.jaw = .277 * peak(t, see, teeth + .05, child)
    boy.mood.wind = .846 * gust
    crow(boy, ramp(t, hear - .16, hear + 1.32))

    const glanceAtJane = peak(t, draw, asleep - .26, asleep + .74)
      + hold(t, lie, shame, correct, judge) + peak(t, study, newOne, admit)
    const atSewing = 1 - ease(t, hear, hear + .34)
    const light = peak(t, floor - .6, coal - .56, mend)
    const toWindow = hold(t, hear, hear + .34, open + .72, dropped)
    const shrinkToFit = ease(t, woman, shrink + .6) + .52 * hold(t, reply, small, free, john)
    const catchBreath = peak(t, within - .29, within, within + .231) + peak(t, within + .214, within + .46, free)
    sit(w, 3.35, -.75, -1.51, 1)
    w.watch(vec(2.99, .55, -.709), atSewing - light - glanceAtJane)
    w.watch(fire, light)
    w.watch(j, glanceAtJane)
    w.watch(bay, toWindow)
    w.watch(boy, (1 - atSewing) * (1 - toWindow) * (1 - glanceAtJane))
    w.mood.bend = .125 + .18 * atSewing + .263 * shrinkToFit - .174 * ease(t, which, girl)
      + .032 * catchBreath + .068 * ease(t, wait, nothing)
    w.mood.twist = -.247 * light + .466 * toWindow + .27 * peak(t, dress, small, free)
    w.mood.lean = -.118 * shrinkToFit
    w.mood.nod = .245 * peak(t, land - .16, land + .24, see) + .054 * peak(t, see, teeth, child)
      + .136 * peak(t, glance, lie + .217, shame) + .18 * peak(t, newOne, admit + .3, which)
    w.mood.shake = -.146 * peak(t, missing, gasp, michael) + .126 * peak(t, shame, correct, judge)
    w.mood.lids = .61 * peak(t, coal, mend, alone) + .47 * peak(t, shrink, guilty, hello)
      + .37 * catchBreath + .47 * peak(t, wait, nothing, d.phase(d.end))
    w.mood.brow = .61 * peak(t, hear, hear + .37, land) + .39 * peak(t, see, teeth, shrink)
      + .38 * peak(t, girl, wait, nothing)
    w.mood.smile = .216 * glanceAtJane + .227 * peak(t, same, teeth, shrink) + .067 * ease(t, correct, wait)
    w.mood.grief = .255 * shrinkToFit + .24 * peak(t, lie, shame, correct)
    w.mood.pupil = 2.55 + .71 * ease(t, hear, open) - .19 * ease(t, same, guilty)
    w.mood.tears = .317 * ease(t, teeth, guilty) + .18 * peak(t, lie, shame, study)
    w.mood.wind = .28 * gust
  })
  d.contact((_, t) => {
    rug(w, 1)
    const pull = .48 * (1 - ease(t, start, first)) + .88 * peak(t, first, draw, asleep)
      + .69 * peak(t, asleep, floor, coal) + .62 * peak(t, coal, mend, alone)
      + .87 * hold(t, working - .44, hear, teeth, child)
    const count = ease(t, first, draw) + ease(t, asleep, floor) + ease(t, coal, mend) + ease(t, alone, working)
    darn(w, pull, count, firmer(t), lap(t), 0, 0)
    const fist = hold(t, shrink, guilty, within, free)
    const collar = w.at('neck', -.052, -.098 - .077 * fist, .137)
    w.hand('right', collar, hold(t, woman, shrink, free, john), .26 + .62 * fist, .184 + .58 * fist)
    w.hand('right', w.at('chest', -.061, .118, .297), peak(t, shame, correct, judge), .68, .039)
    boy.hand('right', boy.at('head', -.163, .08, .056), peak(t, guilty, hello + .26, himself - 1), .109)
    boy.hand('right', boy.at('collarL', .047, 0, .068), peak(t, hello + .93, himself, dress), .46, .105)
    boy.hand('left', boy.local(.277, 1.171, .46), peak(t, john, missing, gasp), .57, .033)
    boy.hand('right', boy.local(-.146, 1.33, .314), peak(t, study, newOne, admit), .62, .048)
    for (const k of [-1, 1]) {
      const palms = peak(t, admit, which + .28 * k, girl) + peak(t, wait, nothing, d.phase(d.end))
      boy.hand(k > 0 ? 'left' : 'right', boy.local(k * .352, 1.173, .229), palms, .16, .12, vec(0, 1, 0))
    }
    belt()
  })
}

export function lamp(d: Direction, n: Nursery) {
  d.cue(d.start, 'Wendy keeps the child’s height by remaining on the rug. The boy is waiting for his week.')
  const w = d.actor('wendyGrown', 3.35, -.75), boy = d.actor('peter', 2.115, -.302)
  inBed(d, n)
  weddingBand(d, w)
  follow(d, w, boy)
  const word = words(d), darn = workbasket(d), dust = unusedDust(d, boy), belt = dagger(d, boy)
  d.s.view(1.993, 1.516, 2.856, -.532, .967)
  n.fire(.84)
  const hesitate = word(128, 'faltering', 'Her finger finds the stitch but cannot quite push the needle on.')
  const expect = word(128, 'fly away', 'Her eyes, then his, travel to the open window.')
  const sure = word(129, 'Of course', 'Peter expects her to spring up. His own heels very nearly do.')
  const stern = word(129, 'sternly', 'A finger of admonition, meant for the girl he has just left.')
  const clean = word(129, 'spring cleaning', 'Survey her tools as if ready for the trip.')
  const useless = word(130, 'useless', 'Wendy starts to put the work down. She has been keeping count.')
  const years = word(130, 'many spring', 'Press it flat so that the steel will not fall out.')
  const cannot = word(131, 'can’t come', 'Release the work at her left hip. Both hands are empty now.')
  const forgot = word(131, 'forgotten', 'She tries the old turn of the wrist. It comes no higher than the knee.')
  const teach = word(132, 'teach', 'Bring a very little dust to the lips, not at all worried yet.')
  const stop = word(133, 'don’t waste', 'Wendy’s bare hand checks the wrist before the breath can scatter it.')
  const powder = word(133, 'fairy dust', 'Close the dusty fingers over what remains. He watches her stand.')
  const tall = word(134, 'risen', 'Wendy’s shoulders clear his head and keep rising. She is tall in the dark.')
  const fear = word(134, 'fear', 'The boy takes a short step back, searching up the length of her.')
  const small = word(134, 'shrinking', 'Draw the elbows under the chin.')
  const light = word(135, 'light', 'Look at the gas cock, then back to the boy.')
  const see = word(135, 'see for yourself', 'An offer, palm turned up without a demand.')
  const afraid = word(136, 'afraid', 'For the first time the answer costs him an effort.')
  const dont = word(136, 'Don’t', 'He looks away and shields the eyes before there is anything to see.')
  const hands = word(137, 'hands', 'Wendy raises the right hand, then the left. He holds still for her.')
  const hair = word(137, 'hair', 'Two small combing strokes over the temples, each with the grain of the curl.')
  const lost = word(137, 'not a little girl', 'He inclines his head into the second hand. No embrace yet.')
  const heart = word(137, 'heart-broken', 'She smooths the last refractory tuft outwards.')
  const smile = word(137, 'smiling', 'One last instant of being allowed to touch him.')
  const wet = word(137, 'wet-eyed', 'Hands part. The left lingers, the right goes to the tap.')
  const lightUp = word(138, 'turned up', 'Thumb and forefinger twist the real cock through a quarter turn.')
  const saw = word(138, 'Peter saw', 'The pupils contract. Much too late to turn the gas down again.')
  const cry = word(138, 'cry of pain', 'He loses his breath with the cry. Wendy turns away from the fixture.')
  const stoop = word(138, 'stooped', 'Bend at the waist, hands open underneath his arms.')
  const lift = word(138, 'lift him', 'Find his sleeves but not his weight.')
  const back = word(138, 'drew back', 'One violent step leaves her hands astoundingly empty.')
  const rise = (t: number) => ease(t, powder + .219, tall + .03)
  const power = (t: number) => ease(t, lightUp, lightUp + .48)
  d.block((p, t) => {
    const down = 1 - rise(t), flinch = peak(t, tall, fear + .54, small + .75)
    const turn = hold(t, wet - .34, lightUp, saw, cry + .67)
    const crouch = hold(t, cry + .39, stoop + .31, back, d.phase(d.end))
    const head = hold(t, dont, hands, smile, wet)
    const paper = hold(t, useless, years, cannot, forgot)
    const trip = peak(t, hesitate, expect, sure)
    const offer = hold(t, forgot, teach, stop, tall)
    const glare = ease(t, lightUp + .16, saw + .47)
    n.gas(power(t))
    d.s.exposure = .97 - .047 * power(t) + .048 * glare
    if (p < 134.2) sit(w, 3.35, -.75, -1.51, down)
    else w.route(p,
      [134.2, 3.35, -.75, -1.51], [135.29, 3.41, -.662, -1.77],
      [136.716, 3.224, -.558, -1.665], [137.13, 3.038, -.511, -1.546],
      [137.787, 3.038, -.511, -1.546], [138.025, 3.565, -.551, -3.374],
      [138.192, 3.565, -.551, -3.374], [138.54, 3.171, -.55, -1.48],
      [138.716, 3.116, -.52, -1.479])
    const glance = peak(t, small, light, see) + turn
    w.watch(boy, 1 - glance - paper - trip - offer)
    w.watch(n.tap, glance)
    w.watch(vec(3.16, .096, -.308), paper)
    w.watch(bay, trip)
    w.watch(vec(2.815, .938, -.79), offer)
    w.mood.bend = .216 * down + .62 * paper + .191 * head + .744 * crouch
      + .149 * ease(t, back, d.phase(d.end))
    w.mood.twist = -.46 * trip + .49 * paper + .13 * turn
    w.mood.lean = .191 * paper - .062 * turn + .054 * peak(t, hair, lost, smile)
    w.mood.nod = .087 * peak(t, hesitate, expect, sure) - .118 * peak(t, fear, small, light)
    w.mood.smile = .076 + .146 * peak(t, cannot, forgot, teach) + .46 * hold(t, heart, smile, saw, cry)
    w.mood.grief = .27 * down + .16 * head + .43 * ease(t, saw, cry)
    w.mood.brow = .214 * down + .187 * head + .43 * ease(t, stoop, back)
    w.mood.tears = .317 + .594 * ease(t, lost, wet)
    w.mood.pupil = 3.061 - 1.387 * glare
    w.mood.lids = .377 * peak(t, lost, heart, smile) + .74 * peak(t, wet, lightUp, saw)
    w.mood.tilt = -.143 * head + .07 * crouch
    boy.route(p, [128, 2.115, -.302, 1.869], [129, 2.205, -.36, 1.765],
      [130.86, 2.354, -.401, 1.947], [132.173, 2.633, -.61, 1.805],
      [134.194, 2.633, -.61, 1.805], [134.632, 2.396, -.437, 1.772],
      [136.388, 2.499, -.473, 1.633], [137.12, 2.552, -.505, 1.537],
      [d.at(138, 'drew back'), 2.552, -.505, 1.537], [139, 1.747, .052, 2.034])
    const flight = peak(t, expect + .36, sure + .316, stern)
    const tools = peak(t, stern, clean + .5, years)
    const cover = hold(t, afraid, dont + .35, hands - .31, hair)
    const refusal = ease(t, back, d.phase(d.end))
    boy.watch(bay, flight)
    boy.watch(vec(3.04, .364, -.601), tools)
    boy.watch(w, 1 - tools - flight - cover)
    boy.pose('brace', .34 * flinch + .56 * refusal)
    boy.pose('crouch', .377 * peak(t, fear, small, light + .77))
    boy.mood.bend = -.09 * flinch + .071 * head - .14 * refusal
    boy.mood.shake = .16 * cover - .129 * peak(t, lightUp, saw + .071, cry)
    boy.mood.nod = -.178 * flinch + .13 * head - .106 * glare
    boy.mood.brow = -.35 * peak(t, sure, stern, clean) + .58 * flinch + .47 * ease(t, saw, cry)
    boy.mood.smile = .28 * down + .112 * flight - .15 * glare
    boy.mood.grief = .18 * rise(t) + .245 * cover + .59 * ease(t, saw, cry)
    boy.mood.lids = .419 * cover + .343 * peak(t, hair, lost, smile)
      + peak(t, lightUp + .45, saw + .05, saw + .34)
    boy.mood.jaw = .23 * flinch + .71 * peak(t, saw, cry, stoop)
    boy.mood.pupil = 2.846 + .38 * rise(t) - 1.89 * glare
    boy.mood.tears = .17 * cover + .655 * ease(t, saw, back)
  })
  d.contact((_, t) => {
    rug(w, 1 - rise(t))
    const drop = ease(t, useless, years + .42), release = ease(t, cannot, cannot + .53)
    darn(w, 0, 4, 1, 1, drop, release)
    w.hand('right', w.local(-.041, .829, .286), peak(t, d.phase(d.start), hesitate, expect), .53, .096)
    w.hand('right', w.local(-.16, .775, .432), peak(t, cannot, forgot, teach), .14)
    boy.hand('right', boy.at('chest', -.161, .172, .342), peak(t, sure, stern, clean), .78, .029)
    const offer = hold(t, forgot + .136, teach, powder, tall)
    const lower = ease(t, teach + .54, stop)
    const close = ease(t, stop, powder)
    boy.hand('left', boy.local(.115, 1.458 - .176 * lower, .229 + .146 * lower),
      offer, .22 + .714 * close, .17 + .743 * close, vec(0, 1, 0))
    dust(offer * (1 - close))
    w.hand('right', boy.at('handL').add(vec(.017, -.006, -.015)),
      hold(t, teach + .41, stop, powder, tall - .213), .47, .29)
    w.hand('left', w.local(.148, 1.172, .364), peak(t, light, see, afraid), .096, .046, vec(0, 1, 0))
    boy.hand('right', boy.at('head', -.043, .055, .149),
      hold(t, afraid, dont, dont + .64, hands), .16, .078)
    const q = boy.part('head').getWorldQuaternion(new Quaternion())
    for (const k of [-1, 1]) {
      const side = k > 0 ? 'left' : 'right'
      const lag = k > 0 ? .36 : 0
      const touch = hold(t, hands - .44, hair, smile + .092, wet - .235)
      const comb = ease(t - lag, hair, lost) - .476 * ease(t - lag, lost, heart)
        + .39 * ease(t - lag, heart, smile)
      const curl = vec(-k * (.059 + .032 * comb), .117 - .08 * comb, -.018 - .091 * comb)
      const palm = vec(k * (.21 + comb), -.93 + .62 * comb, -.057)
      w.hand(side, eyes(boy).add(curl.applyQuaternion(q)), touch, .21, .089, palm.applyQuaternion(q))
      const support = boy.at(k > 0 ? 'armR' : 'armL').add(vec(0, -.042, .026 * k))
      support.lerp(vec(2.589, .936, -.519 + .16 * k), ease(t, lift, back))
      w.hand(side, support, hold(t, cry + .43, lift, back + .217, d.phase(d.end) + .067),
        .198, .115, vec(0, .63, -k))
    }
    w.hand('right', point(n.tap), hold(t, wet - .23, lightUp, lightUp + .54, saw + .19), .68, .45,
      vec(.68, -.22 + .73 * power(t), -.31))
    belt()
  })
}
