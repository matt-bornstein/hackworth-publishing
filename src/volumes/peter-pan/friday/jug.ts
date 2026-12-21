import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { focus, half, pi, type Nursery } from '../firsts/room'
import { glide, type Air } from '../lessons/room'
import { pockets } from './drawers'
import { gaze, up } from './family'
import { heavens, smoke, wicks } from './light'
import { night } from './night'

const { sin, cos } = Math
export function jug(d: Direction, n: Nursery) {
  const { peter: a, tink: f, wendy, john, michael } = night(d, n)
  const leave = d.cue(d.start, 'Three heads on three pillows; the last light of the passage recedes.')
  const clear = d.word(1, 'burn clearly', 'Let each of the three little flames stand up in its glass.')
  const tryAgain = d.word(1, 'kept awake', 'A dip and a brave recovery at the top of Wendy’s wick.')
  const blink = d.word(1, 'blinked', 'She blinks, almost to nothing.')
  const yawn = d.word(1, 'a yawn', 'Stretch up enormous and slowly dwindle.')
  const others = d.word(1, 'other two', 'John’s catches the yawn first, then Michael’s.')
  const snuff = d.word(1, 'went out', 'Three wicks fail together. For just a moment only the fire.')
  const flash = d.cue(2, 'A pinpoint of warm light flashes down from the dark flue.')
  const bright = d.word(2, 'a thousand times brighter', 'A streak between the beds; catch the brass finials as she passes.')
  const drawers = d.word(2, 'drawers', 'Search all four drawers, going down by their handles.')
  const rummage = d.word(2, 'rummaged', 'Two arcs above the beds and into the cedar press.')
  const lining = d.word(2, 'pocket inside out', 'Snatch each of the four striped linings out of its seam.')
  const hurry = d.word(2, 'flashing about', 'Around the footboard and back to the pendulum in one sharply banked turn.')
  const still = d.word(2, 'came to rest', 'Toes on the little oak shelf. The light resolves into a person.')
  const hand = d.word(2, 'than your hand', 'Set a hand against the cuckoo’s door; she is scarcely taller than it.')
  const name = d.word(2, 'Tinker Bell', 'The fairy straightens her sleeves and folds her wings, very precisely.')
  const leaf = d.word(2, 'skeleton leaf', 'Brush a thread of lint from the patterned leaf.')
  const air = d.cue(3, 'She hears the breath gathering outside. A draught catches the hangings.')
  const blow = d.word(3, 'blown open', 'The catch springs up; both leaves fly outwards.')
  const stars = d.word(3, 'little stars', 'The two nearer stars part for the traveller.')
  const drop = d.word(3, 'dropped in', 'Peter clears the sill, hits the carpet and bends both knees.')
  const held = d.word(3, 'carried Tinker Bell', 'Turn up the vacant palm, half expecting her to be there.')
  const dust = d.word(3, 'fairy dust', 'Rub finger and thumb; the gold clings in the lines of his hand.')
  const call = d.cue(4, 'He cups a small call and immediately checks the sleeping children.')
  const check = d.word(4, 'making sure', 'Michael, John, Wendy: test all three before calling the second time.')
  const again = d.word(4, 'Tink, where', 'No answer from the clock. Follow a glint to the wash jug.')
  const inside = d.word(4, 'in a jug', 'Dived cleanly through the open mouth; a very satisfied gleam from inside it.')
  const like = d.word(4, 'liking it', 'Put a head over the rim and slide back, testing how it echoes.')
  const out = d.cue(5, 'Peter extends his right palm like a landing stage.')
  const ask = d.word(5, 'put my shadow', 'From the palm to the bare carpet: can she explain what became of it?')
  const reply = d.cue(6, 'The little face reappears and the interior of the jug lights up as she answers.')
  const bells = d.word(6, 'golden bells', 'Two quick peals make the loose gold on Peter’s hand tremble.')
  const hear = d.word(6, 'heard it once before', 'Peter listens with his face turned a little sideways, quite still.')
  d.s.view(-1.406, .163, -3.399, -1.308, .91)
  focus(d, 'Wendy’s night-light', false, p => p < flash ? wicks.wendy.clone().add(vec(0, .112, 0)) :
    p < 3.4 ? f.at('head', 0, .365, 0) : a.at('head', 0, .234, 0))
  d.guide(a, undefined, true)
  heavens(d, air, stars, drop)
  for (const at of Object.values(wicks)) smoke(d, snuff, at)
  const search: Air[] = []
  for (let i = 0; i < 4; i++) {
    const t = 2.121 + i * .036, y = .88 - i * .2
    search.push([t, -2.632, y - .104, -2.919, pi, .057, -.03],
      [t + .009, -2.632, y - .106, -2.568, pi, .17, .02],
      [t + .016, -2.892, y + .053, -2.694, -2.24, .943, -.174],
      [t + .021, -3.144, y + .022, -2.823, 1.17, .228, -.15],
      [t + .032, -2.642, y + .061, -2.58, 1.573, -.148, .413])
  }
  pockets(d, f)
  d.block((p, t) => {
    const lights = 1 - ease(p, snuff - .012, snuff + .011)
    const low = .86 + .072 * ease(p, leave, clear)
    const first = .49 * peak(p, 1.503, tryAgain, 1.627) + .918 * peak(p, blink - .012, blink, blink + .014)
    const sway = peak(p, blink + .012, yawn, others) + .193 * peak(p, others, 1.883, snuff)
    const together = .818 * peak(p, others, 1.864, snuff)
    n.nights((low - first + .041 * sin(t * 9) + .117 * sway - .62 * ease(p, yawn, others)) * lights,
      (low - .079 + .093 * cos(t * 7) - together) * lights,
      (low - .061 + .068 * sin(t * 8) - .824 * peak(p, others + .029, 1.913, snuff)) * lights)
    n.door(1 - ease(p, leave, 1.076))
    const gust = hold(p, blow - .081, blow + .043, stars, 3.737)
    n.window(ease(p, blow - .019, blow + .061), 0, 1 - ease(p, blow - .05, blow))
    n.curtains(0, gust * (.73 + .264 * sin(6.3 * t)) + .096 * ease(p, blow, stars) * sin(1.84 * t))
    n.fire(.32 + .132 * gust)
    n.wardrobe(hold(p, 2.284, rummage, 2.448, 2.533))
    for (let i = 0; i < 4; i++) {
      const at = 2.121 + i * .036
      n.drawer(.837 * hold(p, at, at + .009, at + .022, at + .034), i)
    }
    d.s.exposure = 1.034 - .164 * hold(p, snuff - .011, snuff + .011, flash, bright)
    f.visible = p >= flash
    a.visible = p >= 3.23
    const fidget = hold(p, still, hand, leaf, air)
    const tin = peak(p, reply, bells, 6.51)
    const braced = ease(p, 4.412, inside)
    glide(d, f, p,
      [flash, 3.94, .956, -2.048, -half, .37, .27], [2.039, 3.263, 1.527, -1.211, -.741, .97, -.416],
      [bright, .31, 1.022, 1.775, -1.888, .536, .284], [2.093, -2.163, 1.284, -.697, -2.7, .677, .08],
      ...search, [2.276, -1.972, 1.413, -.163, 1.078, .592, 1.127],
      [rummage, 2.68, 1.54, 4.219, .13, .39, .148],
      [2.36, 2.695, .944, 4.494, .411, .043, .07], [2.408, 3.35, .952, 4.489, .406, .111, -.021],
      [2.449, 3.23, 2.062, 3.875, -2.958, .786, -.674], [hurry, 1.733, 1.29, 1.389, -1.728, .937, .612],
      [2.532, -2.671, 1.535, -2.872, -2.262, .477, .082],
      [still, -3.29, 2.081, -3.42, .421, 0, 0], [air, -3.29, 2.081, -3.42, 1.761, .059, -.02],
      [held, -2.816, 1.974, -3.189, 1.31, .114, -.259],
      [3.891, -2.553, 1.419, -3.285, 1.219, .046, -.012],
      [call, -2.55, 1.099, -3.302, .185, .028, 0],
      [inside, -2.55, 1.099, -3.302, .68, .028, 0],
      [like, -2.55, 1.251, -3.302, .813, .017, 0],
      [out, -2.55, 1.12, -3.302, .911, 0, 0],
      [ask, -2.55, 1.223, -3.302, .854, .031, 0],
      [bells, -2.55, 1.296, -3.302, .847, .014, 0],
      [hear, -2.55, 1.269, -3.302, .823, 0, 0])
    // The whole fairy weighs less than one knob. She has to fly backwards
    // with it, keeping her right shoulder over the moving handle.
    for (let i = 0; i < 4; i++) {
      const at = 2.121 + i * .036
      const pull = hold(p, at - .005, at, at + .009, at + .015)
      if (pull) f.pivot.position.lerp(point(n.handles[i], -.017, -.123, .039), pull)
    }
    f.fly(hold(p, 1.98, flash, 2.543, still) + hold(p, air, blow, 3.849, call), .56)
    f.mood.glow = 1 + .947 * hold(p, flash, bright, hurry, still) + .35 * braced +
      .44 * tin * sin(20.3 * t)
    f.mood.smile = .271 + .584 * peak(p, inside, like, out)
    f.mood.tilt = -.187 * peak(p, hand, name, leaf) + .179 * tin
    f.mood.brow = -.481 * peak(p, bright, drawers, rummage) + .324 * fidget
    f.mood.bend = .238 * peak(p, rummage, lining, hurry) + .21 * fidget
    f.mood.wind = .84 * gust
    gaze(d, p, f, n.drawers[0], [drawers, n.drawers[3]], [rummage, vec(3, 1.12, 4.66)],
      [hurry, n.clock], [air, n.latch], [held, n.jug], [like, a])
    const landing = peak(p, drop - .041, drop + .009, drop + .078)
    glide(d, a, p,
      [3.23, .034, 1.29, -6.379, .133, .24, .166],
      [3.365, .211, 1.041, -4.948, .013, .314, .188],
      [stars, .09, .915, -4.116, -.145, .26, -.083],
      [drop, -.124, 0, -2.253, -.182, 0, 0],
      [held, -.124, 0, -2.253, -.496, 0, 0])
    if (p >= held) a.route(p, [held, -.124, -2.253, -.496], [call, -.601, -1.766, -.56],
      [check, -.867, -.776, -.42], [4.287, -.566, -.382, .691],
      [again, -1.139, -1.535, -2.435], [inside, -1.894, -2.146, -2.739],
      [out, -2.354, -2.597, -2.847])
    a.fly(hold(p, 3, blow, stars, drop), .641)
    a.pose('crouch', .487 * landing)
    a.mood.bend = .132 * landing + .226 * peak(p, call, check, again)
    a.mood.wind = .773 * gust
    a.mood.smile = .351 * peak(p, drop, held, call) + .483 * tin
    a.mood.tilt = -.193 * peak(p, again, inside, like) + .245 * ease(p, bells, hear)
    a.mood.brow = .474 * peak(p, held, dust, call) - .287 * peak(p, out, ask, reply)
    a.mood.pupil = 3.146 - .614 * ease(p, again, like) - .253 * tin
    gaze(d, p, a, vec(.6, .23, -1.96), [held, a.local(.14, 1.23, .321)],
      [call, michael], [check, john], [4.316, wendy], [again, n.clock], [inside, n.jug],
      [ask, vec(-2.097, .02, -2.395)], [reply, f])
  })
  d.contact((p, t) => {
    for (let i = 0; i < 4; i++) {
      const at = 2.121 + .036 * i
      f.hand('right', point(n.handles[i]), hold(p, at - .003, at, at + .009, at + .014), .653)
    }
    f.hand('left', f.at('armR', -.026, -.11, .028), peak(p, name, leaf, 2.943), .312)
    f.hand('right', point(n.clock, .075, .076, -.036), peak(p, still, hand, name), .077)
    for (const k of [-1, 1]) {
      const rim = point(n.jug, .039 * k, .002, .069)
      f.hand(k < 0 ? 'right' : 'left', rim,
        peak(p, inside, like, out) + hold(p, ask, reply, 6.674, hear), .57)
    }
    const lift = hold(p, held - .091, held, dust, call)
    const palm = a.hand('left', a.local(.135, 1.207, .334), lift, .127, .086, up())
    a.hand('right', palm.clone().add(vec(-.026, .026, .03 * sin(9.4 * t))), peak(p, 3.793, dust, call), .74, .236)
    a.hand('right', a.at('lips', -.055, .012, .052), peak(p, call, 4.103, check) +
      peak(p, 4.335, again, inside), .143)
    a.hand('right', a.local(-.112, mix(1.196, 1.552, ease(p, out, 5.326)), .479),
      hold(p, out, 5.285, ask, reply), .071, .043, up())
    a.hand('left', a.at('head', .157, .108, .044), hold(p, reply, bells, 6.487, hear), .24)
  })
}
