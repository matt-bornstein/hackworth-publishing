import { ease, hold, mix, peak, point } from '../direction'
import { eyes, glide, half, mark, palmUp, seat, type Room } from './room'

const { PI, sin } = Math

export function released({ d, n, peter, wendy, tink }: Room) {
  d.s.view(-.19, .85, -2.524, -1.18, 1.19)
  d.guide(peter)
  mark(d, 'The fairy language', p => p < 72.1 ? point(n.handles[0])
    : p < 80.34 ? eyes(tink) : eyes(peter))
  d.cue(d.start, 'Peter tries to close the subject; the tinkle he expects does not come.')
  const quiet = d.word(65, 'very quiet', 'Look right and left through the empty air at the level of a hand.')
  const stand = d.word(65, 'rising', 'Slide off the bed into the gap between the two bedsteads.')
  const call = d.word(65, 'called Tink', 'Make a small trumpet of his hands. Wendy starts up beside him.')
  const thrilled = d.word(65, 'flutter', 'Her left hand flies to her own heart.')
  const clutch = d.word(66, 'clutching', 'Catch the inside of Peter’s nearer sleeve with the other hand.')
  const room = d.word(66, 'this room', 'Sweep the room with her free hand but keep him there.')
  const impatient = d.word(67, 'impatiently', 'A little twist of the forearm frees him.')
  const listen = d.word(67, 'both listened', 'Incline one ear each to the silence, with a hand behind it.')
  const bells = d.word(68, 'tinkle', 'A double quiver of the drawer. Wendy turns towards the sound first.')
  const hear = d.word(69, 'hear her', 'He darts round the foot rail. She comes after him.')
  const chest = d.word(70, 'chest of drawers', 'Both find the top row of keyholes at once.')
  const grin = d.word(70, 'merry face', 'The grin breaks over him from one side to the other.')
  const laugh = d.word(70, 'gurgles', 'Shoulders shake, knees give, curls bounce against the forehead.')
  const tell = d.word(71, 'whispered', 'Cup a hand sidewise towards Wendy, the other feeling for the knob.')
  const pull = d.word(71, 'drawer', 'Close four fingers below the polished handle. Take the weight back onto the heel.')
  const out = d.word(72, 'Tink out', 'The tray slides out with him. Tink bends and launches clear of the rim.')
  const fly = d.word(72, 'flew about', 'Swoop over the two heads and wheel the whole way across the nursery.')
  const fury = d.word(72, 'fury', 'Bank sharply back at him, scattering the light over the ceiling.')
  const retort = d.word(72, 'shouldn’t', 'Fend her off with the other forearm.')
  const sorry = d.word(72, 'very sorry', 'Push the tray home, a small bow that could also be ducking.')
  const see = d.word(73, 'stand still', 'Wendy tries to make a little platform of both hands.')
  const rest = d.word(74, 'rest on', 'Toes just on the ledge between the carved leaves; arms still akimbo.')
  const lovely = d.word(74, 'lovely', 'Wendy brings both hands together. The golden light contracts about an angry face.')
  const passion = d.word(74, 'distorted', 'A small forward stamp and an unmistakable scowl.')
  const lady = d.word(75, 'this lady', 'Present Wendy with an open hand, as at a formal introduction.')
  const retortTwo = d.word(76, 'insolently', 'Whisk down almost to Wendy’s nose, give a mocking curtsey.')
  const say = d.word(77, 'say', 'Wendy recoils just enough to keep Tink in focus, then turns for the translation.')
  const ugly = d.word(78, 'ugly girl', 'He winces at the message. Her two hands come apart.')
  const mine = d.word(78, 'my fairy', 'The indignant messenger comes between the two children.')
  const argue = d.word(79, 'gentleman', 'Straight shoulders, one thumb towards himself, another grand bow to her.')
  const insult = d.word(80, 'silly ass', 'Tink has the last word, swivels on a heel in mid-air.')
  const door = d.word(80, 'bathroom', 'A gold streak between Michael’s bed and the kennel, through the west arch.')
  const explain = d.word(80, 'apologetically', 'Turn back to his guest. They walk together to the big wing chair.')
  const kettle = d.word(80, 'kettles', 'He imitates a tinsmith and slides into the corner of the chair.')

  d.block((p, t) => {
    const rattling = peak(p, bells - .081, bells, bells + .052) + peak(p, bells + .077, bells + .105, bells + .189)
    const open = d.u(p, pull, out + .04) * (1 - d.u(p, sorry - .054, sorry + .119))
    n.drawer(open + .015 * rattling)
    const standP = ease(p, stand - .047, call + .02)
    const standW = ease(p, call, thrilled)
    const seated = ease(p, kettle - .06, kettle + .04)
    peter.route(p, [stand - .047, -2.545, -.78, -.41, seat(peter, .55)],
      [call + .02, -2.27, -.286, -.47], [clutch, -2.307, -.248, -1.42],
      [room, -2.308, -.247, -1.42], [impatient, -2.23, -.239, -1.29], [listen, -2.17, -.205, -.94],
      [bells, -1.86, -.24, -2.74], [hear, -1.716, -1.94, -2.61],
      [chest, -2.55, -2.40, -2.98], [grin, -2.62, -2.46, -2.12],
      [tell, -2.668, -2.43, -1.38], [pull, -2.75, -2.67, PI],
      [out + .04, -2.75, -2.25, PI], [sorry - .054, -2.75, -2.25, PI],
      [sorry + .119, -2.75, -2.67, PI], [73, -2.45, -2.29, 1.74],
      [see, -1.89, -2.14, .64], [rest, -1.95, -2.44, -2.06],
      [lady, -1.67, -2.35, -1.74], [retortTwo, -1.336, -1.88, -1.76],
      [say, -1.194, -1.69, -1.96], [mine, -1.142, -1.534, -1.9],
      [argue, -1.105, -1.546, -1.58], [insult, -.98, -1.546, -.41],
      [door, -.55, -.921, 1.21], [explain, 1.26, -.89, 1.88],
      [80.82, 2.523, -1.232, -.35], [kettle + .04, 2.76, -1.99, -.794, seat(peter, .45)])
    wendy.route(p, [call, -2.96, -.78, .36, seat(wendy, .55)],
      [thrilled, -2.768, -.357, 1.08], [clutch, -2.643, -.27, 1.37],
      [room, -2.644, -.27, 1.37], [impatient, -2.708, -.285, 1.54], [listen, -2.61, -.28, 1.37],
      [bells, -2.26, -.249, 1.897], [hear, -1.51, -.74, PI],
      [chest, -1.657, -1.83, -2.43], [laugh, -1.837, -2.196, -1.91],
      [fly, -1.79, -2.229, -1.79], [fury, -1.45, -1.92, .2],
      [see, -1.29, -1.38, .26], [rest, -1.534, -1.829, -2.148],
      [lady, -1.955, -2.067, -2.48], [retortTwo, -1.905, -1.947, 1.22],
      [ugly, -1.746, -1.887, 1.02], [mine, -1.758, -1.778, 1.31],
      [insult, -1.68, -1.56, 1.01], [door, -1.21, -.535, 1.29],
      [explain, .684, -.982, 1.76], [80.82, 1.77, -1.255, -.19],
      [kettle + .04, 2.4, -2.21, -.279, seat(wendy, .45)])
    const joy = hold(p, chest, grin, pull, out)
    const giggle = peak(p, 70.52, laugh, 70.93) * (.5 + .5 * sin(t * 15))
    const passionT = peak(p, lovely, passion, lady)
    const reject = peak(p, retortTwo, ugly, mine)
    peter.pose('sit', 1 - standP + seated)
    wendy.pose('sit', 1 - standW + seated)
    peter.pose('brace', .39 * giggle)
    peter.mood.nod = .092 * giggle + .25 * peak(p, retort, sorry, 73) + .21 * peak(p, argue, 79.95, insult)
    peter.mood.bend = .137 * peak(p, listen, bells, hear) + .11 * joy + .27 * peak(p, argue, 79.95, insult)
    peter.mood.tilt = -.24 * peak(p, 65, quiet, stand) + .26 * hold(p, impatient, listen, bells, hear)
    peter.mood.smile = .074 + .66 * joy - .19 * reject
    peter.mood.jaw = .22 * giggle
    peter.mood.lids = .51 * giggle + .6 * peak(p, fury, retort, sorry)
    peter.mood.brow = -.42 * peak(p, room, impatient, listen) + .48 * joy - .29 * reject
    wendy.mood.tilt = -.26 * hold(p, impatient, listen, bells, hear) - .16 * reject
    wendy.mood.lean = -.177 * peak(p, clutch, room, impatient)
    wendy.mood.brow = .66 * peak(p, call, thrilled, room) + .49 * peak(p, 72, see, lovely)
    wendy.mood.smile = .22 + .45 * peak(p, rest, lovely, retortTwo) - .34 * reject
    wendy.mood.bend = .21 * peak(p, sorry, see, rest) - .15 * peak(p, lady, retortTwo, say)
    wendy.mood.pupil = 2.9 - .83 * hold(p, out, fly, insult, door)

    const tray = point(n.drawers[0], 0, -.063, .17)
    const perch = point(n.clock)
    const launch = ease(p, out + .035, out + .095)
    const onClock = hold(p, rest - .061, rest, lady, 75.633)
    glide(d, tink, p,
      [out + .039, tray.x, tray.y, tray.z, .24, 0, 0],
      [out + .083, -2.97, 1.134, -2.75, .15, .17, .2],
      [fly, -2.79, 1.836, -1.587, 1.1, .89, -.764],
      [72.288, 1.75, 2.382, 1.42, 2.059, 1.1, -.57],
      [fury, .56, 2.873, -1.945, -1.831, .95, -.34],
      [retort, -2.391, 1.342, -2.546, -1.24, .32, .24],
      [72.592, -3.595, 1.83, -.482, .24, .63, .78],
      [sorry, -.674, 1.441, .332, 1.711, .921, .43],
      [73, 1.706, 2.031, -.313, 2.92, .64, .419],
      [see, -1.192, 1.416, -.848, -2.402, .28, .31],
      [73.937, -.645, 2.151, 1.871, 1.692, 1.2, -.8],
      [74.208, .34, 2.556, -1.142, -2.911, .9, -.49],
      [74.371, -2.947, 2.212, -3.061, -2.092, .43, .57],
      [rest, perch.x, perch.y, perch.z, .71, 0, 0],
      [lady, perch.x, perch.y, perch.z, .71, 0, 0],
      [75.593, -2.93, 2.381, -2.638, .847, .611, .32],
      [76.02, -1.374, 1.357, -1.681, -1.31, .38, -.11],
      [retortTwo, -1.647, 1.002, -1.853, -1.89, .216, .046],
      [say, -1.316, 1.457, -2.36, .64, .61, -.18],
      [ugly, -1.268, 1.26, -2.07, -1.12, .074, -.06],
      [mine, -1.436, 1.097, -1.659, -1.28, .258, -.15],
      [argue, -1.375, 1.214, -1.332, 2.095, .386, .12],
      [insult, -1.478, 1.235, -1.143, -1.081, .46, -.61],
      [80.277, -2.26, 1.799, 1.91, -1.41, 1.061, -.294],
      [door, -4.48, 1.767, 2.471, -half, .92, .18],
      [80.522, -5.97, .79, 2.02, 2.92, .30, -.14])
    tink.pose('crouch', 1 - launch)
    tink.fly(launch * (1 - onClock), .59)
    tink.mood.glow = .05 + launch * (1.24 - .62 * onClock + .49 * passionT)
    tink.mood.brow = -.64 - .26 * passionT
    tink.mood.flush = .71 * launch + .22 * passionT
    tink.mood.nod = .42 * peak(p, 76, retortTwo, say) + .22 * passionT
    tink.mood.shake = .24 * sin(t * 19) * peak(p, out, fury, sorry)
    tink.watch(peter, 1 - onClock)
    tink.watch(wendy, onClock)
    const follow = hold(p, out, fly, insult, door)
    const locate = hold(p, listen, bells, pull, fly)
    peter.watch(wendy, 1 - Math.max(locate, follow))
    peter.watch(n.handles[0], locate)
    peter.watch(tink, follow)
    const ask = hold(p, retortTwo, say, ugly, mine)
    wendy.watch(peter, Math.max(ask, 1 - Math.max(locate, follow)))
    wendy.watch(n.handles[0], locate)
    wendy.watch(tink, follow * (1 - ask))
  })

  d.contact((p, t) => {
    const pullWeight = hold(p, tell, pull, sorry + .119, 72.997)
    const cup = hold(p, stand, call, call + .059, thrilled)
    const listenWeight = hold(p, impatient, listen, bells, hear)
    const pointOut = peak(p, lovely, lady, retortTwo)
    const show = hold(p, sorry, see, rest, lovely + .131)
    const meet = ease(p, rest, lovely)
    const clutchWeight = hold(p, thrilled, clutch, room, impatient)
    const fly = peak(p, fury, retort, sorry)
    for (const side of ['left', 'right'] as const) {
      const k = side === 'left' ? 1 : -1
      peter.hand(side, peter.at('lips', k * .066, .009, .032), cup, .28, .13)
      wendy.hand(side, wendy.at('chest', k * mix(.087, .017, meet), .154, .321 - .162 * meet),
        show, .21, .088, palmUp())
      tink.hand(side, tink.at('hips', k * .167, .095, .138), hold(p, rest - .04, rest, lady, lady + .26), .94)
    }
    peter.hand('right', point(n.handles[0]), pullWeight, .94, .71)
    peter.hand('left', peter.at('head', .119, .063, -.023), listenWeight, .21, .089)
    peter.hand('left', peter.at('head', .129, .1, .263), fly, .17, .04)
    peter.hand('right', peter.at('lips', -.07, .048, .025), peak(p, laugh, tell, pull), .31)
    peter.hand('right', wendy.at('armL', .05, .03, 0), pointOut, .18, .056, palmUp())
    peter.hand('left', peter.at('chest', .066, .145, .119), peak(p, mine, argue, insult), .66)
    peter.hand('right', peter.at('chest', -.132, .114 + sin(t * 13) * .052, .24),
      peak(p, explain, kettle, 81), .97)
    wendy.hand('right', peter.at('elbowL').lerp(peter.at('armL'), .32), clutchWeight, .79)
    wendy.hand('right', wendy.at('head', -.115, .057, -.023), listenWeight, .16)
    const heart = peak(p, call, thrilled, room)
    wendy.hand('left', wendy.at('chest', .048, .085, .143), heart, .25)
    wendy.hand('left', wendy.at('armL', .163, .03, .415), peak(p, clutch, room, impatient), .12)
    tink.part('thighL').rotateX(-.381 * peak(p, lovely, passion - .058, passion))
  })
}
