import { ease, hold, peak, point, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { animal } from '../fauna'
import { equip } from './gear'
import { bend, boys, east, foot, shaft, six, watch, type Boy, type Marks, type Wood } from './steps'

const { cos, PI, sin } = Math
const porch: Marks = {
  tootles: [-1.06, .01, 1.39], nibs: [-.49, 2.67, -east],
  curly: [-1.32, 1.48, .69], slightly: [.04, 3.72, 2.54],
  twin1: [-.64, -1.52, .35], twin2: [.35, -.64, .25],
}
export const ranks: Marks = {
  tootles: [.43, .34, -east], nibs: porch.nibs,
  curly: [.39, 1.63, -east], slightly: [.52, 2.89, -east],
  twin1: [.32, -1.71, -east], twin2: [.48, -.72, -east],
}
const rise = { tootles: .89, nibs: 0, curly: .97, slightly: 1, twin1: .64, twin2: .81 }

export function fallen(a: Performer, weight: number) {
  const [x, z, yaw] = porch.nibs
  a.place(x, z, yaw, .154 * weight, east * weight)
  a.rest(weight)
  a.mood.shake = -1.06 * weight
  a.mood.nod = -.21 * weight
}

export function flatHands(a: Performer, weight: number) {
  for (const side of [-1, 1] as const) {
    a.hand(side > 0 ? 'left' : 'right', a.local(.29 * side, 1.37 + .14 * side, .12), weight, .13, .09, vec(0, -1, 0))
  }
}

// Face away, fold from the pelvis and tuck the head back, then *back*
// towards the pack. In the terrible attitude even the smallest pair of
// boots must leave daylight between them for the line of sight.
export function through(a: Performer, amount: number, distance: number, effort: number) {
  if (!amount) return
  const phase = distance / (.473 * a.scale)
  const pelvis = a.part('hips').position
  const sway = .024 * sin(2 * PI * phase) * effort
  pelvis.lerp(vec(sway, .708 - .016 * cos(4 * PI * phase) * effort, 0), amount)
  bend(a, 'hips', amount, 1.42, .012, sway)
  bend(a, 'waist', amount, .858)
  bend(a, 'chest', amount, .421, -.031, -.021)
  bend(a, 'neck', amount, .286)
  bend(a, 'head', amount, .339, .017)
  for (const side of [-1, 1] as const) {
    const suffix = side > 0 ? 'L' : 'R'
    const cycle = (phase + (side < 0 ? .5 : 0)) % 1
    const swing = ramp(cycle, .61, 1)
    const high = sin(PI * swing) ** 2 * effort
    const depth = .473 * (cycle - .305 - ease(swing, 0, 1)) * effort
    foot(a, side, [side * .265, .073 + .066 * high, depth], amount, .23 * high, .204 * side,
      [.67 * side, .07, 1])
    const shin = a.at('foot' + suffix).lerp(a.at('calf' + suffix), .54)
    shin.z += side * .044
    a.hand(side > 0 ? 'left' : 'right', shin, amount, .42)
    bend(a, 'eye' + suffix, amount, .118, -.02 * side)
  }
}

export function wolves(d: Direction, { trees }: Wood) {
  const open = d.cue(d.start, 'A cap is already above the northern sill. Let the other heads follow at different heights.')
  const out = d.word(66, 'into the open', 'Five paths from five trees. The two nearest look for the sixth.')
  const danger = d.word(66, 'dangers of the night', 'Slightly listens the wrong way. Curly holds the others still.')
  const rush = d.word(66, 'Nibs rushed', 'Nibs comes tearing in from the east, straight through an opening in the file.')
  const chase = d.word(66, 'pursued', 'First a muzzle, then six bodies low to the ground. Clear the line of the mushroom.')
  const tongues = d.word(66, 'tongues', 'Fan out, panting; the middle pair hang behind the break in the line.')
  const bay = d.word(66, 'baying', 'The first wolf lifts its throat; two answers come from behind it.')
  const cry = d.word(67, 'Save me', 'One call on his feet; throw both arms towards the others on the second.')
  const fall = d.word(67, 'falling', 'Catch the fall on two hands, cheek nearly against the grass.')
  const ground = d.word(67, 'ground', 'Leave him down. Five uncertain defenders have taken his place between him and the pack.')
  const how = d.word(68, 'what can we do', 'An appeal down the row; the second Twin returns it just as helplessly.')
  const memory = d.word(69, 'compliment', 'The five faces turn to the unoccupied seventh tree.')
  const absent = d.word(69, 'turned to him', 'For an instant the wolves are the only things moving.')
  const ask = d.word(70, 'Peter do', 'Give the question together, each searching a different neighbour for an answer.')
  const remember = d.word(71, 'look at them', 'A quick glance at their boots, then out at the wolves.')
  const legs = d.word(71, 'through his legs', 'The Twins make room. The order of the two feet matters.')
  const resolve = d.word(72, 'Let us do', 'Turn their backs on the pack. Nibs alone stays face down.')
  const success = d.word(73, 'defying wolves', 'Spread the heels, bend the knees and brace for the forward fold.')
  const bendAt = d.word(73, 'they bent', 'Hinge five backs in one motion; keep their soles planted.')
  const look = d.word(73, 'looked through', 'Five upside-down faces look between the boots directly at the pack.')
  const wait = d.word(73, 'long one', 'The leader checks, a forepaw off the ground. His neighbours wait for him.')
  const press = d.word(73, 'advanced', 'Advance backwards in short steps without unfolding. The leading wolf flinches first.')
  const drop = d.word(73, 'dropped their tails', 'One after another the brushes go down; shoulder leads each turn.')
  const flee = d.word(73, 'fled', 'The last wolf joins the retreat. Leave the boys in the attitude in which they won.')

  const cast = six(d), { nibs, slightly, curly, twin1, twin2 } = cast
  const pack = ([
    [3.26, 2.77, 1], [3.62, 1.79, .86], [3.32, -.61, .98],
    [3.67, -1.57, .93], [5.1, 2.41, .89], [5.39, -.52, 1.06],
  ] as const).map(([x, z, scale]) => {
    const wolf = animal(d.s, 'wolf')
    wolf.root.scale.setScalar(scale)
    return { ...wolf, x, z, scale }
  })
  const first = watch(d, 'The sixth boy'), win = watch(d, 'Five against a pack', true)
  d.s.view(1.73, 6.11, .6, .26, 1.03)
  const fold = (p: number) => ease(p, bendAt, look)
  const back = (p: number) => d.u(p, wait, drop)
  const band = boys.filter((name): name is Exclude<Boy, 'nibs'> => name !== 'nibs')
  d.block((p, t) => {
    pack.forEach(({ root, sample, x, z, scale }, i) => {
      const delay = i * .184
      const inRun = ramp(t - delay, d.phase(rush), d.phase(bay))
      const approach = ease(t - delay, d.phase(cry), d.phase(ground))
      const warning = ease(t - delay, d.phase(how), d.phase(memory))
      const recoil = ease(t - delay * .76, d.phase(wait), d.phase(press))
      const lower = ease(t - delay * .46, d.phase(press), d.phase(drop))
      const wheel = ease(t - delay * .22, d.phase(drop) - .26, d.phase(flee) - .57)
      const run = ramp(t - delay * .144, d.phase(drop) + .05, d.phase(74) - .21)
      const dx = (1 - inRun) * 8.2 + .79 * (1 - approach) + .29 * (1 - warning) + .38 * recoil + 7.6 * run
      const pant = peak(t - delay, d.phase(chase), d.phase(tongues), d.phase(bay))
      const howl = peak(t - delay * 1.56, d.phase(tongues), d.phase(bay), d.phase(ground))
      const step = Math.max(hold(inRun, 0, .12, .93, 1), .8 * hold(approach, 0, .21, .8, 1),
        .63 * hold(warning, 0, .3, .91, 1), .74 * hold(recoil, 0, .17, .75, 1), ease(run, 0, .16))
      root.visible = p >= rush && x + dx < 10.76
      root.position.set(x + dx, 0, z + .155 * sin((i + 2) * 2.67 + 2.6 * inRun) + .19 * cos(i) * wheel)
      root.rotation.y = -east + (i % 2 ? PI : -PI) * wheel
      sample({ phase: t + delay, stride: (8.2 - dx + 15.2 * run) / (.92 * scale), walk: step,
        bite: (.34 + .37 * pant + .47 * howl + .08 * sin(8 * t + i)) * (1 - .64 * lower),
        turn: .21 * sin(z) * (1 - wheel), pitch: -.46 * howl + .17 * warning - .41 * recoil,
        crouch: .44 * warning * (1 - wheel), tail: (.91 - .12 * sin(i)) * (1 - lower),
        shake: .43 * peak(p, look, wait, press) * (i % 2) })
    })
    const stumble = ease(p, cry, fall)
    nibs.visible = p >= rush
    if (p < cry) {
      nibs.route(p, [rush, 10.6, 2.72, -east], [chase, 5.62, 2.7, -east],
        [tongues, 3.07, 2.59, -east], [bay, .65, 2.49, -east], [cry, -.49, 2.67, -east])
      nibs.mood.bend = .24
      nibs.mood.shake = .79 * peak(p, chase, tongues, bay)
      nibs.pose('brace', ease(p, bay, cry))
    } else {
      fallen(nibs, stumble)
      nibs.pose('brace', 1 - stumble)
    }
    nibs.mood.jaw = .27 * hold(p, chase, tongues, cry, ground)
    nibs.mood.brow = .56
    nibs.mood.grief = .51 * peak(p, rush, fall, memory)
    nibs.mood.lids = .68 * peak(p, cry, fall, ground)
    band.forEach((name, i) => {
      const a = cast[name]
      const [x, z] = ranks[name]
      const angle = turn(east, -east, ease(p, legs, resolve))
      if (p < danger) {
        const up = ramp(t, d.phase(open), d.phase(out) + 1.06 + i * .092)
        shaft(a, trees[name], porch[name], rise[name] * (1 - up), true)
      } else if (p < ground) {
        const [X, Z, yaw] = porch[name]
        a.route(p, [danger, X, Z, yaw], [rush, X, Z, east], [bay, X, Z, east], [ground, x, z, east])
        a.watch(nibs, hold(p, danger, rush, bay, ground))
      } else {
        a.place(x + .976 * back(p), z, angle)
        a.stride(.976 * back(p), 0)
      }
      const think = peak(p, how, memory, ask)
      const plead = peak(p, ground, how, memory)
      a.mood.brow = .52 * plead + .32 * peak(p, ask, remember, legs)
      a.mood.grief = .29 * peak(p, bay, cry, how)
      a.mood.bend = .31 * peak(p, ask, legs, resolve)
      a.mood.nod += .28 * peak(p, ask, remember, resolve)
      a.mood.tilt = .19 * sin(i * 7) * peak(p, memory, absent, ask)
      a.pose('brace', .72 * peak(p, resolve, success, look))
      a.pose('crouch', .32 * peak(p, bay, fall, how))
      a.watch(vec(trees.peter.x, 1.6, trees.peter.z), think)
      a.watch(cast[band[(i + 1) % band.length]], Math.max(plead, peak(p, absent, ask, remember)))
      a.watch(pack[i % 4].jaw, hold(p, chase, bay, ground, how))
    })
    slightly.mood.shake = -.54 * peak(p, out, danger, rush)
    curly.pose('brace', .61 * peak(p, out, danger, rush))
  })
  d.contact(p => {
    flatHands(nibs, ease(p, cry, fall))
    band.forEach((name, i) => {
      const a = cast[name]
      const askThem = peak(p, ground, how, memory)
      a.hand('right', a.local(-.28, 1.06 + .14 * sin(i), .34), askThem, .1, .08, vec(0, 1, 0))
      a.hand('left', a.local(.27, .99 - .08 * cos(i), .37), askThem, .13, .1, vec(0, 1, 0))
      through(a, fold(p), .976 * back(p), hold(back(p), 0, .14, .88, 1))
    })
  })
  equip(d, cast)
  d.after(p => {
    first(p < out ? twin1 : p < rush ? twin2 : nibs)
    win(p < look ? cast.tootles : p < press ? point(pack[0].jaw, 0, .26) : slightly)
  })
}
