import { ease, hold, peak, point, ramp, vec, type Performer } from '../direction'
import { ankle, eyes, glance, glide, mark, stumble, type Room } from './room'

const { PI, sin } = Math

// Each child grips the brass on the inboard, downstage post of their
// own bed. These are also their departure marks in the next visit.
export const perches = {
  wendy: [-2.401, -.941, .818],
  michael: [-2.352, .979, .796],
  john: [2.387, 2.348, -.792],
} as const

export type Child = keyof typeof perches
const children = ['wendy', 'michael', 'john'] as const

export function post(r: Room, child: Child, effort: number, closure = 1) {
  const ball = point(r.n[child].post, 0, -.041, 0)
  const side = child === 'john' ? 'right' : 'left'
  r[child].hand(side, ball, effort, .878 * closure, .617 * closure, vec(0, -.86, .29))
}

// A takeoff without dust has finite support, lift and fall. Put the apex
// early for the bed leap; it is a much longer way down on the far side.
function jump(a: Performer, p: number, from: number, to: number, height: number, descent = 0) {
  if (p <= from || p >= to) return
  const u = ramp(p, from, to)
  const off = sin(PI * u)
  a.pivot.position.y += 4 * height * u * (1 - u) + descent * u * (1 - u)
  a.pose('jump', off * .823)
  a.mood.bend += .127 * off
  a.mood.wind = off * .347
}

export function lesson(r: Room) {
  const { d, n, wendy, peter, john, michael, tink } = r
  d.s.view(.456, 4.309, .01, -2.383, 1.305)
  d.guide(john)
  mark(d, 'Flying lessons', p => eyes(p < 159.361 || p > 161.02 && p < 163 ? peter : john))
  d.cue(d.start, 'One eye and a piece of white nightshirt appear between the two drapes.')
  const room = d.word(153, 'nursery', 'John widens the crack and listens. No paws on the landing.')
  const safe = d.word(154, 'all right', 'The head comes through, then the shoulders, then the rest of John.')
  const emerge = d.word(154, 'emerging', 'He lets the cloth slide over his wrist. The other children follow him out.')
  const really = d.word(154, 'really fly', 'John turns to challenge Peter. Wendy lets the curtain fall back.')
  const lift = d.word(155, 'answer', 'Peter rises without even bending a knee.')
  const go = d.word(155, 'flew around', 'Half a turn to starboard, one hand lower than the other.')
  const turnOn = d.word(155, 'room', 'Turn the gas cock in passing. The room springs into colour.')
  const mantel = d.word(155, 'mantelpiece', 'Touch one foot to the marble shelf and push sideways off it.')
  const topping = d.word(156, 'topping', 'Both boys turn to follow, nearly falling over their own feet.')
  const sweet = d.word(157, 'sweet', 'Wendy’s clap, and the glider turns back on his own wake.')
  const boast = d.word(158, 'I am sweet', 'An absurdly grand bow in mid-air; then stop, hanging quite still.')
  const easy = d.word(159, 'easy', 'All three look down at their feet to see where to start.')
  const tryIt = d.word(159, 'tried', 'Wendy springs first, John with more vigour, Michael just too late.')
  const floor = d.word(159, 'floor', 'Three very ordinary landings. Michael has to put a hand down.')
  const again = d.word(159, 'then', 'They run to the sides of their own beds for the advantage of height.')
  const beds = d.word(159, 'beds', 'Step up with a hand on the post; gather the hem clear of the toes.')
  const fail = d.word(159, 'always', 'Leap off the long edges, arms outstretched, doing everything Peter did.')
  const down = d.word(159, 'down', 'The fall goes on longer than any of them supposed. John sinks onto one knee.')
  const knee = d.word(160, 'rubbing', 'Press both sides of the offended knee and rub away the sting.')
  const think = d.word(161, 'think', 'Peter touches one temple. Three chins come up.')
  const thoughts = d.word(161, 'lovely wonderful', 'Wendy squeezes her eyes shut. Michael touches both temples for luck.')
  const air = d.word(161, 'air', 'Peter uncurls and floats straight up.')
  const show = d.word(162, 'again', 'Slide across the room like a swallow; barely move the feet.')
  const nippy = d.word(163, 'nippy', 'John traces the flight with an index, unable to keep up.')
  const slowly = d.word(163, 'slowly', 'His hands make a reducing distance, asking Peter to slow down.')
  const slow = d.word(164, 'slowly', 'Make a very slow change of bank. Let them see the trailing foot.')
  const fast = d.word(164, 'quickly', 'A sudden dart back to the starting place.')
  const gotIt = d.word(164, 'got it', 'John throws up both hands in triumph and tries the movement backwards.')
  const no = d.word(164, 'had not', 'Catch himself on a shin again. Peter watches, much too innocent.')
  const inch = d.word(164, 'inch', 'The other two try to float on tiptoe and come straight down on their heels.')
  const two = d.word(164, 'two syllables', 'Michael marks out two beats on his fingers as they scramble up again.')
  const alphabet = d.word(164, 'A from Z', 'The three stand on the mattresses waiting. Peter hides a smile and one palm.')

  // Offset the impulses and give each child their own run-up and landing.
  const trials = [
    { who: 'wendy', offset: -.019, jump: .115, launch: [-2.78, -.826], ground: [-2.74, -.294], gaze: .91 },
    { who: 'michael', offset: .029, jump: .069, launch: [-2.777, 1.034], ground: [-2.79, 1.575], gaze: 1.96 },
    { who: 'john', offset: 0, jump: .162, launch: [2.738, 1.791], ground: [2.661, 1.182], gaze: -1.93 },
  ] as const
  d.block(p => {
    const slit = 1 - ease(p, room, emerge)
    n.curtains(.808 * slit + ease(p, really, lift), .081 * peak(p, room, safe, really))
    const light = ease(p, turnOn - .018, turnOn + .024)
    n.gas(light)
    n.fire(.174 + .706 * light)
    const launch = ease(p, lift, go)
    const witness = hold(p, show, nippy, slowly, fast)
    glide(d, peter, p,
      [emerge, .81, 0, -4.04, -.513, 0, 0],
      [really, .464, 0, -2.053, .172, 0, 0],
      [lift, .521, 0, -1.932, .124, 0, 0],
      [go, 1.327, .71, .714, 1.123, .86, -.391],
      [turnOn, 3.657, .401, -.742, 1.974, .105, -.024],
      [155.694, 3.63, .894, -1.539, 3.057, .22, -.221],
      [mantel, 3.771, 1.327, -2.043, -1.777, .143, .067],
      [155.84, 3.409, 1.707, -2.154, -1.587, .666, .091],
      [topping, -.38, 1.684, -1.831, -1.156, 1.162, .372],
      [sweet, -1.859, 1.076, .221, .093, .712, .697],
      [158.184, .194, 1.396, 1.951, 2.966, .421, .103],
      [boast, .036, 1.143, .939, -2.931, .231, -.06],
      [easy, -.019, .724, .772, -3.034, .097, .011],
      [floor, -.119, .68, -.248, 2.214, .194, .111],
      [beds, .076, .667, .054, 1.619, .092, -.111],
      [down, .475, .65, .387, 1.137, .141, -.071],
      [knee, 1.025, .098, .711, 1.291, .136, -.042],
      [think, .694, 0, .417, 1.025, 0, 0],
      [thoughts, .687, 0, .41, .174, 0, 0],
      [air, .58, 1.367, .077, -1.197, .359, .18],
      [show, -1.851, 1.852, .051, .73, 1.078, .531],
      [nippy, 1.671, 1.624, -.163, 1.981, .811, -.158],
      [slowly, 1.044, 1.149, -.76, -1.287, .321, -.228],
      [slow, .552, 1.337, -.71, -.992, .877, .337],
      [fast, -1.439, 1.093, .421, 2.319, .649, .524],
      [gotIt, .186, .991, .523, 1.76, .339, -.054],
      [no, .667, .73, .481, 1.015, .13, .083],
      [two, -.094, .648, .083, .517, .172, -.167],
      [alphabet, 0, .481, .16, -1.758, .086, .031])
    peter.fly(launch - hold(p, knee - .118, think, thoughts, air), .086)
    if (p < lift) peter.stride(2.077 * d.u(p, emerge, really), hold(p, emerge, 154.452, 154.769, really))
    peter.mood.bend = .486 * peak(p, sweet, boast, easy) + .151 * peak(p, down, knee, think)
    peter.mood.smile = .26 + .418 * peak(p, topping, boast, floor) + .219 * peak(p, no, inch, alphabet)
    peter.mood.wind = .68 * launch + .23 * peak(p, slow, fast, gotIt)
    peter.mood.tilt = .117 * witness + .218 * peak(p, no, inch, two)
    glance(peter, john, [n.tap, peak(p, go, turnOn, mantel)], [wendy, peak(p, topping, sweet, boast)],
      [michael, peak(p, floor, beds, down)])

    for (const spec of trials) {
      const a = r[spec.who], k = spec.offset, [x, z] = spec.launch, [fx, fz] = spec.ground
      const side = spec.who === 'john' ? -1 : 1
      const [px, pz, facing] = perches[spec.who]
      const runUp = again + k - .026, atBed = beds + k, off = fail + k, land = down + k
      const ready = ramp(p, 164.734 + k, alphabet)
      const yaw = side === 1 ? 0 : PI
      if (p < easy) {
        if (a === john) john.route(p, [153, .037, -4.038, .015], [safe, .021, -3.778, .17],
          [emerge, .085, -3.097, .247], [really, 1.193, -1.309, -2.25],
          [go, 1.144, -.107, 1.237], [mantel, 1.082, .341, 2.287], [topping, .893, .561, -2.791],
          [sweet, .778, .451, -1.483], [boast, 1.131, .747, -1.328], [easy, 1.31, .747, -1.247])
        if (a === wendy) wendy.route(p, [emerge, -1.15, -4.032, .386],
          [154.65, -.839, -3.758, .31], [lift, -.894, -1.59, .53], [mantel, -.774, -1.046, 1.628],
          [topping, -.98, -1.012, 1.922], [sweet, -1.186, -1.146, -.367], [easy, -1.286, -.614, .76])
        if (a === michael) michael.route(p, [154.524, -.519, -4.047, -.043],
          [really, -.264, -2.57, .136], [lift, -.176, -1.154, .626], [mantel, -.717, .034, 1.899],
          [topping, -1.017, .518, 2.851], [sweet, -1.113, .584, -1.392], [easy, -1.158, .859, 1.29])
      } else {
        const first = a === john ? [1.31, .747, -1.247] : a === wendy ? [-1.286, -.614, .76] : [-1.158, .859, 1.29]
        a.route(p, [easy, first[0], first[1], first[2]], [floor + k, first[0], first[1], first[2]],
          [runUp, fx, fz, yaw + PI], [atBed, x, z, yaw, .566],
          [off, x, z, yaw, .566], [land, fx, fz, yaw],
          [160.07, fx, fz, spec.gaze], [164.734 + k, fx, fz, yaw + PI], [alphabet, px, pz, facing, .564])
        const crouch = peak(p, easy, tryIt + k, floor + k)
        a.pose('crouch', .74 * crouch + .31 * peak(p, atBed, off, land))
        jump(a, p, tryIt + k, floor + k, spec.jump)
        jump(a, p, runUp, atBed, .164)
        jump(a, p, off, land, .084, .566)
        stumble(a, p, floor + k, floor + k + .021, runUp)
        stumble(a, p, land, land + .039, 160.07)
        a.pose('crouch', ready)
        if (a === john) {
          a.pose('kneel', hold(p, down + .039, 160.07, knee + .14, think))
          a.mood.bend += .246 * peak(p, down, knee, think)
          jump(a, p, gotIt, no, .166)
          stumble(a, p, no, no + .026, inch)
        } else {
          const tryAgain = peak(p, gotIt, inch + k, two)
          a.pose('yearn', tryAgain)
          a.pivot.position.y += .037 * tryAgain
        }
      }
      a.mood.lids += .56 * peak(p, think, thoughts, air) + .18 * peak(p, lift, turnOn, mantel)
      a.mood.tilt = k * 6 * peak(p, go, topping, sweet)
      a.mood.smile += .44 * peak(p, mantel, a === wendy ? sweet : topping, easy) + .21 * peak(p, fast, gotIt, no)
      a.mood.brow = .49 * peak(p, safe, really, lift) - .22 * peak(p, down, knee, think)
      a.mood.pupil = 3.41 - 1.38 * light
      glance(a, peter, [vec(fx, .041, fz), peak(p, boast, easy, tryIt) + peak(p, floor, runUp, off)],
        [r.n[spec.who].post, peak(p, inch, two, alphabet)])
    }
    glide(d, tink, p,
      [safe, .428, 1.486, -4.024, -.319, .14, .186],
      [really, -.077, 1.864, -1.416, .313, .642, .172],
      [turnOn, 1.356, 1.642, -.277, 1.147, .745, -.29],
      [topping, 1.055, 2.567, -1.052, -1.09, .488, .213],
      [boast, -1.162, 2.284, 1.265, .853, .329, -.219],
      [beds, -1.635, 1.812, 1.326, -1.663, .574, .167],
      [knee, 2.042, 1.22, .592, .614, .381, -.278],
      [show, .313, 2.396, -1.017, -.93, .357, .138],
      [fast, -.67, 2.117, .848, .849, .264, .228],
      [alphabet, .687, 1.878, -.59, -.95, .433, .089])
    tink.fly(.847, .413)
    tink.watch(peter)
    tink.mood.glow = .14 + .841 * ease(p, room, emerge)
  })
  d.contact(p => {
    john.hand('left', vec(.167, .947, -3.561), hold(p, 153, room, safe, emerge), .64)
    peter.hand('right', point(n.tap), peak(p, go, turnOn, 155.688), .87)
    const marble = point(n.mantel)
    ankle(peter, 'L', marble.add(vec(.091, .068, .027)), peak(p, 155.686, mantel, 155.843))
    peter.hand('right', peter.at('eyeR', -.054, .056, .009), peak(p, knee + .23, think, air), .76, .028)
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left'
      const clap = peak(p, topping, sweet, boast)
      wendy.hand(side, wendy.at('chest', k * (.133 - clap * .116), .103, .238), clap, .136, .07)
      const rub = hold(p, down + .08, 160.06, knee + .174, think)
      john.hand(side, john.at('calfL', k * .074, .036 + .036 * sin(d.phase(p) * 12.1), .055), rub, .32)
      michael.hand(side, michael.at(k < 0 ? 'eyeR' : 'eyeL', k * .053, .05, .007), peak(p, think, thoughts, air), .77, .079)
      john.hand(side, john.at('chest', k * .061, .164, .321), peak(p, nippy, slowly, slow), .154, .083)
    }
    john.hand('left', peter.at('hips'), peak(p, show, nippy, slowly), .761, .039)
    michael.hand('right', vec(-1.184, .05, .976), peak(p, floor + .032, floor + .058, again), .13)
    michael.hand('left', michael.at('chest', .132, .083 + .057 * sin(4 * PI * ramp(p, inch, two)), .262),
      peak(p, inch, two, alphabet), .652, .044)
    for (const child of children) post(r, child, ease(p, 164.787, alphabet))
  })
}
