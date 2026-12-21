import { ease, hold, peak, point, vec } from '../direction'
import { breast } from './bed'
import { glance, half, lost, mark, seat, up, type Boy, type Company, type Mark } from './company'
import { circle } from './groan'

export const waiting: Record<Boy | 'wendy', Mark> = {
  wendy: [.593, .608, 2.48], john: [1.039, .938, -1.927], michael: [.166, .962, 2.59],
  curly: [-1.266, .356, 1.46], twin1: [-.781, -.253, 1.024], twin2: [-.155, -.804, .464],
  tootles: [.93, -1.012, -.245], nibs: [1.804, -.718, -.64], slightly: [2.421, -.014, -1.28],
}
export const latch = (c: Company) => point(c.d.s.live.getObjectByName('Peter · sliding oak bar')!, .128, .91, .111)

export function arrangements(c: Company) {
  const { d, set, wendy: w, peter, michael: m, john, nibs, tootles, twin1, twin2, slightly, curly } = c
  d.s.view(3.58, 2.392, 1.046, -.253, .978)
  d.guide(w)
  mark(d, 'Peter Pan', true, () => peter.at('head', 0, .25, 0))
  const sure = d.cue(d.start, 'Back in the room. Wendy asks the boy on the stool to take it back.')
  const verdict = d.cue(64, 'One short downward stroke of Peter’s chin.')
  const truth = d.cue(65, 'The two brothers exchange a look of horrified intelligence.')
  const toads = d.word(65, 'toads', 'John thrusts a sleeve across his mouth.')
  const caution = d.cue(66, 'Michael comes close to Wendy but looks to his brother first.')
  const yieldNow = d.word(66, 'give in', 'The two boys decide at the same instant.')
  const together = d.word(66, 'Wendy,', 'One plea, from either side of her.')
  const home = d.word(66, 'go home', 'John nearly follows the pointing hand to the tree.')
  const agree = d.cue(67, 'Wendy gets both brothers within reach.')
  const clutch = d.word(67, 'clutching', 'Gather them in by the sleeves. Both turn in to her.')
  const tonight = d.cue(68, 'Six different faces fall together.')
  const hearts = d.word(68, 'their hearts', 'The twins consider each other’s capacity for independence.')
  const without = d.word(68, 'without a mother', 'Nibs tries an indifferent shrug. Curly fails to copy him.')
  const atOnce = d.cue(69, 'Release both arms on the decision.')
  const thought = d.word(69, 'horrible thought', 'Wendy’s hands fly back to her own throat.')
  const mourning = d.word(69, 'half mourning', 'See an edge of black at a cuff. No spoken words.')
  const dread = d.cue(70, 'She looks away from her own sleeve, straight at Peter.')
  const sharp = d.word(70, 'rather sharply', 'On to the front foot before the question.')
  const request = d.word(70, 'Peter,', 'An abrupt sweep towards his door.')
  const cool = d.cue(71, 'An exaggeratedly civil inclination of Peter’s head.')
  const nuts = d.word(71, 'pass the nuts', 'He might be handing a small dish to the person on his left.')
  const neither = d.cue(72, 'Each waits a moment for the other to say something.')
  const part = d.word(72, 'parting', 'He gets up, on the far side of the stool.')
  const show = d.word(72, 'show her', 'Turn away a little too decisively.')
  const care = d.cue(73, 'With his back to them his expression changes completely.')
  const wrath = d.word(73, 'wrath', 'Close a fist on the brass pull.')
  const adults = d.word(73, 'grown-ups', 'Slide the oak bar clear of its keeper.')
  const inside = d.word(73, 'inside his tree', 'Duck through his own door, turning in the hollow.')
  const breath = d.word(73, 'breathed', 'A flurry of short breaths in the dark, out of Wendy’s sight.')
  const five = d.word(73, 'five to a second', 'Drive the breaths from the ribs through the lips.')
  const saying = d.word(73, 'a saying', 'Nibs glances up the trunk. Wendy is still looking at John.')
  const death = d.word(73, 'a grown-up dies', 'Count them off against the heel of one hand.')
  const fast = d.word(73, 'vindictively', 'Peter strains upwards, making ready to call to the watch.')
  const threshold = vec(4.24, .91, -2.09)
  const grip = vec(1.27, .743, .29)
  const angry = (p: number) => hold(p, breath, breath + .032, fast, 74)
  const pulse = (p: number, t: number) => angry(p) * Math.sin((t - d.phase(breath)) * 10 * Math.PI)

  d.block((p, time) => {
    const stand = ease(p, part, 72.684)
    const hot = ease(p, show, care)
    const quick = angry(p)
    const inhale = pulse(p, time)
    set.stool(9, 1 - ease(p, show, care))
    set.peter(ease(p, 73.225, 73.304), ease(p, wrath, adults))
    peter.route(p, [sure, 1.59, 0, -1.156, seat(peter, .36)], [part, 1.59, 0, -1.054, seat(peter, .36)],
      [72.684, 1.52, .28, .061], [show, 1.85, .55, 1.361], [72.913, 2.68, .376, 2.127],
      [care, 3.14, -.301, 2.784], [73.078, 3.34, -1.802, 2.617], [wrath, 3.867, -2.258, half],
      [adults, 3.867, -2.306, half], [73.228, 3.55, -2.24, 1.582],
      [73.27, 3.244, -2.238, 1.804], [73.304, 3.391, -2.27, 1.622],
      [inside, 4.74, -2.358, half], [breath, 4.784, -2.364, -.312], [five, 4.78, -2.35, -1.113],
      [death, 4.78, -2.35, -1.361], [fast, 4.78, -2.35, -half])
    peter.pose('sit', 1 - stand)
    peter.pose('crouch', .277 * peak(p, 73.304, inside, breath))
    peter.mood.smile = -.042 + .336 * peak(p, request, cool, nuts) - .29 * hot
    peter.mood.grief = .24 * (1 - hot) + .35 * peak(p, show, care, adults)
    peter.mood.brow = -.512 * peak(p, sure, verdict, truth) - .29 * peak(p, home, clutch, hearts)
      + .351 * peak(p, sharp, cool, nuts) - .778 * hot
    peter.mood.nod = .287 * peak(p, sure + .8, verdict + .24, truth) + .237 * peak(p, request, cool + .09, nuts)
      - .184 * peak(p, neither, part, show) + .031 * inhale
    peter.mood.tilt = .126 * peak(p, yieldNow, together, home) - .111 * peak(p, cool, nuts, neither)
    peter.mood.bend = -.147 * peak(p, sharp, cool, nuts) + .226 * peak(p, neither, part, show)
      + .19 * peak(p, care, wrath, adults) + .087 * quick + .062 * inhale
    peter.mood.jaw = quick * .426 + .36 * inhale
    peter.mood.round = quick * .64 - .27 * inhale
    peter.mood.flush = hot * .46 + quick * .36
    peter.mood.pupil += .49 * hot
    glance(d, p, peter, w, [truth, m], [together, john], [clutch, w], [hearts, grip], [request, w],
      [show, threshold], [73.296, vec(4.79, 1.07, -2.31)], [breath, vec(3.32, .17, -2.63)],
      [death, vec(4.531, .75, -2.387)], [fast, vec(4.63, 5.978, -2.313)])

    w.route(p, [sure, ...circle.wendy], [caution, .914, .362, 1.814], [yieldNow, .831, .501, -.448],
      [together, .787, .568, -1.313], [agree, .702, .527, -1.46],
      [tonight, .702, .527, -1.46], [hearts, .702, .527, -1.965], [without, .702, .527, -1.46],
      [thought, .71, .53, -2.371], [dread, .792, .53, 2.57], [request, .945, .47, 2.19],
      [neither, .945, .47, 2.19], [care, .887, .606, 1.669], [inside, ...waiting.wendy])
    w.mood.bend = .183 * peak(p, sure, verdict, truth) + .191 * hold(p, home, clutch, tonight, hearts)
      + .169 * peak(p, thought, mourning, dread) + .13 * peak(p, dread, request, cool)
    w.mood.tilt = .21 * peak(p, sure, sure + .37, verdict) - .196 * peak(p, home, agree, clutch)
      + .167 * peak(p, thought, mourning, dread)
    w.mood.grief = .35 + .31 * peak(p, verdict, toads, yieldNow) + .48 * peak(p, thought, mourning, dread)
      - .286 * peak(p, dread, request, cool)
    w.mood.brow = .44 * peak(p, sure, verdict, truth) - .621 * peak(p, without, atOnce, thought)
      - .595 * peak(p, dread, request, nuts)
    w.mood.smile = 0
    w.mood.lids = .69 * peak(p, agree, clutch, tonight) + .37 * peak(p, neither, part, show)
    w.mood.tears = .41 * peak(p, thought, mourning, sharp)
    glance(d, p, w, peter, [toads, john], [caution, m], [yieldNow, john], [agree, m], [tonight, twin2],
      [without, curly], [thought, vec(.61, .879, .239)], [dread, peter], [nuts, grip], [neither, peter],
      [inside, john], [death, m])
    john.route(p, [sure, ...circle.john], [truth, .25, -.59, .27], [caution, .25, -.59, .256],
      [yieldNow, .404, -.156, .616], [agree, .446, .232, .722], [atOnce, .446, .232, .722],
      [thought, .189, -.029, 1.092], [cool, .193, .291, 1.307], [show, .556, 1.178, 1.46],
      [wrath, ...waiting.john])
    m.route(p, [sure, ...circle.michael], [truth, .193, .517, 3.061],
      [caution, .342, .788, 2.43], [home, .472, .826, 2.431], [atOnce, .472, .826, 2.431],
      [thought, -.087, .841, 1.87], [show, -.117, .573, 2.01], [wrath, ...waiting.michael])
    glance(d, p, john, peter, [truth, m], [together, w], [home, vec(4.772, 1.74, 2.28)],
      [clutch, w], [request, peter], [inside, w], [saying, slightly])
    glance(d, p, m, peter, [truth, john], [together, w], [tonight, nibs], [thought, w],
      [part, peter], [breath, w], [fast, curly])
    john.mood.grief = .33 + .48 * peak(p, truth, toads, caution)
    john.mood.brow = .43 * peak(p, caution, together, agree) - .51 * peak(p, hearts, without, atOnce)
    john.mood.lean = -.183 * peak(p, home, clutch, hearts)
    john.mood.tilt = -.217 * peak(p, dread, cool, neither)
    m.mood.grief = .412 + .309 * peak(p, yieldNow, together, agree)
    m.mood.brow = .64 * peak(p, verdict, truth, caution) - .26 * peak(p, part, show, care)
    m.mood.bend = .19 * peak(p, agree, clutch, hearts)
    m.mood.tears = .417 * peak(p, toads, together, tonight)
    const neighbour = [twin1, twin2, twin1, john, slightly, nibs]
    for (const [i, name] of lost.entries()) {
      const a = c[name]
      a.route(p, [sure, ...circle[name]], [hearts, ...circle[name]], [atOnce, ...waiting[name]])
      const alarm = peak(p, clutch, tonight + .079, hearts)
      a.mood.brow += .536 * alarm + .19 * peak(p, care, breath, death)
      a.mood.bend -= (.089 + .021 * i) * alarm
      a.mood.smile = .085 - .19 * ease(p, agree, tonight)
      a.mood.grief = (.44 - .041 * i) * ease(p, agree, tonight)
      glance(d, p, a, peter, [toads, john], [clutch, w], [hearts, neighbour[i]], [atOnce, w],
        [sharp, peter], [breath, w], [saying, name === 'nibs' ? threshold : neighbour[i]], [fast, w])
    }
    curly.mood.tilt = .24 * peak(p, without, atOnce, thought)
    twin1.mood.twist = .31 * peak(p, tonight, hearts, without)
    twin2.mood.twist = -.42 * peak(p, tonight, hearts, without)
    nibs.mood.lean = -.149 * peak(p, hearts, without, atOnce)
    slightly.mood.brow -= .54 * ease(p, breath, death)
    tootles.mood.tilt = -.17 * peak(p, clutch, tonight, hearts)
  })

  d.contact((p, time) => {
    const embrace = hold(p, home, clutch, without, atOnce)
    john.hand('right', john.at('lips', .015, -.038, .042), peak(p, truth, toads, caution), .287)
    john.hand('left', john.local(.464, 1.37, .241), peak(p, together, home, agree), .76, .028)
    w.hand('right', john.at('armR', -.032, -.048, .027), embrace, .785)
    w.hand('left', m.at('armL', .052, -.032, .019), embrace, .762)
    john.hand('left', w.at('armR', 0, -.154, .063), embrace, .429)
    m.hand('right', w.at('waist', .042, .03, .141), embrace, .493)
    w.hand('left', w.at('neck', 0, -.073, .11), peak(p, atOnce, thought, mourning), .251)
    w.hand('left', w.local(.046, 1.217, .346), peak(p, thought, mourning, dread), .177)
    w.hand('right', w.at('handL').lerp(w.at('elbowL'), .31), peak(p, thought, mourning, dread), .586)
    w.hand('left', w.local(.262, 1.282, .469), peak(p, sharp, request, cool), .721, .01)
    for (const [boy, delay] of [[nibs, 0], [curly, .104]] as const) {
      const shrug = peak(p, hearts + delay, without + delay, atOnce + delay)
      for (const k of [-1, 1]) boy.hand(k > 0 ? 'left' : 'right',
        boy.local(k * .314, 1.237 - delay, .24), shrug, .12, .16, up())
    }
    peter.hand('left', peter.local(.296, .87, .368), peak(p, cool, nuts, neither), .149, .181, up())
    peter.hand('right', latch(c), hold(p, 73.074, wrath, 73.228, 73.268), .956)
    const rapid = angry(p)
    peter.hand('left', breast(peter), rapid, .162)
    peter.hand('right', peter.local(-.085, 1.001 + .024 * pulse(p, time), .24),
      peak(p, saying, death, fast), .87, .34)
  })
}
