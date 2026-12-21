import { pins } from '../cottage'
import { ease, hold, peak, point, vec, type Direction } from '../direction'
import { prop } from '../props'
import { caps } from './caps'
import { apprentice, cutting, load, provisions, sawyer } from './carry'
import { brushwood } from './coppice'
import { afterLift, pair, timber } from './furniture'
import { bare, builders, east, exchange, fallen, home, north, sleeper, west, type Place, type Wood } from './people'

export const singers:Place[] = [
  sawyer, [0, -1.64, 0], [-1.51, .73, 1.07], [2.03, 1.11, -2.01],
  [-2.41, -.92, east], [2.24, -.91, west], [-.95, 1.34, -2.57], [1.13, .94, -2.51],
]
export const smallLoad = vec(1.09, .05, .52)

export function doctor(d:Direction, set:Wood) {
  const { peter, tootles, nibs, slightly, curly, twin1, twin2, john, michael } = builders(d)
  const { wendy } = sleeper(d)
  const hat = prop(d.s, 'topper'), sticks = brushwood(d.s.live, false)
  const { x, z } = set.trees.slightly
  home(d, () => ({ ...bare, build:pins.furniture }))
  provisions(d)
  timber.forEach(pos => brushwood(d.s.live, true).position.copy(pos))
  d.s.view(-.22, 4.04, -.28, .39, .81)
  d.guide(peter)
  d.guide(slightly, 'Doctor Slightly', true)
  d.cue(79, 'A last look over the empty room. Something has been forgotten.')
  const name = d.word(79, 'Slightly', 'Call the first boy ready to hand.')
  const fetch = d.word(79, 'fetch', 'An order backed by a finger at the tree. Slightly is at a loss.')
  const ay = d.word(80, 'Ay', 'He salutes twice as smartly as usual, to gain time.')
  const gone = d.word(80, 'disappeared', 'Run to his own tree. John sets down the axe and comes after him.')
  const scratch = d.word(80, 'scratching', 'Get the cap off to scratch; down the shaft, as if a doctor lived there.')
  const obey = d.word(80, 'obeyed', 'A solution. John waits at the mouth of the tree.')
  const returnAt = d.word(80, 'returned', 'Two hands at the brim. Borrow both the hat and a solemn expression.')
  const wearing = d.word(80, 'wearing', 'Slightly adjusts the unfamiliar hat. A measured progress to the patient.')
  const solemn = d.word(80, 'solemn', 'Stop worrying, or at least stop showing it.')
  const sir = d.word(81, 'Please, sir', 'Peter steps forward, hatless but very ceremonious.')
  const doctor = d.word(81, 'doctor', 'Both bow. Slightly has to hold on to the hat.')
  const pretend = d.word(82, 'make-believe', 'The twins silently pass an imaginary plate to Nibs.')
  const trueToHim = d.word(82, 'true', 'Peter sees the weight of it; check the knees of the bearer.')
  const dinner = d.word(82, 'dinners', 'Three empty palms go to three doubtful mouths. Slightly forgets to chew.')
  const rap = d.word(83, 'rapped', 'A remembered rap on the knuckles. The thought alone makes him start.')
  const reply = d.word(84, 'little man', 'Protect the offended fingers in his other palm and say yes.')
  const chapped = d.word(84, 'chapped', 'A rub across the sore joints. Take a breath before continuing.')
  const ill = d.word(85, 'ill', 'Peter shows him the patient.')
  const feet = d.word(86, 'feet', 'The doctor steps almost on the hem, eyes ostentatiously skyward.')
  const tut = d.word(87, 'Tut', 'Three short head movements; turn the wrong way to look for her.')
  const where = d.word(87, 'where', 'A questioning hand to the west, towards nobody.')
  const glade = d.word(88, 'yonder', 'Peter inclines a forefinger no farther than his own toes.')
  const glass = d.word(89, 'glass thing', 'With exquisite care select precisely nothing between thumb and forefinger.')
  const mouth = d.word(89, 'mouth', 'Kneel alongside the head. Keep the eyes on the invisible instrument.')
  const insert = d.word(89, 'made-believe', 'Lower the two fingers; the free end of the imaginary glass touches her lips.')
  const wait = d.word(89, 'waited', 'Peter counts the seconds on the fingers of one hand. The doctor holds fast.')
  const anxious = d.word(89, 'anxious', 'Everyone holds their breath. Slightly narrows his eyes.')
  const out = d.word(89, 'withdrawn', 'Lift the imaginary glass very straight, as if a drop might spill.')
  const how = d.word(90, 'How', 'Peter comes forward to read it, standing dangerously close to the answer.')
  const cured = d.word(91, 'cured', 'Display the empty fingers, release the tiniest of triumphant smiles.')
  const glad = d.word(92, 'glad', 'Peter gives a jump of relief; the doctor solemnly pockets his instrument.')
  const evening = d.word(93, 'evening', 'Back away, still in character; John comes to reclaim the symbol of office.')
  const tea = d.word(93, 'beef tea', 'Cradle the invisible cup, a bent forefinger for the spout.')
  const spout = d.word(93, 'spout', 'Prescribe its use with an exact tilt to the mouth.')
  const give = d.word(93, 'returned', 'One hand under the brim, John’s hand waiting for it on the other side.')
  const owner = d.word(93, 'John', 'Set the hat on its proper owner. A deep breath free of responsibility.')
  const blow = d.word(93, 'blew', 'A great release of breath; cheeks, shoulders, waist follow in that order.')
  const escape = d.word(93, 'escaping', 'One more puff; retrieve his own little cap from his belt.')

  caps(d, [slightly], p => hold(p, gone - .092, gone, blow, escape),
    p => hold(p, ay, gone - .092, gone, scratch) + hold(p, owner, blow, escape, 93.98))
  d.block((p, t) => {
    slightly.route(p, [fetch, ...afterLift[2]], [ay, 2.83, 2.4, -.28], [gone, 3.03, 4.31, .46],
      [scratch, x - 1.43, z, east], [80.382, x, z, east], [80.465, x, z, east, -2.1],
      [80.49, x, z, west, -2.1], [obey, x, z, west], [returnAt, x - 1.43, z, north],
      [80.75, x - 1.43, z, north], [wearing, 3.7, 5.23, west],
      [solemn, .33, 2.48, -2.27], [doctor, -1.04, .83, 1.47],
      [chapped, -1.04, .83, 1.47], [ill, -.98, .47, .93], [feet, -.9, .31, 2.05],
      [where, -.9, .31, .23], [glade, -.9, .31, 1.51], [mouth, -.88, .33, 2.29],
      [cured, -.88, .33, 2.29], [glad, -1.04, .62, 1.26], [evening, -1.13, .89, .72],
      [give, -1.13, .89, 0], [blow, -1.13, .89, 0], [escape, ...singers[2]])
    slightly.visible = slightly.y > -1.67
    const examine = hold(p, mouth, insert, how, cured)
    const puff = peak(p, owner, blow + .048, 93.815) + .89 * peak(p, 93.82, escape, 93.987)
    slightly.pose('kneel', examine)
    slightly.mood.bend = .23 * peak(p, returnAt, returnAt + .041, wearing) + .4 * peak(p, sir, doctor, pretend)
      + .48 * examine + .14 * puff
    slightly.mood.grief = .56 * hold(p, dinner, rap, reply, chapped)
    slightly.mood.lids = .45 * peak(p, wait, anxious, out)
    slightly.mood.jaw = .36 * puff
    slightly.mood.round = .93 * puff
    slightly.mood.brow = .55 * peak(p, ay, gone, obey) + .42 * peak(p, wait, anxious, how)
    slightly.mood.nod = -.21 * hold(p, returnAt, wearing, sir, doctor) - .35 * hold(p, chapped, ill, feet, where)
      + .14 * Math.sin(19 * (t - d.phase(tut))) * hold(p, tut, tut + .07, tut + .24, where)
    slightly.mood.smile = .72 * hold(p, how, cured, evening, tea) + .31 * ease(p, blow, escape)
    slightly.watch(peter, 1 - hold(p, ill, feet, glad, evening))
    slightly.watch(vec(-3.86, 1.91, .33), hold(p, ill, feet, where, glade))
    slightly.watch(fallen, hold(p, where, glade, anxious, out))
    slightly.watch(john, hold(p, obey, returnAt, wearing, solemn) + hold(p, tea, spout, owner, blow))

    peter.route(p, [name, -.26, .85, east], [fetch, .12, .94, 1.27], [sir, .12, .94, 1.27],
      [doctor, -.46, .84, west], [chapped, -.46, .84, west], [ill, -.24, .52, -2.22],
      [insert, -.24, .52, -2.22], [how, -.4, .43, -1.88], [cured, -.4, .43, -1.88],
      [glad, -.26, .85, -.93, .19], [evening, .04, 1.03, west], [escape, .08, .83, -2.44])
    peter.watch(slightly)
    peter.watch(wendy, hold(p, chapped, ill, anxious, out))
    peter.mood.bend = .52 * peak(p, sir, doctor, pretend) + .36 * hold(p, mouth, insert, wait, anxious)
    peter.mood.lids = .29 * peak(p, wait, anxious, out)
    peter.mood.smile = .85 * hold(p, cured, glad, evening, tea)
    peter.mood.brow = .64 * peak(p, wait, anxious, cured)
    peter.pose('kneel', hold(p, glass, insert, how, cured))
    peter.pose('jump', peak(p, cured, glad, evening))
    peter.pose('argue', peak(p, name, fetch, ay), .141)
    peter.pose('reach', .58 * peak(p, tut, glade, glass))

    tootles.place(...sawyer)
    john.route(p, [ay, ...apprentice], [gone, 4.47, 3.62, -.28], [obey, x - 1.43, z - .43, 0],
      [wearing, x - 1.43, z - .43, -.32], [doctor, 2.59, 4.08, -2.81],
      [pretend, 2.13, 1.62, -1.68], [chapped, 2.13, 1.62, -1.68],
      [ill, 2.71, 2.72, .63], [how, 2.71, 2.72, .63], [cured, .53, 2.31, -1.86],
      [evening, -1.14, 1.33, north], [blow, -1.14, 1.33, north], [escape, ...singers[6]])
    john.watch(slightly)
    john.mood.brow = .81 * peak(p, returnAt, wearing, solemn)
    john.mood.tilt = .28 * peak(p, evening, tea, spout)
    michael.route(p, [fetch, ...afterLift[7]], [wearing, 1.56, 1.13, -2.4], [doctor, 1.11, .92, north],
      [dinner, 1.11, .92, north], [chapped, ...singers[7]])
    michael.pose('kneel', hold(p, wearing, doctor, pretend, dinner))
    michael.mood.bend = .72 * peak(p, doctor, doctor + .43, pretend)
    michael.watch(sticks, hold(p, fetch, wearing, doctor, pretend))
    michael.watch(slightly, ease(p, doctor, pretend))
    curly.route(p, [name, ...afterLift[3]], [obey, ...singers[3]])
    curly.watch(john, hold(p, gone, obey, wearing, sir))
    curly.watch(slightly, ease(p, wearing, sir))
    curly.pose('brace', .36 * peak(p, wait, anxious, out))
    curly.mood.smile = .65 * peak(p, owner, blow + .054, 93.99)

    // The memory of the missed dinner, behind the doctor. An empty
    // plate changes hands twice; Peter's rules are observed to the last.
    for (const [i, a] of [twin1, nibs, twin2].entries()) {
      const [x, z, yaw] = i === 1 ? afterLift[1] : pair[i / 2]
      const k = i - 1
      a.route(p, [doctor, x, z, yaw], [pretend, k * .56, -1.82, -k * 1.24], [rap, k * .56, -1.82, -k * 1.24],
        [ill, x, z, yaw], [glass, x, z, yaw], [insert, ...singers[i === 1 ? 1 : 4 + i / 2]])
      a.watch(nibs === a ? twin2 : nibs, hold(p, doctor, pretend, dinner, rap))
      a.watch(slightly, ease(p, dinner, rap))
      a.mood.bend = .21 * peak(p, pretend, trueToHim, dinner)
      a.mood.jaw = .13 * hold(p, dinner, dinner + .04, rap, reply) * (1 + Math.sin(8 * t + i))
      a.mood.smile = .61 * peak(p, cured, glad, evening)
      a.mood.brow = .45 * peak(p, dinner, rap, reply)
    }
  })
  cutting(d, tootles, [name, scratch, solemn, pretend, chapped, tut, glass, insert, out, tea, escape], 78, 94)
  cutting(d, john, [fetch], 78, ay, apprentice)
  d.contact((p, t) => {
    const borrow = hold(p, returnAt, 80.75, give, owner)
    exchange(hat, john, slightly, borrow, [1, 1.1])
    const brim = hat.getObjectByName('brim')!
    const offer = hold(p, obey, returnAt, returnAt + .045, 80.75)
    const returnIt = hold(p, spout, give, owner - .026, owner)
    john.hand('left', point(hat, .077, 0, .086), offer + hold(p, give, owner, blow, blow + .067), .76)
    slightly.hand('right', slightly.at('head', -.099, .124, .019 * Math.sin(24 * t)), peak(p, gone, scratch, obey), .61)
    slightly.hand('right', point(brim), hold(p, returnAt - .038, returnAt + .011, wearing, solemn)
      + peak(p, sir, doctor, pretend) + returnIt, .84)
    slightly.hand('left', slightly.local(.29, 1.29, .42), peak(p, tut, where, glade), .11)
    const knuckles = hold(p, dinner, rap - .071, rap + .056, reply)
    slightly.hand('right', slightly.local(-.061, 1.24, .36), knuckles, .84)
    peter.hand('right', slightly.at('f21R', 0, .028, 0),
      hold(p, rap - .09, rap, rap + .01, rap + .09), .91, .27)
    const rub = hold(p, rap, reply, chapped, ill)
    slightly.hand('right', slightly.at('chest', -.012, -.04, .29), rub, .92)
    slightly.hand('left', slightly.at('f31R', .027 * Math.sin(8 * t), .03, -.012), rub, .33)

    const bring = hold(p, glass, mouth, anxious, out)
    const lips = wendy.at('lips').add(vec(0, .092, .035))
    const read = slightly.at('eyeR', 0, -.063, .31)
      .lerp(lips.clone().add(vec(0, .26, 0)), hold(p, anxious, out, how, cured))
    const tip = read.lerp(lips, bring)
    slightly.hand('right', tip, hold(p, glade, glass, cured, glad), .77, .38)
    peter.hand('right', peter.at('chest', -.082, .094, .21), hold(p, insert, wait, anxious, out),
      .39, .38 + .37 * Math.sin(4.6 * t))
    const cup = slightly.at('chest', 0, -.02, .31).lerp(slightly.at('lips', 0, -.095, .13), peak(p, tea, spout, give))
    const prescribe = hold(p, evening, tea, spout, give)
    slightly.hand('right', cup.clone().add(vec(-.065, 0, 0)), prescribe, .68, .18)
    slightly.hand('left', cup.clone().add(vec(.047, 0, 0)), prescribe, .61)
    const pass = d.u(p, pretend, trueToHim)
    twin1.hand('left', vec(-.24, .85, -1.6), peak(p, doctor, pretend, trueToHim), .15)
    nibs.hand('right', vec(-.23 + .38 * pass, .86, -1.58), hold(p, doctor, pretend, trueToHim, dinner), .1)
    twin2.hand('right', vec(.24, .85, -1.6), peak(p, pretend, trueToHim, dinner), .16)
    for (const a of [nibs, twin1, twin2]) a.hand('right', a.at('lips', 0, 0, .057), peak(p, trueToHim, dinner, rap), .44)
    load(michael, sticks, smallLoad, ease(p, doctor, doctor + .43), 1 - ease(p, doctor + .43, pretend))
  })
}
