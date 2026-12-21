import { brass, ivory, paint } from '../../../furniture/finishes'
import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { prop } from '../props'
import { eyes, focus, half, nurse, pi, piece, seat, type Nursery } from './room'
import { ink, lettering } from './writing'

/** So little separates their seats that their inside arms must share
 * the armful of space between them. No child in either recollection. */
export function emptyRoom(d: Direction, n: Nursery) {
  const mary = d.actor('maryWaiting', 2.388, -2.164)
  const george = d.actor('georgeWaiting', 2.787, -1.953)
  d.s.view(-.225, .802, 2.19, -1.948, 1.014)
  n.nights(0, 0, 0)
  n.gas(0)
  n.window(1)
  n.fire(.62)
  d.block((_, t) => {
    n.curtains(0, .16 * Math.sin(t * 1.42))
    mary.place(2.388, -2.164, -.55, seat(mary, .45))
    george.place(2.787, -1.953, -.64, seat(george, .45))
    mary.pose('sit')
    george.pose('sit')
  })
  return { george, mary }
}

export function regrets(d: Direction, n: Nursery) {
  d.cue(7, 'The lamp is out and the beds have not been slept in. An old piece of card on Mary’s knee.')
  const friday = d.word(7, 'Friday', 'Trace the edge of a gilt number without looking at it.')
  const fault = d.word(8, 'specially careful', 'She shrinks from the invitation. Her husband turns sharply to protest.')
  const paw = d.word(8, 'other side', 'The nurse puts a great forepaw up on Mary’s unoccupied hand.')
  const held = d.word(8, 'holding her hand', 'Close the fingers about the paw. Nana does not remove it.')
  const no = d.word(9, 'No, no', 'He shakes his head, catches her free wrist.')
  const georgeAt = d.word(9, 'I, George Darling', 'Restore the wrist to her lap. Point to his own breast instead.')
  const culpa = d.word(9, 'Mea culpa', 'Two taps, the second faint and hopeless.')
  const nights = d.word(10, 'night after night', 'As one coal burns down another brightens. The three heads sink together.')
  const coin = d.word(10, 'bad coinage', 'He turns a worn coin over in his fingers. A face on either side.')
  const invite = d.word(11, 'accepted', 'Mary turns the old card up to show the twenty-seven and wishes she had sent it back.')
  const pour = d.word(12, 'poured my medicine', 'He repeats the curve of the pour with a perfectly empty hand.')
  const bowl = d.word(12, 'Nana’s bowl', 'All attention goes to the nurse; her master cannot look her in the face.')
  const wet = d.word(13, 'wet eyes', 'Nana looks straight up at him. Let the lower lids collect the water.')
  d.cue(14, 'Mary brings the card against her breast and gives the number back to the dark.')
  d.cue(15, 'A momentary lift at the corner of George’s mouth falls away as he turns back to his wife.')
  d.cue(16, 'The forepaw withdraws. Nana turns first to her mistress, then her master.')
  const breakDown = d.word(17, 'break down', 'Mary bows into her hands. George draws out a white square and rises.')
  const unfit = d.word(17, 'dog for a nurse', 'She hides her muzzle; he steps round the chair and comes down to her height.')
  const cloth = d.word(17, 'put the handkerchief', 'Gather a corner into the hand; dab the nearer eye.')
  const both = d.word(17, 'Nana’s eyes', 'Across the bridge of the nose, dab the other eye, very carefully.')
  const curse = d.word(18, 'That fiend', 'George turns in a fury towards the open window.')
  const bark = d.word(18, 'bark', 'One answering snap of the jaw, softer than the cry.')
  const spare = d.word(18, 'never upbraided', 'Mary checks her own answer with her forefinger.')
  const corner = d.word(18, 'right-hand corner', 'Let it rest just at that corner of the mouth.')

  const { mary, george } = emptyRoom(d, n)
  const nana = nurse(d, [7, 1.24, -1.408, 2.27], [paw, 1.517, -1.502, 2.192],
    [16, 1.517, -1.502, 2.192], [breakDown, 1.02, -1.854, 1.27],
    [unfit, 1.039, -1.814, 1.031], [curse, 1.039, -1.814, 1.031], [bark, .938, -1.85, 2.768])
  const card = piece(d.s.live, 'No. 27 · the invitation', m => {
    m.block(ivory, [0, -.001, 0], [.143, .002, .101], .0007, .003)
    for (const k of [-1, 1]) {
      m.rod(brass, [-.066, 0, k * .045], [.066, 0, k * .045], .00061)
      m.rod(brass, [.066 * k, 0, -.045], [.066 * k, 0, .045], .00061)
    }
    m.disc(paint('lacquer', 0x84333b), [-.043, -.0016, -.017], .014, .006)
  })
  ink(card, '27', lettering('27', -18, -13, 2.33), .89)(1)
  const hanky = prop(d.s, 'handkerchief'), change = prop(d.s, 'coin')
  const pawL = nana.root.getObjectByName('pawL')!
  d.guide(mary, 'Mrs. Darling', false, 1.5)
  focus(d, 'If only', true, () => point(nana.root.getObjectByName('head')!, 0, .363, 0))
  const leave = breakDown + .076, low = unfit + .032
  d.block((p, t) => {
    const admit = peak(p, no, georgeAt, nights)
    const pulse = peak(p, culpa, culpa + .068, culpa + .111) + peak(p, culpa + .111, culpa + .158, culpa + .22)
    const grief = ease(p, 16, breakDown)
    const rise = ease(p, 17, leave)
    const wipe = hold(p, unfit, cloth, both, bark)
    const echo = peak(p, bark - .044, bark + .016, bark + .101)
    const weight = hold(p, paw, held, 16, 16.52)
    n.fire(.56 - .22 * peak(p, 10, nights, coin) + .26 * peak(p, nights, coin, invite))
    nana.move(p, {
      paw: weight, pitch: -.33 * weight + .34 * peak(p, 17, unfit, cloth) - .35 * echo,
      turn: .21 * peak(p, 16, 16.52, breakDown), tail: .029,
      tear: hold(p, bowl, wet, cloth, curse), bite: .83 * echo, shake: .26 * echo,
    })
    mary.watch(p < fault || p >= bark ? n.latch : p < no ? nana.jaw : p < invite ? george :
      p < bowl ? vec(2.34, .735, -1.821) : p < 16 ? george : nana.jaw)
    mary.mood.grief = .32 + .28 * peak(p, friday, fault, no) + .61 * grief
    mary.mood.tears = .58 * grief
    mary.mood.bend = .19 * weight + .17 * peak(p, 10, nights, coin) + .36 * grief
    mary.mood.lean = .13 * weight
    mary.pose('sitWeep', hold(p, 16.76, breakDown, bark, spare))
    if (p >= 17) {
      george.route(p, [17, 2.787, -1.953, -.64, seat(george, .45)],
        [leave, 2.368, -1.126, -.538], [unfit - .062, 1.922, -.774, -1.934],
        [low, 1.64, -.981, -2.72], [curse, 1.64, -.981, -2.72],
        [bark, 1.54, -.916, -2.861], [corner, 1.67, -.816, 2.39])
      george.pose('idle', rise)
      george.pose('kneel', ease(p, unfit - .073, low) * (1 - ease(p, curse, bark)))
    }
    george.mood.shake = .22 * peak(p, held, no, georgeAt) * Math.cos(t * 7)
    george.mood.bend = .087 + .13 * pulse + .23 * peak(p, 10, nights, coin) - .17 * wipe
    george.mood.brow = -.61 * peak(p, both, curse, spare)
    george.mood.grief = .24 + .42 * admit + .39 * hold(p, bowl, wet, unfit, cloth)
    george.mood.smile = .46 * peak(p, 15, 15.38, 16)
    george.mood.tears = .31 * grief
    george.watch(p < pour ? mary : p < wet ? vec(-1.69, .027, 3.19) : p < curse ? nana.jaw : n.latch)
  })
  d.contact((p, t) => {
    const cardUp = hold(p, coin, invite, wet, 14.43)
    const chest = hold(p, 14, 14.42, 15, 16)
    card.position.copy(mary.local(.091, .771 + .213 * cardUp + .356 * chest, .31 - .136 * chest))
    card.rotation.set(.13 + .91 * cardUp + 1.46 * chest, -.55 + pi, .063 * Math.sin(t), 'YXZ')
    const wrist = mary.hand('left', point(card, .064, .009, .023), 1 - ease(p, 16, 17), .43, .26)
    const support = hold(p, paw - .18, held, 16, 16.52)
    mary.hand('right', point(pawL, 0, .013, .017), support, .44, .4, vec(0, 1, 0))
    mary.hand('right', mary.at('lips', -.027, .007, .014), ease(p, spare, corner), .63, .126)
    const count = hold(p, nights, coin, 11, invite)
    change.visible = count > 0
    change.position.copy(george.hand('left', george.local(.19, .945, .31), count, .74, .47))
    change.rotation.set(half, pi * 2 * ease(p, nights, coin), .43)
    george.hand('right', wrist.clone().add(vec(0, .027, -.003)), peak(p, held, no, georgeAt), .65)
    george.hand('right', george.at('chest', -.062, .038, .163), hold(p, no, georgeAt, 9.94, 10), .9, .57)
    const pourAgain = peak(p, 12, pour + .14, bowl + .23)
    george.hand('right', george.local(-.23, .89, .487), pourAgain, .76, .65, vec(.4, -1, 0))
    const wipe = hold(p, unfit, cloth, both, curse + .12)
    const eye = (name: string) => point(nana.root.getObjectByName(name)!, 0, .006, .028)
    const eyelet = eye('eyeR').lerp(eye('eyeL'), ease(p, cloth, both))
    const pocket = george.at('chest', -.168, -.012, .142)
    const from = pocket.clone().lerp(eyelet, wipe)
    const hand = george.hand('right', from, hold(p, 16, breakDown, curse, bark), .64, .41)
    hanky.visible = p > 17 && p < bark
    hanky.position.copy(hand)
    hanky.rotation.set(.06, george.yaw, .17 * Math.sin(7 * t))
  })
}

export function lastRomp(d: Direction, n: Nursery) {
  d.cue(39, 'In the empty nursery Mary’s hand travels through the old circle by itself.')
  const then = d.word(39, 'recalling', 'Offer George the place in the round that once belonged to a child.')
  const stop = d.word(40, 'last romp', 'He accepts the hand; the motion stops as soon as he says last.')
  const ask = d.word(41, 'Michael suddenly said', 'She tips one shoulder and borrows the angle of Michael’s head.')
  const know = d.word(41, 'get to know me', 'Hold the other hand at exactly his height. Give the small question to George.')
  const yes = d.word(42, 'remember', 'In answer find the spot on his shoulder where a small hand held on.')
  const sweet = d.word(43, 'rather sweet', 'Smile briefly towards the three undisturbed pillows.')
  const ours = d.word(44, 'ours, ours', 'Close first one hand and then the other over their joined fingers.')
  const gone = d.word(44, 'now they are gone', 'No more circling. Let the hands sink together. Nana lays her chin down too.')
  const { mary, george } = emptyRoom(d, n)
  const nana = nurse(d, [39, 1.02, -1.593, 1.54])
  focus(d, 'Mrs. Darling · the question', false, () => eyes(mary).add(vec(0, .18, 0)))
  focus(d, 'Mr. Darling · ours', true, () => eyes(george).add(vec(0, .18, 0)))
  d.block(p => {
    const question = hold(p, ask, know, 42, yes + .47)
    const loss = ease(p, ours, 45)
    const memory = peak(p, 42, sweet, ours)
    nana.move(p, { sleep: .27 + .72 * loss, tail: .11 * memory, pitch: -.24 * question })
    mary.watch(p < ask ? vec(-.61, 1, 1.07) : p > sweet ? n.michael.pillow : george)
    mary.mood.smile = .47 * peak(p, 39, then, stop) + .41 * memory
    mary.mood.tilt = .24 * question
    mary.mood.nod = -.21 * question + .28 * loss
    mary.mood.grief = .36 * peak(p, then, stop, ask) + .68 * loss
    mary.mood.tears = .34 * loss
    george.watch(p < stop || p >= ask ? mary : n.michael.pillow)
    george.mood.grief = .58 * peak(p, then, stop, ask) + .88 * loss
    george.mood.bend = .16 * peak(p, 39, stop, ask) + .29 * loss
    george.mood.nod = .21 * peak(p, know, yes, sweet) + .114 * loss
    george.mood.lids = .77 * ease(p, gone, 45)
    george.mood.tears = .64 * loss
    n.fire(mix(.57, .29, loss))
  })
  d.contact(p => {
    const a = 2 * pi * ease(p, 39, then)
    const press = ease(p, sweet, ours)
    const somewhere = vec(2.402 + .159 * Math.sin(a), .91 + .159 * Math.cos(a) - .314 * ease(p, ours, 45), -1.799)
    const hand = mary.hand('left', somewhere, 1, .19 + .51 * press)
    george.hand('right', hand.clone().add(vec(.009, .013, .01)), ease(p, then, stop), .44 + .34 * press)
    mary.hand('right', vec(1.965, 1, -1.836), peak(p, ask, know, 42.7), .077, .019, vec(0, -1, 0))
    george.hand('left', george.at('armL', -.028, .076, -.018), peak(p, 41.94, yes, sweet), .47)
    george.hand('left', hand.clone().add(vec(.046, .044, .026)), ease(p, ours, gone), .51)
  })
}
