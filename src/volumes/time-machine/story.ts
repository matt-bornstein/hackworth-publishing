import { lineAt, type Chapter, type VolumeVisit } from '../contract'

type Setting = VolumeVisit<'time-machine'>

export const chapters: Chapter[] = [
  { number:'I', title:'Introduction' },
  { number:'II', title:'The Machine' },
  { number:'III', title:'The Time Traveller Returns' },
  { number:'IV', title:'Time Travelling' },
  { number:'V', title:'In the Golden Age' },
  { number:'VI', title:'The Sunset of Mankind' },
  { number:'VII', title:'A Sudden Shock' },
  { number:'VIII', title:'Explanation' },
  { number:'IX', title:'The Morlocks' },
  { number:'X', title:'When Night Came' },
  { number:'XI', title:'The Palace of Green Porcelain' },
  { number:'XII', title:'In the Darkness' },
  { number:'XIII', title:'The Trap of the White Sphinx' },
  { number:'XIV', title:'The Further Vision' },
  { number:'XV', title:'The Time Traveller’s Return' },
  { number:'XVI', title:'After the Story' },
  { number:'·', title:'Epilogue' },
]

export const paragraphCounts = [52,26,23,14,13,19,15,26,13,15,14,17,14,12,5,27,1]

// Location stock; light and each performance belong to the individual visit.
const venues = {
  smoking:    ['village','hall','desk'],
  passage:    ['village','hall','trunk'],
  laboratory: ['village','hall','ebony'],
  drawing:    ['village','hall','desk'],
  dining:     ['village','hall','desk'],
  gate:       ['village','street','trunk'],
  study:      ['village','hall','desk'],
  society:    ['city','street','desk'],
  railway:    ['city','engine','crate'],
  flight:     ['fields','wind','lattice'],
  lawn:       ['fields','garden','stone'],
  portal:     ['fields','garden','stone'],
  hall:       ['forest','hall','stone'],
  cushions:   ['forest','hall','lattice'],
  ridge:      ['fields','wind','stone'],
  orchard:    ['fields','garden','stone'],
  ruins:      ['fields','wind','stone'],
  arbour:     ['forest','garden','stone'],
  well:       ['fields','wind','stone'],
  river:      ['fields','garden','stone'],
  down:       ['forest','wind','stone'],
  shaft:      ['cave','depths','crate'],
  tunnel:     ['cave','depths','crate'],
  pumps:      ['cave','engine','crate'],
  overlook:   ['forest','wind','stone'],
  wood:       ['forest','garden','stone'],
  heath:      ['forest','wind','stone'],
  palace:     ['coast','wind','lattice'],
  fossils:    ['coast','hall','lattice'],
  machinery:  ['coast','hall','ebony'],
  archive:    ['coast','hall','ebony'],
  chemistry:  ['coast','hall','lattice'],
  antiquities:['coast','hall','stone'],
  court:      ['coast','garden','stone'],
  vault:      ['cave','depths','ebony'],
  strand:     ['custom','sea','lattice'],
  shoal:      ['custom','space','lattice'],
} as const satisfies Record<string, readonly [Setting['horizon'],Setting['ambience'],Setting['stand']]>

type Venue = keyof typeof venues
type Scene = readonly [paragraph:number, beat:string, venue:Venue, light:Setting['light'], title:string, turn?:number]

// Gutenberg 35 paragraph numbers, not line numbers in the wrapped HTML.
// A turn moves the guide and can change blocking without a set change.
const scenes = [
  [
    [1,'cube','smoking','night','A Thursday at Richmond',7],
    [12,'portrait','smoking','night','Slices of a life',18],
    [19,'balloon','smoking','night','The limits of gravity',27],
    [34,'interest','smoking','night','A most convenient theory',43],
    [50,'slippers','passage','night','Down the long passage',52],
  ],
  [
    [1,'demonstration','smoking','night','The octagonal table',4],
    [6,'vanish','smoking','night','A borrowed forefinger',8],
    [9,'absence','smoking','night','The empty space',19],
    [22,'quartz','laboratory','night','Beyond the draughty corridor',24],
  ],
  [
    [1,'linnaean','society','morning','Friday at the Linnæan'],
    [2,'note','drawing','dusk','Half past seven',4],
    [6,'door','dining','night','The missing host',8],
    [10,'headlines','dining','night','A story for the press',12],
    [13,'mutton','dining','night','The price of a story',18],
    [20,'silence','smoking','night','No interruptions',22],
  ],
  [
    [1,'start','laboratory','morning','Ten to half past three',2],
    [3,'sunbow','flight','blue','The sky in motion',4],
    [5,'centuries','flight','sun','Architecture of mist',6],
    [7,'hail','lawn','rain','Hail on the lawn',9],
    [11,'greeting','lawn','sun','A figure in purple',13],
  ],
  [
    [1,'hands','lawn','sun','Are you real?',3],
    [4,'thunder','lawn','sun','A visitor from the sun',6],
    [7,'wreath','portal','sun','The fretted arch',8],
    [9,'fruit','hall','sun','A table of malachite',11],
    [12,'nouns','hall','sun','A lesson in nouns',13],
  ],
  [
    [1,'ascent','ruins','dusk','The year 802,701',3],
    [4,'terrace','orchard','dusk','A world without cottages',6],
    [8,'griffins','ridge','dusk','The yellow metal seat',9],
    [11,'eden','orchard','dusk','The harvest of security',13],
    [15,'theory','ridge','blue','The first theory',19],
  ],
  [
    [1,'moonrise','ridge','night','The lawn by moonlight',3],
    [4,'stolen','lawn','night','The missing machine',5],
    [7,'search','cushions','night','Beyond the brown curtains',8],
    [9,'sparrows','lawn','morning','Two sparrows',10],
    [11,'tracks','lawn','morning','The groove in the turf',12],
    [13,'bronze','lawn','sun','An answer in bronze',14],
    [15,'avoidance','hall','sun','Two words at a time'],
  ],
  [
    [1,'draft','well','sun','A well without water',2],
    [3,'sandals','hall','sun','The unaccountable sandals',5],
    [7,'rescue','river','morning','A cry in the shallows'],
    [8,'friend','arbour','sun','Her name is Weena',9],
    [10,'dread','cushions','night','In fear of the dark',11],
    [12,'ghosts','ruins','blue','Before the rescue',13],
    [14,'eyes','ruins','sun','In the ruined gallery',15],
    [17,'spider','well','sun','A face below the rim',18],
    [19,'taboo','well','sun','A question in bad taste',20],
    [21,'division','ruins','sun','Two heirs to the ages',22],
    [23,'rail','railway','dusk','A memory of London',24],
    [25,'tears','arbour','dusk','A light for Weena',26],
  ],
  [
    [1,'delay','cushions','night','The moon’s last quarter',2],
    [3,'banstead','down','dusk','A gleam towards Banstead'],
    [4,'farewell','well','morning','At the parapet'],
    [5,'descent','shaft','blue','The disc of blue',6],
    [7,'touch','tunnel','night','A hand in the dark'],
    [8,'machinery','pumps','night','The engine cavern',9],
    [10,'four','pumps','night','Four matches left',11],
    [12,'escape','shaft','night','The last handhold'],
    [13,'surface','well','sun','Into the sunlight'],
  ],
  [
    [1,'waning','river','blue','The dark nights',2],
    [4,'pockets','down','dusk','Pockets full of flowers',5],
    [6,'pause','smoking','night','An interruption'],
    [7,'ford','river','blue','Towards Wimbledon',8],
    [9,'stars','overlook','night','The watch on the hill',11],
    [12,'dawn','wood','morning','Breakfast in the wood',13],
    [14,'resolve','down','sun','A companion for the voyage',15],
  ],
  [
    [1,'script','palace','sun','The unknown inscription',2],
    [3,'bones','fossils','sun','A latter-day Kensington',4],
    [6,'patter','machinery','blue','The descending gallery',7],
    [9,'papers','archive','blue','Seventeen papers on optics'],
    [10,'dance','chemistry','sun','The Land of the Leal',11],
    [12,'name','antiquities','dusk','The steatite nose',13],
    [14,'court','court','dusk','Three fruit trees'],
  ],
  [
    [1,'brush','overlook','blue','The edge of the wood',2],
    [3,'kindling','wood','night','A novelty to Weena',4],
    [5,'pursuit','wood','night','A pattering behind',6],
    [7,'lost','wood','night','No sense of direction',8],
    [9,'embers','wood','night','The dying fire',10],
    [11,'flight','wood','night','Through black pillars'],
    [12,'hawthorn','heath','night','The island of light',14],
    [15,'ashes','heath','morning','No trace of Weena',17],
  ],
  [
    [1,'reprise','ridge','morning','The same seat',4],
    [5,'sleep','ridge','dusk','A day of sleep',6],
    [7,'invitation','lawn','dusk','The open doors',9],
    [10,'shut','vault','blue','Inside the pedestal',11],
    [12,'studs','vault','night','A last adjustment',14],
  ],
  [
    [1,'wrongWay','strand','blue','Into futurity',2],
    [3,'redSea','strand','blue','A motionless sun',4],
    [5,'antennae','strand','blue','The moving rocks',6],
    [7,'hundred','strand','blue','A century on the beach'],
    [8,'snow','shoal','blue','Thirty million years',9],
    [10,'eclipse','shoal','blue','The edge of the eclipse',11],
    [12,'last','shoal','blue','Something on the shoal'],
  ],
  [
    [1,'reverse','flight','morning','Back through the ages'],
    [2,'watchett','laboratory','morning','Mrs. Watchett in reverse'],
    [3,'displaced','laboratory','dusk','The north-west corner',4],
    [5,'limp','passage','night','The smell of dinner'],
  ],
  [
    [1,'doubt','smoking','night','An incredible return',3],
    [8,'specimens','smoking','night','The order of the flowers',12],
    [16,'evidence','laboratory','night','Moss on the ivory',17],
    [18,'cab','gate','night','Good-night at the door'],
    [19,'lever','laboratory','morning','A visitor next morning'],
    [20,'promise','smoking','morning','Only half an hour',22],
    [23,'gone','laboratory','sun','A gust and a click',24],
    [27,'waiting','study','dusk','Three years of waiting'],
  ],
  [
    [1,'mallow','study','morning','Two strange white flowers'],
  ],
] as const satisfies readonly (readonly Scene[])[]

export type Beat = typeof scenes[number][number][1]
export type Visit = Setting & { venue:Venue; beat:Beat }

export const settings: Visit[][] = scenes.map((cuts, index) => {
  const chapter = index + 1
  return cuts.map(([para,beat,venue,light,title,turn]):Visit => {
    const [horizon,ambience,stand] = venues[venue]
    return {
      id:`time-machine-${chapter}-${para}`, volume:'time-machine', venue, beat,
      line:lineAt(chapter,para), title, light, horizon, ambience, stand,
      ...(turn ? { turn:lineAt(chapter,turn) } : {}),
    }
  })
})
