import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { focus, seat } from '../firsts/room'
import { glide } from '../lessons/room'
import { above, down, pendant, pi, settle, sustain, touch, type Room } from './room'

// The two sides of the window are kept distinct throughout. This time
// Peter will pass the house as if he had no intention of coming in.
const girl = [-.329, -4.184, 2.75] as const
const mother = [.195, -4.027, -2.89] as const
const boy = [.163, .343, -5.317, -.192, .11, -.103] as const

function bay(d: Direction) {
  const wendy = d.actor('wendyIsland', ...girl), mary = d.actor('maryWaiting', ...mother)
  const peter = d.actor('peter', boy[0], boy[2], boy[3])
  pendant(d, wendy)
  return { wendy, mary, peter }
}

export function offer(d: Direction, n: Room) {
  const pass = d.cue(17, 'He means to pass the window entirely. Wendy is making her way back from the others.')
  const almost = d.word(17, 'not exactly', 'By a singular accident he has drifted a little closer to the house.')
  const brush = d.word(17, 'brushed against it', 'A few fingertips travel across the cold glass. Wendy turns at once.')
  const latch = d.word(17, 'open it', 'A small lift on the air gets her hand to the lever.')
  const call = d.word(17, 'call to him', 'The leaves fly out past her hand. He checks outside the right-hand one.')
  const did = d.word(17, 'That is what', 'Wait there in the middle until she calls.')
  const hullo = d.cue(18, 'Arrive and go in the same breath.')
  const goodbye = d.word(18, 'good-bye', 'One foot has turned for home again.')
  const away = d.cue(19, 'She has both hands on the sill now.')
  const yes = d.cue(20, 'The briefest of answers, already leaning out of the light.')
  const fear = d.cue(21, 'Her hand moves from the wood to the old button.')
  const parents = d.word(21, 'my parents', 'Indicate the room behind her.')
  const subject = d.word(21, 'sweet subject', 'Look up from under her lashes. Peter looks past her to see what she means.')
  const first = d.cue(22, 'No, quite without malice.')
  const me = d.cue(23, 'Then she has to point to herself.')
  const second = d.cue(24, 'The second refusal finds her looking directly at him.')
  const come = d.cue(25, 'Mother has been watching this from the chair. Leave it to cross behind Wendy.')
  const eye = d.word(25, 'sharp eye', 'A hand on her shoulder before welcoming his return.')
  const six = d.word(25, 'adopted', 'Indicate the staircase where the others came up.')
  const offer = d.word(25, 'adopt him', 'Extend the invitation with a palm held out flat, without a grasp.')
  const school = d.cue(26, 'The first condition occurs to him. Tuck the chin down.')
  const crafty = d.word(26, 'craftily', 'Count it off on a finger.')
  const assent = d.cue(27, 'Mary gives an unhesitating nod.')
  const office = d.cue(28, 'A second condition, a second finger.')
  const suppose = d.cue(29, 'She pauses to consider, then nods again, not quite so far.')
  const man = d.cue(30, 'He sees the consequence. The hand rises towards his chin.')
  const soon = d.cue(31, 'Wendy smiles before her mother can answer.')
  const loud = d.cue(32, 'A vehement recoil. The school and everything after it must go.')
  const solemn = d.word(32, 'solemn things', 'Push them down, as if he were closing a book on them.')
  const wake = d.word(32, 'wake up', 'Both hands investigate the imaginary event.')
  const beard = d.word(32, 'beard', 'One sharp tug on the absent beard.')
  const comfort = d.cue(33, 'Wendy draws its imaginary point down towards the sill, smiling.')
  const love = d.word(33, 'love you', 'He is drawn back almost into reach.')
  const open = d.word(33, 'stretched out', 'Mary leaves Wendy’s shoulder. Both hands cross the line of the window.')
  const repulse = d.word(33, 'repulsed', 'At contact his palms turn hers out and away.')
  const back = d.cue(34, 'His own elbows spring straight as he rises away, hers are left bent.')
  const catchMe = d.word(34, 'catch me', 'She puts one of those hands back where it belongs.')
  const last = d.word(34, 'make me a man', 'Leave them all three facing one another.')

  const { mary, wendy, peter } = bay(d)
  const seated = point(n.chair)
  d.s.view(-1.271, .312, -.45, -3.412, 1.197)
  focus(d, 'Wendy', false, () => above(wendy))
  focus(d, 'An offer to Peter', true, p => above(p < school ? mary : peter))
  d.block(p => {
    const lift = hold(p, brush, latch, latch + .031, call)
    const release = ease(p, latch, latch + .031)
    const wind = ease(p, latch + .031, call)
    n.window(wind, 0, 1 - release)
    n.curtains(0, .8 * peak(p, latch, call, hullo) + .06 * wind)
    wendy.route(p, [pass, -.993, -1.12, -.41], [almost, -.824, -2.48, -2.58],
      [brush, -.706, -2.99, 2.74], [latch, -.123, -4.235, pi],
      [call, -.139, -4.229, pi], [hullo, -.17, -4.174, 2.78],
      [come, -.172, -4.189, 2.96], [eye, ...girl])
    wendy.pivot.position.y += .148 * lift
    wendy.fly(.27 * lift, .08)
    wendy.watch(n.latch, peak(p, brush, latch, call))
    wendy.watch(peter, hold(p, almost, brush, brush + .035, latch) + hold(p, latch, call, second, eye) +
      ease(p, six, offer))
    wendy.watch(mary, peak(p, second, eye, six))
    wendy.mood.bend = .278 * peak(p, call, away, fear) + .154 * peak(p, comfort, love, repulse)
    wendy.mood.brow = .32 * peak(p, goodbye, away, yes) + .48 * peak(p, fear, subject, first)
    wendy.mood.grief = .51 * peak(p, first, second, six)
    wendy.mood.tilt = -.118 * peak(p, fear, parents, me) + .156 * peak(p, beard, comfort, open)
    wendy.mood.smile = .32 * peak(p, brush, hullo, away) + .37 * peak(p, parents, subject, first) +
      .37 * peak(p, man, soon, loud) + .48 * peak(p, beard, love, open)
    wendy.mood.nod = .17 * peak(p, parents, subject, first)
    mary.route(p, [pass, seated.x, seated.z, -.55, seat(mary, seated.y)],
      [second, seated.x, seated.z, -.55, seat(mary, seated.y)],
      [come, 2.138, -1.447, -1.209], [mix(come, eye, .44), 1.26, -2.125, -2.47],
      [eye, ...mother], [offer, ...mother], [comfort, .24, -4.114, pi],
      [open, .254, -4.214, pi], [back, .254, -4.214, pi], [last, ...mother])
    mary.pose('sit', 1 - ease(p, second, come))
    mary.watch(wendy, 1 - ease(p, eye, six))
    mary.watch(peter, ease(p, eye, six))
    mary.mood.smile = .18 + .32 * peak(p, eye, offer, man) + .13 * peak(p, man, soon, loud)
    mary.mood.brow = -.13 * peak(p, brush, call, eye) + .24 * peak(p, school, crafty, assent)
    mary.mood.nod = .139 * peak(p, assent, assent + .58, office) + .092 * peak(p, suppose, suppose + .66, man)
    mary.mood.tilt = .083 * peak(p, office, suppose, man) + .13 * peak(p, loud, wake, beard)
    mary.mood.bend = .21 * peak(p, six, offer, crafty) + .363 * peak(p, love, repulse, catchMe)
    mary.mood.grief = .18 * peak(p, repulse, back, last)
    glide(d, peter, p, [pass, -3.33, .239, -6.189, 1.324, .39, -.041],
      [almost, -1.49, .332, -4.977, 1.469, .258, .08],
      [brush, -.343, .358, -4.851, 1.341, .096, .05],
      [latch, .975, .271, -5.946, 1.834, .19, -.227],
      [call, .578, .235, -5.931, -.687, .042, -.16],
      [did, .031, .226, -5.347, -.13, .191, -.08],
      [hullo, .053, .327, -5.189, -.139, .153, .093],
      [goodbye, .183, .363, -5.346, .537, .179, .185],
      [yes, .393, .512, -5.61, 1.341, .287, .09],
      [parents, .27, .387, -5.397, -.07, .107, -.076],
      [subject, .176, .338, -5.102, .219, .142, -.11],
      [me, .095, .19, -5.06, -.358, .059, -.041],
      [eye, .193, .451, -5.389, .098, .117, .023],
      [school, .272, .366, -5.21, -.064, .217, .062],
      [office, .215, .416, -5.061, -.083, .174, .114],
      [man, .28, .531, -5.201, -.097, .131, .089],
      [loud, .58, .621, -5.496, -.298, -.059, .12],
      [wake, .388, .392, -5.288, -.131, .11, .09],
      [beard, .114, .267, -5.174, -.319, .147, -.127],
      [love, .041, .253, -4.919, -.416, .092, -.039],
      [open, .164, .324, -4.91, .074, .085, .038],
      [repulse, .229, .384, -4.888, .021, .146, -.062],
      [back, .241, .467, -5.026, .044, .035, -.116],
      [catchMe, .294, .589, -5.529, .017, -.049, -.18],
      [last, ...boy])
    peter.fly(.26 + .48 * peak(p, back, catchMe, last), .087)
    peter.watch(wendy, hold(p, almost, brush, me, come) + peak(p, beard, comfort, open))
    peter.watch(mary, hold(p, come, eye, wake, comfort) + ease(p, love, open))
    peter.mood.smile = .411 * peak(p, latch, hullo, away) + .16 * peak(p, yes, subject, come) +
      .19 * peak(p, offer, crafty, office) - .27 * hold(p, soon, loud, catchMe, last)
    peter.mood.shake = -.18 * peak(p, subject, first, me) - .225 * peak(p, me, second, come)
    peter.mood.nod = .126 * peak(p, offer, school, crafty) + .16 * peak(p, loud, wake, beard)
    peter.mood.brow = -.213 * peak(p, school, crafty, assent) + .48 * peak(p, wake, beard, comfort)
    peter.mood.flush = .361 * hold(p, soon, loud, back, last)
  })
  d.contact(p => {
    const across = d.u(p, almost, latch)
    touch(peter, 'R', vec(-.831 + 1.117 * across, 1.449, -4.621), peak(p, almost, brush, latch))
    wendy.hand('right', point(n.latch), hold(p, brush, latch, latch + .031, latch + .052), .92)
    const near = peak(p, call, away, fear)
    wendy.hand('left', vec(-.314, .751, -4.415), near, .23, .11, down())
    wendy.hand('right', vec(-.039, .751, -4.412), near, .28, .116, down())
    wendy.hand('right', wendy.at('neck', 0, -.174, .139), peak(p, yes, fear, parents) + peak(p, first, me, second), .71)
    wendy.hand('left', wendy.local(.451, 1.227, -.073), peak(p, fear, parents, subject), .18)
    peter.hand('left', peter.local(.356, 1.412, .251), peak(p, hullo, goodbye, away), .11)
    const grip = hold(p, come, eye, love, open) + ease(p, back, last)
    mary.hand('left', wendy.at('armR', -.035, .051, 0), grip, .36)
    mary.hand('right', mary.local(-.311, 1.171, .449), peak(p, six, offer, school), .12, .06, vec(0, 1, 0))
    const count = hold(p, offer, school, suppose, man)
    const palm = peter.hand('left', peter.local(.122, 1.231, .274), count, .21, .08, vec(0, 1, 0))
    touch(peter, 'R', palm.add(vec(.029 * peak(p, assent, office, suppose), .008, 0)), count, .72)
    const tug = peak(p, wake, beard, comfort)
    peter.hand('right', peter.at('lips', .013, -.067 - .043 * tug, .018),
      peak(p, suppose, man, loud) + hold(p, solemn, wake, beard, comfort), .29 + .65 * tug)
    peter.hand('left', peter.at('lips', .072, -.043, .004), peak(p, solemn, wake, beard), .41)
    wendy.hand('right', wendy.local(-.114, 1.437 - .218 * d.u(p, comfort, open), .38), peak(p, comfort, love, open), .53)
    // Facing one another, each right palm meets the *other's left*.
    for (const k of [-1, 1]) {
      const push = d.u(p, repulse, back)
      const place = vec(.23 + k * .188, 1.34 - .051 * push, -4.744 + .107 * push)
      const hand = mary.hand(k < 0 ? 'left' : 'right', place, sustain(d, p, love, open, back, catchMe), .21, .08)
      peter.hand(k < 0 ? 'right' : 'left', hand.add(vec(0, 0, -.023)),
        sustain(d, p, open, repulse, back, catchMe), .11, .04, vec(0, 0, 1))
    }
  })
}

export function promiseSpring(d: Direction, n: Room) {
  const live = d.cue(35, 'Mary asks him a practical question before he can go.')
  const house = d.cue(36, 'Indicate the size of the little house and then its unlikely altitude.')
  const tops = d.word(36, 'tree tops', 'Peter lifts above the sill; Wendy is almost lifted with him.')
  const lovely = d.cue(37, 'The word escapes her.')
  const tighten = d.word(37, 'tightened her grip', 'Fingers close on Wendy’s shoulder; her heels come down.')
  const dead = d.cue(38, 'Mary asks it from a distance of twenty years.')
  const know = d.cue(39, 'Wendy has to tell her mother how things are done.')
  const laugh = d.word(39, 'baby laughs', 'Cup the first laugh in two palms.')
  const born = d.word(39, 'new fairy is born', 'Open them, look up after it.')
  const nests = d.word(39, 'nests', 'Weave the fingers together again for a nest.')
  const mauve = d.word(39, 'mauve', 'Indicate the young gentlemen on one side.')
  const white = d.word(39, 'white ones', 'The young ladies on the other.')
  const blue = d.word(39, 'blue ones', 'She cannot quite decide on a direction for the rest.')
  const fun = d.cue(40, 'Peter tries a little swoop to see if she will follow.')
  const lonely = d.cue(41, 'She turns the question to the fire behind them.')
  const friend = d.cue(42, 'The answer seems obvious to him.')
  const small = d.cue(43, 'Wendy measures a twentieth part of an embrace between her palms.')
  const anger = d.cue(44, 'A little light has been listening. It flashes round the corner and back.')
  const matter = d.cue(45, 'Both shoulders go up.')
  const matters = d.cue(46, 'She shakes her head. They come down again.')
  const come = d.cue(47, 'Offer a hand as naturally as he did the first time.')
  const may = d.cue(48, 'Wendy turns in her mother’s grasp.')
  const keep = d.cue(49, 'No. Both arms draw her against the skirt.')
  const need = d.cue(50, 'Wendy’s free hand points to the solitary figure.')
  const you = d.cue(51, 'Smooth the girl’s hair; she is somebody’s child too.')
  const right = d.cue(52, 'A small curtsy of the chin, exaggerated politeness.')
  const twitch = d.word(52, 'mouth twitch', 'For an instant the old distress shows in one corner of his mouth.')
  const bargain = d.word(52, 'handsome offer', 'Mary has seen it. Offer the same empty palm without reaching for him.')
  const week = d.word(52, 'a week', 'Show the short allowance of time with her thumb.')
  const permanent = d.word(52, 'permanent arrangement', 'Wendy cannot make the two hands meet.')
  const long = d.word(52, 'long in coming', 'Her gaze falls upon the button.')
  const gay = d.word(52, 'quite gay again', 'His delighted turn almost takes him away.')
  const time = d.word(52, 'no sense of time', 'He counts one summer on the fingers of one hand.')
  const worth = d.word(52, 'halfpenny-worth', 'And throws the rest over his shoulder.')
  const last = d.word(52, 'last words', 'Wendy checks him with an extended hand.')
  const forget = d.cue(53, 'A question which has to be asked now, almost in a whisper.')
  const promise = d.cue(54, 'Let his hand come down into hers, carelessly certain.')
  const sworn = d.word(54, 'promised', 'One squeeze. Leave the hand behind.')
  const fly = d.word(54, 'flew away', 'In the act of turning to go, bank towards Mary.')
  const kiss = d.word(54, 'kiss with him', 'Her right-hand corner just touches the little temple as he passes.')
  const only = d.word(54, 'no one else', 'Let the contact go without a look back.')
  const easily = d.word(54, 'quite easily', 'The little light goes after him.')
  const enough = d.word(54, 'satisfied', 'The corner that was withered is the last to move.')

  const { mary, wendy, peter } = bay(d)
  const tink = d.actor('tink', -1.51, -5.614)
  d.s.view(.924, -1.064, -.086, -4.34, 1.346)
  focus(d, 'Wendy and her mother', false, p => above(p >= anger && p < matter ? tink : wendy))
  focus(d, 'A week every year', true, p => above(p >= fly ? mary : peter))
  d.block((p, t) => {
    const drift = .034 * Math.sin((t - d.phase(live)) * 1.29)
    const aloft = peak(p, house, tops, tighten)
    const grip = ease(p, lovely, tighten), close = hold(p, come, keep, week, permanent)
    const request = hold(p, come, may, keep, need)
    const peck = hold(p, fly, kiss, kiss + .038, only)
    const longing = peak(p, tops, lovely, tighten)
    n.curtains(0, .092 + .34 * peak(p, fly, only, easily))
    wendy.place(girl[0] + .038 * grip + .166 * close, girl[1] + .081 * close,
      girl[2] - .89 * request - .378 * peak(p, need, you, right), .059 * longing)
    wendy.mood.bend = .183 * longing + .212 * peak(p, matters, come, may) + .362 * peak(p, forget, promise, fly)
    wendy.mood.brow = .31 * peak(p, dead, know, laugh) + .43 * request + .26 * peak(p, long, forget, promise)
    wendy.mood.smile = .17 + .37 * aloft + .32 * peak(p, laugh, born, blue) + .16 * peak(p, twitch, week, long)
    wendy.mood.tilt = .146 * peak(p, house, lovely, tighten) - .174 * peak(p, white, blue, fun)
    wendy.mood.grief = .27 * peak(p, fun, lonely, friend) + .27 * close + .36 * ease(p, gay, forget)
    wendy.mood.tears = .43 * ease(p, last, enough)
    wendy.mood.shake = -.125 * peak(p, matter, matters, come)
    wendy.watch(peter, 1 - grip + hold(p, blue, fun, come, may) + ease(p, week, gay))
    wendy.watch(mary, peak(p, tighten, dead, born) + peak(p, come, may, keep) + peak(p, need, you, right))
    wendy.watch(vec(.33, 2.43, -5.51), peak(p, laugh, born, nests))
    wendy.watch(vec(.334, .94, -4.187), peak(p, permanent, long, gay))
    mary.place(mother[0] + .092 * peck, mother[1] - .209 * peck, mother[2] - .16 * close - .046 * peck)
    mary.watch(peter, 1 - ease(p, lovely, tighten) + ease(p, you, twitch))
    mary.watch(wendy, hold(p, lovely, tighten, you, twitch))
    mary.mood.bend = .226 * close + .59 * peck
    mary.mood.tilt = .13 * peak(p, may, you, right) + .132 * peck
    mary.mood.brow = -.18 * peak(p, come, keep, need) + .29 * peak(p, right, twitch, bargain)
    mary.mood.smile = .134 + .245 * peak(p, know, white, fun) + .287 * peak(p, need, you, twitch) + .45 * ease(p, only, enough)
    mary.mood.lids = peck
    mary.mood.tears = .29 * ease(p, forget, kiss)
    glide(d, peter, p, [live, ...boy], [tops, .397, 1.117, -5.534, -.64, -.093, .31],
      [tighten, .237, .416, -5.398, -.44, .03, .12],
      [born, -.064, .529, -5.072, -.139, .119, -.174],
      [mauve, -.346, .331, -5.539, .314, .079, -.19],
      [blue, .19, .748, -5.716, -.52, .294, .315],
      [fun, -.38, .172, -5.017, .232, .199, -.194],
      [small, -.266, .237, -5.101, .064, .086, .013],
      [anger, -.274, .36, -5.179, -.845, .137, -.093],
      [come, -.233, .219, -4.858, -.149, .111, .025],
      [may, -.221, .251, -4.888, -.079, .126, -.038],
      [you, -.063, .321, -5.248, .119, .054, .087],
      [twitch, .128, .255, -5.172, -.166, .108, -.031],
      [week, .215, .491, -5.043, .124, .114, .063],
      [long, .204, .599, -5.421, -.484, .123, .132],
      [gay, -.106, .957, -5.797, -1.852, .46, .58],
      [time, -.413, .542, -5.287, .117, .247, -.184],
      [worth, .186, .574, -5.403, .61, .327, -.192],
      [forget, -.372, .314, -4.967, .061, .112, .092],
      [promise, -.355, .184, -4.876, .224, .08, .024],
      [sworn, -.281, .222, -4.891, .616, .076, .055],
      [fly, -.158, .308, -4.939, 1.343, .268, .26],
      [kiss, .101, .241, -4.931, 1.247, .187, .221],
      [only, .47, .599, -5.404, 2.217, .301, .17],
      [easily, .609, 1.021, -6.773, 2.993, .85, -.167],
      [enough, 2.17, 2.554, -15.789, 2.798, 1.057, -.29])
    peter.pivot.position.y += drift * hold(p, tighten, dead, need, right)
    peter.fly(.26 + .49 * aloft + .44 * peak(p, long, gay, time) + .64 * ease(p, kiss, easily), .137)
    peter.mood.smile = .114 + .38 * peak(p, live, tops, tighten) + .41 * peak(p, blue, fun, lonely) -
      .301 * peak(p, right, twitch, bargain) + .487 * ease(p, bargain, gay)
    peter.mood.grief = .231 * peak(p, matter, come, may) + .43 * peak(p, keep, twitch, week)
    peter.mood.nod = .15 * peak(p, you, right, twitch) + .25 * peak(p, promise, sworn, fly)
    peter.mood.lids = .64 * peak(p, right, twitch, bargain) + .42 * peck
    peter.watch(wendy, sustain(d, p, live, tops, small, anger) + hold(p, matters, come, may, you) +
      hold(p, worth, last, sworn, fly))
    peter.watch(mary, peak(p, you, twitch, permanent))
    peter.watch(tink, peak(p, small, anger, matters))
    const reply = peak(p, small, anger, matter)
    const flight = ease(p, only, enough)
    tink.place(-1.516 + .912 * reply + flight * 2.76, -5.911 + .931 * reply - flight * 6.91,
      1.28 + flight * 1.56, 1.642 - .314 * reply + 1.55 * flight)
    tink.fly(1, .287)
    tink.mood.glow = .46 + 1.19 * reply
    tink.watch(wendy, reply)
  })
  d.contact(p => {
    const grip = hold(p, lovely, tighten, you, twitch)
    const peck = hold(p, fly, kiss, kiss + .038, only)
    // The old secret is in the RIGHT corner (I:2). He need only sail
    // past for it to touch his temple. Nothing is taken from Wendy.
    settle(peter, peter.at('eyeR', -.057, .011, -.026), mary.at('lips', -.024, .003, .008), peck)
    mary.hand('left', wendy.at('armR', -.036, .047, -.035), 1 - .78 * ease(p, sworn, fly), .27 + .35 * grip)
    mary.hand('right', wendy.at('head', -.078, .109, -.028), peak(p, keep, you, right), .21, .086, down())
    mary.hand('right', mary.local(-.21, 1.231, .491), peak(p, twitch, bargain, permanent), .13, .04, vec(0, 1, 0))
    mary.hand('right', mary.local(-.154, 1.354, .344), peak(p, bargain, week, permanent), .58, .074)
    const joy = d.u(p, house, tops)
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left'
      peter.hand(side, peter.local(.347 * k, 1.292 + .434 * joy, .194), peak(p, live, house, lovely), .116)
      const cradle = peak(p, know, laugh, born) + peak(p, born, nests, mauve)
      wendy.hand(side, wendy.local(k * .066, 1.274, .316), cradle, .39, .332, vec(0, 1, 0))
      wendy.hand(side, wendy.local(k * .082, 1.386, .318), peak(p, friend, small, anger), .23)
      peter.hand(side, peter.local(k * .36, 1.282, .217), peak(p, anger, matter, matters), .21)
    }
    wendy.hand('right', wendy.local(-.22, 1.697, .361), peak(p, laugh, born, nests), .124, .008)
    wendy.hand('right', wendy.local(-.451, 1.434, .237), peak(p, nests, mauve, white), .72, .04)
    wendy.hand('left', wendy.local(.447, 1.461, .195), peak(p, mauve, white, blue), .63, .04)
    wendy.hand('left', wendy.local(.189, 1.319, .245), peak(p, white, blue, fun), .136, .086)
    const reach = peak(p, matters, come, keep) + hold(p, last, promise, sworn, fly)
    const hand = wendy.hand('left', vec(-.421, 1.154, -4.579), reach, .37, .18)
    peter.hand('right', hand.add(vec(0, .018, -.021)), reach, .52, .32)
    wendy.hand('right', wendy.local(-.228, 1.416, .459), peak(p, keep, need, you), .52, .076)
    touch(peter, 'L', peter.at('lips', .023, .007, .012), peak(p, right, twitch, bargain))
    peter.hand('right', peter.local(-.16, 1.321, .262), peak(p, gay, time, worth), .82, .021)
    peter.hand('left', peter.local(.45, 1.58, -.07), peak(p, time, worth, last), .13, .02)
    wendy.hand('right', wendy.at('neck', .018, -.191, .119), peak(p, permanent, long, gay), .58)
    mary.hand('right', vec(.423, .748, -4.413), peck, .39)
    touch(mary, 'R', mary.at('lips', -.032, 0, .008), ease(p, easily, enough))
  })
}
