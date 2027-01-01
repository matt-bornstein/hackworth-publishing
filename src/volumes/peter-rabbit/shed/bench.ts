import { paint, tone } from '../../../furniture/finishes'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { basket } from '../../../world/interiors/heirlooms/bench'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { pot } from './geraniums'
import {
  arrangement, ash, biscuit, blue, brass, draw, dye, endgrain, frame, ink, iron, leaf,
  linen, loam, milk, oak, paper, sage, straw, terracotta, twine, zero, zinc,
} from './paint'

const { sin, cos } = Math

/** Split planks, through tenons and ox-blood nail heads, down to the low
 * shelf where the young gardener can see the bottoms of the flower pots. */
function bench(m: Workshop, length: number, depth: number, h: number) {
  const span = length * .5 - .174, foot = depth * .5 - .109
  for (const k of signs) {
    for (const side of signs) {
      const x = span * k, z = foot * side
      m.block(oak, [x, h * .5 - .05, z], [.173, h - .1, .164], .018)
      m.block(endgrain, [x, .093, z], [.184, .172, .168], .015)
      for (const y of [.226, h - .191]) {
        m.block(ash, [x, y, z + .091 * side], [.098, .102, .023], .004)
        m.bead(iron, [x, y, z + .109 * side], [.022, .022, .009], 12)
      }
      m.at([x - k * .272, h - .385, z], [0, 0, k * .805],
        () => m.block(ash, zero, [.534, .093, .116], .008))
    }
    for (const y of [.203, h - .187]) {
      m.block(endgrain, [k * span, y, 0], [.112, .126, depth - .154], .009)
      m.block(oak, [0, y, k * foot], [2 * span, .145, .09], .011)
    }
  }
  for (const y of [.346, h]) {
    for (let i = -2; i <= 2; i++) {
      const z = depth * i / 5
      m.block(tone(y < h ? oak : ash, .88 + .144 * sin(i * 4)), [0, y - .046, z],
        [y < h ? 2 * span - .179 : length, .092, depth / 5 - .004], .009)
      if (y === h) for (const side of signs) for (const k of signs) {
        const x = k * span
        m.bead(iron, [x, y + .001, z + side * .061], [.016, .005, .016], 10)
      }
    }
  }
}

function handTools(m: Workshop) {
  for (const k of signs) {
    m.at([1.073 + k * .198, .059, .106], [-1.43, 0, k * .163], () => {
      m.turn(oak, zero, [[-.375, .034], [-.367, .043], [-.342, .048],
        [-.301, .045], [-.136, .036], [-.087, .041], [-.068, .033]], 27)
      for (const y of [-.343, -.316, -.144, -.118]) m.hoop(ash, [0, y, 0], y < -.25 ? .046 : .038, .003, 28)
      m.turn(brass, zero, [[-.089, .037], [-.064, .041], [-.058, .024], [-.033, .021]], 22)
      m.rod(iron, [0, -.049, 0], [0, .083, 0], .018)
      if (k > 0) {
        m.block(iron, [0, .081, 0], [.169, .027, .031], .006)
        for (let i = -1; i <= 1; i++) m.tube(iron, [[.069 * i, .086, 0], [.069 * i, .156, -.04],
          [.069 * i, .331, -.068]], [.014, .012, .002], 9, 11)
      } else {
        for (const side of signs) {
          m.patch(iron, 13, 21, (u, v) => {
            const t = 2 * u - 1, r = .015 + .104 * sin(pi * v) ** .54
            return [r * t, .04 + .328 * v, .006 * side + .037 * t * t - .047 * v, .74 + .78 * v ** 4]
          }, false, side < 0)
        }
      }
    })
  }
}

// A little colour woodcut of each crop on a folded packet. No run-time
// font or atlas; the pea pods, radish and carrot are separate print blocks.
function packet(m: Workshop, i: number) {
  const stamp = dye([0xb44035, 0x799042, 0xd57d32][i % 3]), green = dye(0x647b49)
  m.block(paper, [0, .009, 0], [.209, .018, .311], .004)
  for (const k of signs) {
    m.block(stamp, [k * .089, .018, 0], [.005, .002, .276])
    m.block(stamp, [0, .018, k * .136], [.179, .002, .005])
  }
  for (let j = 0; j < 11; j++) m.block(ink, [(j - 5) * .012, .019, -.1], [.007, .002, .016 + .009 * sin(j * 2.5)])
  if (i % 3 === 1) {
    m.bead(stamp, [0, .019, 0], [.027, .002, .087], 24, 8)
    for (let j = -2; j <= 2; j++) m.bead(straw, [0, .021, .03 * j], [.012, .001, .011], 9)
  } else {
    m.at([0, .019, -.037], front, () => {
      m.turn(stamp, zero, [[0, .018], [.019, .034], [.05, i === 0 ? .049 : .028],
        [.077, i === 0 ? .024 : .022], [.143, .002]], 12, .057)
    })
    for (let j = -1; j <= 1; j++) m.at([.018 * j, .019, -.061], [0, j * -.8, 0],
      () => m.bead(green, zero, [.009, .001, .023], 12))
  }
}

function potting(s: Stage) {
  const g = arrangement(s, 'The potting bench · trowel, packets and a tray of loam', -4.277, 17.012, 4.33, 1.397, -pi / 2)
  const top = 1.31
  draw(g, 'Pine bench and bracketed shelf', m => {
    bench(m, 4.32, 1.31, top)
    for (const k of signs) {
      m.block(endgrain, [k * 1.738, 1.991, -.56], [.117, 1.419, .112], .01)
      m.at([k * 1.738, 2.174, -.324], [.735, 0, 0],
        () => m.block(ash, zero, [.093, .508, .082], .009))
    }
    m.block(sage, [0, 2.433, -.349], [4.21, .081, .64], .012)
    m.block(blue, [0, 2.47, -.04], [4.212, .077, .043], .009)
    m.block(oak, [0, top + .082, -.607], [4.164, .176, .074], .01)
    m.at([0, top, 0], zero, () => {
      handTools(m)
      for (let i = 0; i < 3; i++) m.at([-.124 + .187 * i, .021 * i, .347], [0, .21 * i, 0], () => packet(m, i))
      m.at([1.788, 0, -.236], zero, () => {
        pot(m, .256, .39, biscuit)
        radial(17, a => {
          const tip: P = [.19 * sin(a), .542 + .133 * cos(a * 7), .19 * cos(a)]
          const base: P = [.047 * sin(a), .038, .047 * cos(a)]
          m.rod(ash, base, tip, .012, .016, 9)
          m.block(milk, tip, [.056, .079, .009], .005)
        })
      })
    })
  })
  const rnd = random(1973)
  draw(g, 'Sprinkled potting compost', m => {
    m.at([-1.109, top, .036], [0, .057, 0], () => {
      for (const k of signs) {
        m.block(oak, [0, .093, k * .475], [1.544, .178, .048], .007)
        m.block(ash, [k * .747, .103, 0], [.049, .205, .908], .008)
      }
      m.block(tone(loam, .72), [0, .08, 0], [1.466, .146, .922], .021)
      m.bead(loam, [-.144, .131, .003], [.516, .174, .383], 32, 14)
    })
  })
  draw(g, 'Flints and crumbs of compost', m => m.bead(loam, zero, [.018, .012, .017], 8), sequence(397, () => {
    const x = rnd() * 1.393 - .697, z = rnd() * .902 - .451
    const y = Math.max(.146, .131 + .172 * Math.sqrt(Math.max(0, 1 - ((x + .144) / .516) ** 2 - (z / .383) ** 2)))
    return frame([-1.109 + x, top + y, .036 + z], rnd() * pi, .58 + 1.164 * rnd())
  }))
  const stack = []
  for (let i = -2; i <= 2; i++) {
    const n = 2 + (i * i) % 3
    for (let j = 0; j < n; j++) stack.push(frame([.683 * i, .346 + .167 * j, .166], i + j, 1.156))
  }
  draw(g, 'Nested crocks under the bench', m => pot(m, .248, .377, terracotta, 30), stack)
  draw(g, 'Little unglazed pots on the shelf', m => pot(m, .248, .391, biscuit, 30),
    sequence(8, i => frame([.494 * (i - 3.5), 2.474, -.307], i, .78 + .096 * sin(i))))
}

function seedling(m: Workshop) {
  const green = leaf(0x91aa59)
  m.tube(leaf(0x71773f), [[0, -.022, 0], [.004, .037, -.012], [0, .119, -.007]], [.006, .004], 7, 9)
  radial(4, (a, i) => m.at([0, .097 - .011 * i, -.007], [0, a, 0], () => {
    const y = (u: number, v: number) => .026 * Math.abs(u - .5) + .038 * sin(pi * v) + .049 * v
    m.patch(tone(green, .866 + .081 * i), 6, 12, (u, v) => [(u - .5) * .078 * (.123 + sin(pi * v)),
      y(u, v), .112 * v, .68 + .57 * v, u, v], false, true)
    m.tube(leaf(0xd8dc90), sequence(10, j => [0, y(.5, j / 10), .0112 * j]), [.0017, .0007], 5)
  }))
}

// A row of seed drawers under the flat, with rolled brass card frames,
// cup pulls and a small dried specimen above each paper ticket.
function drawer(m: Workshop) {
  m.block(oak, zero, [.458, .346, .086], .009)
  m.block(tone(sage, .91), [0, 0, .043], [.424, .318, .024], .007)
  m.block(paper, [0, .067, .059], [.286, .117, .009], .004)
  for (const side of signs) {
    m.block(brass, [0, .067 + .061 * side, .064], [.324, .013, .011], .003)
    m.block(brass, [.15 * side, .067, .066], [.017, .127, .012], .003)
    for (const y of [.019, .118]) m.bead(iron, [.15 * side, y, .074], [.005, .005, .002])
    m.tube(tone(straw, .85), [[0, .061, .069], [.036 * side, .092, .07], [.053 * side, .11, .068]],
      [.002, .005, .001], 6, 8)
  }
  for (let i = -5; i <= 5; i++) {
    m.rod(ink, [i * .013, .03, .066], [i * .013 + .006, .044 + .006 * cos(i * 7), .066], .0015, .002)
  }
  m.block(iron, [0, -.093, .067], [.264, .089, .017], .006, .015)
  m.patch(brass, 27, 13, (u, v) => {
    const a = (.5 - u) * pi
    return [.11 * cos(pi * u), -.12 + .075 * v * cos(a), .071 + .055 * sin((1 - v) * pi / 2) * cos(a),
      .71 + .47 * cos(a), u, v]
  }, false, true)
  m.tube(brass, sequence(25, i => [.11 * cos(i * pi / 24), -.121, .072 + .054 * sin(i * pi / 24)]), .006, 8)
  for (const k of signs) {
    m.at([k * .109, -.062, .079], front, () => {
      m.disc(brass, zero, .016, .008, 16)
      m.bead(iron, [0, .006, 0], [.009, .004, .009], 10)
    })
  }
}

function nursery(s: Stage) {
  const g = arrangement(s, 'Two bell glasses and a nursery of young cabbages', -8.947, 18.803, 4.53, 1.006, pi)
  draw(g, 'Grey washstand and wooden seed flat', m => {
    bench(m, 4.48, .987, 1.003)
    m.block(loam, [0, 1.097, 0], [4.233, .174, .886], .021)
    for (const k of signs) {
      m.block(sage, [0, 1.106, k * .457], [4.346, .236, .051], .009)
      m.block(blue, [k * 2.134, 1.129, 0], [.061, .271, .894], .009)
      for (let j = -2; j <= 2; j++) m.bead(iron, [1.041 * j, 1.139, k * .482], [.026, .027, .011], 13)
    }
    for (const x of [-1.61, -.33, 1.349]) m.at([x, 1.204, .374], [.141, 0, -.088], () => {
      m.block(milk, zero, [.116, .408, .017], .006)
      for (let j = 0; j < 6; j++) m.block(ink, [0, .147 - j * .016, .009], [.064 + .019 * sin(4 * j), .003, .003])
    })
    m.block(endgrain, [0, .548, -.05], [3.872, .394, .674], .012)
  })
  draw(g, 'The dark seed drawers and their cup pulls', drawer,
    sequence(8, j => frame([.479 * (j - 3.5), .541, .327 + .015 * sin(j)])))
  draw(g, 'Young cabbages before planting', seedling, sequence(48, i =>
    frame([.249 * (i % 16 - 7.5), 1.181, .222 * (Math.floor(i / 16) - 1)], 2.4 * i, .771 + .271 * sin(i * 6))))
  draw(g, 'Mouth-blown bell glasses', m => {
    const glass = paint('glass', 0xd2eff2)
    m.turn(glass, zero, [[0, .355], [.046, .344], [.331, .304], [.424, .268],
      [.506, .188], [.55, .077], [.564, .046]], 46, 1, false)
    m.hoop(glass, [0, .017, 0], .353, .017, 41, 9)
    m.bead(glass, [0, .598, 0], [.063, .079, .063], 22, 12)
    for (const k of signs) m.tube(paper, [[k * .31, .061, .109], [k * .281, .274, .102],
      [k * .207, .449, .15]], [.002, .004, .001], 6, 12)
  }, [-1.091, .754].map(x => frame([x, 1.184, 0])))
}

function sacks(m: Workshop) {
  m.patch(linen, 54, 36, (u, v) => {
    const a = tau * u
    const gather = .048 * sin(a * 13 + v * 5) + .022 * cos(9 * a - 7 * v)
    const r = .188 + .158 * sin(pi * v) + .104 * (1 - v) + gather * v - .209 * Math.exp(-162 * (v - .897) ** 2)
    return [r * sin(a) + v * .071, v * (.915 + .022 * sin(a * 6)), r * cos(a) * .86, .88 + 3 * gather, u, v]
  }, true)
  m.disc(loam, [.067, .767, 0], .124, .016, 22)
  for (let i = 0; i < 5; i++) m.hoop(twine, [.065, .801 + i * .009, 0], .126, .009, 32)
  for (const k of signs) m.tube(twine, [[.062, .839, .107], [.057 + k * .069, .817, .17],
    [.037 + k * .127, .796, .205], [.055 + k * .089, .759, .222]], .009, 8, 15)
}

function bulb(m: Workshop) {
  const skin = dye(0xe6ad5a)
  m.turn(skin, zero, [[0, .011], [.018, .048], [.061, .082], [.093, .085],
    [.142, .062], [.181, .028], [.234, .019]], 18)
  radial(9, a => {
    m.tube(straw, [[.012, .026, -.008], [.033 * sin(a), .016, .033 * cos(a)],
      [.041 * sin(a), -.006, .047 * cos(a)]], [.002, .0007], 4)
    m.tube(tone(skin, 1.437), sequence(9, j => {
      const r = [.046, .069, .084, .085, .08, .057, .042, .029, .018][j]
      return [r * sin(a), .018 + .021 * j, r * cos(a)]
    }), .0016, 5)
  })
  m.rod(tone(straw, .711), [0, .204, 0], [.033, .295, .012], .017, .006)
}

function linedBasket(m: Workshop, p: P, r: number, h: number, handle: boolean) {
  basket(m, p, r, h, handle)
  m.turn(linen, p, [[.023, .68 * r], [.251 * h, .733 * r], [.66 * h, .848 * r],
    [.71 * h, .827 * r], [.814 * h, .449 * r]], 32, .722)
  for (const k of signs) {
    m.patch(linen, 17, 14, (u, v) => {
      const fold = .014 * sin(19 * u + 4 * v)
      return [p[0] + r * (u - .5), p[1] + h * (.71 + .437 * sin(v * pi)) + fold,
        p[2] + k * r * (.456 + v * .379 - .214 * (u - .5) ** 2), 1 + 8 * fold, u, v]
    })
  }
}

function stores(s: Stage) {
  const sackshelf = arrangement(s, 'Seed potatoes, hessian sacks and sprouting onions', -12.521, 18.669, 2.477, 1.497, pi)
  draw(sackshelf, 'Gathered mouths tied with hemp', sacks,
    [frame([-.722, 0, -.289], .3, 1.091), frame([.192, 0, -.193]), frame([.768, 0, .26], -.852, .791)])
  const p: P = [-.366, 0, .304]
  draw(sackshelf, 'Willow trug for the kitchen', m => linedBasket(m, p, .462, .344, true))
  const onions = []
  for (let j = 0; j < 19; j++) {
    const r = .076 * Math.sqrt(j)
    onions.push(frame([p[0] + r * sin(j * 2.4), .258 - .053 * r, p[2] + r * .714 * cos(j * 2.4)], j, .944, .28 * sin(j)))
  }
  draw(sackshelf, 'Dry-skinned bulbs and roots', bulb, onions)
  const rail = arrangement(s, 'The apple ladder and a string of onions', -5.833, 18.701, 1.613, 1.344, pi)
  draw(rail, 'Mortised ladder and the peg on the wall', m => {
    m.at([-.247, 0, .474], [-.246, 0, 0], () => {
      for (const k of signs) m.block(ash, [k * .419, 1.757, 0], [.106, 3.506, .132], .016)
      for (let j = 0; j < 9; j++) {
        const y = .362 + .344 * j
        m.rod(oak, [-.49, y, 0], [.49, y, 0], .042, .042, 15)
        for (const k of signs) m.bead(endgrain, [k * .488, y, 0], [.009, .043, .043])
      }
    })
    m.block(oak, [.568, 2.927, -.512], [.129, .184, .522], .016)
    m.tube(twine, [[.558, 2.951, -.424], [.558, 3.037, -.328],
      [.558, 2.928, -.307], [.553, 1.891, -.307]], .027, 9, 47, false, .096)
  })
  draw(rail, 'Onions hung up to dry', bulb, sequence(15, i =>
    frame([.545 + .098 * sin(i * 2.4), 2.631 - .066 * i, -.331 + .112 * cos(i * 2.4)], 2.4 * i, .91, -.431)))
}

/** Staves, empty hoops, wooden tap and summer fruit in the deep shade
 * by the double door. Only the handled pail is bright new zinc. */
function yard(s: Stage) {
  const g = arrangement(s, 'The cider barrel, zinc pail and apple baskets', -12.654, 10.304, 2.912, 1.415)
  draw(g, 'Bung and barrel staves', m => {
    m.at([-.756, 0, -.049], zero, () => {
      radial(26, (a, j) => {
        const h = 1.28 + .006 * sin(j)
        const stave = tone(oak, 1 + .119 * cos(j * 31))
        m.patch(stave, 3, 10, (u, v) => {
          const t = a + (u - .5) * .237, r = .486 + .069 * sin(v * pi)
          return [r * sin(t), h * v, r * cos(t), 1, h * v, t]
        })
      })
      m.turn(endgrain, zero, [[0, .481], [.64, .53], [1.264, .48]], 44)
      for (const y of [.071, .256, .996, 1.205]) {
        const r = .488 + .071 * sin(pi * y / 1.28)
        m.turn(iron, [0, y, 0], [[-.039, r - .007], [-.029, r + .01], [.026, r + .01], [.036, r - .007]], 56, 1, false)
        radial(12, a => m.bead(brass, [(r + .01) * sin(a), y, (r + .01) * cos(a)], .013, 9))
      }
      m.rod(brass, [0, .467, .513], [0, .467, .684], .038, .041, 16)
      m.turn(brass, [0, .418, .681], [[0, .03], [.065, .049], [.136, .028], [.146, .017]], 21)
      m.block(iron, [0, .564, .681], [.142, .024, .039], .006)
      m.disc(ash, [0, 1.281, 0], .481, .048, 38)
      m.hoop(iron, [0, 1.3, 0], .482, .022, 39, 8)
      m.disc(endgrain, [0, 1.321, .219], .098, .039, 23)
    })
    m.at([.328, 0, -.263], zero, () => {
      const tin = zinc(0xbbc9c8)
      m.turn(tin, zero, [[0, .228], [.018, .235], [.425, .306], [.447, .303],
        [.449, .287], [.022, .218]], 38)
      for (const [r, y] of [[.236, .041], [.296, .358], [.307, .43]]) m.hoop(iron, [0, y, 0], r, .008, 38, 7)
      m.tube(iron, sequence(39, i => [.319 * cos(i * pi / 38), .387 + .333 * sin(i * pi / 38), 0]), .011, 9)
      m.rod(ash, [-.105, .713, 0], [.105, .713, 0], .026, .026, 16)
    })
  })
  const fruit = arrangement(s, 'Braided apple baskets beneath the western light', -13.851, 13.174, 2.762, 1.133, pi / 2)
  const crates = [frame([1.041, 0, .222], .285), frame([-.849, 0, 0]), frame([.366, 0, -.048], -.331, 1.139)]
  const apples = []
  for (let i = 0; i < crates.length; i++) {
    for (let j = 0; j < 20; j++) {
      const r = .067 * Math.sqrt(j), a = j * 2.4
      apples.push(frame([r * sin(a), .348 - r ** 2, .713 * r * cos(a)], a, .979 + .12 * cos(j), .2 * sin(i * j))
        .premultiply(crates[i]))
    }
  }
  draw(fruit, 'Withies over and under', m => linedBasket(m, zero, .416, .311, false), crates.slice(1))
  draw(g, 'Small basket of windfalls', m => linedBasket(m, zero, .416, .311, true), crates.slice(0, 1))
  const apple = (m: Workshop) => {
    m.turn(dye(0xc26843), zero, [[-.056, .014], [-.063, .033], [-.03, .062], [.016, .074],
      [.058, .058], [.069, .029], [.046, .005]], 18, .947)
    m.tube(ink, [[0, .041, 0], [.005, .073, .003], [-.008, .107, .014]], .005, 7, 6)
    m.patch(leaf(0x7d9140), 5, 6, (u, v) => [v * .084, .088 + .029 * sin(v * pi),
      (u - .5) * .054 * (.017 + sin(v * pi)), .86 + .21 * v])
  }
  draw(fruit, 'Russets with stalk and leaf', apple, apples.slice(20))
  draw(g, 'Apple skins gleaming in the door light', apple, apples.slice(0, 20))
}

export function benches(s: Stage) {
  potting(s)
  nursery(s)
  yard(s)
  stores(s)
}
