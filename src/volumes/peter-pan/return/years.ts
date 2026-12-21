import { ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { focus } from '../firsts/room'
import { glide } from '../lessons/room'
import { above, down, half, pendant, pi, sustain, touch, type Room } from './room'
import { prize, toyBox } from './toys'

/** Keep both profiles in the aperture for their exchange. The two
 * children are already outside; nobody has to follow them over the sill. */
export function forgotten(d: Direction, n: Room) {
  const believe = d.cue(56, 'A spring later. Michael tries the old step on the air and very nearly holds it.')
  const jeer = d.word(56, 'jeered', 'John points. Slightly makes a particularly lifeless imitation on the way out.')
  const withHer = d.word(56, 'with Wendy', 'He turns from them to his sister.')
  const peterAt = d.word(56, 'Peter came', 'The familiar profile cuts across the opening. Only Michael is still there.')
  const year = d.word(56, 'first year', 'His feet have stopped growing. Hers have not.')
  const leave = d.word(56, 'flew away', 'Peter takes the outside turn; Wendy lifts from the heels.')
  const frock = d.word(56, 'frock', 'The myrtle skirt catches the light as she slips out.')
  const fear = d.word(56, 'one fear', 'Pull down the old leaves on both sides.')
  const short = d.word(56, 'short it had become', 'Look along the line of his gaze. He is looking at himself.')
  const boast = d.word(56, 'say about himself', 'The boy’s horizon expands to the spread of both arms.')
  const talk = d.cue(57, 'She takes his hand to begin the history.')
  const newTale = d.word(57, 'new adventures', 'Withdraw it to demonstrate a new exploit.')
  const hook = d.cue(58, 'He waits with real interest for news of this mysterious captain.')
  const arch = d.word(58, 'arch enemy', 'She tries the hooked finger. He admires it.')
  const remember = d.cue(59, 'Her face comes very close to check that he means it.')
  const saved = d.word(59, 'saved all our lives', 'Point back at the boy in the window, the life he saved.')
  const forget = d.cue(60, 'A quick dismissive flick of his wrist.')
  const last = d.cue(61, 'Hold the palms a hand’s length apart.')
  const fairy = d.word(61, 'Tinker Bell', 'Turn one of them up for Tink to land on.')
  const who = d.word(61, 'Who is Tinker Bell', 'He examines the empty hand.')
  const shocked = d.cue(62, 'She checks his face a second time.')
  const explain = d.word(62, 'explained', 'Demonstrate the two wings with crossed wrists.')
  const many = d.cue(63, 'His fingers open to scatter a whole skyful.')
  const gone = d.word(63, 'no more', 'Her fingers close to protect one particular light.')
  const brief = d.cue(64, 'The space where she expected the light to be is empty.')
  const briefLife = d.word(64, 'good while', 'Touch the closed hand to her cheek before letting it fall.')

  const wendy = d.actor('wendySpring', -.41, -2.11, .9)
  const peter = d.actor('peter', -.14, -5.24)
  const michael = d.actor('michaelSchool', .31, -1.23)
  const john = d.actor('johnSchool', .52, .873)
  const slightly = d.actor('slightlySchool', -.551, 1.234)
  pendant(d, wendy)
  d.s.view(-1.507, .09, -.193, -2.66, 1.198)
  focus(d, 'Another spring', false, p => above(p < withHer ? michael : wendy))
  focus(d, 'Old friends', true, p => above(p >= peterAt && p < remember ? peter : p < briefLife ? wendy : michael))
  d.block(p => {
    const tryIt = peak(p, believe, jeer, withHer)
    const release = ease(p, year, frock)
    const shy = hold(p, frock, fear, short, boast)
    const pain = ease(p, who, shocked)
    n.curtains(0, .12 + .413 * peak(p, leave, frock, fear))
    john.visible = slightly.visible = p < peterAt
    john.route(p, [believe, .52, .873, -3.07], [jeer, .477, .94, -2.97],
      [withHer, .479, 3.842, .02], [peterAt, .359, 6.743, -.41])
    slightly.route(p, [believe, -.551, 1.234, 2.84], [jeer, -.542, 1.276, 2.7],
      [withHer, -.271, 3.351, .084], [peterAt, -.488, 6.154, -.13])
    john.mood.smile = .73 * tryIt
    john.mood.jaw = .36 * tryIt
    john.watch(michael)
    slightly.pose('jump', .63 * tryIt)
    slightly.mood.smile = .532 * tryIt
    slightly.watch(john)
    michael.route(p, [believe, .31, -1.23, -.127], [jeer, .31, -1.23, .13],
      [withHer, .21, -2.344, -2.13], [year, .631, -3.037, -2.836],
      [short, .731, -4.141, -2.756], [many, .738, -4.076, -2.816])
    michael.pivot.position.y += .17 * tryIt
    michael.fly(.65 * tryIt, .86)
    michael.watch(john, 1 - ease(p, jeer, withHer))
    michael.watch(wendy, ease(p, jeer, withHer))
    michael.mood.smile = .121 + .418 * peak(p, withHer, peterAt, short)
    michael.mood.brow = .221 * ease(p, boast, hook)
    michael.mood.grief = .25 * ease(p, many, briefLife)
    glide(d, wendy, p, [believe, -.41, 0, -2.11, .9, 0, 0],
      [withHer, -.41, 0, -2.263, 1.82, 0, 0], [peterAt, -.412, 0, -2.811, 2.83, 0, 0],
      [year, -.469, 0, -3.378, 3.01, 0, 0], [leave, -.471, .568, -3.756, pi, .186, .08],
      [frock, -.416, 1.006, -4.451, 3.02, .359, .096], [fear, -.421, .817, -5.324, 1.283, .178, -.072],
      [short, -.374, .657, -5.33, 1.249, .039, -.012],
      [talk, -.298, .552, -5.298, 1.33, .097, -.045],
      [newTale, -.371, .493, -5.237, 1.679, .071, .095],
      [arch, -.413, .527, -5.225, 1.28, .044, -.02],
      [remember, -.343, .431, -5.29, 1.197, .112, .026],
      [saved, -.477, .492, -5.171, .868, .111, -.064],
      [fairy, -.396, .537, -5.24, 1.379, .04, .059],
      [shocked, -.413, .427, -5.14, 1.288, .087, -.042],
      [brief, -.448, .479, -5.331, 1.235, .129, -.057],
      [briefLife, -.427, .724, -5.89, 2.586, .325, .221],
      [65, -.52, 1.654, -9.6, -2.963, 1.04, .281])
    wendy.fly(release * (.21 + .71 * peak(p, year, frock, fear) + .69 * ease(p, brief, 65)), .37)
    wendy.mood.wind = .66 * peak(p, year, leave, short)
    wendy.mood.smile = .216 + .421 * peak(p, withHer, peterAt, frock) + .325 * peak(p, short, talk, hook) - .25 * pain
    wendy.mood.grief = .157 * shy + .264 * peak(p, arch, remember, saved) + .41 * pain
    wendy.mood.tilt = .159 * peak(p, hook, arch, remember) - .172 * peak(p, fairy, who, many)
    wendy.mood.brow = .62 * peak(p, hook, remember, saved) + .32 * peak(p, fairy, shocked, explain)
    wendy.mood.nod = .473 * shy + .123 * peak(p, many, gone, brief)
    wendy.watch(michael, 1 - ease(p, withHer, peterAt) + peak(p, remember, saved, forget))
    wendy.watch(peter, hold(p, withHer, peterAt, frock, fear) + hold(p, short, boast, remember, saved) +
      peak(p, saved, forget, fairy) + peak(p, fairy, shocked, explain))
    wendy.watch(vec(.092, 1.477, -5.21), peak(p, last, fairy, who) + hold(p, explain, many, brief, briefLife))
    peter.visible = p >= withHer
    glide(d, peter, p, [withHer, .83, .951, -9.846, -.09, .877, .35],
      [peterAt, -.076, .728, -5.104, -.139, .172, .038],
      [year, .23, .552, -5.234, -.34, .105, .16],
      [frock, .38, 1.121, -5.718, -2.234, .379, .241],
      [short, .473, .826, -5.25, -.641, .089, .064],
      [talk, .312, .648, -5.196, -1.309, .158, -.04],
      [newTale, .335, .988, -5.412, -.772, .316, -.148],
      [hook, .385, .715, -5.24, -1.246, .156, .077],
      [remember, .242, .528, -5.26, -1.312, .076, .07],
      [forget, .469, .828, -5.392, -.916, .096, -.166],
      [who, .319, .553, -5.137, -1.29, .216, .042],
      [many, .43, .721, -5.401, -.931, .152, -.103],
      [brief, .566, .857, -5.648, 2.988, .212, .041],
      [briefLife, .442, .941, -6.74, 3, .657, -.33],
      [65, .37, 2.34, -12.812, 2.932, .96, -.241])
    peter.fly(.31 + .537 * peak(p, leave, frock, short) + .688 * ease(p, gone, briefLife), .11)
    peter.watch(wendy, hold(p, withHer, peterAt, year, leave) + hold(p, boast, talk, saved, forget))
    peter.watch(vec(-.127, 1.482, -5.146), hold(p, last, fairy, shocked, explain))
    peter.mood.tilt = .219 * peak(p, newTale, hook, arch) - .16 * peak(p, last, who, explain)
    peter.mood.brow = .439 * peak(p, newTale, hook, arch) + .311 * peak(p, fairy, who, shocked)
    peter.mood.smile = .331 + .347 * peak(p, short, boast, hook) - .183 * peak(p, fairy, who, many)
  })
  d.contact(p => {
    john.hand('right', john.local(-.161, 1.246, .49), peak(p, believe, jeer, withHer), .761, .028)
    michael.hand('right', vec(.711, .765, -4.428), ease(p, fear, short), .28, .17, down())
    const shy = hold(p, frock, fear, short, boast)
    const together = peak(p, boast, talk, newTale)
    const hand = wendy.hand('right', vec(-.007, 1.365, -5.187), together, .361)
    peter.hand('left', hand.add(vec(0, .02, 0)), together, .53, .41)
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left'
      wendy.hand(side, wendy.local(.174 * k, .718 - .11 * shy, .146), shy, .65)
      peter.hand(side, peter.local(.584 * k, 1.481, .113), peak(p, fear, boast, talk), .089)
      peter.hand(side, peter.local(.417 * k, 1.297, .239), peak(p, explain, many, gone), .12, .082)
      wendy.hand(side, wendy.local(.099 * k, 1.312, .359), peak(p, forget, last, fairy), .154)
      wendy.hand(side, wendy.local(.167 * k, 1.42, .312), peak(p, shocked, explain, many), .099)
    }
    wendy.hand('right', wendy.local(-.093, 1.47, .357), peak(p, hook, arch, remember), .965, 1.326)
    wendy.hand('left', wendy.local(.44, 1.292, .174), peak(p, remember, saved, forget), .621, .033)
    peter.hand('right', peter.local(-.327, 1.311, .316), peak(p, saved, forget, last), .19, .053)
    const cup = sustain(d, p, last, fairy, gone, briefLife)
    wendy.hand('right', wendy.local(-.041, 1.284, .353), cup, .058 + .763 * ease(p, many, gone),
      .062 + .68 * ease(p, many, gone), vec(0, 1, 0))
    wendy.hand('right', wendy.at('lips', -.078, .016, -.023), peak(p, brief, briefLife, 65), .74)
  })
}

export function missed(d: Direction, n: Room) {
  const wait = d.cue(66, 'The following spring. Open sky, no answer. Keep the pose of last year’s departure.')
  const newDress = d.word(66, 'new frock', 'Smooth the stranger’s skirt.')
  const small = d.word(66, 'would not meet', 'Her hands meet at the fastening where the old ones would not.')
  const never = d.word(66, 'never came', 'Even the curtain gives up.')
  const ill = d.cue(67, 'Michael volunteers an excuse; a brave lift of the chin.')
  const neverIll = d.cue(68, 'She knows better, still searching the glass line.')
  const near = d.cue(69, 'He creeps into the space beside her; she comes down to hear him.')
  const low = d.word(69, 'whispered', 'His hand makes a screen by her ear.')
  const shiver = d.word(69, 'shiver', 'A single involuntary movement travels from his fingers to her chin.')
  const noOne = d.word(69, 'no such person', 'Each looks at the other instead of out.')
  const almost = d.word(69, 'would have cried', 'Wendy sees his eyes fill before she can let go herself.')
  const tears = d.word(69, 'been crying', 'She cups his cheek and gives him the dry shoulder.')
  const spring = d.cue(70, 'Another year on the same mark. One quick bright interruption.')
  const back = d.word(70, 'next spring', 'The boy returns just as he had the first time.')
  const same = d.word(70, 'never knew', 'She holds up two fingers to him. He sees only one.')
  const away = d.cue(71, 'Release the hand, his once more in a hurry.')
  const last = d.word(71, 'ever saw him', 'He turns up and away. Leave the girl at the sill.')
  const trying = d.word(71, 'tried for his sake', 'Will the knees to bend, the body to shrink.')
  const pains = d.word(71, 'growing pains', 'A real twinge cuts the effort short. Turn to the tallboy.')
  const untrue = d.word(71, 'untrue to him', 'Pull the top drawer by its right knob.')
  const win = d.word(71, 'got a prize', 'Touch the school colours, lift the prize out with both hands.')
  const prizeAt = d.word(71, 'general knowledge', 'Present the bright cover to the empty bay.')
  const years = d.word(71, 'years came', 'Push the drawer home with a hip. Set down the book beside the old box.')
  const absence = d.word(71, 'without bringing', 'The years go by in the folds of the curtain.')
  const woman = d.word(71, 'married woman', 'The last straightening of the spine. The same woman has grown into her height.')
  const dust = d.word(71, 'little dust', 'Release the thumb-piece.')
  const box = d.word(71, 'box in which', 'Draw through the silt; let some motes rise in the last sunlight.')
  const toys = d.word(71, 'toys', 'Play the invisible weight on a fingertip.')
  const grown = d.word(71, 'Wendy was grown up', 'See what is still on the finger, smiling.')
  const sorry = d.word(71, 'sorry for her', 'Lower the lid softly.')
  const likes = d.word(71, 'likes to grow up', 'The hand that smoothed the new skirt smooths the silk.')
  const free = d.word(71, 'own free will', 'Leave the box and the old expectation behind her.')
  const day = d.word(71, 'day quicker', 'Step out of the narrowing light into evening.')

  const wendy = d.actor('wendyLater', -.276, -4.021, pi).look('wendyGrown')
  const michael = d.actor('michaelSchool', .86, -2.151)
  const peter = d.actor('peter', -.48, -5.17)
  const book = prize(d), keepsake = toyBox(d)
  d.s.view(-1.123, -.678, -.617, -3.436, 1.21)
  focus(d, 'The missed spring', false, () => above(wendy))
  focus(d, 'Wendy', true, p => p >= win && p < years ? point(book) : above(wendy))
  d.block((p, t) => {
    if (p >= woman) wendy.wear('wendyGrown')
    const interruption = hold(p, spring, back, away, last)
    const gap = ease(p, years, absence)
    const dusk = ease(p, woman, day)
    const kneel = hold(p, near, low, tears, spring)
    const startle = Math.sin(32 * (t - d.phase(shiver))) * peak(p, low, shiver, noOne)
    const nearTears = peak(p, noOne, almost, tears)
    const light = 1 - ease(p, small, never)
    const dark = ease(p, likes, day)
    n.window(1 - gap)
    n.curtains(dark * .71, .183 * light + .38 * interruption + .31 * peak(p, away, last, trying) +
      .183 * Math.sin(17 * gap) * (1 - dusk) * gap)
    n.fire(.41 + .53 * dusk)
    n.gas(.22 + .52 * dusk)
    d.s.exposure = .974 + .084 * light + .127 * interruption - .081 * dark
    n.drawer(hold(p, untrue, win, prizeAt, years))
    const open = hold(p, dust, box, grown, likes)
    keepsake.sample(open, ramp(p, box, sorry))
    michael.visible = p < spring
    michael.route(p, [wait, .86, -2.151, -2.731], [never, .608, -2.927, -2.617],
      [near, .338, -3.751, -2.181], [low, .092, -3.97, -1.588],
      [noOne, .092, -3.97, -1.588], [tears, .011, -3.904, -1.868])
    michael.watch(vec(0, 1.59, -5.4), 1 - ease(p, small, never))
    michael.watch(wendy, ease(p, small, never))
    michael.mood.nod = -.165 * peak(p, never, ill, neverIll) + .31 * ease(p, noOne, tears)
    michael.mood.lean = -.086 * kneel + .063 * startle
    michael.mood.bend = .144 * kneel + .176 * ease(p, noOne, tears)
    michael.mood.lids = .86 * ease(p, noOne, tears)
    michael.mood.grief = .23 + .618 * ease(p, low, almost)
    michael.mood.tears = ease(p, noOne, almost)
    michael.mood.smile = .09 * peak(p, never, ill, neverIll)
    peter.visible = p >= spring && p < trying
    glide(d, peter, p, [spring, .61, .94, -8.207, -.47, .709, -.223],
      [back, .038, .388, -5.199, -.154, .166, 0],
      [same, -.195, .319, -4.891, -.177, .084, .008],
      [away, -.303, .46, -4.992, .23, .114, .11],
      [last, .337, .827, -6.47, 2.292, .656, .423],
      [trying, .596, 3.4, -18.19, 3, .913, .17])
    peter.fly(1 - .731 * interruption, .14)
    peter.mood.smile = .514
    peter.mood.tilt = .123 * peak(p, back, same, away)
    peter.watch(wendy, interruption)
    wendy.route(p, [wait, -.276, -4.021, pi], [small, -.357, -3.954, 3.01],
      [never, -.289, -4.106, pi], [near, -.302, -4.032, 2.787],
      [low, -.298, -4.001, 2.826], [noOne, -.298, -4.001, 1.507],
      [tears, -.289, -4.014, 1.247], [spring, -.276, -4.021, pi],
      [same, -.311, -4.185, 3.034], [last, -.292, -4.178, pi],
      [trying, -.694, -3.182, -.682], [pains, -1.748, -2.501, -1.616],
      [untrue, -2.736, -2.52, pi], [win, -2.875, -2.263, pi], [prizeAt, -2.875, -2.263, 2.663],
      [years, -2.884, -2.511, 3.193], [absence, -2.967, -2.538, 2.74],
      [woman, -3.071, -2.569, -2.998], [toys, -3.14, -2.633, -3.032],
      [sorry, -3.137, -2.628, -3.035], [likes, -2.926, -2.465, 1.61],
      [free, -.364, -2.117, .963], [day, .185, -.861, .224])
    wendy.pose('kneel', kneel)
    wendy.pose('crouch', .41 * peak(p, last, trying, pains))
    wendy.mood.lean = .056 * startle - .103 * nearTears
    wendy.mood.bend = .12 * peak(p, wait, small, never) + .227 * interruption + .18 * peak(p, trying, pains, untrue) +
      .272 * peak(p, untrue, win, prizeAt) + .36 * peak(p, woman, box, grown)
    wendy.mood.grief = .27 * hold(p, newDress, never, low, almost) + .511 * nearTears + .27 * peak(p, pains, prizeAt, absence)
    wendy.mood.tears = .203 * nearTears
    wendy.mood.smile = .02 + .344 * peak(p, almost, tears, spring) + .46 * interruption + .413 * ease(p, toys, likes)
    wendy.mood.nod = .167 * peak(p, newDress, small, never) + .164 * peak(p, woman, dust, toys)
    wendy.mood.tilt = .23 * peak(p, near, low, noOne) + .106 * peak(p, box, toys, sorry)
    wendy.watch(vec(-.13, 1.56, -7.019), 1 - ease(p, ill, neverIll) + peak(p, years, absence, woman))
    wendy.watch(michael, hold(p, ill, near, tears, spring))
    wendy.watch(peter, hold(p, spring, back, last, trying))
    wendy.watch(n.handles[0], peak(p, pains, untrue, win))
    wendy.watch(vec(-2.84, 1.131, -2.811), peak(p, win, prizeAt, years))
    wendy.watch(keepsake.box, hold(p, absence, woman, box, sorry))
  })
  d.contact(p => {
    const hug = ease(p, low, tears) * (1 - ease(p, tears, spring))
    const tell = peak(p, near, low, noOne)
    const two = peak(p, back, same, away)
    for (const k of [-1, 1]) {
      const hand = k < 0 ? 'right' : 'left'
      const join = peak(p, newDress, small, never)
      wendy.hand(hand, wendy.at('waist', k * (.18 - .151 * join), 0, .138),
        peak(p, wait, small, never), .467)
    }
    michael.hand('right', wendy.at('head', -.096, .026, .026), tell, .16)
    wendy.hand('left', michael.at('head', .092, .024, .031), hug, .23, .13)
    wendy.hand('right', michael.at('armR', -.028, .013, -.061), hug, .29)
    michael.hand('left', wendy.at('armL', .043, -.076, -.028), hug, .36)
    const clasp = wendy.hand('right', vec(-.17, 1.147, -4.536), two, .72, -.041)
    peter.hand('left', clasp.add(vec(0, .026, -.024)), two, .71, .16)
    wendy.hand('left', wendy.at('calfL', .039, .02, .063), peak(p, trying, pains, untrue), .32)
    const knob = hold(p, pains, untrue, win, win + .026)
    wendy.hand('right', point(n.handles[0]), knob, .82)
    const present = hold(p, win, prizeAt, prizeAt + .012, years)
    const put = d.u(p, prizeAt, years)
    const shelf = point(n.drawers[0], .013, -.048, .121)
    const held = wendy.at('chest', .013, .032, .316)
    book.position.copy(shelf).lerp(vec(-2.832, 1.08, -3.141), put).lerp(held, present)
    book.position.y += .084 * Math.sin(put * pi)
    book.rotation.set(mix(-half, -.31, present), -.12 * present, -.217 * present, 'YXZ')
    const carrying = sustain(d, p, win, win + .027, years, absence)
    for (const k of [-1, 1]) {
      wendy.hand(k < 0 ? 'left' : 'right', point(book, .068 * k, -.021, 0), carrying, .73, .51)
    }
    const lift = hold(p, woman, dust, dust + .023, box)
    wendy.hand('left', point(keepsake.clasp, 0, 0, .019), lift + peak(p, grown, sorry, likes), .79)
    touch(wendy, 'R', point(keepsake.box, .051, .029, .057), peak(p, dust, box, toys), .51, down())
    wendy.hand('right', wendy.at('lips', -.066, -.116, .216), peak(p, box, grown, sorry), .64, .037)
    wendy.hand('right', wendy.at('waist', -.185, -.131, .139), peak(p, sorry, likes, free), .28)
  })
}
