import { clamp, ease, hold, mix, peak, point, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { focus, nurse, seat } from '../firsts/room'
import { prop } from '../props'
import { folded, husband, inside, restHands } from './inside'
import { piano } from './piano'
import { above, arrive, children, clasp, down, half, pi, settle, sustain, type Room } from './room'

const { sin } = Math
const byDoor = [-1.46, 3.84, -.85] as const
const hatMark = [-1.32, 4.73, -2.25] as const

/** Changing ownership at the *far* brim. Keep the hat in the room, so
 * there is never a duplicated or unparented model at the release. */
function topper(d: Direction, george: Performer, liza: Performer) {
  const hat = prop(d.s, 'topper')
  hat.scale.setScalar(1.15)
  hat.name = 'The City hat'
  return (give: number, take: number, leave: number, toss: number) => {
    hat.visible = take < 1 ? george.visible : liza.visible
    if (!hat.visible) return
    // The two hands stay on opposite sides of the same ellipse while
    // Liza takes the weight and tips the hat down like an empty pail.
    const reach = vec(-1.839, .893, 4.491)
    const carry = george.local(-.157, .657, .375).lerp(reach, give)
    const near = george.hand('right', carry, 1 - leave, .78, .56)
    hat.rotation.set(.14 + .81 * leave + .31 * toss, turn(1.19, 2.29, leave), -.093 - .28 * leave, 'YXZ')
    hat.position.copy(near).add(vec(0, 0, .144).applyQuaternion(hat.quaternion))
    const hand = point(hat.getObjectByName('brim')!)
    const destination = liza.local(-.28, .84 + .14 * toss, .33)
    const caught = liza.hand('right', hand.clone().lerp(destination, leave), take, .75, .56)
    hat.position.addScaledVector(caught.sub(hand), take)
  }
}

/** Use the four fold-flat bails modelled on the side rails. The two
 * carriers crab through the narrow double doors and wheel the opening
 * towards the room *after* the back corners clear the jambs. */
function carry(d: Direction, n: Room, g: Performer, from: number, returned: number, setDown: number, kiss: number) {
  const men = [d.actor('porter', 0, 7), d.actor('coachman', 0, 7)]
  const grip = (i: number) => i ? -1 : 1
  d.block((p, t) => {
    const come = ramp(t, d.phase(from), d.phase(setDown))
    const through = ease(come, 0, .56), turnIn = ease(come, .44, .86)
    const x = -2.76 * ease(come, .46, .94)
    const z = 7.12 - 3.87 * through + .98 * ease(come, .68, 1)
    const swing = .047 * sin(pi * 9 * come) * sin(pi * come)
    const yaw = pi - half * turnIn + swing
    const y = (.469 + .019 * sin(pi * 17 * come)) * (1 - ease(come, .86, 1))
    g.visible = p >= from
    n.moveKennel(x, y, z, yaw, g.visible)
    const release = ease(p, setDown, kiss)
    const depart = d.u(p, setDown, 23.23)
    men.forEach((man, i) => {
      const k = grip(i)
      // One man backs towards the bathroom, the other squeezes out along
      // the wall and follows the diagonal of the landing to the stair.
      const at = point(n.kennel, k * (.841 + .092 * turnIn * (i ? 0 : 1)), 0, 0)
      const free = ease(depart, .08, .52), away = ease(depart, .44, 1)
      const px = i ? mix(mix(at.x, -.66, free), .32, away) : mix(mix(at.x, -3.27, free), -5.31, away)
      const pz = i ? mix(mix(at.z, 4.99, free), 7.94, away) : mix(mix(at.z, 2.62, free), 2.28, away)
      man.visible = g.visible && depart < 1
      man.place(px, pz, turn(yaw - half * k, i ? .18 : -half, free), -.507 * ease(pz, 7.37, 7.94))
      man.stride(6.86 * come + 4.2 * depart, (1 - release) * sin(pi * come) + sin(pi * depart))
      man.pose('brace', .45 * (1 - release))
      man.pose('crouch', (1 - release) * ease(come, .86, 1))
      man.mood.bend = .18 + .36 * (1 - release) * ease(come, .86, 1)
      man.mood.brow = -.26 * (1 - release)
      man.watch(point(n.kennel, .54 * k, .57, .47), 1 - release)
    })
    inside(n, g, 0, 1 - d.u(p, returned, kiss))
  })
  d.contact(p => {
    const release = ease(p, setDown, kiss)
    men.forEach((man, i) => {
      if (!man.visible) return
      const k = grip(i)
      for (const end of [-1, 1]) {
        const bail = point(n.kennel, .67 * k, .502, .714 * .654 * end)
        man.hand(k === end ? 'left' : 'right', bail, 1 - release, 1, .84,
          vec(-k, .44, 0).applyQuaternion(n.kennel.quaternion))
      }
    })
  })
}

export function dream(d: Direction, n: Room) {
  const six = d.cue(19, 'At the quarter before six, leaning into one wing of the nursing chair.')
  const sad = d.word(19, 'sad-eyed', 'Struggle to keep the gaze on the door.')
  const joy = d.word(19, 'gaiety', 'The memory of a turn: one side of her mouth tries.')
  const loss = d.word(19, 'lost her babes', 'It gives up. The chin follows.')
  const sleep = d.word(19, 'fallen asleep', 'Lose even the weight of her hand upon the chair.')
  const mouth = d.word(19, 'almost withered', 'Take the colour from the cheeks.')
  const pain = d.word(19, 'hand moves restlessly', 'Gather a pleat high on the bodice; it slips once, twice.')
  const best = d.word(19, 'I like her best', 'Hold it quite still for a breath.')
  const whisper = d.word(19, 'whisper to her', 'Nana turns an ear. A second, smaller effort of the mouth.')
  const miles = d.word(19, 'two miles', 'Stir the curtain at a distance. No one comes in.')
  const tell = d.word(19, 'Let’s', 'The hand unclenches.')
  const pity = d.cue(20, 'Lift the shoulders first, the head too late.')
  const shock = d.word(20, 'started up', 'Catch both arms of the chair.')
  const names = d.word(20, 'their names', 'Wendy, John, Michael: look for each.')
  const alone = d.word(20, 'no one', 'Straining to hear an answer.')
  const nurseName = d.cue(21, 'Find Nana instead; address the only other person in the room.')
  const tears = d.cue(22, 'Let the dog answer with the weight of her head.')
  const paw = d.word(22, 'paw gently', 'Set the left paw on the lap without a bounce.')
  const together = d.word(22, 'sitting together', 'Her right hand lies on the paw. The bearers appear at the stair.')
  const back = d.word(22, 'kennel was brought back', 'The travelling house clears the doorway. Help Mary to rise.')
  const downAt = d.word(22, 'Mr. Darling', 'Lower together, just short of the skirting.')
  const kiss = d.word(22, 'kiss his wife', 'Lean from the arch to her cheek; the pressure closes both pairs of eyes.')
  const worn = d.word(22, 'more worn', 'Stay close for one beat. Look much older side by side.')
  const kind = d.word(22, 'softer expression', 'A slight lift of his eyebrows to Liza.')
  const give = d.cue(23, 'Hold out the hat with the lining towards himself.')
  const take = d.word(23, 'Liza', 'One hand at either brim; weight passes.')
  const scorn = d.word(23, 'scornfully', 'She pulls it down to her side at once.')
  const crowd = d.word(23, 'Outside', 'The three faces listen in quite different ways.')
  const pleased = d.word(23, 'not unmoved', 'A trace of colour where the stubble ends.')
  const mary = d.actor('maryWaiting', 2.58, -2.1, -.55)
  const george = husband(d), liza = d.actor('liza', 0, 6.36)
  const dog = nurse(d, [six, .91, .17, 2.63], [sleep, 1.03, -.22, 2.66], [miles, 1.28, -.42, 2.57],
    [shock, 1.78, -.77, 2.59], [nurseName, 2.164, -1.19, pi - .55], [together, 2.164, -1.19, pi - .55],
    [back, 1.15, -.89, -1.29], [kiss, .45, 1.66, .16], [kind, .44, 4.11, -.04],
    [crowd, .46, 7.14, .06], [pleased, .14, 8.54, -.03, -.824])
  const hat = topper(d, george, liza)
  d.s.view(.32, .85, 2.42, -1.97, 1.15)
  focus(d, 'Mrs. Darling', false, () => above(mary))
  focus(d, 'Nana and the homecoming', true, p =>
    p < tears ? above(mary) : p < together ? point(dog.jaw) : above(george))
  carry(d, n, george, together, back, downAt, kiss)
  d.block(p => {
    const press = hold(p, nurseName, paw, together, back)
    const doze = hold(p, sad, sleep, tell, shock)
    dog.move(p, { crouch: 1 - ease(p, whisper, miles), paw: press, turn: -.64 * peak(p, best, whisper, miles),
      pitch: -.29 * press - .12 * peak(p, shock, names, nurseName), tear: hold(p, nurseName, tears, together, back),
      tail: .059 + .42 * peak(p, together, back, kind) })
    dog.root.visible = p < pleased
    n.curtains(0, .48 * peak(p, whisper, miles, pity))
    mary.route(p, [six, 2.58, -2.1, -.55, seat(mary, .45)], [together, 2.58, -2.1, -.55, seat(mary, .45)],
      [back, 2.18, -1.38, -.84], [downAt, .29, 1.56, -.61], [kiss, ...byDoor], [kind, ...byDoor])
    const meeting = hold(p, downAt, kiss, worn, kind)
    mary.pose('sit', 1 - ease(p, together, back))
    mary.pose('kneel', ease(p, downAt, kiss))
    mary.mood.lids = doze + meeting
    mary.mood.grief = .39 * (1 - meeting) + .31 * peak(p, names, nurseName, paw)
    mary.mood.smile = -.06 + .21 * peak(p, sad, joy, loss) + .13 * peak(p, best, whisper, miles) + .28 * meeting
    mary.mood.flush = .19 * (1 - ease(p, joy, mouth))
    mary.mood.tilt = -.18 * doze + .089 * meeting
    mary.mood.shake = .79 * meeting
    mary.mood.nod = .27 * doze - .17 * peak(p, pity, shock, names) + .14 * press
    mary.mood.bend = -.18 * doze + .29 * peak(p, tell, shock, alone) + .18 * press + .15 * meeting
    mary.mood.jaw = .37 * peak(p, shock, names, alone)
    mary.watch(n.knob, 1 - ease(p, sad, loss))
    mary.watch(n.wendy.pillow, peak(p, pity, shock, names))
    mary.watch(n.john.pillow, peak(p, shock, names, alone))
    mary.watch(n.michael.pillow, peak(p, names, alone, nurseName))
    mary.watch(dog.jaw, hold(p, alone, nurseName, together, back))
    mary.watch(george, ease(p, together, back))
    liza.visible = p >= downAt
    liza.route(p, [downAt, -.39, 6.2, pi], [kiss, -.65, 5.28, -2.57], [kind, ...hatMark])
    liza.watch(george)
    liza.mood.tilt = -.18 * peak(p, take, scorn, crowd)
    liza.mood.brow = -.42 * ease(p, give, scorn)
    liza.mood.nod = -.218 * ease(p, take, scorn)
    const notice = ease(p, worn, kind)
    george.watch(mary, 1 - notice)
    george.watch(liza, notice * (1 - ease(p, crowd, pleased)))
    george.mood.lids = meeting
    george.mood.tilt = -.18 * meeting
    george.mood.smile = .06 + .25 * meeting + .18 * ease(p, crowd, pleased)
    george.mood.bend += .13 * meeting
    george.mood.flush = .25 * ease(p, crowd, pleased)
    george.mood.shake = -.38 * ease(p, crowd, pleased)
  })
  d.contact((p, t) => {
    const grip = sustain(d, p, sleep, mouth, best, pity)
    const restless = sustain(d, p, mouth, pain, best, whisper)
    mary.hand('right', mary.at('chest', -.035 + .021 * restless * sin(3.2 * t),
      .084 + .031 * restless * sin(2.34 * t), .163), grip, .24 + .35 * restless, .22)
    const catchArm = hold(p, tell, shock, alone, nurseName)
    for (const k of [-1, 1]) mary.hand(k < 0 ? 'right' : 'left', point(n.chair, .47 * k, .24, .23), catchArm, .47)
    const pawL = dog.root.getObjectByName('pawL')!
    mary.hand('right', point(pawL, 0, .074, .015), hold(p, paw, together, together + .021, back), .28, .18, down())
    if (george.visible) {
      restHands(george, 0)
      const meeting = hold(p, downAt + .063, kiss, worn, kind)
      // Offer the near cheek. Let Mary sit back on her heels to find his
      // height; the two knees bear her weight throughout the greeting.
      const cheek = () => mary.at('lips', -.069, .031, -.041)
      const lips = george.at('lips', 0, 0, .009)
      const level = mary.part('hips').position.y + (lips.y - cheek().y) / mary.scale
      folded(mary, meeting, clamp(level, .217, .41))
      const at = cheek()
      settle(mary, at, lips.setY(at.y), meeting)
      mary.hand('left', george.at('armL', .021, .038, .066), meeting, .27)
      george.hand('left', mary.at('armR', -.017, -.084, .027), meeting, .36)
    }
    hat(ease(p, kind, give), ease(p, give, take), ease(p, take, scorn), peak(p, take, scorn, crowd))
  })
}

export function punishment(d: Direction, n: Room) {
  const listen = d.cue(24, 'George leans towards the cheers. Let the ends of his smile show.')
  const praise = d.word(24, 'gratifying', 'Raise the open hand for silence so as to hear it better.')
  const boys = d.cue(25, 'Liza inspects the lining of the City hat; lift one brow at him.')
  const adult = d.cue(26, 'His hasty amendment: several adults.')
  const flush = d.word(26, 'faint flush', 'The ears give him away.')
  const toss = d.word(26, 'tossed her head', 'Liza takes her opinion and the hat downstairs.')
  const sweeter = d.word(26, 'sweeter', 'Let the correcting finger curl down again.')
  const reassure = d.word(26, 'pressing her hand', 'Count two reassuring pressures under the fingers of the hand at rest.')
  const turnHead = d.word(26, 'head would not be turned', 'A last involuntary turn towards the window.')
  const weak = d.cue(27, 'Present the unthinkable alternative to her.')
  const heaven = d.word(27, 'Good heavens', 'Try it again and shiver.')
  const doubt = d.cue(28, 'She touches his cuff before venturing to ask.')
  const absolute = d.cue(29, 'He draws the thumb back towards the kennel.')
  const enjoy = d.cue(30, 'She leans the nearer; he gradually loses his smile.')
  const offence = d.cue(31, 'Catch the arch with the free hand.')
  const sorry = d.cue(32, 'She puts both hands about the one.')
  const curl = d.word(32, 'curled round', 'Leave his place at the arch and find the old cushion.')
  const music = d.cue(33, 'One last look round for the bedtime request.')
  const walk = d.word(33, 'nursery piano', 'Rise carefully, letting the fingers trail on the arch.')
  const day = d.word(33, 'day-nursery', 'Mary crosses, one ear still turned back.')
  const shut = d.word(33, 'shut that window', 'The draught reaches him; the thought arrests her just before the day room.')
  const never = d.cue(34, 'She turns round and refuses.')
  const always = d.word(34, 'always', 'Count the children again with the words.')
  const last = d.word(34, 'always', 'Leave the hand open towards the window.', 3)
  const apology = d.cue(35, 'He closes his eyes, abashed. She turns back to the instrument.')
  const takeSeat = d.word(35, 'went into the day-nursery', 'Find the stool with her left calf.')
  const play = d.word(35, 'played', 'The first two notes; the tune passes through the door.')
  const asleep = d.word(35, 'asleep', 'The cheek settles on the sleeve. The other fingers go loose.')
  const plan = d.word(35, 'Wendy and John', 'Three imagined travellers on the last leg, just as they planned it.')
  const mary = d.actor('maryWaiting', ...byDoor)
  const g = husband(d), liza = d.actor('liza', ...hatMark)
  const hat = topper(d, g, liza)
  const company = children(d)
  const keys = piano(d, n, mary)
  d.s.view(.35, 2.48, -1.87, 4.18, 1.01)
  focus(d, 'George Darling', false, () => above(g))
  focus(d, 'The request for music', true, p => above(p >= plan ? company.wendy : mary))
  d.block(p => {
    const curled = ease(p, sorry, curl)
    const wake = hold(p, curl, music, never, apology)
    inside(n, g, curled * (1 - .52 * wake), .17 * peak(p, enjoy, offence, sorry), ease(p, apology, asleep))
    g.watch(liza, 1 - ease(p, toss, sweeter))
    g.watch(mary, hold(p, toss, sweeter, shut, never))
    g.mood.flush = .25 + .44 * peak(p, adult, flush, sweeter)
    g.mood.smile = .21 + .19 * peak(p, listen, praise, boys) - .23 * hold(p, enjoy, offence, sorry, curl)
    g.mood.brow = .37 * peak(p, adult, flush, sweeter) + .53 * peak(p, enjoy, offence, sorry)
    g.mood.nod -= .125 * peak(p, weak, heaven, doubt) - .12 * peak(p, shut, never, apology)
    g.mood.shake = -.38 * (1 - ease(p, listen, praise)) + .48 * peak(p, reassure, turnHead, weak)
    g.mood.lean += .063 * peak(p, weak, heaven, doubt)
    liza.visible = p < sweeter
    liza.route(p, [listen, ...hatMark], [toss, ...hatMark], [toss + .046, -.59, 5, .53],
      [sweeter - .019, .12, 7.398, 0], [sweeter, .12, 8.57, 0, -.824])
    liza.mood.nod = -.218 - .23 * peak(p, flush, toss, sweeter)
    liza.mood.tilt = .22 * peak(p, boys, adult, flush)
    liza.mood.brow = -.42
    liza.mood.smile = -.12
    liza.watch(g, 1 - ease(p, toss, sweeter))
    mary.route(p, [listen, ...byDoor], [music, ...byDoor], [walk, -1.32, 3.61, 2.67],
      [day, .29, 1.56, 2.31], [shut, 2.95, .23, half], [never, 3.08, .22, -.98],
      [always, 3.08, .22, -2.01], [last, 3.08, .22, -2.09], [apology, 3.08, .22, half],
      [takeSeat, 4.63, .21, half], [play - .064, 6.65, .48, 2.91], [play, 6.7, .2, pi, seat(mary, .47)])
    mary.pose('kneel', 1 - ease(p, music, walk))
    mary.mood.grief = .19 + .42 * peak(p, shut, always, apology)
    mary.mood.tilt = -.083 + .18 * peak(p, absolute, enjoy, offence)
    mary.mood.bend = .14 * peak(p, absolute, enjoy, offence)
    mary.watch(g, 1 - ease(p, music, walk) + peak(p, day, never, always))
    mary.watch(vec(0, 1.3, -4.58), peak(p, never, always, apology))
    n.curtains(0, .08 + .59 * peak(p, day, shut, always))
    keys.play(p, ease(p, play - .064, play), 0)
    company.wendy.visible = company.john.visible = company.michael.visible = p >= plan
    arrive(company, .69 * ramp(p, plan, 36))
  })
  d.contact(p => {
    const sleep = ease(p, sorry, curl) * (1 - .52 * hold(p, curl, music, never, apology))
    restHands(g, sleep)
    hat(1, 1, 1, peak(p, adult, toss, sweeter))
    g.hand('left', g.local(.275, .918, .423), peak(p, listen, praise, boys), .12, .02)
    g.hand('right', g.local(-.27, .946, .447), peak(p, adult, toss, sweeter), .72, .07)
    g.hand('right', g.local(-.41, .58, .128), peak(p, doubt, absolute, enjoy), .78, .33)
    g.hand('right', point(n.kennel, -.48, .684, .88), peak(p, enjoy, offence, sorry), .83)
    const squeeze = peak(p, sweeter, reassure, reassure + .036) + peak(p, reassure + .039, reassure + .073, turnHead)
    const holdHand = sustain(d, p, toss, reassure, sorry, curl)
    clasp(g, mary, vec(-1.831, .811 + .028 * squeeze, 3.973), holdHand, squeeze)
    mary.hand('left', g.grip('left').add(vec(.027, -.033, -.022)), peak(p, offence, sorry, curl), .46)
    mary.hand('right', point(n.kennel, .461, .771, .876), peak(p, curl, music, walk), .58)
    mary.hand('right', mary.local(-.182, 1.177 + .21 * peak(p, always, last, apology), .54),
      sustain(d, p, shut, always, last, apology), .14, .02)
  })
}
