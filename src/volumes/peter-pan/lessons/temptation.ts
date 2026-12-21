import { ease, hold, peak, ramp, vec } from '../direction'
import { glance, glide, link, palmUp, type Room } from './room'

const { PI, cos, sin } = Math

export function temptation({ d, wendy, peter, tink, john, michael }: Room) {
  d.s.view(1.496, 1.325, -.067, -2.032, 1.146)
  d.follow(peter, wendy)
  d.cue(d.start, 'At the open casement Peter turns on one planted foot.')
  const returnAt = d.word(119, 'came back', 'Cover the distance in a rush, stopping well inside talking distance.')
  const greedy = d.word(119, 'greedy', 'His eyes fix on her. His weight is still coming forward.')
  const tell = d.word(120, 'stories', 'She opens both hands as if all the stories are in them.')
  const grab = d.word(120, 'gripped', 'He traps her right hand in his left, thumb over the knuckles.')
  const pull = d.word(120, 'draw her', 'Take two backward paces, bringing Wendy after him.')
  const letGo = d.word(121, 'Let me go', 'Stop on the back foot. Wendy breaks his hold with her free hand.')
  const ask = d.word(122, 'come with me', 'His empty hands offer the whole opening in the wall.')
  const pleased = d.word(123, 'pleased', 'A small involuntary curtsey before she remembers.')
  const mother = d.word(123, 'mummy', 'Both faces turn towards the landing. Wendy shakes her head.')
  const cant = d.word(123, 'can’t fly', 'Raise her hands and let them flop down.')
  const teach = d.word(124, 'teach', 'Peter catches the rhythm of the dropped hands, reversing it.')
  const lovely = d.word(125, 'lovely', 'Wendy tries out the feathering movement with both wrists.')
  const leap = d.word(126, 'jump', 'Compress the knees and spring onto a cushion of air.')
  const wind = d.word(126, 'wind’s back', 'Turn on the wind with the heels trailing.')
  const rapture = d.word(127, 'rapturously', 'She reaches with one hand and nearly follows him.')
  const bed = d.word(128, 'silly bed', 'A contemptuous gesture at the discarded counterpane.')
  const stars = d.word(128, 'stars', 'Point across the sky; Tink picks out a tiny bright constellation.')
  const oh = d.word(129, 'Oo', 'Wendy leans towards the bay but still grips her skirt.')
  const fish = d.word(130, 'mermaids', 'Peter sinks to eye level as if telling a secret.')
  const tails = d.word(131, 'tails', 'She puts both wrists together to make a fin.')
  const long = d.word(132, 'long tails', 'Draw the long sweep of a tail, from under the elbow out to the fingers.')
  const sea = d.word(133, 'see a mermaid', 'Wendy bends to look down through the window into an imaginary sea.')
  const cunning = d.word(134, 'cunning', 'He steps into the line of her gaze and changes tactics.')
  const respect = d.word(134, 'respect', 'A grave salute followed by a deep bow.')
  const wriggle = d.word(135, 'wriggling', 'She locks her feet to the carpet; her shoulders keep trying to escape.')
  const floor = d.word(135, 'nursery floor', 'Both knees bend to put her heels down again.')
  const pity = d.word(136, 'no pity', 'Peter straightens and waits until she looks up.')
  const tuck = d.word(137, 'tuck us in', 'Draw an imaginary sheet over one shoulder, smooth an edge below the chin.')
  const soften = d.word(138, 'Oo', 'The resistance goes out of her knees.')
  const never = d.word(139, 'ever been', 'Shake his head very slowly. He lets the sheet fall.')
  const out = d.word(140, 'arms went out', 'Both hands leave the skirt, offering to gather all the boys at once.')
  const darn = d.word(141, 'darn', 'The right hand draws a length of fine thread, in imitation of Wendy.')
  const pockets = d.word(141, 'pockets', 'Pat the two unbroken sides of his tunic. Show the empty palms.')
  const won = d.word(142, 'fascinating', 'She turns away from the window, already thinking of the other two.')
  const brother = d.word(142, 'John', 'Look over to the carpet and point beyond the bed rail.')
  const little = d.word(142, 'Michael', 'A second, quicker glance across the room. Peter follows her look.')

  d.block(p => {
    const brace = peak(p, pull, letGo, ask)
    const spring = ease(p, leap, wind)
    const gust = spring * (1 - ease(p, stars, fish))
    const bow = peak(p, cunning, respect, floor)
    const effort = hold(p, respect, wriggle, floor, pity)
    const wiggle = effort * sin(5 * PI * ramp(p, wriggle, floor))
    const sigh = peak(p, tuck, never, out)
    const askAgain = peak(p, pockets, won, little)
    const give = peak(p, never, out, darn)
    const hand = hold(p, tell, grab, letGo, ask)
    peter.route(p, [returnAt, .112, -3.327, -.231], [greedy, -.138, -1.776, -.235],
      [tell, -.11, -1.698, -.153], [grab, -.083, -1.639, -.374],
      [pull, -.047, -1.824, -.254], [letGo, .073, -2.847, -.277], [ask, .189, -2.921, -.327],
      [mother, .302, -2.839, -.094], [leap, .403, -2.672, -.264],
      [wind, .765, -2.491, .948, .91, .526, -.245],
      [rapture, 1.321, -1.32, -.741, 1.146, .934, -.583],
      [bed, .884, -.862, -1.55, .652, .48, -.122],
      [stars, .271, -1.292, -2.711, 1.096, .42, .19],
      [fish, .236, -2.042, -1.84], [tails, .261, -2.052, -1.83],
      [long, .647, -2.191, -1.705], [sea, .588, -2.574, -1.18],
      [cunning, .175, -2.863, -.876], [respect, .266, -2.847, -.737],
      [pity, .112, -2.773, -.412], [tuck, .044, -2.706, -.445],
      [never, .163, -2.48, -.642], [out, .121, -2.315, -.759],
      [pockets, .436, -1.74, -.843], [brother, .497, -1.017, -.046], [little, .423, -.788, -.835])
    peter.fly(gust, .127)
    // Give the full weight to the take-off crouch and landing brace at
    // the two instants that foot-planting hands over to aerial balance.
    peter.pose('crouch', peak(p, lovely, leap, wind))
    peter.pose('brace', peak(p, oh, fish, tails))
    peter.mood.bend = .197 * peak(p, returnAt, greedy, tell) - .165 * hand + .16 * peak(p, oh, fish, tails)
      + .717 * bow + .119 * sigh
    peter.mood.twist = .287 * hold(p, mother, teach, leap, wind) - .31 * peak(p, rapture, bed, stars)
    peter.mood.smile = .17 + .283 * peak(p, returnAt, greedy, tell) + .356 * gust - .189 * sigh + .234 * askAgain
    peter.mood.pupil = 2.74 + .78 * peak(p, returnAt, greedy, grab) - .62 * gust
    peter.mood.brow = -.263 * peak(p, greedy, grab, ask) + .24 * peak(p, sea, cunning, respect)
    peter.mood.lids = .38 * peak(p, sea, cunning, respect) + .31 * bow
    peter.mood.nod = .142 * peak(p, ask, teach, lovely) + .159 * bow
    peter.mood.shake = .21 * sigh * sin(PI * 3 * ramp(p, soften, out))
    peter.mood.wind = gust
    wendy.route(p, [119, -.298, -1.049, 2.972], [tell, -.295, -1.079, 2.819],
      [grab, -.292, -1.116, 2.786], [pull, -.27, -1.203, 2.87],
      [letGo, -.197, -2.225, 2.911], [ask, -.225, -2.17, 2.711],
      [mother, -.464, -2.014, 1.519], [lovely, -.479, -1.963, 2.188],
      [rapture, -.283, -1.941, 1.071], [bed, -.347, -2.097, .36],
      [stars, -.457, -2.334, 1.179], [oh, -.497, -2.253, 2.598],
      [tails, -.464, -2.185, 1.21], [sea, -.41, -2.376, 2.543],
      [cunning, -.337, -2.159, 2.58], [floor, -.326, -2.077, 2.595],
      [never, -.32, -1.964, 2.36], [out, -.239, -1.835, 2.521],
      [pockets, -.386, -1.164, 2.117], [brother, -.113, -.384, .527], [little, -.028, -.249, -.35])
    wendy.pose('brace', .59 * brace)
    wendy.pose('crouch', .33 * peak(p, wriggle, floor, soften) + .133 * peak(p, ask, pleased, mother))
    wendy.pose('embrace', give)
    wendy.mood.bend = -.181 * brace + .096 * peak(p, ask, pleased, mother) + .217 * peak(p, long, sea, cunning)
      + .16 * effort + .18 * give
    wendy.mood.twist = .234 * wiggle - .19 * peak(p, won, brother, little)
    wendy.mood.lean = .164 * wiggle + .118 * peak(p, wind, rapture, bed)
    wendy.mood.tilt = .13 * peak(p, ask, pleased, cant) + .149 * peak(p, tuck, soften, never) - .13 * askAgain
    wendy.mood.grief = .41 * peak(p, pleased, mother, teach) + .37 * effort
    wendy.mood.smile = .157 - .22 * brace + .23 * peak(p, ask, pleased, mother) + .34 * gust
      + .21 * peak(p, tails, sea, cunning) + .39 * ease(p, never, won)
    wendy.mood.nod = -.146 * peak(p, bed, stars, oh) + .18 * peak(p, respect, floor, pity)
    wendy.mood.shake = .213 * sin(PI * 3 * ramp(p, pleased, cant)) * peak(p, pleased, mother, cant)
    wendy.mood.brow = .531 * peak(p, lovely, rapture, bed) + .46 * peak(p, fish, tails, sea)
    wendy.mood.flush = .31 * effort + .21 * askAgain
    const landing = vec(0, 1.52, 5.22), sky = vec(.53, 2.624, -6.46)
    for (const [a, b] of [[peter, wendy], [wendy, peter]] as const) {
      glance(a, b, [landing, peak(p, pleased, mother, cant)], [sky, peak(p, bed, stars, fish)],
        [narrowSea, peak(p, long, sea, cunning)], [john, peak(p, won, brother, little)], [michael, ease(p, brother, little)])
    }
    glide(d, tink, p,
      [returnAt, .795, 1.599, -3.437, -.678, .12, .127],
      [grab, -.662, 1.72, -2.416, -.643, .847, .47],
      [letGo, -1.269, 1.49, -2.871, 1.174, .22, -.173],
      [mother, -.82, 2.012, -2.776, .269, .36, .258],
      [wind, .243, 2.198, -2.981, .478, .69, .33],
      [bed, -.791, 2.64, -3.321, 2.934, .912, -.418],
      [128.69, .694, 2.546, -4.192, 1.417, .718, .351],
      [stars, -.544, 2.785, -4.117, -1.813, .82, -.362],
      [fish, -.95, 1.832, -2.592, .053, .35, -.23],
      [long, -.711, 1.071, -1.625, 1.622, .39, -.38],
      [respect, .719, 1.554, -1.681, -1.47, .387, .372],
      [pity, -.741, 1.859, -2.691, 1.172, .21, -.269],
      [never, .809, 1.29, -2.395, 1.43, .42, .21],
      [won, 1.587, 1.66, -.291, -.824, .53, .39],
      [little, 1.392, 1.617, .376, -.98, .21, -.18])
    tink.fly(.88, .379)
    tink.watch(peter)
    tink.mood.brow = -.46
    tink.mood.glow = .95 + .33 * gust
  })
  d.contact((p, t) => {
    link(peter, wendy, hold(p, tell + .163, grab, letGo, letGo + .411), 1 - ease(p, letGo, letGo + .278))
    wendy.hand('left', peter.at('handL', 0, .02, 0), peak(p, pull, letGo, letGo + .487), .43)
    const fin = hold(p, fish, tails, tails + .24, long)
    const span = ramp(p, tails, long)
    const count = hold(p, cant, teach, lovely, leap)
    const promise = peak(p, pity, tuck, soften)
    const draw = peak(p, out, darn, pockets)
    const pat = peak(p, darn, pockets, won)
    const holdDown = hold(p, respect, wriggle, floor, soften)
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left'
      wendy.hand(side, wendy.at('chest', .266 * k, .047, .34), peak(p, greedy, tell, grab), .19, .08, palmUp())
      const flap = peak(p, mother, cant - .125, cant + .086) + peak(p, teach, lovely, leap)
      wendy.hand(side, wendy.at('chest', k * .447, .266 * flap, .202), flap, .107, .064, vec(.051, -.6, .372))
      wendy.hand(side, wendy.at('chest', k * .036, .148, .296), fin, .144, .019, vec(k, .43, .04))
      wendy.hand(side, wendy.at('thigh' + (k < 0 ? 'R' : 'L'), k * .088, -.068, .097), holdDown, .77)
      peter.hand(side, peter.at('chest', k * .263, .089 + .156 * count, .33), peak(p, letGo, ask, pleased) + count,
        .28 - .21 * count, .092, palmUp())
      const tail = peter.at('chest', k * (.063 + .356 * span), .203 - .242 * span, .316)
      tail.y += .107 * sin(4 * PI * span + k * .31)
      peter.hand(side, tail, peak(p, tails, long, sea), .088, .031, vec(0, 1, .141))
      const edge = peter.at('chest', k * .181, .163 + .012 * cos(t * 4.4), .141)
      peter.hand(side, edge, promise, .57)
      peter.hand(side, peter.at('chest', k * (.036 + draw * .201), .048 - k * .16 * draw, .288), draw, .683, .532)
      peter.hand(side, peter.at('hips', k * .209, -.044, .02), pat, .19)
    }
    wendy.hand('left', wendy.at('armL', .079, .244, .403), peak(p, wind, rapture, bed), .183, .061)
    peter.hand('right', vec(.328, 1.704, -1.016), peak(p, rapture, bed, stars), .72, .03)
    peter.hand('right', vec(.054, 2.432, -2.156), peak(p, bed, stars, oh), .55, .024)
    peter.hand('right', peter.at('eyeR', -.047, .078, .045), peak(p, sea, cunning, respect), .075)
    wendy.hand('left', wendy.at('armL', .073, .01, .441), peak(p, won, brother, little), .61, .017)
  })
}

const narrowSea = vec(-.49, -3, -7.12)
