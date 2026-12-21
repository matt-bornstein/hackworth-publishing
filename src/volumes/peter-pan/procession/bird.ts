import { ease, hold, peak, ramp, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { knife } from './gear'
import { button } from './landing'
import { bowman, dropHat, flutter } from './shot'
import { boys, east, shaft, six, watch, type Marks, type Wood } from './steps'
import { fallen, flatHands, ranks, through } from './wolves'

const { sin, cos } = Math
const watchBird: Marks = {
  tootles: [-1.41, -.81, .66], nibs: [1.37, .04, 1.15], slightly: [.62, 2.26, 2.46],
  curly: [-1.23, 1.6, 2.16], twin1: [-.28, -.77, .35], twin2: [.68, -.73, -.08],
}
const ring: Marks = {
  tootles: [-1.25, .52, .41], nibs: [-.42, 1.86, 2.29], slightly: [.62, 2.38, -1.84],
  curly: [-1.52, 2.18, 1.92], twin1: [-.29, .37, -.28], twin2: [.67, .93, -.72],
}

// Take the shoulder mark from the sleeve that has *just* flown through it.
// The fairy is only hand-length; moving her to a standing actor's guessed
// height would leave a gap bigger than her entire arm.
function pinch(wendy: Performer, tink: Performer, side: 'L' | 'R', high: boolean, weight: number) {
  if (!weight) return
  const sideOfSleeve = wendy.at('arm' + side).sub(wendy.at('neck'))
  const target = wendy.at('arm' + side).lerp(wendy.at('elbow' + side), high ? .16 : .74)
    .add(sideOfSleeve.setLength(high ? .044 : .035))
  tink.pivot.position.addScaledVector(target.clone().sub(tink.local(-.169, 1.31, .38)), weight)
  tink.hand('right', target, weight, .82, .55)
  tink.hand('left', target.clone().add(vec(0, .009, .011)), weight, .79, .59)
}

export function bird(d: Direction, set: Wood) {
  const open = d.cue(d.start, 'Nibs is still on the grass. The others, looking backwards through their legs, see the last tail go.')
  const rise = d.word(74, 'rose', 'Push up on both hands. The head turns east before the feet follow.')
  const stare = d.word(74, 'staring eyes', 'The boys straighten. Nibs’ eyes go on climbing long after the wolves have gone.')
  const different = d.word(74, 'not wolves', 'He sees something the others have not yet thought to look for.')
  const wonder = d.word(75, 'wonderfuller', 'Catch the nearest sleeve. Make the others come close enough to tell them about it.')
  const near = d.word(75, 'gathered round', 'Close the ring around the breathless scout, without blocking his view.')
  const bird = d.word(75, 'great white bird', 'Nibs traces the span between outstretched hands. A pale figure comes into the tree gap.')
  const coming = d.word(75, 'this way', 'Bring both hands overhead, then tip them to show the faltering flight.')
  const what = d.word(76, 'What kind', 'Tootles looks down from the sky to ask his question.')
  const tired = d.word(77, 'so weary', 'Nibs drops his wrists; the flier, farther off, loses height on one side.')
  const moan = d.word(77, 'Poor Wendy', 'He gives them the moan as he heard it. Her head turns as if she were listening for an answer.')
  const echo = d.word(78, 'Poor Wendy', 'The five repeat the name to one another, still looking at Nibs.')
  const species = d.word(79, 'remember', 'Slightly makes the announcement instantly. His nose turns up.')
  const see = d.word(80, 'See', 'Curly is the first of the five to see for himself. He runs a few steps to the side.')
  const pointUp = d.word(80, 'pointing', 'The arm goes up; every eye finds the white shape.')
  const high = d.word(81, 'almost overhead', 'Both of Wendy’s hands try to keep her aloft. John’s hat still pulls her to the right.')
  const cry = d.word(81, 'plaintive cry', 'One last call; it is the little voice above her that wins their attention.')
  const shrill = d.word(81, 'shrill voice', 'Tink doubles back above the left shoulder.')
  const hostile = d.word(81, 'cast off', 'Let the smile go. The light changes from a guide into a pursuer.')
  const dart = d.word(81, 'darting at', 'Close the tiny fingers in Wendy’s left sleeve and wink away.')
  const other = d.word(81, 'pinching', 'A second dive, this time at the other elbow. Wendy twists in surprise.')
  const touch = d.word(81, 'touched', 'Back to the first shoulder; a last pinch sends her sideways.')
  const hallo = d.word(82, 'Hullo', 'The six greet the light, interrupting one another in their astonishment.')
  const reply = d.word(83, 'rang out', 'Drop between the children and the bird. The command is given in Peter’s name.')
  const order = d.word(83, 'shoot', 'She strikes the air with a pointing finger; the boys turn from her to Wendy.')
  const obey = d.word(84, 'Peter wishes', 'Bring six heels together. Only the first boy does not have to fetch his weapon.')
  const run = d.word(84, 'Quick, bows', 'The five peel away to their individual trees, low to clear the lower boughs.')
  const down = d.word(85, 'popped down', 'Each vanishes feet first through his own opening, not out in the clearing.')
  const take = d.word(85, 'He had a bow', 'Tootles slips the bow off his shoulder. The fairy sees it at once.')
  const ready = d.word(85, 'Tink noted', 'Hold the stave in his left hand. Tink drops to inspect the only arrow.')
  const rub = d.word(85, 'rubbed', 'Rub the two tiny palms together over the flights.')
  const quick = d.word(86, 'Quick, Tootles', 'Almost at his ear now. The feathers come round into the right hand.')
  const pleased = d.word(86, 'so pleased', 'A great smile. The one thing he has longed for is going to happen to him.')
  const fit = d.word(87, 'fitted', 'Take the split end in the right fingers, lift it to the serving.')
  const bow = d.word(87, 'to his bow', 'The fork seats on the cord. Raise the left arm and open the stave.')
  const clear = d.word(87, 'Out of the way', 'The little light doubles out of the line of flight. Keep the eye along the arrow.')
  const fire = d.word(87, 'he fired', 'The drawing fingers open; let the bent limbs straighten and the arrow leave the string.')
  // The audible metal note comes .613 nominal seconds after the bow at
  // “he fired” (audio/action). The next words tell of the flutter down.
  const strike = d.cue(fire + .613 / (d.phase(88) - d.phase(87)), 'The very point stops against the acorn. The silk loop takes the weight.')
  const fluttering = d.word(87, 'fluttered', 'She banks over her shoulder. Let the hat tumble clear and the flights turn with the brass.')
  const land = d.word(87, 'ground', 'Back to the grass, head to the west. Leave the shaft against the button for Peter.')
  const breast = d.word(87, 'her breast', 'Tootles takes the last step, bow in his left hand. Hold for the return of the five.')

  const cast = six(d), { nibs, tootles, curly, slightly } = cast
  const wendy = d.actor('wendy', 0, 0), tink = d.actor('tink', 0, 0)
  const knives = boys.map(name => knife(d, cast[name]))
  const acorn = prop(d.s, 'acorn'), hat = prop(d.s, 'topper')
  const archery = bowman(d, tootles, acorn, { take, ready, quick, fit, bow, clear, fire, strike, land })
  const scout = watch(d, 'What Nibs saw'), flight = watch(d, 'The white bird', true)
  d.s.view(.49, 6.27, -.08, .37, 1.56)
  const fold = (p: number) => 1 - ease(p, rise, stare)
  const up = (p: number) => 1 - ease(p, open, stare)
  const grip = (t: number, at: number) => {
    const now = d.phase(at)
    return hold(t, now - .54, now - .059, now + .076, now + .52)
  }
  const pain = (t: number) => grip(t, dart) + grip(t, other) + grip(t, touch)
  const rubHands = (p: number) => hold(p, ready, rub, quick, pleased)
  const fetch = (p: number) => ease(p, see, pointUp)
  d.block((p, t) => {
    const recoil = pain(t)
    const far = d.u(p, different, high)
    const nearBoy = d.u(p, hallo, ready)
    wendy.visible = tink.visible = p >= bird
    if (p < strike) {
      const tremble = .11 * sin(t * 4.71) * hold(p, bird, tired, cry, shrill)
      const sweep = hold(p, shrill, hostile, touch, hallo)
      const fall = .12 * recoil
      wendy.route(p, [bird, 9.67, -.4, -east, 4.08, 1.31], [tired, 6.28, .09, -1.73, 3.52, 1.26],
        [moan, 5.38, .42, -1.83, 3.36, 1.13], [see, 3.41, .57, -1.91, 3.11, 1.26],
        [high, 1.76, .27, -1.83, 3.16, 1.03], [shrill, 1.13, -.28, -1.33, 2.93, 1.11],
        [dart, .39, -.11, -1.65, 2.82, .89], [other, .71, .43, -1.03, 2.97, .96],
        [touch, .31, .03, -1.99, 2.92, 1.03], [reply, .58, -.07, -1.75, 3.12, .98],
        [take, 1.18, .34, -2.26, 2.84, .96], [quick, .92, .5, -2.04, 2.67, .84],
        [clear, .69, .65, -2.25, 2.42, .67], [strike, .69, .65, -2.25, 2.42, .67])
      wendy.pivot.position.y += tremble - fall
      wendy.pivot.rotation.z = tremble + .12 * sweep * cos(t * 3.4) + .24 * (grip(t, dart) - grip(t, other))
      wendy.fly(1, .19 + .55 * recoil)
      wendy.mood.grief = .46 + recoil * .43
      wendy.mood.brow = .38 + .44 * recoil
      wendy.mood.jaw = .29 * peak(p, high, cry, shrill) + .13 * recoil
      wendy.mood.wind = .62 * (1 - nearBoy)
      wendy.mood.lids = .51 * recoil
      wendy.mood.tilt = .16 * peak(p, tired, moan, echo)
      wendy.watch(tink, .88 * hold(p, bird, coming, touch, reply))
      wendy.watch(tootles, d.u(p, reply, fire))
    } else flutter(wendy, ramp(t, d.phase(strike), d.phase(land)))
    const startled = d.u(p, clear, fire)
    tink.route(p,
      [bird, 8.78, -.57, -east, 4.44, 1.1], [coming, 6.3, .62, east, 3.91, .55],
      [species, 3.31, .12, -east, 3.63, .78], [high, 1.04, .44, -east, 3.96, .9],
      [shrill, -.14, .87, 2.71, 3.77, .38], [hostile, -.68, .11, east, 3.18, .86],
      [dart, .72, -.76, -.84, 3.49, .68], [other, -.38, 1.02, 2.47, 3.42, .88],
      [touch, -.34, -.89, -.71, 3.37, .62], [hallo, -.25, .17, .16, 2.04, .41],
      [reply, -.62, .6, .67, 1.96, .06], [order, -.48, .58, 1.56, 2.21, .29],
      [down, -.65, -.32, -1.39, 2.02, .56], [ready, -1.23, -.84, -1.77, 1.41, .26],
      [rub, -1.42, -1.01, -1.92, 1.37, .27], [quick, -1.53, -1.4, -.72, 1.33, .61],
      [bow, -.85, -.66, -2.67, 1.74, .8], [clear, -.79, -.59, -2.67, 1.86, .23],
      [fire, -1.64, .31, -.6, 2.47, 1.23], [fluttering, -1.29, .67, -.2, 2.62, .42],
      [land, -1.05, .23, 0, 2.55, .12])
    tink.fly(1, .33 + .47 * recoil)
    tink.mood.smile = .27 * (1 - ease(p, shrill, hostile)) + .67 * rubHands(p)
    tink.mood.brow = -.62 * ease(p, shrill, hostile)
    tink.mood.glow = 1 + .52 * recoil + .37 * peak(p, quick, pleased, clear)
    tink.watch(p < order || startled > .5 ? wendy : tootles)

    boys.forEach((name, i) => {
      const a = cast[name]
      const [x, z, yaw] = ranks[name]
      if (name === 'nibs' && p < stare) fallen(a, up(p))
      else if (p < run) {
        const start = x + (i === 1 ? 0 : .976)
        a.route(p, [stare, start, z, yaw], [different, start, z, i === 1 ? 1.95 : 2.16],
          [near, ...ring[name]], [species, ...ring[name]], [pointUp, ...watchBird[name]], [run, ...watchBird[name]])
      } else if (name === 'tootles') {
        a.route(p, [run, ...watchBird.tootles], [take, -1.69, -1.26, .66], [fit, -1.69, -1.26, .14],
          [bow, -1.69, -1.26, -.38], [strike, -1.69, -1.26, -.38], [land, -1.53, -1.11, .66], [breast, -.88, -.95, .66])
      } else {
        const u = ramp(t, d.phase(run) + .06 * i, d.phase(take) - .45 + .04 * i)
        shaft(a, set.trees[name], watchBird[name], u)
        return
      }
      const guess = peak(p, moan, echo, species)
      const command = hold(p, hallo, reply, order, obey)
      if (p < bird && i !== 1) a.watch(nibs)
      else if (i === 1) a.watch(vec(9 - 6 * far, 4.02, .36), 1 - command)
      else {
        a.watch(nibs, 1 - fetch(p))
        a.watch(wendy, fetch(p) * (1 - command))
      }
      a.watch(tink, command)
      a.mood.brow = .36 * peak(p, rise, stare, different) + .46 * guess + .43 * command
      a.mood.nod += -.23 * peak(p, pointUp, high, cry)
      a.mood.tilt = .116 * sin(i * 3.85) * guess
      a.mood.grief = .31 * peak(p, near, tired, moan)
    })
    nibs.mood.pupil = 2.93 + .32 * peak(p, rise, stare, bird)
    nibs.mood.jaw = .28 * peak(p, open, stare, wonder)
    nibs.mood.bend += .24 * peak(p, stare, wonder, near)
    if (p < run) {
      slightly.mood.nod -= .37 * peak(p, echo, species, see)
      curly.pose('reach', peak(p, see, pointUp, high))
      tootles.mood.tilt = .22 * peak(p, coming, what, tired)
    } else {
      tootles.mood.bend = -.16 * hold(p, fit, bow, fire, strike)
      tootles.mood.lean = .21 * hold(p, bow, clear, fire, strike)
      tootles.mood.smile = .7 * ease(p, rub, pleased)
      tootles.mood.flush = .64 * ease(p, ready, fit)
      tootles.mood.lids = .41 * peak(p, clear, fire, strike)
      tootles.mood.nod = -.14 * hold(p, fit, clear, fire, strike)
    }
  })
  d.contact((p, t) => {
    boys.forEach((name, i) => {
      const a = cast[name]
      if (i === 1) flatHands(a, up(p))
      else through(a, fold(p), .976, 0)
      knives[i]()
    })
    const span = peak(p, near, bird, coming), grief = peak(p, what, tired, moan)
    const catchArm = peak(p, stare, wonder, near)
    nibs.hand('right', slightly.at('armR'), catchArm, .49)
    for (const sign of [-1, 1]) {
      const k = sign > 0 ? 'left' : 'right'
      nibs.hand(k, nibs.local(sign * .61, 1.39, .18), span, .096)
      nibs.hand(k, nibs.local(sign * .41, .94, .21), grief, .23)
      const rub = rubHands(p)
      if (rub) tink.hand(k, tink.local(.037 * sign, 1.34 + .054 * sign * sin(26 * t), .35), rub, .12)
    }
    curly.hand('right', curly.local(-.04, 1.72, .29), peak(p, see, pointUp, high), .84, -.08)
    button(wendy, acorn)
    acorn.visible = wendy.visible
    pinch(wendy, tink, 'L', true, grip(t, dart))
    pinch(wendy, tink, 'R', false, grip(t, other))
    pinch(wendy, tink, 'L', false, grip(t, touch))
    tink.hand('left', wendy.at('armL'), peak(p, reply, order, obey), .68, .04)
    dropHat(wendy, hat, d.u(p, strike, land))
    archery(p, t)
  })
  d.after(p => {
    scout(p < see ? nibs : curly)
    flight(p < hallo ? wendy : p < take ? tink : p < fire ? tootles : pointOfFocus())
  })
  function pointOfFocus() {
    return acorn.position.clone().add(vec(0, .46, 0))
  }
}
