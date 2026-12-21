import { Quaternion } from 'three'
import { paint } from '../../../furniture/finishes'
import { sequence, tau, type P } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { eyes, focus, half, nurse, pi, piece, seat, sleepers, type Nursery } from './room'
import { shadow } from './shadow'
import { cords, drape, rollerEnd, stored } from './silk'
import { accountsBook } from './writing'

const { sin, cos } = Math

// In the other room, a characteristically elaborate precaution against
// muddling the cost of two coats. The folds contract about his own brow.
function towel(d: Direction) {
  const white = paint('batiste', 0xdcdcd1), band = paint('batiste', 0x508586)
  return piece(d.s.live, 'George · a wet towel', m => {
    const surface = (u: number, v: number): P => {
      const a = tau * u + .36 * v
      const r = .111 - .011 * cos(tau * v) + .006 * sin(a * 7 + 16 * v) + .003 * cos(48 * v)
      return [r * sin(a), -.039 + .092 * v + .013 * cos(a + 1.23), r * 1.093 * cos(a)]
    }
    m.patch(white, 82, 38, (u, v) => [...surface(u, v), .84 + .13 * sin(5 * u + 23 * v), .63 * u, .11 * v], true)
    for (const v of [.01, .05, .91, .94, .99])
      m.tube(band, sequence(90, i => surface(i / 90, v)), .0017, 6, 0, true)
    for (let i = 0; i < 7; i++) {
      const x = .073 + i * .0054
      m.tube(i % 3 ? white : band, [[x, .017, -.058], [x + .021, -.014, -.102],
        [x + .004, -.105, -.134], [x + .024, -.156, -.17]], .0054, 7, 19)
    }
  })
}

export function washing(d: Direction, n: Nursery) {
  d.cue(4, 'With the decision already made, Nana turns about without letting either heel escape her teeth.')
  const idea = d.word(4, 'best thing to do', 'Mary gives way to her, and puts a hand to the fastening.')
  const hung = d.word(4, 'hung it out', 'Up on her hind legs, the nurse brings the heels through the opening.')
  const window = d.word(4, 'at the window', 'Slip them through the little brass ring. Open the mouth and draw back.')
  const back = d.word(4, 'come back for it', 'The night air pulls the fingers out from the house. Look outside for the owner.')
  const easy = d.word(4, 'can get it easily', 'See how accessible! A very small wag and a glance at the sleeping charges.')
  d.cue(5, 'Mary looks beyond the flapping silhouette, down the immaculate row of houses.')
  const laundry = d.word(5, 'like the washing', 'Instant embarrassment: up with both hands, catch the heels and lift the ring off.')
  const town = d.word(5, 'tone of the house', 'Haul it to the right side of the sill and pull the leaves to.')
  const tell = d.word(5, 'showing it', 'Take a few steps with it towards the dressing passage, then think better of it.')
  const sum = d.word(5, 'totting up', 'In the adjoining bedroom George has begun another sum.')
  const coats = d.word(5, 'John and Michael', 'One column per coat; compare the difference with the length of the pencil.')
  const wet = d.word(5, 'wet towel', 'A hand to the cool fold at his temple. Lower it over his eyebrows.')
  const mind = d.word(5, 'brain clear', 'Run the pencil back up the columns. Mary turns back from the passage.')
  const shame = d.word(5, 'shame to trouble him', 'Lay out the article along the floor by the chest, bringing the soft head flat.')
  const say = d.word(5, 'he would say', 'The finger in the other room comes up as if to deliver an objection.')
  const dog = d.word(5, 'dog for a nurse', 'Spare the nurse the slight. Smooth away the last wrinkle.')
  const roll = d.word(6, 'roll the shadow', 'Begin with the loose hair, catch the arms inward, follow the winding edge all the way down.')
  const away = d.word(6, 'away carefully', 'The last turn takes the heels. Take the roll in the left hand, the knob with the right.')
  const drawer = d.word(6, 'a drawer', 'Put it between the two piles of clean linen, well back from the dovetails.')
  const until = d.word(6, 'until a fitting', 'Press very lightly to keep it from unrolling. Withdraw the fingers and close.')
  const husband = d.word(6, 'her husband', 'Rest the hand on the wood and listen. The last scratch of a pencil.')

  const mary = d.actor('mary', .412, -1.627), george = d.actor('george', -6.59, -1.64, 1.34, 'sit')
  const cloth = shadow(d.s), pull = cords(d, n)
  const nana = nurse(d, [4, -.43, -2.61, .56], [idea, .148, -2.841, 2.97],
    [hung, .207, -4.05, pi], [window, .212, -4.279, pi], [window + .058, .212, -4.21, pi],
    [back, .33, -3.57, -2.74], [easy, .51, -2.913, .86],
    [5, .53, -2.556, 1.78], [tell, .96, -1.73, .26], [mind, .69, -.57, -1.45],
    [dog, -.29, -.735, -2.52])
  const sumBook = accountsBook(d, george, 'Winter great-coats', [
    [4.04, idea, -117, -55, 'J'], [back, easy, 41, -55, 'M'],
    [5, laundry, -114, -36, '1 10 0'], [laundry, town, 35, -36, '1 5 6'],
    [tell, sum, -114, -19, '0 3 6'], [sum, coats, 35, -19, '0 2 0'],
    [coats, wet, 0, 0, [[[-131, -1], [-54, -1]], [[29, -1], [104, -1]]]],
    [wet, mind, -114, 15, '1 13 6'], [mind, shame, 35, 15, '1 7 6'],
    [6, roll, -114, 48, '3 1 0'], [until, husband, 0, 0, [[[-124, 66], [-41, 66]]]],
  ])
  const rag = towel(d)
  const remove = mix(laundry, town, .36), shut = mix(town, tell, .58)
  const lay = mix(shame, say, .79), coil = mix(roll, away, .93)
  const insert = mix(drawer, until, .84)
  sleepers(d, n)
  d.s.view(1.24, .948, -.14, -2.85, 1.07)
  focus(d, 'Nana’s laundry', false, () => point(cloth.root, 0, .21, 0))
  focus(d, 'The top drawer', true, () => point(cloth.root, 0, .24, 0))
  n.gas(0)
  n.fire(.54)
  n.nights(.83, .83, .83)
  d.block((p, t) => {
    const rear = hold(p, idea, hung, window, back)
    const wind = hold(p, idea, hung, town, shut)
    const onFloor = hold(p, shame, lay, coil, drawer)
    const intoDrawer = hold(p, coil, drawer, until, husband)
    n.drawer(intoDrawer)
    n.window(wind, 0, ease(p, shut, tell))
    n.curtains(0, wind * (.36 + .21 * sin(3.2 * t)))
    nana.move(p, {
      rear: .45 * rear, pitch: -.13 * rear + .16 * peak(p, back, easy, 5),
      bite: .274 * peak(p, window - .014, window + .024, back),
      tail: .42 * peak(p, window, back, 5) + .13, turn: -.42 * peak(p, window, easy, 5),
    })
    mary.route(p, [4, .412, -1.627, -2.32], [4.078, .175, -2.15, -2.67],
      [idea, -.354, -4.073, 2.894], [hung, -.526, -4.046, 2.04],
      [easy, -.39, -4.14, 2.673], [laundry, .056, -4.179, pi], [remove, .046, -4.179, pi],
      [town, .11, -4.14, pi], [shut, .08, -4.103, pi], [tell, -.341, -3.674, -.24],
      [sum, -1.15, -.37, -.069], [coats, -1.61, 1.897, -.858], [wet, -2.71, 2.22, -half],
      [mind, -2.384, 2.27, half], [shame - .036, -1.46, 1.45, 2.87],
      [shame, -1.51, -1.945, -2.571], [lay, -1.029, -2.29, -half],
      [roll, -1.031, -2.32, -half], [coil, -2.301, -2.32, -half],
      [away, -2.646, -2.344, pi], [drawer, -2.79, -2.179, pi], [husband, -2.779, -2.394, pi])
    if (p >= roll && p <= coil) mary.place(-1.031 - 1.27 * ease(p, roll, coil), -2.32, -half)
    mary.pose('kneel', 1 - ease(p, 4, 4.083) + onFloor)
    mary.mood.bend = .32 * peak(p, 4.063, idea, hung) + .54 * hold(p, 5, laundry, remove, town) +
      (1.548 + .109 * peak(p, lay, roll, coil)) * onFloor + .68 * hold(p, coil, drawer, husband, 7) * (1 - onFloor)
    mary.mood.brow = -.49 * peak(p, back, laundry, town)
    mary.mood.shake = .145 * peak(p, sum, wet, shame) * sin(t * 5.9)
    mary.watch(p < idea ? nana.jaw : p < town ? vec(.21, 1.1, -4.86) :
      p < mind ? vec(-5.25, 1.43, 1.02) : p < lay ? nana.jaw :
      p < away ? vec(-1.44 - 1.27 * ease(p, roll, coil), .054, -2.34) : n.handles[0])
    george.place(-6.59, -1.64, 1.34, seat(george, .61))
    george.pose('read')
    george.mood.brow = -.38 * peak(p, tell, wet, shame)
    george.mood.nod = .095 * peak(p, 6, until, husband)
    george.watch(p < say || p > dog ? vec(-6.212, .96, -1.496) : vec(-5.25, 1.31, 1.1))
  })
  d.contact((p, t) => {
    const cool = peak(p, coats, wet, mind)
    sumBook.draw(t, 1, .74 * peak(p, shame, say, dog))
    const q = george.part('head').getWorldQuaternion(new Quaternion())
    rag.quaternion.copy(q)
    rag.position.copy(eyes(george)).add(vec(0, .098 - .016 * ease(p, wet, mind), -.086).applyQuaternion(q))
    george.hand('left', point(rag, .093, -.015, .058), cool, .49)
    const jaw = point(nana.jaw)
    const peg = vec(.212, 1.076, -4.865)
    const up = ease(p, window - .014, window + .006)
    const grip = ease(p, laundry, remove)
    const ready = hold(p, idea, window, remove, town)
    pull.cast(pull.rest.clone().lerp(peg, ready))
    mary.hand('right', point(n.latch), hold(p, 4.117, idea, idea + .004, idea + .018), .73)
    mary.hand('left', point(n.latch), hold(p, shut - .011, shut, shut + .006, tell), .73)
    mary.hand('left', point(pull.loop), peak(p, remove, town, shut), .56)
    const unhook = hold(p, 5, laundry, shame, lay)
    const reachFor = peg.clone().lerp(mary.local(-.19, 1.43, .35), ease(p, remove, town))
    const hand = mary.hand('right', reachFor, unhook, .7)
    const wound = ease(p, roll, coil)
    const a = cloth.root
    const floor = vec(-2.71, .014, -2.32)
    const show = hold(p, window, back, laundry, town)
    cloth.sample(wound, .23 * (1 - up) + .106 * show + .18 * unhook, t)
    if (p < lay) {
      const spread = ease(p, shame, lay)
      const outside = hold(p, hung, window, remove, town)
      const carry = jaw.lerp(peg, up).lerp(hand, grip).lerp(floor, spread)
      const yaw = mix(nana.root.rotation.y + .61, 0, up) + mix(0, -half, grip)
      drape(cloth, carry, yaw, (1 - up) + .42 * unhook, (1 - outside) * (1 - spread))
      a.rotateX(-half * outside)
      a.rotateZ(show * .11 * sin(t * 3.41))
    } else {
      const lift = ease(p, coil, drawer - .036)
      const place = ease(p, drawer, insert)
      const grasp = hold(p, lay, roll, insert, until)
      a.rotation.set(0, mix(-half, 0, lift), 0)
      a.position.copy(floor).lerp(mary.local(.089, 1.166, .346), lift).lerp(stored(n), place)
      mary.hand('left', rollerEnd(a, -1), grasp, .63)
      mary.hand('right', rollerEnd(a, 1), hold(p, lay, roll, coil, away), .72)
      const handle = hold(p, coil, away, drawer, insert) + hold(p, insert, until, husband, 7)
      mary.hand('right', point(n.handles[0]), handle, .89)
    }
  })
}
