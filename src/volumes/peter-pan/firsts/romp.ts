import { clamp, ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { nurse, pi, type Nursery } from './room'

const { sin, cos } = Math

/** The little court at No. 14. Nana, who stands on her dignity, is the
 * only one left outside the dance. Her head follows the circuit instead. */
export function romp(d: Direction, n: Nursery) {
  d.cue(14, 'The blue braid passes muster. Nana noses the last small boy into his place.')
  const know = d.word(14, 'Mr. Darling knew it', 'George counts three, looks over the nurse and inclines his head.')
  const wonder = d.word(14, 'wondered uneasily', 'An abrupt reverse towards the window. Catch the hem of the curtain.')
  d.cue(15, 'A hand to the well-cut lapel; let the curtain drop and march away from it.')
  d.cue(16, 'Turn back into the path of the dog; each waits for the other to bow.')
  const doubt = d.word(16, 'did not admire him', 'The dog turns her nose away. His collar seems to pinch.')
  const assure = d.word(16, 'I know she admires', 'Mary comes to his arm and tries to catch the dog’s eye.')
  const sign = d.word(16, 'sign to the children', 'Behind George’s back beckon twice. Three pairs of eyes follow the fingers.')
  const dances = d.word(16, 'Lovely dances', 'Wendy takes his right hand. Michael draws his mother into the round.')
  const admit = d.word(16, 'Liza', 'Leave one place empty, looking down the landing for the last partner.')
  const small = d.word(16, 'Such a midget', 'The maid dips in her long skirt. John and Michael close the ring on her.')
  const skirt = d.word(16, 'long skirt', 'Swing off together; six arcs, every joined hand taking the weight of the next.')
  const oath = d.word(16, 'never see ten', 'Liza stands on tiptoe between two boys who are not much shorter.')
  const release = d.word(16, 'gaiety of those romps', 'Drop hands; make space in the middle by falling back a pace.')
  const centre = d.word(16, 'gayest of all', 'Only Mary cuts across the ring, turning over her left foot.')
  const spin = d.word(16, 'pirouette', 'Wind the arms in. Two quick turns and a third apparently out of reach.')
  const kiss = d.word(16, 'the kiss', 'For one instant her face comes level with his.')
  const dash = d.word(16, 'dashed at her', 'He makes the attempt a half-beat late; she has revolved away.')
  const stop = d.word(16, 'simpler happier family', 'Check the spin with a spread of the skirts. All but Nana are out of breath.')
  const name = d.word(16, 'coming of Peter Pan', 'Nana alone cocks her head towards the closed window.')

  const george = d.actor('george', -.36, -2.98)
  const wendy = d.actor('wendySchool', -1.32, .56)
  const john = d.actor('johnSchool', -.59, .66)
  const liza = d.actor('liza', .15, 6.9)
  const michael = d.actor('michaelSchool', .42, .61)
  const mary = d.actor('mary', 1.08, -.94)
  const nana = nurse(d, [14, .59, 1.67, -2.93], [know, .49, 1.54, -3.08],
    [wonder, .98, 1.48, -2.82], [15, 1.54, .81, -2.77], [16, .58, .16, -2.56],
    [doubt, .5, .11, -2.56], [assure, .5, .11, -1.73], [sign, .84, 1.15, .21],
    [dances, 1.34, 2.52, .47], [admit, 1.36, 2.9, -2.59], [stop, 1.36, 2.9, -2.64],
    [name, 1.1, 2.45, -2.96])
  n.gas(0)
  n.fire(.4)
  d.follow(george, mary)
  d.s.view(-.04, 4.42, -.07, -.55, 1.18)
  const ring = [george, wendy, john, liza, michael, mary]
  const call = (p: number) => hold(p, sign - .016, sign, sign + .027, dances)
  const ankle = (i: number) => pi + i * pi / 3
  const radius = .779, z0 = .25
  d.block(p => {
    const bow = peak(p, 16, doubt, assure)
    const pull = hold(p, wonder, wonder + .12, 15, 15.35)
    const wheel = ease(p, skirt, release) * 2 * pi
    n.curtains(.12 * pull, 0)
    nana.move(p, {
      tail: .13 + .52 * hold(p, dances, small, dash, stop),
      pitch: .096 * peak(p, 14, know, wonder) - .34 * bow - .29 * ease(p, stop, name),
      turn: -.5 * peak(p, doubt, assure, sign) + .24 * sin(wheel) - .26 * ease(p, stop, name),
    })
    george.route(p, [14, -.36, -2.98, .22], [know, -.48, -2.91, .15], [wonder, -.72, -3.14, -2.45],
      [15, -.86, -3.68, -2.94], [15.23, -.86, -3.67, .37], [16, -.22, -1.19, .5],
      [assure, -.22, -1.19, .5], [sign, -.22, -1.15, .86])
    george.watch(p < wonder ? michael : p < 15.22 ? vec(-.8, 1.44, -6) : p < assure ? nana.jaw : mary)
    george.mood.brow = -.52 * pull - .36 * bow
    george.mood.nod = .13 * peak(p, 14, know, wonder) + .06 * bow
    mary.route(p, [14, 1.08, -.94, -1.22], [16, 1.05, -.97, -1.65], [assure, .44, -1.23, -1.2],
      [sign, .43, -1.19, -.42])
    mary.watch(p < doubt ? nana.jaw : p < sign ? george : wendy)
    wendy.place(-1.32, .56, [george.x, george.z])
    john.place(-.59, .66, [mary.x, mary.z])
    michael.route(p, [14, .48, .86, .19], [know, .21, .65, .3], [wonder, .18, .65, 2.9])
    michael.mood.tilt = -.24 * peak(p, 14, know, wonder)
    liza.visible = p >= dances
    liza.route(p, [dances, .15, 6.9, pi], [admit, .12, 4.86, pi], [small, 0, z0 + radius, pi])
    liza.mood.bend = .34 * peak(p, admit, small, skirt)
    for (const [i, child] of [wendy, john, michael].entries()) {
      child.watch(p < know ? nana.jaw : mary)
      child.mood.nod = .19 * peak(p, sign, sign + .017 + .004 * i, dances)
    }
    if (p < sign) return
    const space = ease(p, release, centre), revolutions = 6 * pi * ease(p, spin, dash + .04)
    const miss = peak(p, kiss, dash, stop)
    for (const [i, a] of ring.entries()) {
      if (a === liza && p < small) continue
      const angle = ankle(i) + wheel
      const r = a === mary ? radius * (1 - space) : radius + .45 * space - (a === george ? .84 * miss : 0)
      const join = a === liza ? 1 : ease(p, sign + (i % 3) * .005, dances)
      const x = r * sin(angle), z = z0 + r * cos(angle)
      const dip = a === liza ? .034 * peak(p, skirt, oath, release) : 0
      const aSpin = a === mary ? revolutions : 0
      const face = angle + pi
      const angleLeft = Math.atan2(sin(face - a.yaw), cos(face - a.yaw))
      const travel = Math.hypot(a.x - x, a.z - z) * join + wheel * radius
      a.place(mix(a.x, x, join), mix(a.z, z, join), a.yaw + angleLeft * join + aSpin, dip)
      const dancing = hold(p, dances, small, release, centre)
      a.stride(travel, clamp(4 * join * (1 - join) + dancing))
      a.pose('dance', .62 * dancing + .76 * Number(a === mary) * hold(p, release, spin, dash, stop))
      a.watch(a === mary ? george : mary, join * (a === mary && p > spin && p < dash ? .08 : 1))
      a.mood.smile = .67 * hold(p, sign, small, stop, 17)
      a.mood.swing = sin(wheel) * .65 + (a === mary ? .82 * sin(revolutions * .5) : 0)
      a.mood.lean = -.084 * sin(wheel - .2 * i) + (a === mary ? .13 * miss : 0)
    }
    george.mood.bend += .29 * miss
  })
  d.contact((p, t) => {
    if (p < dances) {
      george.hand('right', vec(-1.13, 1.38, -3.55), hold(p, wonder, wonder + .12, 15, 15.27), .83)
      george.hand('left', george.at('chest', .046, .063, .153), hold(p, 15, 15.42, doubt, assure), .42)
      mary.hand('right', george.at('armL', .018, -.092, .046), hold(p, doubt, assure, sign, dances), .42)
      mary.hand('left', mary.local(.28, 1.24 + .039 * sin(8 * t), .31), call(p), .28, .64 + .3 * sin(8 * t))
    }
    for (const [i, a] of ring.entries()) {
      const next = ring[(i + 1) % 6]
      const when = i === 2 || i === 3 ? small : dances
      const weight = hold(p, when - .022, when + .004, release - .006, release + .009)
      if (!weight) continue
      const pair = a.at('armR').lerp(next.at('armL'), .5)
      pair.y -= .113 + .031 * sin(t * 2.14 + i)
      const hand = next.hand('left', pair, weight, .53, .41, vec(0, 1, 0))
      a.hand('right', hand.add(vec(0, .016, 0)), weight, .62, .51, vec(0, -1, 0))
    }
    if (p >= centre) {
      const missed = peak(p, kiss, dash, stop)
      const kissAt = point(mary.part('lips'), -.032, .003, .025)
      george.hand('right', kissAt.add(vec(.13, .01, -.11)), missed, .15, .03)
    }
  })
}
