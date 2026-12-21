import { Vector3 } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { pi, sequence } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, spark } from '../../../world/workshop'
import { bulkheads } from '../ship/bulkheads'
import { foredeck } from '../ship/foredeck'
import { beam, bow, hull, stern } from '../ship/hull'
import { greenEye } from '../ship/lamps'
import { rig } from '../ship/rig'
import { sails } from '../ship/sails'
import { beach, waterline } from '../ship/sea'
import { tide } from './layout'
import { make, origin, rind, wood } from './woodcraft'

/** Reverse the shot of Kidd's Creek. The same starboard ladder that
 * Peter reaches in XV:4 is at the head of the swimming lane in XV:3.
 * Only the exterior is seen from shore. Use the actual ship components,
 * including the wind on the gathered canvas, in two offset frames. */
export function anchorage(s: Stage) {
  const crossing = -1.65
  const x = 6 + beach(crossing), deck = tide - waterline
  const structure = group(s.fixed, x, deck, crossing, pi)
  const rigging = group(s.live, x, deck, crossing, pi)
  structure.name = 'Kidd’s Creek · the anchored brig'
  const fixed = s.fixed.children.length, live = s.live.children.length, walls = s.walls.length
  hull(s)
  foredeck(s)
  bulkheads(s).door(0)
  rig(s)
  sails(s)
  structure.add(...s.fixed.children.slice(fixed))
  rigging.add(...s.live.children.slice(live))
  // The rig and the cabins register obstacles in deck coordinates.
  // They are entirely beyond the visitor's wading limit in this shot.
  s.walls.length = walls

  make(structure, 'Weather deck and the one green eye', m => {
    const sides = sequence(81, i => bow + (stern - bow) * i / 80)
    m.face(wood, origin, [...sides.map(z => [beam(z), z] as [number, number]),
      ...sides.reverse().map(z => [-beam(z), z] as [number, number])])
    m.rod(rind, [5.54, .74, greenEye[2]], greenEye, .059, .034)
    m.bead(tone(paint('filament', 0x4cff99), 3.74), greenEye, [.083, .124, .083], 19, 12)
    m.at(greenEye, origin, () => {
      for (const i of [-1, 1]) m.disc(rind, [0, i * .126, 0], .116, .037)
    })
  })
  spark(structure, ...greenEye, 0x53ffab, 3.1, .49)
  const p = new Vector3(x - greenEye[0], deck + greenEye[1], crossing - greenEye[2])
  s.lightAt(p.x, p.y, p.z, 0x51ff93, 3.96, 6.8)
  return p
}
