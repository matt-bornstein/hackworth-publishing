import { Quaternion } from 'three'
import { type Direction, type Performer, ease, hold, mix, peak, point, turn, vec } from '../direction'
import { animal } from '../fauna'
import { prop } from '../props'
import { ink, joint, work } from '../props/bench'
import { kindling, knife, pin, quiver } from './gear'
import { along, bearing, boys, east, six, trail, travelled, watch, type Steps } from './steps'

const { PI, sin, cos } = Math

export function creep(a: Performer, x: number, side: number, walk: number, i: number) {
  const arc = travelled(x)
  a.place(x, trail(x) + side, bearing(x))
  a.visible = Math.abs(x) < 17
  a.stride(arc + .123 * i, walk)
  a.mood.bend = .12 + (.134 + .039 * sin(i)) * walk
  a.mood.lean = .039 * sin(arc * 7 + i)
  a.mood.swing = .31 * walk * sin(arc * 6.4 + 2 * i)
}

export function cane(d: Direction) {
  const open = d.cue(d.start, 'A small sleeper on a leaf stirs before anybody guesses who is coming.')
  const wake = d.word(1, 'woke into life', 'The cub raises its chin at a stir in the cane; its mother catches the sound.')
  const quiet = d.cue(2, 'Remember the unhurried island; even the first boy has dropped his guard.')
  const morning = d.word(2, 'an hour longer', 'Cobweb goes straight back to sleep. Mab stretches on the other side of the trail.')
  const young = d.word(2, 'attend to their young', 'The old wolf washes a muzzle while the cub tries to climb into the hollow of her neck.')
  const supper = d.word(2, 'feed heavily', 'Two walkers break off their midday meal; pass the last fruit across.')
  const meet = d.word(2, 'when pirates and lost boys meet', 'Tootles and the bo’sun recognise one another across the track.')
  const snub = d.word(2, 'bite their thumbs', 'Two contemptuous thumbs; neither will be the first to smile.')
  const signal = d.word(2, 'coming of Peter', 'The truce ends. Smee goes east with a backward look; the sleepers take wing.')
  const ear = d.word(2, 'ear to the ground', 'Tootles folds towards the path, then beckons to the others behind him.')
  const out = d.word(3, 'looking for Peter', 'Search the upper leaves; the leader backs into the shade before venturing out.')
  const hunt = d.word(3, 'looking for the lost boys', 'The bo’sun rounds away; the last two trackers take a different bend.')
  const round = d.word(3, 'round and round', 'Close every interval in the file to a step and a reach.')
  const greet = d.word(4, 'greet their captain', 'Nibs rehearses a jaunty salute; the Twins look from one hand to the other.')
  const size = d.word(4, 'growing up', 'Curly makes himself very small at the thought of Peter’s rule.')
  const count = d.word(4, 'counting the twins as two', 'Break the pair for a moment; a look across the gap, close it again.')
  const steal = d.word(4, 'steal by in single file', 'Slip into the light one after the other, toes first, keeping the knees loose.')
  const haft = d.word(4, 'hand on his dagger', 'Six right hands close down on their belt knives.')
  const coats = d.word(5, 'skins of the bears', 'Brush burrs out of the bearskin at the elbow, proud of the thick coat.')
  const slip = d.word(5, 'when they fall', 'The first Twin catches himself on his brother before his feet can run away with him.')
  const sure = d.word(5, 'sure-footed', 'The pair test the ground beside the print, then put all their weight on it.')
  const first = d.word(6, 'Tootles', 'Let Tootles come level with the broken cane. The others wait for him.')
  const miss = d.word(6, 'stepped round the corner', 'He strays into a little side path for firewood and looks the wrong way.')
  const wood = d.word(6, 'gather a few sticks', 'Down with a free hand; close it on the forks and heave the bundle to his side.')
  const late = d.word(6, 'when he returned', 'A glimpse over the shoulder: too late again. Nibs brushes away the marks left in the path.')
  const kind = d.word(6, 'sweetened it', 'Tootles comes back to help collect the last twig; a shy half-smile for Nibs.')
  const care = d.word(6, 'Take care', 'He sets the wood aside, listens to empty air, puts out one uncertain foot.')
  const tool = d.word(6, 'looking for a tool', 'A point of light high in the reeds makes a pass above that one boy.')
  const warn = d.word(6, '’Ware Tinker Bell', 'The light slips beyond the canes before he thinks to turn his head.')
  const knuckle = d.word(7, 'biting his knuckles', 'He goes on with the knuckles of his left hand at his mouth.')
  const merry = d.word(8, 'Nibs', 'Nibs slips into his place with a flourish borrowed from a fencing master.')
  const heft = d.word(8, 'followed by Slightly', 'Slightly draws his knife and presents the last rough edge of his whistle.')
  const cut = d.word(8, 'cuts whistles', 'Shave the last curl off the bell and return the blade to its frog.')
  const tune = d.word(8, 'dances ecstatically', 'Six stops under the fingers, one little cross-step on his own tune.')
  const nose = d.word(8, 'nose an offensive tilt', 'Finish the flourish with the nose in the air.')
  const fourth = d.word(8, 'Curly is fourth', 'Make room for Curly, who thinks he is safely at the back.')
  const stern = d.word(8, 'Peter said sternly', 'In recollection the captain drops across the path to give the command.')
  const forth = d.word(8, 'Stand forth', 'Curly springs a pace out of file before he even hears the charge.')
  const guilty = d.word(8, 'whether he has done it', 'He holds out empty palms, searches them, and slips shamefacedly back.')
  const last = d.word(8, 'Last come the Twins', 'First one, then the other; let their heads almost touch.')
  const wrong = d.word(8, 'wrong one', 'Each points to the other and hastily retracts the finger.')
  const apology = d.word(8, 'keeping close together', 'Shoulder follows shoulder towards the dark without quite keeping step.')
  const cast = six(d)
  const { tootles, nibs, curly, slightly, twin1, twin2 } = cast
  const smee = d.actor('smee', .96, .36, -east)
  const peter = d.actor('peter', 0, -2), tink = d.actor('tink', 0, 0)
  const fairies = [d.actor('mab', 0, 0), d.actor('cobweb', 0, 0)]
  const trackers = [d.actor('scout', 0, 0), d.actor('leanWolf', 0, 0)]
  const mother = animal(d.s, 'wolf'), cub = animal(d.s, 'whelp')
  const fruit = joint(d.s.live, 'Last of the meal')
  work(fruit, 'A ripe windfall and a broken stalk', 'leaf', m => {
    m.bead(ink(0xc57936), [0, 0, 0], [47, 52, 42], 28, 17)
    m.tube(ink(0x6d482e), [[0, 41, 0], [-2, 55, 0], [-7, 62, 1]], [3, 2], 8, 7)
    m.bead(ink(0x70802b), [9, 55, 1], [14, 3, 6], 13, 8)
  })
  const blade = boys.map(name => knife(d, cast[name]))
  const { sling } = quiver(d, tootles)
  const pipe = prop(d.s, 'flute'), sticks = kindling(d)
  const shaving = joint(d.s.live, 'Last curl of sapwood')
  work(shaving, 'A shaving from the whistle', 'oak', m => {
    for (const side of [-1, 1]) m.patch(ink(0xeac48d), 38, 4, (u, v) => {
      const r = 4.9 + 4.6 * u + .33 * side
      return [r * cos(8.7 * u), 17.3 * u + v * 4, r * sin(8.7 * u)]
    }, false, side < 0)
  })
  const leaves = fairies.map(() => prop(d.s, 'leaf'))
  const island = watch(d, 'The awakening island'), leaders = watch(d, 'Six in single file', true)
  d.s.view(0, 4.82, 0, .18, 1.02)

  // Their speeds agree on the open stretch. Each boy finds his own
  // place to wait in the long stillness of Tootles' portrait.
  const head: Steps = [[open, -.62], [signal, -.62], [ear, -.3], [out, -.3], [hunt, -2.54],
    [round, -2.54], [greet, -1.85], [size, -1.85], [count, -1.46], [steal, -1.46],
    [haft, -.62], [coats, -.62], [slip, -.17], [sure, -.17], [first, .23],
    [miss, .23], [wood, 1.06], [late, 1.06], [kind, .38], [care, .38],
    [tool, .79], [warn, .79], [knuckle, 1.37], [merry, 2.66], [fourth, 10.8], [last, 17.4]]
  const next: Steps[] = [
    [[warn, -.9], [knuckle, -.21], [merry, .21], [cut, 1.43], [tune, 1.56], [nose, 5.7], [last, 13.1], [wrong, 17.25]],
    [[warn, -1.96], [merry, -.98], [cut, -.03], [tune, .26], [tune + .071, .26], [nose, 1.31], [fourth, 1.32],
      [stern, 3.53], [guilty, 6.25], [last, 7.48], [apology, 17.32]],
    [[warn, -3.02], [merry, -2.03], [cut, -1.42], [tune, -1.04], [nose, -.38],
      [fourth, .08], [forth, .08], [guilty, .32], [last, 2.17], [wrong, 5.39], [apology, 12.6], [9, 15.8]],
    [[warn, -4.13], [cut, -2.69], [nose, -1.62], [stern, -1.21], [guilty, -1.21],
      [last, -.1], [wrong, .23], [apology, .57], [9, 1.21]],
    [[warn, -4.79], [cut, -3.35], [nose, -2.37], [stern, -1.86], [guilty, -1.86],
      [last, -.88], [wrong, -.36], [apology, .07], [9, .59]],
  ]
  const playing = (p: number) => hold(p, cut, tune, tune + .054, nose)

  d.block((p, t) => {
    const signalAt = d.phase(signal)
    smee.route(p, [open, .96, .36, -east], [meet, .96, .36, -east],
      [snub, .28, .32, -east], [signal, .28, .32, -east], [ear, 4.48, 1.09, east], [out, 9, .25, east], [hunt, 17.2, -.54, east])
    smee.visible = p < hunt
    smee.watch(tootles, 1 - d.u(p, signal, out))
    smee.mood.smile = .47 * peak(p, meet, snub, signal)
    smee.mood.bend = .11 * (1 - ease(p, quiet, meet))
    fairies.forEach((a, i) => {
      const fly = ease(t, signalAt + i * .38, signalAt + 2.2 + i * .38)
      const stretch = i ? peak(p, morning, young, supper) : peak(p, open, wake, quiet)
      const x = i ? -.41 : 1.35, z = 1.38 + .43 * i
      leaves[i].position.set(x - .065, .022, z)
      leaves[i].rotation.set(.028, 0, -.5 * PI)
      a.place(x + 1.25 * fly, z - 2.21 * fly, east, .047 + 4.5 * fly + .039 * stretch, (fly - 1) * 1.42)
      a.visible = fly < 1
      a.mood.glow = .8 * stretch + .94 * fly
      a.rest(1 - fly - .32 * stretch)
      a.fly(fly, .82)
      a.mood.lids = 1 - fly - .61 * stretch
    })
    trackers.forEach((a, i) => {
      const pass = peak(p, young, supper, meet), away = d.u(p, signal, hunt)
      a.place(2.48 + i * .68 + 9.3 * away, -1.47 + .42 * i + .87 * away, turn(i ? -east : east, east, away))
      a.visible = p < hunt
      a.stride(away * 9.3)
      a.pose('kneel', 1 - d.u(p, signal, ear))
      a.watch(trackers[1 - i], 1 - away)
      a.mood.nod = .13 * pass * (i ? -1 : 1)
    })
    const wakeWolf = d.u(p, open, wake)
    const wash = peak(p, morning, young, supper)
    const flee = d.u(p, signal, round)
    mother.root.position.set(-1.38 - 14 * flee, 0, 1.57 - .45 * flee)
    mother.root.rotation.y = -east + .55 * wash
    cub.root.position.set(-2.51 - 14 * flee + wash * .22, 0, 1.92 - .7 * flee)
    cub.root.rotation.y = turn(east, -east, ease(flee, 0, .11))
    mother.root.visible = cub.root.visible = p < round
    mother.sample({ phase: t, sleep: 1 - wakeWolf, crouch: 1 - ease(p, meet, signal),
      walk: ease(flee, 0, .11), stride: 14 * flee / .92, pitch: .28 * wash, bite: .32 * wash })
    cub.sample({ phase: t, sleep: 1 - wakeWolf, tail: .8, walk: wash + ease(flee, 0, .11),
      stride: (14 * flee - .22 * wash) / .39, pitch: -.42 * wash, bite: .36 * wash })

    const h = along(d, t, head)
    boys.forEach((name, i) => {
      const a = cast[name]
      const jog = along(d, t - .215 * i, head)
      const space = i === 5 ? 4.85 : i * 1.06
      const gap = i === 5 ? .39 * peak(p, size, count, steal) : 0
      const march = !i ? h : p >= warn ? along(d, t, next[i - 1]) :
        { x: Math.min(.16, jog.x) - space - gap, walk: jog.x > .16 ? 0 : jog.walk }
      const side = i === 3 ? .935 * hold(p, forth, forth + .013, guilty, last)
        : i === 4 ? -.23 * peak(p, coats, slip, sure) : i === 5 ? .12 : 0
      creep(a, march.x, side, march.walk, i)
      a.mood.nod = -.29 * peak(p, ear, out, hunt) + .13 * peak(p, count, steal, haft)
      if (i) a.watch(cast[boys[i - 1]], .7)
    })
    const lift = hold(p, wood, late, kind, care)
    const low = peak(p, miss, wood, late) + peak(p, kind, care, tool)
    const listen = peak(p, signal, ear, out)
    if (p >= miss && p < care) {
      // Separate the bend from the walk: turn into the side path, plant
      // the last heel, stoop, lift, then turn back with the sticks.
      tootles.route(p, [miss, .23, trail(.23), bearing(.23)],
        [wood - .046, 1.06, -.82, PI], [late, 1.06, -.82, PI],
        [late + .023, 1.06, -.82, -.57], [late + .068, .38, trail(.38), -.57],
        [kind, .38, trail(.38), bearing(.38)], [care, .38, trail(.38), bearing(.38) - 1.54])
    } else tootles.place(h.x, trail(h.x) + .35 * (1 - ease(p, signal, ear)),
      bearing(h.x) - 1.54 * peak(p, kind, care, tool))
    tootles.pose('kneel', listen)
    tootles.pose('crouch', low)
    tootles.mood.bend += .65 * low + .77 * listen
    tootles.mood.tilt = -.31 * listen
    tootles.mood.smile = -.29 * peak(p, first, late, kind) + .35 * peak(p, late, kind, care)
    tootles.mood.grief = .31 * hold(p, warn, knuckle, merry, cut)
    if (p < signal) tootles.watch(smee)
    else if (p >= late && p < kind) tootles.watch(nibs, lift)
    else if (p > tool) tootles.watch(vec(3, 3, -1), peak(p, tool, warn, knuckle))
    nibs.pose('kneel', peak(p, wood, late, kind))
    nibs.mood.smile = .6 * peak(p, knuckle, merry, tune)
    nibs.pose('reach', peak(p, warn, merry, tune))
    slightly.pose('dance', playing(p))
    slightly.mood.nod -= .44 * peak(p, tune, nose, fourth)
    slightly.mood.smile = .48 * playing(p)
    curly.pose('crouch', .71 * peak(p, greet, size, count))
    curly.pose('jump', peak(p, forth, forth + .014, forth + .042))
    curly.mood.brow = .72 * peak(p, stern, forth, guilty)
    curly.watch(peter, hold(p, stern, forth, guilty, last))
    twin1.mood.lean -= .37 * peak(p, coats, slip, sure)
    twin2.mood.lean += .23 * peak(p, coats, slip, sure)
    twin1.watch(twin2, hold(p, last, wrong, apology, 9))
    twin2.watch(twin1, hold(p, last, wrong, apology, 9))
    const image = hold(p, stern, forth, guilty, last)
    peter.visible = image > 0
    peter.place(.65, -1.62, -.27, .31 + 4.17 * (1 - image), -.09)
    peter.fly(1, .24)
    peter.pose('argue', image, d.u(p, stern, guilty))
    peter.watch(curly)
    const seek = d.u(p, care, warn)
    tink.visible = seek > 0 && seek < 1
    tink.place(9 - seek * 15, -1.57 + .74 * sin(PI * seek), -east, 3.64 + .46 * cos(t * 2.5), 1.17)
    tink.fly(1, .49)
    tink.watch(tootles)
  })
  d.contact(p => {
    const salute = peak(p, round, greet, size)
    const bite = hold(p, meet, snub, signal - .024, signal)
    const curl = hold(p, warn, knuckle, merry, cut)
    const help = peak(p, coats, slip, sure)
    const play = playing(p)
    const palms = peak(p, forth, guilty, last)
    const whittle = peak(p, heft, cut, mix(cut, tune, .71))
    const blades = blade.map((place, i) => place(ease(p, steal, haft) * (1 - (i === 2 ? play : i === 3 ? palms : 0))))
    sling()
    if (bite) for (const a of [smee, tootles]) a.hand('left', a.at('lips', .027, -.028, .051), bite, .81)
    if (trackers[0].visible) {
      const take = ease(p, young, supper)
      const shared = vec(2.8, .75, -1.23)
      const offer = hold(p, morning, young, supper, meet)
      const from = trackers[0].hand('right', shared, offer, .69)
      const to = trackers[1].hand('left', shared, offer, .69)
      fruit.position.lerpVectors(from, to, take)
    }
    fruit.visible = trackers[0].visible
    if (salute > 0) nibs.hand('right', nibs.at('eyeR', 0, .063, .036), salute, .11)
    if (help > 0) twin1.hand('left', twin2.at('armL', .021, -.07), help, .34)
    if (curl > 0) tootles.hand('left', tootles.at('lips', .02, -.032, .037), curl, .89)
    if (palms > 0) {
      curly.hand('left', curly.local(.17, .94, .34), palms, .11)
      curly.hand('right', curly.local(-.17, .94, .34), palms, .1)
    }
    for (const [a, b] of [[twin1, twin2], [twin2, twin1]]) {
      const point = peak(p, last, wrong, apology)
      if (point) a.hand('left', b.at('chest'), point, .73, 0)
    }
    if (p >= wood && p < care) {
      const height = hold(p, wood, late, kind, care)
      const hand = tootles.local(.23, .842, .11)
      const ground = p < late ? vec(.87, .026, -1.144) : vec(.49, .026, .48)
      const grip = tootles.hand('left', ground.clone().lerp(hand, height), 1, .84)
      sticks.position.copy(ground).lerp(grip, ease(height, 0, .1))
      sticks.rotation.set(.37 * height, tootles.yaw, .12 * height)
    } else {
      if (p < wood) sticks.position.set(.87, .026, -1.144)
      else sticks.position.set(.49, .026, .48)
      sticks.rotation.set(0, p < wood ? PI : -.21, 0)
    }
    if (p >= late && p <= kind) nibs.hand('left', nibs.local(.16, .041, .52), peak(p, late, mix(late, kind, .4), kind), .13)
    pin(pipe, slightly, 'hips', [.205, .059, .15], .08)
    shaving.visible = p >= cut && p <= tune
    if (whittle) {
      pipe.position.lerp(slightly.local(.13, 1.18, .36), whittle)
      pipe.rotation.set(-1.02 * whittle, slightly.yaw, .48 * whittle, 'YXZ')
      slightly.hand('left', pipe.position, whittle, .61)
      const work = point(pipe, -.009, -.133, .004)
      const edge = blades[2]
      const cutAt = slightly.local(-.051, 1.095, .389)
      edge.position.lerp(cutAt, whittle)
      edge.quaternion.slerp(new Quaternion().setFromUnitVectors(vec(0, 1, 0), work.sub(cutAt).normalize()), whittle)
      slightly.hand('right', edge.position, 1, .93)
    }
    if (shaving.visible) {
      const u = d.u(p, cut, tune)
      shaving.position.copy(point(pipe, -.009, -.133, .004)).lerp(vec(.48, .008, .19), u)
      shaving.rotation.set(2.4 * u, 1.33 * u, 3.2 * u)
    }
    if (play) {
      const lips = slightly.at('lips', 0, 0, .012)
      pipe.rotation.set(-.78 * play, slightly.yaw, .08, 'YXZ')
      const target = lips.sub(vec(0, .11, 0).applyQuaternion(pipe.quaternion))
      pipe.position.lerp(target, play)
      slightly.hand('left', pipe.position, play, .58)
      slightly.hand('right', pipe.localToWorld(vec(0, -.067, 0)), play, .51, .41 + .14 * sin(d.phase(p) * 17))
    }
  })
  d.after(p => {
    island(p < morning ? fairies[0] : p < supper ? mother.jaw.getWorldPosition(vec(0, .15, 0)) : p < meet ? trackers[0] : tootles)
    leaders(p < merry ? tootles : p < cut ? nibs : p < fourth ? slightly : p < last ? curly : twin1)
  })
}
