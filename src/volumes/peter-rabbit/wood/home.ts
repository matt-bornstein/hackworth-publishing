import { Vector3 } from 'three'
import { rabbit } from '../../../cast/peter-rabbit/rabbits'
import { sequence } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { at, ease, mix, pulse, u, type Play } from '../play'
import type { Visit } from '../story'
import { ash, draw, granite, origin } from './ink'
import { crossing, set } from './marks'

/** The broad turn on the same track that forked outside the rabbit-hole.
 * Only the trailing grains look back. Peter doesn't check his stride or
 * turn his head before the foremost foot reaches the sand. */
export function home(s: Stage, v: Visit): Play {
  s.view(2.868, 10.355, 2.633, 6.61, .799)
  const peter = rabbit(s, 'Peter')
  s.follow(v.line, 'Peter', peter.head, .57)
  const race = crossing([3.832, 7.417], [2.448, 6.731], [1.408, 5.196],
    [.568, 3.446], [.075, 1.239], [.011, -.294])
  const stride = at(31, 'running'), turn = at(31, 'behind'), reach = at(31, 'home'), rest = at(31, 'fir-tree')
  const length = race(1).distance
  const rng = random(55)
  // A mark for each take-off. Each grain has a ballistic arc and lands
  // once; a seek into its flight does not require the preceding footfall.
  const sand = sequence(Math.floor(length / peter.stride), i => {
    const d = (i + .31) * peter.stride
    const { position, yaw } = race(d / length)
    const grains = sequence(5, j => {
      const start = position.clone().add(new Vector3(j % 2 ? -.093 : .094, 0, -.259)
        .applyAxisAngle(new Vector3(0, 1, 0), yaw))
      const jump = new Vector3(rng() * .36 - .18, .134 + rng() * .192, -.18 - rng() * .46)
        .applyAxisAngle(new Vector3(0, 1, 0), yaw)
      const grain = draw(s.live, 'Kicked-up sand', m => {
        m.bead(j ? ash : granite, origin, [.016, .008, .009])
      })
      return { grain, start, jump }
    })
    return { d, grains }
  })
  return {
    cues: [
      [31, 'Barefoot and still wet, Peter shoots out of the bend in the lane.'],
      [at(31, 'never'), 'One long bound carries him over the loose grit.'],
      [stride, 'All four feet now; the hind pair come through together beneath the belly.'],
      [turn, 'Round the primroses with his eyes straight ahead and ears laid down his back.'],
      [at(31, 'till'), 'The last bend brings the open mouth of the bank directly ahead.'],
      [reach, 'Still at full stretch as he clears the fork in the great root.'],
      [at(31, 'big'), 'The forepaws brake on the pale sand.'],
      [rest, 'He comes to a stand under the arch and his ears droop with each breath.'],
    ],
    sample(p, t) {
      const brake = u(p, reach, rest)
      const travel = (Math.min(p, reach) - 31 + (rest - reach) * brake * (1 - .5 * brake)) /
        (reach - 31 + .5 * (rest - reach))
      const { position, yaw, distance } = race(Math.min(1, travel))
      const run = 1 - ease(p, 31.803, rest)
      set(peter, position.x, position.z, yaw)
      peter.pose({
        phase: t, coat: 'bare', shoes: 0, wet: .69, crouch: 1, steps: distance / peter.stride,
        hop: run, lean: .08 + .21 * run, pitch: -.144 + .411 * (1 - run),
        ears: mix(.65, .98, run) + .044 * (1 - run) * Math.sin(11 * t),
        blink: .84 * pulse(p, 31.894, 31.946, 31.989), chew: .19 + .41 * (1 - run),
      })
      for (const { d, grains } of sand) for (const { grain, start, jump } of grains) {
        const f = u(distance, d, d + .672)
        grain.visible = distance > d
        grain.position.copy(start).addScaledVector(jump, f)
        grain.position.y = .006 + 4 * jump.y * f * (1 - f)
        grain.rotation.set(4 * f, 0, 8 * f)
      }
    },
  }
}
