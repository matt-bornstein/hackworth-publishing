import { DoubleSide, MeshStandardMaterial, SphereGeometry } from 'three'
import { mesh } from '../../../world/workshop'
import { ease, hold, peak, point, vec, type Direction } from '../direction'
import { asleep, eyes, focus, pi, type Nursery } from './room'

const { sin } = Math

/** Not a visit to No. 14 in the present. Even the return of the bolt
 * belongs to Peter's memory, whose accuracy the narrator questions. */
export function barred(d: Direction, n: Nursery) {
  d.cue(61, 'A single bed, one small light. Peter looks in from the air, utterly certain of a welcome.')
  const always = d.word(61, 'always keep', 'Lift the imagined fastening without laying a hand on it.')
  const open = d.word(61, 'open for me', 'An inviting space in the woodwork; he goes away quite unconcerned.')
  const first = d.word(61, 'moons', 'First moon: clear the roof. The slit between the leaves narrows.')
  const second = d.word(61, 'moons', 'Second moon: the brass catch drops. Somebody is under the quilt.', 2)
  const third = d.word(61, 'moons', 'Third moon: the sliding bar enters its keep.', 3)
  const back = d.word(61, 'flew back', 'A quick descent with both arms reaching, expecting the opening.')
  const bolt = d.word(61, 'window was barred', 'Stop outside. The fingers flatten against glass exactly opposite the brass.')
  const forgotten = d.word(61, 'forgotten', 'Try again nearer the glass this time; look from one side to the other.')
  const boy = d.word(61, 'another little boy', 'Follow his glance to the small head which has taken the place of his.')
  const bed = d.word(61, 'sleeping in my bed', 'The sleeper turns to the light. Peter takes back the extended hand.')
  const trueAt = d.word(62, 'not sure', 'For a fraction it seems the whole thing, even the shadow of the bar, might disappear.')
  const believed = d.word(62, 'Peter thought', 'He presses the heel of the remaining hand once more against the cold pane.')
  const frightened = d.word(62, 'scared them', 'The palm slips. He drifts backwards without turning his back on the bed.')
  const peter = d.actor('peter', -.26, -5.12)
  const other = d.actor('boy', -2.64, -1.18)
  const moon = mesh(d.s.live, new SphereGeometry(.55, 32, 24),
    new MeshStandardMaterial({ color: 0xebe7cd, emissive: 0xc9dfed, side: DoubleSide }), 0, 0, 0)
  moon.name = 'Moons and moons and moons'
  moon.castShadow = false
  const beam = d.s.lightAt(0, 2.91, -4.21, 0x8dbbff, 0, 4.61)
  beam.name = 'The passing moons'
  d.s.view(-1.02, -.156, -.1, -4.32, 1.37)
  focus(d, 'Peter’s window', false, p =>
    p < open || p > back ? eyes(peter).add(vec(0, .17, 0)) : vec(-.06, 1.29, -4.442))
  focus(d, 'Another little boy', true, () => eyes(other).add(vec(0, .21, 0)))
  d.block((p, t) => {
    const aperture = hold(p, always, open, first, second)
    const bar = 1 - hold(p, 61, always, second, third)
    const hesitate = peak(p, bed, trueAt, believed)
    const doubt = peak(p, 62, trueAt, believed)
    n.window(aperture, bar, 1 - hold(p, 61, always, first, second))
    n.curtains(.056 * hesitate, aperture * sin(t * 2.53))
    n.wendy.tuck(ease(p, first, second))
    n.fire(.22 + .14 * hesitate)
    n.nights(.51 * (1 - .82 * doubt), 0, 0)
    d.s.exposure = .96 - .22 * doubt
    const arc = ease(p, open, first) + ease(p, first, second) + ease(p, second, third)
    const lit = sin(pi * (arc % 1))
    beam.intensity = 2.74 * lit
    moon.visible = p > open && p < third
    moon.position.set(-5.7 + (arc % 1) * 11.4, 1.13 + lit * 3.48, -13.867)
    peter.route(p, [61, -.26, -5.12, .1, .974], [always, -.13, -5.01, .14, 1.013],
      [open, -.21, -5.38, -1, 1.138], [first, -1.5, -7.8, -2.17, 3.1, .41],
      [second, -2.9, -9.18, -2.89, 4.18, .78], [third, 1.15, -8.92, -.37, 2.9, .58],
      [back, .21, -6.57, -.11, 1.653, .53], [bolt, -.316, -4.929, 0, .818, .079],
      [forgotten, -.398, -4.87, -.07, .87, .042], [boy, -.251, -4.856, -.392, .873],
      [bed, -.267, -4.89, -.459, .916], [believed, -.257, -4.912, -.149, .938],
      [frightened, -.356, -5.216, -.41, .984], [63, -.424, -5.777, -.53, 1.018, -.36])
    peter.visible = p < first || p >= third
    peter.fly(1, .115 + .19 * aperture)
    peter.mood.bend = -.14 * peak(p, back, bolt, forgotten)
    peter.mood.grief = .69 * ease(p, forgotten, bed)
    peter.mood.tilt = .173 * peak(p, bolt, forgotten, boy)
    peter.mood.brow = -.41 * peak(p, bolt, forgotten, bed)
    peter.mood.smile = .39 * (1 - ease(p, back, bolt))
    peter.watch(p < forgotten ? n.latch : other)
    other.visible = p >= second
    asleep(other, 'wendy')
    other.place(-2.676, -1.18, pi / 2, .663, -pi / 2, .136 * ease(p, boy, bed))
    other.mood.tilt = .21 * ease(p, boy, bed)
  })
  d.contact(p => {
    // The lever and bolt are inside; neither grip may cross the pane.
    const left = hold(p, back, bolt, believed, frightened)
    const right = hold(p, back, bolt, boy, bed)
    peter.hand('left', point(n.left, .901, 1.61 - .076 * ease(p, believed, frightened), -.084),
      left, .032, .017, vec(0, 0, 1))
    peter.hand('right', point(n.left, .691, 1.68 + .072 * peak(p, bolt, forgotten, boy), -.084),
      right, .071, .011, vec(0, 0, 1))
  })
}
