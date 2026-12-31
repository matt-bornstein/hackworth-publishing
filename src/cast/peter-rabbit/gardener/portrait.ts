import { finish as stock, stitch } from '../../amontillado/loom'
import { bell, blend, ease, fade, folds, Piece, sides, tau } from '../../fitting/pattern'
import { band, button, buttons, cuffs, inset, piping, placket, pocket, welt } from '../../fitting/seams'
import { finish, tailor, type Suit } from '../../fitting/wardrobe'
import { portrait } from '../../portrait'
import { bolted, fitFigure, nails, thread } from './atelier'
import { cap } from './cap'
import { clogs } from './clogs'
import { features } from './whiskers'

const { abs, sin, cos, PI } = Math
const ochre = 0xe4ae50, shadow = 0x946137, floss = 0xf1d394, blue = 0x9dc4d7, chalk = 0xffefd4

function workwear(s: Suit) {
  const { f, hem, body, coat } = s
  const yarn = new Piece(), ribs = new Piece()
  placket(s, 0xcd903d, 0, hem + .019, .625, .079)
  buttons(s, 0, .023, .595, 6, 0x8d5936, 9.1, 9.4)
  piping(s, shadow, hem + .009)
  band(coat, body, .948, 1, chalk, 4)
  // Both pointed fronts open over a clean collar. A pair of useful
  // gusseted pockets, small enough to leave the round belly legible.
  for (const k of sides) {
    const low = k * .021, high = k * .94
    inset(coat, body, blue, [[low, .594], [k * .33, .807], [high, .978]],
      [[0, .598], [0, .837], [0, .978]], 4, 9, 20)
    inset(coat, body, chalk, [[k * .167, .802], [k * .126, .94], [k * .267, .998]],
      [[k * .201, .807], [k * .785, .914], [k * 1.187, .991]], 9, 9, 11, 3)
    welt(coat, body, shadow, [[low, .594], [k * .33, .807], [high, .978]], 2.71, 5, 27)
    pocket(s, k * .78, .321 + k * .014, .717, .304, ochre, 0xd49947, 0x935b33, .023 * k)
    thread(yarn, floss, 33, (u, h) => body(k * (.435 + .69 * u),
      .228 + k * (.014 + .044 * (u - .5)), 14.6 + h))
    thread(yarn, floss, 36, (u, h) => body(.081 * k, .018 + .553 * u, 4.7 + h))
    // Angled darts, seat seam and a half-belt buckled in the small of
    // his back, the side seen for the whole length of the onion row.
    welt(coat, body, shadow, [[k * 1.64, hem], [k * 1.74, .313], [k * 1.48, .841]], 1.41, 2, 46)
    const x = k * .932
    inset(coat, body, 0xcb9141, [[PI, .204], [PI, .273]], [[PI + x, .181], [PI + x, .27]], 6, 19, 5, 2.5)
    thread(yarn, floss, 24, (u, h) => body(PI + x * u, .211 - .025 * u, 8 + 1.4 * sin(PI * u) + h))
  }
  welt(coat, body, 0xb9813d, [[PI, .264], [PI, .95]], 1.56, 2, 32)
  welt(coat, body, 0x805636, [[PI - .143, .195], [PI + .143, .195], [PI + .143, .279],
    [PI - .143, .279], [PI - .143, .195]], 3.7, 13, 32)
  welt(coat, body, 0xe6be75, [[PI - .11, .237], [PI + .16, .237]], 2.2, 13, 9)
  thread(yarn, floss, 140, (u, h) => body(tau * u, hem + .02, 1 + h))
  cuffs(s, 0xcedde1, chalk, .086)
  for (const { side, at } of s.arms) {
    welt(coat, at, 0x658ca3, [[side * 1.17, .21], [side * 1.01, .6], [side * .94, .9]], 1.6, 2, 32)
    button(s.metal, at, -.87 * side, .949, 0xd5b47d, 5.93, 7.4)
    for (const y of [.918, .966]) thread(yarn, 0xf8f4d8, 32, (t, h) => at(t * tau, y, 4.8 + h))
    // Pin tucks that balloon above the narrow work-shirt cuff.
    for (let j = 0; j < 12; j++) {
      yarn.cord(0xb5d3df, 1.13, t => at(tau * j / 12 + .06 * sin(6 * t + j),
        .778 + t * .123, 1.23 + 1.22 * sin(PI * t)), 14, 5)
    }
  }
  for (const { side, at } of s.legs) {
    // Wide-wale fustian and a worn patch on each knee. The patches
    // follow the very same thigh/calf blend as the underlying trousers.
    for (let i = 0; i < 36; i++) {
      const a = tau * i / 36 - PI / 2
      ribs.cord(i % 5 ? 0xc18a44 : 0xa27037, 1.12, t => at(a + .009 * sin(t * 9 + side),
        .087 + .655 * t, .63), 49, 5)
    }
    inset(ribs, at, 0xaa773a, [[-.51, .338], [-.86, .409], [-.77, .494], [-.43, .536]],
      [[.57, .338], [.91, .409], [.839, .494], [.453, .536]], 3, 17, 21, 2)
    thread(ribs, 0xe6b868, 51, (t, h) => at(.764 * sin(tau * t), .435 + .086 * cos(tau * t), 5.5 + h))
    band(ribs, at, .052, .102, 0xab773b, 3, 36)
    thread(ribs, 0xe6be85, 46, (t, h) => at(tau * t, .062, 4.8 + h))
  }
  const stitching = stitch(f, 'Sewing on sleeves and waistcoat', yarn, stock(f, 'cloth'))
  folds(stitching.geometry, f.p.hips.y, f.p.calfL.y)
  stitching.updateMorphTargets()
  stitching.userData.followsCloth = true
  stitch(f, 'Fustian wales and mended knees', ribs, stock(f, 'cloth'))
}

export const mcgregor = portrait('peter-rabbit:mcgregor', {
  name: 'Mr. McGregor', donor: 'nick',
  study: {
    skull: [7.8, 5.9, 6.4, 3.5, 9.7], planes: [8.3, 7.6, -3, 5, 1.7, -3.8],
    orbit: [2.6, 2.3, -.84, 9, 3.7, 5.6], nose: [34, 15.2, -6.7, 6.9, -1.73],
    mouth: [6.1, 12, 2.4, -1.64, 2.17], pigment: [0xffc8a2, 0x654732, 71],
  },
  motion: [.118, .89, .148, -.042, .726],
  hair: null, // Fit only the visible fringe, after changing the skull's proportions.
  wardrobe(f) {
    fitFigure(f, { eye: 1.55, head: 1.165, hip: .883, span: .118, shoulder: .216,
      upper: .313, lower: .307, hand: 1.032 })
    const suit = tailor(f, {
      name: 'Mustard waistcoat and cornflower sleeves',
      dye: (a, y) => blend(ochre, 0xfedb85, .23 + .15 * cos(a * 2 + y * 3)),
      frame: [[203, 183, 159], [219, 221, 173], [211, 178, 175], [222, 143, 151]],
      arm: [86, 75, 64, 68, 45], neck: [88, 79, 19], length: 41, crumple: 1.35,
      sleeve: (a, y) => fade(blue, 1 + .08 * sin(a * 5 + y * 7) - .13 * bell(y, .577, .097)),
      armRelief: (a, y) => 5.3 * cos(7 * a + y) * bell(y, .834, .09),
      hemline: a => -29 * bell(abs(a), .34, .29) + 8 * sin(3 * a),
    }, {
      dye: (a, t) => blend(0xd49a49, 0x916132, .5 * ease(.29, .04, t + .024 * cos(8 * a))),
      width: [59, 78, 79, 96], ripple: 1.29, crease: .24,
    }, { last: 'deck', upper: 0x84543d, sole: 0x70402b, edge: 0xb18b51, mud: .43 })
    clogs(suit)
    workwear(suit)
    finish(suit)
    bolted(f)
  },
  finish(f) {
    cap(f, 'garden')
    features(f, true)
    nails(f, .72)
  },
})
