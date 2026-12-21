import { brass, bronze, ebony, gilt, ivory, mahogany, paint, rosewood, satinwood, silver, tone, walnut } from '../../../furniture/finishes'
import { leaf as carving, screw, shell } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { envelope, paper } from '../curios'
import { darkWood, enamel, fabric, flat, frame, iron, leaf, moulding, print, velvet } from '../studio'
import { corsage, stereoscope } from './keepsakes'
import { rack } from './leisure'
import { bentwoodRack, bow, claret, consoleTable, cream, floor, hide, parcel, plaque, tripod, wheel } from './shop'
import { fitting, foldingFan, gown, vanityStool } from './wardrobe'

const { sin, cos } = Math

export function screen(m: Workshop, bridal: boolean) {
  const panel = bridal ? velvet(0xe7ad86) : enamel(0x1c4c4a)
  const petal = bridal ? claret : flat(0xffcbb7)
  // The two end leaves really fold at barrel hinges; the perimeter is
  // finished on both sides for anyone walking around the screen.
  for (const k of [-1, 0, 1]) {
    m.at([k * .29, 0, -.128], [0, -k * .527, 0], () => {
      m.at([k * .284, 0, 0], [0, 0, 0], () => {
        const h = k ? 1.715 : 1.878
        m.block(panel, [0, .117 + h / 2, 0], [.548, h, .047], .012)
        for (const s of signs) {
          m.block(rosewood, [.267 * s, (h + .146) / 2, 0], [.038, h + .146, .066], .006)
          m.block(gilt, [.267 * s, .059, 0], [.041, .118, .069], .004)
          m.at([0, .113 + h / 2, .026 * s], [0, s === 1 ? 0 : pi, 0],
            () => moulding(m, brass, [0, 0, 0], .461, h - .086, .019))
        }
        m.block(rosewood, [0, h + .129, 0], [.56, .041, .057], .007)
        m.tube(gilt, sequence(21, i => [-.246 + i * .0246, h + .138 + .068 * sin(pi * i / 20), 0]), .011, 7)
        const branch: P[] = [[-.207, .197, .03], [-.093, .527, .029],
          [-.177, .841, .035], [.096, 1.263, .029], [.012, 1.654, .033]]
        m.tube(bronze, branch, [.014, .012, .009, .004, .001], 7, 24)
        for (let i = 0; i < 8; i++) {
          const s = i % 2 ? -1 : 1
          const root = branch[1 + Math.floor(i / 2)]
          const x = s * (.166 + .022 * cos(i + k)), y = root[1] + .058 * cos(i * 2) - .062 * (i % 2)
          const bend: P = [(root[0] + x) / 2 + .23 * (y - root[1]), (root[1] + y) / 2 - .23 * (x - root[0]), .038]
          m.tube(gilt, [root, bend, [x, y, .039]], [.006, .004, .002], 6, 8)
          m.at([x, y, .04], [0, 0, i], () => {
            radial(5, a => m.at([0, 0, 0], [0, 0, a], () => {
              m.bead(petal, [0, .022, 0], [.016, .023, .007], 7, 4)
            }))
            m.bead(gilt, [0, 0, .005], .014, 8)
          })
          m.at([x * .77, y - .061, .033], [0, 0, -s * .821], () =>
            carving(m, brass, [0, 0, 0], .071, .017, .01 * s))
        }
      })
    })
  }
  for (const s of signs) for (const y of [.39, .94, 1.578]) m.disc(gilt, [.29 * s, y, -.136], .024, .086, 14)
}

export function harp(m: Workshop) {
  m.block(rosewood, [0, .066, 0], [.788, .132, .378], .019, .107)
  m.outline(gilt, [0, .055, 0], oval(.786, .377, .107), .006)
  m.turn(gilt, [-.305, .092, 0], [
    [0, .082], [.041, .099], [.072, .091], [.124, .066], [.161, .075], [.179, .051],
    [1.447, .042], [1.473, .051], [1.558, .078], [1.666, .067], [1.695, .069], [1.756, 0],
  ], 28)
  m.flutes(brass, [-.305, 0, 0], 14, [[.274, .053, 0], [.319, .059, .006], [1.499, .049, .006], [1.547, .046, 0]], .22)
  m.tube(mahogany, [[-.067, .142, 0], [.111, .45, 0], [.298, .952, 0], [.512, 1.33, 0]],
    [.152, .123, .081, .049], 20, 19)
  m.tube(satinwood, [[-.157, .156, .025], [.013, .459, .018], [.231, .96, .016], [.459, 1.339, .009]],
    [.074, .061, .041, .024], 16, 18)
  const crest = (t: number) => 1.302 + .376 * (1 - t) ** 2 + .099 * sin(2.17 * pi * t)
  const curve = sequence<P>(43, i => [-.314 + .861 * i / 42, crest(i / 42), 0])
  m.tube(mahogany, curve, [.094, .081, .067, .077], 16)
  for (const s of signs) m.tube(gilt, curve.map(([x, y]) => [x, y + .01, .072 * s]), .009, 6)
  shell(m, [-.308, 1.604, .086], .113)
  for (let i = 0; i < 36; i++) {
    const u = i / 38, x = -.203 + .634 * u, y = crest((x + .314) / .861)
    const wire = i % 7 === 0 ? claret : i % 7 === 3 ? ebony : gilt
    m.rod(wire, [x, .144 + 1.192 * u, 0], [x, y, 0], .0015, .0015, 5)
    m.at([x, y, .066], front, () => screw(m, [0, 0, 0], .0068))
  }
  for (let i = -2; i <= 2; i++) {
    m.tube(brass, [[.071 * i, .052, .179], [.071 * i, .038, .217], [.078 * i, .037, .26]], .009)
    m.bead(brass, [.078 * i, .037, .259], [.017, .008, .032], 10)
  }
}

export function score(m: Workshop) {
  tripod(m, 1.093, .274, rosewood)
  m.at([0, 1.159, 0], [-.361, 0, 0], () => {
    m.block(mahogany, [0, 0, 0], [.596, .394, .021], .009)
    m.block(rosewood, [0, -.178, .024], [.613, .021, .081], .005)
    for (const k of signs) {
      m.at([.133 * k, .007, .019], [0, 0, -.033 * k], () => {
        m.block(ivory, [0, 0, 0], [.261, .336, .007])
        leaf(m, print.music, [0, 0, .005], .251, .323, false, .009)
        m.rod(brass, [0, -.182, .052], [.067 * k, -.062, .013], .004)
      })
    }
  })
}

function gifts(m: Workshop) {
  parcel(m, [-.116, .007, 0], .611, .221, .411, fabric(0xa4c8b9), -.06)
  parcel(m, [-.103, .238, -.02], .54, .181, .376, cream, .127)
  parcel(m, [-.136, .429, -.017], .369, .131, .261, fabric(0xd17d83), -.038)
  parcel(m, [.305, .01, .046], .177, .321, .25, cream)
  bow(m, [-.131, .512, .115], .094, claret)
  bow(m, [.308, .268, .176], .069, velvet(0x5c736e))
  envelope(m, [-.113, .568, -.017], -.286)
}

function loveLetter(m: Workshop) {
  vanityStool(m, velvet(0xb88675))
  envelope(m, [-.087, .45, .016], .143)
  paper(m, [-.051, .456, -.025], print.letter, -.116, .167, .207)
  m.rod(flat(0x496531), [-.234, .469, .096], [.14, .473, -.047], .005)
  radial(19, (a, i) => {
    const r = .061 * Math.sqrt(i / 19)
    m.at([.164 + r * sin(a * 7), .506 + .009 * cos(i), -.05 + r * cos(a * 7)], [.346, a, .287], () =>
      m.bead(tone(claret, 1.12 - i * .027), [0, 0, 0], [.029, .037, .017], 10, 5))
  })
  m.disc(gilt, [.163, .463, .104], .043, .014, 20)
  m.disc(ivory, [.163, .471, .104], .037, .004, 24)
  m.rod(iron, [.157, .475, .128], [.166, .475, .09], .002)
  m.tube(brass, [[.125, .466, .104], [.047, .453, .144], [.091, .454, .199],
    [.105, .376, .214], [.12, .306, .186]], .0027, 5, 16)
}

export function bellhop(m: Workshop) {
  m.block(mahogany, [0, .187, 0], [1.094, .087, .637], .024, .134)
  m.block(claret, [0, .237, 0], [1.09, .026, .622], .011, .131)
  for (const k of signs) {
    for (const s of signs) {
      wheel(m, [.419 * k, .095, .24 * s], .092, iron, 8)
      m.tube(brass, [[.459 * k, .188, .237 * s], [.459 * k, 1.154, .237 * s],
        [.268 * k, 1.456, .139 * s], [0, 1.543, 0]], .019, 12, 24)
      m.disc(bronze, [.459 * k, .278, .237 * s], .042, .11)
    }
    m.tube(gilt, [[.461 * k, 1.052, -.237], [.48 * k, 1.094, -.122],
      [.48 * k, 1.094, .122], [.461 * k, 1.052, .237]], .014, 9, 15)
  }
  m.bead(gilt, [0, 1.584, 0], .064, 14, 8)
  m.block(hide, [0, .467, 0], [.834, .427, .468], .023, .044)
  m.outline(brass, [0, .547, 0], oval(.836, .47, .044), .009)
  for (const k of signs) {
    m.block(darkWood, [.291 * k, .463, .237], [.041, .391, .014])
    m.block(gilt, [.291 * k, .55, .25], [.079, .102, .024], .007)
  }
  parcel(m, [.026, .686, -.009], .676, .177, .401, fabric(0xd2ab75), -.083)
  parcel(m, [-.087, .876, .017], .414, .223, .329, fabric(0x8c5846), .095)
}

function darkroom(m: Workshop) {
  consoleTable(m, 1.817, .764, .851, walnut)
  m.block(darkWood, [-.431, .891, 0], [.666, .078, .569], .013)
  m.rod(iron, [-.61, .925, -.221], [-.61, 1.916, -.221], .029)
  m.rod(iron, [-.61, 1.679, -.221], [-.385, 1.679, .028], .027)
  m.turn(ebony, [-.388, 1.319, .029], [
    [0, .055], [.054, .06], [.117, .082], [.212, .151], [.403, .151], [.482, .132],
    [.587, .069], [.628, .041], [.646, .031],
  ], 32)
  for (const [y, r] of [[1.357, .059], [1.546, .15], [1.764, .14]]) {
    m.hoop(silver, [-.388, y, .029], r, .007)
  }
  m.block(mahogany, [-.388, 1.526, .029], [.392, .039, .316], .007)
  m.block(iron, [-.388, 1.534, .057], [.344, .017, .359], .004)
  paper(m, [-.388, .933, .024], print.sound, .051, .347, .263)
  for (const x of [.113, .562]) {
    const enamelware = enamel(x > .3 ? 0x4a6760 : 0xdacdb7)
    m.block(enamelware, [x, .873, .071], [.391, .042, .467], .009, .044)
    m.block(paint('metal', 0x9da999), [x, .897, .071], [.366, .009, .436], .003, .029)
    m.outline(ebony, [x, .899, .071], oval(.389, .466, .045), .006)
    paper(m, [x, .901, .092], x > .3 ? print.bridge : print.cody, .093, .255, .32)
    m.tube(walnut, [[x + .102, .911, .162], [x + .125, .923, .309], [x + .141, .933, .336],
      [x + .157, .935, .327], [x + .154, .924, .302], [x + .116, .911, .189]], .0039, 7, 20)
  }
  for (let i = 0; i < 6; i++) {
    const x = -.079 + i * .17
    const p = enamel(i % 3 ? 0x673116 : 0x173c32)
    m.turn(p, [x, .852, -.266], [[0, .063], [.147, .063], [.18, .035], [.22, .024]], 20)
    m.disc(ivory, [x, 1.078, -.266], .028, .034)
    m.block(cream, [x, .944, -.206], [.094, .061, .006])
    for (let j = 0; j < 3; j++) m.block(iron, [x, .934 + j * .012, -.201], [.062 - j * .007, .004, .001])
  }
}

export function reflector(m: Workshop) {
  tripod(m, 1.156, .323)
  m.rod(brass, [0, 1.148, 0], [0, 1.601, 0], .016)
  m.at([0, 1.517, .014], [1.349, 0, 0], () => {
    const white = fabric(0xd9d4bd)
    for (const k of signs) m.patch(k > 0 ? white : fabric(0x393936), 72, 8, (u, v) => {
      const a = tau * u, r = .518 * v
      return [r * sin(a), .209 * v * v + .012 * v * cos(9 * a) + k * .002, r * cos(a), .85 + .14 * v, u, v]
    }, true, k > 0)
    radial(9, a => m.tube(iron, sequence(9, i =>
      [.518 * i / 8 * sin(a), .208 * (i / 8) ** 2 + .012 * i / 8 + .005, .518 * i / 8 * cos(a)]), .004))
    m.hoop(iron, [0, .213, 0], .518, .006, 56)
    m.disc(brass, [0, .007, 0], .049, .039)
  })
}

function easel(m: Workshop) {
  for (const k of signs) m.rod(walnut, [.404 * k, .009, .112], [0, 1.904, -.195], .022)
  m.rod(walnut, [0, .003, -.378], [0, 1.727, -.121], .022)
  m.block(walnut, [0, .791, .062], [.981, .065, .182], .009)
  m.at([0, 1.224, .029], [-.133, 0, 0], () => {
    m.block(cream, [0, 0, 0], [1.006, .819, .049], .006)
    frame(m, [0, 0, .033], .839, .623, print.sound)
    m.block(walnut, [0, .421, 0], [.219, .065, .091], .009)
    m.bead(brass, [0, .426, .046], .018)
  })
}

export function suites(s: Stage) {
  if (s.id === 'plaza') {
    floor(s, 'Three lacquer leaves · flowering plum', 1.369, -3.241, 1.693, .461, -.26, m => screen(m, false))
    const truck = floor(s, 'The porter’s luggage cart', 2.063, 1.637, 1.142, .67, -.374, bellhop)
    plaque(truck, 'THE PLAZA', .287, [0, .413, .236], '#442c21')
    floor(s, 'Hotel editions and illustrated weekly', -2.343, 1.751, .715, .438, .256,
      m => rack(m, [print.tribune, print.post, print.tattle]))
    floor(s, 'A discarded silk tie', 4.373, 2.227, .791, .779, -.477, m => bentwoodRack(m, velvet(0x699188)))
    floor(s, 'Ivory and tortoiseshell fan', -1.916, -1.086, .687, .512, .282, m => {
      vanityStool(m, velvet(0x5f847b))
      foldingFan(m, [.027, .467, .121], velvet(0x92534c))
    })
  } else if (s.id === 'mckee') {
    floor(s, 'Stereoscope and paired views of the bridge', -1.372, .783, .692, .697, .221, stereoscope)
    floor(s, 'Enlarger, print trays and stoppered solutions', .494, -2.907, 1.855, .797, -.012, darkroom)
    floor(s, 'Umbrella reflector', -3.819, -.755, 1.085, .772, .429, reflector)
    floor(s, 'A mounted proof on the studio easel', 2.129, .016, 1.065, .817, -.473, easel)
    floor(s, 'The sitter’s stool and fan', -.046, .367, .657, .468, .287, m => {
      vanityStool(m, velvet(0x9a4a43))
      foldingFan(m, [0, .473, .127])
    })
    floor(s, 'Prints awaiting collection', 3.804, 1.74, .737, .507, -.71,
      m => rack(m, [print.cody, print.bridge, print.mother]))
  } else if (s.id === 'bridal') {
    floor(s, 'Basket of orange blossoms', -.326, .871, .626, .636, .043, m => corsage(m, true))
    floor(s, 'Ivory train and bridal veil', 2.185, -1.586, 1.148, 1.332, -.212, m => gown(m, true))
    floor(s, 'A tower of wedding parcels', .915, .531, .986, .567, -.094, gifts)
    floor(s, 'Boxes and ivory heels', -1.681, .326, .821, .738, .227, m => fitting(m, true))
    floor(s, 'Apricot silk dressing screen', 3.712, 1.821, 1.69, .471, -.973, m => screen(m, true))
    floor(s, 'The rose and the watch', -2.894, 1.567, .64, .49, .612, loveLetter)
  } else {
    floor(s, 'Winter roses in a wicker basket', -.393, 1.002, .619, .621, -.13, m => corsage(m, false))
    floor(s, 'A golden harp at rest', 1.963, -1.364, 1.156, .675, -.33, harp)
    floor(s, 'The last piece on the stand', 2.987, -.46, .67, .636, -.554, score)
    floor(s, 'A watch, a rose and a letter', -1.501, .68, .64, .488, .461, loveLetter)
    floor(s, 'Unpacked shoes and purse', 1.47, 1.358, .839, .783, -.727, m => fitting(m))
    floor(s, 'Wrap left on the valet', -4.963, 2.283, .77, .781, .43, m => bentwoodRack(m, fabric(0x795a76)))
  }
}
