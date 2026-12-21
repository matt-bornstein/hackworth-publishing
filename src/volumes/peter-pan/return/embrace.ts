import { clamp, ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { focus, nurse, seat } from '../firsts/room'
import { glide } from '../lessons/room'
import { bed, counterpane, edge, quiltHands } from './beds'
import { husband, inside, restHands } from './inside'
import { above, children, down, half, pi, type Room } from './room'

export function embrace(d: Direction, n: Room) {
  const door = d.cue(72, 'Come in quietly from the piano. Look first towards the kennel.')
  const asleep = d.word(72, 'husband was asleep', 'Get far enough into the room to make sure.')
  const full = d.word(72, 'beds were occupied', 'John is nearest. Find Michael across the aisle and Wendy beyond him.')
  const wait = d.word(72, 'cry of joy', 'All three draw breath; all three wait.')
  const nothing = d.word(72, 'did not come', 'Silently let it out. Mary has passed the first bed.')
  const seen = d.word(72, 'She saw them', 'Take in the familiar hollows without laying a finger on a quilt.')
  const often = d.word(72, 'so often', 'The hand which might have reached Wendy returns empty.')
  const dream = d.word(72, 'dream hanging', 'Be careful not to wake herself on the way to the chair.')
  const chair = d.cue(73, 'Find the arm by touch and turn between the wings.')
  const fire = d.word(73, 'by the fire', 'Give the cushion her weight.')
  const nurseThem = d.word(73, 'nursed them', 'Close a cradle out of her own arms.')
  const fear = d.cue(74, 'First Michael, then John, peep out from the hems.')
  const cold = d.word(74, 'cold fear', 'It is Wendy who decides to break the rule of silence.')
  const first = d.cue(75, 'A first call, lifting the head as little as possible.')
  const wendyName = d.cue(76, 'Answer the dream without interrupting it.')
  const second = d.cue(77, 'John calls her from the opposite side.')
  const johnName = d.cue(78, 'Her face follows the second voice.')
  const third = d.cue(79, 'Michael finds the voice which had quite deserted him.')
  const know = d.word(79, 'knew her', 'His fingers let go before the others.')
  const michaelName = d.cue(80, 'She knows that last name too well.')
  const reach = d.word(80, 'stretched out her arms', 'Open them without getting up.')
  const three = d.word(80, 'three little', 'Three quilts turn down; two feet swing free, then four more.')
  const never = d.word(80, 'never envelop', 'She is still reaching; the children are already running.')
  const yes = d.word(80, 'Yes, they did', 'Turn the sentence on the first touch. Close the fingers, not the eyes yet.')
  const round = d.word(80, 'went round', 'Hands round the two outer backs; the smallest one is already inside.')
  const weight = d.word(80, 'slipped out of bed', 'Hold the weight. Michael burrows in, John buries his face.')
  const believe = d.word(80, 'run to her', 'Now she can shut her eyes.')
  const george = d.cue(81, 'Her first call is lost against Wendy’s hair. Lift her chin for the second.')
  const call = d.word(81, 'George!', 'Without letting go, look to the other end of the room.')
  const wakes = d.word(81, 'Darling woke', 'He unfolds and comes head and shoulders through the door.')
  const share = d.word(81, 'share her bliss', 'Take the last part of the run on one knee.')
  const rush = d.word(81, 'Nana came rushing', 'This time the nurse is last. She gets an ear scratched all the same.')
  const still = d.word(81, 'lovelier sight', 'Keep the circle small. George lays both hands on it.')
  const except = d.word(81, 'little boy', 'Outside the glass line, a fourth pair of hands finds the sill.')
  const stare = d.word(81, 'staring in', 'He does not come in.')
  const joy = d.word(81, 'ecstasies', 'Once he almost smiles with them.')
  const only = d.word(81, 'one joy', 'The hands slip away, the face stays.')
  const barred = d.word(81, 'barred', 'All the light of the room in his eyes. Leave the window wide open.')

  const family = children(d), { wendy, john, michael } = family
  const mary = d.actor('maryWaiting', 4.025, .27, -half)
  const g = husband(d), peter = d.actor('peterCaptain', -.38, -5.09)
  const dog = nurse(d, [wakes, .16, 8.47, pi, -.78], [share, .26, 6.83, pi], [rush, .37, 5.94, 2.976],
    [rush + .042, 1.124, 2.51, 2.89], [still, 2.339, -.017, 2.69], [except, 2.531, -.392, 2.966])
  d.s.view(.41, 4.46, 2.89, -.42, 1.33)
  focus(d, 'Mrs. Darling', false, () => above(mary))
  focus(d, 'Three calls', true, p => {
    if (p < second) return above(wendy)
    if (p < third) return above(john)
    if (p < reach) return above(michael)
    return above(p < except ? mary : peter)
  })

  // Allow space for the armchair cheeks and for the two knees at its
  // front edge. Approach on three independent lines, never in a file.
  const chairMark = point(n.chair, 0, 0, .139)
  const company = [
    { name: 'wendy', call: first, start: reach, land: three, meet: yes, at: point(n.chair, -.322, 0, .529), angle: 2.02 },
    { name: 'john', call: second, start: reach + .066, land: three + .077, meet: round, at: point(n.chair, .341, 0, .533), angle: -3.056 },
    { name: 'michael', call: third, start: know, land: reach + .114, meet: yes - .029, at: point(n.chair, .006, 0, .643), angle: 2.59 },
  ] as const
  function quilt(p: number, cue: typeof company[number]) {
    const u = 1 - d.u(p, cue.start, cue.land)
    const speak = peak(p, cue.call - .32, cue.call, cue.call + .87)
    const lift = u * (.62 * peak(p, full, wait, nothing) + .37 * ease(p, fear, cold) + .54 * speak)
    return { u, lift, speak }
  }
  d.block((p, t) => {
    const close = d.u(p, never, round)
    const light = d.u(p, yes, weight)
    n.fire(.89 + .11 * light)
    n.curtains(0, .04 + .27 * peak(p, still, stare, joy))
    d.s.exposure = 1 + .078 * light - .057 * ease(p, joy, barred)
    dog.root.visible = p >= wakes
    dog.move(p, { bite: .68 * peak(p, share, rush, except), tail: .16 + .82 * ease(p, wakes, rush),
      pitch: -.163 * ease(p, rush, still), turn: .32 * peak(p, still, except, joy) })
    const wake = ease(p, call, wakes)
    const out = ease(p, wakes, share)
    const curl = 1 - wake
    if (p < share) {
      inside(n, g, curl, 0, 1 - ease(p, george, wakes))
      const clear = ease(out, 0, .62)
      g.pivot.position.lerp(vec(-1.21, 0, 3.94), clear)
      g.pose('crouch', peak(out, 0, .49, 1))
      g.pose('idle', ease(out, .44, 1))
      g.mood.bend += .31 * peak(out, 0, .49, 1) - .264 * out
    } else {
      g.route(p, [share, -1.21, 3.94, half], [rush, -.565, 3.429, 2.71],
        [rush + .044, .561, .916, 2.667], [still, 1.421, -1.64, 1.86])
      g.pose('kneel', ease(p, rush + .047, still))
      g.mood.bend = .183 * ease(p, rush, still)
    }
    g.watch(mary, wake)
    g.mood.smile = .68 * ease(p, wakes, still)
    g.mood.tears = .59 * ease(p, share, except)
    g.mood.brow = .41 * peak(p, call, wakes, share)
    mary.route(p, [door, 4.025, .27, -half], [asleep, 1.55, .684, -.69],
      [full, 1.22, 1.04, 1.01], [wait, -.127, 1.037, -half],
      [nothing, -1.107, .326, -2.31], [seen, -1.373, -.707, -1.96],
      [often, -1.373, -.707, -1.96], [dream, .47, -.982, 1.89],
      [chair, 2.14, -1.412, -.56], [fire, 2.58, -2.1, -.55, seat(mary, .45)],
      [reach, 2.58, -2.1, -.55, seat(mary, .45)],
      [yes, chairMark.x, chairMark.z, -.55, seat(mary, .45)])
    const sitting = ease(p, chair, fire)
    mary.pose('sit', sitting)
    mary.mood.bend = .166 * peak(p, wait, seen, often) + .236 * close + .138 * peak(p, round, believe, call)
    mary.mood.smile = .116 + .094 * peak(p, full, wait, seen) + .58 * light
    mary.mood.lids = .39 * peak(p, seen, dream, first) + .14 * peak(p, first, wendyName, second) +
      hold(p, weight, believe, george, call) + .81 * ease(p, except, joy)
    mary.mood.tilt = .126 * peak(p, chair, nurseThem, fear) - .135 * peak(p, wendyName, johnName, third) +
      .26 * peak(p, round, weight, call) + .15 * ease(p, still, except)
    mary.mood.grief = (.19 + .36 * peak(p, second, michaelName, yes)) * (1 - light)
    mary.mood.brow = .327 * peak(p, reach, yes, weight)
    mary.mood.tears = .14 + .78 * light
    mary.mood.flush = .41 * close
    mary.watch(g, 1 - ease(p, asleep, full) + peak(p, george, call, still))
    mary.watch(john, peak(p, asleep, full, wait) + hold(p, wendyName, second, johnName, third))
    mary.watch(michael, peak(p, full, wait, nothing) + hold(p, johnName, third, reach, yes))
    mary.watch(wendy, hold(p, wait, nothing, seen, often) + hold(p, cold, first, wendyName, second) + ease(p, still, except))
    for (const cue of company) {
      const { name, at, angle, land, meet } = cue, a = family[name]
      const { u, lift, speak } = quilt(p, cue)
      if (p <= land) bed(n, name, a, u, lift)
      else {
        counterpane(n, name, 0)
        const step = mix(land, meet, .33)
        if (name === 'wendy') a.route(p, [land, ...edge(name)], [step, -1.674, -.34, half],
          [meet - .057, 1.29, -1.175, 2.06], [meet, at.x, at.z, angle])
        if (name === 'john') a.route(p, [land, ...edge(name)], [step, 2.977, .585, -2.993],
          [meet, at.x, at.z, angle])
        if (name === 'michael') a.route(p, [land, ...edge(name)], [step, -.912, 1.023, 1.99],
          [meet - .06, .98, -.244, 2.344], [meet, at.x, at.z, angle])
        a.pose('embrace', ease(p, meet - .071, meet))
      }
      const held = ease(p, meet - .026, weight)
      a.mood.bend += held * (name === 'michael' ? .413 : .185)
      a.mood.tilt += (name === 'john' ? .168 : -.128) * held
      a.mood.lids = .56 * (1 - ease(p, full, nothing)) + .78 * held
      a.mood.smile = .38 * (1 - ease(p, wait, seen)) + .71 * ease(p, meet, weight)
      a.mood.brow = (.45 + .13 * speak) * hold(p, wait, fear, cue.call, reach)
      a.mood.grief = .56 * hold(p, fear, cold, cue.call, meet)
      a.mood.tears = .44 * hold(p, cold, first, meet, weight)
      a.watch(mary, mix(.48, 1, 1 - u) * (1 - .52 * held))
    }
    peter.visible = p >= still
    glide(d, peter, p, [still, -.58, .117, -6.429, .49, .44, -.041],
      [except, -.451, .049, -4.937, .48, .093, 0],
      [stare, -.443, .046, -4.922, .48, .103, 0],
      [only, -.436, .058, -4.939, .48, .089, 0],
      [barred, -.477, .045, -5.059, .494, .05, -.02])
    peter.fly(1 - .87 * ease(p, still, except), .07)
    peter.watch(mary)
    peter.mood.smile = .12 * peak(p, stare, joy, only) - .11 * ease(p, joy, barred)
    peter.mood.brow = .26 * peak(p, except, joy, only)
    peter.mood.grief = .47 * ease(p, joy, barred)
    peter.mood.lids = .14 * peak(p, joy, only, barred)
    peter.mood.pupil = 3.17 + .34 * ease(p, stare, only) + .013 * Math.sin(t * .86)
  })
  d.contact(p => {
    const open = hold(p, michaelName, reach, never, round)
    const fold = peak(p, fire, nurseThem, fear)
    const holdOn = d.u(p, never, round)
    mary.hand('left', vec(-1.952, .902, -.82), peak(p, nothing, seen, often), .14)
    mary.hand('left', point(n.chair, .493, .24, .196), peak(p, dream, chair, fire), .37)
    mary.hand('right', mary.at('waist', .131, .166, .28), fold, .29)
    mary.hand('left', mary.at('waist', -.144, .112, .258), fold, .31)
    for (const cue of company) {
      const { u, lift } = quilt(p, cue)
      quiltHands(n, cue.name, family[cue.name], u, lift)
    }
    // Two arms around three. Each older child returns the embrace across
    // a different shoulder; Michael folds his hands into the gap below.
    for (const k of [-1, 1]) {
      const hand = k < 0 ? 'right' : 'left'
      const child = k < 0 ? wendy : john
      mary.hand(hand, mary.at('chest', .514 * k, .145, .344), open, .074, .02)
      const shoulder = child.at('chest', -.032 * k, .093, -.11)
      mary.hand(hand, shoulder, holdOn, .29, .138, vec(.28, -.44, -.82))
      child.hand(k < 0 ? 'left' : 'right', mary.at('chest', .146 * k, .213, -.067), holdOn, .31, .23)
      child.hand(hand, mary.at('chest', .098 * k, .05, .171), holdOn, .28)
      michael.hand(hand, mary.at('waist', -.094 * k, .083, .173), ease(p, never, yes), .44)
      peter.hand(hand, vec(-.402 + k * .146, .757, -4.764),
        hold(p, still, except, joy, k < 0 ? only : barred), .36, .24, down())
    }
    restHands(g, 1 - ease(p, call, wakes), 1 - ease(p, wakes, share))
    const ring = ease(p, rush, still)
    g.hand('right', wendy.at('armL', .029, .054, -.034), ring, .26)
    g.hand('left', michael.at('head', .018, .076, -.039), ring, .23, .13, down())
    const scratch = hold(p, still, except, joy, only)
    john.hand('right', point(dog.jaw, -.157, .091 + .022 * Math.sin(17 * ramp(p, except, joy)), -.21),
      clamp(scratch), .43)
  })
}
