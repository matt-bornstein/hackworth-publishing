import { ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { focus } from '../firsts/room'
import { bed, counterpane, edge, quiltHands } from './beds'
import { sleeping } from './inside'
import { atPiano } from './piano'
import { above, arrive, children, down, half, pi, sustain, touch, type Room } from './room'

export { embrace } from './embrace'

// Where each child is left, after Michael has been given his look.
const low = [-1.563, 4.261, -half] as const
const high = [-1.105, 4.78, -2.11] as const
const eldest = [-1.374, 3.615, -.774] as const

export function familiar(d: Direction, n: Room) {
  const home = d.cue(50, 'For once follow the three all the way in. The open leaves let them pass untouched.')
  const here = d.word(50, 'after all', 'Wendy takes the inside turn. John has to pedal hard not to hit her.')
  const alight = d.word(50, 'alighted', 'Heels, balls of feet, then the smallest heels.')
  const floor = d.word(50, 'quite unashamed', 'Three landings and a moment’s perfect composure.')
  const forgotten = d.word(50, 'youngest', 'Michael turns too far. Nothing he sees helps.')
  const brother = d.cue(51, 'Look to John for a clue.')
  const doubtful = d.word(51, 'doubtfully', 'Is that door supposed to be there?')
  const again = d.word(51, 'here before', 'One last look down at the carpet under his shoes.')
  const silly = d.cue(52, 'John likes knowing the answer.')
  const old = d.word(52, 'old bed', 'Show Michael the little brass acorn on the corner.')
  const feel = d.cue(53, 'Michael tries the old shape under his hand.')
  const shrug = d.word(53, 'conviction', 'It is no use. He lets go again.')
  const spot = d.cue(54, 'John sees something he knows much better.')
  const kennel = d.word(54, 'kennel!', 'The dash begins with a finger, the feet catching up.')
  const see = d.word(54, 'look into it', 'Brake with the palm against the jamb, duck to see under the arch.')
  const nana = d.cue(55, 'Wendy comes up softly so as not to alarm the nurse.')
  const whistle = d.cue(56, 'A low whistle passes back over the shoulder.')
  const man = d.word(56, 'man inside', 'John gives his sister just room enough to put her head in.')
  const father = d.cue(57, 'She recognises the stubble; he recognises her certainty.')
  const please = d.cue(58, 'A small hand pulls at John’s cuff.')
  const seeHim = d.word(58, 'good look', 'The others part. Michael looks at the sleeper for himself.')
  const big = d.word(58, 'not so big', 'Measure him: a small allowance at one end for the toes.')
  const disappointed = d.word(58, 'disappointment', 'The imagined pirate stands head and shoulders higher.')
  const hush = d.word(58, 'asleep', 'Wendy arrests the thought with a hand. Father does not wake.')
  const first = d.word(58, 'first words', 'She listens for his breathing, then lets her own breath go.')

  const family = children(d), { wendy, john, michael } = family
  const george = sleeping(d, n)
  atPiano(d, n)
  d.s.view(.19, 2.02, .01, -3.79, 1.47)
  focus(d, 'Michael', false, p => above(p < here ? wendy : michael))
  focus(d, 'A man inside', true, p => above(p < man ? john : p < please ? wendy : michael))
  d.block(p => {
    n.curtains(0, .56 * peak(p, home, here, alight) + .07)
    if (p < floor) {
      arrive(family, ramp(d.phase(p), d.phase(home), d.phase(floor)))
      return
    }
    wendy.route(p, [floor, -.94, -.54, .78], [brother, -1.179, -.479, .64],
      [old, -1.414, -.093, -.34], [kennel, -1.385, .17, -.19],
      [see, -1.236, 2.34, -.16], [nana, ...eldest], [whistle, ...eldest],
      [man, -1.637, 3.844, -.697], [father, -1.637, 3.844, -.697],
      [seeHim, ...eldest])
    john.route(p, [floor, .84, -.98, -.46], [again, .334, -.223, -.97],
      [old, -.22, .536, -1.22], [spot, -.61, 1.36, -.27],
      [kennel, -.72, 1.83, -.23], [see, -1.565, 4.176, -half], [whistle, -1.565, 4.176, -half],
      [man, -1.513, 4.44, -1.96], [please, -1.513, 4.44, -1.96], [seeHim, ...high])
    michael.route(p, [floor, -.06, .48, 2.19], [brother, -.23, .49, 2.52],
      [doubtful, -.65, .74, .14], [again, -.65, .74, -.97], [silly, -.73, .79, 2.57],
      [old, -1.66, 1.07, -1.32], [feel, -1.928, 1.273, -1.94],
      [shrug, -1.928, 1.273, -1.94], [kennel, -1.68, 1.54, -.12],
      [nana, -.77, 3.42, -.16], [man, -.971, 4.091, -.84],
      [please, -1.134, 4.183, -.92], [seeHim, ...low])
    const looking = hold(p, kennel, see, please, seeHim)
    const doubt = ease(p, floor, forgotten)
    const knot = peak(p, father, seeHim, hush)
    john.pose('crouch', .91 * looking)
    john.mood.bend = .269 * looking
    john.mood.smile = .6 - .32 * doubt + .24 * peak(p, again, silly, feel) - .42 * ease(p, see, whistle)
    john.mood.round = .87 * peak(p, nana, whistle, man)
    john.mood.jaw = .131 * peak(p, nana, whistle, man)
    john.mood.brow = .56 * peak(p, nana, whistle, father)
    john.watch(michael, 1 - ease(p, silly, old))
    john.watch(n.michael.post, peak(p, silly, old, shrug))
    john.watch(george, sustain(d, p, shrug, spot, see, whistle) + peak(p, man, please, hush))
    john.watch(wendy, peak(p, see, whistle, man) + ease(p, hush, first))
    wendy.watch(michael, 1 - ease(p, shrug, spot) + knot)
    wendy.watch(john, peak(p, shrug, spot, nana) + peak(p, seeHim, big, hush))
    wendy.watch(george, peak(p, see, man, seeHim) + ease(p, disappointed, first))
    wendy.pose('kneel', .85 * hold(p, nana, man, father, seeHim))
    wendy.mood.bend = .15 * peak(p, nana, father, seeHim) + .26 * ease(p, disappointed, hush)
    wendy.mood.brow = .61 * peak(p, man, father, please)
    wendy.mood.lids = .64 * peak(p, disappointed, hush, first)
    wendy.mood.smile = .6 - .31 * doubt - .33 * ease(p, whistle, man)
    michael.pose('crouch', .73 * ease(p, please, seeHim))
    michael.mood.nod = .161 * peak(p, doubtful, again, silly) - .088 * peak(p, seeHim, big, disappointed)
    michael.mood.smile = .6 - .56 * doubt
    michael.mood.tilt = -.164 * peak(p, forgotten, doubtful, silly) + .21 * peak(p, old, feel, shrug)
    michael.mood.grief = .35 * ease(p, big, disappointed)
    michael.watch(john, peak(p, floor, brother, doubtful) + peak(p, again, silly, old) + peak(p, man, please, seeHim))
    michael.watch(n.knob, peak(p, brother, doubtful, again))
    michael.watch(n.michael.post, hold(p, silly, old, feel, shrug))
    michael.watch(george, ease(p, please, seeHim))
  })
  d.contact(p => {
    john.hand('right', john.local(-.12, 1.356, .518), peak(p, silly, old, shrug), .86, -.06)
    michael.hand('left', point(n.michael.post, 0, -.034, 0), hold(p, old, feel, feel + .33, shrug), .9)
    john.hand('right', point(n.kennel, -.48, .604, .873), hold(p, kennel, see, whistle, man), .62, .4)
    touch(wendy, 'R', george.at('head', .086, .081, .024), peak(p, man, father, please))
    michael.hand('right', john.at('elbowL', 0, -.018, 0), peak(p, father, please, seeHim), .72)
    michael.hand('left', michael.local(.22, 1.06 + .58 * d.u(p, big, disappointed), .316),
      peak(p, seeHim, disappointed, hush), .13, .07, down())
    wendy.hand('left', michael.at('armL', .027, .057, 0), peak(p, disappointed, hush, first), .34)
  })
}

export function surprisePlan(d: Direction, n: Room) {
  const fear = d.cue(59, 'Keep the three in the order in which they last examined the kennel.')
  const taken = d.word(59, 'aback', 'John straightens; Wendy takes a little step away.')
  const surely = d.cue(60, 'John tests his own memory against his sister’s.')
  const sleep = d.word(60, 'sleep in the kennel', 'One finger points to the sleeper, then stops short of him.')
  const admit = d.cue(61, 'Wendy can give him no assurance.')
  const old = d.word(61, 'old life', 'She touches the button she came home with.')
  const chill = d.cue(62, 'A cold draught. Michael comes out from between them and takes her hand.')
  const blame = d.cue(63, 'Let John be the first to escape from the chill.')
  const mother = d.word(63, 'mother', 'A broad, ungrateful sweep at the empty room.')
  const then = d.cue(64, 'One head turns first: the little one.')
  const notes = d.word(64, 'began playing again', 'The first answer from the day room. A run along the aisle.')
  const hear = d.cue(65, 'Wendy arrives first at the day nursery, one hand on the woodwork.')
  const peep = d.word(65, 'peeping', 'Allow the face to come round the jamb, no farther.')
  const yes = d.cue(66, 'John puts his head below hers to make sure.')
  const notYou = d.cue(67, 'Michael has eyes only for Wendy.')
  const sleepy = d.word(67, 'sleepy', 'A rub at his eyelid with the back of a hand.')
  const twinge = d.cue(68, 'Draw in a breath at what the boy has just asked her.')
  const late = d.word(68, 'quite time', 'Touch his cheek; then look straight past him to Mary.')
  const creep = d.cue(69, 'John takes one low step into the doorway.')
  const hands = d.word(69, 'hands over her eyes', 'Show them the blindfold on his own eyes.')
  const stop = d.cue(70, 'Catch a sleeve before John takes the second step.')
  const gently = d.word(70, 'joyous news', 'Wendy thinks it better to turn back.')
  const idea = d.word(70, 'better plan', 'Indicate John’s bed first, directly behind him.')
  const slip = d.cue(71, 'Whisper the plan over one shoulder, already half-way home.')
  const beds = d.word(71, 'beds', 'Back onto the edges of the mattresses. Keep watch on the doorway.')
  const enter = d.word(71, 'when she comes in', 'Turn their legs in. Each one pulls up a different coloured quilt.')
  const never = d.word(71, 'never been away', 'Heads very still on their own pillows. Listen for the end of the tune.')
  const family = children(d), { wendy, john, michael } = family
  const george = sleeping(d, n)
  const mary = atPiano(d, n)
  d.s.view(.19, 1.72, -1.63, 4.19, .874)
  focus(d, 'Wendy and John', false, () => above(wendy))
  focus(d, 'The gentler plan', true, p => above(p >= never ? mary : p >= creep && p <= idea ? john : wendy))
  const tuck = (p: number, name: 'wendy' | 'john' | 'michael') => {
    const start = name === 'john' ? beds : name === 'michael' ? enter : mix(beds, enter, .53)
    return ramp(p, start, name === 'john' ? never : name === 'michael' ? 71.994 : 71.922)
  }
  d.block(p => {
    n.curtains(0, .42 * peak(p, old, chill, mother) + .06)
    wendy.route(p, [fear, ...eldest], [taken, -1.079, 3.34, .22],
      [sleep, -1.079, 3.34, -.59], [old, -1.079, 3.34, .42],
      [chill, -.951, 3.53, 1.32], [mother, -.272, 3.104, 2.12],
      [then, .236, 2.49, 2.44], [notes, 1.042, 1.08, 2.18],
      [hear, 3.89, -.42, 1.67], [peep, 4.089, -.254, 1.44],
      [yes, 4.089, -.254, 1.44], [sleepy, 3.62, -.291, -.64],
      [late, 3.62, -.291, -.63], [creep, 3.735, -.41, 1.34],
      [stop, 3.912, -.403, .84], [gently, 3.51, -.326, -.71],
      [idea, 1.85, -.38, -1.54], [slip, .67, -.362, -1.63],
      [beds, -1.91, -.34, -1.52], [mix(beds, enter, .53), ...edge('wendy')])
    john.route(p, [fear, ...high], [surely, ...high], [sleep, -1.25, 4.56, -1.78],
      [admit, -1.07, 4.476, pi], [chill, -.63, 4.49, pi],
      [blame, -.137, 4.196, 2.976], [then, .56, 3.39, 2.91],
      [hear, 1.62, 1.21, 2.09], [yes, 3.944, .312, half], [late, 3.944, .312, -.756],
      [creep, 4.064, .19, 1.51], [hands, 4.255, .031, half], [stop, 4.255, .031, half],
      [idea, 3.65, .64, -1.06], [beds, ...edge('john')])
    michael.route(p, [fear, ...low], [sleep, ...low], [old, -1.326, 4.07, 2.59],
      [chill, -.489, 3.72, -2.54], [blame, -.547, 3.51, -2.33],
      [then, -.078, 2.773, 2.4], [hear, .869, 1.017, 2.66],
      [yes, 2.84, .42, 1.96], [notYou, 3.263, .162, 2.61], [late, 3.263, .162, 2.61],
      [hands, 3.211, .337, 1.22], [stop, 3.211, .337, 1.22],
      [idea, 1.97, .62, -1.27], [slip, .976, 1.296, -1.29], [beds, -1.16, 1.55, -half],
      [enter, ...edge('michael')])
    const peek = hold(p, hear, peep, yes, notYou)
    john.pose('crouch', .78 * peak(p, hear, yes, notYou) + .46 * peak(p, late, creep, hands))
    john.mood.brow = .29 * peak(p, fear, surely, admit) - .18 * peak(p, chill, blame, then)
    john.mood.bend = -.093 * peak(p, fear, taken, surely) + .23 * peak(p, hear, yes, notYou)
    john.mood.tilt = .14 * peak(p, admit, old, chill)
    john.mood.smile = .07 + .42 * peak(p, notes, yes, notYou) + .49 * peak(p, late, hands, gently)
    john.mood.lids = peak(p, creep, hands, stop)
    john.watch(wendy, peak(p, fear, surely, sleep) + peak(p, sleep, admit, chill) + peak(p, hands, stop, idea))
    john.watch(george, peak(p, surely, sleep, admit))
    john.watch(mary, hold(p, then, hear, yes, notYou) + peak(p, sleepy, creep, hands))
    wendy.mood.smile = .015 + .63 * peek - .1 * peak(p, notYou, twinge, late)
    wendy.mood.bend = -.12 * peak(p, fear, taken, surely) + .176 * peek + .23 * peak(p, notYou, twinge, creep)
    wendy.mood.brow = .41 * peak(p, notYou, sleepy, late)
    wendy.mood.tears = .31 * peak(p, sleepy, twinge, creep)
    wendy.mood.grief = .46 * peak(p, sleep, old, blame) + .61 * peak(p, notYou, twinge, creep)
    wendy.watch(john, hold(p, fear, surely, admit, chill) + peak(p, creep, stop, idea))
    wendy.watch(michael, peak(p, old, chill, mother) + peak(p, yes, sleepy, late))
    wendy.watch(mary, peek + peak(p, twinge, late, creep))
    michael.pose('crouch', .73 * (1 - ease(p, sleep, old)))
    michael.watch(george, 1 - ease(p, fear, taken))
    michael.watch(wendy, peak(p, taken, old, mother) + hold(p, hear, notYou, late, hands))
    michael.watch(mary, peak(p, blame, then, yes))
    michael.mood.grief = .35 * (1 - ease(p, fear, surely)) + .29 * peak(p, old, chill, mother)
    michael.mood.lids = .91 * peak(p, notYou, sleepy, twinge)
    michael.mood.tilt = -.156 * peak(p, yes, notYou, late)
    michael.mood.nod = .18 * peak(p, notYou, sleepy, late)
    for (const name of ['wendy', 'john', 'michael'] as const) {
      const u = tuck(p, name), a = family[name]
      if (u) {
        bed(n, name, a, u)
        // The plan is to look asleep. Keep the ear to the pillow and
        // peek through the lashes, just as in the opening of 16:72.
        a.watch(mary, .48 * ease(u, .67, 1))
        a.mood.lids = .61 * ease(u, .8, .98)
        a.mood.smile = .39 * ease(u, .7, .95)
      } else counterpane(n, name, 0)
    }
  })
  d.contact(p => {
    john.hand('right', vec(-1.66, .735, 4.473), peak(p, surely, sleep, admit), .76, .031)
    wendy.hand('right', wendy.at('neck', 0, -.19, .13), peak(p, admit, old, chill), .62, .44)
    const cold = peak(p, old, chill, blame)
    const hand = wendy.hand('left', vec(-.731, .669, 3.678), cold, .39)
    michael.hand('right', hand, cold, .73)
    john.hand('left', john.local(.58, 1.334, .21), peak(p, blame, mother, then), .11)
    wendy.hand('right', vec(4.164, .89, -.704), hold(p, hear, peep, yes, notYou), .55)
    michael.hand('left', michael.at('eyeL', .009, -.015, .042), peak(p, notYou, sleepy, twinge), .82)
    wendy.hand('right', michael.at('lips', -.076, .032, -.02), peak(p, sleepy, late, creep), .09, .04)
    for (const k of [-1, 1]) {
      john.hand(k < 0 ? 'right' : 'left', john.at(k < 0 ? 'eyeR' : 'eyeL', .013 * k, .005, .039),
        peak(p, creep, hands, stop), .22, .07, vec(-1, 0, 0))
    }
    wendy.hand('left', john.at('elbowL', .04, .041, -.01), peak(p, hands, stop, gently), .64)
    for (const name of ['wendy', 'john', 'michael'] as const) quiltHands(n, name, family[name], tuck(p, name))
  })
}
