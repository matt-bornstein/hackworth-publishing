import { Quaternion } from 'three'
import { ease, hold, peak, point, ramp, vec, type Direction, type Performer } from '../direction'
import { boys as names, foot, shaft } from '../procession/steps'
import { prop } from '../props'
import { castOff } from './arrow'
import { bedding, fuel, load, provisions, recruits } from './carry'
import { builders, east, fallen, north, path, sleeper, temples, west, type Place, type Wood } from './people'
import { captain, council } from './sentence'
import { archers, spentHat } from './victory'

const { PI, sin } = Math

/** Eight actual foot-lengths. The leading toe stays on its mark while the
 * other ankle passes it. An ordinary walking stride would count fewer
 * than half as many shoes and slide on the pauses between numbers. */
function measureOff(d:Direction, peter:Performer, start:number, end:number) {
  const measure = (p:number) => 8 * ramp(d.phase(p), d.phase(start), d.phase(end))
  const step = .17
  d.block(p => {
    if (p < start || p > end) return
    const count = measure(p), u = count % 1
    peter.place(-.74 + step * (Math.floor(count) + ease(u, 0, 1)), .45, east)
    peter.pose('brace', .14 * hold(count, 0, .5, 7.5, 8))
    peter.mood.bend = .31 * hold(count, 0, .5, 7.5, 8)
    peter.mood.nod = .16 * sin(PI * u)
    peter.mood.lean = -.116 * sin(PI * count)
    peter.mood.twist = .068 * sin(PI * count)
    peter.watch(vec(peter.x + .106, .014, .45))
  })
  d.contact(p => {
    const n = measure(p), k = Math.floor(n), u = n - k
    const weight = hold(n, 0, .35, 7.61, 8)
    for (const side of [-1, 1] as const) {
      const swing = (side < 0) === (k % 2 === 0)
      const x = -.74 + step * (k + (swing ? -.5 + 2 * ease(u, 0, 1) : .5))
      const toe = swing ? sin(PI * u) : 0
      const target = vec(x, .059 + .044 * toe, .45 - side * (.021 + .047 * toe))
      const { x:ax, y, z } = peter.root.worldToLocal(target)
      foot(peter, side, [ax, y, z], weight, .17 * toe)
    }
    peter.hand('right', peter.local(-.155, 1.03 + .062 * sin(PI * u), .37), weight, .86, .04)
  })
}

const delivery:Place[] = [
  [-.39, -1.05, 0], [-.63, -.86, 0], [2.54, 2.11, -1.98], [1.52, 1.29, -2.84],
  [-3.67, -2.28, east], [3.6, -2.54, west],
]

export function measure(d:Direction, set:Wood) {
  const band = builders(d)
  const { boys, peter, john, michael, tootles, nibs, curly, slightly } = band
  const { wendy } = sleeper(d)
  const { pillow, logs } = provisions(d), hat = spentHat(d)
  const spent = prop(d.s, 'arrow')
  archers(d, band)
  d.s.view(.28, 4.24, .08, -.42, .72)
  d.follow(curly, peter)
  d.cue(51, 'An awkward council on either side of the sleeper; nobody will take the first step.')
  const carry = d.word(52, 'carry', 'Curly comes down at her head with his hands ready to slip underneath.')
  const below = d.word(52, 'down', 'Point out the tree and look for a second bearer.')
  const yes = d.word(53, 'Ay', 'Slightly volunteers the feet, with a knowledgeable little bow.')
  const forbid = d.word(54, 'No, no', 'Peter interposes two flat hands. Freeze short of touching the white dress.')
  const respect = d.word(54, 'respectful', 'Draw both would-be bearers smartly upright.')
  const thought = d.word(55, 'thinking', 'Slightly taps his brow as if he had said it first.')
  const lies = d.word(56, 'if she lies', 'Tootles goes down one last time, this time to pick up his own arrow.')
  const die = d.word(56, 'die', 'Tootles looks down at his old bow, then up at the captain.')
  const none = d.word(57, 'no way', 'Slightly exhibits two empty palms.')
  const idea = d.word(58, 'Yes', 'Peter has it. He turns on one heel before anybody can contradict him.')
  const round = d.word(58, 'round her', 'Both hands draw a roof in the air, with the white dress beneath it.')
  const quick = d.word(59, 'Quick', 'The twins jump apart: an errand for each, not one between them.')
  const gut = d.word(59, 'Gut', 'All six go flying in their different directions.')
  const tailors = d.word(60, 'tailors', 'An empty clearing except for a foreman staking out his corners.')
  const scurry = d.word(60, 'skurried', 'Two cut back past the others; point feet straight down the shafts.')
  const beddingTime = d.word(60, 'down for', 'Nibs turns on his own axis; bring up a pillow without brushing the bark.')
  const up = d.word(60, 'up for', 'Tootles comes back with a load of kindling.')
  const appear = d.word(60, 'appear', 'Two late arrivals. A familiar black brim lies a little ahead of them.')
  const drag = d.word(60, 'dragged', 'Michael catches up by holding on to John’s hand.')
  const sleep = d.word(60, 'fell asleep', 'Heads sink at different rates; both remain on their feet.')
  const stop = d.word(60, 'stopped', 'Their hands slip apart.')
  const wake = d.word(60, 'woke up', 'Blink into the dark and try to recognise where they are.')
  const step = d.word(60, 'another step', 'One last enormous effort to lift the trailing foot.')
  const again = d.word(60, 'slept again', 'Michael’s head rolls against his brother’s shoulder.')
  const johnCall = d.word(61, 'John', 'A tug at the back of the nightshirt.')
  const nana = d.word(61, 'Nana', 'Try the other side and find neither dog nor mother.')
  const rub = d.word(62, 'rub', 'Two small fists rub the sleep away. At his feet the Sunday hat.')
  const flight = d.word(62, 'did fly', 'Crouch, rescue the hat and pull it down firmly over his ears.')
  const relieved = d.word(63, 'relieved', 'Find Peter; a sigh puts the two chins up together.')
  const hullo = d.word(64, 'Hullo', 'A relieved wave. Peter scarcely turns.')
  const forgotten = d.word(65, 'forgotten', 'One polite bob, not the faintest flicker of recognition.')
  const measure = d.word(65, 'measuring', 'Left toe at the crown of Wendy’s head. Count along her length.')
  const feet = d.word(65, 'feet', 'Michael tries to follow the arithmetic with a foot of his own.')
  const room = d.word(65, 'room', 'Take two much longer paces for the missing furniture.')
  const chairs = d.word(65, 'chairs', 'One hand for each chair.')
  const table = d.word(65, 'table', 'A flat palm to reserve the little table.')
  const watched = d.word(65, 'watched', 'The boys lean in from above the foot of the imaginary house.')
  const asleep = d.word(66, 'asleep', 'Murmur together, solemnly testing the word.')
  const answer = d.word(67, 'Yes', 'Peter nods, still counting on his fingers.')

  d.block((p, t) => {
    boys.forEach((a, i) => {
      const away = d.u(p, quick + i * .067, i < 2 ? tailors + .025 * i : scurry + .014 * i)
      const back = i < 2 ? d.u(p, i ? beddingTime : up, i ? .15 + appear : .26 + appear)
        : i < 4 ? d.u(p, 62.3 + .27 * i, 65.18 + .11 * i) : d.u(p, 65.8, 66.87)
      const axis = set.trees[names[i]]
      if (p < quick) {
        if (a === tootles) {
          a.route(p, [thought, ...council[i]], [lies, -1.16, -1.14, east], [die, -1.16, -1.14, east],
            [none, ...council[i]])
          a.pose('kneel', hold(p, thought, lies, die, none))
          a.mood.bend = 1.57 * peak(p, lies, die, none)
        } else if (a === curly) {
          curly.route(p, [51.6, ...council[i]], [below, -.73, .48, north], [forbid, -.73, .48, north],
            [respect, ...council[i]])
          curly.pose('kneel', hold(p, carry, 52.76, forbid, respect))
          curly.mood.bend += .44 * hold(p, below, yes, forbid, respect)
          curly.watch(vec(axis.x, 1, axis.z), peak(p, carry, below, yes))
        } else if (a === slightly) {
          slightly.route(p, [yes, ...council[i]], [53.59, .94, -.16, -1.3], [forbid, .94, -.16, -1.3],
            [respect, ...council[i]])
          slightly.pose('kneel', hold(p, yes, 53.67, forbid, respect))
          slightly.mood.nod = .25 * peak(p, yes, 53.44, forbid) + .25 * peak(p, 55, thought, die)
          slightly.pose('embrace', .57 * peak(p, die, none, idea))
        } else a.place(...council[i])
        a.mood.grief = .34 * hold(p, thought, die, none, round)
        a.mood.smile = .72 * ease(p, idea, round)
        a.watch(wendy)
        a.watch(peter, ease(p, yes, forbid))
      } else if (back === 0) {
        shaft(a, axis, council[i], away, false, a === nibs ? [-1.51, -1.8] : undefined)
      } else if (back < 1) {
        shaft(a, axis, delivery[i], 1 - back, true, i === 1 ? [1.25, -2.5] : undefined)
      } else if (a === tootles) {
        a.route(p, [61.49, ...delivery[i]], [62.35, -1.9, -.9, west], [63.3, ...recruits[i]])
      } else if (a === nibs) {
        a.route(p, [60.99, ...delivery[i]], [62.22, ...recruits[i]])
      } else a.place(...delivery[i])
      if (a === tootles || a === nibs) {
        const down = i ? .18 + appear : .31 + appear
        a.pose('kneel', hold(p, down, down + .045, down + .12, down + .16))
        a.mood.bend += (i ? 1.41 : 1.54) * hold(p, down + .014, down + .08, down + .11, down + .148)
      }
      if (i > 3) a.pose('jump', .34 * peak(p, round, quick, gut))
    })

    peter.route(p, [51, ...captain], [forbid, -.44, -.41, .14], [none, -.44, -.41, .14],
      [idea, -.55, -.58, west], [round, -.33, -.74, 0], [gut, -.33, -.74, -1.05],
      [tailors, -.96, -1.29, 1.19], [scurry, .87, -1.41, east], [appear, 1.18, -.53, .43],
      [drag, .91, .63, -1.11], [johnCall, -.66, .72, west], [nana, -1.14, .05, -2.71],
      [flight, -1.12, .13, east], [hullo, -1.12, .13, east], [measure, -.74, .45, east],
      [room, .62, .45, east], [chairs, .99, -.63, 2.74], [table, .62, -1, -2.23],
      [watched, .02, -1.11, .83])
    peter.pose('brace', .48 * hold(p, 53.92, forbid, 54.5, respect))
    peter.pose('jump', .52 * peak(p, none, idea, round))
    peter.mood.brow = -.64 * hold(p, yes, forbid, respect, thought)
    peter.mood.smile = .67 * hold(p, none, idea, gut, scurry)
    peter.mood.nod = .26 * peak(p, hullo, forgotten, measure) + .24 * peak(p, asleep, answer + .36, 67.95)
    peter.watch(wendy)
    peter.watch(tootles, hold(p, thought, die, idea, round))
    peter.watch(john, hold(p, relieved, hullo, forgotten, measure) + ease(p, watched, asleep))

    john.visible = michael.visible = p >= appear
    john.route(p, [appear, 8.8, -1.26, west], [drag, 4.04, -1.49, west], [sleep, 2.74, -1.52, west],
      [wake, 2.74, -1.52, west], [step, 2.11, -1.54, west], [flight, 2.11, -1.54, west],
      [relieved, 2.08, -1.41, -.97], [hullo, ...recruits[6]])
    michael.route(p, [appear, 9.37, -.73, west], [drag, 4.34, -1.02, west], [sleep, 2.86, -1.13, west],
      [wake, 2.86, -1.13, west], [step, 2.18, -1.16, west], [johnCall, 2.18, -1.16, west],
      [nana, 1.95, -1.02, 1.95], [relieved, 1.69, -.4, -1], [hullo, ...recruits[7]])
    const close = hold(p, sleep - .02, sleep, stop, wake) + hold(p, step, again, johnCall, rub)
    for (const a of [michael, john]) {
      a.mood.lids = close
      a.mood.nod = .36 * close
      a.mood.bend = .23 * close + .18 * hold(p, watched, asleep, answer, 67.95)
      a.mood.tilt = (a === john ? -.18 : .3) * close
      a.mood.smile = .57 * hold(p, flight, relieved, hullo, forgotten)
      a.mood.grief = .39 * peak(p, stop, nana, flight)
      a.watch(peter, hold(p, flight, relieved, table, watched))
      a.watch(fallen, ease(p, watched, asleep))
    }
    michael.mood.lids *= 1 - ease(p, again, johnCall)
    michael.mood.lean = .28 * peak(p, step, again, johnCall)
    michael.watch(john, hold(p, again, johnCall, nana, rub))
    michael.mood.shake = .36 * sin(3.6 * t) * peak(p, johnCall, nana, rub)
    john.pose('kneel', hold(p, rub + .16, flight, 62.96, relieved))
    john.mood.bend += 1.54 * peak(p, rub + .21, flight, relieved)
    john.mood.lids = Math.max(john.mood.lids, peak(p, 62, rub, flight))
  })
  measureOff(d, peter, measure, room)

  d.contact((p, t) => {
    for (const [side, sign] of [['right', -1], ['left', 1]] as const) {
      curly.hand(side, vec(-.53 + sign * .086, .18, .176), hold(p, below, yes, forbid, respect), .09)
      slightly.hand(side, vec(.77, .22, sign * .1), peak(p, yes, 53.71, respect), .16)
      peter.hand(side, peter.local(sign * .46, 1.26, .37), hold(p, 53.83, forbid, 54.46, respect), .08)
      peter.hand(side, peter.local(sign * .074, 1.79, .17), peak(p, idea, round, quick), .11)
      peter.hand(side, peter.local(sign * .41, 1.03, .28), peak(p, room, chairs, table), .65, .03)
    }
    slightly.hand('right', slightly.at('eyeR', -.043, .037, -.031), peak(p, respect, thought, die), .74, .09)
    peter.hand('right', peter.local(-.32, .97, .48), peak(p, chairs, table, watched), .1, .12, vec(0, -1, 0))
    const recover = ease(p, die, none)
    spent.visible = p < tailors && tootles.visible
    const grip = tootles.hand('right', castOff.clone().lerp(tootles.local(-.31, .96, .16), recover),
      hold(p, lies, die, tailors, up), .96)
    spent.position.copy(castOff).lerp(grip, recover)
    spent.quaternion.setFromAxisAngle(vec(0, 0, 1), east)
      .slerp(new Quaternion().setFromAxisAngle(vec(1, 0, 0), PI), recover)
    logs.visible = p >= up && tootles.visible
    pillow.visible = p >= beddingTime && nibs.visible
    if (pillow.visible) load(nibs, pillow, bedding, ease(p, appear + .198, appear + .26),
      1 - ease(p, appear + .27, appear + .296), true)
    if (logs.visible) load(tootles, logs, fuel, ease(p, appear + .34, appear + .39), 1 - ease(p, appear + .41, 61.14))
    const link = hold(p, appear, drag, sleep, stop)
    const meet = john.at('armL').lerp(michael.at('armR'), .5).add(vec(0, -.2, 0))
    john.hand('left', meet, link, .53)
    michael.hand('right', john.grip('left'), link, .65)
    michael.hand('right', john.at('chest', .155, .027, .091), hold(p, again, johnCall, nana, rub), .72)
    john.hand('right', john.at('eyeR', .012 * sin(t * 15), .015, .035), peak(p, nana, rub, rub + .26), .81)

    const { at, q } = temples(john)
    const don = d.u(p, flight, relieved)
    hat.position.copy(path(don, [0, vec(1.78, .012, -1.55)], [.45, john.local(-.09, 1.16, .45)], [1, at]))
    hat.position.y += .172 * sin(PI * don)
    hat.quaternion.setFromAxisAngle(vec(0, 1, 0), -.31).slerp(q, don)
    john.hand('left', point(hat.getObjectByName('brim')!), hold(p, rub + .23, flight, relieved, hullo), .78)
    john.hand('left', john.local(.29, 1.53, .38), peak(p, relieved, hullo, forgotten), .13)
    michael.hand('right', michael.local(-.36, 1.59, .28), peak(p, relieved, hullo, forgotten), .11)
    const tryStep = peak(p, feet, feet + .083, room)
    foot(michael, -1, [-.129, .19, .21], tryStep, .27)
  })
}
