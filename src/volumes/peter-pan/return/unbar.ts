import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction } from '../direction'
import { focus } from '../firsts/room'
import { glide } from '../lessons/room'
import { sleeping } from './inside'
import { atPiano } from './piano'
import { above, arrive, children, half, pi, sustain, touch, type Room } from './room'

/** Keep the room wide. It is possible to watch the hand at the window,
 * the face against the upright, or the whole distance between them. */
export function unbar(d: Direction, n: Room) {
  const no = d.cue(36, 'No. Take back those three unearned landings through the window.')
  const plan = d.word(36, 'charming arrangement', 'Leave the opening dark for a moment.')
  const change = d.word(36, 'something must have happened', 'One boy cuts across the opening instead of three.')
  const light = d.word(36, 'Peter and Tinker Bell', 'A second, much smaller light under his elbow.')
  const listen = d.cue(37, 'One finger goes to his mouth. The sleeper is not to be disturbed.')
  const quick = d.cue(38, 'Whisper down to the light. She takes the handle in both hands.')
  const shut = d.word(38, 'close the window', 'Bring both casements in on the draught.')
  const bolt = d.word(38, 'bar it', 'Tink takes the thumb-rest. His finger helps the last stiff inch.')
  const shutFast = d.word(38, 'That’s right', 'Give the bolt a little trial pull. It holds.')
  const door = d.word(38, 'by the door', 'He proposes the long route out.')
  const shutOut = d.word(38, 'barred her out', 'Imagine Wendy on the other side. Trace the closed pane.')
  const me = d.word(38, 'back with me', 'That finger ends up at his own breastbone.')
  const thought = d.cue(39, 'Tink takes the suggestion seriously and flies to the double doors.')
  const escort = d.word(39, 'escort', 'She looks back at her captain. He has quite forgotten to go.')
  const trick = d.word(39, 'trick', 'With a small salute to the ironwork, rock back on his heels.')
  const proud = d.cue(40, 'Let the pleasure start in the feet.')
  const dance = d.word(40, 'danced with glee', 'Two quick turns across the rug. Slip behind the day-room jamb.')
  const peep = d.word(40, 'peeped', 'One eye round the wood, the other almost shut.')
  const who = d.word(40, 'who was playing', 'Withdraw without dislodging the hand.')
  const pretty = d.word(40, 'pretty lady', 'He lets Tink see her too.')
  const mine = d.word(40, 'my mother', 'Indicate an imaginary taller, prettier woman.')
  const thimble = d.word(40, 'thimbles', 'Count imaginary kisses across his own mouth.')
  const brag = d.cue(41, 'Tink looks him over; a ridiculous little chin in the air.')
  const blanks = d.word(41, 'nothing whatever', 'He has no other details to add.')
  const tune = d.cue(42, 'Pick out the rhythm in the fingers without knowing the tune.')
  const home = d.word(42, 'Home, Sweet Home', 'Tip his head to the right, listen for words.')
  const call = d.word(42, 'Come back', 'Three calls from the piano. He fights them with a grin.')
  const crow = d.word(42, 'exultantly', 'Rise onto the toes to boast at the wall.')
  const forbid = d.word(42, 'window is barred', 'Point back down the line of the window. Lose the smile when the notes stop.')
  const still = d.cue(43, 'The second peep. The playing hands are suspended above their last notes.')
  const stop = d.word(43, 'music had stopped', 'The last ivory up; the head bends.')
  const rest = d.word(43, 'head on the box', 'Let the temple come to rest on the upright. Do not play a sob.')
  const tears = d.word(43, 'two tears', 'Two bright drops on the lower lids. His eye follows one of them.')
  const wont = d.cue(44, 'Look hard away to the bolt, as if the thought came from there.')
  const defy = d.word(44, 'not I', 'A very decided shake to no one in particular.')
  const third = d.cue(45, 'Risk a third look. The face is in precisely the same place.')
  const again = d.word(45, 'another two', 'Put a fingertip under his own dry eye.')
  const fond = d.cue(46, 'It is incomprehensible that she can be so fond of Wendy.')
  const angry = d.word(46, 'angry', 'Flatten his palm on the jamb. She is being quite unreasonable.')
  const simple = d.cue(47, 'He will explain it to her once more, very slowly.')
  const also = d.word(47, 'I’m fond of her too', 'The same place on the breastbone; no triumph this time.')
  const both = d.word(47, 'both', 'Weigh the two claims in empty palms.')
  const unhappy = d.cue(48, 'Nothing has changed on the other side of the doorway.')
  const away = d.word(48, 'ceased to look', 'Turn his whole back on the instrument.')
  const skip = d.word(48, 'skipped about', 'Start the little dance again; it has lost its spring.')
  const face = d.word(48, 'funny faces', 'Pull a mouth for Tink, cross the eyes, fill the cheeks.')
  const doubt = d.word(48, 'stopped', 'Feet together. Nothing funny left.')
  const heart = d.word(48, 'inside him', 'Follow the sound back to its source.')
  const knock = d.word(48, 'knocking', 'Two small pushes out against his own hand.')
  const consent = d.cue(49, 'Yield without turning back to see if she has noticed.')
  const gulp = d.word(49, 'gulped', 'Swallow and close his hand on the thumb-rest.')
  const release = d.word(49, 'unbarred', 'Slide it back with the same hand that helped Tink.')
  const open = d.word(49, 'window', 'Give the left leaf its first inch and let the air take both.')
  const summon = d.word(49, 'Come on, Tink', 'He calls to her over one shoulder.')
  const sneer = d.word(49, 'frightful sneer', 'One last defensive curl of the mouth.')
  const none = d.word(49, 'silly mothers', 'Let the light go first.')
  const off = d.word(49, 'flew away', 'Tip forward through the open casements. The curtains rise behind him.')

  const family = children(d)
  const peter = d.actor('peterCaptain', -.51, -5.55)
  const tink = d.actor('tink', .5, -5.44)
  const mary = atPiano(d, n)
  sleeping(d, n)
  d.s.view(-.28, 1.62, -.14, -2.81, 1.41)
  focus(d, 'The unexpected visitors', false, p =>
    p < plan ? above(family.wendy) : p < change ? vec(0, 1.56, -4.49) :
      p > shut && p <= shutFast ? point(n.bar) : above(peter))
  focus(d, 'Home, Sweet Home', true, p =>
    p < tears || p >= off ? above(mary) : p >= gulp && p < summon ? point(n.bar) : above(peter))
  d.block(p => {
    const close = ease(p, shut, bolt), draw = ease(p, bolt, shutFast)
    const free = ease(p, release, open), wind = ease(p, open, summon)
    const tremor = .016 * peak(p, shutFast, shutFast + .03, door)
    n.window(1 - close + wind, draw * (1 - free) - tremor)
    n.curtains(0, .15 * (1 - close) - .27 * peak(p, shut, bolt, shutFast) +
      .74 * peak(p, open, summon, sneer) + .42 * peak(p, none, off, 50))
    family.wendy.visible = family.john.visible = family.michael.visible = p < plan
    arrive(family, .69 * (1 - d.u(p, no, plan)))
    peter.visible = tink.visible = p >= change
    const takeOff = ease(p, sneer, none)
    if (p < listen) {
      glide(d, peter, p, [change, -.34, 1.22, -6.78, .14, .91, -.28],
        [light, -.36, .98, -4.51, -.01, .4, .09], [listen, -.39, 0, -3.69, 2.74, 0, 0])
      peter.fly(1 - ease(p, light, listen), .21)
    } else if (p < sneer) {
      peter.route(p, [listen, -.39, -3.69, 2.74], [shut, -.34, -4.165, pi],
        [shutFast, -.34, -4.165, pi], [door, -.52, -3.66, .31],
        [shutOut, -.22, -4.15, 2.81], [me, .12, -3.62, 1.18],
        [escort, .26, -2.96, .15], [trick, .4, -2.48, -2.85],
        [dance, .42, -1.69, 1.23], [peep, 3.864, -.631, 1.26],
        [who, 3.79, -.872, 1.48], [pretty, 3.916, -.542, 1.28],
        [mine, 3.69, -.773, .95], [tune, 3.73, -.79, .59],
        [crow, 3.68, -.91, 2], [forbid, 3.75, -.934, 2.5],
        [still, 3.895, -.604, 1.29], [tears, 3.96, -.436, 1.27],
        [wont, 3.788, -.941, 2.44], [defy, 3.746, -.931, 2.67],
        [third, 3.95, -.471, 1.31], [fond, 3.89, -.584, 1.3],
        [angry, 3.97, -.593, 1.39], [also, 3.89, -.46, 1.27],
        [unhappy, 3.75, -.31, 1.37], [away, 3.26, -.133, -half],
        [skip, 1.44, .284, -.86], [face, .49, -.841, -2.69],
        [doubt, .42, -1.67, 2.69], [knock, .4, -1.68, -2.96],
        [consent, .11, -2.5, -2.95], [gulp, -.327, -4.154, pi],
        [open, -.327, -4.154, pi], [summon, -.46, -3.911, -1.54], [sneer, -.41, -3.69, -2.64])
    } else {
      glide(d, peter, p, [sneer, -.41, 0, -3.69, -2.64, 0, 0],
        [none, -.26, .983, -3.98, 3, .31, -.21],
        [off, .1, 1.23, -5.22, 3.08, .81, .29], [50, 1.08, 2.26, -10.4, 2.77, .99, .37])
      peter.fly(takeOff, .41)
    }
    const latch = hold(p, listen, quick, bolt, shutFast)
    const boltHand = ease(p, bolt - .022, bolt + .016)
    if (p <= quick) {
      const fastener = point(n.latch, 0, -.128, .041)
      glide(d, tink, p, [change, -.05, 1.88, -6.47, .12, .47, .36],
        [light, .038, 1.68, -4.721, 1, .4, 0],
        [quick, fastener.x, fastener.y, fastener.z, pi + n.right.rotation.y, 0, 0])
    } else if (p < shutFast) {
      const mark = point(n.latch, 0, -.128, .041).lerp(point(n.bar, -.047, -.129, .029), boltHand)
      tink.place(mark.x, mark.z, turn(pi + n.right.rotation.y, 2.06, boltHand), mark.y)
    } else {
      glide(d, tink, p, [shutFast, -.107, .951, -4.451, 2.06, 0, 0],
        [door, .34, 1.59, -3.29, -.76, .21, -.29], [me, .56, 1.31, -3.29, -1.81, 0, 0],
        [thought, .61, 1.52, -3.04, -.53, .84, -.17], [escort, .19, 1.32, 5.02, -.12, .31, -.51],
        [trick, -.16, 1.46, 4.84, pi, 0, 0], [dance, 1.24, 1.48, -.19, 2.49, .83, .19],
        [peep, 3.93, 1.54, -.25, 1.08, .21, -.33], [who, 3.62, 1.19, -.36, 2.72, 0, -.08],
        [pretty, 4.07, 1.43, -.31, 1.2, .25, -.01], [mine, 3.936, 1.47, -.359, -2.65, .07, .19],
        [blanks, 3.55, 1.42, -.21, 2.96, .31, .18], [forbid, 3.427, 1.27, -.68, 2.49, 0, .11],
        [rest, 4.05, 1.71, -.411, 1.16, .06, .11], [again, 3.721, 1.35, -.191, 2.57, 0, .02],
        [unhappy, 4.02, 1.62, .51, -.72, .41, -.13], [skip, .65, 1.26, -.18, 1.53, .23, -.46],
        [face, .01, 1.32, -1.41, .22, -.08, -.02], [doubt, .89, 1.26, -2.43, -.62, .04, .11],
        [gulp, -.769, 1.52, -3.72, 2.11, .37, .12], [summon, -.881, 1.44, -4.079, .91, .09, .39],
        [none, .446, 1.94, -4.985, 2.44, .52, .31], [50, 1.83, 3.28, -12, 2.5, .95, -.39])
    }
    tink.fly(1 - .81 * latch, .57)
    tink.mood.glow = .73 + .77 * peak(p, shut, bolt, door) - .46 * hold(p, stop, rest, doubt, consent)
    tink.watch(peter, 1 - latch)
    const delight = sustain(d, p, shut, shutFast, crow, still)
    const spin = ramp(p, dance, peep), hop = ramp(p, skip, doubt)
    const mock = peak(p, skip, face, doubt)
    const wounded = sustain(d, p, still, tears, consent, gulp)
    peter.pose('dance', .87 * peak(p, proud, dance, peep) + .41 * mock)
    peter.pivot.rotation.y += 4 * pi * spin
    peter.pivot.position.y += .113 * Math.sin(2 * pi * hop) ** 2
    peter.mood.smile = .09 + .51 * delight + .26 * peak(p, call, crow, forbid) + .47 * mock
    peter.mood.tilt = .12 * peak(p, door, shutOut, me) + .23 * peak(p, dance, peep, who)
      - .19 * peak(p, tune, home, call) + .158 * peak(p, still, rest, wont) - .165 * peak(p, defy, third, fond)
    peter.mood.brow = .47 * peak(p, still, stop, rest) - .74 * peak(p, fond, angry, simple) + .78 * mock
    peter.mood.grief = .41 * wounded * (1 - .87 * mock) + .23 * peak(p, heart, knock, gulp)
    peter.mood.lean = -.19 * peak(p, dance, peep, who) + .12 * peak(p, third, again, fond)
    peter.mood.lids = .53 * peak(p, dance, peep, who) + peak(p, consent, gulp, release)
    peter.mood.round = .71 * mock
    peter.mood.jaw = .321 * mock
    peter.mood.flush = .21 * delight + .42 * peak(p, fond, angry, simple)
    peter.mood.nod = -.19 * peak(p, pretty, brag, blanks) - .079 * peak(p, consent, gulp, release)
    peter.mood.shake = .23 * Math.sin(2 * pi * ramp(p, wont, third)) * peak(p, wont, defy, third)
    peter.watch(tink, sustain(d, p, change, light, quick, shut) + peak(p, home, call, crow) +
      peak(p, skip, face, doubt) + peak(p, open, summon, none))
    peter.watch(n.bar, hold(p, quick, shut, shutFast, door) + peak(p, tears, wont, third) + hold(p, knock, consent, open, summon))
    peter.watch(n.knob, peak(p, shutFast, door, shutOut))
    peter.watch(mary, peak(p, dance, peep, who) + peak(p, who, pretty, mine) +
      sustain(d, p, forbid, still, tears, wont) + sustain(d, p, defy, third, unhappy, away))
    peter.watch(vec(3.91, 1.91, -.32), peak(p, pretty, mine, thimble))
    peter.watch(vec(-.22, 1.42, -5.5), peak(p, door, shutOut, me))
  })
  d.contact((p, t) => {
    const small = hold(p, listen, quick, bolt, shutFast)
    const onBar = ease(p, bolt - .022, bolt + .016)
    const metal = point(n.latch).lerp(point(n.bar, -.019, 0, 0), onBar)
    tink.hand('right', metal, small, .83)
    tink.hand('left', metal.add(vec(0, .014, .003)), small, .79)
    peter.hand('right', peter.at('lips', 0, -.005, .026), peak(p, light, listen, quick), .74, .02)
    peter.hand('right', point(n.bar), hold(p, shut, bolt, shutFast + .03, door) +
      hold(p, consent, gulp, open, open + .012), .89, .73)
    peter.hand('left', peter.local(.137, 1.36, .52), peak(p, shutFast, door, shutOut), .67, .02)
    touch(peter, 'R', vec(-.137, 1.178, -4.58), peak(p, door, shutOut, me))
    const knockAt = d.phase(knock)
    const pulse = peak(t, knockAt - .42, knockAt - .26, knockAt - .08) + peak(t, knockAt, knockAt + .12, knockAt + .34)
    peter.hand('right', peter.at('chest', -.043, .13, .136 + .037 * pulse),
      peak(p, shutOut, me, thought) + peak(p, simple, also, both) + hold(p, doubt, heart, knock, consent), .48)
    const jamb = peak(p, dance, peep, mine) + hold(p, forbid, still, tears, wont) + hold(p, defy, third, angry, simple)
    peter.hand('right', vec(4.168, 1.034, -.725), jamb, .38, .17)
    peter.hand('left', peter.local(.185, 1.67, .29), peak(p, pretty, mine, thimble), .138, .082, vec(0, -1, 0))
    touch(peter, 'L', peter.at('lips', mix(.032, -.025, d.u(p, mine, brag)), 0, .008), peak(p, mine, thimble, brag))
    const tap = Math.cos(5.9 * (t - d.phase(tune)))
    peter.hand('left', peter.local(.271, 1.12 + .057 * tap, .18), peak(p, tune, home, crow), .57, .04)
    peter.hand('right', peter.local(-.15, 1.53, .492), peak(p, crow, forbid, still), .76, .012)
    touch(peter, 'L', peter.at('eyeL', .017, -.027, .018), peak(p, third, again, fond))
    for (const k of [-1, 1]) {
      const hand = k > 0 ? 'left' : 'right'
      peter.hand(hand, peter.local(.381 * k, 1.145 - .126 * k, .29), peak(p, also, both, unhappy), .21, .11, vec(0, 1, 0))
      touch(peter, k > 0 ? 'L' : 'R', peter.at('lips', k * .036, .013, .007), peak(p, skip, face, doubt))
      const eye = peter.part(k > 0 ? 'eyeL' : 'eyeR')
      eye.rotateY(-k * .26 * peak(p, skip, face, doubt))
    }
  })
}
