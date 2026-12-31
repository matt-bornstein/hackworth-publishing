import { lineAt, type Chapter, type VolumeVisit } from '../contract'

// Potter's text runs straight through the page turns, without chapter breaks.
export const chapters: Chapter[] = [{ number: '·', title: 'The Tale of Peter Rabbit' }]
export const paragraphCounts = [36]

type Page = VolumeVisit<'peter-rabbit'>
type Venue = 'fir' | 'village' | 'lane' | 'garden' | 'shed' | 'warren'
type Cut = [start: number, title: string, venue: Venue, light: Page['light'], stand: Page['stand'], turn?: number]

const cuts = {
  family:     [1, 'Four little Rabbits',          'fir',     'morning', 'trunk', 3],
  warning:    [4, 'A button and a warning',       'fir',     'morning', 'desk', 5],
  baker:      [6, 'Five currant buns',            'village', 'morning', 'crate'],
  berries:    [7, 'Down the lane',                'lane',    'morning', 'lattice'],
  gate:       [8, 'Under the gate',               'garden',  'morning', 'stone'],
  feast:      [9, 'Lettuces, beans and radishes', 'garden',  'morning', 'crate', 10],
  rake:       [11, 'Stop thief!',                 'garden',  'sun',     'desk', 12],
  shoes:      [13, 'Among the cabbages',          'garden',  'sun',     'trunk', 14],
  net:        [15, 'The gooseberry net',          'garden',  'sun',     'lattice', 16],
  can:        [18, 'A very wet hiding-place',     'shed',    'sun',     'crate', 20],
  rest:       [22, 'Lippity—lippity',             'garden',  'sun',     'stone', 23],
  door:       [24, 'The mouse with a pea',        'garden',  'sun',     'desk', 25],
  pond:       [26, 'Only the tip of her tail',    'garden',  'sun',     'stone'],
  hoe:        [27, 'Scr-r-ritch, scratch',        'garden',  'sun',     'crate'],
  dash:       [28, 'The black-currant walk',      'garden',  'sun',     'lattice', 29],
  scarecrow:  [30, 'For the blackbirds',          'garden',  'dusk',    'trunk'],
  home:       [31, 'Back to the big fir-tree',    'fir',     'dusk',    'stone'],
  sand:       [32, 'The soft sand',               'warren',  'dusk',    'crate'],
  tea:        [33, 'One table-spoonful',          'warren',  'blue',    'desk', 34],
  supper:     [36, 'Blackberries for supper',     'warren',  'blue',    'trunk'],
} satisfies Record<string, Cut>

export type Beat = keyof typeof cuts
export type Visit = Page & { beat: Beat; venue: Venue; start: number; end: number }
const order = Object.keys(cuts) as Beat[]
export const settings: Visit[][] = [order.map((beat, i): Visit => {
  const [start, title, venue, light, stand, turn] = cuts[beat]
  const end = cuts[order[i + 1]]?.[0] ?? paragraphCounts[0] + 1
  return {
    volume: 'peter-rabbit', id: `peter-rabbit-1-${start}`, line: lineAt(1, start),
    turn: turn && lineAt(1, turn), title, beat, venue, start, end, light, stand,
    horizon: venue === 'village' ? 'village' : venue === 'garden' || venue === 'shed' ? 'fields' : 'forest',
    ambience: venue === 'warren' || venue === 'shed' ? 'hall' : venue === 'fir' ? 'wind' : 'garden',
  }
})]
