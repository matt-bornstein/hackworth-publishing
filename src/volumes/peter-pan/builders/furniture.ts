import { pins } from '../cottage'
import { ease, hold, peak, point, vec, type Direction } from '../direction'
import { prop } from '../props'
import { apprentice, cutting, lead, load, provisions, recruits, sawyer } from './carry'
import { brushwood } from './coppice'
import { bare, builders, east, fallen, home, north, onHead, sleeper, west, type Place } from './people'

export const timber = [vec(-2.83, .063, -.89), vec(2.91, .063, -.86)]
export const pair:Place[] = [[-1.74, -1.38, .89], [1.74, -1.38, -.89]]
export const afterLift:Place[] = [
  sawyer, [0, -1.71, 0], [2.83, 2.4, -1.76], [2.13, 1.96, 1.32],
  ...pair, apprentice, [2.66, 1.8, -.91],
]

export function furniture(d:Direction) {
  const { peter, tootles, nibs, slightly, curly, twin1, twin2, john, michael } = builders(d)
  const { wendy } = sleeper(d)
  const hat = prop(d.s, 'topper')
  const poles = [brushwood(d.s.live, true), brushwood(d.s.live, true)]
  const sticks = brushwood(d.s.live, false)
  provisions(d)
  d.s.view(1.01, 5.07, .53, .29, .85)
  d.follow(michael, peter)
  d.cue(68, 'Michael catches John looking at the sleeping girl. He has a much better use for her.')
  const wake = d.word(68, 'wake her', 'Start to lift a small hand to shake Wendy awake.')
  const supper = d.word(68, 'supper', 'Draw the hand back to an empty stomach. A hopeful look at John.')
  const rush = d.word(68, 'rushed', 'The twins barrel past with matching loads of saplings.')
  const look = d.word(68, 'Look', 'John is still looking the wrong way. Michael turns him by the elbow.')
  const captain = d.word(69, 'captainy', 'The foreman stands tall, a finger for Curly and one for the two recruits.')
  const help = d.word(69, 'help', 'A peremptory gesture towards the axes, not the supper table.')
  const salute = d.word(70, 'Ay, ay', 'A smart salute and a still smarter about-turn.')
  const house = d.word(71, 'Build', 'John tries to estimate the girth of a house and comes up short.')
  const forHer = d.word(72, 'Wendy', 'Curly sweeps a palm back at the still unconscious mistress.')
  const aghast = d.word(73, 'aghast', 'Check the black hat is still there. A disbelieving look at Michael.')
  const girl = d.word(73, 'girl', 'He backs up a pace at the enormity of it.')
  const servants = d.word(74, 'servants', 'Curly bows low enough to make his case. The twins do likewise.')
  const you = d.word(75, 'You', 'John points to Curly, then to the unlikely servants behind him.')
  const also = d.word(76, 'you also', 'Peter takes the two newcomers into the service with one sweep.')
  const away = d.word(76, 'Away', 'Curly and Slightly offer each a hand. The offer is not optional.')
  const dragged = d.word(77, 'dragged', 'Two small backward looks as the recruits are led to the work.')
  const hack = d.word(77, 'hack', 'Tootles shows the stroke. John takes the second axe.')
  const hew = d.word(77, 'hew', 'A glancing blow and a spray of bright shavings.')
  const carry = d.word(77, 'carry', 'Michael goes down with the armful; he gets up with it, too.')
  const chairs = d.word(77, 'Chairs', 'The twins take a high rail apiece and back the pair into the empty air.')
  const fender = d.word(77, 'fender', 'Nibs shuffles forward with the brass. Watch out for the hem.')
  const build = d.word(77, 'Then', 'Set the chairs down, fingers still over the rails.')
  const round = d.word(77, 'round them', 'Nibs comes down on one knee to seat the fender, the last piece in.')
  const comes = d.word(78, 'all comes', 'Slightly remembers with his hands, the way a chair is set down.')
  const h = home(d, p => ({ ...bare, build:pins.furniture * d.u(p, chairs, round) }))

  d.block(p => {
    tootles.place(...sawyer)
    peter.route(p, [68, .02, -1.11, .83], [look, .54, -.67, .88], [captain, .72, -.65, .75],
      [help, .76, -.45, .49], [girl, .76, -.45, .49], [also, .84, .41, .32],
      [away, .73, .71, east], [chairs, -.02, .76, -2.81], [round, -.26, .85, -2.52])
    peter.watch(curly)
    peter.watch(john, hold(p, forHer, aghast, away, hack))
    peter.watch(nibs, ease(p, chairs, fender))
    peter.mood.brow = -.45 * hold(p, look, captain, salute, house)
    peter.mood.bend = -.106 * hold(p, rush, captain, help, salute)
    peter.mood.smile = .52 * ease(p, round, comes)
    peter.pose('argue', .77 * peak(p, look, captain, help), .17)
    peter.pose('embrace', peak(p, fender, build, round))

    curly.route(p, [look, ...recruits[3]], [help, 1.55, .64, -2.58], [salute, 1.55, .64, -2.58],
      [house, 1.58, .46, 3.01], [servants, 1.58, .46, 3.01], [away, 1.37, .34, .17],
      [dragged, 1.59, 1.27, .44], [hack, 2.11, 1.91, .86], [carry, ...afterLift[3]])
    curly.watch(peter)
    curly.watch(john, hold(p, salute, house, you, also))
    curly.watch(michael, ease(p, away, dragged))
    curly.mood.bend = .68 * peak(p, girl, servants, you)
    curly.mood.nod = .19 * peak(p, help, salute, house)
    curly.mood.smile = .55 * peak(p, house, servants, away)

    slightly.route(p, [girl, ...recruits[2]], [also, 2.11, .25, -2.8], [away, 2.11, -.11, .1],
      [dragged, 2.24, 1.38, .51], [hack, 3.6, 2.14, 1.33], [carry, ...afterLift[2]])
    slightly.watch(peter)
    slightly.watch(john, hold(p, girl, you, hack, carry))
    slightly.mood.tilt = -.22 * peak(p, round, comes, 78.97)
    slightly.mood.nod = .252 * peak(p, build, round, comes)

    john.route(p, [look, ...recruits[6]], [captain, 1.62, -.52, -.65], [house, 1.62, -.52, .06],
      [aghast, 1.62, -.52, .06], [girl, 1.77, -.82, .16], [away, 1.93, -.56, .15],
      [dragged, 2.05, .9, .27], [hack, 3.31, 1.89, .71], [hew, ...apprentice])
    michael.route(p, [wake, ...recruits[7]], [supper, .93, -.06, west], [look, 1.27, -.16, 1.77],
      [help, 1.12, -.16, -.94], [also, 1.12, -.16, .52], [away, 1.19, -.11, .15],
      [dragged, 1.41, .94, .42], [hack, 1.92, 1.59, east], [carry, ...afterLift[7]])
    michael.watch(john)
    michael.watch(twin2, hold(p, rush, look, captain, help))
    michael.watch(curly, ease(p, servants, you))
    michael.mood.lids = .51 * (1 - ease(p, supper, rush))
    michael.mood.jaw = .31 * peak(p, rush, look, captain)
    john.watch(wendy)
    john.watch(curly, hold(p, look, house, also, away))
    john.pose('yearn', .67 * peak(p, salute, house, forHer))
    john.mood.brow = .81 * peak(p, forHer, aghast, servants)
    john.mood.twist = -.37 * peak(p, aghast, girl, servants)
    john.mood.bend = -.29 * peak(p, house, girl, servants)
    for (const child of [john, michael]) {
      child.mood.shake = -.59 * peak(p, away, dragged, hack)
      child.mood.lean = .26 * peak(p, away, dragged, hack)
    }
    michael.pose('kneel', hold(p, hack, hew, carry, fender))
    michael.mood.bend = .65 * peak(p, hew, carry, chairs)

    for (const [i, a] of [twin1, twin2].entries()) {
      const k = i ? 1 : -1
      const rail = point(h.chairs[i])
      const ready = vec(k * 2.32, 0, .15)
      if (p < chairs) {
        a.route(p, [supper, ...recruits[i + 4]], [rush + .03 * i, k * 1.73, -1.76, -.48 * k],
          [look, k * 2.86, -1.32, 0], [help, k * 2.86, -1.32, 0],
          [servants, k * 2.24, -.66, -.9 * k], [you, k * 2.24, -.66, -.9 * k],
          [chairs, ready.x, ready.z, 0])
        a.pose('kneel', hold(p, look, captain, captain + .23, help))
        a.mood.bend = .74 * peak(p, captain, captain + .17, help) + .48 * peak(p, girl, servants, you)
      } else if (p <= round) {
        a.place(rail.x, rail.z - .29, 0)
        a.stride(Math.hypot(ready.x - a.x, ready.z - a.z), hold(p, chairs, fender, build, round))
      } else a.route(p, [round, rail.x, rail.z - .29, 0], [comes, ...pair[i]])
      a.watch(h.chairs[i], hold(p, hack, chairs, round, comes))
    }
    const bar = point(h.fender)
    if (p < chairs) nibs.route(p, [away, ...recruits[1]], [chairs, -.11, -1.9, north])
    else if (p <= round) {
      nibs.place(bar.x - .11, bar.z + .38, north)
      nibs.stride(bar.z + 2.28, hold(p, chairs, fender, build, round))
    } else nibs.route(p, [round, -.11, bar.z + .38, north], [78.19, .62, -.39, 2.44],
      [78.36, .61, -1.45, -2.7], [comes, ...afterLift[1]])
    nibs.pose('kneel', hold(p, fender, build, round, comes))
    nibs.mood.bend = .46 * hold(p, chairs, fender, round, comes)
    nibs.watch(h.fender, hold(p, hack, chairs, round, comes))
    nibs.watch(fallen, ease(p, round, comes))
  })
  cutting(d, tootles, [rush, captain, forHer, girl, also, hack, build, comes], 67, 79)
  cutting(d, john, [carry, build, 78.18], hack, 79, apprentice)
  d.contact(p => {
    onHead(hat, john)
    john.hand('right', point(hat.getObjectByName('brim')!), peak(p, forHer, aghast, girl), .66)
    michael.hand('right', michael.at('hips', 0, .094, .154), peak(p, wake, supper, rush), .16)
    michael.hand('left', john.at('elbowL'), peak(p, rush, look, captain), .73)
    peter.hand('left', peter.local(.41, 1.3, .46), peak(p, captain, help, salute), .82, .02)
    peter.hand('right', peter.local(-.26, 1.53, .52), peak(p, you, also, away), .87, .02)
    curly.hand('right', curly.at('eyeR', -.045, .04, .06), peak(p, help, salute, house), .16)
    curly.hand('right', curly.local(-.34, .82, .31), peak(p, house, forHer, aghast), .09, .04)
    john.hand('right', john.local(-.12, 1.35, .48), peak(p, servants, you, also), .9, .04)
    const pull = hold(p, also, away, dragged, hack)
    lead(curly, michael, pull)
    lead(slightly, john, pull)
    sticks.visible = p >= hack
    load(michael, sticks, vec(2.57, .071, 2.2), 1 - ease(p, carry, fender), ease(p, hew, carry))
    for (const [i, a] of [twin1, twin2].entries()) {
      load(a, poles[i], timber[i], ease(p, captain, captain + .17), 1 - ease(p, captain + .17, help))
      a.hand(i ? 'right' : 'left', point(h.chairs[i]), hold(p, carry, chairs, round, round + .064), .84)
      a.hand(i ? 'left' : 'right', point(h.chairs[i], i ? .14 : -.14, -.027, 0),
        hold(p, carry, chairs, build, round), .7)
    }
    for (const [side, k] of [['left', 1], ['right', -1]] as const) {
      nibs.hand(side, point(h.fender, k < 0 ? 0 : -.18, 0, 0), hold(p, hack, chairs, round, round + .066), .86)
      slightly.hand(side, slightly.local(k * .2, .95, .33), peak(p, round, comes, 78.99), .56)
    }
  })
}
