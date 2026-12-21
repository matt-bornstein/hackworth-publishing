import { ease, hold, mix, peak, point, ramp, turn, type Performer } from '../direction'
import { perches, post, type Child } from './lesson'
import { eyes, glance, glide, link, mark, palmUp, type Air, type Room } from './room'
import { fliers, orbit, turnIn } from './round'
import { puffs } from './sparks'

const { PI, atan2, sin } = Math

// The first thing a child tries upon losing the floor is finding another
// one above. Drop the outstretched hands BELOW the head for the little
// impact; account for differences in height and the movement of the neck.
function bump(a: Performer, p: number, when: number, height: number) {
  const brace = hold(p, when - .082, when - .037, when + .042, when + .095)
  const contact = peak(p, when - .041, when, when + .041)
  if (!brace) return
  a.pivot.position.y += contact * (3.745 - height - eyes(a).y)
  for (const k of [-1, 1]) {
    const hand = a.at('neck', k * .398, -.106, .31)
    a.hand(k < 0 ? 'right' : 'left', hand, brace, .216, .083, palmUp())
  }
}

function atBed(child: Child, p: number): Air {
  const [x, z, yaw] = perches[child]
  return [p, x, .564, z, yaw, 0, 0]
}

export function firstFlight(r: Room) {
  const { d, n, peter, wendy, michael, john, tink } = r
  d.s.view(-.379, 4.753, -.137, .406, 1.534)
  mark(d, 'Peter’s dusty hand', () => peter.grip('left'), false)
  mark(d, 'Across the room', p => eyes(p < 170.8 ? john : p < 172.8 ? michael : wendy))
  d.cue(d.start, 'The three grip the brass. Their teacher floats between them, one hand very conspicuously behind his back.')
  const trick = d.word(165, 'trifling', 'Look to Tink for permission: she looks away.')
  const dust = d.word(165, 'fairy dust', 'Spread the fingers, letting the gold show in the creases of the palm.')
  const messy = d.word(165, 'messy', 'Bring the glittering hand up and draw a breath over it.')
  const blow = d.word(165, 'blew', 'Blow first towards the white nightgown; hold the palm up until the gold spills.')
  const some = d.word(165, 'each', 'Turn on the spot for Michael, then for John. Three distinct little clouds.')
  const good = d.word(165, 'superb', 'Watch the flecks caught on shoulders. The weight on each post lessens.')
  const wiggle = d.word(166, 'wiggle', 'Peter rolls the shoulders independently, then together.')
  const shoulders = d.word(166, 'shoulders', 'Imitation in descending order of proficiency; Michael does it almost backwards.')
  const release = d.word(166, 'let go', 'Open the fingers in slow motion. The children hang on even tighter.')
  const gallant = d.word(167, 'gallant Michael', 'The smallest hand slips half an inch down the brass.')
  const off = d.word(167, 'let go first', 'His thumb comes away; then, one after another, the other fingers.')
  const mistake = d.word(167, 'mean to let go', 'He tries to catch the receding post and misses it.')
  const across = d.word(167, 'immediately', 'The lift takes him sideways first, his knees still bent.')
  const room = d.word(167, 'across the room', 'Bank at the far side with his feet scrambling in mid-air.')
  const flew = d.word(168, 'flewed', 'Both arms windmill. The shout comes out on the long descending turn.')
  const johnOff = d.word(169, 'let go', 'John opens his hand all at once and shoots towards the bathroom.')
  const meet = d.word(169, 'Wendy', 'Wendy coming the other way: catch at each other’s shoulders.')
  const bath = d.word(169, 'bathroom', 'A soft bump; both spin off, banking in opposite directions.')
  const lovely = d.word(170, 'lovely', 'Wendy recovers her balance, eyes wide with delight.')
  const ripping = d.word(171, 'ripping', 'John tries a swaggering salute with one knee nearly at his ear.')
  const little = d.word(172, 'Look', 'Michael climbs, scissoring his legs to show how.')
  const sister = d.word(173, 'Look', 'Wendy tries a long level glide. Peter keeps pace below her.')
  const elder = d.word(174, 'Look', 'John dives between their wakes and shoots up on the inside.')
  const kick = d.word(175, 'kicking', 'A scramble of knees and feet. Peter is the only one who knows how to stop.')
  const rise = d.word(175, 'bobbing', 'John’s crown brushes the plaster; he sinks, blinking.')
  const ceiling = d.word(175, 'ceiling', 'Michael bumps, then Wendy; the rebounds are smaller than the first climb.')
  const delicious = d.word(175, 'delicious', 'They look at one another in delighted disbelief.')
  const give = d.word(175, 'gave Wendy', 'Align their shoulders before Peter reaches for her outstretched fingers.')
  const help = d.word(175, 'a hand', 'One short assisted crossing, matched speed, her right hand in his left.')
  const breakOff = d.word(175, 'desist', 'Tink flies right between the wrists; release as she cuts them apart.')
  const cross = d.word(175, 'indignant', 'Peter banks away, Wendy catches the line of the others on her own.')
  const climb = d.word(176, 'down', 'Four unequal ascents and descents settle into a winding dance.')
  const circles = d.word(176, 'round and round', 'Keep a quarter circle between the children, crossing in height, never in plan.')
  const heaven = d.word(176, 'Heavenly', 'Wendy opens her hands; the last effort goes out of her feet.')

  const takeoff = { wendy: 168.568, michael: off, john: johnOff }
  const bob = { john: rise, michael: ceiling - .034, wendy: ceiling + .034 }
  const facing = (child: Child) => {
    const [x, z] = perches[child]
    return atan2(x, z - .16)
  }
  const paths: Record<Child, Air[]> = {
    michael: [atBed('michael', off),
      [mistake, -2.39, .728, .979, .812, -.054, .136],
      [across, -1.43, 1.25, .996, 1.833, .517, .324],
      [room, 1.159, 1.72, .066, 2.179, .725, -.312],
      [flew, 2.307, 1.45, -1.191, -2.885, .542, .374],
      [meet, 1.297, 1.239, -2.023, -1.562, .574, .36],
      [ripping, .415, 1.406, -1.619, -.353, .419, -.296],
      [little, .706, 2.019, -.17, .288, .307, -.29],
      [elder, 1.33, 1.408, 1.797, -1.62, .62, .256],
      [kick, -.473, 1.717, 2.381, -1.91, .574, -.416],
      [bob.michael, -1.279, 2.683, 1.039, -2.46, .053, .021],
      [bob.michael + .048, -1.376, 2.23, .954, -2.304, .213, .132],
      [delicious, -1.845, 2.367, .457, 1.412, .236, -.24],
      [give, -1.254, 1.293, -1.598, -1.951, .746, .23],
      [breakOff, -1.54, 1.487, -.287, .133, .436, -.206],
      orbit(d, 176, 'michael')],
    john: [atBed('john', johnOff),
      [169.247, .791, 1.161, 2.613, -1.395, .994, -.171],
      [meet, -3.182, 1.174, 2.456, -2.46, .197, -.044],
      [bath, -2.849, 1.03, 2.819, -.891, .353, -.496],
      [ripping, -1.331, 1.829, 2.491, 1.579, .449, -.272],
      [sister, .428, 1.571, .68, 2.496, .676, .498],
      [elder, 1.41, 1.103, -.832, .343, .83, .245],
      [kick, 1.517, 2.027, 1.286, -.138, .547, -.155],
      [bob.john, 1.473, 2.532, 1.119, -.398, .062, -.013],
      [bob.john + .049, 1.41, 2.124, 1.188, -.593, .151, .126],
      [delicious, 1.224, 2.272, 1.353, -.74, .391, .173],
      [help, .746, 1.107, 2.372, -.384, .536, -.192],
      orbit(d, 176, 'john')],
    wendy: [atBed('wendy', takeoff.wendy),
      [168.913, -2.819, 1.239, -.043, -.446, .543, .252],
      [169.233, -3.586, 1.312, 1.291, -.176, .576, .051],
      [meet, -3.615, 1.134, 1.926, .684, .197, .023],
      [bath, -3.443, 1.613, 1.726, 1.754, .238, .535],
      [lovely, -2.331, 1.692, .843, 1.91, .656, .317],
      [little, -1.134, 1.571, -.822, -.376, .613, -.468],
      [sister, -1.337, 1.639, -1.658, 1.447, 1.156, -.174],
      [elder, .367, 2.051, -1.613, 1.819, .622, -.311],
      [kick, -.321, 1.867, -1.945, -.706, .377, .294],
      [bob.wendy, -.247, 2.42, -1.353, .214, .087, .028],
      [bob.wendy + .049, -.148, 2.053, -1.108, .37, .234, .163],
      [delicious, .443, 1.712, -.691, -.317, .334, -.214],
      [give, .137, 1.564, -.279, -.211, .31, -.04],
      [help, .142, 1.617, .139, -.15, .361, -.08],
      [breakOff, .242, 1.882, .613, .038, .39, .112],
      [cross, .532, 1.994, .176, 2.758, .621, .23],
      orbit(d, 176, 'wendy')],
  }

  d.block((p, t) => {
    const wing = hold(p, 166.012, wiggle, shoulders + .198, release)
    const wave = ramp(p, wiggle, release)
    const fury = peak(p, help, breakOff, cross + .027)
    const [first, second, third] = puffs
    const yaw = turn(turn(facing('wendy'), facing('michael'), ease(p, first + .009, second)),
      facing('john'), ease(p, second + .01, third))
    const flourish = hold(p, 165, dust, messy, blow)
    const spin = ease(p, 175.974, 176)
    glide(d, peter, p,
      [165, 0, .481, .16, -1.758, .086, .031],
      [trick, -.157, .423, .077, -.807, .146, .073],
      [dust, -.002, .469, .136, -1.211, .091, -.103],
      [messy, 0, .488, .16, facing('wendy'), .03, .08],
      [first, 0, .488, .16, facing('wendy'), .03, .08],
      [good, 0, .488, .16, facing('john'), .03, -.08],
      [wiggle, -.181, .433, -.29, .146, .037, .03],
      [off, -.011, .473, -.743, -1.162, .069, -.081],
      [across, -.334, .604, -.722, -.34, .217, .082],
      [flew, .211, .627, .265, 2.137, .338, -.068],
      [meet, -.911, .817, 1.098, -1.072, .464, .291],
      [lovely, -.453, .883, .199, -1.701, .569, -.309],
      [sister, -.125, .598, -1.261, 1.641, .912, .14],
      [kick, .345, 1.464, -.387, -2.658, .261, .027],
      [ceiling, .082, 1.389, .162, -1.846, .467, -.14],
      [delicious, -.543, 1.266, -.414, .465, .361, -.233],
      [give, -.416, 1.554, -.311, .186, .319, .07],
      [help, -.399, 1.617, .137, .141, .364, .062],
      [breakOff, -.341, 1.882, .612, -.047, .389, .071],
      [cross, -.166, 1.773, 1.091, 1.361, .624, -.295],
      orbit(d, 176, 'peter'))
    if (p < good) peter.pivot.rotation.y = turn(peter.yaw, yaw, hold(p, messy, first, third, good))
    peter.fly(.581 + .419 * ease(p, release, across), .092)
    peter.mood.smile = .26 + .327 * peak(p, 165, trick, dust) + .257 * peak(p, off, flew, kick) - .226 * fury
    peter.mood.round = peter.mood.jaw = Math.max(...puffs.map(x => peak(p, x - .017, x, x + .019))) * .638
    peter.mood.bend = .19 * flourish + .144 * wing
    peter.mood.lean = .143 * wing * sin(PI * 4 * wave)
    peter.mood.wind = .84 * ease(p, good, across)
    glance(peter, wendy, [tink, peak(p, 165, trick, dust) + fury],
      [michael, peak(p, first, some, third) + hold(p, good, release, flew, meet)], [john, peak(p, some, third, good)])
    for (const child of ['wendy', 'michael', 'john'] as const) {
      const a = r[child], letGo = takeoff[child]
      const up = ease(p, letGo, letGo + (a === michael ? .36 : .181))
      const bobble = peak(p, bob[child] - .034, bob[child], bob[child] + .064)
      const wheel = ease(p, kick, delicious)
      const spinUp = peak(p, a === michael ? across : johnOff, a === michael ? flew : meet, bath)
      const grain = a === wendy ? first : a === michael ? second : third
      const catchDust = peak(p, grain + .012, grain + .05, 166.114)
      const shake = wing * sin(4 * PI * wave - (a === michael ? 2.411 : a === john ? .519 : .231))
      glide(d, a, p, ...paths[child])
      a.pose('crouch', 1 - up)
      a.fly(up, mix(.973, .31, wheel))
      a.mood.lean = .138 * shake
      a.mood.nod = -.136 * catchDust + .198 * bobble
      a.mood.tilt = -.126 * spinUp - .097 * shake
      a.mood.lids = .891 * bobble + .821 * catchDust
      a.mood.smile = .192 + .391 * ease(p, letGo, letGo + .45) - .192 * bobble
      a.mood.brow = .41 * spinUp + .389 * peak(p, letGo, letGo + .087, letGo + .371)
      a.mood.swing = .62 * shake + .26 * sin(t * 3.074) * up
      a.mood.wind = up * (.69 + .174 * spinUp)
      const brother = a === michael ? john : michael
      glance(a, peter, [brother, hold(p, off, across, flew, johnOff)],
        [a === john ? wendy : john, peak(p, johnOff, meet, ripping)],
        [n[child].post, .77 * peak(p, letGo - .107, letGo, letGo + .14)])
    }
    glide(d, tink, p,
      [165, .687, 1.878, -.59, -.95, .433, .089],
      [dust, -.984, 1.61, -1.116, 2.917, .431, -.391],
      [first, -1.248, 2.078, .089, 1.36, .41, .34],
      [good, 1.217, 2.004, 1.549, .86, .393, -.15],
      [off, -1.026, 1.861, .84, -1.36, .492, .278],
      [room, 1.74, 2.416, 1.001, 2.541, .712, -.356],
      [bath, -1.562, 2.462, 1.958, -.54, .253, -.193],
      [little, .692, 2.042, .421, -1.236, .549, -.183],
      [kick, 2.521, 1.378, .057, -1.62, .476, .312],
      [ceiling, 1.86, 2.101, -1.393, -1.429, .643, .174],
      [give, -.976, 2.824, .672, 1.54, .616, .136],
      [help, -.636, 2.679, .741, 1.619, .449, -.162],
      [breakOff, -.047, 2.633, .982, 1.66, .212, .025],
      [cross, .259, 2.979, .725, 2.619, .366, -.29],
      orbit(d, 176, 'tink'))
    tink.fly(1, .47 + .38 * fury)
    tink.watch(peter)
    tink.mood.glow = 1.036 + .79 * fury
    tink.mood.brow = -.174 - .734 * fury
    tink.mood.shake = .35 * fury * sin(t * 16)
    if (spin) for (const who of fliers) {
      const a = r[who]
      turnIn(a, orbit(d, p, who), spin)
      const effort = who === 'tink' ? .47 + .38 * fury : .31
      a.fly(1, who === 'peter' ? .092 : mix(effort, .399 - .143 * peak(p, climb, circles, heaven), spin))
    }
    wendy.mood.smile += .186 * peak(p, circles, heaven, 177)
  })
  d.contact((p, t) => {
    const wave = ramp(p, wiggle, release)
    const roll = hold(p, 166, wiggle, shoulders + .211, release)
    for (const [i, a] of [peter, wendy, john, michael].entries()) {
      for (const k of [-1, 1]) {
        const side = k < 0 ? 'R' : 'L'
        const twist = roll * sin(4 * PI * wave + k * 1.373 - .438 * i)
        a.part('collar' + side).rotateZ(.214 * twist)
      }
    }
    const expose = ease(p, trick, dust), holdUp = 1 - ease(p, good, 166.03)
    const to = peter.at('waist', .162, .034, -.17)
    to.lerp(peter.at('chest', .218, .15, .414), expose)
    const sweep = Math.max(...puffs.map(at => peak(p, at - .009, at, at + .017)))
    to.lerp(peter.at('lips', .041, -.096, .243 + sweep * .078), ease(p, dust, messy))
    peter.hand('left', to, holdUp, .14 + .44 * (1 - expose), .1, palmUp())
    for (const name of ['wendy', 'michael', 'john'] as const) {
      post(r, name, 1 - ease(p, takeoff[name], takeoff[name] + .044),
        1 - ease(p, takeoff[name] - .05, takeoff[name]))
      // Eye to the highest swept lock in this pose, including the
      // downward pitch of the chin and the response of the hair.
      bump(r[name], p, bob[name], name === 'michael' ? .157 : .162)
    }
    michael.hand('right', point(n.michael.post), peak(p, gallant, mistake, across), .23, .016)
    const meetHands = peak(p, johnOff + .124, meet, bath)
    john.hand('left', wendy.at('armL', 0, -.062, 0), meetHands, .33)
    wendy.hand('right', john.at('armR', 0, -.041, 0), meetHands, .212)
    michael.part('calfL').rotateX(.49 * peak(p, room, flew, johnOff))
    john.hand('right', john.at('eyeR', -.052, .061, .016), peak(p, lovely, ripping, little), .127)
    john.part('thighL').rotateX(-.576 * peak(p, lovely, ripping, little))
    link(peter, wendy, hold(p, give - .054, give, breakOff - .031, breakOff), .924, .122)
    const part = peak(p, help, breakOff - .053, breakOff)
    const hands = wendy.grip('right').lerp(peter.grip('left'), .5)
    tink.pivot.position.addScaledVector(hands.sub(tink.at('chest')), part)
    tink.part('thighL').rotateZ(.149 * part * sin(t * 11))
  })
}
