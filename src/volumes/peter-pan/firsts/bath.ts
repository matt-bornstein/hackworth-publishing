import { paint } from '../../../furniture/finishes'
import { sequence, signs, tau } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { inArms, ride } from './riders'
import { eyes, focus, half, nurse, pi, piece, seat, type Nursery } from './room'

const { sin, cos } = Math

/** A bolster made into a baby by tying two coat ribbons crosswise. */
function playingHouse(d: Direction) {
  return piece(d.s.live, 'The children’s swaddled doll', m => {
    const lawn = paint('batiste', 0xf5ead7), blue = paint('damask', 0x5c91a4)
    m.bead(lawn, [0, 0, 0], [.171, .071, .075], 52, 23)
    const faces = paint('satin', 0xf3d4aa)
    m.bead(lawn, [-.123, .034, 0], [.072, .063, .074], 29, 16)
    m.bead(faces, [-.118, .064, .016], [.047, .045, .052], 24, 18)
    for (const k of signs) {
      m.bead(blue, [-.124, .107, .015 + .016 * k], .0034)
      m.at([.017, 0, 0], [.01, .58 * k, 0], () => {
        m.patch(blue, 33, 8, (u, v) => [v * .023, .071 * cos(tau * u), .083 * sin(tau * u)], true)
      })
    }
    m.tube(blue, [[-.105, .106, .005], [-.102, .106, .011], [-.105, .106, .024]], .0016, 6, 10)
    m.tube(lawn, sequence(84, i => {
      const a = i * tau / 84
      return [-.121 + .057 * cos(a), .086 + .005 * sin(19 * a), .013 + .058 * sin(a)]
    }), .004, 7, 0, true)
  })
}

export function bath(d: Direction, n: Nursery) {
  d.cue(19, 'Two on the big cushion, a nurse at their feet; even the most ordinary detail is precious.')
  const empty = d.word(19, 'empty nursery', 'Look once along the line of beds, west, east, west.')
  const evening = d.word(19, 'It had begun', 'The recollection takes over. Children on the rug again, the dog off through the west opening.')
  const water = d.word(19, 'putting on the water', 'A turn of the star-shaped tap with her mouth; both valves open. Come back for the passenger.')
  const lift = d.word(19, 'carrying him', 'Nana crouches beside him. A little climb, knees wide, hands on the great ruff.')
  const back = d.word(19, 'on her back', 'Stand up with Michael astride; begin the slow journey back through the bathroom door.')
  const object = d.word(20, 'won’t go to bed', 'A shout into her left ear; she keeps a perfectly level gait.')
  const word = d.word(20, 'last word', 'He twists round in the saddle to appeal to John.')
  const clock = d.word(20, 'six o’clock', 'Point to the clock. Each syllable rides a paw-fall.')
  const love = d.word(20, 'shan’t love you', 'The pointing hand comes back down to hold on tighter.')
  const bathed = d.word(20, 'be bathed', 'Stop beside the tub, let him slide down to the bath mat. Not a button undone onstage.')
  const come = d.word(21, 'come in', 'The door opens and the late light picks out the white gown.')
  const early = d.word(21, 'dressed early', 'Pause on the threshold, arranging the skirt for the little admirer.')
  const admired = d.word(21, 'loved to see', 'Wendy leaves John in charge of the swaddling.')
  const necklace = d.word(21, 'necklace', 'Her mother touches the drop of the necklace.')
  const bracelet = d.word(21, 'bracelet', 'Then turn the left wrist to show the other jewel.')
  const loan = d.word(21, 'loan of it', 'Wendy slips a finger under the borrowed bangle, delighted that it fits.')
  d.cue(22, 'John calls the players back, taking on all the dignity of his father.')
  const birth = d.word(22, 'Wendy’s birth', 'Present a tightly swaddled bundle to the lady of the house.')
  const happy = d.word(23, 'happy to inform', 'One precise bow before delivering the news.')
  const mother = d.word(23, 'now a mother', 'Give her the bundle and withdraw the fingers from underneath it.')
  const dance = d.word(24, 'danced with joy', 'Turn once clasping the doll; her mother claps in answer.')
  const johnBorn = d.word(25, 'John was born', 'Back in the same arms with considerably greater ceremony.')
  const pomp = d.word(25, 'extra pomp', 'One forefinger raised to mark the importance of the occasion.')
  const enter = d.word(25, 'came from his bath', 'Michael, warm, dry and in nightclothes, comes through the bathroom door.')
  const ask = d.word(25, 'ask to be born', 'Hurry to the game with two hands supplicating.')
  const no = d.word(25, 'did not want', 'John keeps one hand on the bundle and puts up the other like a closed door.')
  const nobody = d.word(26, 'Nobody wants me', 'The small hands drop; the chin begins to go.')
  const lady = d.word(26, 'lady in the evening-dress', 'Mary cuts between them and drops to eye level.')
  const claim = d.word(27, 'I do', 'Two hands open to him alone.')
  const third = d.word(27, 'third child', 'Lift the third finger, then spread the arms wider.')
  const girl = d.word(28, 'or girl', 'Michael holds himself very still, quite sure the answer will be wrong.')
  d.cue(29, 'She nods, delighted by this easy question.')
  const jump = d.word(30, 'leapt', 'A running half-step; take the weight as his feet come off the mat.')
  const catchAt = d.word(30, 'her arms', 'Settle one arm under him, the other across his back. He gets his arms round her neck.')
  const little = d.word(30, 'little thing', 'Turn the whole weight in her arms, once. John drops his officious finger.')
  const last = d.word(30, 'last night', 'Hold close as the word last falls. The dog looks in from the other room.')

  const mary = d.actor('maryWaiting', 2.388, -2.164).look('maryEvening')
  const george = d.actor('georgeWaiting', 2.787, -1.953)
  const michael = d.actor('michaelSchool', -3.28, 1.706).look('michael')
  const john = d.actor('johnSchool', .514, .309), wendy = d.actor('wendySchool', -.44, .707)
  const bundle = playingHouse(d)
  const mount = lift - .019, down = bathed + .057
  const rider = (p: number) => hold(p, mount, back, bathed, down)
  const cradle = (p: number) => ease(p, jump, catchAt + .016)
  const nana = nurse(d, [19, 1.086, -1.592, -1.84], [empty, 1.086, -1.592, -1.84],
    [evening, -.76, .446, -.72], [water - .123, -3.21, 2.413, -half],
    [water - .058, -5.078, 2.4, -2.49], [water, -5.246, 1.716, -half],
    [water + .04, -5.191, 1.774, -half], [mount - .03, -3.294, 2.423, half],
    [lift, -3.212, 2.451, -half], [back, -3.212, 2.451, -half],
    [word, -3.883, 2.402, -half], [clock, -4.545, 2.407, -half], [love, -4.838, 2.468, -half],
    [bathed, -5.127, 2.631, -1.39], [down, -5.127, 2.631, -1.39],
    [come, -5.188, 2.204, -2.49], [early, -5.249, 1.712, -half],
    [bracelet, -5.134, 2.087, 1.51], [enter, -5.009, 2.641, 1.45],
    [little, -4.93, 2.511, 1.76], [last, -4.538, 2.508, 1.79])
  d.s.view(.21, 3.88, 1.84, -1.51, 1.15)
  focus(d, 'What they remembered', false, p =>
    eyes(p < evening || p >= 21 ? mary : michael).add(vec(0, .18, 0)))
  focus(d, 'The third child', true, p =>
    eyes(p < mother ? john : p < enter ? wendy : michael).add(vec(0, .18, 0)))
  d.block((p, t) => {
    const recollect = p < evening
    const on = rider(p), lift = cradle(p)
    const dismount = ease(p, bathed, down)
    const answer = hold(p, lady, claim, 29, jump)
    const pressed = ease(p, water, water + .041)
    const lean = peak(p, word, clock, love)
    nana.move(p, {
      pitch: -.16 * (peak(p, water - .04, water, water + .055) + peak(p, come, early, necklace)),
      bite: .11 * peak(p, water - .038, water, water + .066), turn: -.23 * lean,
      tail: .46 * on + .13, crouch: .71 * peak(p, mount - .034, mount, back) + .58 * peak(p, bathed - .084, bathed, down),
    })
    n.bath(.92 * ease(p, water, early), pressed * (1 - ease(p, early, necklace)))
    n.gas(recollect ? 0 : .67)
    n.fire(recollect ? .41 : .93)
    n.window(recollect ? 1 : 0, 0, recollect ? 0 : 1)
    n.door(ease(p, down, come + .04))
    george.visible = recollect
    wendy.visible = john.visible = bundle.visible = !recollect
    michael.visible = !recollect && (p < early || p >= pomp)
    if (recollect) {
      mary.place(2.388, -2.164, -.55, seat(mary, .45))
      george.place(2.787, -1.953, -.64, seat(george, .45))
      mary.pose('sit')
      george.pose('sitWeep')
      george.watch(nana.jaw)
      mary.watch(p < empty ? n.wendy.pillow : n.john.pillow)
      mary.mood.grief = .64
      return
    }
    mary.visible = p >= 21
    mary.wear('maryEvening')
    mary.route(p, [21, .15, 6.48, pi], [come, .08, 5.048, pi], [early, .12, 3.325, pi],
      [admired, .486, 2.278, -2.79], [bracelet, .211, 2.073, -2.72], [22, .211, 2.073, -2.72],
      [birth, .822, 1.78, -2.18], [pomp, .822, 1.78, -2.18], [no, -.231, 2.118, -2.13],
      [lady, -.762, 1.651, -1.391], [29, -.764, 1.659, -1.28],
      [catchAt, -.764, 1.659, -1.28], [little + .29, -.563, 1.569, .53], [last, -.412, 1.46, .79])
    mary.pose('crouch', .81 * hold(p, lady, claim, jump, little))
    mary.mood.bend = .17 * answer + .172 * peak(p, jump, catchAt, little)
    mary.mood.nod = .21 * peak(p, girl, 29.29, jump)
    mary.mood.smile = .33 + .42 * peak(p, nobody, third, last)
    mary.mood.tilt = .18 * lift
    mary.watch(p < ask ? wendy : michael)
    const turn = ease(p, dance, 24.88)
    wendy.route(p, [evening, -.44, .707, 2.08], [come, -.44, .707, .119],
      [admired, -.22, 1.114, .4], [bracelet, -.247, 1.505, .67], [loan, -.247, 1.505, .67],
      [birth, -.293, .716, 1.97], [johnBorn, -.293, .716, 1.97], [enter, -.301, .661, 1.88],
      [no, -.611, .293, -.36], [lady, -.682, .457, -.34], [last, -.97, .38, .126])
    if (p >= dance && p < johnBorn) {
      wendy.place(-.29 + .136 * sin(tau * turn), .717, 1.97 + tau * turn, .039 * sin(pi * turn))
      wendy.pose('dance', sin(pi * turn))
    }
    wendy.mood.smile = .41 * peak(p, admired, loan, 22) + .71 * peak(p, happy, dance, johnBorn)
    wendy.watch(p < 22 || p > no ? mary : john)
    john.route(p, [evening, .514, .309, -1.02], [22, .514, .309, -.87],
      [birth, .322, .462, -1.178], [pomp, .322, .462, -1.178], [enter, -.174, .502, -.947],
      [ask, -.91, .92, -.724], [lady, -.719, .768, -.988], [last, .395, .39, -.72])
    john.mood.bend = .29 * peak(p, birth, happy, mother) - .078 * peak(p, johnBorn, pomp, enter)
    john.mood.brow = -.38 * peak(p, ask, no, nobody)
    john.mood.shake = .21 * sin(6.6 * t) * peak(p, ask, no, lady)
    john.watch(p < enter ? wendy : michael)
    if (p < early) {
      const saddle = point(nana.back)
      const swing = ease(p, mount, back)
      michael.place(mix(mix(-3.28, -5.03, dismount), saddle.x, on),
        mix(mix(1.706, 3.427, dismount), saddle.z, on), -half + .53 * lean,
        mix(0, saddle.y - .241, on) + .216 * sin(pi * swing))
      michael.pose('sit', on)
      michael.mood.twist = .32 * lean
      michael.mood.bend = .217 * on
      michael.mood.brow = -.63 * peak(p, back, object + .056, word)
      michael.mood.grief = .43 * peak(p, clock, love, down)
      michael.watch(p < word ? nana.jaw : p < love ? n.clock : vec(-6.1, .62, 2.6))
      return
    }
    michael.wear('michael')
    michael.route(p, [pomp, -5.146, 3.617, 1.93], [enter, -4.22, 2.405, 1.82],
      [ask, -2.26, 2.029, 2.094], [no, -1.515, 1.534, 2.29],
      [claim, -1.51, 1.619, 1.56], [girl, -1.49, 1.638, 1.593],
      [jump, -1.177, 1.698, 1.71], [catchAt, -1.068, 1.672, 1.91, .431])
    if (p >= catchAt) michael.place(mary.x - .32, mary.z, mary.yaw + pi, .48)
    michael.pose('yearn', hold(p, enter, ask, no, nobody))
    michael.pose('jump', peak(p, 29.51, jump, catchAt))
    michael.pose('sit', lift)
    michael.mood.tears = .38 * peak(p, no, nobody, third)
    michael.mood.grief = .78 * peak(p, no, nobody, girl)
    michael.mood.tilt = -.16 * peak(p, third, girl, jump)
    michael.mood.smile = .63 * lift
    michael.watch(p < lady ? john : mary)
  })
  d.contact(p => {
    if (p < evening) return
    const on = rider(p)
    if (on) {
      ride(michael, point(nana.back).add(vec(0, .052, 0)), on, .915)
      const demand = peak(p, word, clock, love)
      michael.hand('left', point(nana.root, .123, .797, .117), on, .58)
      michael.hand('right', point(nana.root, -.123, .797, .117).lerp(michael.local(-.188, 1.464, .347), demand),
        on, .62, .49 - .44 * demand)
    }
    const show = hold(p, necklace, bracelet, loan, 22)
    mary.hand('right', mary.at('chest', -.012, -.016, .17), peak(p, admired, necklace, bracelet), .43)
    mary.hand('left', mary.local(.248, 1.16, .392), show, .15)
    const bangle = mary.at('handL').lerp(mary.at('elbowL'), .2)
    wendy.hand('right', bangle, peak(p, bracelet, loan, 22), .31, .021)
    const give = ease(p, happy, mother)
    bundle.position.copy(john.local(-.103, 1.228, .372)).lerp(wendy.local(.025, 1.151, .319), give)
    bundle.position.y += .13 * peak(p, johnBorn, pomp, enter)
    bundle.rotation.set(.05, mix(john.yaw, wendy.yaw - pi, give), -.241 * give, 'YXZ')
    john.hand('left', point(bundle, .081, -.043, 0), 1 - give, .34)
    john.hand('right', point(bundle, -.114, -.039, 0), 1 - give, .34)
    wendy.hand('left', point(bundle, -.122, -.038, 0), give, .37)
    wendy.hand('right', point(bundle, .064, -.044, 0), give, .37)
    const halt = hold(p, ask, no, nobody, lady)
    john.hand('right', john.local(-.199, 1.634, .343), peak(p, johnBorn, pomp, enter), .7, .024)
    john.hand('left', john.local(.122, 1.206, .534), halt, .085, .046, vec(-.53, .16, .82))
    const open = hold(p, lady, claim, 29.42, jump)
    for (const k of signs) mary.hand(k < 0 ? 'right' : 'left',
      mary.local(.339 * k, .971, .391), open, .19, .076, vec(0, 1, 0))
    if (p >= 29) inArms(mary, michael, cradle(p), ease(p, 29.55, catchAt))
  })
}
