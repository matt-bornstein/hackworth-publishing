import { tailor, type Legs, type Suit, type Top } from '../fitting/wardrobe'
import { bell, blend, ease, fade, mix, Piece, sides, tau, v, type Dye, type Field } from '../fitting/pattern'
import { band, belt, button, buttons, crossover, cuffs, inset, knotted, piping, placket, pocket, revers, roll, tie, welt } from '../fitting/seams'
import type { Shoes } from '../fitting/shoes'
import type { PortraitFit } from '../portrait'
import { bow, braid, chain, collars, foldedSquare, fronts, gold, ivory, linenCuffs, onyx, pewter, tails } from './dress'
import type { Victorian } from './studies'

const { cos, sin, PI } = Math
type Guest = 'narrator' | 'filby' | 'doctor' | 'mayor' | 'youth' | 'psychologist' | 'editor' | 'journalist' | 'silent' | 'servant'
type District = 'cabman' | 'porter' | 'parcels' | 'lamps' | 'clerk' | 'scholar' | 'hillyer'
type Woman = 'watchett' | 'passenger' | 'commuter'
export type Town = Exclude<Victorian, 'traveller'>
export type Event = 'evening' | 'outside' | 'nightshirt' | 'day' | 'later'

// The first six guests at the demonstration (2:1) and the three new
// guests at the second dinner (3:6), plus the man who answers the bell.
// The two men of the press are both young; the newcomer with a beard
// is neither a third journalist nor the returning Psychologist.
type Cut = [
  frame: Top['frame'], sleeve: Top['arm'], trousers: Legs['width'], shoe: Shoes['last'],
  size: number, silk: number, split: number, facing: number, tails: number, spread: number,
]
const cuts: Record<Guest, Cut> = {
  narrator: [[[168, 128, 108], [148, 128, 94], [177, 141, 117], [187, 118, 109]],
    [68, 59, 55, 51, 39], [67, 66, 59, 79], 'oxford', .946, 0x84715d, .481, .887, .596, .91],
  filby: [[[189, 138, 121], [182, 149, 125], [204, 166, 134], [213, 143, 124]],
    [83, 71, 65, 59, 47], [74, 77, 69, 94], 'derby', .994, 0x995437, .513, 1.063, .66, 1.04],
  doctor: [[[197, 148, 143], [193, 165, 126], [205, 174, 142], [206, 136, 128]],
    [81, 68, 63, 66, 43], [78, 75, 69, 95], 'oxford', 1.008, 0xd9cbae, .473, .964, .696, 1.169],
  mayor: [[[207, 188, 145], [216, 243, 148], [219, 206, 161], [205, 154, 126]],
    [94, 79, 67, 65, 52], [77, 80, 82, 108], 'spat', 1.036, 0x895057, .423, 1.111, .608, 1.128],
  youth: [[[158, 116, 101], [135, 108, 89], [169, 129, 103], [185, 112, 88]],
    [73, 53, 47, 47, 37], [62, 57, 55, 75], 'court', .983, 0xc4b38d, .54, .769, .509, .831],
  psychologist: [[[188, 149, 123], [159, 146, 116], [197, 157, 132], [216, 137, 119]],
    [77, 63, 52, 53, 44], [72, 73, 67, 93], 'chelsea', 1.011, 0x616561, .566, 1.067, .719, 1.228],
  editor: [[[183, 135, 111], [157, 126, 110], [193, 162, 114], [207, 141, 105]],
    [88, 62, 57, 53, 42], [71, 69, 64, 91], 'spat', .981, 0x875162, .39, 1.14, .682, .888],
  journalist: [[[179, 124, 126], [178, 133, 119], [181, 154, 126], [191, 132, 115]],
    [75, 69, 59, 64, 42], [69, 72, 63, 87], 'derby', .964, 0x497673, .521, .91, .514, 1.15],
  silent: [[[206, 172, 143], [191, 172, 141], [223, 189, 162], [234, 152, 149]],
    [91, 79, 68, 69, 51], [81, 84, 75, 109], 'oxford', 1.043, 0x695346, .443, .949, .729, 1.284],
  servant: [[[174, 129, 105], [151, 120, 110], [183, 151, 128], [204, 132, 112]],
    [74, 62, 56, 54, 40], [68, 73, 62, 84], 'oxford', .965, 0xb6aaa4, .599, .802, .599, 1.023],
}

function regalia(s: Suit) {
  const links = new Piece()
  // The collar of office hangs across the lapels, not in a plane in
  // front of the body. Alternate little plates with open, twisted links.
  for (let j = -13; j <= 13; j++) {
    const u = j / 13, a = u * 1.157, h = .519 + .39 * u * u
    const anchor = s.body(a, h, 24)
    const across = v(cos(a), u * 1.187, -sin(a)).normalize()
    const normal = v(sin(a), 0, cos(a))
    const up = normal.clone().cross(across)
    if (j % 2) links.stud(anchor, normal, 11, gold, 4.8)
    links.cord(gold, 2.76, t => ({
      p: anchor.p.clone().addScaledVector(across, .016 * cos(t * tau)).addScaledVector(up, .009 * sin(t * tau)),
      bind: anchor.bind,
    }), 16)
  }
  const centre = s.body(0, .434, 28)
  links.stud(centre, v(0, 0, 1), 43, gold, 11)
  links.stud(s.body(0, .434, 38), v(0, 0, 1), 26, 0x635142, 3)
  for (const k of sides) links.cord(0xffd379, 1.46, t => ({
    p: centre.p.clone().add(v(.018 * sin(2 * PI * t), k * .016 * cos(PI * t), .014)), bind: centre.bind,
  }), 21)
  s.f.stitch('Civic chain and seal', links, { metalness: .814, roughness: .267 })
}

function dinner(f: PortraitFit, id: Guest, cloth: number) {
  const [frame, arm, width, last, size, vest, split, opening, drop, spread] = cuts[id]
  const uniform = id === 'servant', editor = id === 'editor', silent = id === 'silent'
  const linen = id === 'filby' ? 0xf1dabb : ivory
  const s = tailor(f, {
    name: uniform ? 'Livery · bell service' : `Richmond · ${id}`, frame, arm,
    dye: (a, h) => fade(cloth, .958 + .053 * cos(27 * a + 4 * h) + .039 * sin(49 * h)),
    length: uniform ? 93 : 26, neck: [id === 'mayor' ? 91 : 79, 74, uniform ? 24 : 18],
    crumple: editor || uniform ? .39 : silent ? 1.22 : .77,
    hemline: a => 8 * cos(a * 4) - 12 * cos(a),
    relief: (a, h) => (silent ? 6 : 3) * bell(h, .286, .143) * cos(4 * a + h * 37),
    armRelief: (a, t) => (editor ? 9 : 3) * bell(t, .206, .057) * sin(a * 4),
    finish: [.657, .353, .48],
  }, { dye: (a, t) => fade(cloth, .782 + .093 * cos(18 * a - t)),
    width, crease: uniform || editor ? 5 : 3, ripple: silent ? 1.21 : .788,
  }, { last, size, upper: id === 'filby' ? 0x492823 : onyx, sole: 0x241b1a, edge: uniform ? 0x574e3f : 0x6b4c36 })
  const facing = blend(cloth, 0x110d17, .52)
  fronts(s, facing, vest, linen, split, opening)
  linenCuffs(s, linen, id === 'doctor' || uniform ? pewter : gold, silent ? .091 : .053)
  tails(s, cloth, drop, spread, silent ? -11 : 0)
  braid(s, facing)
  switch (id) {
    case 'narrator':
      bow(s, 0x243143, .361, .035, -.019)
      foldedSquare(s, linen, .911, .631)
      chain(s, -.799, -.067, .378, .061)
      break
    case 'filby':
      bow(s, 0x598969, .437, .046, .031)
      for (const k of sides) {
        buttons(s, k * .536, .156, .47, 3, 0xab795b, 9, 12)
        welt(s.coat, s.body, 0xb87a54, [[k * .663, .1], [k * 1.318, .169]], 2.75, 5)
      }
      break
    case 'doctor':
      bow(s, ivory, .377, .043, .007)
      // Deep pocket for the folded note. Keep the working watch in
      // the hand independent of the short fall of chain.
      pocket(s, .94, .393, .602, .247, cloth, facing, pewter, .023)
      chain(s, .897, .08, .41, .114, pewter)
      break
    case 'mayor':
      bow(s, 0x253044, .493, .05)
      regalia(s)
      break
    case 'psychologist':
      collars(s, 0x283140, 'scarf', .238, .027)
      for (const k of sides) {
        welt(s.coat, s.body, 0x8b7b65, [[k * .804, .229], [k * 1.419, .202]], 3, 6)
        welt(s.coat, s.body, 0x867961, [[k * 2.354, .035], [k * 2.561, .463], [k * 2.331, .81]], 1.7, 3)
      }
      break
    case 'youth':
      bow(s, 0x273b4b, .499, .057, -.029)
      foldedSquare(s, 0xffe0ac, .776, .661)
      button(s.metal, s.body, -.711, .738, 0xffdd9e, 7, 19)
      break
    case 'editor':
      bow(s, 0x181929, .491, .038, .037)
      foldedSquare(s, 0xe6c2b7, .984, .656)
      for (const k of sides) buttons(s, .548 * k, .122, .346, 2, 0xc29668, 9.4, 11)
      break
    case 'journalist':
      collars(s, 0x20314b, 'cravat', .163, .087)
      pocket(s, .956, .663, .336, .123, cloth, facing, pewter, -.033)
      chain(s, .947, .019, .321, .097, gold, 19)
      break
    case 'silent':
      bow(s, 0x222736, .307, .027, -.044)
      for (const k of sides) welt(s.coat, s.body, 0x75655c,
        [[k * .741, .073], [k * .796, .613], [k * 1.136, .844]], 1.4, 3)
      break
    case 'servant':
      bow(s, ivory, .31, .03)
      for (const k of sides) {
        buttons(s, .483 * k, .099, .547, 4, pewter, 7.2, 10)
        welt(s.coat, s.body, pewter, [[k * .853, .097], [k * 1.133, .619], [k * 1.491, .877]], 1.3)
      }
  }
  return s
}

function paletot(f: PortraitFit, id: 'narrator' | 'doctor' | 'editor') {
  const wide = id === 'doctor', long = id === 'editor'
  const cloth = wide ? 0x4f4d42 : long ? 0x302736 : 0x39444a
  const s = tailor(f, {
    name: `Paletot · ${id}`, dye: cloth,
    frame: wide ? [[219, 177, 154], [204, 174, 151], [222, 197, 170], [238, 151, 151]]
      : long ? [[204, 152, 134], [179, 142, 129], [212, 171, 151], [231, 163, 157]]
        : [[189, 147, 125], [166, 141, 119], [196, 157, 133], [213, 141, 138]],
    arm: wide ? [94, 83, 75, 73, 53] : [88, 76, 68, 70, 55],
    fall: long ? [422, 295, 187, 11, 7] : [518, wide ? 293 : 259, wide ? 179 : 159, 14, 5],
    neck: [91, 93, 15], relief: (a, h) => 14 * bell(h, .819, .1) * sin(a) ** 2,
  }, { dye: 0x33303a, width: cuts[id][2] },
  { last: cuts[id][3], upper: onyx, sole: 0x241b1a, edge: 0x6b4c36, size: cuts[id][4] })
  revers(s, ivory, 0x221d24, .494, 1.172)
  collars(s, wide ? 0x463a39 : 0x6b2c34, 'scarf', .163, .031)
  placket(s, fade(cloth, .67), -.05, s.hem + .023, .509)
  for (const k of sides) {
    buttons(s, k * .39, .087, .512, 3, 0x957052, 10.4, 13)
    pocket(s, k * .986, .138, .642, .353, cloth, fade(cloth, .75), undefined, .039 * k)
  }
  cuffs(s, 0x241f23, 0x634537, .084)
  return s
}

function morning(f: PortraitFit, id: 'narrator' | 'doctor', later: boolean) {
  const doctor = id === 'doctor'
  const dye = later ? 0x523833 : doctor ? 0x50575a : 0x495b61
  const s = tailor(f, {
    name: later ? 'The writing desk · braided house jacket' : doctor ? 'Friday frock coat' : 'Friday morning coat',
    dye: (a, h) => fade(dye, .94 + .11 * cos(31 * a + 2 * sin(h * 24))),
    frame: doctor ? cuts.doctor[0] : later
      ? [[181, 133, 122], [164, 138, 113], [187, 157, 125], [192, 119, 114]] : cuts.narrator[0],
    arm: doctor ? cuts.doctor[1] : later ? [76, 61, 59, 62, 41] : cuts.narrator[1],
    length: later ? 113 : doctor ? 234 : 147,
    crumple: later ? 1.17 : .633, hemline: a => (later ? 14 : 55) * cos(a),
    finish: later ? [.79, .55, .52] : [.81, .177, .47],
  }, { dye: a => blend(0x403e39, 0x86817d, .47 * cos(12 * a) ** 6), width: cuts[id][2] },
  { last: later ? 'carpet' : doctor ? 'chelsea' : 'derby', upper: 0x443126, sole: onyx, edge: later ? 0xbb885a : 0x72574b,
    size: later ? .966 : doctor ? 1.002 : .926 })
  revers(s, ivory, fade(dye, .57), .461, .958)
  if (later) {
    collars(s, 0x7d614b, 'scarf', .164, .026)
    for (let j = 0; j < 3; j++) {
      const h = .153 + j * .138
      s.coat.cord(gold, 2.49, u => s.body(.191 * sin(tau * u), h + .013 * sin(tau * u * 2), 4.7), 24)
    }
  } else {
    tie(s, doctor ? 0x654537 : 0x6c3630, .489, .136, -.014)
    buttons(s, -.085, .095, .456, 4, onyx, 8)
    chain(s, .834, .04, .417, .11)
  }
  pocket(s, .876, .157, .566, .216, dye, fade(dye, .76), undefined, .013)
  cuffs(s, fade(dye, .48), later ? gold : ivory)
  return s
}

// The night of indecision (16:19). The same man rides in the cab,
// lies awake and appears next morning, all within a single paragraph.
function nightshirt(f: PortraitFit) {
  const edge = 0x697b8a, cotton = 0xd6d5c9
  const s = tailor(f, {
    name: 'Sleepless · striped flannel',
    dye: a => blend(cotton, edge, .47 * cos(a * 18) ** 10),
    frame: [[186, 151, 123], [174, 149, 127], [185, 162, 132], [192, 125, 112]],
    arm: [77, 67, 64, 66, 41], fall: [341, 254, 169, 16, 9], crumple: 1.41,
    hemline: a => -19 * cos(2 * a), finish: [.891, .154, .675],
  }, { dye: cotton, width: [54, 63, 61, 77], crease: 0, ripple: 1.19 },
  { last: 'carpet', upper: 0x625142, edge: 0xbb9a7b, sole: 0x4d3933 })
  roll(s, ivory, 13, 7, 2)
  placket(s, ivory, 0, .511, .921, .093)
  buttons(s, 0, .549, .892, 5, 0xbbb8aa, 5.4)
  cuffs(s, ivory, edge)
  piping(s, edge, s.hem + .038, 1.41)
  pocket(s, .658, .688, .486, .133, cotton, ivory)
  return s
}

type StreetCut = [Top['frame'], Top['arm'], Legs['width'], Shoes['last'], number, number]
const street: Record<District, StreetCut> = {
  scholar: [[[173, 137, 131], [171, 162, 122], [177, 165, 143], [181, 131, 118]],
    [71, 66, 63, 62, 42], [74, 72, 65, 88], 'chelsea', .952, 193],
  clerk: [[[162, 117, 104], [139, 114, 93], [158, 128, 108], [183, 124, 106]],
    [64, 55, 52, 52, 35], [66, 62, 59, 75], 'derby', .935, 113],
  hillyer: [[[181, 119, 115], [158, 121, 111], [187, 141, 106], [201, 121, 92]],
    [72, 62, 54, 56, 43], [71, 68, 61, 87], 'derby', .983, 54],
  cabman: [[[213, 182, 153], [221, 205, 146], [235, 208, 163], [246, 174, 152]],
    [99, 85, 77, 79, 56], [76, 86, 81, 111], 'buskin', 1.029, 253],
  porter: [[[188, 142, 121], [163, 142, 119], [204, 167, 137], [218, 159, 139]],
    [81, 73, 67, 66, 48], [74, 77, 73, 96], 'chelsea', .976, 122],
  parcels: [[[202, 159, 132], [176, 137, 124], [224, 187, 151], [237, 178, 143]],
    [92, 79, 68, 64, 52], [79, 83, 76, 106], 'derby', 1.052, 139],
  lamps: [[[174, 123, 114], [164, 151, 119], [185, 161, 141], [199, 130, 103]],
    [69, 63, 58, 59, 46], [69, 66, 63, 83], 'chelsea', .938, 102],
}

function city(f: PortraitFit, id: District, dye: number) {
  const [frame, arm, width, last, size, length] = street[id]
  const driving = id === 'cabman', apron = id === 'hillyer'
  const staff = id === 'porter' || id === 'parcels' || id === 'lamps'
  const s = tailor(f, {
    name: `London · ${id}`, frame, arm, length,
    dye: (a, h) => blend(dye, 0x393323, .33 * bell(h, .258, .194) + .1 * sin(27 * a)),
    sleeve: apron ? (a, t) => fade(0xc3baa1, .912 + .091 * sin(19 * a + 6 * t)) : dye,
    neck: staff ? [81, 77, 24] : [81, 73, 13],
    crumple: driving ? 1.49 : staff ? 1.14 : .82,
    hemline: a => (driving ? 39 : 18) * cos(a) + 4.9 * cos(a * 9),
    relief: (a, h) => (apron ? 5 : 2) * cos(31 * a - 3 * sin(h * 16)),
  }, {
    dye: (a, t) => blend(staff ? dye : 0x413839, 0x726047, (.48 - .127 * sin(6 * a)) * ease(.274, .017, t)),
    width, crease: staff ? 2.3 : 3.7, boot: driving ? [.312, 0x31231d, 0x956e42] : undefined,
  }, { last, size, upper: 0x452e24, sole: 0x261a14, edge: 0x7c553c, mud: driving ? .61 : staff ? .33 : 0 })
  if (staff) {
    const tape = id === 'lamps' ? 0xb58149 : 0xe2be82
    roll(s, onyx, 14, 7, 2)
    placket(s, fade(dye, .78), -.071, s.hem, .916)
    buttons(s, -.062, .113, .881, 7, gold, 8.1, 9)
    pocket(s, .765, .661, .539, .178, dye, onyx, gold)
    cuffs(s, onyx, tape, .109)
    band(s.coat, s.arms[0].at, .229, .347, tape, 5, 36)
    for (const k of sides) {
      welt(s.coat, s.body, tape, [[k * .915, .975], [k * 1.697, .836]], 2.1, 3)
      button(s.metal, s.body, .243 * k, .893, tape, 6)
    }
    if (id === 'parcels') {
      inset(s.hide, s.body, 0x765033, [[-1.208, .182], [-.211, .634], [.871, .983]],
        [[-.942, .21], [.011, .662], [1.257, .979]], 13, 9, 26)
      button(s.metal, s.body, .037, .733, gold, 12, 18)
    }
    if (id === 'lamps') pocket(s, -.886, .123, .58, .218, dye, onyx, gold)
  } else if (driving) {
    crossover(s, 0x352725, 0x846045, .157, .327)
    roll(s, 0x863e30, 19, 19, 5)
    for (const k of sides) buttons(s, k * .347, .131, .639, 4, 0xab8756, 11)
    // The oilskin yoke's lower edge stands free of the storm coat.
    band(s.coat, s.body, .629, .843, 0x382923, 14)
    cuffs(s, 0x2b201b, 0x855a3b, .151)
  } else {
    revers(s, ivory, fade(dye, .73), apron ? .529 : .442)
    buttons(s, -.064, .136, .479, 4, gold, 6.4)
    linenCuffs(s, ivory, onyx)
    if (id === 'scholar') {
      bow(s, 0x283048, .31, .033, .012)
      chain(s, -.057, -.926, .367, .114)
      foldedSquare(s, 0xd9cdb8, .846, .65)
    } else if (id === 'clerk') {
      collars(s, 0x3b2741, 'cravat', .127, -.013)
      for (const k of sides) welt(s.coat, s.body, onyx, [[k * .594, .112], [k * 1.156, .18]], 3.7)
    } else {
      bow(s, 0x2f3d46, .286, .036, -.027)
      pocket(s, -.824, .367, .62, .226, dye, 0x472f1f, gold)
      for (const { at } of s.arms) band(s.coat, at, .38, .428, 0x4d3723, 4, 32)
    }
  }
  return s
}

function apron(s: Suit) {
  const silk = 0xece4d0
  const cover: Field = (a, h, lift = 0) => s.body(a, h, 9 + lift + 4 * sin(13 * a + 3 * h))
  inset(s.coat, cover, silk, [[-.71, .263], [-.548, .667], [-.607, .764]],
    [[.71, .263], [.548, .667], [.607, .764]], 4, 21, 17)
  for (const k of sides) {
    inset(s.coat, cover, ivory, [[k * .566, .668], [k * .989, .873], [k * 1.771, .897]],
      [[k * .727, .722], [k * 1.231, .817], [k * 1.956, .849]], 4, 7, 17)
  }
  s.coat.patch(38, 44, (u, t) => {
    const h = mix(s.hem + .204 + .008 * cos(tau * 11 * u), .258, t)
    const a = (2 * u - 1) * (1.36 - .267 * t)
    return [cover(a, h), fade(silk, .911 + .064 * sin(13 * a + 3 * h))]
  })
  knotted(s, ivory, .179, 0xded2bc, PI, .306)
  // A chatelaine with unequal keys on the right, free of both hands.
  const metal = new Piece()
  for (let j = 0; j < 3; j++) {
    const a = -.86 + j * .138, h = .033 - .037 * j
    metal.cord(gold, 1.99, t => cover(a, mix(.239, h, t), 18), 12)
    metal.cord(pewter, 2.7, t => cover(a + .078 * sin(t * tau), h + .021 * cos(t * tau), 18))
    metal.cord(gold, 3.14, t => cover(a, h - .014 - .086 * t, 18), 5)
    metal.cord(pewter, 3.14, t => cover(a + .067 * t, h - .088, 18), 4)
  }
  s.f.stitch('Chatelaine · house keys', metal, { roughness: .37, metalness: .71 })
}

function gown(f: PortraitFit, id: Woman, dye: Dye) {
  const house = id === 'watchett', red = id === 'passenger'
  const ink = house ? 0x242239 : red ? 0x532239 : 0x39514d
  const s = tailor(f, {
    name: house ? 'Housekeeper · cotton and linen' : red ? 'Garnet moiré' : 'Travelling serge',
    dye: (a, h) => fade(dye, .921 + .108 * sin(33 * a + 4 * sin(h * 17))),
    frame: house ? [[209, 154, 142], [179, 148, 134], [189, 176, 137], [181, 133, 101]]
      : red ? [[193, 146, 179], [126, 112, 92], [168, 179, 121], [173, 117, 94]]
        : [[191, 146, 135], [146, 122, 105], [171, 152, 126], [175, 116, 104]],
    arm: house ? [73, 67, 57, 66, 46] : red ? [98, 104, 52, 48, 36] : [87, 79, 49, 44, 41],
    neck: [73, 69, 16], fall: house ? [126, 293, 179, 18, 8] : red ? [116, 319, 232, 19, 13] : [168, 301, 183, 12, 9],
    armRelief: (a, h) => (house ? 3 : red ? 9 : 6) * sin(12 * a + 4 * h) * bell(h, .279, .147),
    relief: (a, h) => (red ? 54 : 19) * ease(-.22, -.91, cos(a)) * bell(h, -.129, .226),
    finish: red ? [.527, .58, .384] : [.81, .213, .647],
  }, { dye: onyx, width: house ? [47, 57, 58, 76] : [41, 48, 51, 71], boot: [.229, 0x382823, 0x724833] },
  { last: 'chelsea', size: house ? .897 : red ? .933 : .966, upper: 0x3a2220, sole: onyx, edge: 0x96604a })
  roll(s, house ? ivory : ink, 21, 11, house ? 3 : 6)
  cuffs(s, house ? ivory : ink, house ? 0xd0c1ac : gold, .116)
  placket(s, ink, 0, .231, .923, .07)
  buttons(s, .001, .33, .883, 9, house ? ivory : gold, 4.71)
  if (house) apron(s)
  else {
    belt(s, .213, .084, ink, gold)
    for (const k of sides) {
      inset(s.coat, s.body, ink, [[k * .29, .31], [k * .413, .611], [k * 1.116, .913]],
        [[k * .367, .314], [k * .61, .596], [k * 1.427, .896]], 4, 8, 17, 5)
      for (const j of [1, 2, 3]) {
        const a = k * (.231 + .143 * j)
        welt(s.coat, s.body, ink, [[a, s.hem + .051], [a * 1.284, s.hem * .5], [a * .81, .211]], 1.83, 3, 42)
      }
    }
    for (const h of [.014, .05, .076]) piping(s, h > .07 ? gold : ink, s.hem + h, h > .07 ? 1.6 : 4)
    button(s.metal, s.body, 0, .844, gold, 18)
    button(s.metal, s.body, 0, .844, red ? 0x81274b : 0x629480, 13, 22)
  }
  return s
}

export function town(f: PortraitFit, id: Town, event: Event, dye: number) {
  if (id === 'watchett' || id === 'passenger' || id === 'commuter') {
    return gown(f, id, id === 'commuter' ? 0x556a66 : dye)
  }
  if (id === 'cabman' || id === 'porter' || id === 'parcels' || id === 'lamps' ||
    id === 'scholar' || id === 'clerk' || id === 'hillyer') return city(f, id, dye)
  if (event === 'nightshirt') return nightshirt(f)
  if (event === 'outside' && (id === 'doctor' || id === 'narrator' || id === 'editor')) return paletot(f, id)
  if ((id === 'doctor' || id === 'narrator') && (event === 'day' || event === 'later')) return morning(f, id, event === 'later')
  return dinner(f, id, dye)
}
