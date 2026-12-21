import { Euler } from 'three'
import { type Direction, type Performer, ease, hold, mix, peak, point, ramp, turn, vec } from '../direction'
import { prop } from '../props'
import { ink, joint, work } from '../props/bench'
import { creep } from './cane'
import { knife, pin } from './gear'
import { litter } from './litter'
import { smoke } from './smoke'
import { along, bearing, clasp, east, foot, trail, travelled, watch, type Steps } from './steps'

const { abs, cos, PI, sin } = Math
const quarter = PI / 2
const vanguard = ['cecco', 'giant', 'bill', 'cookson', 'starkey'] as const
const rear = ['smee', 'noodler', 'mullins', 'alf'] as const
const carriers = ['foggerty', 'turley', 'scourie', 'teynte'] as const

// A torn shoulder tab, no wound. The last thread stays with the iron
// for a beat before it comes back against the sailor's coat.
function epaulet(d: Direction, man: Performer) {
  const tab = joint(d.s.live, 'Skylights’s shoulder tab')
  work(tab, 'Shoulder tab · frayed seam', 'cloth', m => {
    const dark = ink(0x273746), edge = ink(0xe7d5b2)
    m.block(dark, [0, -1, 0], [89, 5, 55], 2)
    for (const z of [-21, 21]) m.rod(edge, [-43, 2, z], [43, 2, z], 1.4)
    for (let i = -5; i <= 5; i++) {
      m.tube(edge, [[40, 1, 4 * i], [50, -3, 4.3 * i], [50, -21, 4 * i],
        [46 + 3 * sin(i), -32 + 8 * cos(4 * i), 4.7 * i]], 1.38, 6, 8, false, 4)
    }
  })
  work(tab, 'Shoulder tab · stamped button', 'brass', m => {
    m.bead(ink(0xca994f), [0, 4, 0], [12, 3.9, 12], 20, 9)
    m.hoop(ink(0x784d27), [0, 7.1, 0], 6, .76)
  })
  return (tug: number) => {
    pin(tab, man, 'chest', [.154, .34 + .021 * tug, .043], -.09, -.04, .67 * tug)
    return point(tab, 0, .008)
  }
}

function boot(hook: Performer, man: Performer, weight: number) {
  if (weight <= 0) return
  const ankle = hook.pivot.worldToLocal(man.at('hips', .126, .016, .027))
  ankle.sub(vec(0, -.039, .164).applyEuler(new Euler(-.34, -.91, 0, 'YXZ')))
  foot(hook, -1, [ankle.x, ankle.y, ankle.z], weight, -.34, -.91, [-.43, 1, .26])
}

export function chariot(d: Direction) {
  const open = d.cue(d.start, 'The Twins break into a run where the line turns black under the canes.')
  const pause = d.word(9, 'after a pause', 'An empty track; a brittle cane tip springs back into place.')
  const heard = d.word(9, 'hear them', 'Let the song reach the clearing before the first man shows.')
  const verse = d.word(10, 'Avast', 'The first moving shoulder beyond the reeds; the singing closes on it.')
  const shot = d.word(10, 'parted by a shot', 'A kick of the front heel on the long note; answer it a pace behind.')
  const row = d.word(11, 'hung in a row', 'The line opens enough to read each face against the next interval.')
  const early = d.word(11, 'a little in advance', 'Cecco runs ahead of the file to hear the earth clear of its own noise.')
  const listen = d.word(11, 'head to the ground', 'One ear nearly touches the track; his hand quiets every step behind him.')
  const coin = d.word(11, 'pieces of eight', 'Turn the other ear down and let the little piece swing.')
  const signal = d.word(11, 'Italian Cecco', 'Back up to one knee; signal that the small steps went east.')
  const giant = d.word(11, 'gigantic', 'A long stride up the far verge. The tallest man looks over the scout.')
  const bill = d.word(11, 'Bill Jukes', 'Bill thrusts the inked arm through the canes and frees his cuff.')
  const bag = d.word(11, 'bag of moidores', 'His grip tightens at an old memory; not for Flint would he let go.')
  const cook = d.word(11, 'Cookson', 'The cook follows with the short, rolling step of the galley.')
  const usher = d.word(11, 'Gentleman Starkey', 'Clear a speck from the pistol butt with the nail, very precisely.')
  const man = d.word(11, 'Skylights', 'Skylights gains on the right-hand stave where the way narrows.')
  const genial = d.word(11, 'bo’sun Smee', 'A friendly smile from Smee, Johnny asleep along his leg.')
  const hands = d.word(11, 'Noodler', 'Noodler turns his two hands out as though the rest of the file had theirs wrong.')
  const robt = d.word(11, 'Robt. Mullins', 'Mullins and Mason close the rear, glancing past one another.')
  const captain = d.cue(12, 'A captain at his ease. The four men carrying him can see nothing restful about it.')
  const recline = d.word(12, 'reclined', 'He settles against the old door and lets one wrist drop over the rail.')
  const lift = d.word(12, 'propelled by his men', 'The two behind take a purchase; the front pair straighten into the pull.')
  const encourage = d.word(12, 'encouraged them', 'A short forward flash of the iron; the bearers quicken together.')
  const obey = d.word(12, 'they obeyed', 'A second impatient jab answers the rear man’s flinch.')
  const curls = d.word(12, 'long curls', 'He turns his head deliberately, letting the ringlets slide over the lace.')
  const eye = d.word(12, 'forget-me-not', 'The long blue stare, inattentive to the sweating man beside him.')
  const sparks = d.word(12, 'two red spots', 'A rehearsal of the claw: a single fierce focus under the brow, then the lids lower.')
  const story = d.word(12, 'raconteur', 'A little flick of his free fingers keeps an anecdote entirely to himself.')
  const polite = d.word(12, 'most polite', 'A court bow offered to a bearer, who involuntarily ducks.')
  const apart = d.word(12, 'different cast', 'Steady the tapping boot and brush two fingers down his immaculate cuff.')
  const shy = d.word(12, 'shied at', 'He inspects his thumb, draws back sharply and takes another pull.')
  const stuart = d.word(12, 'Charles II', 'Spread the left cuff for display, a smile of recognition at the royal comparison.')
  const cigar = d.word(12, 'two cigars', 'Raise the chin to draw on both cigars. Two little columns coalesce downstream.')
  const claw = d.word(12, 'iron claw', 'The free hand rests again. The iron keeps describing a slow circle.')
  const method = d.word(13, 'Hook’s method', 'Leave the captain’s face still. The fault begins in a foot alongside the chair.')
  const lurch = d.word(13, 'lurches clumsily', 'A stumble between the two bearers; Skylights throws a hand out for purchase.')
  const lace = d.word(13, 'ruffling his lace collar', 'His left hand snags the captain’s ruff and drags it off centre.')
  const shoot = d.word(13, 'hook shoots forth', 'Send the iron itself across the gap to the button of the sailor’s shoulder tab.')
  const tear = d.word(13, 'tearing sound', 'The tab twists away from the seam. Neither man can move for a fraction of a breath.')
  const cry = d.word(13, 'screech', 'Skylights cries out once; the eyes of the next man close.')
  const kick = d.word(13, 'kicked aside', 'The right boot sweeps him out of the path of the after bearer.')
  const onwards = d.word(13, 'pirates pass on', 'Leave the sailor still among the canes; the four pairs of hands continue to carry.')
  const mouth = d.word(13, 'cigars from his mouth', 'No interruption in the twin threads of smoke.')
  const question = d.word(14, 'Which will win', 'The iron comes to rest over the arm of the chair as it goes into shadow.')

  const twins = [d.actor('twin1', 1.21, .34), d.actor('twin2', .59, .29)]
  const blades = twins.map(a => knife(d, a))
  const reed = prop(d.s, 'leaf')
  const hook = d.actor('hook', 0, 0), sailor = d.actor('skylights', 0, 0)
  const tab = epaulet(d, sailor)
  const chair = litter(d), smokeAt = smoke(d, hook)
  const crew = [...vanguard, ...rear].map((name, i) => {
    const player = d.actor(name, 0, 0)
    const distance = [6.82, 5.43, 4.33, 3.34, 2.26, -2.44, -3.48, -4.5, -5.54][i]
    const side = [-.04, -.38, .18, -.12, .33, -.03, -.32, .27, -.19][i]
    return { name, distance, side, player }
  })
  const [cecco, tall, jukes, , starkey, smee, noodler] = crew.map(c => c.player)
  const poles = chair.corners.map((corner, i) => ({ ...corner, a: d.actor(carriers[i], 0, 0, east) }))
  const pistol = prop(d.s, 'pistol'), cutlass = prop(d.s, 'cutlass')
  const van = watch(d, 'The leading footsteps'), boss = watch(d, 'The man in the chariot', true)
  d.s.view(0, 4.94, .24, 0, 1.24)

  // A press of shoulders, a stop to listen, and several brief pulls during
  // Hook's portrait. The captain and the men all inherit this one carriage.
  const course: Steps = [[open, -24.8], [verse, -24.8], [shot, -20.82], [row, -12.16],
    [early, -8.51], [listen, -8.51], [coin, -8.51], [signal, -8.39], [giant, -6.25],
    [bill, -5.61], [bag, -5.61], [cook, -4.84], [usher, -4.84], [man, -4.19],
    [genial, -3.39], [hands, -3.39], [robt, -2.83], [captain, -1.93], [recline, -1.93],
    [lift, -1.93], [encourage, -1.82], [encourage + .014, -1.08], [obey, -1.08],
    [obey + .017, -.41], [curls, -.41], [eye, -.32], [sparks, -.32],
    [story, -.17], [polite, -.17], [polite + .018, .19], [apart, .19], [shy, .27],
    [stuart, .27], [cigar, .44], [claw, .44], [method, .54], [lurch, .71], [lace, .78],
    [kick, .78], [onwards, 1.26], [mouth, 3.78], [question, 8.14], [15, 9.88]]
  const low = (p: number) => hold(p, early, listen, coin, signal)
  const prod = (p: number) => peak(p, lift, encourage, encourage + .012) +
    peak(p, obey - .011, obey, obey + .017) + .7 * peak(p, eye, sparks, story)
  const stumble = (p: number) => hold(p, lurch, lace, tear, kick)
  const flinch = (p: number) => peak(p, lace, shoot, cry)
  const courtesy = (p: number) => peak(p, story, polite, polite + .018)
  const swing = (p: number) => peak(p, cry, kick, onwards)

  d.block((p, t) => {
    for (let i = 0; i < 2; i++) {
      const a = twins[i]
      const run = ramp(t - i * .19, d.phase(open), d.phase(heard))
      creep(a, (i ? .59 : 1.21) + 16.68 * run, i * .12, 1, 4 + i)
      a.stride(16.68 * run + i * .31, 1, true)
    }
    const { x, walk } = along(d, t, course), yaw = bearing(x)
    const centre = chair.root
    const distance = travelled(x)
    const breath = .005 * sin(2.39 * t) + walk * .019 * cos(distance * 11.45)
    const height = 1.075 + breath - .034 * peak(p, recline, lift, encourage) - .013 * stumble(p)
    centre.position.set(x, height, trail(x))
    centre.rotation.y = yaw
    centre.visible = abs(x) < 18.3
    poles.forEach(({ x, z, side, end, a }, i) => {
      const f = point(centre, x, 0, z - .189)
      const duck = i === 2 ? courtesy(p) : 0
      a.visible = centre.visible
      a.place(f.x, f.z, yaw)
      a.stride(distance + .22 * side + .16 * end, walk)
      a.mood.bend = .137 + .071 * walk + .12 * prod(p) + .12 * duck
      a.mood.nod = .29 * duck
      a.mood.brow = -.41 * walk
      a.mood.flush = .39 + .14 * walk
      a.mood.jaw = .06 + .16 * walk
      a.watch(sailor, peak(p, lace, cry, onwards))
    })
    crew.forEach(({ player: a, distance, side, name }, i) => {
      const start = along(d, t - .061 * i, course)
      const lead = name === 'cecco' ? hold(p, row, early, signal, giant) * .97 : 0
      const xx = start.x + distance + lead
      const normal = bearing(xx)
      a.place(xx, trail(xx) + side, normal)
      a.visible = abs(xx) < 17.3
      a.stride(travelled(xx) + i * .159, start.walk)
      a.mood.bend = .112 * start.walk
      a.mood.swing = .31 * start.walk * cos(xx * 6.8 + i)
      a.mood.flush = .23 * peak(p, verse, shot, row)
      if (name === 'cecco') {
        const still = low(p)
        a.place(xx, trail(xx) + side, normal, .168 * still, 1.56 * still)
        a.rest(still)
        a.pose('kneel', peak(p, coin, signal, giant))
        a.mood.shake = turn(1.3, -1.3, ease(p, listen, coin)) * still
        a.mood.brow = -.49 * still
      } else if (name === 'giant') {
        a.watch(cecco)
        a.mood.tilt = .178 * peak(p, signal, giant, bill)
      } else if (name === 'bill') {
        a.pose('pull', peak(p, giant, bill, bag))
        a.mood.grief = .26 * peak(p, bill, bag, cook)
      } else if (name === 'cookson') {
        a.mood.lean = .164 * peak(p, bag, cook, usher)
      } else if (name === 'starkey') {
        a.mood.nod = .44 * peak(p, cook, usher, man)
      } else if (name === 'smee') {
        a.watch(sailor, .85)
        a.mood.smile = .61 * peak(p, man, genial, hands)
        a.mood.lids = .98 * peak(p, tear, cry, kick)
      } else if (name === 'noodler') a.pose('embrace', .72 * peak(p, genial, hands, robt))
      else a.mood.shake = (i % 2 ? -.81 : .71) * peak(p, hands, robt, captain)
    })
    const snag = stumble(p), sweep = ease(p, cry, kick), fall = ease(p, kick, onwards)
    const catchAt = point(centre, -.894 + .272 * snag + .106 * sweep, 0, -.038 + .418 * sweep)
    sailor.place(mix(catchAt.x, 1.92, fall), mix(catchAt.z, 1.94, fall), turn(yaw + .51 * snag, east, fall),
      .146 * fall, -quarter * fall, -.13 * snag + .061 * sweep * (1 - fall))
    sailor.visible = p >= kick || centre.visible
    sailor.stride(distance + .42, walk * (1 - sweep))
    sailor.rest(fall)
    sailor.mood.lean = -.12 * snag
    sailor.mood.jaw = .92 * peak(p, tear, cry, kick)
    sailor.mood.grief = .57 * peak(p, shoot, tear, kick)
    sailor.mood.lids = fall
    sailor.watch(hook, (1 - fall) * hold(p, method, lace, tear, kick))
    hook.visible = centre.visible
    hook.place(x, centre.position.z, yaw, height - .365)
    hook.pose('sit')
    hook.mood.bend = -.25 + .25 * prod(p) + .39 * courtesy(p) + .072 * flinch(p)
    hook.mood.lean = .071 * peak(p, captain, recline, lift) + .104 * flinch(p)
    hook.mood.twist = -.19 * prod(p) - .17 * flinch(p)
    hook.mood.nod = .17 * peak(p, curls, eye, sparks) - .16 * peak(p, stuart, cigar, claw)
    hook.mood.shake = -.53 * peak(p, obey, curls, eye) + .17 * peak(p, apart, shy, stuart)
    hook.mood.flush = Math.max(.76 * peak(p, eye, sparks, story), hold(p, lace, shoot, tear, kick))
    hook.mood.brow = -.43 * prod(p) - .73 * flinch(p)
    hook.mood.lids = .47 * peak(p, shy, cigar, claw)
    hook.mood.smile = .28 * courtesy(p) + .21 * peak(p, shy, stuart, cigar)
    hook.mood.pupil = 2.5 - .74 * hook.mood.flush
    hook.watch(poles[2].a, prod(p) + courtesy(p))
    hook.watch(sailor, hold(p, lurch, lace, tear, kick))
    hook.watch(vec(x + 5, 1.77, trail(x + 5)), ease(p, kick, onwards))
  })
  d.contact((p, t) => {
    blades.forEach(place => place(1))
    reed.rotation.set(.87 - .8 * ease(p, pause, heard), -.13, -.06 + .1 * sin(t * 9) * peak(p, pause, heard, verse))
    reed.position.set(.53, .063, .21)
    const probe = low(p)
    if (probe) {
      cecco.hand('left', cecco.local(.23, 1.45, -.117), probe, .12, .02, vec(0, -1, 0))
      cecco.hand('right', cecco.local(-.42, 1.38, -.108), probe, .13, .02, vec(0, -1, 0))
    }
    const signalHand = peak(p, coin, signal, giant)
    cecco.hand('left', cecco.local(.25, 1.08, .54), signalHand, .72, .03)
    tall.hand('left', tall.local(.15, 1.47, .31), peak(p, signal, giant, bill), .31)
    jukes.hand('right', jukes.local(-.24, 1.04, .31), peak(p, bill, bag, cook), 1)
    pin(pistol, starkey, 'hips', [-.221, .092, .107], 1.45)
    starkey.hand('right', pistol.position, peak(p, cook, usher, man), .47, .1)
    pin(cutlass, smee, 'hips', [-.243, .091, .132], PI + .37)
    smee.hand('right', cutlass.position, .92)
    for (const side of [-1, 1]) {
      noodler.hand(side > 0 ? 'left' : 'right', noodler.local(side * .32, 1.24, .28),
        peak(p, genial, hands, robt), .24, .08, vec(0, 1, .21))
    }
    // Keep the knuckle line parallel to each yoke even on a bend. The
    // fingers curl under the served bar instead of running along its axis.
    const palm = vec(0, 0, 1).applyQuaternion(chair.root.quaternion)
    const fingers = vec(0, -1, .21).applyQuaternion(chair.root.quaternion)
    poles.forEach(({ a, left, right }) => {
      a.hand('left', point(left), 1, 1, .96, palm, fingers)
      a.hand('right', point(right), 1, 1, .96, palm, fingers)
    })
    hook.part('Hook holder').visible = true
    const reach = prod(p), liftHand = peak(p, sparks, story, polite)
    const display = peak(p, apart, shy, stuart) + peak(p, shy, stuart, cigar)
    const circle = hold(p, cigar, claw, method, lurch)
    const raised = peak(p, obey, curls, eye)
    hook.hand('left', hook.local(.318 - .128 * display, .616 + .23 * liftHand + .43 * display,
      .178 + .28 * liftHand + .17 * display), 1, .14 + .33 * display, .073)
    hook.hand('right', hook.local(-.325 - .088 * reach - .09 * circle * cos(t * 2), .641 + .31 * reach +
      .137 * raised + .24 * circle + .076 * circle * sin(t * 2), .21 + .284 * reach), 1)
    const caught = hold(p, lurch, lace, shoot, tear)
    // The outer picots are attached to the yoke. A neck anchor would
    // slip several centimetres as Hook turns to see what caught him.
    if (caught) sailor.hand('left', hook.at('chest', -.18, .252, .016), caught, .18)
    const twist = peak(p, shoot, tear, cry)
    const button = tab(twist)
    clasp(hook, button, hold(p, lace, shoot, tear, cry))
    boot(hook, sailor, swing(p))
    smokeAt(t, peak(p, stuart, cigar, claw))
  })
  d.after(p => {
    van(twins[1].visible ? twins[1] : !cecco.visible ? point(reed, 0, .24, 0) : p < giant ? cecco :
      p < bill ? tall : p < cook ? jukes : p < usher ? crew[3].player : p < man ? starkey :
        p < genial ? sailor : p < hands ? smee : p < robt ? noodler : crew[7].player)
    boss(p < lace || p > kick ? hook : hook.at('Hook point', 0, .22))
  })
}
