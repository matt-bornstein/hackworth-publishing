import { paint, tone } from '../../../furniture/finishes'
import { front, radial, sequence, signs, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import type { Stage } from '../../../world/stage'
import { spark } from '../../../world/workshop'
import { brass, draw, honey, iron, lake, origin } from './ink'

const { cos, sin } = Math
const glass = paint('glass', 0xffe69c)

function lamp(m: Detail) {
  m.turn(brass, origin, [[-.196, .051], [-.19, .08], [-.179, .092], [-.146, .094],
    [-.137, .119], [-.121, .122], [-.114, .082], [-.083, .032]], 48)
  m.flutes(lake, origin, 37, [[-.183, .094, .005], [-.17, .099, .008], [-.151, .098, .008], [-.144, .094, .003]])
  m.turn(glass, origin, [[-.121, .076], [-.087, .098], [-.068, .105], [.002, .099],
    [.074, .076], [.137, .065], [.15, .065]], 42, 1, false)
  m.disc(iron, [0, -.073, 0], .022, .019)
  m.turn(honey, origin, [[-.065, .016], [-.046, .026], [-.027, .025], [.005, .016],
    [.046, .006], [.083, .0004]], 23)
  for (const k of signs) {
    m.tube(iron, [[k * .094, -.151, 0], [k * .136, -.066, 0], [k * .131, .068, 0],
      [k * .105, .124, 0], [k * .088, .14, 0]], [.007, .01, .007], 9, 18)
    m.bead(brass, [k * .104, .126, 0], .017, 14, 8)
  }
  radial(6, a => m.at(origin, [0, a, 0], () => {
    m.tube(brass, [[-.032, -.122, .08], [-.026, -.062, .105], [.024, .039, .092], [.052, .13, .061]],
      .003, 6, 16)
  }))
  m.turn(iron, origin, [[.122, .088], [.124, .148], [.139, .149], [.146, .118],
    [.178, .076], [.209, .061], [.223, .062]], 42)
  m.hoop(brass, [0, .132, 0], .15, .005, 52)
  radial(14, a => {
    m.rod(brass, [.056 * cos(a), .222, .056 * sin(a)], [.056 * cos(a), .254, .056 * sin(a)], .006)
  })
  m.turn(brass, origin, [[.247, .072], [.257, .077], [.264, .066], [.273, .03], [.29, .014]], 34)
  m.at([0, .319, 0], front, () => m.hoop(iron, origin, .038, .006, 32, 8))
}

/** Bent iron at a path forks over the glass. The shop lantern instead
 * hangs from the lower edge of the timber bracket above the serving hatch. */
export function lantern(s: Stage, name: string, at: P, aim: P, post = true) {
  const [x, y, z] = at
  draw(s.fixed, name, m => {
    lamp(m)
    if (!post) {
      m.tube(iron, [[0, .32, .027], [0, .35, -.02], [0, .408, 0], [0, .852, 0]], .009, 8, 16)
      return
    }
    m.turn(lake, [-.48, -y, 0], [[-.075, .118], [.069, .122], [.083, .113],
      [.115, .081], [.19, .074], [.226, .086], [.24, .061], [.42, .046], [.47, .044]], 32)
    m.flutes(iron, [-.48, -y, 0], 12, [[.422, .053, .012], [.507, .044, .01],
      [y + .08, .035, .009], [y + .216, .044, .012]])
    for (const h of [.181, .222, .492, y - .196, y + .208]) {
      m.hoop(brass, [-.48, h - y, 0], h < .32 ? .078 : .043, .008, 29)
    }
    m.tube(iron, [[-.48, .205, 0], [-.457, .424, 0], [-.372, .552, 0], [-.162, .598, 0],
      [.021, .506, 0], [.046, .384, 0], [.008, .347, 0], [-.035, .394, 0]], [.034, .021, .009], 12, 38)
    m.tube(brass, sequence(36, j => {
      const a = -2.9 + j * .249, r = .181 - .0046 * j
      return [-.309 + r * cos(a), .282 + r * sin(a), 0]
    }), [.015, .008, .004], 7)
    m.bead(tone(brass, 1.2), [-.48, .218, 0], .048, 16, 8)
  }, at)
  if (post) s.block(x - .48, z, .24, .24)
  spark(s.live, x, y, z, 0xffd466, .77, .45)
  s.practical(name, {
    at, aim, near: .25, color: 0xffdca3, range: 12,
    intensity: s.light === 'dusk' ? 21 : 13.8, angle: 1.33,
  })
}
