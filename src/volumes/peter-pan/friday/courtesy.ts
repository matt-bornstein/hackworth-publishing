import { Quaternion } from 'three'
import { ease, hold, mix, peak, vec, type Direction, type Performer } from '../direction'
import { edge } from './bed'
import { focus, pi, type Nursery } from '../firsts/room'
import { down, gaze, up } from './family'
import { boy, loose, night, offTheFloor, waking, weeping } from './night'
import { suds } from './suds'

function pair(d: Direction, set: Nursery) {
  const room = night(d, set)
  const { wendy: w, peter: a } = room
  waking(room)
  suds(room)
  d.s.view(-1.218, 1.627, -1.528, -.889, .953)
  focus(d, 'Peter Pan', false, () => a.at('head', 0, .244, 0))
  focus(d, 'Wendy Darling', true, () => w.at('head', 0, .24, 0))
  return { a, w }
}

/** A four-name introduction. Her thumb passes down the pads of the
 * other hand one by one. The second hand never needs to come up for him. */
export function bows(d: Direction, n: Nursery) {
  const { a, w } = pair(d, n), tuck = edge(n.wendy)
  const hear = d.cue(d.start, 'A last broken sob. Wendy stirs when he takes his hand away for air.')
  const awake = d.word(9, 'woke Wendy', 'One eye opens; she has to lift her head a little to see the floor.')
  const upright = d.word(9, 'sat up', 'Sit forward over her hips and catch the slipping sheet.')
  const stranger = d.word(9, 'stranger crying', 'Look from the visitor to the dark thing beside him.')
  const interested = d.word(9, 'pleasantly interested', 'Settle both hands on the quilt with fingers carefully spread.')
  const boyCall = d.cue(10, 'One raised hand and a small inclination of her head to secure his attention.')
  const why = d.word(10, 'why are you crying', 'He uncovers one eye at “why”; both eyes by “crying”.')
  const court = d.cue(11, 'Peter remembers good manners; fold the legs under him and recover his dignity.')
  const grand = d.word(11, 'grand manner', 'Right hand to breast, heels together, left hand extended behind.')
  const rise = d.word(11, 'rose', 'An easy rocking rise to his feet, head still low.')
  const bow = d.word(11, 'bowed to her', 'Bow low from the hips. Sweep the left hand through an arc.')
  const lovely = d.word(11, 'beautifully.', 'Hold the line right through the small fingertips.')
  const pleased = d.word(11, 'much pleased', 'An answering light in Wendy’s face. Catch both corners of the quilt.')
  const reply = d.word(11, 'bowed beautifully', 'From the bed: a distinct, almost equally deep bow.')
  const name = d.cue(12, 'Peter looks straight at his hostess, this time without tears.')
  const first = d.cue(13, 'Begin on the smallest finger of the open hand.')
  const second = d.word(13, 'Moira', 'The second name takes the ring finger.')
  const third = d.word(13, 'Angela', 'Middle finger, chin a shade higher.')
  const fourth = d.word(13, 'Darling', 'Touch the index and let the little display be admired.')
  const satisfied = d.word(13, 'satisfaction', 'Wendy closes her hand on the name, pleased with the effect.')
  const his = d.word(13, 'What is your name', 'Turn the palm over and wait to receive a long name in return.')
  const peter = d.cue(14, 'Peter indicates himself and uses up the whole name in two beats.')
  const pan = d.word(14, 'Pan', 'The hand stops on the second beat.')
  const wait = d.cue(15, 'Wendy listens for the rest. Peter waits for her to do something.')
  const short = d.word(15, 'short name', 'Her raised fingers begin to close again, two still unused.')
  const all = d.cue(16, 'Show him the two fingers left over.')
  const sharp = d.cue(17, 'Peter snaps the reply out, tossing back his unruly hair.')
  const smaller = d.word(17, 'shortish name', 'Look down at his own hands. Even Peter is a little diminished.')
  const sorry = d.cue(18, 'Wendy tucks the offending hand out of sight; her voice softens.')
  const fine = d.cue(19, 'Dismiss the matter grandly. The effort costs a gulp.')
  const gulp = d.word(19, 'gulped', 'The chin jumps once, against the back of the knuckles.')
  const seated = (p: number) => 1 - ease(p, 11.304, rise + .038)
  const answer = (p: number) => hold(p, pleased, reply, reply + .046, 11.984)
  const tally = (p: number) => ease(p, first, second) + ease(p, second, third) + ease(p, third, fourth)
  d.block((p, t) => {
    const low = seated(p), dip = hold(p, rise, bow + .027, lovely, 11.729)
    const astonished = peak(p, wait, all, sharp)
    const pride = hold(p, first, fourth, satisfied, his)
    const catchBreath = peak(p, fine, gulp, 19.937)
    weeping(a, low, t, 1 - ease(p, why, court + .468))
    a.mood.lids *= 1 - ease(p, boyCall, why + .221)
    a.mood.bend += .943 * dip + .186 * peak(p, 11.35, 11.418, rise) + .123 * peak(p, sharp, smaller, sorry)
    a.mood.nod += .234 * dip - .148 * peak(p, sharp, sharp + .161, 17.382) - .196 * catchBreath
    a.mood.twist = -.146 * dip
    a.mood.tilt = .167 * peak(p, court, grand, rise) - .103 * peak(p, pan, short, all)
    a.mood.brow = .589 * peak(p, why, court, grand) + .474 * peak(p, reply, name, first) -
      .861 * peak(p, all, sharp, smaller) + .416 * catchBreath
    a.mood.smile = .461 * peak(p, lovely, pleased, reply) + .521 * peak(p, his, peter, short) -
      .269 * peak(p, all, smaller, fine)
    a.mood.flush = .436 * peak(p, sharp, smaller, gulp)
    a.mood.jaw += .174 * peak(p, pan, wait, short)
    a.mood.round = .31 * catchBreath
    w.mood.bend = .077 * peak(p, awake, stranger, interested) + .621 * answer(p) + .149 * astonished
    w.mood.nod = .146 * peak(p, interested, boyCall, why) + .173 * answer(p) - .116 * pride +
      .17 * peak(p, smaller, sorry, fine)
    w.mood.brow = .413 * peak(p, awake, upright, stranger) + .387 * peak(p, name, fourth, satisfied) +
      .761 * astonished
    w.mood.smile = .284 * ease(p, hear, stranger) + .457 * peak(p, bow, pleased, name) + .352 * pride -
      .49 * peak(p, sharp, sorry, fine)
    w.mood.grief = .24 * peak(p, smaller, sorry, gulp)
    w.mood.tilt += -.182 * peak(p, pan, short, sharp)
    w.mood.flush = .217 * pride
    gaze(d, p, w, a, [stranger, loose], [interested, a], [first, w.local(.05, .873, .336)], [fourth, a])
    gaze(d, p, a, loose, [why, w], [bow, vec(-1.81, .04, -.964)], [pleased, w],
      [second, w.local(.071, .887, .337)], [satisfied, w], [smaller, a.local(-.137, 1.11, .246)], [sorry, w])
  })
  d.contact(p => {
    const sitting = seated(p)
    offTheFloor(a, sitting, sitting * (1 - ease(p, why, court)))
    const form = hold(p, grand - .171, grand, lovely, pleased + .063)
    const sweep = ease(p, grand, lovely)
    a.hand('right', a.at('chest', .063, .104, .113), form, .062)
    a.hand('left', a.local(.263 + .289 * Math.sin(pi * sweep), 1.16 - .331 * sweep, .195 - .634 * sweep),
      form, .139, .026, down())
    tuck(w, peak(p, awake, upright, stranger) + hold(p, pleased - .051, pleased, reply + .061, name))
    w.hand('right', w.local(-.108, .926, .351), peak(p, interested, boyCall, why), .173, .08, up())
    const nameGame = hold(p, name, first, pan, short)
    const left = w.hand('left', w.local(.104, .974, .347), nameGame, .111, .053, up())
    const u = tally(p)
    const mark = w.at('f52L').lerp(w.at('f22L'), u / 3)
    mark.y += .011 + .031 * Math.abs(Math.sin(pi * u))
    w.hand('right', left.clone().lerp(mark, .724), hold(p, name + .36, first, fourth, satisfied), .717, .123)
    w.hand('right', w.local(-.084, .867, .439), peak(p, satisfied, his, peter), .181, .064, up())
    w.hand('left', w.local(.192, 1.056, .316), peak(p, short, all, sharp), .844, .144)
    a.hand('left', a.at('chest', .007, .106, .156), peak(p, his, peter, wait), .367, .118)
    a.hand('right', a.local(-.217, 1.161, .317), peak(p, peter, pan, wait), .561, .063)
    a.hand('right', a.local(-.163, 1.137, .278), peak(p, sharp, smaller, sorry), .126, .017, up())
    a.hand('right', a.at('neck', -.028, -.031, .091), peak(p, fine, gulp, 19.964), .691)
  })
}

function pointOut(a: Performer, weight: number, stretch: number) {
  if (!weight) return
  const wrist = a.part('handR'), tip = a.at('f23R')
  const old = wrist.worldToLocal(tip).normalize()
  const desired = wrist.worldToLocal(vec(mix(.59, 5.37, stretch), 4.396, -10.494)).normalize()
  const angle = new Quaternion().setFromUnitVectors(old, desired)
  wrist.quaternion.multiply(new Quaternion().slerp(angle, weight))
}

export function address(d: Direction, n: Nursery) {
  const { a, w } = pair(d, n)
  const where = d.cue(d.start, 'Wendy indicates the open window, and then the boy: where exactly?')
  const second = d.cue(21, 'Mark the first turning, then the second with two fingers.')
  const right = d.word(21, 'to the right', 'Turn under the raised arm; the two fingers point through the window.')
  const straight = d.word(21, 'straight on', 'Send one forefinger on alone through the upper panes.')
  const morning = d.word(21, 'morning', 'The gesture runs out of sky before it runs out of conviction.')
  const funny = d.cue(22, 'A small delighted laugh. He looks back over the hand and loses conviction.')
  const sink = d.cue(23, 'Let the distance between shoulder and ear disappear.')
  const perhaps = d.word(23, 'perhaps', 'He peers out once, as if the address might have got shorter.')
  const no = d.cue(24, 'Answer with a single emphatic shake, returning to the visiting position.')
  const kind = d.cue(25, 'Wendy remembers her duties and arranges her hands on the sheet.')
  const write = d.word(25, 'hostess', 'Hold the left hand out like an envelope. Write the address across it.')
  const letters = d.word(25, 'letters?', 'Show him the writing with the slightest lift of the little finger.')
  const wish = d.cue(26, 'Peter glances from her palm to his empty hand. Turn it over.')
  const none = d.cue(27, 'Flick imaginary letters away. Now he is the one being contemptuous.')
  const mother = d.cue(28, 'Wendy hands over the imaginary letter again. Surely somebody takes it in.')
  const dont = d.cue(29, 'A neat horizontal dismissal: no mother and no use for one.')
  const want = d.word(29, 'slightest desire', 'An almost contented stretch. No regret whatever.')
  const rated = d.word(29, 'over-rated', 'Peter weighs two imaginary alternatives and lets one drop.')
  const tragedy = d.word(29, 'a tragedy', 'Only Wendy has understood this to be a calamity. Both hands to her heart.')
  d.block(p => {
    const route = hold(p, second, right, morning, funny + .47)
    const hurt = peak(p, funny, perhaps, no)
    const letter = hold(p, write, letters, wish, none)
    const loss = ease(p, rated, tragedy)
    a.route(p, [where, boy.x, boy.z, -1.699], [second, boy.x, boy.z, -1.699],
      [right, -.402, -.979, -2.238], [straight, -.297, -1.433, -2.688],
      [morning, -.297, -1.433, -2.688], [funny + .476, -.246, -1.403, -1.677],
      [no, boy.x, boy.z, -1.699])
    a.mood.bend = -.118 * route + .212 * hurt + .119 * letter - .124 * peak(p, dont, want, rated)
    a.mood.tilt = .164 * peak(p, morning, funny, sink) - .112 * peak(p, letters, wish, none)
    a.mood.brow = .431 * route - .507 * hurt - .471 * peak(p, wish, none, mother)
    a.mood.lids = .416 * peak(p, sink, perhaps, no)
    a.mood.smile = .51 * route - .194 * hurt + .451 * peak(p, dont, want, rated)
    a.mood.shake = -.229 * peak(p, no, no + .289, no + .522) + .174 * peak(p, no + .522, no + .78, kind)
    a.mood.grief = .34 * peak(p, letters, wish, none)
    w.mood.bend = .149 * peak(p, straight, funny, sink) + .148 * ease(p, dont, tragedy)
    w.mood.smile = .196 + .52 * peak(p, morning, funny, sink) + .247 * peak(p, no, kind, letters) - .342 * loss
    w.mood.tilt = -.191 * peak(p, straight, morning, funny) + .117 * peak(p, write, letters, wish)
    w.mood.brow = .457 * peak(p, wish, mother, dont) + .739 * loss
    w.mood.grief = .523 * loss
    w.mood.jaw = .221 * loss
    w.mood.round = .389 * loss
    const envelope = w.local(.122, .94, .307), away = vec(.337, 2.239, -4.532)
    gaze(d, p, a, w, [second, away], [morning, w], [perhaps, away], [no, w], [write, envelope],
      [wish, a.local(.133, 1.264, .32)], [none, w])
    gaze(d, p, w, a, [right, away], [morning, a], [write, envelope], [letters, a])
  })
  d.contact(p => {
    w.hand('right', w.local(-.238, 1.034, .416), peak(p, where, 20.364, second), .54, .071)
    const reach = hold(p, second, right, morning, funny + .459)
    const stretch = ease(p, right, straight)
    a.hand('right', a.local(-.318, mix(1.489, 1.617, stretch), .411), reach, .84, .021)
    const straighten = hold(p, second, right, right + .16, straight)
    for (const part of ['f31R', 'f32R', 'f33R']) a.part(part).quaternion.slerp(new Quaternion(), straighten)
    pointOut(a, reach, stretch)
    w.hand('right', w.at('lips', -.029, -.041, .067), peak(p, morning, funny + .469, sink), .213)
    a.hand('left', a.at('neck', .01, -.038, .101), peak(p, funny, sink, perhaps), .47)
    const weight = hold(p, kind, write, letters, wish)
    const hand = w.hand('left', w.local(.082, .944, .337), weight, .086, .027, up())
    const fill = ease(p, write, letters)
    const to = hand.add(vec(.043 * (fill - .5), .013, .016 * Math.sin(fill * 8 * pi)))
    w.hand('right', to, peak(p, write - .102, write + .064, letters), .711, .06, down())
    a.hand('left', a.local(.163, 1.131, .369), peak(p, letters, wish + .444, none), .078, .034, up())
    a.hand('right', a.local(-.481, 1.318, .303), peak(p, wish + .559, none + .316, mother), .082)
    w.hand('left', w.local(.131, .99, .48), peak(p, mother, mother + .456, dont), .217, .108, up())
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left'
      a.hand(side, a.local(.456 * k, 1.389 + .169 * k * Math.sin(pi * ease(p, want, rated)), .235),
        hold(p, dont, want, rated, tragedy), .131, .092, up())
      w.hand(side, w.at('chest', .042 * k, .073 - .036 * k, .124), ease(p, rated, tragedy), .189)
    }
  })
}
