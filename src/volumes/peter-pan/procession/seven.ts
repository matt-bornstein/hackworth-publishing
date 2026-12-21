import { ease, hold, mix, peak, ramp, vec, type Direction } from '../direction'
import { equip } from './gear'
import { boys, east, foot, shaft, six, watch, type Marks, type Wood } from './steps'

const { sin } = Math
const sward: Marks = {
  tootles: [-1.18, -.26, 1.15], nibs: [1.18, .47, -1.67],
  slightly: [.54, 1.46, -2.74], curly: [-.77, 1.14, 2.39],
  twin1: [-.39, -1.02, .29], twin2: [.57, -.83, -.36],
}

export function seven(d: Direction, { trees }: Wood) {
  const open = d.cue(d.start, 'Break the circle. The six turn in from the path and lose the rhythm of the march.')
  const drop = d.word(20, 'flung themselves down', 'Fall on the grass in disorder, the first already sitting as the last turns in.')
  const home = d.word(20, 'underground home', 'All the faces turn up towards the empty place where their captain should be.')
  const wish = d.word(21, 'wish Peter', 'One wish, six voices. Nibs has his back to the distant song.')
  const broad = d.word(21, 'in breadth', 'They take a rough measure of their captain and look at their own thick clothes.')
  const boast = d.word(22, 'only one', 'Slightly shoulders his way into the conversation and taps his chest.')
  const pirates = d.word(22, 'afraid of the pirates', 'At the boast the Twins turn to each other; Curly pulls a face.')
  const hear = d.word(22, 'some distant sound', 'Something takes the air out of the speaker. A hand behind his ear.')
  const recover = d.word(22, 'but I wish', 'He changes tack before they can ask him what he heard.')
  const cinders = d.word(22, 'Cinderella', 'Tip down to look at the boot that might have fitted the glass slipper.')
  const family = d.word(23, 'his mother', 'Tootles draws a slipper in the grass and looks up confidently at Nibs.')
  const rule = d.word(24, 'Peter’s absence', 'A look up towards the vacant tree; loose talk would be impossible if Peter were here.')
  const hush = d.word(24, 'forbidden', 'The second Twin mimics Peter’s finger to the lips. The first gently lowers it.')
  const remember = d.word(25, 'All I remember', 'Nibs leans in; none of the others have ever heard this story.')
  const father = d.word(25, 'my father', 'Turn to one side to give his mother’s words to an imaginary listener.')
  const book = d.word(25, 'cheque-book', 'Open a book made of two palms; draw a puzzled line across the left one.')
  const gift = d.word(25, 'give my mother one', 'Fold both hands round the imaginary book and offer it into the empty space.')
  const sound = d.word(26, 'a distant sound', 'Tootles hears it first; Nibs is still giving his present.')
  const silence = d.word(26, 'heard nothing', 'The gift is withdrawn. One small face after another turns to the trees.')
  const song = d.word(26, 'grim song', 'The first man’s heavy tread brings the boldest boy up on one knee.')
  const skull = d.word(27, 'flag o’ skull', 'The Twins unlace their feet. Curly and Tootles already have their heels under them.')
  const rope = d.word(27, 'hempen rope', 'Stand. Nibs holds up one finger to claim the scouting errand.')
  const run = d.word(27, 'Davy Jones', 'Nibs breaks east. Five different routes lead to five doors in the bark.')
  const gone = d.word(28, 'no longer there', 'The last cap drops below the level of the turf; the scout is watching in cover.')
  const rabbits = d.word(28, 'Rabbits', 'Leave the clearing as still as though no one had spoken.')
  const scout = d.word(29, 'Nibs', 'He edges to the next patch of cover, eyes still on the path he left.')
  const secret = d.word(29, 'no entrance', 'Follow the trail back to the grass. No hatch to lift or rock to roll.')
  const look = d.word(29, 'Look closely', 'Find the slits where the bark doubles back; shoes have polished each threshold.')
  const holes = d.word(29, 'seven entrances', 'The unused seventh entrance belongs to Peter. Even that gives nothing away.')
  const tonight = d.word(29, 'tonight', 'Nibs half rises, an instant too late to be invisible.')

  const cast = six(d), { nibs, tootles, slightly, twin1, twin2 } = cast
  const cluster = watch(d, 'The boys on the sward'), alarm = watch(d, 'The seven entrances', true)
  const rise = [0, .39, .26, .15, .31, .35]
  const seats = (t: number, i: number) =>
    hold(t, d.phase(drop) + rise[i], d.phase(drop) + 1.11 + rise[i], d.phase(song) + rise[i], d.phase(skull) + rise[i])
  d.s.view(0, 4.77, .03, .18, .85)
  d.block((p, t) => {
    boys.forEach((name, i) => {
      const a = cast[name]
      const [x, z, yaw] = sward[name]
      const delay = rise[i], pause = d.phase(drop) + delay, begin = d.phase(run) + delay * .64
      const sit = seats(t, i)
      const low = hold(t, d.phase(song) + delay, d.phase(skull) + delay, d.phase(rope) - .53 + delay, d.phase(rope) + .06 + delay)
      const spring = peak(t, pause - .51, pause + .12, pause + .46)
      const notice = ease(t, d.phase(sound) + delay * 3.1, d.phase(silence) + delay)
      a.route(p, [open, x - 1.39 - i * .39, z - .13 * i, east],
        [drop, x, z, yaw], [run, x, z, yaw])
      a.pose('jump', spring)
      a.pose('sit', sit)
      a.pose('kneel', low)
      a.mood.bend = .08 * sit + .13 * low + .31 * spring
      a.mood.jaw = .17 * peak(p, home, wish, broad)
      a.mood.brow = .32 * peak(p, home, wish, broad) + .46 * notice
      a.mood.grief = .12 * peak(p, wish, broad, boast)
      if (p < boast) a.watch(vec(.52, 3.74, -1.57), peak(p, drop, home, broad))
      else if (p < family) a.watch(i === 2 ? tootles : slightly)
      else if (p < remember) a.watch(i === 0 ? nibs : tootles)
      else if (i !== 1) a.watch(nibs, 1 - notice)
      a.watch(vec(trees.peter.x, 1.12, trees.peter.z), peak(p, family, rule, hush))
      a.watch(vec(-6, 1.6, .33), notice)
      if (name === 'slightly') {
        a.mood.bend -= .19 * peak(p, broad, boast, pirates)
        a.mood.nod = -.17 * peak(p, broad, boast, pirates) + .41 * peak(p, recover, cinders, family)
        a.mood.tilt = .27 * peak(p, pirates, hear, recover)
        a.mood.smile = .41 * peak(p, broad, boast, hear)
        a.mood.lids = .46 * peak(p, hear, recover, cinders)
        a.pose('kneel', .68 * peak(p, silence, song, skull))
      } else if (name === 'curly') {
        a.mood.shake = -.32 * peak(p, boast, pirates, hear)
        a.mood.jaw = .21 * peak(p, boast, pirates, hear)
      } else if (name === 'nibs') {
        a.mood.twist = -.37 * peak(p, remember, father, book)
        a.mood.bend += .18 * peak(p, hush, remember, father)
        a.mood.smile = .51 * peak(p, book, gift, sound)
        a.mood.brow += .34 * peak(p, father, book, gift)
        a.watch(vec(-.6, 1.48, -.86), hold(p, remember, father, gift, sound))
      } else if (name === 'tootles') {
        a.mood.bend += .29 * peak(p, cinders, family, rule)
        a.mood.smile = .54 * peak(p, cinders, family, rule)
      } else {
        a.watch(name === 'twin1' ? twin2 : twin1, peak(p, boast, pirates, hear))
        a.mood.tilt = (i === 4 ? -.18 : .21) * peak(p, boast, pirates, hear)
      }
      if (t <= begin) return
      if (name === 'nibs') {
        a.route(p, [run, x, z, yaw], [28, 1.78, 2.03, .63], [gone, 5.53, 2.88, east],
          [rabbits, 5.79, 2.31, 3.95], [scout, 5.79, 2.31, 3.95], [secret, 6.12, 1.86, 4.07],
          [holes, 6.12, 1.86, 4.07], [tonight, 6.13, 2.15, 2.28], [30, 6.27, 2.36, east])
        a.pose('crouch', hold(p, gone, rabbits, holes, tonight))
        a.mood.bend += .29 * peak(p, scout, secret, look)
        a.mood.tilt = -.16 * peak(p, holes, tonight, 30)
      } else shaft(a, trees[name], sward[name], ramp(t, begin, d.phase(gone) - .16 + delay * .39))
    })
  })
  d.contact((p, t) => {
    boys.forEach((name, i) => {
      const a = cast[name], sit = seats(t, i)
      if (!sit) return
      a.part('hips').position.y = mix(a.part('hips').position.y, .145, sit)
      for (const k of [-1, 1] as const) {
        const folded = (i % 2 === 1) === (k > 0)
        foot(a, k, [k * (folded ? .058 : .17), .083, folded ? .36 : .612], sit,
          folded ? -.27 : -.49, .21 * k, [k * (folded ? 1.8 : .32), 1, .11])
        const measure = peak(p, wish, broad, boast)
        a.hand(k > 0 ? 'left' : 'right', a.local(k * (.25 + .19 * measure), .32 + .25 * measure, .23),
          sit, .14, .12, vec(0, -1, 0))
      }
    })
    slightly.hand('right', slightly.at('chest', -.06, .054, .178), peak(p, broad, boast, pirates), .81)
    slightly.hand('left', slightly.at('head', .139, .048, -.008), peak(p, pirates, hear, recover), .13)
    const draw = peak(p, cinders, family, rule)
    if (draw) tootles.hand('left', tootles.local(.14 + .071 * sin(t * 3), .042, .36 + .147 * sin(t * 1.5)), draw, .46, -.09)
    const warn = peak(p, rule, hush, remember)
    twin2.hand('right', twin2.at('lips', 0, -.046, .033), warn, .69, .02)
    twin1.hand('left', twin2.grip('right'), peak(p, hush - .11, hush + .09, remember), .28)
    const pretend = hold(p, remember, book, gift, silence)
    const present = peak(p, book, gift, silence)
    const page = nibs.hand('left', nibs.local(.08, .49 + .103 * present, .27 + .17 * present), pretend, .09, .07, vec(0, 1, 0))
    if (pretend) {
      const trace = d.u(p, book, gift)
      const target = page.add(vec(.026, .038, .042 - .091 * trace))
        .lerp(nibs.local(-.088, .59, .43), present)
      nibs.hand('right', target, pretend, .72 - .56 * present, -.04)
    }
    nibs.hand('right', nibs.local(-.2, 1.53, .23), peak(p, skull, rope, run), .81, .08)
  })
  equip(d, cast)
  d.after(p => {
    cluster(p < boast ? tootles : p < family ? slightly : p < remember ? tootles : nibs)
    if (p < secret) alarm(p < silence ? tootles : nibs)
    else {
      const openings = [trees.curly, trees.tootles, trees.twin1, trees.twin2, trees.nibs, trees.slightly, trees.peter]
      const door = openings[Math.min(6, Math.floor(7 * d.u(p, look, holes)))]
      alarm(p < tonight ? vec(door.x + .72 * sin(door.yaw), 1.32, door.z + .72 * Math.cos(door.yaw)) : nibs)
    }
  })
}
