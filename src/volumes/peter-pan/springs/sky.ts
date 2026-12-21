import { ball, group, lit, spark } from '../../../world/workshop'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction, type Hand, type Performer } from '../direction'
import { crow, eyes, focus, follow, seat, weddingBand, words, type Nursery } from './company'
import { cuff, dagger, silver } from './fittings'

const { PI, sin } = Math
const jamb = vec(1.08, 1.245, -4.517)
const through = vec(-.295, 2.12, -6.53)

// The arc passes through its marks at speed. Clamp the slopes as well as
// the positions: a banking heel must clear the sill between marks too.
type Air = [at: number, x: number, y: number, z: number, yaw: number, pitch: number, bank: number]
function arc(a: Performer, ...keys: Air[]) {
  const slope = (x: number, y: number) => x * y <= 0 ? 0 : 2 * x * y / (x + y)
  return (t: number) => {
    let i = 0
    while (i < keys.length - 2 && t > keys[i + 1][0]) i++
    const before = keys[i - 1], b = keys[i], c = keys[i + 1], after = keys[i + 2]
    const u = ramp(t, b[0], c[0]), v = 1 - u, duration = c[0] - b[0]
    function axis(k: 1 | 2 | 3 | 5 | 6) {
      const reach = c[k] - b[k]
      const m = before ? slope(reach, (b[k] - before[k]) * duration / (b[0] - before[0])) : 0
      const n = after ? slope(reach, (after[k] - c[k]) * duration / (after[0] - c[0])) : 0
      return mix(b[k], c[k], u * u * (3 - 2 * u)) + u * v * (v * m - u * n)
    }
    a.place(axis(1), axis(3), turn(b[4], c[4], ease(u, 0, 1)), axis(2), axis(5), axis(6))
  }
}

function join(a: Performer, first: Hand, b: Performer, second: Hand, weight: number) {
  if (!weight) return
  const shoulder = (actor: Performer, hand: Hand) => actor.at(hand === 'left' ? 'armL' : 'armR')
  const touch = shoulder(a, first).lerp(shoulder(b, second), .5)
  touch.y -= .129
  const palm = a.hand(first, touch, weight, .49, .31, vec(0, 1, 0))
  b.hand(second, palm.add(vec(0, .018, 0)), weight, .61, .43, vec(0, -1, 0))
}

// On the far side of the city it is the last reflected point on each
// traveller that Wendy can see. No billboard takes the place of a flier
// in the nursery, and Peter stays the very same size in both flights.
function glint(d: Direction, a: Performer, gold: boolean) {
  const trace = group(d.s.live)
  trace.name = `${a.pivot.name} · as small as a star`
  const hue = gold ? 0xffdd94 : 0xbadfff
  ball(trace, lit(hue, 2.9), .112, .109, .11, 0, 0, 0)
  spark(trace, 0, 0, 0, hue, 1.32, .64)
  return (strength: number) => {
    trace.visible = strength > .001
    trace.position.copy(a.at('chest'))
    trace.scale.setScalar(Math.max(strength, .001))
  }
}

export function receding(d: Direction, n: Nursery) {
  d.cue(d.start, 'The right foot takes a moment to cross the threshold. They are already a company of two.')
  const w = d.actor('wendyGrown', .13, 5.946)
  const boy = d.actor('peter', -2.17, 1.19), j = d.actor('jane', -.08, .462)
  const word = words(d), start = d.phase(d.start), end = d.phase(d.end)
  const belt = dagger(d, boy), sun = glint(d, j, true), ice = glint(d, boy, false)
  weddingBand(d, w)
  follow(d, j, w)
  d.s.view(.523, 2.116, -.234, .109, 1.754)
  const returned = word(157, 'returned', 'Follow the dipping figure from left to right, hardly daring to enter.')
  const found = word(157, 'found Peter', 'Wendy’s gaze settles on the little brass acorn at the end of Michael’s bed.')
  const post = word(157, 'bed-post', 'Balance over the finial and lift the chest. Jane comes about behind him.')
  const signal = word(157, 'crowing gloriously', 'Elbows back, head up. Precisely the four notes Jane gave her mother.')
  const fly = word(157, 'flying round', 'A high bank, toes trailing, then turn across the old path of flight.')
  const joy = word(157, 'solemn ecstasy', 'She holds the turn without smiling. For a moment she is almost still.')
  const mother = word(158, 'my mother', 'Peter presents Jane to Wendy. He takes their positions quite for granted.')
  const descend = word(158, 'descended', 'Let the heels fall, the hands still riding on the current.')
  const stand = word(158, 'stood', 'Come down beside the post. A little give in the knees.')
  const gaze = word(158, 'gazed at him', 'Look up at him as if there were no one else in the room.')
  const need = word(159, 'need a mother', 'Jane turns just far enough to make the case, hand over her own heart.')
  const know = word(160, 'I know', 'Wendy reaches by instinct to smooth a cuff that is not hers to smooth.')
  const lone = word(160, 'forlornly', 'Smooth her own instead. The hand drops to her side.')
  const goodbye = word(161, 'Good-bye', 'One careless little lift of his fingers for Wendy.')
  const high = word(161, 'rose in the air', 'First his weight comes off the bed-post, only then straighten the legs.')
  const rise = word(161, 'rose with him', 'Jane follows without a run or a jump. No difficulty, no second thought.')
  const easy = word(161, 'easiest way', 'Turn in each other’s eddy; join hands, ready for the open window.')
  const rush = word(162, 'rushed', 'Wendy takes the long way round them, running on the ground.')
  const window = word(162, 'window', 'Brake against the right return. The two are already on the sill side of the carpet.')
  const no = word(163, 'No, no', 'Spread the arms once to stop them and let one fall.')
  const just = word(164, 'just for spring', 'Jane comes close enough for Wendy to touch the free hand.')
  const always = word(164, 'always', 'The old promise again. This time it is not for Wendy.')
  const only = word(165, 'If only', 'Mother and daughter turn the joined hands over, as under the sheet.')
  const sigh = word(165, 'sighed', 'Wendy almost lifts with the children, then the weight comes back on her heels.')
  const cannot = word(166, 'can’t fly', 'Jane looks down at the long white hem on the floor.')
  const letGo = word(167, 'let them', 'Uncurl the fingers. The girl remains suspended for one beat after their hands part.')
  const out = word(167, 'fly away together', 'Over the sill, first a toe, then two pairs of heels. Keep hold through the narrowest part.')
  const last = word(167, 'last glimpse', 'Wendy turns her shoulder out of the way of the view.')
  const wood = word(167, 'at the window', 'One hand against the white paint; the other is still open.')
  const away = word(167, 'receding', 'Only the eyes follow the last of the climb.')
  const lights = word(167, 'small as stars', 'Two different points, clear and cold. No more waving.')
  const perch = point(n.michael.post)
  const lap = seat(boy, perch.y)
  const circle = arc(j,
    [start, -.08, 1.123, .462, .65, .437, .147],
    [returned + 1.12, .972, 1.411, .935, 2.39, .73, .311],
    [found + .93, .817, 1.49, -1.829, -2.884, .536, .414],
    [post + .71, -.93, 1.527, -1.752, -1.116, .874, .25],
    [signal + 1.48, -1.138, 1.366, .193, .592, .625, .327],
    [fly, 1.182, 1.601, .339, .976, .656, .194],
    [joy, 1.92, 1.793, -.459, -1.941, .247, -.115],
    [mother, -.245, 1.428, -1.264, -1.217, .796, -.368],
    [descend, -1.314, .904, .649, -.491, .089, -.224],
    [stand, -1.534, 0, 1.487, -1.994, 0, 0])
  const peter = arc(boy,
    [high - .38, perch.x, lap, perch.z, 1.028, 0, 0],
    [high + .94, -1.977, 1.235, 1.083, 2.338, .092, .105],
    [rise, -1.685, 1.321, .493, 2.913, .409, .193],
    [easy, -.735, .829, -.978, 2.896, .362, .157],
    [rush, -.667, .771, -1.565, 2.654, .131, .034],
    [no, -.534, .822, -2.585, 2.471, -.134, -.087],
    [just + 1.4, -.512, .733, -3.115, 2.434, .018, .031],
    [always, -.487, .81, -3.31, 2.567, .113, -.051],
    [sigh, -.496, .73, -3.341, 2.655, .027, -.046],
    [letGo, -.476, .82, -3.602, 2.963, .159, -.046],
    [out + .74, -.437, 1.116, -4.655, PI, .268, .046],
    [last, -.451, 1.45, -6.478, PI, .537, .122],
    // Climb over No. 27's 5.72 m ridge, east of the steeple. Keep the
    // final points below the top rail from inside and above the tiles
    // from Wendy's side of the opening.
    [wood, -.926, 3.31, -12.883, PI, .953, .336],
    [away, -1.267, 6.704, -24.178, PI, 1.148, .241],
    [lights, -1.641, 13.16, -52.16, PI, 1.365, .273],
    [end, -1.82, 14.09, -56.48, PI, 1.363, -.061])
  const daughter = arc(j,
    [rise - .38, -1.534, 0, 1.487, -1.994, 0, 0],
    [rise + .742, -.729, .941, 1.012, 2.27, .141, -.139],
    [easy, -.048, .912, -.637, 3.074, .457, .252],
    [rush, -.047, .849, -1.511, -3.117, .146, .075],
    [no, .124, .787, -2.604, 2.889, -.138, .053],
    [just + 1.4, .139, .697, -3.377, 2.413, .017, .062],
    [always, .149, .753, -3.559, 2.348, .049, .013],
    [sigh, .175, .698, -3.538, 2.46, .02, .043],
    [letGo, .154, .793, -3.643, 2.55, .042, -.041],
    [out + .74, .103, 1.105, -4.618, PI, .217, -.047],
    [last, .142, 1.457, -6.459, PI, .687, -.12],
    [wood, .846, 3.203, -12.288, PI, .968, -.228],
    [away, 1.356, 6.583, -23.738, PI, 1.236, -.119],
    [lights, 1.856, 12.63, -51.18, PI, 1.327, -.212],
    [end, 1.908, 13.44, -55.849, PI, 1.34, .102])
  const sit = (t: number) => 1 - ease(t, high + .098, high + 1.123)
  const lift = (t: number) => ease(t, rise - .38, rise + .602)
  const joined = (t: number) => hold(t, easy - .85, easy + .482, last, wood - .75)
  const motherHand = (t: number) => hold(t, just + .73, always, letGo, out)
  d.block((p, t) => {
    const seatWeight = sit(t), soaring = 1 - ease(t, descend, stand) + lift(t)
    const ask = peak(t, gaze, need, know)
    const slip = hold(t, goodbye - .317, goodbye, high, rise)
    const study = hold(t, no + .34, just, sigh, cannot + .86)
    const trace = hold(t, cannot - .28, cannot, cannot + .6, letGo)
    const gust = peak(t, letGo, last, away)
    const flyOff = ease(t, letGo, last)
    const bank = peak(t, rise - .34, easy, no)
    if (t < rise - .38) circle(t)
    else daughter(t)
    j.fly(soaring, .06 + .41 * peak(t, post, fly, joy))
    j.pose('brace', .27 * peak(t, stand - .219, stand + .082, stand + .61))
    j.mood.wind = .86 * soaring
    j.mood.tilt = -.138 * peak(t, stand, gaze, need) + .117 * peak(t, just, always, only)
    j.mood.brow = .241 * ask + .196 * trace
    j.mood.smile = .103 + .317 * peak(t, stand, gaze, know) + .327 * bank + .218 * study
    j.mood.lids = .49 * peak(t, fly, joy, mother)
    j.mood.nod = -.174 * peak(t, fly, joy, mother) + .29 * trace
    j.mood.twist = .53 * ask
    j.watch(boy, hold(t, mother, descend, gaze, need) + .73 * bank)
    j.watch(w, ask + study)
    j.watch(vec(.8, .05, -3.987), trace)
    if (t < high - .38) boy.place(perch.x, perch.z, 1.028, lap)
    else peter(t)
    boy.pose('sit', seatWeight)
    boy.fly(1 - seatWeight, .22)
    boy.watch(w, 1 - slip - flyOff - peak(t, post, signal + .53, fly))
    boy.watch(j, peak(t, joy, mother + 1.1, gaze) + slip)
    boy.mood.tilt = -.087 * peak(t, gaze, know, goodbye)
    boy.mood.wind = .23 + .68 * (1 - seatWeight)
    boy.mood.smile = .34 + .34 * peak(t, mother, gaze, need)
    boy.mood.brow = .22 * peak(t, just, always, only)
    crow(boy, ramp(t, signal - .26, signal + 1.42))
    j.visible = boy.visible = t < lights + .077
    n.curtains(0, -.61 * gust)

    w.route(p, [157, .13, 5.946, -2.937], [157.222, .04, 4.519, -2.732],
      [157.609, -.384, 2.647, -2.305], [158.24, -.536, 2.403, -2.279],
      [159.86, -.874, 2.112, -2.389], [161.375, -.81, 2.112, -2.565],
      [161.834, -.303, 1.827, 2.573], [162, .735, 1.31, 3.017],
      [162.792, .797, -3.517, 3.106], [163.31, .808, -4.061, -1.184],
      [164.217, .729, -4.039, -.982], [167.146, .729, -4.039, -.982],
      [167.381, .799, -4.113, -2.954])
    const look = hold(t, returned, found, signal + .51, fly) + hold(t, gaze, need, goodbye, high)
    const race = hold(t, easy, rush, window, no)
    w.watch(boy, look)
    w.watch(j, 1 - look - flyOff - race)
    w.watch(through, race)
    w.watch(vec(-.46, 7.064, -26), flyOff)
    w.mood.bend = .086 * peak(t, found, post, signal) + .17 * peak(t, easy, rush, window)
      - .134 * peak(t, always, only, sigh) + .147 * peak(t, sigh, cannot, out) + .09 * flyOff
    w.mood.tilt = .098 * peak(t, gaze, know, high) + .077 * peak(t, always, only, letGo)
    w.mood.nod = .106 * peak(t, need, know, lone) + .077 * peak(t, only, sigh, cannot) - .131 * flyOff
    w.mood.shake = .157 * sin(PI * 2 * ramp(t, no - .279, no + .71))
    w.mood.brow = .279 * peak(t, returned, found, fly) + .674 * peak(t, easy, no, just)
    w.mood.smile = .108 + .237 * peak(t, signal, joy, stand) + .26 * ease(t, letGo, wood)
    w.mood.grief = .273 * peak(t, need, lone, goodbye) + .434 * peak(t, window, no, just) + .16 * study
    w.mood.lids = .28 * peak(t, need, lone, goodbye) + .47 * peak(t, always, sigh, cannot)
    w.mood.tears = .27 + .31 * ease(t, gaze, know) + .204 * ease(t, cannot, out)
    w.mood.pupil = 1.78 + 1.37 * ease(t, high, no)
    w.mood.wind = -.63 * gust
  })
  d.contact((_, t) => {
    belt(sit(t))
    for (const k of [-1, 1]) {
      const hand = k > 0 ? 'left' : 'right'
      boy.hand(hand, boy.at('waist', .158 * k, .022, .107),
        hold(t, found, post, signal + 1.17, fly), .383)
      w.hand(hand, w.at('chest', .34 * k, .033, .47), peak(t, window, no + .36, just), .16)
    }
    boy.hand('left', boy.at('chest', .187, .126, .328), peak(t, joy, mother + .22, stand), .26, .037)
    boy.hand('right', boy.at('head', -.261, .014, .103), peak(t, lone, goodbye, high), .084)
    j.hand('right', j.at('chest', .036, .054, .153), peak(t, gaze, need, know), .23)
    w.hand('right', j.at('elbowL'), peak(t, need, know, lone), .418)
    cuff(w, peak(t, know, lone, goodbye), ease(t, know, lone))
    join(boy, 'right', j, 'left', joined(t))
    join(j, 'right', w, 'left', motherHand(t))
    w.hand('right', w.local(-.396, 1.492, .372), peak(t, always, only + .356, sigh), .081)
    w.hand('right', jamb, ease(t, out, last), .235, .124, vec(.242, .12, -1), vec(.085, .945, -.271))
    w.hand('left', w.local(.14, 1.056, .399), peak(t, letGo, out, wood), .083, .042, vec(0, 1, 0))
  })
  d.after((_, t) => {
    const flare = ease(t, wood, lights)
    sun(flare * (1 - .97 * ease(t, lights + .25, end)))
    ice(.879 * flare * (1 - .94 * ease(t, lights + .49, end)))
  })
}

export function again(d: Direction, n: Nursery) {
  d.cue(d.start, 'Leave Wendy’s right hand against the paint where the other two disappeared.')
  const w = d.actor('wendyGrown', .799, -4.113, -2.954).look('wendyOld')
  const j = d.actor('jane', -1.487, -4.071, 1.366).look('janeGrown')
  const m = d.actor('margaret', 0, 5.446, PI), boy = d.actor('peter', -.21, -6.282)
  const word = words(d), end = d.phase(d.end)
  const belt = dagger(d, boy), sun = glint(d, m, true), ice = glint(d, boy, false)
  weddingBand(d, w)
  d.s.view(-.868, -.34, .061, -3.781, 1.474)
  n.fire(.26)
  n.gas(0)
  const hair = word(168, 'her hair', 'One silver highlight as she half turns from the morning light.')
  const white = word(168, 'becoming white', 'Silver to the roots. Leave the hand exactly where it was.')
  const little = word(168, 'little again', 'Lose the height slowly, head last. The upright has not changed an inch.')
  const ago = word(168, 'long ago', 'The curtain on the other side stirs. There is an answering face behind it.')
  const jane = word(168, 'Jane', 'Her daughter comes round the edge of the curtain.')
  const mother = word(168, 'common grown-up', 'When she turns to the approaching feet she has grown up too. Wendy’s little fuss with the cuff.')
  const child = word(168, 'a daughter', 'Jane offers the hand that Peter used to take.')
  const margaret = word(168, 'Margaret', 'Margaret arrives under that arm, looking for a place at the window.')
  const spring = word(168, 'every spring', 'The youngest counts off the springs on her fingertips.')
  const miss = word(168, 'except when he forgets', 'A pause in the count. All three look out at empty air.')
  const comes = word(168, 'Peter comes', 'The same boy, the old way in; he is the one who does not compare heights.')
  const take = word(168, 'takes her', 'Jane’s hand leaves the small one an instant before Peter’s hand takes it.')
  const land = word(168, 'Neverland', 'Rise to the light just beyond the sill. The free arm is drawing an island.')
  const story = word(168, 'tells him stories', 'Margaret describes a circle with her wrist and puts him in the middle of it.')
  const hero = word(168, 'himself', 'With a flourish she credits him. He touches his own chest, delighted.')
  const listen = word(168, 'listens eagerly', 'He banks nearer, offering his best ear and missing nothing.')
  const next = word(168, 'Margaret grows', 'Two figures turn together in the air.')
  const future = word(168, 'have a daughter', 'On the ground, the two women hold their hands out at the same small height.')
  const turn = word(168, 'in turn', 'Jane takes the upright opposite Wendy’s hand.')
  const again = word(168, 'thus it will go on', 'The last two glints draw together and part.')
  const children = word(168, 'children', 'The older hand rests on the younger sleeve.')
  const gay = word(168, 'gay', 'Let the remembered smile return.')
  const innocent = word(168, 'innocent', 'A last glance at the wrist held still on the paint.')
  const heartless = word(168, 'heartless', 'The open sky remains when the last point of light has gone.')
  const grown = w.scale
  silver(d, w, white, d.phase(d.at(168, 'white')) + .487)
  focus(d, 'Wendy at the window', false, () => eyes(w).add(vec(0, .206, 0)))
  const peter = arc(boy,
    [comes - .58, -.21, 1.07, -6.282, .097, .151, -.169],
    [comes + .334, -.227, 1.074, -4.769, .037, .217, -.082],
    [take - .459, -.332, .363, -3.743, .799, -.133, .043],
    [take, -.316, .284, -3.497, 2.515, .083, .008],
    [land, -.437, 1.086, -4.342, 2.969, .19, .08],
    [story, -.37, 1.031, -5.446, 1.492, .037, -.057],
    [hero, -.304, 1.09, -5.426, 1.606, .029, -.043],
    [listen, -.279, 1.036, -5.394, 1.51, .116, .093],
    [next + .68, -.43, 1.41, -5.88, 3.096, .397, .118],
    [future, -.864, 2.54, -9.19, PI, .914, .243],
    [turn, -.876, 6.91, -24.174, PI, 1.265, .161],
    [again, -.4, 8.547, -29.74, PI, 1.276, .271],
    [children, -1.864, 14.233, -51.726, PI, 1.34, -.212],
    [end, -2.012, 15.23, -55.125, PI, 1.315, -.156])
  const grandchild = arc(m,
    [take - .338, .066, 0, -3.117, -2.872, 0, 0],
    [take + .37, .148, .523, -3.426, -3.079, .05, -.047],
    [land, .147, 1.07, -4.153, -3.04, .136, -.064],
    [story, .382, 1.105, -5.384, -1.657, .022, .106],
    [hero, .369, 1.109, -5.435, -1.566, .069, .016],
    [listen, .388, 1.13, -5.474, -1.73, -.144, -.04],
    [next + .77, .427, 1.396, -5.927, -3.074, .427, -.09],
    [future, .763, 2.589, -9.361, PI, .956, -.237],
    [turn, 1.391, 6.779, -23.618, PI, 1.229, -.181],
    [again, .483, 8.134, -29.944, PI, 1.246, -.29],
    [children, 1.574, 13.342, -50.982, PI, 1.355, .238],
    [end, 2.541, 14.593, -55.001, PI, 1.296, .235])
  const elderly = (t: number) => ease(t, white, little)
  const tired = (t: number) => peak(t, next, future, turn)
  const inherit = (t: number) => hold(t, child, margaret, comes, take - .26)
  const takeOff = (t: number) => hold(t, comes + .98, take, land + .17, story)
  d.block((p, t) => {
    if (t >= white) {
      w.wear('wendyOld')
      // Keep the height through the change of features; only now does
      // the sentence ask us to see her becoming little again.
      w.pivot.scale.setScalar(mix(grown, w.scale, elderly(t)))
    }
    if (t >= mother) j.wear('janeGrown')
    const peek = hold(t, little, jane, child, spring)
    const meet = hold(t, mother, child, spring, miss)
    const show = hold(t, land, story, listen, next + .54)
    const shine = ease(t, children, gay)
    const gust = peak(t, miss, comes + .37, take)
    const leave = ease(t, take - .338, land)
    n.curtains(0, .457 * gust - .35 * leave)
    w.place(.799, -4.113, -2.954 + 1.497 * peak(t, hair, mother, listen)
      + .221 * tired(t) + .66 * ease(t, again, children))
    w.watch(through, 1 - peek - meet)
    w.watch(j, peek)
    w.watch(m, meet)
    w.mood.bend = .089 + .139 * elderly(t) + .101 * meet
    w.mood.tilt = -.092 * peek + .077 * tired(t)
    w.mood.smile = .228 + .085 * meet + .164 * shine
    w.mood.tears = .741 - .52 * ease(t, white, jane)
    w.mood.pupil = 2.394 - .723 * ease(t, hair, little)
    w.mood.nod = -.131 + .163 * meet + .063 * shine
    w.mood.wind = .28 * gust
    j.visible = t >= ago - .71
    j.route(p, [d.at(168, 'long ago'), -1.487, -4.071, 1.366],
      [d.at(168, 'Jane'), -1.048, -4.038, 1.052],
      [d.at(168, 'common grown-up'), -.802, -3.842, .427],
      [d.at(168, 'a daughter'), -.598, -3.033, .373],
      [d.at(168, 'Margaret'), -.55, -2.845, 1.878],
      [d.at(168, 'except when he forgets'), -.689, -2.876, 2.623],
      [d.at(168, 'takes her'), -.88, -2.973, 2.776],
      [d.at(168, 'listens eagerly'), -.939, -3.047, 2.736],
      [d.at(168, 'in turn'), -.799, -4.113, 2.954],
      [d.at(168, 'thus it will go on'), -.799, -4.113, 2.954],
      [d.at(168, 'children'), -.103, -3.753, 2.496])
    j.watch(w, peek + peak(t, gay, innocent, heartless))
    j.watch(m, meet + show)
    j.watch(through, 1 - peek - meet - show)
    j.mood.bend = .164 * inherit(t) + .077 * leave
    j.mood.smile = .216 + .196 * meet + .137 * shine
    j.mood.tilt = .146 * peak(t, spring, miss, comes)
    j.mood.nod = .15 * peak(t, margaret, spring, miss) - .147 * leave
    j.mood.wind = .47 * gust
    m.visible = t > jane - .48 && t < children + .27
    if (t < take - .338) m.route(p, [d.at(168, 'Jane'), 0, 5.446, PI],
      [d.at(168, 'a daughter'), .16, -.884, -3.056],
      [d.at(168, 'Margaret'), .066, -3.117, -2.872])
    else grandchild(t)
    m.fly(ease(t, take - .338, take + .618), .177)
    m.watch(j, meet)
    m.watch(boy, hold(t, comes, take, listen, next + .137))
    m.watch(through, peak(t, spring, miss, comes))
    m.mood.brow = .326 * peak(t, spring, miss, comes) + .17 * show
    m.mood.tilt = -.126 * peak(t, story, hero, listen)
    m.mood.smile = .183 + .22 * leave
    m.mood.wind = .684 * leave
    peter(t)
    boy.visible = t > comes - .58 && t < children + .173
    boy.fly(1, .123)
    boy.watch(m, hold(t, comes, take - .74, listen, next))
    boy.mood.bend = .062 * show
    boy.mood.smile = .219 + .368 * peak(t, story, hero, next)
    boy.mood.tilt = -.153 * peak(t, hero, listen, next)
    boy.mood.wind = .76
    boy.mood.brow = .443 * peak(t, hero, listen, next)
  })
  d.contact((_, t) => {
    belt()
    w.hand('right', jamb, 1, .235, .124, vec(.242, .12, -1), vec(.085, .945, -.271))
    w.hand('left', w.at('head', .098, .061, .017 - .094 * elderly(t)),
      hold(t, hair - .74, white, little, ago), .163, .052)
    j.hand('right', vec(-1.168, 1.074, -3.78), peak(t, ago - .68, ago, jane), .634)
    cuff(j, hold(t, mother, mother + .43, child - .232, child), ease(t, mother, child))
    join(m, 'left', j, 'left', inherit(t))
    m.hand('right', m.at('chest', -.079, .134, .174), peak(t, margaret, spring, miss), .691, .091)
    join(boy, 'right', m, 'left', takeOff(t))
    const circle = ramp(t, story - .221, hero), telling = hold(t, land, story, hero, listen)
    const here = m.local(.096 * sin(PI * 2 * circle), 1.354 + .122 * Math.cos(PI * 2 * circle), .219)
    m.hand('right', here.lerp(boy.at('chest', .042, .046, .106), ease(t, hero - .37, hero)),
      telling, .483, .071)
    boy.hand('left', boy.at('chest', .031, .052, .147), peak(t, story, hero, listen), .21)
    boy.hand('right', boy.at('head', -.149, .056, .023), peak(t, hero, listen, next), .214)
    j.hand('right', j.local(-.16, 1.035, .271), tired(t), .183, .068, vec(0, 1, 0))
    w.hand('left', w.local(.16, 1.107, .308), tired(t), .183, .068, vec(0, 1, 0))
    j.hand('left', vec(-1.08, 1.245, -4.517), hold(t, future, turn, again, children), .235, .124,
      vec(-.242, .12, -1), vec(-.085, .945, -.271))
    const link = ease(t, again, children)
    join(w, 'left', j, 'right', link)
  })
  d.after((_, t) => {
    sun(.93 * hold(t, turn, children, gay, innocent))
    ice(.82 * hold(t, turn, children, innocent, heartless))
  })
}
