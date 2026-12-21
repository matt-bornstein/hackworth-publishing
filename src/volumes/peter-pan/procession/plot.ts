import type { SkinnedMesh } from 'three'
import { ease, hold, peak, point, ramp, turn, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import { hatchet, knife } from './gear'
import { johnny } from './pirates'
import { along, clasp, east, foot, watch, type Wood } from './steps'

const { PI, sin, cos } = Math

export function plot(d: Direction, set: Wood) {
  const open = d.cue(d.start, 'Stay on either side of the closed chimney. Smee has been doing some listening of his own.')
  const away = d.word(55, 'Peter Pan’s from home', 'The bo’sun whispers down towards the mushroom, then straightens, a little alarmed.')
  const fiddle = d.word(55, 'fidgeting', 'Rock the knuckle guard with the thumb. The steel clicks against its keeper.')
  const nod = d.word(56, 'nodded', 'One slow nod, eyes cast down the line of the seven doors.')
  const think = d.word(56, 'lost in thought', 'He tries a thought, discards it, steps round to the near side of the vent.')
  const smile = d.word(56, 'curdling smile', 'It starts at one corner of the mouth. Smee has seen the sign before.')
  const beg = d.word(56, 'Unrip your plan', 'Smee steps into the confidence and pulls at an imaginary seam.')
  const returnTo = d.word(57, 'return to the ship', 'The route back is traced through the trees with a single finger.')
  const teeth = d.word(57, 'through his teeth', 'Put the men face to face. The words come out tightly between the teeth.')
  const bake = d.word(57, 'large rich cake', 'Describe the circumference of a cake in the air between them.')
  const thickness = d.word(57, 'jolly thickness', 'Flat palm below, iron above. Increase the measure until even Smee is impressed.')
  const sugar = d.word(57, 'green sugar', 'A pinch of bright sugar sifted over that imaginary iced surface.')
  const room = d.word(57, 'one room below', 'A finger points through the earth. Only one room because only one flue.')
  const doors = d.word(57, 'door apiece', 'A sweep from the nearest split to the farthest, a wasteful seven doors.')
  const mother = d.word(57, 'no mother', 'The hands come together briefly, as though over a cradle.')
  const shore = d.word(57, 'Mermaids’ Lagoon', 'Carry the cake over the imaginary lagoon and let it rest on dry ground.')
  const swim = d.word(57, 'swimming about', 'Smee tries a single breaststroke without disturbing the plan.')
  const eat = d.word(57, 'gobble it up', 'Hook snatches a great piece and mimes the first mouthful.')
  const damp = d.word(57, 'rich damp cake', 'His fingers meet a sticky resistance. Smee sees the joke.')
  const burst = d.word(57, 'burst into laughter', 'Now he really laughs, knees slack and shoulders heaving.')
  const triumph = d.word(57, 'Aha', 'An open palm and the most innocent smile of the evening.')
  const admire = d.word(58, 'admiration', 'Smee slowly rises onto the balls of his feet as the enormity of the plan sinks in.')
  const policy = d.word(59, 'prettiest policy', 'The two take a measure of one another and clear a space for a turn.')
  const reel = d.word(59, 'danced', 'Hook’s crook to the bo’sun’s open hand; round they go, first easy and then fast.')
  const verse = d.word(60, 'Avast', 'Change hands on the upbeat. The one with the higher voice takes the lower step.')
  const overtook = d.word(60, 'overtook', 'Bring the high boot through, ready to stamp on the last line.')
  const cutoff = d.word(60, 'when you', 'Stop the reel on the unfinished word. No final stamp, no final rhyme.')
  const still = d.word(61, 'stilled them', 'The two hands part in silence. The suspended boot has not moved.')
  const tiny = d.word(61, 'tiny sound', 'Something measures the silence at the far edge of the clearing.')
  const louder = d.word(61, 'more distinct', 'Smee sees his captain hearing it, but still cannot place it.')
  const ticks = d.cue(62, 'Four ticks: a tremor in the cuff first, then in the raised leg.')
  const dread = d.word(63, 'shuddering', 'All the weight remains on one heel; even the feather shivers.')
  const recognise = d.word(64, 'crocodile', 'The eye finds the reptile. Take in one great breath.')
  const bolt = d.word(64, 'bounded away', 'Hook releases his foot with a bound and turns east before he lands.')
  const follow = d.word(64, 'followed', 'The bo’sun is a stride late. His hand is on Johnny, but he runs.')
  const beast = d.word(65, 'indeed the crocodile', 'The full length of the creature unfolds behind them, moving purposefully after the heels.')
  const past = d.word(65, 'had passed', 'Above her the lookouts pass behind the other pirates, looking only along their trail.')
  const glide = d.word(65, 'oozed on', 'She lowers her head into Hook’s wake. The jaws close on air, not the men.')

  const hook = d.actor('hook', 3.735, .55, -east - .49), smee = d.actor('smee', 1.95, .55, east + .73)
  const sword = johnny(d, smee)
  const croc = animal(d.s, 'crocodile')
  const line = (['bill', 'giant', 'panther', 'scout', 'leanWolf', 'sentinel', 'guard', 'lily'] as const)
    .map(name => {
      const a = d.actor(name, 0, 0)
      return { a, blade: knife(d, a), axe: name === 'lily' ? hatchet(d, true) : null }
    })
  const policyMark = watch(d, 'The plan for the cake'), clock = watch(d, 'The ticking pursuer', true)
  d.s.view(.63, 6.05, 2, .92, 1.24)
  const tick = d.phase(tiny)
  const dance = (p: number) => hold(p, policy, reel, cutoff, still)
  const spin = (p: number) => 2 * PI * (d.u(p, reel, verse) * .24 + d.u(p, verse, cutoff) * .76)
  const pause = (p: number) => hold(p, overtook, cutoff, recognise, bolt)
  const shudder = (p: number) => hold(p, louder, ticks, dread, bolt)
  const release = (p: number) => peak(p, recognise, bolt, follow)
  const relish = (p: number) => peak(p, eat, damp, burst)
  const laugh = (p: number) => peak(p, damp, burst, triumph)
  const alarm = (p: number) => ease(p, still, ticks)
  const world = (p: number) => hold(p, sugar, room, doors, mother)
  d.block((p, t) => {
    const grin = hold(p, think, smile, beg, teeth)
    const circle = spin(p)
    const waltz = dance(p) * (1 - pause(p))
    const startled = alarm(p)
    const tremble = .037 * shudder(p) * sin((t - tick) * 22)
    const catchAir = release(p)
    const leave = ease(p, recognise, bolt)
    const legs = along(d, t, [[recognise, 1.38], [bolt, 2.03], [follow, 4.2], [beast, 8.3], [past, 11.15]])
    const late = along(d, t, [[bolt, .26], [follow, 1.63], [beast, 5.81], [past, 9.57], [glide, 11.15]])
    if (p < reel) {
      hook.route(p, [open, 3.735, .55, -east - .49], [fiddle, 3.735, .55, -east],
        [think, 3.49, 1.29, -.94], [smile, 2.7, 1.62, -1.97], [beg, 2.32, 1.54, -1.94],
        [teeth, 2.07, 1.47, -1.8], [room, 2.18, 1.48, -2.41], [doors, 2.17, 1.32, -1.85],
        [mother, 2.06, 1.37, -1.77], [shore, 2.02, 1.72, -1.42],
        [burst, 2.04, 1.7, -1.63], [policy, 1.92, 1.59, -east], [reel, 1.38, 1.66, -east])
      smee.route(p, [open, 1.95, .55, east + .73], [nod, 1.83, .68, east],
        [think, 1.24, .8, 1.02], [beg, 1.37, 1.12, 1.17], [bake, .97, 1.22, 1.29],
        [shore, 1.04, 1.29, 1.16], [burst, 1.06, 1.49, 1.42],
        [policy, .73, 1.53, 1.49], [reel, .26, 1.66, east])
    } else if (p < recognise) {
      hook.place(.82 + .56 * cos(circle), 1.66 + .56 * sin(circle), -east - circle - .71 * startled)
      smee.place(.82 - .56 * cos(circle), 1.66 - .56 * sin(circle), east - circle - .84 * startled)
      hook.pose('dance', waltz, d.u(p, reel, cutoff))
      smee.pose('dance', waltz, d.u(p, reel, cutoff))
    } else {
      hook.place(legs.x, 1.66 + .84 * leave, turn(-east - .71, east, leave), .28 * catchAir)
      smee.place(late.x, 1.66 + 1.44 * ease(p, bolt, follow), turn(east - .84, east, ease(p, bolt, follow)))
      hook.stride(legs.x - 1.38, legs.walk, true)
      smee.stride(late.x - .26, late.walk, true)
      hook.pose('jump', catchAir)
      hook.visible = p < past
      smee.visible = p < glide
    }
    hook.mood.nod = .23 * peak(p, fiddle, nod, think) - .19 * laugh(p) + tremble
    hook.mood.shake = .31 * peak(p, nod, think, smile) - .48 * peak(p, louder, dread, recognise)
    hook.mood.lean = .12 * waltz * sin(circle * 3) + tremble
    hook.mood.bend = .14 * peak(p, returnTo, teeth, bake) + .29 * peak(p, mother, shore, swim) +
      .178 * laugh(p) * (1 + .39 * sin(t * 14)) + .26 * legs.walk
    hook.mood.smile = .65 * grin + .46 * relish(p) + .72 * laugh(p) + .64 * waltz
    hook.mood.lids = .28 * grin + .32 * laugh(p)
    hook.mood.jaw = .42 * laugh(p) + .16 * pause(p)
    hook.mood.grief = .51 * shudder(p)
    hook.mood.brow = .63 * pause(p)
    hook.mood.wind = tremble * 11 + legs.walk * .48
    hook.mood.pupil = 2.37 + .74 * startled
    smee.mood.nod = .19 * peak(p, sugar, room, doors) + .16 * peak(p, triumph, admire, policy)
    smee.mood.tilt = -.19 * peak(p, fiddle, nod, think) - .29 * pause(p)
    smee.mood.bend = .32 * peak(p, open, away, fiddle) + .27 * peak(p, shore, swim, eat) + .21 * late.walk
    smee.mood.brow = .47 * peak(p, think, smile, returnTo) + .52 * pause(p)
    smee.mood.smile = .57 * hold(p, smile, beg, overtook, cutoff)
    smee.mood.jaw = .19 * peak(p, triumph, admire, policy)
    if (p < cutoff) {
      hook.watch(smee, 1 - world(p))
      hook.watch(vec(set.trees.twin2.x, 1.08, set.trees.twin2.z), world(p))
      smee.watch(hook)
    } else {
      hook.watch(croc.jaw, 1 - leave)
      smee.watch(hook)
    }
    const chase = along(d, t, [[tiny, -15], [louder, -7.5], [ticks, -6.4],
      [dread, -5.09], [recognise, -3.02], [bolt, -2.29], [follow, -1.47], [beast, -.16], [past, 2.51], [glide, 5.42], [66, 7.36]])
    croc.root.visible = p >= tiny
    croc.root.position.set(chase.x, 0, 2.78 + .108 * sin(chase.x))
    croc.root.rotation.y = east
    croc.sample({ phase: t - tick, walk: chase.walk, stride: chase.x / 1.19, tick: 1,
      bite: .14 + .52 * peak(p, beast, past, glide), crouch: .27 * ease(p, past, glide), turn: .18 * pause(p) })
    line.forEach(({ a }, i) => {
      const run = ramp(t - .24 * i, d.phase(follow), d.phase(66) - 2.4)
      const x = -16.42 + 33 * run - .47 * i
      a.place(x, -1.45 + .26 * sin(i * 4.46 + run), east)
      a.visible = run > 0 && x < 10
      a.stride(33 * run + .4 * i, 1, true)
      a.mood.bend = i === 2 ? .41 : .06
      if (i > 0) a.watch(line[i - 1].a, .78)
    })
  })
  d.contact((p, t) => {
    const guard = peak(p, away, fiddle, nod)
    sword(.17 * guard, .36 * guard * sin(17 * t), guard)
    // The words of the plan have their normal vowel timing, but the jaw
    // barely opens. Release the teeth before the unguarded burst of laughter.
    const grit = hold(p, beg, returnTo, damp, burst)
    if (grit) {
      const face = hook.part('Face') as SkinnedMesh
      const shapes = face.morphTargetInfluences!, id = face.morphTargetDictionary!
      shapes[id.speak] *= 1 - .58 * grit
      shapes[id.round] *= 1 - .37 * grit
    }
    line.forEach(({ a, blade, axe }) => {
      blade(1)
      if (axe) {
        axe.position.copy(a.hand('left', a.local(.23, 1.08, .19)))
        axe.visible = a.visible
        axe.rotation.set(1.84, a.yaw, .13, 'YXZ')
      }
    })
    const openSeam = peak(p, smile, beg, returnTo)
    const circle = peak(p, teeth, bake, thickness), depth = peak(p, bake, thickness, sugar)
    const sweep = peak(p, room, doors, mother), holdCake = peak(p, mother, shore, swim)
    const splash = peak(p, shore, swim, eat), delight = peak(p, triumph, admire, policy)
    for (const k of [-1, 1] as const) {
      const side = k > 0 ? 'left' : 'right'
      smee.hand(side, smee.local(k * .32, 1.31, .23), openSeam, .85)
      smee.hand(side, smee.local(k * .54, 1.29, .17), splash, .12)
      hook.hand(side, hook.local(k * .326, 1.16, .29), circle, .13)
      hook.hand(side, hook.local(k * .056, 1.22 - k * .126, .34), depth, .1, .13, vec(0, k, 0))
      hook.hand(side, hook.local(k * .26, .926, .42), holdCake, .097)
      foot(smee, k, [k * .11, .186, k * .042], delight, .53)
    }
    hook.hand('left', hook.local(.58, 1.53, .24), peak(p, beg, returnTo, teeth), .61, .07)
    hook.hand('left', hook.local(.07 + .115 * sin(t * 6.13), 1.47, .29), peak(p, thickness, sugar, room), .78, .49)
    hook.hand('left', hook.local(.38, 1.07, .32), peak(p, sugar, room, doors), .71, -.02)
    hook.hand('right', hook.local(-.26 * cos(4 * t), 1.34, .39), sweep)
    hook.hand('left', hook.at('lips', .022, -.042, .049), peak(p, swim, eat, damp), .6)
    hook.hand('left', hook.local(.24, 1.14, .22), peak(p, burst, triumph, admire), .09, .02, vec(0, 1, 0))
    const pair = dance(p)
    if (pair) {
      const middle = hook.local(.022, 1.103, .495)
      const left = smee.hand('left', middle, pair, .41)
      clasp(hook, left, pair)
    }
    const fear = shudder(p)
    foot(hook, -1, [-.174, .379 + .021 * fear * sin(22 * t), .207], pause(p), .56, -.27)
    hook.hand('left', hook.at('head', .112, .032, .033), peak(p, tiny, louder, ticks), .14)
  })
  d.after(p => {
    policyMark(p < fiddle ? smee : p < triumph ? hook : p < cutoff ? smee : hook)
    clock(p < bolt ? hook : point(croc.jaw, 0, .37))
  })
}
