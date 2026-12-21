import { ease, hold, peak, point, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import { asleep, focus, half, pi, reach, seat, type Nursery } from '../firsts/room'
import { prop } from '../props'
import { knuckles } from './banished'
import { edge, outstretched, sitUp } from './bed'
import { dish } from './draught'
import { down, gaze, rotation, up } from './family'
import { lead, staple } from './lead'
import { heavens, smoke, wicks } from './light'

export function danger(d: Direction, n: Nursery) {
  const m = d.actor('maryEvening', 3.445, 1.095, half)
  const g = d.actor('georgeEvening', -2, 8.05, pi, 'sitWeep')
  const w = d.actor('wendy', -2.56, -1.18), j = d.actor('john', 2.61, 2.1)
  const child = d.actor('michael', -2.79, .72)
  const nana = animal(d.s, 'nana'), collar = nana.root.getObjectByName('collar')!
  const chain = lead(d.s), { post } = staple(d.s)
  const taper = prop(d.s, 'candle'), wick = taper.getObjectByName('flame')!
  taper.name = 'One taper for three glasses'
  const bowl = dish(d.s)
  bowl.root.rotation.y = -half
  bowl.fill(.657, 0)
  const tuck = edge(n.wendy)
  const start = d.cue(d.start, 'One light in Mary’s hand. The other three are dark. Let John sink to the pillow.')
  const john = d.word(94, 'Mrs. Darling', 'Touch the wick in the blue bed’s glass, and clear the rim before turning.')
  const silence = d.word(94, 'unwonted silence', 'Cross in silence. Light Michael’s from the very same taper.')
  const burn = d.word(94, 'night-lights', 'Light Wendy’s last. Shelter the flame with the left hand.')
  const bark = d.word(94, 'Nana barking', 'The first bark from the yard. Blow out the taper and put it by the jug.')
  const whimper = d.word(94, 'John whimpered', 'John struggles up on one elbow, the other hand held over his ear.')
  const tied = d.word(94, 'chaining her', 'The father on the landing looks up at the sound below the window.')
  const wiser = d.word(94, 'Wendy was wiser', 'Wendy lifts a finger for silence. Wait for the second bark.')
  const unhappy = d.cue(95, 'Not unhappiness. Look away from John and identify the source.')
  const danger = d.word(95, 'smells danger', 'At the lower, more urgent note Wendy turns sharply to her mother.')
  const recoil = d.cue(96, 'The word arrests all three of them; Mary gathers her skirts.')
  const sure = d.cue(97, 'She stoops to check the child’s face in the pool of light.')
  const yes = d.cue(98, 'Wendy hardly needs a nod. The other hand finds the edge of the sheet.')
  const tremble = d.cue(99, 'Mary shivers before she lets go of the quilt.')
  const window = d.word(99, 'went to the window', 'Turn into the recess and reach between the two casements.')
  const latch = d.word(99, 'securely fastened', 'A short test of the fastening. The catch resists; the casement stays put.')
  const look = d.word(99, 'looked out', 'Shade her eyes, looking below the stars for a cause of the alarm.')
  const sky = d.word(99, 'peppered with stars', 'Stars draw close to the upper panes while both boys begin to doze.')
  const wink = d.word(99, 'winked', 'Two blink in succession. She is looking in the wrong place.')
  const heart = d.word(99, 'clutched at her heart', 'The hand that tested the latch comes down hard on her breast.')
  const party = d.word(99, 'going to a party', 'She seems to hear herself speaking; turn back to the children.')
  const harm = d.cue(100, 'It is Michael who asks. Hold his head just free of the pillow.')
  const precious = d.cue(101, 'Answer him from John’s bedside, with a small shake of the head.')
  const leaves = d.word(101, 'eyes a mother', 'Indicate the three points of light in turn. Smooth John’s hair.')
  const song = d.cue(102, 'Cross to Wendy, then round the footboard to Michael. Keep the little tune going.')
  const sing = d.word(102, 'singing enchantments', 'Wendy lets go of the hem and relaxes under the hand.')
  const reachUp = d.word(102, 'flung his arms', 'Catch Mary on both sides of the neck as she comes down to him.')
  const glad = d.word(102, 'glad of you', 'A squeeze so unexpected that Mary almost laughs.')
  const last = d.word(102, 'last words', 'Keep her cheek at his temple well after the last word.')
  const end = d.word(102, 'long time', 'Lower Michael to the pillow without waking him again.')
  d.s.view(.12, 4.718, 2.05, 1.149, 1.04)
  focus(d, 'The night-lights', false, p => p < bark ? point(wick, 0, .069, 0) : w.at('head', 0, .29, 0))
  focus(d, 'Mrs. Darling', true, () => m.at('head', 0, .263, 0))
  heavens(d, sky, wink, heart)
  smoke(d, bark + .034, wick, .73)
  n.gas(0)
  n.fire(.32)
  const waking = (p: number) => hold(p, bark, whimper, yes, look)
  const listening = (p: number) => hold(p, whimper, wiser, song, sing + .043)
  const hug = (p: number) => hold(p, reachUp - .07, reachUp + .064, last + .086, end)
  d.block((p, t) => {
    const sound = peak(p, bark - .034, bark, bark + .05) + peak(p, bark + .064, bark + .096, whimper) +
      peak(p, danger - .12, danger, danger + .037) + peak(p, danger + .047, danger + .084, recoil)
    nana.root.position.set(-.803, -8.404, -7.271)
    nana.root.rotation.y = .171
    nana.sample({ phase: t, pitch: -.327 - .153 * sound, turn: -.27 * sound, bite: .96 * sound,
      tail: .031, shake: .13 * sound })
    chain.sample(point(collar), point(post, -.092, .672), 0, .046 * sound * Math.sin(t * 6))
    n.nights(ease(p, burn, burn + .015), ease(p, john, john + .017), ease(p, silence, silence + .017))
    n.window(0, 0, 1 - .054 * peak(p, latch - .014, latch, latch + .019))
    d.s.exposure = 1 + .074 * ease(p, john, burn) - .11 * ease(p, look, heart)
    const near = hold(p, yes, tremble, tremble + .023, window)
    const embrace = hug(p)
    const quiver = peak(p, tremble, tremble + .036, window + .011)
    const fear = peak(p, wink, heart + .049, harm)
    const lower = hold(p, 102.269, reachUp, last + .152, end)
    m.route(p, [start, 3.445, 1.095, 1.178], [john + .019, 3.445, 1.095, 1.178],
      [94.151, 1.674, .13, -1.96], [94.214, -1.554, -.201, -1.577],
      [silence - .009, -3.452, -.218, -half], [silence + .015, -3.452, -.218, -half],
      [94.322, -1.819, -.477, 2.28], [94.351, -1.832, -1.915, -2.472],
      [burn - .009, -3.445, -2.135, -half], [burn + .021, -3.445, -2.135, -half],
      [bark, -3.151, -2.388, pi], [whimper, -3.081, -2.616, pi],
      [tied, -3.136, -1.867, .24], [yes, -3.17, -1.883, -.02],
      [tremble, -3.17, -1.883, -.02], [window, -1.641, -2.594, 2.01],
      [99.094, -.439, -3.335, 2.625], [99.122, -.18, -4.031, pi],
      [look, -.18, -4.031, pi], [sky, .016, -4.278, pi],
      [heart, .016, -4.278, pi], [party, .243, -3.819, .345],
      [harm, 1.073, -2.421, .334], [100.34, 1.449, -.221, .452],
      [100.692, 3.303, 1.163, .121], [leaves, 3.303, 1.163, .121],
      [101.685, 1.683, .381, -2.017], [101.912, -1.79, -.204, -half],
      [song, -2.512, -.393, -1.755], [sing, -3.181, -.449, -2.994],
      [102.204, -1.799, -.318, 1.43], [102.265, -1.751, 1.268, -.701],
      [102.331, -3.263, 1.528, pi], [reachUp + .036, -3.277, 1.421, pi],
      [last, -3.277, 1.421, pi], [end, -3.279, 1.452, pi])
    m.pose('kneel', lower)
    m.mood.bend = .203 * near + .27 * peak(p, window, latch, look) + .13 * fear +
      .284 * peak(p, precious, leaves, 101.537) + .307 * peak(p, song, sing, 102.213) + .156 * embrace
    m.mood.shake = .039 * quiver * Math.sin(27.14 * t) + .091 * peak(p, precious, 101.17, leaves) * Math.sin(8.4 * t)
    m.mood.lean = .053 * quiver * Math.cos(19.2 * t) - .096 * fear - .094 * embrace
    m.mood.tilt = .149 * near - .251 * embrace
    m.mood.brow = .463 * peak(p, bark, recoil, window) + .768 * fear + .32 * peak(p, reachUp, glad, last)
    m.mood.smile = .076 - .38 * fear + .511 * peak(p, harm, precious, song) + .569 * embrace
    m.mood.grief = .24 * peak(p, danger, sure, tremble) + .529 * fear
    m.mood.tears = .53 * ease(p, heart, party)
    m.mood.lids = .534 * peak(p, wink, heart, party) + .83 * peak(p, glad, last, end)
    m.mood.round = .649 * peak(p, bark - .051, bark, whimper)
    m.mood.jaw = .133 * peak(p, bark - .034, bark, whimper) +
      .186 * hold(p, song, sing, reachUp, glad) * (.72 + .28 * Math.cos(4.38 * t))
    m.mood.pupil = 2.341 + .46 * ease(p, burn, bark) + .34 * peak(p, latch, wink, harm)
    gaze(d, p, m, wicks.john, [94.158, wicks.michael], [94.347, wicks.wendy],
      [bark, n.latch], [whimper, j], [wiser, w], [window, n.latch], [look, vec(-.682, -7.01, -7.271)],
      [heart, vec(0, 1.62, -7.81)], [party, child], [precious, j], [101.562, w], [102.231, child])
    g.visible = p < 101.81
    g.place(-2, 8.05, pi, seat(g, .45))
    g.mood.grief = .85
    g.mood.lids = 1 - .69 * peak(p, bark, tied, wiser)
    g.mood.tears = .872
    g.watch(n.knob, peak(p, bark, tied, wiser))
    const a = waking(p), b = listening(p)
    sitUp(j, 'john', .539 * a + .43 * (1 - ease(p, start, john)))
    j.mood.grief = .82 * a
    j.mood.tears = .61 * (1 - ease(p, wiser, look))
    j.mood.lids = .833 * (1 - a) + .167 * ease(p, 100, 102)
    j.mood.tilt = .092 * a
    j.watch(w, a)
    n.john.tuck(1 - .369 * a)
    sitUp(w, 'wendy', b)
    w.mood.lids = 1 - ease(p, bark, tied) + ease(p, song, sing)
    w.mood.brow = .451 * peak(p, wiser, unhappy, danger) - .41 * peak(p, unhappy, danger, recoil)
    w.mood.nod = .146 * peak(p, yes, yes + .274, tremble)
    w.mood.tilt = -.18 * peak(p, whimper, wiser, unhappy)
    w.watch(j, hold(p, bark, tied, unhappy, danger))
    w.watch(m, hold(p, unhappy, danger, song, sing))
    n.wendy.tuck(1 - .61 * b)
    const question = .22 * hold(p, party, 100.318, precious, leaves)
    if (embrace + question) sitUp(child, 'michael', embrace + question, .062 * embrace, .307 * embrace, -1.417 * embrace)
    else asleep(child, 'michael', .61 + .39 * ease(p, last, end))
    child.mood.bend = .143 * embrace
    child.mood.lids = .74 - .44 * question - .68 * embrace + .26 * ease(p, last, end)
    child.mood.smile = .669 * peak(p, reachUp, glad, end)
    child.mood.tilt = -.227 * embrace
    child.watch(m, .294 * question + embrace)
    n.michael.tuck(1 - .721 * embrace)
  })
  d.contact((p, t) => {
    const shelter = hold(p, burn - .022, burn, burn + .033, bark)
    const light = hold(p, start, john - .01, john + .014, john + .047) +
      hold(p, 94.231, silence - .005, silence + .007, silence + .028) + hold(p, 94.371, burn, burn + .018, 94.456)
    const at = p < 94.152 ? wicks.john : p < 94.34 ? wicks.michael : wicks.wendy
    const flame = at.clone().add(vec(.005, -.007, 0))
    const q = rotation(2.83, m.yaw)
    const here = flame.sub(vec(0, .128, 0).applyQuaternion(q))
    const snuff = m.at('lips', -.052, -.147, .197)
    const rest = vec(-2.98, 1.132, -3.128)
    const bring = m.local(-.127, 1.201, .291)
    const carry = reach(p, [burn + .021, bring], [bark, snuff], [bark + .035, snuff], [whimper, rest])
    const grip = m.hand('right', carry.lerp(here, light), 1 - ease(p, whimper, tied), .77)
    taper.position.copy(p < whimper ? grip : rest)
    taper.quaternion.identity().slerp(q, light)
    taper.userData.burn(t, 1 - ease(p, bark, bark + .034), .83 * peak(p, bark - .01, bark, bark + .034))
    m.hand('left', here.clone().add(vec(.031, .001, -.125)), shelter, .171, .07)
    m.hand('left', w.at('armR', .041, -.063, .039), hold(p, sure, yes, tremble, window), .19)
    m.hand('right', point(n.latch), hold(p, 99.084, latch - .009, latch + .016, look + .023), .799)
    m.hand('left', m.at('eyeL', .02, .069, .086), hold(p, look, sky, wink, heart), .091, .014, down())
    m.hand('right', m.at('chest', .037, .137, .176), hold(p, wink, heart, party, harm), .21)
    m.hand('left', j.at('head', -.06, .056, .053), peak(p, precious, leaves, 101.533), .15, .12, down())
    m.hand('right', w.at('head', .074, .053, .036), peak(p, song, sing, 102.219), .187)
    knuckles(g, 1 - .713 * peak(p, bark, tied, wiser))
    outstretched(j, -half, ease(waking(p) + 1 - ease(p, start, john), 0, .18))
    j.hand('left', j.at('head', .143, .077, .04), waking(p), .16)
    tuck(w, hold(p, sure, yes, song, sing))
    outstretched(w, half, ease(listening(p), 0, .18))
    w.hand('right', w.at('lips', -.028, -.031, .045), peak(p, whimper, wiser, unhappy), .83, .019)
    outstretched(child, half, hold(p, party, 100.321, precious, leaves) + ease(hug(p), 0, .18))
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left'
      m.hand(side, child.at('arm' + (k > 0 ? 'R' : 'L'), -.02 * k, -.044, -.054), hug(p), .38, .23)
      child.hand(side, m.at('neck', -.085 * k, -.056, .027), hug(p), .39, .31, up())
    }
  })
}
