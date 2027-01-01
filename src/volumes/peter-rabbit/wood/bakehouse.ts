import { paint, tone } from '../../../furniture/finishes'
import { front, radial, sequence, signs, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import type { Stage } from '../../../world/stage'
import { half, random, sign, spark } from '../../../world/workshop'
import { ash, brass, chalk, cream, draw, flax, frame, granite, honey, impressions, iron, lake,
  oak, origin, rose, sage, sepia } from './ink'
import { lantern } from './lantern'

const { cos, sin, PI } = Math
const tile = paint('alabaster', 0x777e83), clay = paint('alabaster', 0xc37555)
const mortar = paint('alabaster', 0xe0c6ac), glaze = paint('satin', 0x9db5a8)

function casement(m: Detail) {
  const glass = paint('glass', 0xb4d4cd)
  m.block(sage, [0, -.931, .083], [2.37, .107, .36], .019)
  m.block(ash, [0, .922, .024], [2.42, .134, .262], .018)
  for (let i = 0; i < 5; i++) {
    const x = .535 * (i - 2)
    m.block(lake, [x, 0, 0], [.079, 1.86, .136], .01)
    m.block(sage, [x, 0, .072], [.044, 1.86, .034], .005)
    if (i === 4) continue
    for (let j = 0; j < 3; j++) {
      const y = (j - 1) * .588
      m.block(glass, [x + .267, y, 0], [.52, .58, .009])
      m.block(sage, [x + .267, y - .291, .018], [.542, .052, .079], .006)
      for (const k of signs) m.beam(iron, [x + .267, y - .29 * k, .022],
        [x + (j % 2 ? .043 : .495), y, .022], .013, .012)
    }
  }
  for (const k of signs) {
    const x = 1.169 * k
    m.block(ash, [x, 0, .05], [.126, 1.87, .247], .014)
    m.beam(lake, [k * .87, -1.22, .094], [k * .87, -.962, .222], .079, .084, .011)
  }
}

function shell(s: Stage) {
  // Front service opening: x=.40..3.50. The empty opening next to it
  // (x=4.32..6.28) is the public way into the bakehouse.
  draw(s.fixed, 'Bakehouse · chalk infill, king posts and open casements', m => {
    for (let i = 0; i < 14; i++) {
      const z = -1.89 - .378 * i
      m.block(tone(oak, .88 + .19 * sin(i)), [3.7, -.072, z], [7.17, .174, .375], .008)
      for (let j = 0; j < 6; j++) m.bead(iron, [.36 + j * 1.342, .016, z], [.011, .004, .011])
    }
    for (const k of signs) {
      const x = 3.7 + k * 3.56, z = k < 0 ? -1.77 : -7.04
      // Separate sill, head and returns. The light passes through both
      // windows and catches the moulded splays on the opposite side.
      for (const end of signs) m.block(chalk, [x, 2.11, -4.405 + 1.875 * end], [.223, 4.29, 1.46], .014)
      m.block(chalk, [x, .517, -4.405], [.23, 1.12, 2.41], .009)
      m.block(chalk, [x, 3.57, -4.405], [.223, 1.401, 2.41], .01)
      m.at([x, 1.979, -4.405], [0, k * half, 0], () => casement(m))
      for (const h of [.19, 3.36, 4.21]) m.block(oak, [x, h, -4.405], [.279, .146, 5.48], .02)
      for (const h of [3.73, 4.21]) m.block(oak, [3.7, h, z], [7.48, .168, .32], .016)
      m.at([3.7, 4.21, z], front, () => m.mould(chalk, origin, [
        [-.119, [[-3.58, 0], [3.58, 0], [0, -2.62]]],
        [.119, [[-3.58, 0], [3.58, 0], [0, -2.62]]],
      ]))
      for (const side of signs) {
        const end: P = [3.7 + side * 3.68, 4.236, z]
        m.beam(oak, end, [3.7, 6.882, z], .213, .374, .017)
        m.beam(ash, [3.7 + side * 1.82, 4.251, z], [3.7, 5.981, z], .141, .311, .021)
        for (let j = 1; j < 6; j++) {
          const x = 3.7 + side * j * .575, h = 2.56 - j * .398
          m.block(oak, [x, 4.26 + h / 2, z], [.117, h, .289], .013)
        }
      }
      m.block(oak, [3.7, 5.635, z], [.23, 2.83, .32], .021)
    }
    m.block(chalk, [3.7, 2.1, -7.04], [7.33, 4.315, .268], .013)
    m.block(chalk, [3.7, 4.035, -1.77], [7.27, .618, .23], .017)
    for (const [x, w] of [[.268, .32], [3.887, .771], [6.77, .94]]) {
      m.block(chalk, [x, 1.881, -1.77], [w, 3.742, .218])
    }
    for (const x of [.16, .405, 3.5, 4.25, 6.31, 7.25]) {
      m.block(lake, [x, 1.87, -1.754], [.164, 3.81, .344], .019)
      m.block(sage, [x, 1.872, -1.56], [.129, 3.74, .064], .014)
      for (const y of [.29, 3.4]) {
        m.block(oak, [x, y, -1.77], [.23, .19, .453], .019)
        m.bead(brass, [x, y, -1.533], .022, 12, 7)
      }
    }
    for (const z of [-2.37, -4.41, -6.43]) {
      m.block(oak, [3.7, 4.036, z], [7.23, .19, .159], .016)
      for (const k of signs) m.beam(ash, [3.7 + k * 3.52, 4.08, z], [3.7, 6.68, z], .162, .171, .017)
    }
    // Tongue-and-groove door folded inwards, with a thumb latch and
    // straps on the accessible side facing back into the public passage.
    m.at([6.32, 0, -2.723], [0, -half, 0], () => {
      for (let i = 0; i < 9; i++) {
        m.block(tone(sage, .97 + .14 * cos(i)), [i * .207 - .828, 1.812, 0], [.204, 3.59, .103], .009)
      }
      for (const y of [.53, 2.86]) {
        m.block(oak, [0, y, .079], [1.85, .174, .078], .016)
        m.block(iron, [.428, y, .134], [1.077, .106, .026], .012)
        for (let j = 0; j < 6; j++) m.bead(brass, [.829 - j * .163, y, .145], .024)
      }
      m.beam(oak, [-.87, .593, .095], [.883, 2.817, .095], .143, .066, .012)
      m.tube(iron, [[-.721, 1.37, .043], [-.721, 1.436, .18], [-.721, 1.676, .18], [-.721, 1.724, .043]], .024, 9, 18)
    })
  })
  s.block(3.7, -7.04, 7.57, .331)
  for (const x of [.14, 7.26]) s.block(x, -4.405, .398, 5.49)
  s.block(2.2, -1.755, 4.38, .524)
  s.block(6.79, -1.755, 1.185, .51)
  s.block(6.31, -2.723, .397, 1.94)
}

function roof(s: Stage) {
  const rng = random(895)
  for (const k of signs) {
    const slates = sequence(20, i => sequence(20, j => {
      const d = i * .206
      return frame([3.7 + k * (4.018 - d), 4.061 + .743 * d + .01 * rng(),
        -7.48 + j * .32 + .131 * (i % 2)], [0, 0, -.616 * k], [1, .91 + .259 * rng(), 1])
    })).flat()
    impressions(s.fixed, 'Eaved blue-grey slates', m => {
      m.block(tile, origin, [.386, .061, .316], .009, .023)
      m.block(tone(tile, .72), [k * .17, .031, 0], [.017, .007, .286], .002)
    }, slates)
    draw(s.fixed, 'Sarking below the slate', m => {
      m.at([3.7 + k * 2.017, 5.438, -4.4], [0, 0, -k * .639], () => {
        for (let i = 0; i < 17; i++) {
          m.block(tone(oak, .8 + .15 * sin(i)), [.298 * (i - 8), 0, 0], [.299, .076, 6.217], .004)
        }
      })
    })
  }
  draw(s.fixed, 'Ridge tiles, warm chimney stack and fluted pots', m => {
    for (let j = 0; j < 22; j++) m.at([3.7, 6.99, -7.49 + .299 * j], front, () => {
      m.turn(tile, origin, [[-.17, .157], [-.146, .163], [-.122, .142], [.17, .131]], 21)
    })
    m.block(mortar, [2.03, 6.137, -6.18], [.718, 3.58, .772])
    for (let i = 0; i < 15; i++) {
      const y = 5.68 + i * .149
      for (const k of signs) for (let j = 0; j < 3; j++) {
        const sign = i % 2 ? 1 : -1
        const color = tone(clay, .77 + .54 * rng())
        m.block(color, [2.03 + .239 * (j - 1), y, -6.18 + k * .367], [.232, .136, .093], .011)
        m.block(color, [2.03 + k * .371, y, -6.18 + .235 * (j - 1) + .012 * sign], [.078, .136, .226], .012)
      }
    }
    m.block(tile, [2.03, 7.951, -6.18], [1.03, .211, 1.04], .034)
    for (const k of signs) {
      const p: P = [2.03, 8.014, -6.18 + .22 * k]
      m.turn(clay, p, [[0, .218], [.09, .21], [.242, .154], [.47, .146], [.508, .17],
        [.58, .168], [.581, .119], [.19, .142]], 38, 1, false)
      m.flutes(clay, p, 21, [[.175, .18, .02], [.243, .169, .017], [.477, .156, .014]])
    }
  })
}

/** A real scalloped cloth canopy, edged in thread on both sides. */
export function awning(m: Detail, width: number, length: number, count: number, pitch: number) {
  const w = width / count
  for (let j = 0; j < count; j++) {
    const x = j * w - width / 2, stuff = j % 2 ? flax : rose
    const wave = (u: number) => .013 * sin(PI * u)
    m.patch(stuff, 11, 13, (u, v) => {
      const y = -pitch * v - .071 * sin(PI * v) + wave(u)
      return [x + u * w, y, length * v, .96 + 4 * wave(u), u * w, length * v]
    }, false, true)
    const hem = (u: number, v: number): P => [
      x + w * u, -pitch - (.091 + .167 * sin(u * PI) ** .69) * v + wave(u), length + .025 * v,
    ]
    m.patch(stuff, 18, 5, (u, v) => [...hem(u, v), .78 + .21 * v, u * w, v * .21], false, true)
    m.tube(cream, sequence(26, k => hem(k / 25, .936)), .006, 5)
    m.tube(cream, sequence(17, i => [x, -pitch * i / 16 - .071 * sin(PI * i / 16), length * i / 16]), .0054, 5)
  }
  m.rod(iron, [-width / 2, -pitch, length], [width / 2, -pitch, length], .024, .024, 17)
  for (const k of signs) {
    const x = k * (width / 2 - .056)
    m.beam(oak, [x, -.037, 0], [x, -pitch, length], .061, .062, .007)
    m.rod(iron, [x, -pitch - .59, 0], [x, -pitch, length], .027, .027, 11)
    m.bead(brass, [width / 2 * k, -pitch, length], .049, 14, 8)
  }
}

function counter(s: Stage) {
  draw(s.fixed, 'Morning bread · a scalloped Turkey-red awning', m => awning(m, 3.5, 1.31, 13, .371),
    [1.937, 4.195, -1.656])
  draw(s.fixed, 'Fold-down counter with shell drawers and warm crocks', m => {
    m.block(lake, [0, .473, 0], [3.145, .989, .395], .012)
    for (let i = 0; i < 17; i++) m.block(tone(sage, .87 + .14 * sin(i)), [(i - 8) * .18, .475, .213],
      [.169, .98, .047], .008)
    for (const y of [.117, .944]) m.block(ash, [0, y, .255], [3.195, .101, .081], .012)
    for (let j = 0; j < 3; j++) {
      const x = j - 1
      m.block(lake, [x, .554, .265], [.919, .558, .081], .018)
      m.block(sage, [x, .55, .296], [.831, .463, .072], .029)
      m.at([x, .562, .34], front, () => m.hoop(brass, origin, .101, .011, 24))
      m.bead(brass, [x, .652, .34], .04)
      m.block(oak, [x, .81, -.178], [.94, .26, .152], .021)
      m.bead(brass, [x, .81, -.26], .042)
    }
    m.block(ash, [0, 1.063, .014], [3.44, .109, .791], .029, .057)
    for (let j = 0; j < 3; j++) {
      const x = .492 + j * .31
      m.turn(j % 2 ? cream : glaze, [x, 1.118, -.12], [[0, .076], [.016, .091], [.05, .102],
        [.224, .106], [.25, .073], [.256, .08], [.277, .082]], 29)
      m.disc(oak, [x, 1.401, -.12], .086, .033)
      m.hoop(rose, [x, 1.203, -.12], .103, .005)
      m.bead(brass, [x, 1.429, -.12], .017)
    }
  }, [1.952, 0, -1.793])
  s.block(1.95, -1.788, 3.483, .814)
  draw(s.fixed, 'Gold wheat on the baker’s fascia', m => {
    m.block(lake, origin, [2.673, .649, .178], .038)
    m.block(sage, [0, 0, .084], [2.526, .539, .067], .018)
    for (const k of signs) {
      m.rod(iron, [.91 * k, .301, 0], [.91 * k, .719, -.232], .026)
      m.rod(brass, [k * 1.08, -.209, .13], [k * 1.171, .229, .128], .008, .005)
      for (let i = 0; i < 7; i++) for (const j of signs) {
        m.at([k * (1.151 + j * .024) + i * k * .006, -.048 + .032 * i, .131], [0, 0, -.67 * j * k],
          () => m.bead(brass, origin, [.016, .041, .013], 11, 6))
      }
    }
  }, [5.344, 3.919, -1.335])
  sign(s.fixed, 'BAKER', 1.967, .419, 5.344, 3.919, -1.211, '#466a67', '#fff2b7')
  lantern(s, 'The baker’s lamp beneath the awning', [1.68, 3.36, -.658], [1.23, 1.191, -1.49], false)
}

/** The lining is open to the fire; individual voussoirs turn the arch.
 * Its light reaches the table and the back of the baker's apron. */
function oven(s: Stage) {
  const rng = random(472)
  draw(s.fixed, 'Firebrick oven and live coals', m => {
    m.block(granite, [0, .567, .158], [2.792, 1.136, 1.22], .048)
    m.block(mortar, [0, 2.347, -.364], [2.739, 2.658, .31], .023)
    for (const k of signs) {
      m.block(mortar, [k * 1.1, 1.836, .182], [.472, 1.413, 1.046])
      for (let j = 0; j < 8; j++) {
        m.block(tone(clay, .72 + .53 * rng()), [k * 1.088, 1.22 + .178 * j, .686], [.468, .163, .189], .017)
      }
      m.rod(iron, [.74 * k, 1.202, -.211], [.74 * k, 1.202, .537], .039)
    }
    m.block(tile, [0, 1.124, .251], [2.874, .127, 1.421], .039)
    m.block(mortar, [0, 3.089, .192], [2.765, 1.302, 1.127], .031)
    for (let j = 0; j < 17; j++) {
      const a = PI * (j + .5) / 17
      m.at([.87 * cos(a), 1.553 + .87 * sin(a), .237], [0, 0, a], () => {
        m.block(tone(clay, .87 + .33 * rng()), origin, [.331, .151, 1.243], .016)
      })
    }
    for (let n = 0; n < 130; n++) {
      const p: P = [1.36 * (rng() - .5), 1.219 + .081 * rng(), -.086 + rng() * .684]
      m.bead(n % 5 ? tone(sepia, .66) : honey, p, [.073, .043, .054], 9, 6)
    }
    for (let i = 0; i < 6; i++) m.rod(sepia, [-.61, 1.309 + i * .013, .19 + .051 * i],
      [.61, 1.29 + i * .023, .533 - i * .096], .056, .036, 13)
    for (let i = 0; i < 11; i++) m.tube(honey, [[i * .107 - .541, 1.34, .209],
      [i * .107 - .582, 1.463, .29], [i * .107 - .522, 1.615 + .26 * rng(), .249]], [.061, .052, .002], 9, 9)
    m.block(oak, [0, 2.794, .791], [2.897, .133, .246], .028)
    for (const x of [-.983, -.729, -.46, .686, 1]) {
      m.at([x, 2.995, .803], front, () => m.turn(cream, origin, [[-.036, .096], [-.01, .117], [.018, .149],
        [.026, .14], [.007, .12], [0, .098]], 27))
    }
  }, [1.98, 0, -6.298])
  s.block(1.98, -6.108, 2.877, 1.664)
  s.lightAt(1.98, 1.639, -5.55, 0xff9e47, 7.7, 5.63)
  spark(s.live, 1.98, 1.449, -5.628, 0xffad58, 1.89)
}

function bench(s: Stage) {
  draw(s.fixed, 'Kneading bench · rolling pin, dough and tiered weighing pans', m => {
    for (const k of signs) for (const j of signs) {
      m.turn(oak, [k * 1.17, 0, j * .514], [[0, .093], [.096, .097], [.151, .077],
        [.991, .084], [1.07, .113], [1.153, .121]], 17)
    }
    for (let i = 0; i < 6; i++) m.block(ash, [0, 1.189, (i - 2.5) * .223], [2.731, .141, .221], .011)
    m.block(oak, [0, .31, 0], [2.471, .114, 1.198], .013)
    for (let j = 0; j < 3; j++) {
      const x = -.746 + j * .749
      m.turn(j === 1 ? cream : glaze, [x, .37, 0], [[0, .226], [.041, .259], [.26, .306], [.481, .291],
        [.544, .198], [.566, .213], [.586, .211]], 29)
      m.hoop(rose, [x, .664, 0], .306, .013)
      m.disc(oak, [x, .967, 0], .221, .059, 27)
    }
    m.at([.257, 1.354, .358], [0, .3, half], () => {
      m.turn(ash, origin, [[-.501, .047], [-.442, .051], [-.321, .03], [-.32, .084], [-.291, .097],
        [.283, .097], [.317, .083], [.318, .031], [.449, .049], [.501, .044]], 31)
    })
    m.bead(cream, [.26, 1.305, -.162], [.419, .088, .291], 29, 15)
    m.turn(glaze, [.921, 1.26, -.226], [[0, .146], [.032, .147], [.266, .276], [.291, .296],
      [.311, .284], [.282, .252], [.06, .122]], 31)
    m.rod(ash, [.897, 1.349, -.226], [1.129, 1.922, -.23], .03, .021)
    m.turn(iron, [-.803, 1.26, 0], [[0, .251], [.075, .232], [.117, .051], [.751, .036], [.831, .062]])
    m.beam(brass, [-1.238, 2.034, 0], [-.364, 2.079, 0], .049, .039, .009)
    for (const k of signs) {
      const x = -.8 + .411 * k, y = 1.595 + k * .019
      m.turn(brass, [x, y, 0], [[-.064, .061], [-.033, .156], [0, .217],
        [.026, .221], [.014, .207], [-.044, .09]], 24)
      radial(3, a => m.rod(iron, [x + .218 * sin(a), y + .016, .218 * cos(a)], [x, y + .462, 0], .006))
    }
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * .401
      m.block(sage, [x, 2.488, -.941], [.393, .078, .322], .009)
      m.turn(i % 2 ? clay : glaze, [x, 2.531, -.924], [[0, .104], [.024, .118],
        [.288, .123], [.326, .081], [.36, .093]], 21)
      m.disc(ash, [x, 2.906, -.924], .104, .032)
      m.hoop(cream, [x, 2.728, -.924], .127, .007)
    }
  }, [5.51, 0, -5.846])
  s.block(5.51, -5.918, 2.792, 1.813)
  draw(s.fixed, 'Oven peel and flour sacks by the hearth', m => {
    for (const k of signs) {
      const x = k * .32
      m.turn(flax, [x, 0, 0], [[-.012, .251], [.076, .282], [.498, .279],
        [.624, .23], [.685, .095], [.712, .094], [.819, .17]], 21, .892)
      m.flutes(flax, [x, 0, 0], 16, [[.609, .248, .031], [.703, .092, .027], [.818, .183, .024]], .049)
      m.hoop(oak, [x, .709, 0], .093, .016)
      for (let j = 0; j < 3; j++) {
        m.tube(rose, sequence(16, i => [x + .191 * cos(PI * i / 15), .264 + .041 * j,
          .186 + .063 * sin(PI * i / 15)]), .006, 5)
      }
    }
    m.at([0, 0, -.34], [.094, .032, -.121], () => {
      m.rod(ash, [0, 0, 0], [0, 2.564, 0], .041)
      m.block(oak, [0, 2.881, 0], [.536, .841, .043], .011, .176)
      m.hoop(oak, origin, .043, .011)
    })
  }, [.888, 0, -3.998], half)
  s.block(.785, -3.998, .867, 1.391)
}

export function bakehouse(s: Stage) {
  const ground = s.heightAt
  s.heightAt = (x, z) => x > .115 && x < 7.285 && z < -1.703 && z > -6.99 ? .015 : ground(x, z)
  shell(s)
  roof(s)
  counter(s)
  oven(s)
  bench(s)
}
