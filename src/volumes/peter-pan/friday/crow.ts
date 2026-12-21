import { ease, hold, peak, ramp, vec, type Direction } from '../direction'
import { focus, half, pi, seat, type Nursery } from '../firsts/room'
import { ankle } from '../lessons/room'
import { edge, outstretched, quilting, sitUp } from './bed'
import { down, gaze, rotation, up } from './family'
import { mending, workSeat, workStand } from './mending'
import { night } from './night'
import { stitches } from './stitch'
import { suds } from './suds'

const { sin } = Math

/** Her first words after the repair are for the crease. His first words
 * are for himself. Give his feet the entire intervening sentence. */
export function crow(d: Direction, n: Nursery) {
  const r = night(d, n), { peter: a, wendy: w } = r
  suds(r)
  const gather = edge(n.wendy)
  const quilt = quilting(n.wendy, -.146, .026, .389)
  const start = d.cue(d.start, 'Wendy follows the ridge of the dark cloth with one finger.')
  const iron = d.word(42, 'ironed it', 'A flat sweep as if with a smoothing iron. Recover the work.')
  const think = d.word(42, 'thoughtfully', 'She considers the remaining crease. He checks that his heel comes up black.')
  const indifferent = d.word(42, 'indifferent', 'The instant it follows him, he loses interest in the crease.')
  const spring = d.word(42, 'jumping', 'Take one trial jump, landing on the original spot.')
  const glee = d.word(42, 'wildest glee', 'Two longer bounds, taking the shadow along and wheeling in mid-air.')
  const forgotten = d.word(42, 'forgotten', 'Round the corner of the rug, oblivious of the outstretched hand.')
  const owes = d.word(42, 'to Wendy', 'She checks him with a look which fails to connect.')
  const himself = d.word(42, 'himself', 'He bends to inspect the work and appropriates it with a sweep up to his chest.')
  const clever = d.word(42, 'clever I am', 'Head thrown back; one hand up, the other planted on his hip.')
  const song = d.word(42, 'crowed', 'The little chest swells; lift his heels and stretch as high as he can.')
  const me = d.word(42, 'of me!', 'Both thumbs end the great flourish pointing at himself.')
  const confess = d.cue(43, 'Even Wendy begins to smile before she catches herself.')
  const fascination = d.word(43, 'fascinating', 'He repeats the smallest, most charming part of the flourish.')
  const cocky = d.word(43, 'cockier boy', 'The last insolent lift of his chin stops her smile altogether.')
  const shock = d.cue(44, 'She looks down at the sewing hand, then from it to the boy.')
  const conceit = d.word(44, 'You conceit', 'Present the work with a very sarcastic little curtsey.')
  const nothing = d.word(44, 'nothing!', 'Turn out a completely empty palm.')
  const little = d.cue(45, 'He estimates her contribution between finger and thumb.')
  const dance = d.word(45, 'continued to dance', 'A careless skip across the front of her, declining the offered credit.')
  const repeat = d.cue(46, 'At “little” she draws herself up higher than he can jump.')
  const useless = d.word(46, 'no use', 'Let the hand fall. Turn away from him in a straight line.')
  const withdraw = d.word(46, 'withdraw', 'A formal leave-taking, already halfway to the bed.')
  const springBack = d.word(46, 'sprang', 'Spring onto the edge. Preserve an absolutely erect back throughout.')
  const bed = d.word(46, 'into bed', 'Pin the work beside her and slip the legs under the counterpane.')
  const cover = d.word(46, 'covered her face', 'Both hands find the stitched turnback and pull it right over her nose.')
  const blankets = d.word(46, 'blankets', 'The tent of the quilt settles. He stops dancing.')
  const look = d.cue(47, 'Peter waits for her eyes to reappear. They do not.')
  const feign = d.word(47, 'pretended', 'Take a very conspicuous step towards the window.')
  const away = d.word(47, 'going away', 'Poise for departure and look back over the wrong shoulder.')
  const failed = d.word(47, 'failed', 'Drop the pretence and cut back round the footboard.')
  const sit = d.word(47, 'sat on the end', 'Turn on landing and sit at the foot of her bed.')
  const tap = d.word(47, 'tapped', 'Swing a heel up, tap the raised part of the quilt with his toe and withdraw it.')
  const foot = d.word(47, 'his foot', 'The foot drops again; wait for some result.')
  const call = d.word(47, 'Wendy,', 'The first “Wendy” is delivered to the top of the quilt.')
  const help = d.word(47, 'help crowing', 'Hand on chest, a rueful ghost of the expansion of a moment ago.')
  const eager = d.word(47, 'listening eagerly', 'A little turn under the sheet, nothing more. He notices it.')
  const voice = d.word(47, 'a voice', 'Turn in her direction as far as the sit allows. Make a confidence of it.')
  const girl = d.word(47, 'one girl', 'Show her the one raised forefinger even though she cannot see it.')
  const twenty = d.word(47, 'twenty boys', 'Show both spread hands twice. Leave him there awaiting judgement.')
  d.s.view(.863, 1.831, -.537, -.655, .813)
  d.guide(a)
  focus(d, 'Wendy Darling', true, p => p < 46.794 ? w.at('head', 0, .249, 0) : vec(-3.71, 1.091, -1.18))
  const under = (p: number) => ease(p, 46.703, 46.828)
  const high = (p: number) => ease(p, 46.787, blankets)
  const resting = (p: number) => ease(p, failed + .006, sit + .04)
  const bounds = [
    [spring - .04, spring + .014, .149], [spring + .017, glee - .002, .337],
    [glee + .002, 42.513, .428], [42.521, forgotten + .047, .204],
    [42.606, owes + .013, .149], [song, 42.932, .26], [43.24, fascination, .114],
    [45.539, dance + .074, .263], [dance + .094, 45.964, .147],
  ]
  d.block((p, t) => {
    const urge = peak(p, himself, song, me)
    const warmth = peak(p, confess, fascination, cocky)
    const offence = hold(p, cocky, conceit, useless, springBack)
    const buried = under(p), drawn = high(p)
    const leap = sin(pi * ramp(p, springBack, 46.649))
    const secret = peak(p, help, eager, voice)
    const wait = hold(p, look, away, failed, sit)
    const settled = resting(p)
    w.route(p, [start, workSeat.x, workSeat.z, 2.968], [think, workSeat.x, workSeat.z, 2.968],
      [indifferent, -.977, -.234, 2.421], [glee, -1.461, -.102, 1.823],
      [owes, -1.241, -.374, 1.676], [shock, -1.241, -.374, 1.676],
      [nothing, -1.121, -.118, 1.546], [repeat, -1.253, -.151, 1.754],
      [useless, -1.381, -.217, -.913], [withdraw, -1.936, -.248, -half],
      [springBack, -2.519, -.299, -1.99], [46.649, -2.878, -.779, -1.179, seat(w, .55)],
      [46.703, -2.976, -.854, -1.387, seat(w, .55)])
    w.pose('kneel', 1 - ease(p, iron, indifferent))
    if (p < 46.703) {
      w.pivot.position.y += .293 * leap
      w.pose('sit', ease(p, springBack, 46.667))
    } else {
      const u = ease(p, 46.703, bed + .046)
      sitUp(w, 'wendy', 1 - buried, .214 * (1 - u), .326 * (1 - u), (-1.387 - half) * (1 - u))
    }
    n.wendy.tuck(.962 * buried + 1.038 * drawn)
    w.mood.bend = .168 * peak(p, start, iron, think) + .227 * peak(p, shock, conceit, nothing) -
      .125 * peak(p, repeat, useless, springBack)
    w.mood.tilt = -.19 * warmth + .157 * peak(p, little, dance, repeat) - .062 * secret
    w.mood.shake = -.238 * peak(p, nothing, little, dance) + .136 * secret
    w.mood.smile = .184 * (1 - ease(p, confess, shock)) + .364 * warmth - .38 * offence + .266 * ease(p, girl, twenty)
    w.mood.brow = .629 * peak(p, cocky, shock, conceit) - .584 * offence + .344 * secret
    w.mood.flush = .536 * offence + .179 * leap
    w.mood.lids = .698 * peak(p, cover, blankets, eager) + .196 * drawn
    w.mood.grief = .233 * peak(p, little, repeat, springBack)
    w.mood.nod = .156 * peak(p, shock, conceit, nothing) - .173 * peak(p, repeat, useless, springBack)
    w.watch(a, (1 - ease(p, useless, withdraw)) * ease(p, iron, indifferent))
    w.watch(vec(.038, .04, -.917), 1 - ease(p, iron, indifferent))
    a.route(p, [start, workStand.x, workStand.z, -1.306], [think, workStand.x, workStand.z, -1.306],
      [spring, -.348, -.85, -1.27], [glee, .388, -.416, .22],
      [42.514, .812, .168, 1.47], [forgotten + .047, .473, .417, 2.838],
      [owes + .013, -.133, .127, -1.764], [himself, -.236, -.137, -.808],
      [song, -.031, -.528, -.803], [me, .136, -.321, -.79],
      [fascination, .221, -.602, -1.294], [shock, .221, -.602, -1.294],
      [nothing, -.249, -.156, -1.628], [little, -.249, -.156, -1.628],
      [dance, .402, .283, 1.069], [45.964, .527, 1.068, 2.358],
      [useless, .037, .593, -2.371], [springBack, -.633, .088, -1.859],
      [blankets, -1.496, -.374, -1.824], [feign, -1.496, -.374, -1.824],
      [away, -.714, -1.674, 2.778], [failed, -.663, -2.441, 2.657],
      [sit, -1.709, -.542, -.71], [sit + .04, -2.45, -.78, 0, seat(a, .55)])
    let airborne = 0, impact = 0
    for (const [from, to, h] of bounds) {
      const u = ramp(p, from, to), arc = 4 * u * (1 - u)
      airborne += arc
      a.pivot.position.y += h * arc
      impact += peak(p, to - .009, to, to + .012)
    }
    a.pivot.position.y += .304 * sin(pi * ramp(p, sit, sit + .04))
    a.pose('jump', airborne)
    a.pose('crouch', .431 * impact + .351 * peak(p, owes, himself - .023, clever))
    a.pose('sit', settled)
    a.mood.bend = .419 * peak(p, owes, himself - .017, clever) - .165 * urge +
      .189 * peak(p, call, help, eager) + .164 * peak(p, eager, voice, girl)
    a.mood.twist = -.361 * wait - .594 * settled * (1 - ease(p, voice, twenty))
    a.mood.lean = -.241 * airborne * sin(5.1 * t) + .14 * peak(p, call, eager, girl)
    a.mood.nod = -.247 * urge - .204 * peak(p, fascination, cocky, shock)
    a.mood.smile = .491 + .316 * hold(p, spring, glee, dance, blankets) - .373 * wait -
      .314 * peak(p, tap, call, eager) - .32 * ease(p, girl, twenty)
    a.mood.brow = .438 * airborne + .26 * warmth - .432 * peak(p, nothing, little, dance) +
      .439 * peak(p, failed, call, eager)
    a.mood.jaw = .237 * airborne
    a.mood.flush = .468 * peak(p, spring, song, confess)
    a.mood.tilt = .138 * warmth - .21 * peak(p, call, help, voice) + .148 * peak(p, voice, girl, twenty)
    gaze(d, p, a, vec(.279, .051, -.684), [spring, vec(.819, 1.44, .237)],
      [owes, a.local(.018, .093, .242)], [clever, vec(-1.947, 2.26, -.48)],
      [me, w], [dance, vec(.266, 1.09, .728)], [useless, w], [feign, n.latch], [away, w])
  })
  d.contact(p => {
    w.hand('right', w.local(.196 - .438 * ease(p, start, think), .563, .373), peak(p, start, iron, think), .077, .041, down())
    w.hand('right', w.local(-.221, 1.263, .478), peak(p, forgotten, owes, himself), .095, .043, up())
    w.hand('right', w.at('chest', .014, .113, .114), peak(p, cocky, shock, conceit), .336)
    w.hand('right', w.local(-.344, 1.265, .352), peak(p, conceit, nothing, little), .027, .01, up())
    w.hand('right', w.local(-.224, 1.277, .301), peak(p, dance, repeat, useless), .773, .021)
    const covered = high(p)
    outstretched(w, half, hold(p, 46.703, 46.789, 46.812, 46.854))
    gather(w, hold(p, 46.751, cover, blankets, 47.073) + .743 * peak(p, help, eager, voice))
    if (covered) w.part('head').rotateY(.212 * covered * peak(p, help, eager, voice))
    a.hand('right', a.at('chest', -.082, .123, .146), peak(p, himself - .062, himself, clever), .247)
    a.hand('left', a.at('hips', .173, .049, .021), hold(p, himself, clever, song, me), .438)
    a.hand('right', a.local(-.296, 1.789, .177), peak(p, clever, song, me), .776, .018)
    for (const k of [-1, 1]) {
      a.hand(k < 0 ? 'right' : 'left', a.at('chest', k * .139, .134, .146), peak(p, song, me, confess + .364) +
        .773 * peak(p, 43.278, fascination, cocky), .76, .619)
    }
    a.hand('right', a.local(-.164, 1.401, .343), peak(p, little, 45.334, dance), .836, .624)
    const tapFoot = hold(p, sit + .032, tap - .012, tap + .017, foot + .013)
    const lift = 1 - peak(p, tap - .014, tap, tap + .023)
    const sole = vec(-.003, -.079, .113).multiplyScalar(a.scale).applyQuaternion(rotation(.094, -half))
    const ankleAt = quilt().sub(sole)
    ankleAt.y += .069 * lift
    ankle(a, 'R', ankleAt, tapFoot, .094, -half)
    a.hand('right', a.at('chest', .05, .129, .146), peak(p, call, help, eager), .19)
    a.hand('right', a.local(-.296, 1.057, .308), peak(p, voice, girl, twenty), .833, .034)
    for (const k of [-1, 1]) {
      const lift = peak(p, girl, 47.957, 47.976) + peak(p, 47.976, 47.988, 48)
      a.hand(k < 0 ? 'right' : 'left', a.local(.283 * k, 1.067, .343), lift, .028, .021, vec(0, .28, 1))
    }
  })
  mending(r, stitches(d))
}
