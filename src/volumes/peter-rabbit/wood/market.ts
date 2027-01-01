import { paint, tone } from '../../../furniture/finishes'
import { front, radial, sequence, signs, tau } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { bouquet } from '../../../world/botany/blossoms'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { awning } from './bakehouse'
import { ash, brass, cream, draw, flax, frame, impressions, iron, joint, lake, oak, origin, rose, sage, sepia } from './ink'

const { cos, sin, abs, PI } = Math

function crate(m: Detail) {
  for (const side of signs) {
    for (const k of signs) {
      const x = .416 * side, z = .335 * k
      m.block(ash, [x, .158, z], [.061, .322, .062], .006)
      for (const h of [.077, .24]) m.bead(iron, [x, h, z + k * .064], .01, 9, 5)
    }
    for (let j = 0; j < 3; j++) {
      const h = .058 + j * .101
      m.block(tone(oak, 1 + .19 * j), [0, h, side * .378], [.943, .084, .031], .005)
      m.block(ash, [.46 * side, h, 0], [.027, .084, .757], .004)
    }
  }
  for (let i = 0; i < 7; i++) m.block(oak, [.122 * (i - 3), .018, 0], [.12, .032, .721], .005)
}

function apple(m: Detail, green: boolean) {
  const skin = paint('satin', green ? 0xb8bf55 : 0xd95137)
  m.patch(skin, 26, 16, (u, v) => {
    const a = tau * u
    const r = (.085 + .019 * v) * sin(PI * v) * (1 + .037 * cos(5 * a + .17 * v))
    const h = -.088 * cos(v * PI) - .031 * v ** 12 + .014 * (1 - v) ** 9
    return [r * sin(a), h, r * cos(a), .83 + .27 * v + .083 * cos(3 * a + v), u, v]
  }, true)
  m.rod(oak, [0, .051, 0], [.016, .123, .005], .0051, .0041)
  m.patch(sage, 4, 8, (u, v) => {
    const d = (u - .5) * sin(PI * v)
    return [.019 + .103 * v, .108 + .044 * sin(PI * v) - .019 * v + .027 * d * d,
      .077 * d, .76 + .28 * v, u, v]
  })
  m.bead(cream, [-.051, .056, .056], [.006, .008, .003], 9, 5)
}

function crock(m: Detail) {
  m.turn(cream, origin, [[0, .082], [.025, .101], [.214, .109], [.248, .074], [.256, .078]], 27)
  m.hoop(lake, [0, .074, 0], .106, .006)
  m.turn(rose, origin, [[.206, .124], [.242, .103], [.267, .114], [.285, .088]], 32)
  m.hoop(ash, [0, .234, 0], .111, .009)
  m.tube(ash, [[0, .231, .105], [.048, .26, .135], [.062, .224, .116],
    [-.063, .239, .112], [-.026, .268, .107], [.008, .232, .113]], .004, 5, 17)
}

function stall(s: Stage, x: number, z: number, yaw: number, flowers: boolean) {
  const root = joint(s.fixed, flowers ? 'Cut flowers and preserves' : 'Orchard stall', [x, 0, z], yaw)
  const rng = random(3148)
  draw(root, 'Two trestles · painted feet, canvas and hooks', m => {
    for (const k of signs) {
      const x = 1.63 * k
      m.turn(sage, [x, 0, -.64], [[-.04, .099], [.18, .09], [.216, .073], [2.345, .059],
        [2.407, .081], [2.429, .077], [2.721, .064], [2.781, .053]], 18)
      m.bead(brass, [x, 2.84, -.64], .078, 19, 8)
      for (const d of signs) {
        m.beam(oak, [k * 1.32, .03, .451 * d], [k * 1.32, .926, -.424 * d], .078, .071, .008)
      }
    }
    for (let i = 0; i < 7; i++) m.block(i % 2 ? ash : oak, [0, .92, .158 * (i - 3)], [3.38, .086, .155], .009)
    m.at([0, 2.73, -.64], origin, () => awning(m, 3.421, 1.559, 13, .327))
    m.rod(iron, [-1.614, 2.335, -.61], [1.614, 2.335, -.61], .021)
    for (const x of [-1.16, -.71, .89, 1.334]) {
      m.tube(iron, [[x, 2.301, -.6], [x, 2.352, -.641], [x, 2.351, -.56], [x, 2.151, -.526],
        [x, 2.139, -.479], [x, 2.182, -.451]], .009, 7, 18)
    }
    if (flowers) {
      for (const x of [-1.282, -.703]) {
        m.turn(lake, [x, .964, 0], [[0, .153], [.026, .149], [.311, .203], [.328, .213],
          [.356, .196], [.321, .184], [.063, .135]], 31)
        for (const h of [1.049, 1.196]) m.hoop(cream, [x, h, 0], .16 + (h - 1) * .16, .005)
      }
    }
  })
  if (flowers) {
    for (const x of [-1.282, -.703]) {
      const g = joint(root, 'A bunch of garden pinks', [x, 1.177, 0])
      bouquet(g, x < -1 ? 0xf9978b : 0xfff0de, true)
    }
    impressions(root, 'Rosehip jelly in cloth-capped crocks', crock, sequence(21, i => frame(
      [-.076 + (i % 7) * .239, .963, -.239 + Math.floor(i / 7) * .268], rng() * tau)))
  } else {
    impressions(root, 'Split-slat orchard crates', crate, [-1, 0, 1].map(k => frame([k * 1.057, .963, 0])))
    for (const green of [false, true]) {
      const prints = []
      for (let j = 0; j < 3; j++) {
        const m = 4 - Math.max(0, j - 1), n = 3 - Math.max(0, j - 1)
        for (let i = 0; i < n * m; i++) {
          const x = ((i % m) - (m - 1) / 2) * .19, z = (Math.floor(i / m) - (n - 1) / 2) * .215
          for (const k of green ? [0] : [-1, 1]) {
            prints.push(frame([x + k * 1.057, 1.081 + .146 * j, z], [.31 * rng(), tau * rng(), .35 * rng()], .88 + .18 * rng()))
          }
        }
      }
      impressions(root, green ? 'Codlings' : 'Russet apples', m => apple(m, green), prints)
    }
  }
  // The observer can approach either long side; do not block a whole
  // square of verge just because the awning is turned towards the path.
  for (let i = -4; i <= 4; i++) s.block(x + .377 * i * cos(yaw), z - .377 * i * sin(yaw),
    .4 * abs(cos(yaw)) + 1.4 * abs(sin(yaw)), .4 * abs(sin(yaw)) + 1.4 * abs(cos(yaw)))
}

function wheel(m: Detail) {
  m.at(origin, front, () => {
    for (const k of signs) m.hoop(iron, [0, k * .034, 0], .511, .011, 56)
    m.turn(oak, origin, [[-.04, .509], [-.034, .517], [.036, .517], [.043, .509],
      [.041, .463], [-.041, .465], [-.04, .508]], 54, 1, false)
    m.turn(lake, origin, [[-.1, .068], [-.079, .102], [.067, .098], [.091, .078]], 22)
    m.disc(brass, [0, .1, 0], .048, .021)
    radial(14, a => {
      m.rod(ash, [.073 * sin(a), 0, .073 * cos(a)], [.49 * sin(a), 0, .49 * cos(a)], .026, .014, 10)
      m.bead(brass, [.483 * sin(a), .044, .483 * cos(a)], .009)
    })
  })
}

export function handcart(s: Stage, x: number, z: number) {
  draw(s.fixed, 'The handcart with meal sacks', m => {
    for (const k of signs) {
      m.at([0, .518, k * .621], [0, k < 0 ? PI : 0, 0], () => wheel(m))
      m.beam(oak, [-.974, .612, k * .39], [2.148, .856, k * .468], .079, .066, .011)
      m.rod(sepia, [1.964, .839, k * .458], [2.19, .867, k * .475], .043)
      m.beam(oak, [-.937, .644, k * .39], [-.964, .01, k * .414], .074, .068, .01)
      for (let j = 0; j < 3; j++) {
        const y = .8 + .141 * j
        m.block(tone(sage, .78 + .18 * j), [0, y, k * .505], [1.92, .131, .069], .011)
        m.block(oak, [.944 * k, y, 0], [.046, .131, .997], .008)
      }
    }
    m.rod(iron, [0, .518, -.736], [0, .518, .731], .049)
    for (let i = 0; i < 7; i++) m.block(ash, [0, .69, (i - 3) * .146], [1.974, .072, .145], .006)
    for (const x of [-.601, 0, .598]) {
      m.turn(flax, [x, .731, 0], [[0, .221], [.143, .282], [.421, .25], [.56, .209],
        [.611, .064], [.642, .061], [.736, .104]], 17, 1.28)
      m.tube(ash, sequence(39, i => [x + .072 * sin(i * .51), 1.342 + .001 * i, .083 * cos(i * .51)]), .009)
      m.flutes(flax, [x, 1.304, 0], 17, [[0, .133, .009], [.063, .067, .022], [.17, .125, .029]])
    }
  }, [x, 0, z])
  s.block(x, z, 2.12, 1.52)
  s.block(x + 1.59, z, 1.274, 1.058)
}

export function market(s: Stage) {
  stall(s, -10.18, 5.567, .35, true)
  stall(s, 9.678, 3.635, -.846, false)
  handcart(s, -6.366, 9.81)
  for (const x of [-.365, 7.745]) {
    const g = joint(s.fixed, 'Pinks before the shop doorway', [x, 0, -1.745])
    draw(g, 'Glazed window tub', m => {
      m.turn(sage, origin, [[0, .218], [.05, .244], [.45, .294], [.49, .322], [.55, .317],
        [.557, .281], [.475, .274]], 36)
      m.hoop(cream, [0, .43, 0], .294, .009)
    })
    bouquet(joint(g, 'High flowers', [0, .457, 0]), 0xe97079, true)
    s.block(x, -1.745, .669, .662)
  }
}
