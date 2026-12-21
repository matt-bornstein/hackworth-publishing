import { ease, hold, mix, peak, vec } from '../direction'
import { breast } from './bed'
import { bindles } from './bindles'
import { boys, glance, ledge, mark, onCouch, up, type Boy, type Company, type Mark } from './company'
import { leaving } from './medicine'

export const part: Record<Boy | 'wendy' | 'peter', Mark> = {
  ...leaving, wendy: [2.147, .752, 1.844], peter: [2.773, .574, -1.297],
  tootles: [-.398, -.283, 1.262], curly: [-1.799, 2.079, 1.978],
  john: [1.634, 1.997, 2.435], michael: [1.174, 1.658, 2.321],
}
export const clasp = () => vec(2.464, .771, .648)

export function parting(c: Company) {
  const { d, wendy: w, peter, john, michael: m, tink, nibs, slightly, tootles: t, twin1, twin2, curly } = c
  d.s.view(2.966, 3.191, 2.233, .528, 1.017)
  d.guide(w)
  mark(d, 'Good-bye, Wendy', true, p => {
    const touch = hold(p, 119.25, 119.604, 121.265, 121.793)
    return w.at('head', 0, .279, 0).lerp(peter.grip('right').add(vec(0, .133, 0)), touch)
  })
  const tell = d.cue(d.start, 'Wendy makes herself face the laden boys.')
  const news = d.cue(115, 'Two sad words and a name. Indicate Peter without looking round.')
  const blank = d.cue(116, 'An arrested step. Eight faces, quite blank, turn to the captain.')
  const sticks = d.word(116, 'sticks over', 'The twins shift their poles, knocking the heels of the sticks.')
  const bundles = d.word(116, 'a bundle', 'Slightly looks at his own, as if it might have to come off.')
  const doubt = d.word(116, 'first thought', 'Tootles ventures a pace forward. Nobody follows.')
  const mind = d.word(116, 'changed his mind', 'Michael catches John’s hand.')
  const proud = d.cue(117, 'Peter draws himself up. How little they know him!')
  const find = d.word(117, 'find your mothers', 'Single out Tootles for the first half of the observation.')
  const hope = d.word(117, 'I hope', 'An exceedingly polite little bow to the rest.')
  const cold = d.cue(118, 'Let the dreadful inference sink in. Hands creep back along the poles.')
  const uneasy = d.word(118, 'uncomfortable', 'Nibs tries to laugh. His face quite fails him.')
  const doubtful = d.word(118, 'doubtful', 'John looks down at the little hand in his.')
  const noodles = d.word(118, 'noodles', 'Curly rubs the top of his head; the twins consult one another.')
  const now = d.cue(119, 'An abrupt note of business. Everyone faces him again.')
  const fuss = d.word(119, 'no fuss', 'Wave away any possible scene.')
  const blubber = d.word(119, 'no blubbering', 'Catch Nibs before he wipes the other eye.')
  const goodbye = d.word(119, 'good-bye', 'Bow to Wendy alone.')
  const offer = d.word(119, 'held out', 'Swing out the right forearm as if this were quite easy.')
  const hand = d.word(119, 'hand cheerily', 'Open the hand and leave it between them.')
  const important = d.word(119, 'important', 'Make a point of looking somewhere else.')
  const must = d.cue(120, 'She looks at his hand and comes forward the last inch.')
  const take = d.word(120, 'take his hand', 'Set the bases of the thumbs together; both sets of fingers close.')
  const quiet = d.word(120, 'no indication', 'Two strokes. He would be quite content to end it there.')
  const thimble = d.word(120, 'thimble', 'She glances down at the brass acorn. No other offer comes.')
  const remember = d.cue(121, 'Hold on for one more question.')
  const flannels = d.word(121, 'flannels', 'Check the edge of his sleeve with the free hand.')
  const linger = d.word(121, 'lingering', 'His hand slips from hers a finger at a time.')
  const particular = d.word(121, 'particular', 'The habit of looking him over from head to toe.')
  const yes = d.cue(122, 'A first dutiful nod, just to get past it.')
  const and = d.cue(123, 'One more thing. The dose on the shelf.')
  const promise = d.word(123, 'medicine', 'The gesture is towards the cup. Her eyes stay on Peter.')
  const again = d.cue(124, 'A longer second nod, eyes straying towards the ledge.')

  d.block(p => {
    const greet = hold(p, now, offer, quiet, thimble)
    const lingerOn = hold(p, take, quiet, flannels, particular)
    peter.route(p, [tell, ...leaving.peter], [blank, 2.773, .574, -1.557],
      [hope, 2.773, .574, -1.527], [noodles, 2.773, .574, -1.064], [goodbye, ...part.peter])
    w.route(p, [tell, ...leaving.wendy], [news, 1.526, .691, -1.528],
      [doubt, 1.526, .691, -1.528], [proud, 1.726, .563, -2.891],
      [find, 1.739, .563, 1.513], [cold, 1.781, .761, 1.541],
      [goodbye, 1.998, .872, 1.961], [hand, 2.096, .794, 1.857], [take, ...part.wendy])
    peter.mood.smile = -.037 + .113 * peak(p, proud, hope, cold) + .693 * greet - .117 * lingerOn
    peter.mood.lids = .31 * peak(p, news, blank, sticks) + .18 * peak(p, proud, find, hope)
      + .33 * peak(p, remember, flannels, linger)
    peter.mood.grief = .14 * (1 - greet) + .191 * peak(p, linger, particular, yes)
    peter.mood.brow = -.318 * peak(p, proud, find, cold) + .374 * peak(p, goodbye, hand, important)
      - .27 * peak(p, and, promise, again)
    peter.mood.bend = -.124 * peak(p, mind, proud, hope) + .213 * peak(p, find, hope, cold)
      + .146 * peak(p, blubber, goodbye, offer) - .114 * peak(p, flannels, linger, particular)
    peter.mood.tilt = -.104 * peak(p, sticks, bundles, doubt) + .123 * peak(p, important, must, take)
    peter.mood.nod = -.131 * peak(p, cold, doubtful, now) + .142 * peak(p, particular, yes + .19, and)
      + .224 * peak(p, promise, again + .44, 125)
    peter.mood.twist = -.276 * peak(p, sticks, doubt, proud) + .28 * peak(p, hand, important, take)
    peter.mood.flush = .326 * peak(p, offer, take, remember)
    glance(d, p, peter, w, [news, john], [sticks, twin2], [doubt, t], [hope, slightly],
      [doubtful, m], [now, nibs], [goodbye, w], [important, vec(4.21, 1.079, 1.15)],
      [take, w], [flannels, clasp()], [particular, w], [again, ledge()])
    w.mood.nod = .154 * peak(p, tell, news, blank) + .12 * peak(p, hand, must, take)
      + .088 * peak(p, flannels, linger, particular)
    w.mood.tilt = .173 * peak(p, proud, find, cold) - .136 * peak(p, take, thimble, remember)
      + .186 * peak(p, yes, promise, again)
    w.mood.grief = .272 + .41 * peak(p, tell, news, sticks) + .24 * peak(p, quiet, thimble, remember)
    w.mood.brow = .441 * peak(p, blank, doubt, proud) - .37 * peak(p, find, hope, doubtful)
      + .36 * peak(p, thimble, remember, linger) + .421 * peak(p, yes, promise, again)
    w.mood.bend = .179 * peak(p, mind, proud, find) - .095 * peak(p, cold, uneasy, now)
      + .121 * lingerOn + .147 * peak(p, linger, particular, yes)
    w.mood.tears = .39 + .184 * greet
    w.mood.smile = .014 + .37 * peak(p, hand, take, quiet)
    glance(d, p, w, peter, [news, t], [blank, nibs], [doubt, t], [mind, m], [find, peter],
      [hand, clasp()], [quiet, peter], [thimble, vec(2.24, .88, .74)], [remember, peter],
      [particular, vec(2.756, .12, .578)], [yes, peter])

    const exchange = [twin1, twin2, twin1, m, nibs, t, john, john]
    for (const [i, name] of boys.entries()) {
      const a = c[name], [x, z, yaw] = leaving[name]
      const look = Math.atan2(peter.x - x, peter.z - z)
      const step = name === 'tootles' ? doubt : name === 'curly' ? noodles : mind
      const shoulder: Mark = name === 'twin1' ? [-1.278, 1.174, 1.804] :
        name === 'twin2' ? [-1.291, .505, 1.225] : [x, z, look]
      a.route(p, [tell, x, z, yaw], [news, x, z, yaw], [sticks, ...shoulder], [step, ...shoulder],
        [step + .29, ...part[name]])
      const lost = ease(p, news, blank)
      const unsure = hold(p, cold, uneasy + .02 * i, noodles, now)
      a.mood.smile = .241 * (1 - lost) - .11 * unsure
      a.mood.jaw = (.281 + .019 * i) * hold(p, news, blank, bundles, mind)
      a.mood.brow = .58 * peak(p, news, blank, sticks) + .31 * peak(p, doubt, mind, proud)
      a.mood.lids = .206 * unsure
      a.mood.bend = -.102 * peak(p, news, blank, sticks) + (.069 + .017 * i) * unsure
      a.mood.grief = (.18 + .251 * unsure) * lost
      a.mood.tilt = (.157 - .04 * i) * unsure
      a.mood.swing = .66 * peak(p, blank, sticks, bundles) - .47 * peak(p, cold, uneasy, doubtful)
      const baggage = a === slightly ? a.local(-.301, 1.289, -.357) : exchange[i]
      glance(d, p, a, w, [blank + i * .004, peter], [bundles, baggage], [doubt, peter],
        [doubtful, exchange[i]], [now, peter], [hand, clasp()], [linger, w], [promise, ledge()])
    }
    curly.mood.lean = .16 * peak(p, doubtful, noodles, now)
    t.mood.nod = -.137 * peak(p, bundles, doubt, mind)
    nibs.mood.smile += .39 * peak(p, cold, uneasy, doubtful)
    nibs.mood.tears = .68 * peak(p, doubtful, blubber, hand)
    slightly.mood.twist = .422 * peak(p, sticks, bundles, doubt)
    twin1.mood.twist = .23 * peak(p, blank, sticks, bundles)
    twin2.mood.twist = -.293 * peak(p, blank, sticks, bundles)
    m.mood.brow += .218 * peak(p, cold, doubtful, noodles)
    john.mood.nod = .206 * peak(p, uneasy, doubtful, noodles)
    onCouch(tink, 1)
    tink.watch(w)
    tink.mood.glow = .54 + .24 * greet
    tink.mood.brow = -.43 * lingerOn
  })

  d.contact(p => {
    w.hand('right', w.local(-.468, 1.248, -.053), peak(p, tell, news, blank), .126)
    t.hand('left', t.local(.311, 1.113, .36), peak(p, bundles, doubt, mind), .14, .12, up())
    const pair = hold(p, doubt, mind + .113, doubtful, noodles)
    const tug = m.hand('right', vec(1.391, .642, 1.826), pair, .623)
    john.hand('left', tug.add(vec(.02, .016, .004)), pair, .751)
    curly.hand('right', curly.at('head', -.117, .196, .049), peak(p, doubtful, noodles, now), .314)
    nibs.hand('left', nibs.at('eyeL', .011, -.031, .028), peak(p, now, fuss, blubber), .527)
    peter.hand('left', peter.local(.143, 1.216, .48), peak(p, now, fuss, goodbye), .087)
    peter.hand('right', peter.local(-.237, 1.176, .33), peak(p, fuss, blubber, goodbye), .096)
    // Right hand to right hand. The palms have opposite normals; the
    // four fingers of each hand close round the back of the OTHER hand.
    const offered = hold(p, goodbye, offer, flannels, linger)
    const joined = hold(p, must, take, flannels, linger)
    const fingers = hold(p, take - .056, take + .019, flannels, linger)
    const pump = .042 * peak(p, take, take + .047, take + .109)
      - .061 * peak(p, take + .047, take + .116, take + .192)
      + .026 * peak(p, take + .129, take + .218, quiet)
    const lock = clasp()
    lock.y += pump - .053 * ease(p, quiet, remember)
    lock.x += .03 * peak(p, hand, important, must)
    const axis = vec(.962, .021, -.273), across = vec(.273, 0, .962)
    const gift = peter.hand('right', lock, offered, mix(.167, .681, fingers), mix(.12, .5, fingers),
      across, axis.clone().negate())
    w.hand('right', gift.addScaledVector(across, .012).addScaledVector(axis, -.008),
      joined, mix(.12, .648, fingers), mix(.081, .493, fingers), across.clone().negate(), axis)
    w.hand('left', breast(w), peak(p, quiet, thimble, remember), .44)
    w.hand('left', peter.at('elbowR').lerp(peter.at('handR'), .683),
      peak(p, remember, flannels, linger), .26)
    w.hand('left', w.local(.438, 1.259, .389), peak(p, and, promise, again), .74, .018)
  })
  bindles(c)
}
