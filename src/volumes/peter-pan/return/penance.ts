import { Group } from 'three'
import { ring } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction } from '../direction'
import { focus, nurse } from '../firsts/room'
import { bronze, iron, joint, silver, work } from '../props/bench'
import { folded, husband, inside, restHands } from './inside'
import { above, arrive, children, clasp, down, half, pi, sustain, type Room } from './room'

/** The narrator's two alternative endings are silent. Keep Mary on the
 * same mark through both: the arms which opened are the arms that fold. */
export function waiting(d: Direction, n: Room) {
  const begin = d.cue(5, 'Kneeling in the gap between two beds. Test the first sheet with the back of a hand.')
  const lost = d.word(5, 'heartless flight', 'She hears the casement. Nana looks up at her first.')
  const sympathy = d.word(5, 'sorrowful sympathy', 'Smooth the crease where a head ought to be.')
  const please = d.word(5, 'Do go back', 'Leave that hand where it is; with the other, wave the sympathy away.')
  const small = d.cue(6, 'Turn in the narrow gap to the smallest bed. Inspect the turned edge.')
  const air = d.word(6, 'properly aired', 'Once upwards, allowing the air in before the quilt settles again.')
  const cross = d.word(6, 'servants', 'Stand, look across at John’s, finish the job.')
  const johns = d.word(6, 'properly aired', 'Tug his cover square on the same side he fell out of.', 2)
  const away = d.word(6, 'week-end', 'A glance to the door is as near to going away as she gets.')
  const forgive = d.word(6, 'never forgive us', 'The nurse comes up to her hand.')
  const secret = d.cue(7, 'An unaccountable lift of the head, away from the dog.')
  const thursday = d.word(7, 'Thursday week', 'Drop a corner of the sheet and listen.')
  const wish = d.word(7, 'planning it out', 'Borrow the light and the children’s version of the homecoming.')
  const joy = d.word(7, 'mother’s rapture', 'Her arms open from the elbows before her face changes.')
  const shout = d.word(7, 'father’s shout', 'George throws his head back. The youngest lands last.')
  const leap = d.word(7, 'Nana’s leap', 'The first embrace will belong to Nana.')
  const catchHim = d.word(7, 'embrace them first', 'Michael gets both hands into her ruff.')
  const spoiled = d.word(7, 'How delicious', 'Try their other reception; out goes the sunlight.')
  const grand = d.word(7, 'enter grandly', 'Three affected, elaborate bows, with a different degree of conviction.')
  const withhold = d.word(7, 'offer Wendy', 'Close her mouth and turn it away from the upturned face.')
  const dash = d.word(7, 'Dash it all', 'George finds his coat tails more interesting than the boys.')
  const real = d.word(7, 'However', 'Leave her alone in the aisle. The dog has not moved.')
  const thanks = d.word(7, 'upbraid us', 'Pick up the interrupted work.')
  const days = d.cue(8, 'Count off the days in the little scallops of the hem.')
  const cost = d.cue(9, 'Against ten days, ten minutes: close her palm on a single scallop.')
  const answer = d.cue(10, 'Lay the hand flat so the creases go out.')
  const way = d.cue(11, 'Look to Nana and let the first suggestion of a smile go by.')
  const ready = d.cue(12, 'Go no farther. See the other two beds over her shoulder.')
  const aired = d.word(12, 'All the beds', 'The linen quiet, start for the bay.')
  const open = d.word(12, 'window is open', 'Rest her hands on the sill, leaving its whole width free.')
  const look = d.word(12, 'lookers-on', 'Search the other windows one by one.')
  const hurt = d.word(12, 'jaggy things', 'The draught lifts her cuff. Turn the wrist over in it.')

  const mary = d.actor('maryWaiting', -2.97, -.34)
  const george = d.actor('george', 1, -.23)
  const family = children(d), { wendy, john, michael } = family
  const dog = nurse(d, [begin, -1.22, -.32, -half], [lost, -1.28, -.39, -2.08],
    [small, -1.21, -.16, -1.43], [air, -1.14, 1.23, -.42],
    [johns, .36, 1.11, half], [away, 1.11, .93, 1.18], [forgive, 1.26, 1.08, 1.22],
    [thursday, .74, 1.47, -1.99], [leap, .60, 1.58, -2.65],
    [catchHim, .29, 1.24, -2.73], [spoiled, .36, 1.54, -2.59],
    [real, 1.03, 1.24, 1.64], [thanks, 1.33, 1.03, 1.39],
    [ready, 1.37, .79, 1.77], [open, .79, -1.26, -2.94], [hurt, .69, -2.17, -2.89])
  n.moveKennel(-2.76, 0, 4.23, half, false)
  d.s.view(.14, 2.89, -2.65, -.45, .97)
  focus(d, 'Mrs. Darling', false, p => p >= leap && p < spoiled ? above(michael) : above(mary))
  focus(d, 'The waiting hands', true, p => p >= cost && p < aired ? mary.grip('right') : above(mary))
  d.block((p, t) => {
    const imagined = p >= wish && p < real
    const happy = hold(p, wish, joy, catchHim, spoiled)
    const lift = peak(p, leap, catchHim, spoiled)
    dog.move(p, { crouch: 1 - ease(p, lost, sympathy), turn: -.38 * peak(p, away, forgive, secret),
      pitch: -.16 * happy + .19 * ease(p, way, ready), rear: .19 * lift, bite: .46 * lift, tail: .11 + .72 * happy })
    dog.root.position.y += lift * .28
    dog.root.rotation.x = -.18 * lift
    n.curtains(0, .21 * peak(p, begin, lost, sympathy) + .42 * ease(p, aired, open) * (.62 + .38 * Math.sin(t * .87)))
    d.s.exposure = 1 + .21 * happy - .11 * hold(p, catchHim, spoiled, dash, real)
    n.wendy.tuck(.27 * peak(p, begin, sympathy, please))
    n.michael.tuck(.53 * peak(p, small, air, cross))
    n.john.tuck(.38 * peak(p, cross, johns, away) + .17 * peak(p, days, cost, answer))
    george.visible = wendy.visible = michael.visible = john.visible = imagined
    if (imagined) {
      const bow = peak(p, spoiled, grand, withhold)
      arrive(family, d.u(p, wish, leap))
      const rebuff = ease(p, grand, withhold)
      const greet = d.u(p, joy, leap)
      wendy.pivot.rotation.y = turn(wendy.yaw, -.025, greet)
      michael.pivot.rotation.y = turn(michael.yaw, .428, greet)
      michael.pivot.position.y += .411 * lift
      michael.fly(.48 * lift, .13)
      john.pivot.rotation.y = turn(john.yaw, .412, greet)
      mary.place(-.96, .065, pi - .94 * rebuff)
      mary.pose('embrace', happy)
      mary.mood.smile = .8 * happy - .19 * rebuff
      mary.mood.shake = .44 * rebuff
      mary.mood.bend = .47 * happy
      mary.watch(wendy, 1 - rebuff)
      george.place(1.19, -.18, -2.87 + .56 * ease(p, withhold, dash))
      george.pose('dance', .9 * peak(p, joy, shout, catchHim))
      george.mood.jaw = .71 * peak(p, joy, shout, leap)
      george.mood.nod = -.27 * happy
      george.mood.brow = -.47 * rebuff
      george.watch(john, 1 - rebuff)
      john.mood.bend = .51 * bow
      michael.mood.bend = .19 * bow
      wendy.mood.bend = .38 * bow
      wendy.mood.smile *= 1 - rebuff
      wendy.mood.brow = .45 * rebuff
      wendy.watch(mary)
      michael.watch(dog.jaw)
      john.watch(george)
      return
    }
    mary.route(p, [begin, -2.97, -.34, pi], [please, -2.97, -.34, pi],
      [small, -2.94, -.087, 0], [air, -2.94, -.087, 0], [cross, -2.64, -.19, half],
      [cross + .075, -.68, .11, 1.04], [johns, 2.83, 1.27, 0], [away, 2.70, 1.26, -.48],
      [forgive, 2.21, 1.22, -1.78], [thursday, 2.21, 1.22, -2.57],
      [wish, -.96, .065, pi], [real, -.96, .065, pi - .94],
      [thanks, 2.82, 1.29, 0], [answer, 2.82, 1.29, 0], [way, 2.58, 1.27, -.63],
      [ready, 2.33, 1.18, -1.89], [aired, 1.22, .03, -2.6], [open, .15, -4.14, pi])
    mary.pose('kneel', 1 - ease(p, air, cross) + sustain(d, p, cross, johns, away, forgive)
      + sustain(d, p, real, thanks, answer, ready))
    mary.pose('listen', .44 * peak(p, forgive, secret, thursday))
    mary.mood.bend = .29 * peak(p, lost, sympathy, please) + .68 * ease(p, aired, open)
    mary.mood.tilt = .07 * Math.sin(t * .56) + .16 * peak(p, cost, way, ready)
    mary.mood.grief = .17 + .24 * peak(p, secret, thursday, wish)
    mary.mood.smile = -.07 + .3 * peak(p, answer, way, ready)
    mary.watch(vec(0, 1.84, -5), peak(p, begin, lost, sympathy))
    mary.watch(dog.jaw, peak(p, away, forgive, secret) + peak(p, answer, way, ready))
    mary.watch(vec(.14 - 2.6 * peak(p, open, look, hurt), 1.79, -10), ease(p, aired, open))
  })
  d.contact(p => {
    if (george.visible) {
      const catchDog = peak(p, leap, catchHim, spoiled)
      michael.hand('right', point(dog.jaw, .089, .021, -.121), catchDog, .39)
      michael.hand('left', point(dog.jaw, -.092, .026, -.121), catchDog, .38)
      return
    }
    const spread = d.u(p, lost, sympathy)
    mary.hand('right', vec(-2.82 - .45 * spread, .586 + .048 * spread, -.874),
      1 - ease(p, sympathy, please), .11, .08, down())
    mary.hand('left', mary.local(.34, 1.11, .52), peak(p, sympathy, please, small), .16)
    mary.hand('left', vec(-2.76, .59 + .097 * peak(p, small, air, cross), .39),
      peak(p, please, air, cross), .44, .18, down())
    const count = d.u(p, days, cost)
    const hem = .3 * count + .01 * Math.sin(count * 20 * pi)
    mary.hand('right', vec(2.65 + hem, .591 + .036 * peak(p, days, cost, answer), 1.77),
      peak(p, cross, johns, away) + sustain(d, p, real, thanks, answer, way),
      .14 + .61 * peak(p, days, cost, answer), .09 + .41 * peak(p, days, cost, answer), down())
    mary.hand('right', point(dog.jaw, 0, .116, -.119), peak(p, away, forgive, secret), .16)
    const turnOver = ease(p, look, hurt)
    for (const side of ['right', 'left'] as const) {
      const right = side === 'right'
      mary.hand(side, vec(right ? .34 : -.082, .758 + (right ? .19 * turnOver : 0), -4.45),
        ease(p, aired, open), .18, .12, right ? vec(turnOver, 2 * turnOver - 1, 0) : down())
    }
  })
}

// A remnant of the chain that broke. The links change their plane at
// every joint. George lets the last of it go as he puts his weight down.
function chain(d: Direction) {
  const chain = joint(d.s.live, 'The broken tether')
  const links: Group[] = []
  for (let i = 0; i < 22; i++) {
    const root = joint(chain, 'Oval link')
    work(root, 'Blued iron · long links', 'steel', m => {
      m.outline(iron, [0, 0, 0], ring(6.8, 21, 12), 1.96, 8)
      m.bead(bronze, [6.84, 0, 0], [2.1, 2.1, 2.6])
    })
    if (!i) work(root, 'The sprung eye', 'steel', m => {
      m.tube(silver, [[0, 0, -9], [0, -5, -16], [0, -8, -22], [0, 0, -26], [0, 9, -24]],
        [1.8, 2.4, 1.94], 9, 21)
    })
    links.push(root)
  }
  return (from: ReturnType<typeof vec>, fall: number, visible: boolean) => {
    chain.visible = visible
    const gravity = from.y * (1 - fall)
    links.forEach((link, i) => {
      const hang = Math.min(i * .019, gravity), slack = i * .019 - hang
      const angle = slack * 10
      link.position.set(from.x - .1 * Math.sin(angle), .011 + gravity - hang, from.z - .1 * (1 - Math.cos(angle)))
      link.rotation.set(half * (1 - ease(slack, 0, .02)), -half - angle, .37 + half * (i % 2), 'YXZ')
    })
  }
}

export function kennel(d: Direction, n: Room) {
  const empty = d.cue(13, 'Let the eye fall on the bare boards where the kennel belongs.')
  const memory = d.word(13, 'When the children', 'The night of the flight: put the kennel back. George has the loose chain.')
  const blame = d.word(13, 'all the blame', 'Offer her the hand that fastened it, with the links still in it.')
  const wiser = d.word(13, 'wiser than he', 'Nana smells them. He cannot quite meet her eye.')
  const bald = d.word(13, 'baldness', 'An absent hand goes up over the crown and pulls away.')
  const decide = d.word(13, 'anxious care', 'Look past his wife at the open door of the kennel.')
  const stoop = d.word(13, 'went down', 'Both knees, one hand and the other. The chain spills out.')
  const crawl = d.word(13, 'all fours', 'Weight over the wrists; one knee goes ahead at a time.')
  const inwards = d.word(13, 'into the kennel', 'Duck the head, let the shoulders pass and turn within the arch.')
  const call = d.word(13, 'dear invitations', 'Mary offers her hand to lead him out. He takes it, but stays.')
  const no = d.cue(14, 'One sad shake. The palms part, his first.')
  const swear = d.cue(15, 'Kiss the fingers which offered help, then close his own round the jamb.')
  const excess = d.word(15, 'in excess', 'Square the shoulders until his hair almost brushes the arch.')
  const humble = d.word(15, 'humble man', 'Mary comes down to his level of her own accord.')
  const talk = d.word(15, 'their children', 'Measure off the heights of three different children in the air.')
  const obey = d.cue(16, 'The master makes way for the nurse.')
  const refuse = d.word(16, 'not let her', 'A quiet palm, no more chains. The muzzle stops short of the threshold.')
  const defer = d.word(16, 'followed her wishes', 'Take the paw instead, bend to it while Mary watches.')
  const mary = d.actor('maryWaiting', -1.42, 3.61), g = husband(d), tether = chain(d)
  const dog = nurse(d, [empty, .24, 3, -1.15], [memory, .08, 3.52, -1.13],
    [wiser, -.33, 3.58, -.74], [decide, .24, 3.92, -1.25], [crawl, .08, 4, -1.43],
    [call, -.25, 4.52, -1.81], [swear, -.33, 4.39, -1.71],
    [obey, -.52, 4.42, -1.65], [refuse, -.93, 4.31, -1.52], [defer, -.94, 4.29, -1.54])
  d.s.view(.72, 1.68, -1.31, 4.04, .99)
  focus(d, 'George Darling', false, p => above(p < memory ? mary : g))
  focus(d, 'The kennel door', true, p => above(p >= memory ? g : mary))
  d.block(p => {
    n.moveKennel(-2.76, 0, 4.23, half, p >= memory)
    const travel = d.u(p, crawl, call), low = sustain(d, p, stoop, crawl, inwards, call)
    const time = d.u(p, inwards, call)
    const stop = peak(p, obey, refuse, defer)
    g.visible = p >= memory
    dog.move(p, { pitch: .29 * peak(p, blame, wiser, bald) - .26 * stop,
      turn: .25 * peak(p, crawl, call, no), paw: ease(p, refuse, defer), tail: .13, tear: .31 })
    mary.route(p, [empty, -1.42, 3.46, -.6], [blame, -1.59, 3.29, .72],
      [crawl, -1.55, 3.37, .4], [call, -1.59, 3.79, -.82],
      [excess, -1.59, 3.79, -.82], [talk, -1.58, 3.73, -.73], [refuse, -1.35, 3.44, -.48])
    mary.pose('kneel', hold(p, inwards, call, swear, excess) + ease(p, excess, humble))
    mary.watch(g, ease(p, memory, blame))
    mary.watch(dog.jaw, ease(p, obey, refuse))
    mary.mood.grief = .29 + .31 * peak(p, decide, no, excess)
    mary.mood.smile = -.09 + .36 * peak(p, humble, talk, refuse)
    mary.mood.tilt = .156 * peak(p, no, swear, excess)
    if (p < call) {
      const x = mix(-.90, -2.69, ease(travel, 0, .65)) + .477 * ease(travel, .65, 1)
      g.place(x, 4.23 + .041 * Math.sin(pi * time), turn(-half, half, time), .105 * ease(travel, .41, .67))
      g.pose('kneel', ease(p, decide, stoop))
      g.mood.bend = .23 * peak(p, memory, wiser, bald) + 1.26 * low + .264 * time
      g.mood.nod = .17 * peak(p, blame, wiser, bald) - .44 * low
      g.watch(dog.jaw, hold(p, memory, blame, wiser, bald))
      g.watch(vec(-2.22, .41, 4.24), hold(p, bald, decide, inwards, call))
    } else {
      inside(n, g, 0, .49 * peak(p, no, swear, excess))
      g.watch(mary)
      g.watch(dog.jaw, ease(p, talk, obey))
      g.mood.shake = .23 * Math.sin(2 * pi * ramp(p, no, swear)) * peak(p, no, no + .5, swear)
      g.mood.bend += -.19 * peak(p, swear, excess, humble) + .48 * ease(p, refuse, defer)
    }
    g.mood.grief = .51 - .34 * ease(p, excess, talk)
    g.mood.brow = .28 * peak(p, decide, call, swear)
  })
  d.contact(p => {
    const low = sustain(d, p, stoop, crawl, inwards, call)
    const shunt = Math.sin(6 * pi * d.u(p, crawl, inwards)) * low
    const rest = ease(p, inwards, call)
    folded(g, ease(p, decide, stoop) * (1 - rest), .37 + .051 * low, shunt)
    restHands(g, 0, rest)
    g.hand('left', g.at('head', .035, .159, .021), peak(p, wiser, bald, decide), .21)
    for (const k of [-1, 1]) {
      const hand = k === 1 ? 'left' : 'right'
      const mark = g.local(.196 * k, .028 + Math.max(0, -k * shunt) * .084, .563 + k * .131 * shunt)
      mark.y += .105 * ease(-mark.x, 1.83, 1.91) - g.y
      g.hand(hand, mark, low, .14, .08, down())
    }
    const take = peak(p, memory, blame, decide)
    const links = g.hand('right', vec(-.82, .856, 3.92), take, .87)
    tether(links.lerp(vec(-1.02, .019, 4.43), ease(p, stoop, crawl)), ease(p, stoop, crawl), g.visible)
    const help = sustain(d, p, inwards, call, no, swear)
    clasp(g, mary, vec(-1.828, .84, 3.975), help, peak(p, call, no, swear))
    const kiss = peak(p, no, swear, excess)
    const to = g.at('lips', -.014, -.012, .03)
    mary.hand('right', to, kiss, .24, .12)
    g.hand('left', to.add(vec(0, -.046, -.035)), kiss, .65)
    g.hand('right', point(n.kennel, -.487, .719, .879), peak(p, swear, excess, humble), .82)
    const height = .92 + .153 * peak(p, humble, talk, obey) - .18 * ease(p, talk, obey)
    g.hand('right', vec(-1.73, height, 4.39), peak(p, humble, talk, obey), .15, .1, down())
    g.hand('right', vec(-1.738, .76, 4.31), peak(p, obey, refuse, defer), .12, .07, vec(1, 0, 0))
    const paw = dog.root.getObjectByName('pawL')!
    g.hand('left', point(paw, 0, .033, -.032), ease(p, refuse, defer), .32, .18, down())
  })
}
