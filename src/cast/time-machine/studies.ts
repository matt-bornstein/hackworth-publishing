import type { Body } from '../index'
import type { Portrait, Study } from '../portrait'

// The old company marks (including the scale of the pivot and the width
// inside it) are part of the set: they also fix stride, saddle and hand IK.
// Two London crowds and the two populations of 802,701 have several sitters
// for one mark. The bynames below are workshop labels, not extra dialogue.
// Name, topology, wool, number of available players, breadth and height.
export const company = {
  traveller:    ['The Time Traveller',       'nick',      0x2c3440, 1, .968,  1],
  narrator:     ['The Narrator',             'guest',     0x3a464e, 1, .926, .956],
  filby:        ['Filby',                    'gatsby',    0x654137, 1, .982, .973],
  doctor:       ['The Medical Man',          'henry',     0x33343c, 1, 1.05, 1.025],
  mayor:        ['The Provincial Mayor',     'wolfshiem', 0x443641, 1, 1.081,1.003],
  youth:        ['The Very Young Man',       'guest',     0x2b484b, 1, .89,  .972],
  psychologist: ['The Psychologist',         'tom',       0x504f49, 1, .927, .923],
  editor:       ['The Editor',               'gatsby',    0x3f3549, 1, .953, .968],
  journalist:   ['The Journalist',           'nick',      0x2f4245, 1, .954, .96],
  silent:       ['The Silent Man',           'george',    0x403734, 1, 1.061,1.024],
  watchett:     ['Mrs. Watchett',            'myrtle',    0x484861, 1, 1.04, 1.002],
  servant:      ['The manservant',           'guest',     0x22262c, 1, .906, .941],
  hillyer:      ['Hillyer',                  'guest',     0x725339, 1, .953, .944],
  cabman:       ['The cabman',               'george',    0x513f36, 1, 1.073,.955],
  scholar:      ['A fellow of the Society',  'henry',     0x484239, 1, 1.038,1.024],
  porter:       ['A porter',                 'george',    0x263841, 3, 1.02, 1],
  passenger:    ['A passenger',              'lady',      0x793e45, 2, 1,    .98],
  clerk:        ['A clerk',                  'guest',     0x414755, 1, .91,  .967],
  weena:        ['Weena',                    'daisy',     0xfff0c9, 1, .711, .746],
  purple:       ['An Eloi in violet',        'jordan',    0x915aae, 1, .713, .691],
  check:        ['An Eloi in chequered silk','lady',      0xbe93c5, 1, .713, .72],
  teacher:      ['The fair-haired Eloi',     'daisy',     0xe69355, 1, .754, .69],
  eloi:         ['An Eloi',                  'jordan',    0x8bc6bc, 12,.726, .705],
  morlock:      ['A Morlock',                'george',    0xe0e6db, 8, .658, .795],
} as const satisfies Record<string, readonly [string, Body, number, number, number, number]>
export type Player = keyof typeof company

export const day = [
  'blossom', 'saffron', 'apricot', 'porcelain', 'borage', 'fern',
  'coral', 'iris', 'rose', 'citron', 'hazel', 'lagoon',
] as const
export const night = [
  'fugitive', 'scout', 'runner', 'carrier', 'fingers', 'climber', 'sentinel', 'groper',
] as const
export type Eloi = typeof day[number] | 'weena' | 'purple' | 'check' | 'teacher' | 'small'
export type Morlock = typeof night[number]
export type Victorian = Exclude<Player, Eloi | 'eloi' | 'morlock'> | 'parcels' | 'lamps' | 'commuter'
export type Sitter = Victorian | Eloi | Morlock
export const isMorlock = (id: Sitter): id is Morlock => night.some(x => x === id)
export const isEloi = (id: Sitter): id is Eloi =>
  id === 'weena' || id === 'purple' || id === 'check' || id === 'teacher' || id === 'small' || day.some(x => x === id)

export function sitter(who: Player, variant: number, terrace = false): Sitter {
  if (who === 'morlock') return night[variant % night.length]
  if (who === 'eloi') return terrace && variant === 5 ? 'small' : day[variant % day.length]
  if (who === 'porter') return (['porter', 'parcels', 'lamps'] as const)[variant % 3]
  if (who === 'passenger' && variant % 2) return 'commuter'
  return who
}

const alternate: Partial<Record<Sitter, Body>> = {
  parcels: 'tom', lamps: 'henry', commuter: 'jordan', small: 'daisy',
  blossom: 'daisy', saffron: 'lady', porcelain: 'daisy', fern: 'lady',
  coral: 'daisy', iris: 'lady', citron: 'lady', hazel: 'daisy',
  scout: 'nick', runner: 'guest', carrier: 'wolfshiem', climber: 'guest', groper: 'nick',
}

export function topology(who: Player, id: Sitter) {
  return alternate[id] ?? company[who][1]
}

// In the eye frame: mm except local percentage changes to socket, alae and
// lips. The last row is complexion / iris / apparent age. Motion columns:
// inclination, speech rate, half-stance, resting smile, seated wrist height.
function life(skull: Study['skull'], planes: Study['planes'], orbit: Study['orbit'],
  nose: Study['nose'], mouth: Study['mouth'], pigment: Study['pigment'], motion: Portrait['motion']) {
  return { study: { skull, planes, orbit, nose, mouth, pigment }, motion }
}

export const studies = {
  // 1:1, 2:22, 7:4. Broad vault, lively grey eyes, spare lower face.
  traveller: life([10, 9, 11, 4, 2], [6, 4, 6, -6, 4, 6], [2, 1, 1, 6, 1, 5],
    [-8, 7, -4, 4, -1], [7, -14, 1, 2, 2], [0xe4bdab, 0x82969d, 49], [.032, 1.07, .116, .105, .686]),
  narrator: life([-5, 6, 5, -1, 0], [-3, -1, 4, -6, -2, 3], [0, -2, -.8, 3, 3, 1],
    [-11, 5, 1, 4, -2], [-8, 1, 2, -1, -1], [0xc89675, 0x735330, 35], [.016, .95, .111, .027, .688]),
  filby: life([4, -5, 2, -4, 4], [3, 2, -6, 8, 6, -1], [-1, -3, 1.7, -3, -4, 3],
    [13, 3, 4, -2, 3], [21, -9, 0, 1, -3], [0xe8ab8a, 0x537460, 38], [-.008, 1.16, .134, .064, .706]),
  doctor: life([-3, 11, -2, 2, 6], [5, 2, -3, 4, 1, 9], [1, -3, -.8, 2, 4, 0],
    [14, 8, -5, 4, -1], [7, -21, -1, 0, -1], [0xd5a485, 0x636456, 63], [.068, .883, .126, .03, .692]),
  mayor: life([6, -5, 6, -1, 4], [9, 6, -7, 12, 2, 6], [-2, -4, -2.2, -5, -3, 2],
    [24, 3, -4, 2, 1], [-7, 8, 2, -3, 2], [0xc28b69, 0x604730, 57], [.047, .821, .149, -.03, .72]),
  youth: life([2, 3, -3, 2, 5], [-3, 1, -6, -8, -5, -7], [2, 2, -.7, 8, 4, 1],
    [-9, -6, 5, -3, 0], [4, 19, 3, 1, -2], [0xecc1a1, 0x7e997c, 20], [-.031, 1.213, .106, .161, .677]),
  psychologist: life([-7, 11, 8, 7, -4], [7, 7, 5, -9, 7, 9], [3, -3, 2.1, -2, -3, 5],
    [-14, 9, -6, 6, 2], [-15, -12, -1, -2, 3], [0xb48265, 0x533c28, 46], [.076, .927, .119, .012, .71]),
  editor: life([-4, 13, 6, 3, 0], [6, 6, 3, -3, 8, 4], [2, 1, 2.6, 4, -1, 5],
    [3, 6, -3, 2, -3], [27, 8, 1, 4, 3], [0xdca57e, 0x48777b, 30], [-.029, 1.232, .139, .266, .718]),
  journalist: life([2, -3, -2, -3, 2], [-4, -1, -4, 6, -1, -6], [0, 0, -1.3, 8, 2, 3],
    [17, -4, 3, -4, 1], [23, 23, 4, 3, -3], [0xb87e5a, 0x6e401b, 25], [.054, 1.182, .118, .207, .683]),
  silent: life([6, 2, 8, 2, -1], [3, -2, -3, 14, -3, 4], [-1, -4, -2.1, -2, 5, -1],
    [9, 5, -2, 3, -3], [-13, -5, -2, -4, -1], [0xc28b70, 0x5b5042, 44], [.104, .68, .135, -.071, .717]),

  watchett: life([4, 3, 7, 5, -2], [3, 3, -7, 6, -3, 2], [1, -2, 1.2, 1, 3, -2],
    [9, -4, 2, -1, 1], [-5, 5, 2, 1, 1], [0xd4a082, 0x615448, 50], [.019, 1.025, .092, .083, .702]),
  servant: life([-3, 7, 9, 2, -3], [-5, 1, 4, 4, 7, 6], [0, -1, .4, -3, 0, -2],
    [-12, 8, -3, 1, 2], [-7, -11, 0, -1, 2], [0xd5ad8a, 0x516d74, 42], [-.044, .912, .107, .009, .694]),
  hillyer: life([6, -3, 9, -6, 4], [5, 4, 1, -3, -5, -4], [-1, 1, -1.9, 6, 1, 3],
    [12, -4, 4, -5, 1], [8, 6, 3, 2, 2], [0xae7650, 0x482518, 26], [.041, 1.118, .114, .122, .69]),
  cabman: life([-2, -5, -3, -4, 5], [5, 7, 1, 11, 5, 1], [1, -4, 1.8, -5, -3, 2],
    [22, 6, -2, 1, 5], [19, 1, 2, -2, -4], [0xb47554, 0x7b6348, 54], [.121, .825, .15, -.047, .74]),
  scholar: life([5, 2, 14, 1, 1], [-4, -1, 6, -9, -2, 3], [-2, 1, -1.2, 4, 5, -3],
    [-16, -3, 1, 6, 2], [-5, 12, 1, 3, 0], [0xc09475, 0x687e98, 69], [.087, .78, .104, .103, .68]),
  porter: life([6, -4, 7, 2, -3], [6, 4, 6, -2, 3, -2], [2, -2, 1.3, -1, -2, 4],
    [6, 2, 1, -2, -4], [13, 2, 2, 1, 1], [0xbd8868, 0x5f695d, 39], [.058, .991, .142, .093, .706]),
  parcels: life([1, -6, 11, -5, 7], [4, -5, -3, 6, -3, 0], [-1, 2, -1, 4, 3, -1],
    [26, -4, 4, -5, -1], [9, 27, 5, 0, 1], [0x89563c, 0x52331d, 29], [.095, 1.107, .146, .047, .73]),
  lamps: life([-6, -6, 7, 3, 4], [4, 5, 6, 2, 8, 4], [1, -4, .8, -6, 1, 4],
    [10, 6, -5, 5, 3], [6, 3, 1, -4, 3], [0xc4976d, 0x806349, 58], [.124, .805, .113, -.076, .688]),
  passenger: life([-4, 8, 5, 0, 1], [-4, 3, 1, -5, 7, 5], [2, -2, 1.2, 3, 0, 5],
    [11, 5, 0, 2, -1], [7, 16, 4, 2, -1], [0x875138, 0x512719, 37], [-.032, .919, .08, .056, .69]),
  commuter: life([2, 4, -3, 5, -1], [-2, 1, 3, 4, -1, -3], [-1, -1, -.9, 2, 4, 1],
    [-7, 3, 4, 3, -2], [-2, -3, 1, 1, 3], [0xd29d7a, 0x607d81, 32], [.025, 1.154, .091, .109, .677]),
  clerk: life([-6, 11, -5, 5, 6], [3, -2, 4, -7, 4, 1], [0, -3, -2, -3, 4, 1],
    [-11, 7, 3, 2, -1], [-3, -13, 0, 2, -3], [0xd8a380, 0x4a3925, 24], [.082, 1.092, .103, .043, .686]),

  // 5:3; 6:6. Taper the jaw, not the entire head. Large eyes, little
  // pinnae, red mouths and an androgynous family likeness across the hall.
  weena: life([5, 10, 5, 3, -8], [7, 3, -2, -13, 2, -1], [2, 1, .8, 21, 4, 2],
    [-15, -5, 5, -3, 0], [-21, -25, .6, 2, -1], [0xffe1cc, 0x507567, 21], [-.026, 1.198, .079, .172, .685]),
  purple: life([-2, 4, 4, 1, -10], [6, 5, 3, -12, 5, 4], [1, 0, 2.1, 17, -1, 5],
    [-9, -4, 4, 2, -1], [-16, -32, -1, 3, 1], [0xf3c5af, 0x914e34, 23], [-.047, 1.14, .077, .179, .691]),
  check: life([3, 12, 5, 4, -9], [2, 3, 0, -10, -1, 2], [3, -1, -1.7, 19, 3, 0],
    [-18, 2, -1, 1, 1], [-18, -22, 0, 1, 3], [0xf8caae, 0x536780, 25], [.022, 1.247, .085, .13, .68]),
  teacher: life([-3, 1, 10, -2, -9], [2, 5, 1, -9, 3, 6], [1, 3, -.4, 15, 1, 4],
    [-3, 1, 1, 3, 0], [-13, -27, .8, 1, 2], [0xfbd1b7, 0x817343, 28], [.047, .911, .087, .074, .678]),
  blossom: life([9, -1, -2, 3, -12], [5, 4, -5, -9, -3, 1], [2, 0, -1.1, 23, 4, 0],
    [3, -7, 5, -2, 0], [-19, -17, 1, 4, 0], [0xffd7c8, 0x698447, 20], [-.019, 1.23, .084, .205, .677]),
  saffron: life([-4, 8, -2, 3, -10], [4, 1, 3, -12, 7, 2], [0, 1, 1.4, 15, 3, 2],
    [-14, -3, -1, 3, 0], [-21, -23, 0, 1, -2], [0xf9cdb5, 0x77553d, 26], [.061, 1.073, .079, .052, .694]),
  apricot: life([7, 0, 9, -1, -8], [2, 3, -4, -10, 0, -3], [3, 1, -1.5, 19, 2, 2],
    [4, -7, 4, -4, 1], [-15, -25, 1, 2, 2], [0xeecebf, 0x54918e, 22], [-.016, 1.14, .08, .118, .69]),
  porcelain: life([1, 9, 13, -2, -13], [2, 2, -1, -14, 7, -3], [0, -1, -1.8, 16, 5, -1],
    [-15, -4, 2, 2, -1], [-22, -34, 1, 2, -1], [0xffe7d4, 0x638194, 21], [.027, .984, .073, .19, .671]),
  borage: life([5, 11, 9, 7, -12], [3, 2, 0, -12, 3, 1], [0, -1, .5, 20, 0, 1],
    [-19, 1, 4, 2, 0], [-12, -24, 0, 2, 1], [0xfad3bf, 0x875231, 27], [.016, 1.086, .086, .165, .68]),
  fern: life([6, -3, 10, 4, -11], [6, 6, -4, -13, 6, -1], [2, 0, -1.1, 16, 2, 0],
    [-9, 1, 4, 1, -1], [-23, -21, 1, 3, 0], [0xf6c8ac, 0x6e664d, 24], [-.034, 1.116, .084, .147, .688]),
  coral: life([-2, 4, -2, 8, -12], [5, 3, 4, -11, 0, 4], [1, -2, 1.4, 23, 1, 3],
    [-11, -5, 1, 3, 2], [-18, -16, 1, 3, 1], [0xffded8, 0x856049, 24], [.041, 1.058, .081, .149, .687]),
  iris: life([-3, 2, 10, -4, -10], [5, 7, 2, -16, 5, 6], [1, 3, 2.4, 18, 4, 2],
    [-19, -6, 2, -2, 1], [-15, -26, 0, 1, 2], [0xf4cab3, 0x946435, 25], [.013, 1.153, .075, .142, .684]),
  rose: life([-5, -3, 11, -2, -10], [4, 3, -3, -8, 0, -1], [2, -1, 1.3, 14, 2, -2],
    [-2, -5, 3, 0, -1], [-17, -22, 0, 2, 2], [0xf6d6c3, 0x6a705b, 25], [.056, .976, .079, .1, .682]),
  citron: life([3, 5, -3, 6, -13], [6, 6, 4, -9, 2, 6], [-1, 1, .8, 17, 5, 3],
    [2, -5, 1, -3, 1], [-21, -29, .5, 3, -1], [0xf8d4b8, 0x708e72, 23], [-.031, 1.212, .093, .23, .691]),
  hazel: life([4, -2, 12, -4, -11], [3, 6, 0, -10, 1, -3], [2, 2, 1, 18, 3, 3],
    [6, -4, 5, -2, 0], [-24, -13, 1, 2, 2], [0xf7c2ad, 0x855c2a, 19], [-.005, 1.148, .083, .182, .673]),
  lagoon: life([1, 1, -4, 6, -10], [7, 1, -2, -12, 3, -4], [3, 1, -1, 21, 2, 0],
    [-14, 3, 1, 4, -1], [-13, -32, 0, 4, -1], [0xffe0cb, 0x64828e, 26], [.037, 1.042, .09, .083, .696]),
  small: life([-3, 5, 2, 1, -9], [2, 5, -2, -9, 0, 1], [0, 1, .6, 13, 3, 3],
    [-8, -4, 3, -4, 1], [-23, -17, 0, 3, -1], [0xfedcca, 0x645c3a, 10], [-.012, 1.255, .074, .218, .662]),

  // 8:15–17, 9:7–12. Low forehead, deep rear skull, vanishing chin
  // and enlarged, widely separated, light-sensitive eyes. Stoop from
  // the spine before solving arms, not by rotating a solved chest.
  fugitive: life([11, -14, 19, -9, -5], [9, 3, 8, -9, -18, -10], [6, 3, -1.6, 42, 1, -4],
    [18, -10, 6, -5, 0], [13, -17, 2, -3, 1], [0xe0dcd5, 0xac7779, 34], [.368, 1.25, .157, -.053, .706]),
  scout: life([6, -8, 14, -6, 1], [4, 6, 2, -5, -16, -13], [5, 4, 1.3, 38, -2, 3],
    [22, -6, 2, -3, 2], [19, -8, 1, 1, 2], [0xe5dfda, 0xb58786, 29], [.294, 1.19, .147, .022, .692]),
  runner: life([2, -16, 9, -5, -2], [8, 3, 6, -12, -17, -7], [5, 1, -2, 39, 2, 2],
    [8, -12, 5, -4, -2], [4, -16, 0, -1, 2], [0xd9dbdc, 0xa9757a, 24], [.419, 1.364, .133, .061, .699]),
  carrier: life([13, -11, 11, -7, -1], [6, 7, 4, 1, -16, -13], [7, 2, .6, 43, -3, 4],
    [28, -7, 4, -6, -1], [14, -11, 2, -3, -2], [0xddd9ce, 0xb9807f, 44], [.32, .883, .164, -.076, .717]),
  fingers: life([6, -7, 11, -5, 2], [1, 8, 9, -12, -20, -6], [4, 3, 1.8, 37, 2, -2],
    [4, -7, 2, -5, 3], [8, -15, -1, 1, 1], [0xe1ddd9, 0x966a70, 38], [.38, .957, .139, .037, .71]),
  climber: life([11, -9, 16, -9, -5], [7, 7, 7, -10, -16, -11], [6, 3, -1.1, 46, 3, 1],
    [16, -9, 5, -3, -2], [21, -15, 3, -2, -2], [0xe2e2dc, 0xb3848d, 28], [.44, 1.293, .169, .013, .72]),
  sentinel: life([12, -6, 17, -6, 4], [8, 6, 1, -4, -16, -12], [5, 2, 1.8, 39, -4, 2],
    [29, -6, 6, -4, 3], [17, -4, 3, -3, 4], [0xd9d9ce, 0xb27676, 47], [.309, 1.01, .159, -.086, .729]),
  groper: life([8, -11, 21, -9, -4], [6, 2, 7, -11, -17, -9], [7, 4, .8, 44, 4, -2],
    [7, -10, 2, -6, -3], [5, -5, 1, -3, 1], [0xe9e3dc, 0xb77875, 27], [.41, 1.099, .14, -.094, .7]),
} satisfies Record<Sitter, Pick<Portrait, 'study' | 'motion'>>
