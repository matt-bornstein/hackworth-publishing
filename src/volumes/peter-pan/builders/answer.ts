import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { caps } from './caps'
import { provisions } from './carry'
import { company, doorstep } from './knocker'
import { builders, east, home, sleeper, type Place, type Wood } from './people'

export const petition:Place[] = [
  [-1.75, 1.83, 1.56], [-1.56, 2.49, 2], [.87, 2.46, -2.31], [1.93, 2.68, -2.09],
  [-.46, 2.74, 2.73], [.26, 2.84, -2.91], [1.56, 2.07, -1.8], [-1.09, 3.05, 2.46],
]
export const presenter:Place = [-.77, 2.05, 1.98]
export const lady:Place = [.076, 1.616, .04]

export function answer(d:Direction, set:Wood) {
  const { wendy } = sleeper(d)
  const { peter, crew, boys, tootles, nibs, slightly, curly, john, michael } = builders(d)
  const [x, y, z] = set.perch
  const tink = d.actor('tink', x, z, 1.61, 'idle', y)
  provisions(d)
  d.s.view(.08, 5.67, .01, 1.74, 1.09)
  d.follow(peter, wendy)
  d.cue(117, 'Dust settles on a little house. The smoke draws. Nobody dares try the door.')
  const knock = d.word(117, 'knock', 'All eyes on the shoe. Peter tests the length of the reach.')
  const best = d.word(118, 'look your best', 'Pivot away from the door, a palm down to straighten the line.')
  const first = d.word(118, 'first impressions', 'Show them a painfully superior bearing, chin up, stomach in.')
  const glad = d.word(119, 'glad', 'He steals a worried glance along the line. Nobody asks.')
  const busy = d.word(119, 'busy', 'Nibs smooths his curls. Curly pulls at his collar; the twins brush each other.')
  const tidy = d.word(119, 'best', 'John goes to straighten the absent hat. Look up for its new address.')
  const lift = d.word(120, 'knocked', 'Hook two fingers under the leather and lift the toe away from the brass.')
  const slap = d.word(120, 'politely', 'Let the sole strike the plate. A shorter echo with the same two fingers.')
  const hush = d.word(120, 'still', 'His hand comes away. A second hand, invisible to them, goes to the floor.')
  const watch = d.word(120, 'Tinker Bell', 'On the branch, one ankle crossed over the other, Tink leans out.')
  const sneer = d.word(120, 'sneering', 'A small mocking salute to the procession of large fools.')
  const hope = d.word(121, 'answer', 'A quiver of expectation outside. Inside, Wendy comes up from one knee.')
  const ladyHere = d.word(121, 'lady', 'Find the little pull from inside. The boys imagine someone much taller.')
  const open = d.word(122, 'opened', 'Twist the latch and step backwards with it. Stand aside for the swinging boards.')
  const emerge = d.word(122, 'came', 'Clear of the leaf, take the one free step and follow the open edge out.')
  const name = d.word(122, 'Wendy', 'The person they know and the person they don’t know prove to be the same.')
  const off = d.word(122, 'whipped', 'Six hands at the brims again. John and Michael make the motion too.')
  const hats = d.word(122, 'hats', 'A sweep to the heart. This time the caps come off for joy.')
  const surprise = d.word(123, 'surprised', 'Open the eyes to their full width. Arrest the hands in the air.')
  const where = d.word(124, 'Where', 'A turn back to the house, still holding the audience of eight.')
  const words = d.word(125, 'first', 'Slightly darts across the front before anybody can speak.')
  const tell = d.word(125, 'rapidly', 'Sketch out the walls again for Wendy, at twice their former speed.')
  const built = d.word(125, 'built', 'The flourish includes the door, the boys and, accidentally, the sky.')
  const please = d.word(126, 'pleased', 'Nibs steps in and raises his palms to catch the verdict.')
  const good = d.word(127, 'darling', 'Wendy’s hand comes home over the brass button. The line lets out its breath.')
  const children = d.word(128, 'children', 'The twins come forward as one; both point at themselves.')

  const opening = (p:number) => ease(p, open, emerge)
  const h = home(d, p => ({
    door:opening(p), knock:peak(p, 119.951, lift, slap) + .64 * peak(p, slap, 120.109, 120.132),
  }))
  caps(d, boys, (p, i) => ease(p, off + .007 * i, hats), p => hold(p, name, off, hats, surprise))
  d.block(p => {
    peter.route(p, [117, ...doorstep], [knock, ...doorstep], [best, -.14, 1.74, -.19],
      [glad, -.14, 1.74, -.19], [busy, ...doorstep], [hush, ...doorstep],
      [watch, ...presenter], [where, ...presenter])
    peter.watch(h.sole)
    peter.watch(slightly, hold(p, knock, best, glad, busy))
    peter.watch(wendy, ease(p, open, name))
    peter.mood.nod = -.28 * hold(p, best, first, glad, busy) + .24 * peak(p, lift, slap, hush)
    peter.mood.brow = -.53 * hold(p, knock, best, first, glad) + .41 * peak(p, first, glad, busy)
    peter.mood.bend = -.12 * hold(p, best, first, glad, busy)
    peter.mood.smile = .71 * ease(p, name, surprise)
    peter.pose('yearn', .52 * peak(p, please, good, children))

    crew.forEach((a, i) => {
      const [px, pz, facing] = company[i]
      const [tx, tz, turn] = petition[i]
      if (a === slightly) {
        a.route(p, [words, px, pz, facing], [tell, .71, 2.01, -1.79], [built, .71, 2.01, -2.1],
          [please, tx, tz, turn])
      } else if (a === nibs) {
        a.route(p, [built, px, pz, facing], [please, -1.07, 2.35, 1.93], [good, tx, tz, turn])
      } else if (a === boys[4] || a === boys[5]) {
        const k = i === 4 ? -1 : 1
        a.route(p, [glad, px, pz, facing], [busy, .194 * k, 2.83, -k * east],
          [tidy, px, pz, facing], [good, px, pz, facing], [children, tx, tz, turn])
      } else a.route(p, [hats, px, pz, facing], [children, tx, tz, turn])
      a.watch(peter, 1 - ease(p, busy, tidy))
      a.watch(h.sole, hold(p, busy, tidy, hope, ladyHere))
      a.watch(wendy, ease(p, open, name))
      a.mood.bend = -.08 * hold(p, best, first, glad, busy) + .18 * peak(p, hope, ladyHere, name)
        + (.21 + .028 * (i % 3)) * peak(p, off, hats, surprise)
      a.mood.nod = -.19 * hold(p, best + .044 * i, first + .045 * i, glad, busy)
        - .29 * peak(p, hope, ladyHere, name)
      a.mood.brow = .41 * peak(p, lift, hush, watch)
      a.mood.smile = .22 + .56 * hold(p, emerge, surprise, where, words) + .63 * ease(p, please, good)
      a.mood.jaw = .22 * peak(p, emerge, name, hats)
    })
    john.watch(h.vent, peak(p, busy, tidy, slap))
    nibs.pose('yearn', peak(p, built, please, good))
    slightly.mood.twist = -.43 * peak(p, words, tell, built)
    slightly.pose('embrace', .82 * peak(p, words, tell, built))
    curly.mood.lean = .22 * peak(p, first, busy, tidy)
    michael.mood.lean = -.17 * peak(p, hush, hope, open)

    tink.pose('sit', 1 - ease(p, watch, sneer))
    tink.place(x, z, 1.58, y - .052 * (1 - ease(p, watch, sneer)))
    tink.mood.smile = .64 * peak(p, watch, sneer, hope)
    tink.mood.brow = -.68
    tink.mood.tilt = .36 * peak(p, watch, sneer, hope)
    tink.mood.bend = .38 * peak(p, watch, sneer, hope)
    tink.mood.glow = .39 + .45 * peak(p, hush, sneer, hope)
    tink.watch(peter)
    tink.watch(wendy, ease(p, open, name))

    // Follow the inside pull, not the hinge. Retreat just beyond the
    // swept quarter-circle, then bring her round the free end of the leaf.
    const up = d.u(p, hush, hope), swing = opening(p)
    const at = point(h.innerLatch)
    const behind = at.x + .124 + .213 * swing, back = at.z - .31
    if (p < emerge) {
      wendy.place(mix(.62, behind, up), mix(0, back, up), east * (1 - up) - .62 * swing,
        .12 * (1 - up), -east * (1 - up))
      wendy.rest(1 - up)
      wendy.pose('kneel', peak(up, .16, .64, .95))
      wendy.stride(swing, .65 * peak(swing, 0, .51, 1))
    } else {
      wendy.rest(0)
      wendy.route(p, [emerge, behind, back, -.62], [122.414, .092, .47, .12],
        [name, .092, 1.04, 0], [off, ...lady], [where, ...lady], [words, .09, 1.69, 1.53],
        [tell, .09, 1.69, 1.36], [built, .09, 1.69, -.17], [please, ...lady])
    }
    wendy.mood.lids = 1 - ease(p, slap, hush)
    wendy.mood.bend = .44 * peak(up, 0, .42, 1)
    wendy.mood.tilt = -.28 * peak(p, hats, surprise, where)
    wendy.mood.brow = .79 * peak(p, hats, surprise, where)
    wendy.mood.jaw = .42 * peak(p, hats, surprise, where)
    wendy.mood.smile = .74 * ease(p, please, good)
    wendy.watch(h.innerLatch, hold(p, watch, hope, open, emerge))
    wendy.watch(peter, hold(p, emerge, name, surprise, where))
    wendy.watch(slightly, hold(p, where, words, built, please))
    wendy.watch(nibs, peak(p, built, please, good))
    wendy.watch(boys[4], ease(p, good, children))
  })
  d.contact(p => {
    tootles.part('Knocker sole').visible = false
    peter.hand('left', peter.local(.51, 1.24, .31), peak(p, knock, best, first), .19, .08, vec(0, -1, 0))
    peter.hand('right', point(h.sole), hold(p, tidy - .041, 119.95, 120.134, hush), .73)
    nibs.hand('right', nibs.at('head', -.067, .119, .04), peak(p, glad, busy, tidy), .19)
    curly.hand('left', curly.at('neck', .09, -.041, .052), peak(p, glad, busy, tidy), .64)
    john.hand('right', john.at('eyeR', -.034, .05, .07), peak(p, busy, tidy, slap), .63)
    for (const a of [michael, john]) a.hand('left', a.at('eyeL', .051, .06, .075), peak(p, name, off, hats), .31)
    for (const [i, twin] of [boys[4], boys[5]].entries()) {
      const other = boys[5 - i]
      twin.hand(i ? 'left' : 'right', other.at(i ? 'armR' : 'armL'), peak(p, glad, busy, tidy), .16)
      twin.hand('right', twin.at('chest', -.027, .062, .19), hold(p, good, children, 128.69, 128.99), .71, .06)
    }
    tink.hand('right', tink.at('eyeR', -.041, .037, .073), peak(p, watch, sneer, hope), .13)
    wendy.hand('right', point(h.innerLatch), hold(p, hope, ladyHere, emerge, 122.381), .82)
    for (const [side, sign] of [['left', 1], ['right', -1]] as const) {
      wendy.hand(side, wendy.local(sign * .39, 1.37, .38), peak(p, off, surprise, where), .08)
    }
    wendy.hand('right', wendy.at('chest', -.016, .154, .17), peak(p, please, good, children), .19)
  })
}
