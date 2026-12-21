import { ease, hold, peak, ramp, vec } from '../direction'
import { breast } from './bed'
import { atKit, bindles, pickups } from './bindles'
import { glance, half, ledge, lost, mark, onCouch, up, type Boy, type Company, type Mark } from './company'
import { rush } from './invitation'
import { reeds } from './reeds'
import { water } from './water'

export const leaving: Record<Boy | 'wendy' | 'peter', Mark> = {
  peter: [2.773, .574, -1.263], wendy: [1.799, .783, 1.83],
  curly: [-1.963, 2.23, 1.925], twin1: [-1.716, 1.392, 1.714], twin2: [-1.329, .503, 1.477],
  tootles: [-.617, -.454, 1.154], nibs: [.327, -.811, 1.028], slightly: [.013, 1.848, 2.009],
  john: [1.569, 2.254, 2.591], michael: [1.107, 1.487, 2.179],
}
const audience: Record<Boy, Mark> = {
  curly: [-2.109, 2.497, 2.06], twin1: [-1.574, 3.088, 2.284], twin2: [-.922, 3.284, 2.343],
  tootles: [-.038, 3.154, 2.473], nibs: [.838, 3.318, 2.636], slightly: [1.619, 3.206, 2.947],
  john: [3.216, 1.689, -3.008], michael: [2.856, 2.365, 3.02],
}

/** At the far turn Peter shortens a stride to change leading foot. The
 * last skip nearly checks Wendy and leaves her coaxing from his elbow. */
function skips({ peter }: Company, p: number) {
  const bounds = [
    [.25, .288, .14], [.311, .358, .207], [.37, .406, .129], [.447, .499, .231],
    [.512, .549, .145], [.578, .616, .132], [.635, .684, .186], [.74, .778, .108],
    [.783, .826, .186], [.873, .917, .158], [.942, .978, .091],
  ]
  for (const [start, end, height] of bounds) {
    const u = ramp(p - 108, start, end)
    if (u <= 0 || u >= 1) continue
    const lift = 4 * u * (1 - u)
    peter.pivot.position.y += height * lift
    peter.pose('jump', .32 * lift)
    peter.mood.swing += .379 * lift
    peter.mood.lean += .069 * Math.sin(2 * Math.PI * u)
    peter.mood.nod += .083 * lift
  }
}

export function medicine(c: Company) {
  const { d, wendy: w, peter, tink, john, michael: m, twin1, twin2, nibs, curly, tootles, slightly } = c
  d.s.view(3.225, -2.544, 3.182, -.322, 1.061)
  mark(d, 'Wendy’s medicine', false, p => w.at('head', 0, .28, 0).lerp(ledge(), .78 * hold(p, 103, 103.26, 103.9, 104)))
  d.guide(peter, undefined, true)
  for (const name of lost) c[name].look(name)
  const satisfied = d.cue(d.start, 'Wendy mistakes the silence for agreement.')
  const right = d.word(103, 'everything right', 'She smiles past the six running backs and heads for the ledge.')
  const dose = d.word(103, 'medicine before', 'Peter glances at the cup and steps out of her way.')
  const reach = d.word(103, 'She loved', 'Take the green bottle; Nibs and Curly take their bundles.')
  const large = d.word(103, 'undoubtedly', 'Pull the cork with the other hand.')
  const pour = d.word(103, 'too much', 'A decidedly overlarge helping.')
  const clear = d.word(103, 'only water', 'The clear column thins as Slightly hoists his load.')
  const glass = d.word(103, 'out of a bottle', 'Right the bottle with a snap.')
  const shake = d.word(103, 'shook the bottle', 'A short hard shake from the elbow.')
  const one = d.word(103, 'counted', 'One. Move the lips quite silently at the first ripple.')
  const two = d.word(103, 'the drops', 'Two. A separate ring on the surface of the cup.')
  const quality = d.word(103, 'medicinal quality', 'Press the cork home and admire the prescription.')
  const occasion = d.word(103, 'occasion', 'Put the bottle down on the far side of the ledge.')
  const offer = d.word(103, 'did not give', 'Take the little handle. Peter is not reaching for it.')
  const ready = d.word(103, 'prepared it', 'The china returns to the wood. He will have to take it himself.')
  const see = d.word(103, 'saw a look', 'The indifference on his face stops her hand.')
  const sink = d.word(103, 'heart sink', 'Her shoulders drop, then she begins to tremble.')
  const things = d.cue(104, 'Ask him to fetch his things with the empty hand.')
  const shakeAgain = d.word(104, 'shaking', 'The same little movement that shook the bottle now shakes her.')
  const no = d.cue(105, 'Peter takes a great deal of trouble to appear uninterested.')
  const deny = d.word(105, 'not going', 'Look up just long enough to make sure it hurts.')
  const insist = d.cue(106, 'One little step towards him.')
  const refuse = d.cue(107, 'One answering step away.')
  const prove = d.cue(108, 'Peter examines the length of the cleared floor.')
  const skip = d.word(108, 'skipped', 'Take the reeds out of the leaves on the first spring.')
  const turn = d.word(108, 'the room', 'Swerve at the sewing stool.')
  const play = d.word(108, 'playing gaily', 'Set the first cane against the lip. The fifth, then the turn.')
  const pipes = d.word(108, 'heartless pipes', 'A quick change of leading foot as he passes Wendy.')
  const run = d.word(108, 'run about', 'She gathers up one side of the cloak and runs in earnest.')
  const dignity = d.word(108, 'undignified', 'Miss him at the turn. Recover the balance on the other foot.')
  const coax = d.cue(109, 'Close enough to catch his sleeve, but not the instrument.')
  const mother = d.word(109, 'mother', 'She tries one last inducement.')
  const remember = d.cue(110, 'Lower the reeds without looking at her.')
  const miss = d.word(110, 'no longer missed', 'His hand rests briefly where the tune had been.')
  const alone = d.word(110, 'without one', 'The floor opens out before him. Turn for the waiting boys.')
  const bad = d.word(110, 'bad points', 'Count the disadvantages, one by one.')
  const decisive = d.cue(111, 'Two cuts of his hand, in different directions.')
  const perhaps = d.word(111, 'perhaps', 'Try the stoop of the old man he will not be.')
  const old = d.word(111, 'was old', 'Look down at the bent back with horror.')
  const small = d.word(111, 'little boy', 'Up to his own proper height. Mark it with a flat hand.')
  const fun = d.word(111, 'have fun', 'His teeth show, but there is nobody to join him.')
  const but = d.cue(112, 'Her unfinished protest is already in the air.')
  const last = d.cue(113, 'He lowers the hand between them. That is final.')
  const way = vec(-2.25, 1.09, -.14)
  const point = vec(2.371, 1.032, 1.299)

  d.block((p, time) => {
    w.route(p, [satisfied, ...rush.wendy], [right, 3.091, .618, 2.216], [dose, 3.609, -.239, 2.437],
      [reach, 3.732, -.668, half], [pour, 3.762, -.641, half],
      [quality, 3.762, -.641, half], [occasion, 3.745, -.643, half], [see, 3.745, -.643, half],
      [sink, 3.671, -.539, -.592], [shakeAgain, 3.481, -.576, -1.477],
      [deny, 3.483, -.555, -1.649], [insist + .31, 3.324, -.52, -1.603],
      [prove, 3.324, -.52, -1.603], [skip, 3.111, -.231, -.936],
      [play, 1.064, .231, -1.259], [108.564, -.437, .26, -.993],
      [pipes, -.613, .613, .6], [run, .557, 1.037, 1.304], [108.812, 1.835, 1.304, .574],
      [108.864, 1.458, 1.705, -1.829], [dignity, .069, 1.074, -1.791],
      [coax, -.764, .936, -2.241], [mother, -.926, .699, -2.424],
      [remember, -.926, .699, -2.424], [miss, -.653, .915, 2.51],
      [alone, .238, .717, 1.973], [bad, 1.479, .864, 1.91], [old, 1.92, .857, 1.844],
      [fun, 2.052, .899, 1.98], [but, 2.052, .899, 1.98], [114, ...leaving.wendy])
    const measured = hold(p, right, large, ready, see)
    const tremble = hold(p, see, sink, shakeAgain, deny)
    const flutter = Math.sin(19.93 * (time - d.phase(shake)))
    const pursuit = hold(p, skip, play, dignity, coax)
    const listen = peak(p, dignity, mother, miss)
    w.mood.bend = .117 * measured + .161 * peak(p, see, sink, things) + .16 * pursuit
      - .229 * peak(p, run, dignity, coax) + .16 * listen + .101 * peak(p, fun, but, last)
    w.mood.twist = -.154 * peak(p, right, dose, reach) + .191 * peak(p, quality, occasion, offer)
      - .149 * peak(p, ready, see, sink) - .253 * peak(p, play, pipes, run)
    w.mood.lean = .03 * flutter * tremble - .231 * peak(p, run, dignity, coax)
    w.mood.tilt = .163 * peak(p, dose, reach, pour) - .145 * peak(p, shake, two, quality)
      + .195 * peak(p, sink, things, no) - .18 * listen
    w.mood.smile = .146 + .546 * hold(p, satisfied, right, quality, offer)
      - .314 * d.u(p, offer, sink) + .297 * listen
    w.mood.brow = .24 * peak(p, large, clear, glass) + .61 * peak(p, ready, see, things)
      - .38 * peak(p, things, shakeAgain, deny) + .539 * peak(p, coax, mother, remember)
    w.mood.grief = .598 * hold(p, see, sink, insist, prove) + .48 * d.u(p, miss, small)
    w.mood.tears = .338 * ease(p, ready, things)
    w.mood.flush = .311 * pursuit
    w.mood.jaw = .16 * peak(p, shake, one, two) + .184 * peak(p, one, two, quality)
    w.mood.round = .344 * peak(p, one, two, quality)
    w.mood.swing = .497 * pursuit + .29 * tremble * flutter
    glance(d, p, w, peter, [right, ledge()], [large, vec(3.967, 1.171, -.727)],
      [pour, ledge()], [shake, vec(3.978, 1.113, -.722)], [one, ledge()], [ready, peter],
      [things, vec(.913, .623, 4.143)], [shakeAgain, peter], [play, way], [pipes, peter], [last, john])

    peter.route(p, [satisfied, ...rush.peter], [right, 2.649, -.542, .168],
      [dose, 2.91, -1.288, 1.232], [pour, 3.158, -1.469, .904], [one, 3.174, -1.425, .903],
      [offer, 2.998, -1.187, .964], [ready, 2.961, -.922, .73], [sink, 2.882, -.702, -.73],
      [no, 2.796, -.62, -1.058], [deny, 2.764, -.613, .979],
      [insist, 2.764, -.613, .979], [prove, 2.352, -.596, -1.244],
      [108.187, 2.352, -.596, -1.244], [skip, .911, -.578, -1.368],
      [turn, -1.81, -.163, -.923], [play, -2.086, .312, -.071],
      [108.532, -1.419, 1.171, 1.276], [pipes, .507, 1.572, 1.331],
      [run, 2.078, 1.751, .76], [108.771, 2.236, 2.065, -.939],
      [108.843, .729, 2.293, -1.867], [dignity, -.93, 1.453, -2.339],
      [coax, -1.341, .436, -2.899], [mother, -1.263, .274, -3.62],
      [remember, -1.263, .274, -3.62], [miss, -.878, -.384, 2.077],
      [alone, .761, -.083, 1.394], [bad, 2.219, .217, 1.09],
      [decisive, 2.613, .524, .498], [perhaps, ...leaving.peter])
    skips(c, p)
    const proud = hold(p, ready, sink, deny, insist)
    const music = hold(p, skip, play, mother, miss)
    const imagine = peak(p, perhaps, old, small)
    peter.mood.brow = -.26 * measured - .347 * peak(p, offer, see, no)
      + .27 * proud - .32 * peak(p, miss, bad, perhaps) + .66 * imagine
    peter.mood.smile = .096 - .413 * peak(p, occasion, see, sink)
      + .129 * proud + .37 * music - .17 * imagine + .592 * peak(p, small, fun, last)
    peter.mood.lids = .28 * proud + .17 * music + .37 * imagine
    peter.mood.bend = -.148 * proud + .129 * peak(p, skip, pipes, dignity) + .593 * imagine
    peter.mood.tilt = .173 * peak(p, reach, clear, glass) - .213 * proud
      + .201 * peak(p, skip, turn, pipes) - .211 * peak(p, run, dignity, coax)
    peter.mood.nod = -.137 * proud + .15 * imagine - .14 * peak(p, old, small, fun)
    peter.mood.shake = -.142 * peak(p, bad, decisive, decisive + .097)
      + .134 * peak(p, decisive, decisive + .102, perhaps) - .13 * peak(p, fun, last, 114)
    peter.mood.jaw = .094 * music
    peter.mood.round = .72 * music
    peter.mood.wind = .41 * music
    glance(d, p, peter, w, [dose, ledge()], [clear, w], [shake, ledge()], [offer, w],
      [see, vec(-1.238, 1.68, -.646)], [deny, w], [refuse, way], [play, point], [run, w],
      [dignity, way], [coax, vec(-1.492, .73, -.446)], [miss, vec(.263, 1.246, -.923)],
      [alone, nibs], [decisive, w], [old, vec(2.155, .082, .448)], [small, w])

    // They are occupied, out of earshot, until Wendy has to tell them.
    const peers = [twin1, twin2, curly, nibs, tootles, john]
    for (const [i, name] of lost.entries()) {
      const a = c[name], [down, grip, rise, carry] = pickups[name]
      const [x, z] = atKit(name)
      const change = down - .027
      if (p >= change) a.wear(name)
      const [ax, az, yaw] = audience[name]
      const turn = 108.224 + .023 * i, watch = 108.567 + .026 * i
      a.route(p, [satisfied, ...rush[name]], [down - .053, x, z, 0], [carry, x, z, 0],
        [carry + .045, x, z, Math.PI], [shake, ax, az, yaw], [turn, ax, az, yaw],
        [watch, ax, az, 3.16 - .093 * (2 - i)], [109, ax, az, 3.314 + .137 * i],
        [110.483, ax, az, 3.061], [111.082 + i * .094, ...leaving[name]])
      const dress = peak(p, down - .053, change, down)
      a.mood.twist += .23 * dress + .241 * peak(p, rise, carry, shake)
      a.mood.brow += .31 * peak(p, down, grip, rise) + .273 * peak(p, turn, watch, coax)
      a.mood.smile = .284 + .283 * peak(p, rise, carry, quality) + .168 * peak(p, watch, run, mother)
      a.mood.tilt = (i % 2 ? -.197 : .141) * peak(p, shake, occasion, see)
      glance(d, p, a, vec(x, .31, z + .523), [carry, peers[i]], [quality, w],
        [sink, peers[i]], [turn, peter], [coax, w], [alone, peter], [small, w])
    }
    for (const name of ['john', 'michael'] as const) {
      const a = c[name], [x, z, yaw] = audience[name]
      a.route(p, [satisfied, ...rush[name]], [dose, ...audience[name]], [prove, x, z, yaw],
        [turn, x, z, -1.949], [coax, x, z, -1.149], [miss, x, z, -1.772],
        [decisive, ...leaving[name]])
      glance(d, p, a, nibs, [pour, slightly], [shake, w], [quality, name === 'john' ? m : john],
        [skip, peter], [dignity, w], [bad, peter])
      a.mood.bend = .122 * peak(p, satisfied, dose, reach) - .157 * peak(p, run, dignity, coax)
    }
    m.mood.tilt = .216 * peak(p, glass, shake, occasion)
    john.mood.brow = -.421 * peak(p, see, things, prove)
    onCouch(tink, 1)
    tink.watch(peter)
    tink.mood.glow = .54 + .23 * music
    tink.mood.tilt = .219 * peak(p, sink, deny, skip)
    tink.mood.smile = .314 * music
  })
  d.contact((p, time) => {
    const finger = Math.sin((time - d.phase(shake)) * 19.93)
    const shakeHand = hold(p, sink, things, shakeAgain, no)
    w.hand('right', w.local(-.368, 1.06 + .028 * finger, .32), shakeHand, .563, .131)
    peter.hand('right', peter.at('armL', .011, -.123, .086), peak(p, see, no, deny), .271)
    w.hand('left', w.at('thighL', .146, -.017, .082), peak(p, pipes, run, dignity), .671)
    w.hand('right', w.local(-.295, 1.168, .467), peak(p, run, dignity, coax), .151)
    w.hand('right', peter.at('elbowR'), peak(p, coax, mother, remember), .38)
    peter.hand('right', breast(peter), peak(p, remember + .35, miss + .182, bad), .067)
    peter.hand('right', peter.local(-.23, 1.154, .417), peak(p, alone, bad, decisive), .621, .039)
    peter.hand('right', peter.local(-.46, 1.12, .322), peak(p, bad, decisive, decisive + .101), .092)
    peter.hand('left', peter.local(.338, 1.253, .289), peak(p, decisive, decisive + .117, perhaps), .121)
    peter.hand('right', peter.at('head', -.054, .25, .013), peak(p, old, small, fun), .068, .11, vec(0, -1, 0))
    peter.hand('left', peter.local(.336, 1.319, .421), peak(p, but, last, 114), .044)
    w.hand('right', w.local(-.112, 1.182, .422), peak(p, fun, but, last), .169, .128, up())
    for (const name of lost) {
      const a = c[name], [down] = pickups[name]
      const fasten = peak(p, down - .053, down - .027, down)
      a.hand('left', a.at('neck', .016, -.042, .115), fasten, .67)
      a.hand('right', breast(a), fasten, .414)
    }
    slightly.hand('left', slightly.local(.126, 1.149, .263), peak(p, glass, quality, see), .73)
    twin1.hand('right', twin2.at('elbowR'), peak(p, occasion, see, things), .293)
  })
  water(c, { reach, pour, shake, one, two, quality, offer, ready, see })
  reeds(c, skip, play, remember)
  bindles(c)
}
