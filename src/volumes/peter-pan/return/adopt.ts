import { CatmullRomCurve3 } from 'three'
import { clamp, ease, hold, mix, peak, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { focus, nurse } from '../firsts/room'
import { above, children, half, pi, sustain, type Room } from './room'
import { ascend, climber, tread } from './stairs'

// The line can be followed through BOTH open doors and on to the
// landing. Leaving last, Nibs gets the smallest corner of the lot.
function procession() {
  const path = new CatmullRomCurve3([
    vec(-1.375, 0, .907), vec(1.375, 0, .907), vec(3.21, 0, .51),
    vec(4.49, 0, .35), vec(5.66, 0, 1.23), vec(6.02, 0, 4.196),
    vec(6.01, 0, 5.428), vec(5.31, 0, 6.427), vec(2.149, 0, 6.65),
    vec(.18, 0, 6.743), vec(-1.67, 0, 6.78), vec(-2.634, 0, 6.33),
  ])
  const length = path.getLength()
  const corners = [
    [5.12, 5.81], [4.92, 7.242], [3.79, 7.288], [2.339, 5.839],
    [1.671, 7.126], [-1.74, 7.19], [-2.634, 6.33],
  ]
  return (a: Performer, order: number, start: number, u: number, end: number) => {
    if (!u) return
    const dance = hold(u, 0, .12, .87, 1)
    const i = order + 1, index = 6 - i, before = index === 6 ? 2.783 : index * .55
    const distance = mix(before, length - i * 1.17, u)
    const place = path.getPointAt(distance / length), forward = path.getTangentAt(distance / length)
    const sway = Math.sin(distance * 5 - order)
    const angle = Math.atan2(forward.x, forward.z)
    const split = ease(end, .17, .81)
    const [x, z] = corners[index]
    const face = Math.atan2(-2.5 - x, 6.39 - z)
    const step = .106 * dance * sway
    const join = ease(u, 0, .067)
    a.place(mix(a.x, mix(place.x + step * Math.cos(angle), x, split), join),
      mix(a.z, mix(place.z - step * Math.sin(angle), z, split), join),
      turn(turn(start, angle, ease(u, 0, .081)), order < 0 ? half : face, split))
    a.stride(distance - before, dance, true)
    a.pose('dance', .49 * dance)
    a.mood.lean += .144 * dance * sway
    a.mood.bend += .29 * end * (order > 3 ? 1 : .37)
    a.mood.smile = mix(a.mood.smile, .72, join)
  }
}

export function adopt(d: Direction, n: Room) {
  const other = d.cue(1, 'While they count below, Wendy has one chance to put their case.')
  const wait = d.word(1, 'waiting below', 'Hear them through the floor. A thumb taps off the last numbers.')
  const tell = d.word(1, 'explain about them', 'Show Mother six: one whole hand, and a crooked thumb.')
  const count = d.word(1, 'five hundred', 'The last hand goes down. Up they come on foot.')
  const stair = d.word(1, 'by the stair', 'A file on either side of the runner; let the taller boys pass.')
  const best = d.word(1, 'better impression', 'Straighten on the top step. Nibs takes the far end of the line.')
  const line = d.word(1, 'in a row', 'Slip between the two doors. Leave enough room for the second twin.')
  const hats = d.word(1, 'hats off', 'Six different hands at the same old cap drill.')
  const shame = d.word(1, 'pirate clothes', 'Glance down at the cut-off slops. At least they can pull the cuffs straight.')
  const ask = d.word(1, 'eyes asked', 'The appeal is made without speaking. All twelve eyes to Mother.')
  const slight = d.word(1, 'forgot about him', 'Let George prepare to answer a question that is never put.')
  const yes = d.cue(2, 'Mary reaches first for the two closest; the smile spreads towards the ends.')
  const sad = d.word(2, 'curiously depressed', 'He counts them again as if he has made a mistake.')
  const six = d.word(2, 'rather large number', 'The finger stops at six.')
  const complaint = d.cue(3, 'He addresses his own daughter over the twins.')
  const halve = d.word(3, 'by halves', 'The second twin pulls at the first twin’s sleeve.')
  const proud = d.cue(4, 'His brother steps forward, trying not to colour.')
  const blush = d.word(4, 'flushing', 'Fail, and endure the silence.')
  const go = d.word(4, 'go away', 'One heel is turned back towards the stairs.')
  const father = d.cue(5, 'Wendy starts out to stop him, and turns on Father instead.')
  const cloud = d.word(5, 'cloud', 'George hides his face on the wrong side of the room.')
  const double = d.cue(6, 'Nibs demonstrates: put the chin on the knees, hat and all.')
  const crop = d.cue(7, 'Wendy takes a lock between two fingers and mimes the cut.')
  const george = d.cue(8, 'Mary is appalled; her hand falls short of catching his wrist.')
  const cry = d.cue(9, 'In full view of the boys, George very suddenly breaks.')
  const glad = d.word(9, 'as glad', 'Both hands clear the wet face; turn to the newcomers.')
  const consent = d.word(9, 'his consent', 'A fingertip in the waistcoat shows them precisely whom they left out.')
  const zero = d.word(9, 'cypher', 'Make a little nothing with thumb and forefinger.')
  const tootles = d.cue(10, 'Tootles is in first, before the end of the tears.')
  const pass = d.word(10, 'Do you think', 'Pass the question to his neighbour, hand to shoulder.')
  const curly = d.cue(11, 'Curly will answer for himself but not for Slightly.')
  const slightly = d.cue(12, 'Slightly passes it to the blushing twin.')
  const all = d.cue(13, 'The twins turn in together. A last vigorous shake from Nibs.')
  const pleased = d.word(13, 'absurdly gratified', 'Blink the last tear off on a beaming cheek.')
  const room = d.word(13, 'drawing-room', 'Measure six places between the palms, rather optimistically.')
  const fit = d.cue(14, 'Close the ranks and square the shoulders for a single answer.')
  const lead = d.cue(15, 'George tries out a step. Tootles steals it.')
  const pretend = d.word(15, 'pretend', 'Make a splendid entrance into a drawing-room of his imagination.')
  const hoop = d.word(15, 'Hoop la', 'A high knee and away through the day nursery.')
  const dance = d.cue(16, 'The twins lead out, Nibs brings up the rear.')
  const shout = d.word(16, 'Hoop la', 'On the answering shout throw six hats in the air, without letting go.')
  const search = d.word(16, 'searching', 'In through one door, out by another, still looking.')
  const found = d.word(16, 'found corners', 'Peel away into spaces along the landing.')
  const settle = d.word(16, 'all fitted in', 'Breathe in; turn to show George. A trial of belonging.')

  const mother = d.actor('maryWaiting', -.134, -.535, -.49)
  const dad = d.actor('georgeWaiting', 1.173, -.526, -.664)
  const { wendy, john, michael } = children(d)
  const dog = nurse(d, [other, -1.342, 2.073, 2.96], [stair, -1.501, 2.667, .31],
    [line, -2.601, 2.543, half], [proud, -2.57, 2.018, 1.88],
    [cry, -2.415, 1.974, 1.94], [dance, -2.42, 2.08, half], [settle, -.17, 1.01, half])
  const roles = ['nibsSailor', 'tootlesSailor', 'curlySailor', 'slightlySailor', 'twin1Sailor', 'twin2Sailor'] as const
  const pieces = roles.map((role, i) => {
    const rank = [0, 2, 4, 5, 3, 1][i], side = i < 3 ? -1 : 1
    const lane = .328 * side, x = .55 * (i - 2.5)
    const a = d.actor(role, lane, 10, pi)
    const delay = .012 * rank
    const top = mix(stair, best, .36) + delay
    const steps = (p: number) => (7 + rank) * (1 - ramp(p, count + delay * .19, top))
    return { a, steps, top, rank, lane, x, fit: climber(a), delay }
  })
  const [nibs, t, c, s, twin, brother] = pieces.map(({ a }) => a)
  const game = procession()
  const duration = d.phase(16.91) - d.phase(hoop)
  function follow(p: number, order: number) {
    return clamp((d.phase(p) - d.phase(hoop) - (order + 1) * .362) / (duration - order * .264))
  }
  const fan = (p: number) => ease(p, found, settle)
  d.s.view(-.987, 3.476, -.223, -.467, 1.257)
  focus(d, 'Six more children', false, p => above(p < stair ? wendy : p < ask ? nibs : p < proud ? mother : p < double ? twin : nibs))
  focus(d, 'Mr. Darling', true, p => above(p < tootles || p >= pleased ? dad :
    p < curly ? t : p < slightly ? c : p < all ? s : twin))
  d.block(p => {
    n.curtains(0, .07)
    dog.move(p, { tail: .23 + .61 * ease(p, pleased, shout), turn: -.21 * peak(p, wait, count, best),
      pitch: -.179 * peak(p, cry, consent, all), bite: .306 * ease(p, lead, hoop) })
    mother.route(p, [other, -.134, -.535, -.82], [count, -.134, -.535, -.07],
      [ask, -.134, -.535, .088], [yes, -.139, .129, .081], [sad, -.139, .129, .081],
      [complaint, .069, -.055, 1.53], [george, .387, -.32, 1.75],
      [consent, .351, -.282, 1.73], [hoop, .379, -.269, 1.18], [search, .318, -.264, half])
    mother.watch(wendy, 1 - ease(p, tell, count))
    mother.watch(c, hold(p, count, line, yes, sad))
    mother.watch(twin, peak(p, sad, proud, father))
    mother.watch(dad, hold(p, father, crop, hoop, shout))
    mother.mood.smile = .208 + .47 * peak(p, shame, yes, complaint) + .43 * ease(p, pleased, dance)
    mother.mood.grief = .426 * peak(p, cloud, george, glad)
    mother.mood.brow = .42 * peak(p, double, george, cry)
    mother.mood.bend = .324 * peak(p, ask, yes, sad) + .143 * peak(p, crop, george, cry)
    mother.pose('embrace', .52 * peak(p, ask, yes, sad))
    dad.route(p, [other, 1.173, -.526, -.664], [line, 1.173, -.526, -.347],
      [complaint, 1.173, -.526, -1.14], [proud, 1.273, -.394, -.041],
      [father, 1.273, -.394, .24], [cloud, 1.271, -.654, 1.673],
      [cry, 1.18, -.62, -.79], [glad, 1.159, -.446, -.57],
      [pleased, 1.159, -.446, -.57], [lead, 1.35, -.017, -.32], [pretend, 1.42, .256, 1.336],
      [hoop, 1.861, .619, half])
    const beam = ease(p, all, pleased)
    dad.mood.smile = .164 - .212 * ease(p, shame, sad) + .82 * beam
    dad.mood.grief = .43 * hold(p, slight, sad, george, cry) + .83 * hold(p, george, cry, glad, consent)
    dad.mood.tears = sustain(d, p, george, cry, zero, pleased)
    dad.mood.brow = -.38 * peak(p, yes, six, proud) + .31 * peak(p, consent, zero, all)
    dad.mood.tilt = .128 * peak(p, line, slight, yes) - .148 * peak(p, consent, zero, pass)
    dad.mood.nod = .166 * peak(p, slight, six, halve) + .116 * peak(p, father, cloud, cry)
    dad.pose('weep', .891 * peak(p, george, cry, glad))
    dad.watch(wendy, 1 - ease(p, wait, stair) + peak(p, six, complaint, proud))
    dad.watch(vec(mix(-1.375, 1.375, d.u(p, yes, six)), 1.24, .907), hold(p, stair, ask, six, complaint))
    dad.watch(twin, peak(p, halve, blush, father))
    dad.watch(mother, peak(p, cloud, cry, consent))
    dad.watch(t, peak(p, zero, tootles, curly))
    dad.watch(c, peak(p, pass, curly, slightly))
    dad.watch(s, peak(p, curly, slightly, all))
    dad.pose('dance', .621 * peak(p, lead, pretend, hoop))
    game(dad, -1, half, follow(p, -1), fan(p))

    wendy.route(p, [other, -.793, -.551, half], [tell, -.793, -.551, .784],
      [line, -.963, -.422, .219], [proud, -.963, -.422, half],
      [father, -.513, -.47, half], [cloud, -.513, -.47, half],
      [double, -.917, .212, -.51], [crop, -1.135, .449, -.112],
      [george, -.81, .139, 1.19], [pleased, -.815, -.139, 1.18], [hoop, -.496, -.378, 1.39])
    wendy.watch(mother, 1 - ease(p, tell, stair))
    wendy.watch(t, peak(p, count, hats, sad) + peak(p, consent, tootles, curly))
    wendy.watch(dad, hold(p, yes, complaint, father, double) + hold(p, crop, cry, pleased, shout))
    wendy.watch(nibs, peak(p, cloud, crop, george))
    wendy.mood.smile = .27 * peak(p, ask, yes, complaint) + .56 * beam
    wendy.mood.grief = .42 * peak(p, go, father, double)
    wendy.mood.brow = .43 * peak(p, blush, father, cloud)
    wendy.mood.jaw = .19 * peak(p, blush, go, father)
    john.route(p, [other, -1.45, -1.269, .671], [hats, -1.57, -.415, .65], [go, -1.61, -.35, 1.14],
      [crop, -1.697, -.256, .59], [hoop, -1.407, -.317, .936], [found, -.584, .641, 1.56])
    john.watch(nibs, 1 - ease(p, yes, proud))
    john.watch(dad, hold(p, proud, father, glad, pleased))
    john.pose('dance', .38 * peak(p, hoop, shout, search))
    john.mood.smile = .32 - .34 * hold(p, sad, complaint, cry, glad) + .28 * beam
    michael.route(p, [other, .395, -1.28, -.697], [count, .392, -.971, -.17],
      [line, .43, -.595, .66], [go, .882, -1.041, .13],
      [cry, .884, -1.024, .31], [shout, 1.22, -.668, 1.3], [found, 1.72, .347, half])
    michael.watch(twin, 1 - ease(p, father, cloud))
    michael.watch(dad, hold(p, cloud, george, room, shout))
    michael.pose('crouch', .44 * peak(p, cloud, double, crop))
    michael.mood.brow = .467 * peak(p, father, cry, consent)
    michael.mood.smile = .28 * peak(p, line, hats, ask) + .59 * beam

    for (const [i, { a, x, top, lane, steps, rank, delay }] of pieces.entries()) {
      const twinBoy = i >= 4, up = steps(p)
      const yaw = Math.atan2(-x, -1.204)
      const inward = x * .909
      if (up > 0) ascend(a, lane, up)
      else a.route(p, [top, lane, tread(0), pi], [top + .042, lane, 5.263, pi],
        [line + delay, x, .907, yaw], [halve, x, .907, yaw],
        [blush, x, i === 4 ? .495 : .907, twinBoy ? 2.886 : yaw],
        [go, x, i === 4 ? .495 : .907, i === 4 ? 1.823 : yaw], [father, x, .907, yaw],
        [zero, x, .907, yaw], [pleased, x, .907, yaw],
        [fit, inward, .907, yaw], [lead, x, .907, yaw])
      a.pose('crouch', i === 0 ? .932 * peak(p, cloud, double + .521, crop) : 0)
      const inspect = peak(p, hats + delay, shame + delay * .7, ask)
      const recoil = peak(p, halve, proud, go)
      const veto = peak(p, slightly + delay, all + delay, pleased)
      const blushAt = i === 4 ? peak(p, proud, blush, father) : 0
      a.mood.nod += .398 * inspect + (i === 0 ? .47 * peak(p, cloud, double + .521, crop) : 0)
      a.mood.shake = (i === 0 ? .34 : .152) * veto * Math.sin(4 * pi * ramp(p, slightly, pleased))
      a.mood.lean = twinBoy ? (i === 4 ? -.12 : .136) * recoil : .056 * inspect
      a.mood.bend = i === 0 ? .764 * peak(p, cloud, double + .521, crop) : .11 * inspect
      a.mood.brow = .36 * hold(p, line, hats, ask, yes) + .34 * recoil
      a.mood.grief = .126 * inspect + (twinBoy ? .46 : .24) * hold(p, complaint, halve, father, cry)
      a.mood.flush = .78 * blushAt + (i === 5 ? .24 * recoil : .042)
      a.mood.smile = .03 + .33 * peak(p, yes, yes + .2 + rank * .026, sad) + .58 * beam
      a.watch(mother, hold(p, top, hats, slight, complaint))
      a.watch(dad, hold(p, yes, six, tootles, pass) + hold(p, all, pleased, pretend, dance))
      if (twinBoy) a.watch(i === 4 ? brother : twin, peak(p, complaint, halve, proud))
      if (i === 1) a.watch(c, peak(p, tootles, pass, curly))
      if (i === 2) a.watch(s, peak(p, pass, curly, slightly))
      if (i === 3) a.watch(twin, peak(p, curly, slightly, all))
      if (i === 4) a.watch(s, peak(p, curly, slightly, all))
      const order = 5 - i
      const u = follow(p, order)
      if (u) {
        game(a, order, yaw, u, fan(p))
        a.watch(order ? pieces[i + 1].a : dad, 1 - fan(p))
        a.watch(dad, fan(p))
      }
    }
  })
  d.contact(p => {
    const explain = peak(p, wait, tell, count)
    wendy.hand('left', wendy.local(.21, 1.39, .316), explain, .02, .02)
    wendy.hand('right', wendy.local(-.095, 1.33, .337), explain, .93, .97)
    mother.hand('right', c.at('armR', -.031, .045, .028), peak(p, ask, yes, sad), .214)
    mother.hand('left', s.at('armL', .024, .063, .032), peak(p, ask, yes, sad), .216)
    mother.hand('left', dad.at('handR', -.038, .04, 0), peak(p, crop, george, cry), .39)
    const tally = d.u(p, yes, six)
    dad.hand('right', dad.local(-.314 + .47 * tally, 1.14 + .058 * Math.sin(6 * pi * tally), .447),
      hold(p, slight, yes, six, complaint), .812, -.024)
    dad.hand('right', dad.at('chest', -.05, .107, .164), peak(p, glad, consent, zero), .57, .083)
    dad.hand('left', dad.local(.133, 1.231, .36), peak(p, consent, zero, tootles), .54, .947)
    for (const k of [-1, 1]) dad.hand(k === 1 ? 'left' : 'right',
      dad.local(k * .528, 1.016, .361), peak(p, pleased, room, lead), .134)
    for (const [i, { a, fit: doff, steps, delay }] of pieces.entries()) {
      const sway = Math.sin(follow(p, 5 - i) * pi * 9)
      const hide = peak(p, hats, shame, ask) + peak(p, six, proud, father)
      const countOff = peak(p, wait, tell, count)
      const beat = Math.cos(14 * pi * ramp(p, wait, count) - i * .41)
      a.hand('left', a.local(.149, 1.171 + .048 * beat, .261), countOff, .43, .39 + .38 * beat)
      const cheer = peak(p, dance, shout + .19 * delay, search)
      doff(steps(p), ease(p, line + .013 * delay, hats - .015),
        ease(p, hats - .013 + .14 * delay, hats + .038 + .28 * delay), sway, hide, cheer)
      a.hand('left', a.at('elbowR', 0, -.11, 0), peak(p, hats + .034, shame + delay, ask), .537)
      a.hand('left', a.local(.297, 1.722, .169), cheer, .16)
    }
    brother.hand('left', twin.at('elbowR', -.069, -.024, 0), peak(p, complaint, halve, proud), .756)
    wendy.hand('left', nibs.at('head', .054, .104, .039), peak(p, double, crop, george), .72, .092)
    wendy.hand('right', nibs.at('head', .033, .121, .105), peak(p, double, crop + .37, george), .6, .02)
    t.hand('left', c.at('armR', -.063, .043, 0), peak(p, tootles, pass, curly), .31)
    c.hand('left', s.at('armR', -.063, .043, 0), peak(p, pass, curly, slightly), .39)
    s.hand('left', twin.at('armR', -.062, .03, 0), peak(p, curly, slightly, all), .296)
  })
}
