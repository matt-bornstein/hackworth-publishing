import { brass, bronze, ebony, gilt, paint, rosewood } from '../../../furniture/finishes'
import { radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { column } from '../../../world/workshop'
import { clamp, ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { prop } from '../props'
import { liftLeaf, trail } from './leaves'
import { focus, half, join, pi, piece, reach, type Nursery } from './room'

const { sin, cos } = Math

function poker(d: Direction) {
  const iron = paint('metal', 0x443f38)
  const tool = piece(d.s.live, 'The nursery poker', m => {
    m.turn(ebony, [0, 0, 0], [[-.088, .012], [-.077, .019], [-.045, .014],
      [0, .012], [.042, .013], [.055, .019], [.062, .011]], 20)
    m.flutes(rosewood, [0, 0, 0], 11, [[-.063, .016, 0], [-.054, .016, .003],
      [.036, .015, .003], [.044, .014, 0]], .23)
    m.at([0, -.109, 0], [half, 0, 0], () => m.hoop(brass, [0, 0, 0], .022, .004, 32, 7))
    m.turn(brass, [0, .052, 0], [[0, .013], [.003, .024], [.009, .022],
      [.012, .013], [.019, .008], [.029, .012], [.044, .008]], 24)
    m.turn(iron, [0, 0, 0], [[.092, .006], [.63, .005], [.667, .007], [.72, .0013]], 12)
    m.tube(iron, [[0, .673, 0], [.02, .664, 0], [.033, .646, 0], [.041, .621, 0]],
      [.005, .007, .005, .0008], 8, 11)
    for (let i = 0; i < 5; i++) m.hoop(bronze, [0, .091 + .006 * i, 0], .007, .0011, 12)
  })
  const tip = piece(tool, 'Poker · point')
  tip.position.y = .72
  return { tool, tip }
}

// Thirty separate engraved feet. Unwind only the current foot and leave
// every inch already below the sill in scale. The first tip just kisses the
// paving at the text's exact distance (not at a guessed stage floor).
function measure(d: Direction) {
  const flax = paint('batiste', 0xf4ddac), red = paint('satin', 0x96352a)
  const measure = piece(d.s.live, 'Thirty feet of holland')
  measure.position.set(.138, .74, -4.87)
  const foot = .3048
  const lengths = sequence(30, i => {
    const segment = piece(measure, `Measure · foot ${i + 1}`, m => {
      m.block(flax, [0, -foot / 2, 0], [.023, foot, .0011], .00021)
      for (const k of signs) {
        for (let j = 0; j < 48; j++) {
          const w = j === 0 ? .022 : j % 4 ? .004 : j % 12 ? .01 : .015
          m.block(j % 12 ? ebony : red, [w * .5 - .011, -j * foot / 48, k * .00057],
            [w, j % 4 ? .00063 : .00134, .00018])
        }
      }
      m.at([.005, -.014, .0002], [half, 0, 0], () =>
        m.hoop(brass, [0, 0, 0], .0034, .0011, 12))
    })
    return segment
  })
  const bob = piece(measure, 'Measure · brass shoe', m => {
    m.block(brass, [0, .012, 0], [.028, .024, .005], .001)
    for (const k of signs) m.bead(gilt, [.008 * k, .019, 0], [.0027, .0027, .0037], 12)
    m.rod(bronze, [-.016, .004, 0], [.016, .004, 0], .0034, .0034, 13)
  })
  const reel = piece(d.s.live, 'Holland measure · reel', m => {
    m.at([0, 0, 0], [0, 0, -half], () => {
      m.disc(brass, [0, 0, 0], .022, .053, 25)
      for (const k of signs) {
        m.disc(rosewood, [0, k * .019, 0], .067, .011, 36)
        for (const r of [.024, .058, .065]) m.hoop(gilt, [0, k * .024, 0], r, .0017, 36)
        radial(8, a => m.bead(brass, [.05 * sin(a), .025 * k, .05 * cos(a)], .0026))
      }
      m.turn(ebony, [0, 0, 0], [[-.132, .011], [-.119, .017], [-.054, .014], [-.027, .009]], 15)
    })
  })
  const roll = piece(reel, 'Holland measure · windings', m => {
    m.at([0, 0, 0], [0, 0, -half], () => m.disc(flax, [0, 0, 0], .057, .026, 48))
  })
  const crank = piece(reel, 'Holland measure · crank', m => {
    m.rod(brass, [.027, 0, 0], [.036, .043, 0], .0041)
    m.rod(brass, [.036, .043, 0], [.081, .043, 0], .0041)
    m.bead(rosewood, [.072, .043, 0], [.015, .01, .01], 18, 9)
  })
  const guide = piece(d.s.live, 'Measure · over the sill', m => {
    const curve = (u: number, v: number): P => [
      .138 + (u - .5) * .023,
      .74 + .003 + .007 * sin(pi * v),
      -4.388 - .482 * v,
    ]
    for (const sign of signs) m.patch(flax, 5, 36, (u, v) => curve(u, v), false, sign < 0)
    for (let i = 0; i < 19; i++)
      m.rod(i % 6 ? ebony : red, curve(0, i / 19), curve(.48, i / 19), .0007)
  })
  const thread = column(d.s.live, 0xe8d49d, .004, 1, 0, 0, 0)
  function letDown(f: number, deployed: boolean) {
    const feet = f * 30
    measure.visible = guide.visible = thread.visible = deployed
    for (let i = 0; i < 30; i++) {
      const visible = clamp(feet - i)
      lengths[i].visible = visible > 0
      lengths[i].scale.y = Math.max(.001, visible)
      lengths[i].position.y = -foot * Math.max(0, feet - i - 1)
    }
    bob.position.y = -foot * feet
    roll.scale.y = roll.scale.z = Math.sqrt(1 - .83 * f)
    crank.rotation.x = -(1 - roll.scale.y) * tau * 53
    if (deployed) join(thread, point(reel, 0, -.055 * roll.scale.y, 0), vec(.138, .745, -4.388))
  }
  return { reel, crank, letDown }
}

export function tape(d: Direction, n: Nursery) {
  d.cue(44, 'She would like to forget it. The leaves, remarkably inconvenient, will not go away.')
  const examine = d.word(44, 'examined them', 'Twirl a stem between finger and thumb in front of the glass.')
  const bones = d.word(44, 'skeleton leaves', 'Follow the open mesh from centre rib to edge with a nail.')
  const england = d.word(44, 'grew in England', 'Shake her head and put it down. Take up the light.')
  const crawl = d.word(44, 'crawled', 'Move on knees and one supporting hand along the open edge of the rug.')
  const candle = d.word(44, 'with a candle', 'Sweep the flame sideways just clear of the boards.')
  const foot = d.word(44, 'strange foot', 'Lift her weight from her hand and take up the poker from beside the jamb.')
  const rattle = d.word(44, 'rattled', 'Two short thrusts bring the iron to the lip of the flue.')
  const flue = d.word(44, 'chimney', 'Rake the far side and bring the point back clear of the fender.')
  const rap = d.word(44, 'tapped', 'Tap first one side of the return and then the other.')
  const wall = d.word(44, 'the walls', 'Put the iron back, stand and take the short way round the chair.')
  const pay = d.word(44, 'let down', 'Turn the lever, open the sash and settle the winding case in her left hand.')
  const start = d.word(44, 'tape from the window', 'Cast the brass tongue over the sill. Let it run.')
  const road = d.word(44, 'pavement', 'The last inches slip out; the metal kisses the paving.')
  const depth = d.word(44, 'thirty feet', 'Stop the case spinning, stoop over the graduated face and read.')
  const spout = d.word(44, 'a spout', 'Lean out to look each way. There is nothing to catch hold of.')
  d.cue(45, 'Get the tape home on the little winder, turn the catch, convince herself.')
  const close = d.word(45, 'had been', 'The window swings back without making the mystery any smaller.')
  const certain = d.word(45, 'dreaming', 'The hand rests on the catch, a moment longer than necessary.')

  const mary = d.actor('mary', -.44, -3.12)
  const leaf = trail(d)[0]
  const lamp = prop(d.s, 'candle')
  const rest = piece(d.s.live, 'A brass taper stand', m => {
    m.turn(bronze, [0, 0, 0], [[0, .092], [.018, .092], [.031, .051], [.049, .024],
      [.072, .016], [.082, .019], [.351, .012], [.401, .029], [.411, .069]], 24)
    m.disc(brass, [0, .416, 0], .072, .01, 28)
    m.hoop(brass, [0, .423, 0], .069, .0051, 33)
  })
  rest.position.set(3.792, 0, -1.005)
  d.s.block(rest.position.x, rest.position.z, .19, .19)
  const { tool } = poker(d)
  const { reel, crank, letDown } = measure(d)
  const take = mix(bones, england, .8), low = mix(england, crawl, .42)
  const back = mix(wall, pay, .09), walk = mix(wall, start, .35)
  const lever = mix(start, road, .26), open = mix(start, road, .52)
  n.gas(0)
  n.fire(.21)
  d.s.view(.83, 1.89, -.13, -2.76, .94)
  focus(d, 'Mrs. Darling · the search', false, () => mary.at('head', 0, .25, 0))
  d.guide(n.latch, 'The thirty-foot drop', true, .18)
  d.block((p, t) => {
    const kneel = hold(p, take - .03, low, candle, foot)
    const crouch = hold(p, candle - .023, foot, wall, walk)
    const bow = hold(p, start, road, spout, 45.11)
    mary.route(p, [44, -.44, -3.12, pi], [low, -.44, -3.36, pi],
      [crawl, -.04, -2.71, .78], [candle, 1.39, -.81, 1.23],
      [foot, 3.31, -.983, 2.08], [rattle, 3.41, -1.05, 2.62],
      [flue, 3.41, -1.05, 2.69], [rap, 3.45, -.98, 1.41], [back, 3.41, -.97, 2.11],
      [walk, 1.56, -.92, -1.84], [lever, -.06, -4.11, pi], [certain, -.06, -4.11, pi])
    mary.pose('kneel', kneel)
    mary.pose('crouch', crouch)
    mary.mood.bend = 1.54 * peak(p, take, low, crawl) +
      kneel * (1.349 + .065 * cos(3.2 * t)) * ease(p, low, crawl) + .53 * bow
    mary.mood.shake = .16 * peak(p, bones, take, england) * sin(t * 6.2) + .42 * peak(p, depth, spout, 45)
    mary.mood.brow = -.36 * peak(p, examine, bones, england) + .46 * bow
    mary.mood.nod = .15 * peak(p, close, certain, 46)
    mary.watch(p < take ? vec(-.23, 1.4, -3.87) : p < foot ? mary.local(.18, .1, .62) :
      p < back ? vec(4.03, .96, -2.05) : p < start ? vec(.06, 1.31, -4.51) : vec(.138, -2.1, -4.87))
    n.window(hold(p, lever, open, close, certain), 0, ease(p, close, certain))
    n.curtains(0, .52 * hold(p, lever, open, close, certain) * sin(t * 2.2))
  })
  d.contact((p, t) => {
    const lifted = 1 - ease(p, take, low)
    liftLeaf(mary, leaf, 1 - ease(p, low, crawl), lifted, sin(3.4 * t))
    mary.hand('left', point(leaf, 0, .063, .01), peak(p, examine, bones, take), .52, .038)
    const crawlAmount = hold(p, low, crawl, candle, foot)
    mary.hand('right', mary.local(-.212, .064, .437 + .062 * sin(t * 3.2)), crawlAmount, .06, .02, vec(0, -1, 0))
    const lampAt = reach(p, [take, vec(-.76, .073, -3.75)], [low, vec(-.76, .073, -3.75)],
      [crawl, mary.local(.254, .252, .678)], [candle, mary.local(.201 + .109 * cos(t * 3.1), .165, .64)],
      [foot, vec(3.62, .516, -.869)], [rattle, point(rest, 0, .493, 0)])
    const lightGrip = hold(p, take, low, rattle, flue)
    const flame = mary.hand('left', lampAt, lightGrip, .82)
    lamp.position.copy(lampAt).lerp(flame, lightGrip)
    const stand = vec(3.704, .783, -1.117)
    const thrust = peak(p, foot, rattle, flue) + peak(p, rattle, flue, rap)
    const tap = peak(p, flue, rap, wall) + peak(p, rap, wall, back)
    const holdIron = hold(p, candle, foot, back, walk)
    const stroke = reach(p, [foot, stand], [rattle, vec(3.684, .63, -1.51)],
      [flue, vec(3.73, .618, -1.491)], [rap, vec(3.56, .88, -1.008)],
      [wall, vec(3.55, .841, -.835)], [back, stand])
    const hand = mary.hand('right', stroke, holdIron, .87)
    tool.position.copy(stroke).lerp(hand, holdIron)
    const aim = vec(0, -1, 0).lerp(vec(4.033, .965, -2.05).sub(tool.position).normalize(), thrust)
      .lerp(vec(4.17, 1.09, -.949).sub(tool.position).normalize(), tap)
    tool.quaternion.setFromUnitVectors(vec(0, 1, 0), aim.normalize())
    const use = hold(p, start, open, 45.14, close)
    const out = ramp(p, open, road) * (1 - ramp(p, 45, close))
    reel.position.copy(reach(p, [lever, vec(-.35, .807, -4.458)], [open, vec(.138, .941, -4.363)],
      [road, vec(.138, .876, -4.35)], [45, vec(.138, .876, -4.35)], [close, vec(-.28, .807, -4.44)]))
    const grip = mary.hand('left', point(reel, -.084), use, .91)
    if (use > 0) reel.position.lerp(grip.add(vec(.084, 0, 0)), use)
    letDown(out, p >= open && p < close)
    const wind = hold(p, depth, spout, 45.15, close)
    mary.hand('right', point(crank, .072, .043, 0), wind, .89)
    const turn = hold(p, start, lever, lever + .002, open) + ease(p, close, certain)
    mary.hand('right', point(n.latch), turn, .77)
  })
}
