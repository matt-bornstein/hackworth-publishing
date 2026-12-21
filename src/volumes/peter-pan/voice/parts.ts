// Projection, pursing, spread, tendency to anticipate a change of shape.
// A chorus shares the printed beats, not a single set of facial muscles.
export const inflection = {
  peter:    [1.03, 1,    1.08,  .14],
  wendy:    [.99,  1.04, 1.02,  .04],
  john:     [.95,  .97,  1.07,  .08],
  michael:  [1.09, 1.09, .93,  -.13],
  mary:     [.93,  1,    1,    -.05],
  george:   [1.06, .98,  .94,  -.08],
  liza:     [.95,  .93,  1.12,  .16],
  jane:     [1.04, 1.06, 1.05,  .13],
  tink:     [1.08, .94,  1.15,  .22],
  star:     [1.14, 1,    1,     .2],
  never:    [1.19, 0,    0,    -.02], // the bird has a hinged bill
  tootles:  [.9,   1.02, .9,   -.18],
  nibs:     [1.03, .97,  1.12,  .19],
  curly:    [1.06, 1.11, .96,  -.06],
  slightly: [.91,  .92,  1.2,   .21],
  twin1:    [.99,  1.05, 1,     .11],
  twin2:    [1.02, 1,    1.05, -.08],
  lily:     [1.01, 1,    .96,   .04],
  panther:  [.96,  1.04, .9,   -.07],
  guard:    [1,    .94,  .98,  -.03],
  guard2:   [.92,  .97,  1.04,  .1],
  guard3:   [1.03, 1.07, 1,     .03],
  guard4:   [.98,  1,    1.08, -.11],
  hook:     [.94,  1.09, .87,  -.14],
  smee:     [.98,  .98,  1.09, -.09],
  starkey:  [.96,  .97,  1.1,   .01],
  bill:     [1.09, .91,  .97,   .12],
  giant:    [1.12, .94,  1,    -.11],
  cecco:    [1.04, 1.05, 1.02,  .07],
  mullins:  [1.02, .94,  1.14,  .15],
  noodler:  [.92,  .99,  1.07,  .1],
  cookson:  [1,    1.04, .97,  -.03],
  teynte:   [.97,  1.02, .94,   .05],
  alf:      [.93,  .96,  .99,  -.12],
  scourie:  [1.09, .98,  1.03,  .02],
  turley:   [1.03, 1.08, .91,   .07],
  foggerty: [1.01, .95,  1.13, -.02],
  skylights:[.95,  1.07, .93,  -.17],
  sailor:   [.91,  1.06, 1.02, -.01],
  sailor2:  [1.03, 1,    1.05,  .09],
} as const

// Delivery acts on the vowels, not on the whole face. Even someone
// shouting or grinning has to get the two lips together for "Peter".
//                         opening, corners, rounding, vowel length
export const delivery = {
  plain:                    [1,     0,     1,     1],
  warm:                     [.92,   .07,   1,     1.16],
  hush:                     [.6,   -.01,   .82,   .89],
  wonder:                   [1.1,   .05,   1.13,  1.29],
  ask:                      [.98,   .017,  1,     1.04],
  worry:                    [.89,  -.063,  .92,   .9],
  snap:                     [1.08,  .025,  .86,   .72],
  gasp:                     [1.23, -.045,  1.06,  1.19],
  grief:                    [.85,  -.145,  .94,   1.24],
  proud:                    [1.08,  .072,  1.04,  1.1],
  mock:                     [1.01,  .13,   .91,   1.16],
  command:                  [1.13,  .006,  1.03,  .88],
  plead:                    [1.03, -.079,  1.06,  1.13],
  dry:                      [.8,    .038,  .91,   .89],
  fury:                     [1.27, -.098,  .9,    .82],
  cry:                      [1.26, -.019,  1.07,  1.26],
  glee:                     [1.15,  .142,  .96,   1.09],
  song:                     [1.16,  .061,  1.05,  1.75],
  weary:                    [.73,  -.033,  .97,   1.31],
  grim:                     [.85,  -.065,  .85,   .86],
  tale:                     [.97,   .024,  1.06,  1.2],
  coax:                     [.88,   .091,  1.06,  1.22],
} as const

type Tone = keyof typeof delivery
export type Speaker = keyof typeof inflection
export interface Part {
  who: Speaker[]
  tone: Tone
  mimic?: Speaker
  stress?: string[]
  unquoted?: string
  interruptAt?: string
}

// One entry per pair of double quotes, in reading order. Explicitly
// decline a quote with `silent`; never carry a speaker over narration.
export type Chapter = Record<number, (Part | null)[]>
export const silent = null
export const stress = (part: Part, ...words: string[]): Part => ({...part, stress:words})
export const unquoted = (words: string, part: Part): Part => ({...part, unquoted:words})
export const mimic = (who: Speaker, part: Part): Part => ({...part, who:[who], mimic:part.who[0]})

export function voices(...who: Speaker[]) {
  return Object.fromEntries(Object.keys(delivery).map(tone => [tone, {who, tone}])) as Record<Tone, Part>
}

export const mary = voices('mary'), george = voices('george'), liza = voices('liza')
export const wendy = voices('wendy'), john = voices('john'), michael = voices('michael')
export const brothers = voices('john', 'michael'), children = voices('wendy', 'john', 'michael')
export const peter = voices('peter'), tink = voices('tink'), star = voices('star')

export const tootles = voices('tootles'), nibs = voices('nibs'), slightly = voices('slightly'), curly = voices('curly')
export const twin1 = voices('twin1'), twin2 = voices('twin2'), twins = voices('twin1', 'twin2')
export const lostNames = ['tootles', 'nibs', 'slightly', 'curly', 'twin1', 'twin2'] as const
export const lost = voices(...lostNames), boys = voices(...lostNames, 'john', 'michael')
export const allBoys = voices(...lostNames, 'john', 'michael', 'peter')
export const hook = voices('hook'), smee = voices('smee'), starkey = voices('starkey')

// Teynte is down in the forecastle during the shipboard songs. The
// four last men in the procession fall in XII; Skylights is lost earlier.
export const onDeck = ['cecco', 'giant', 'bill', 'cookson', 'starkey', 'smee', 'noodler', 'mullins', 'sailor', 'sailor2'] as const
export const crewNames = [...onDeck, 'teynte', 'alf', 'scourie', 'turley', 'foggerty'] as const
export const crew = voices(...crewNames)
