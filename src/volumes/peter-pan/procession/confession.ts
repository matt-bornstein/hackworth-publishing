import { hold, mix, peak, vec, type Direction } from '../direction'
import { prop } from '../props'
import { pin } from './gear'
import { johnny, search } from './pirates'
import { clasp, east } from './steps'

const { sin, cos } = Math

export function confession(d: Direction) {
  const open = d.cue(d.start, 'Keep the search going in both directions until there is no one to overhear.')
  const alone = d.word(38, 'alone', 'Smee half turns to go; a catch of breath behind him checks the step.')
  const sigh = d.word(38, 'heavy sigh', 'The captain’s chest sinks; the weight goes back on one heel.')
  const evening = d.word(38, 'beauty of the evening', 'A look past the last leaves into the dusk.')
  const confide = d.word(38, 'to confide', 'The free hand reaches for Smee’s coat, then draws him aside.')
  const life = d.word(38, 'story of his life', 'Count off an early glory, a voyage and a disgrace on the cuff.')
  const loss = d.word(38, 'did not know', 'The bo’sun’s polite nod comes in the wrong place; a small frown under his wires.')
  const name = d.word(39, 'Peter', 'The one familiar word brings him up straight.')
  const passion = d.word(40, 'passionately', 'Hook steps out of the confidence and makes the absent boy stand in front of him.')
  const enemy = d.word(40, 'Peter Pan', 'His eyes go low, to where Peter’s face would be.')
  const arm = d.word(40, 'cut off my arm', 'Grip the sleeve with the good hand, just above the iron.')
  const brandish = d.word(40, 'brandished', 'Clear the sleeve and show the point in silhouette above the shoulder.')
  const shake = d.word(40, 'shake his hand', 'A proffered hand, but it is the wrong hand.')
  const oath = d.word(40, 'tear him', 'Snatch it back. Smee has to make room for the crook.')
  const yet = d.word(41, 'And yet', 'Try the mild objection with both palms out.')
  const worth = d.word(41, 'score of hands', 'The bo’sun weighs his two good hands against the single hook.')
  const comb = d.word(41, 'combing the hair', 'Hook absent-mindedly draws the point along the outside of a long curl.')
  const mother = d.word(42, 'if I was a mother', 'For a moment he cradles a small imaginary charge in the crook of his arm.')
  const thisHand = d.word(42, 'this instead', 'Lift the iron first; the eye follows it with pride.')
  const that = d.word(42, 'that,”', 'Turn over the open left palm.')
  const pride = d.word(42, 'iron hand', 'Hold the point where he can see the edge catch the light.')
  const scorn = d.word(42, 'scorn', 'Barely glance at the other, then drop it.')
  const dark = d.word(42, 'frowned', 'Both arms fall. The story comes back to him.')
  const fling = d.word(43, 'flung', 'Trace Peter’s throw to the far bank with his good hand.')
  const wince = d.word(43, 'wincing', 'Recoiling, he shields the cuff against his ribs.')
  const passing = d.word(43, 'passing by', 'Follow an unseen thing sliding along the grass.')
  const dread = d.word(44, 'strange dread', 'Smee, beginning to understand, measures a long jaw with his arms.')
  const not = d.word(45, 'Not of crocodiles', 'Reject the plural with a sharp cut across the bo’sun’s gesture.')
  const one = d.word(45, 'that one', 'One finger only. Watch that finger until the distinction has sunk in.')
  const low = d.word(45, 'lowered his voice', 'Close the distance. The bo’sun must lean in to hear.')
  const liking = d.word(45, 'liked my arm', 'Shelter the iron again, as though the animal could smell it.')
  const sea = d.word(45, 'sea to sea', 'Take two steps away, looking back at a pursuing wake.')
  const land = d.word(45, 'land to land', 'Turn the other way and see it there too.')
  const lips = d.word(45, 'licking its lips', 'Smee tries the motion behind his spectacles. Hook catches him at it.')
  const praise = d.word(46, 'compliment', 'A tentative bow to the captain’s supposed admirer.')
  const bark = d.word(47, 'no such compliments', 'Check the bow at its lowest point with the hook held crosswise.')
  const pan = d.word(47, 'Peter Pan', 'Smee straightens very quickly. Hook backs towards the mushroom.')
  const taste = d.word(47, 'taste for me', 'He drags the words out, pointing to his own coat, knees against the cap.')

  const hook = d.actor('hook', .49, -.17, -.98), smee = d.actor('smee', -.59, .51, 2.04)
  const starkey = search(d, hook), pistol = prop(d.s, 'pistol')
  const sword = johnny(d, smee)
  d.follow(hook, smee)
  d.s.view(.45, 4.56, 1.03, .46, 1.39)
  const remembering = (p: number) => hold(p, passion, enemy, oath, yet)
  const hair = (p: number) => peak(p, worth, comb, mother)
  const admire = (p: number) => hold(p, mother, thisHand, pride, dark)
  const other = (p: number) => hold(p, thisHand, that, scorn, dark)
  const answer = (p: number) => peak(p, lips, praise, bark)
  d.block((p, t) => {
    hook.route(p,
      [open, .49, -.17, -.98], [alone, .5, -.15, -.94], [evening, .57, -.16, .22],
      [confide, .34, -.03, -1.1], [life, .53, .46, -1.09], [name, .55, .47, -.95],
      [passion, .95, .58, .33], [arm, .96, .58, .09], [shake, .95, .77, -.16],
      [yet, .84, .53, -1.15], [comb, .81, .54, -.98], [dark, .89, .47, -.87],
      [passing, 1.17, .46, .15], [not, 1.07, .47, -.86], [low, .94, .53, -1.29],
      [liking, .94, .53, -1.29], [sea, 1.39, .97, .81], [land, 1.9, 1.39, 1.92],
      [lips, 1.96, 1.31, -1.45], [bark, 2.04, 1.18, -1.23], [pan, 2.42, 1.11, -.53],
      [taste, 2.85, 1.08, 0], [48, 2.85, 1.04, 0])
    smee.route(p,
      [open, -.59, .51, 2.04], [alone, -.83, .46, -1.99], [sigh, -.66, .47, 2.13],
      [confide, -.38, .29, 2.06], [life, -.34, .78, 1.87], [brandish, -.39, .82, east],
      [oath, -.62, 1.12, 1.89], [worth, -.25, 1.01, 1.98], [wince, -.24, .86, 1.84],
      [low, .14, .79, 1.82], [sea, .31, .84, 1.49], [lips, 1.06, 1.21, 1.42],
      [bark, 1.01, 1.16, 1.66], [taste, 1.8, .73, 1.18], [48, 1.95, .55, east])
    const slump = peak(p, alone, sigh, evening)
    const mistake = peak(p, life, loss, name)
    const correction = peak(p, dread, not, one)
    const pain = peak(p, fling, wince, passing)
    const compare = peak(p, that, pride, scorn) - peak(p, pride, scorn, dark)
    const glance = peak(p, liking, sea, land) - peak(p, sea, land, lips)
    hook.mood.bend = .16 * slump + .25 * peak(p, evening, confide, life) + .28 * pain +
      .23 * peak(p, one, low, liking) + .21 * peak(p, praise, bark, pan)
    hook.mood.nod = .26 * slump - .25 * peak(p, sigh, evening, confide) - .1 * admire(p)
    hook.mood.twist = -.21 * peak(p, enemy, arm, brandish) + .38 * glance
    hook.mood.tilt = -.17 * hair(p) + .15 * pain
    hook.mood.brow = -.57 * remembering(p) - .46 * correction - .52 * peak(p, praise, bark, pan)
    hook.mood.grief = .49 * pain + .22 * peak(p, low, liking, sea)
    hook.mood.flush = .61 * peak(p, brandish, oath, yet) + .51 * peak(p, praise, bark, taste)
    hook.mood.lids = .58 * slump + .84 * pain
    hook.mood.jaw = .14 * slump + (.098 + .05 * sin(t * 12)) * hold(p, confide, life, loss, name)
    hook.mood.smile = .39 * admire(p) - .34 * other(p) - .23 * peak(p, pride, dark, fling)
    if (remembering(p) > .25) hook.watch(vec(1.02, 1.13, 2.24))
    else if (p > thisHand && p < dark) hook.watch(hook.local(-.24 * compare, 1.36, .37))
    else if (p > wince && p < dread) hook.watch(vec(mix(-2.4, 2.5, d.u(p, wince, dread)), .31, 2.44))
    else if (p > liking && p < lips) hook.watch(vec(1.57 + 1.59 * glance, .37, 1.56))
    else hook.watch(smee, 1 - peak(p, sigh, evening, confide))
    smee.watch(hook)
    smee.mood.bend = .14 * peak(p, alone, sigh, confide) + .22 * peak(p, one, low, sea) + .37 * answer(p)
    smee.mood.nod = .08 * sin(t * 4.7) * mistake + .14 * answer(p)
    smee.mood.tilt = -.24 * mistake + .16 * peak(p, wince, passing, dread)
    smee.mood.brow = .5 * peak(p, loss, name, passion) + .21 * peak(p, land, lips, praise)
    smee.mood.lids = .32 * peak(p, shake, oath, yet)
    smee.mood.smile = .44 * answer(p)
    smee.mood.jaw = .21 * peak(p, land, lips, praise)
    smee.mood.round = .39 * peak(p, land, lips, praise)
  })
  d.contact((p, t) => {
    pin(pistol, starkey, 'hips', [-.221, .092, .107], 1.45)
    sword()
    const privateStory = hold(p, confide, life, loss, name)
    const crest = peak(p, arm, brandish, shake), offer = peak(p, brandish, shake, oath)
    const withhold = peak(p, shake, oath, yet), recoil = peak(p, fling, wince, passing)
    const throwArm = peak(p, dark, fling, wince)
    const settle = hold(p, one, low, liking, land)
    const miracle = peak(p, comb, mother, thisHand)
    const count = peak(p, not, one, low)
    const charge = peak(p, praise, bark, pan)
    const address = Math.max(remembering(p), admire(p), miracle, recoil, settle, charge)
    const edge = hook.local(-.31 + .16 * miracle, 1.12 + .62 * crest + .09 * offer +
      .29 * admire(p) + .39 * withhold - .14 * miracle, .25 + .31 * offer + .21 * charge)
    hook.hand('right', edge, address)
    if (hair(p)) clasp(hook, hook.at('head', -.135, .047 - .077 * d.u(p, worth, mother), -.036), hair(p))
    hook.hand('left', smee.at('armL'), peak(p, evening, confide, life), .44)
    hook.hand('left', hook.local(.071 * sin(t * 3.68), 1.09, .28), privateStory, .6, .044)
    hook.hand('left', hook.at('Iron right hand', .016, 0, -.029), peak(p, enemy, arm, brandish), .91)
    hook.hand('left', hook.local(.052, .94, .321), miracle, .081, .077, vec(0, 1, 0))
    hook.hand('left', hook.local(.23, 1.32, .36), other(p), .08, .08, vec(0, 1, 0))
    hook.hand('left', hook.local(.53, 1.54, .37), throwArm, .12)
    hook.hand('left', hook.local(.17, 1.54, .19), count, .91, -.11)
    hook.hand('left', hook.at('chest', .1, .004, .159), peak(p, pan, taste, 48), .67, .053)
    const hands = peak(p, yet, worth, comb), crocodile = peak(p, passing, dread, not)
    for (const side of [-1, 1]) {
      const hand = side > 0 ? 'left' : 'right'
      smee.hand(hand, smee.local(.31 * side, 1.25 + .077 * side * cos(3 * t), .3), hands, .1, .08, vec(0, 1, 0))
      smee.hand(hand, smee.local(.038 * side, 1.09 + .22 * side, .39), crocodile, .27, .21, vec(0, -side, 0))
    }
    smee.hand('left', smee.at('lips', .071, -.031, .038), peak(p, land, lips, praise), .34)
  })
}
