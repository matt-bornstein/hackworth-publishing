import { hold, mix, peak, vec } from '../direction'
import { breast, countThree, ear, folds, heels, storyCircle } from './bed'
import { boys, glance, mark, path, up, type Company } from './company'
import { pillows } from './pillows'

export function hurray(c: Company) {
  const { d, wendy: w, peter: p, michael: m, john: j, curly, nibs, tootles: t,
    twin1: a, twin2: b, slightly: s } = c
  d.s.view(2.91, -.66, -.49, -2.24, 1)
  storyCircle(c)
  d.guide(w)
  mark(d, 'Tootles and Nibs', true, () => t.at('head').lerp(nibs.at('head'), .36).add(vec(0, .25, 0)))
  const sigh = d.cue(d.start, 'Two quite separate sighs. Wendy rescues the thread of her story.')
  const again = d.word(27, 'oh dear', 'Check Michael is still listening.')
  const children = d.word(27, 'these three', 'Resume the count with the same three fingers.')
  const nana = d.word(27, 'Nana', 'Stroke an imaginary head at heel; Michael feels for it too.')
  const master = d.word(27, 'Mr. Darling', 'The gentleman hand comes back, no longer bowing.')
  const chain = d.word(27, 'chained', 'Close that hand about the other wrist.')
  const yard = d.word(27, 'yard', 'A sharp tug. John draws in the toes he had been dangling.')
  const away = d.word(27, 'flew away', 'Out of the prison of her fingers, three children fly.')
  const delight = d.cue(28, 'Nibs applauds the escape before the flight is over.')
  const repeat = d.cue(29, 'Wendy sends the flight on beyond the bed.')
  const land = d.word(29, 'Neverland', 'Let the children settle into a cupped palm.')
  const lost = d.word(29, 'lost children', 'Present the island to the row.')
  const knew = d.cue(30, 'Curly catches the last word and claims a prophecy.')
  const how = d.word(30, 'how it is', 'Search briefly in the curls for an explanation.')
  const just = d.word(30, 'just thought', 'Repeat it twice as fast to the nearest twin.', 2)
  const cry = d.cue(31, 'Up comes Tootles’s finger. Is there room for one more?')
  const name = d.word(31, 'called Tootles', 'Try his own name with mounting disbelief.')
  const yes = d.cue(32, 'A nod to him alone.')
  const inIt = d.cue(33, 'He touches himself as if to assure himself of his existence.')
  const hurrah = d.word(33, 'Hurrah', 'Fling up the arms; round on Nibs with the news.')
  const hush = d.cue(34, 'Wendy arrests his second cheer.')
  const consider = d.word(34, 'consider', 'Turn the hand island over. Two empty palms for the parents.')
  const flown = d.word(34, 'flown away', 'Look down the line requiring sympathy.')
  const mourn = d.cue(35, 'Eight mouths oblige. Only the smallest looks properly sad.')
  const fraud = d.word(35, 'not really', 'Slightly peeks; the twins exchange a clandestine grin.')
  const empty = d.cue(36, 'An arm sweeps the unoccupied eighth place.')
  const more = d.cue(37, 'Eight even shorter expressions of sorrow.')
  const sad = d.cue(38, 'First Twin’s radiant little face gives the game away.')
  const cheer = d.word(38, 'cheerfully', 'His brother tries to wipe the smile away for him.')
  const ending = d.cue(39, 'Second Twin makes an honest effort at despair.')
  const appeal = d.word(39, 'Do you', 'Send it along the bed to Nibs.')
  const anxious = d.cue(40, 'Nibs nibbles the side of a knuckle.')
  const triumph = d.cue(41, 'Wendy rises as far as possible without leaving the mushroom.')
  const love = d.word(41, 'mother’s love', 'Open the arms far enough to contain all eight.')
  const fear = d.word(41, 'no fear', 'The children relax. Peter alone folds inwards.')
  const hate = d.word(41, 'Peter hated', 'His hand tightens against the reeds at his belt.')
  const like = d.cue(42, 'Tootles inspects the friend beside him.')
  const hitting = d.word(42, 'hitting', 'He hoists the near corner of his bolster.')
  const first = d.word(42, 'pillow', 'The far face pancakes against Nibs’s sleeve.')
  const ask = d.word(42, 'Do you', 'This time the question is for Nibs alone.')
  const reply = d.cue(43, 'Nibs’s eloquent reply comes up from behind his shoulder.')
  const second = d.word(43, 'back', 'Contact. Tootles yields at the waist.')
  const heroine = d.cue(44, 'Wendy approves of her own heroine.')
  const knewIt = d.word(44, 'heroine knew', 'A finger goes to her temple. John copies the gesture.')
  const window = d.word(44, 'window open', 'Both hands lift a sash and leave it high.')
  const back = d.word(44, 'fly back', 'One hand comes home through it; Peter watches the other.')
  const years = d.word(44, 'for years', 'He looks at the vacancy in the bed.')
  const returnHome = d.cue(45, 'Michael catches at the hem with a question.')
  const alone = vec(1.82, .58, -3.39)

  d.block(q => {
    const wings = peak(q, yard, away + .032, delight)
    const receive = peak(q, repeat, land, knew)
    const triumphAt = hold(q, anxious, love, fear, hate)
    glance(d, q, w, b, [again, m], [children, j], [nana, m], [master, j], [away, nibs],
      [land, a], [knew, curly], [cry, t], [consider, m], [flown, b], [empty, alone],
      [sad, a], [appeal, nibs], [triumph, b], [fear, p], [hitting, t], [first, nibs],
      [heroine, j], [window, vec(.22, 1.92, -3.53)], [years, curly], [returnHome, m])
    w.mood.bend = .15 * peak(q, sigh, again, children) + .314 * peak(q, children, nana, master)
      - .125 * wings + .191 * receive + .14 * peak(q, cry, yes, inIt)
      - .143 * triumphAt - .11 * peak(q, knewIt, window, years)
    w.mood.twist = -.339 * peak(q, sigh, again, children) - .412 * peak(q, children, nana, master)
      - .24 * wings + .33 * receive + .206 * peak(q, lost, knew, cry)
      - .44 * peak(q, fraud, empty, more) - .53 * peak(q, love, fear, like)
      - .43 * d.u(q, years, 46)
    w.mood.lids = .63 * peak(q, sigh, again, children) + .22 * peak(q, master, yard, away)
    w.mood.tilt = .132 * peak(q, children, nana, chain) - .213 * peak(q, cry, name, yes)
      + .126 * peak(q, mourn, fraud, more) + .21 * d.u(q, years, 46)
    w.mood.brow = -.69 * peak(q, nana, master, yard) + .24 * receive
      - .51 * peak(q, hurrah, hush, consider) + .31 * triumphAt + .34 * peak(q, years, returnHome, 46)
    w.mood.nod = .213 * peak(q, name, yes + .19, inIt) - .094 * triumphAt
    w.mood.smile = .13 + .26 * wings + .48 * peak(q, name, yes, hush)
      - .23 * peak(q, hush, flown, empty) + .51 * triumphAt + .328 * peak(q, second, heroine, window)
    w.mood.grief = .47 * peak(q, consider, flown, fraud)

    glance(d, q, curly, w, [away, nibs], [land, w], [how, a], [cry, t], [hush, w],
      [fraud, s], [empty, alone], [cheer, a], [triumph, w], [first, nibs], [second, t], [window, w])
    curly.mood.bend = .3 * peak(q, lost, knew, how) - .183 * peak(q, knew, how, just)
    curly.mood.twist = .41 * peak(q, how, just, cry) + .334 * peak(q, fraud, empty, more)
    curly.mood.brow = .51 * peak(q, knew, how, just)
    curly.mood.smile = .13 + .69 * hold(q, land, knew, just, cry) + .49 * peak(q, first, second, knewIt)
    curly.mood.nod = .19 * peak(q, lost, knew, how) + .231 * peak(q, how, just, cry)
    glance(d, q, t, w, [knew, curly], [cry, w], [hurrah, nibs], [hush, w], [fraud, j],
      [empty, alone], [more, w], [cheer, b], [love, w], [like, nibs], [heroine, w])
    t.mood.bend = .196 * peak(q, just, cry, name) - .22 * peak(q, name, hurrah, hush)
    t.mood.twist = -.22 * peak(q, lost, just, name) + .47 * peak(q, inIt, hurrah + .16, hush)
      + .31 * peak(q, first, ask, reply)
    t.mood.tilt = -.267 * peak(q, cry, name, inIt) + .179 * peak(q, like, hitting, first)
    t.mood.brow = .69 * peak(q, cry, name, yes) + .54 * peak(q, first, ask, reply)
    t.mood.smile = .14 + .76 * hold(q, name, inIt, hurrah, hush)
      + .59 * hold(q, fear, like, reply, second) + .36 * peak(q, second, heroine, window)
    t.mood.flush = .52 * peak(q, yes, hurrah, consider)
    glance(d, q, nibs, w, [knew, curly], [cry, t], [yes, w], [inIt, t], [hush, w],
      [empty, alone], [sad, a], [appeal, b], [triumph, w], [hitting, t], [heroine, w])
    nibs.mood.twist = -.406 * peak(q, inIt, hurrah, hush) - .331 * peak(q, ending, appeal, anxious)
    nibs.mood.bend = .24 * peak(q, away, delight, land) - .18 * peak(q, inIt, hurrah, hush)
    nibs.mood.nod = .218 * peak(q, away, delight + .21, repeat) - .208 * peak(q, anxious, triumph, love)
    nibs.mood.smile = .123 + .61 * peak(q, away, delight, repeat) + .44 * peak(q, yes, hurrah, hush)
      - .27 * peak(q, appeal, anxious, triumph) + .64 * peak(q, ask, reply, second)
    nibs.mood.brow = .77 * peak(q, appeal, anxious, love) - .42 * peak(q, first, reply, second)

    glance(d, q, a, w, [knew, curly], [name, t], [consider, w], [fraud, b], [empty, alone],
      [sad, w], [cheer, b], [love, w], [ask, nibs], [heroine, w])
    a.mood.tilt = -.2 * peak(q, how, just, name) + .186 * peak(q, sad, cheer, ending)
    a.mood.smile = .17 + .34 * peak(q, mourn, fraud, empty) + .74 * peak(q, more, sad + .16, ending)
    a.mood.lean = .135 * peak(q, sad, cheer, ending)
    glance(d, q, b, w, [how, curly], [name, t], [hush, w], [fraud, a], [empty, alone],
      [sad, a], [ending, w], [appeal, nibs], [triumph, w], [second, t], [window, w])
    b.mood.twist = -.33 * peak(q, sad, cheer, ending) + .417 * peak(q, ending, appeal, anxious)
    b.mood.bend = .193 * peak(q, ending, appeal, anxious)
    b.mood.grief = .51 * peak(q, cheer, ending + .32, anxious)
    b.mood.smile = .17 + .47 * peak(q, mourn, fraud, empty)
    b.mood.brow = -.43 * peak(q, sad, cheer, ending) + .39 * peak(q, ending, appeal, love)
    glance(d, q, j, w, [yard, m], [away, w], [cry, t], [consider, w], [fraud, t],
      [empty, alone], [more, b], [love, w], [like, t], [first, nibs], [heroine, w], [years, m])
    j.mood.lean = -.11 * peak(q, master, yard, away) + .175 * peak(q, ask, second, heroine)
    j.mood.bend = -.14 * wings + .113 * peak(q, back, years, 46)
    j.mood.brow = -.53 * peak(q, master, chain, away) + .37 * peak(q, heroine, knewIt, window)
    j.mood.smile = .19 + .47 * peak(q, inIt, hurrah, hush) + .31 * peak(q, ask, second, knewIt)
    glance(d, q, s, w, [delight, nibs], [name, t], [hush, w], [fraud, a], [empty, alone],
      [cheer, b], [triumph, w], [hitting, nibs], [reply, t], [knewIt, w])
    s.mood.tilt = .193 * peak(q, mourn, fraud, empty) - .156 * peak(q, empty, more, sad)
    s.mood.bend = .21 * peak(q, lost, cry, inIt) + .14 * peak(q, fraud, empty, more)
    s.mood.lean = -.213 * peak(q, hitting, first, ask) + .11 * peak(q, reply, second, heroine)
    s.mood.smile = .104 + .237 * peak(q, mourn, fraud, empty) + .57 * peak(q, first, second, knewIt)
    glance(d, q, m, w, [master, j], [away, w], [hurrah, t], [hush, w], [empty, alone],
      [sad, a], [appeal, nibs], [triumph, w], [hitting, t], [second, nibs], [heroine, w])
    m.mood.bend = .262 * peak(q, children, nana, master) - .226 * wings
    m.mood.brow = .54 * peak(q, nana, yard, away) + .67 * d.u(q, years, returnHome)
    m.mood.tilt = .123 * peak(q, delight, repeat, land) - .216 * d.u(q, years, 46)
    m.mood.grief = .48 * hold(q, flown, mourn, empty, sad)
    for (const [i, boy] of boys.entries()) {
      const f = c[boy].mood
      const oo = peak(q, flown, mourn + .029, fraud) + peak(q, empty + .63, more + .43, sad)
      f.nod += (.148 + i * .013) * oo
      f.grief += (.31 - .017 * i) * oo
      f.lids += (.84 - .051 * i) * oo
    }
    glance(d, q, p, w, [chain, j], [away, w], [land, curly], [cry, t], [hush, w], [empty, alone],
      [cheer, a], [triumph, w], [hate, vec(1.42, .438, 0)], [first, t], [reply, nibs],
      [heroine, w], [window, vec(.04, 1.163, -1.68)], [years, alone])
    const hurt = d.u(q, love, hate)
    p.mood.smile = .014 + .34 * peak(q, yard, away, repeat) + .135 * peak(q, inIt, hurrah, hush) - .26 * hurt
    p.mood.bend = .193 * hurt + .193 * peak(q, love, hate, hitting) - .16 * peak(q, window, back, years)
    p.mood.tilt = -.119 * peak(q, consider, empty, sad) + .161 * d.u(q, window, years)
    p.mood.lids = .178 + .57 * peak(q, love, fear, like)
    p.mood.grief = .27 * hurt + .258 * d.u(q, window, years)
    p.mood.brow = -.37 * hurt - .21 * peak(q, knewIt, window, back)
    p.mood.pupil += .41 * hurt
  })

  d.contact(q => {
    const count = peak(q, again, children, nana)
    w.hand('right', w.local(-.23, 1.22, .365), count, .853, .03)
    countThree(w, count)
    const tuck = peak(q, chain, yard, away)
    if (tuck) heels(j, .48, folds[3][0] - .074 * tuck, folds[3][1] - .056 * tuck)
    const stroke = hold(q, children, nana, master, chain)
    w.hand('left', w.local(.293, .485, .468), stroke, .177, .21, vec(0, -1, 0))
    m.hand('left', w.grip('left').add(vec(.03, -.028, .017)), peak(q, children, nana, master), .13)
    const pull = hold(q, master, chain, yard, away)
    w.hand('left', w.local(.084, .914, .454 - .15 * peak(q, chain, yard, away)), pull, .32)
    w.hand('right', w.at('handL', .006, .02, 0), pull, .94)
    const soaring = hold(q, yard, away, repeat, land)
    w.hand('right', path(q, [yard, w.local(.051, .934, .29)], [away, w.local(-.252, 1.37, .443)],
      [delight, w.local(-.421, 1.162, .29)], [repeat, w.local(-.218, 1.394, .241)],
      [land, w.local(.039, .962, .38)]), soaring, .069, .048, vec(0, -1, 0))
    w.hand('left', w.local(.091, .917, .347), hold(q, repeat, land, lost, cry), .21, .145, up())
    const clap = peak(q, away, delight + .215, repeat)
    const palm = nibs.hand('right', nibs.local(-.034, 1.034, .298), clap, .054)
    nibs.hand('left', palm.add(vec(.019, .001, 0)), clap, .117)
    curly.hand('left', ear(curly, 1), peak(q, knew, how, just), .52)
    curly.hand('right', breast(curly), peak(q, how, just, cry), .191)
    t.hand('right', t.local(-.132, 1.264, .263), peak(q, just, cry + .134, name), .724, .01)
    t.hand('left', breast(t), hold(q, cry, name, inIt, hurrah), .174)
    for (const k of [-1, 1]) {
      const side = k > 0 ? 'left' : 'right'
      t.hand(side, t.local(k * .234, 1.439, .234), peak(q, inIt, hurrah, hush), .071)
      w.hand(side, w.local(.296 * k, .977, .338), hold(q, hush, consider, flown, fraud), .103, .121, up())
      w.hand(side, w.local(.58 * k, 1.11, .224), peak(q, triumph, love, fear), .071)
      w.hand(side, w.local(.301 * k, mix(.91, 1.35, d.u(q, knewIt, window)), .392),
        hold(q, knewIt, window, back, years), .27, .17, up())
    }
    w.hand('left', w.at('lips', .016, -.047, .054), peak(q, hurrah, hush + .056, consider), .817, .02)
    w.hand('right', w.local(-.37, .976, .451), peak(q, fraud, empty + .4, more), .72, .04)
    s.hand('left', s.at('head', .074, .103, .102), peak(q, flown, mourn, fraud), .23)
    b.hand('right', a.at('lips', .078, -.01, .021), peak(q, sad, cheer, ending), .165)
    b.hand('left', b.local(.39, .948, .28), peak(q, ending, appeal, anxious), .19, .17, up())
    nibs.hand('left', nibs.at('lips', .035, -.037, .051), peak(q, appeal, anxious, triumph), .941)
    p.hand('left', p.at('hips', .186, .055, .14), hold(q, love, hate, first, second), .797)
    w.hand('left', ear(w, 1), peak(q, heroine, knewIt, window), .621, .037)
    j.hand('left', ear(j, 1), peak(q, knewIt, window, back), .56, .044)
    w.hand('right', breast(w), peak(q, window, back, years), .071)
    m.hand('right', w.at('calfR', 0, -.159, .046), hold(q, years, returnHome, 45.71, 46), .67)
  })
  pillows(c, first, second)
}
