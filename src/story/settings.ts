import type { BoundVisit } from '../volumes/edition'

export type Light = 'sun' | 'morning' | 'dusk' | 'blue' | 'night' | 'rain'

// Use the opening line of each paragraph in the source transcription as a
// stable cue. This keeps the stage directions independent of the audio cut.
function set<Id extends string>(line: number, id: Id, title: string, light: Light) {
  return { line, id, title, light }
}

export const settings = [
  [
    set(65, 'west', 'West Egg', 'dusk'),
    set(137, 'cottage', 'Nick’s cottage', 'sun'),
    set(230, 'east', 'The Buchanan estate', 'dusk'),
    set(276, 'parlor', 'The drawing room', 'dusk'),
    set(412, 'supper', 'Dinner on the porch', 'dusk'),
    set(594, 'veranda', 'The front veranda', 'blue'),
    set(650, 'crimson', 'The crimson room', 'night'),
    set(754, 'light', 'The green light', 'night'),
  ],
  [
    set(782, 'ashes', 'The valley of ashes', 'rain'),
    set(835, 'garage', 'Wilson’s garage', 'sun'),
    set(903, 'taxi', 'The taxi on Fifth Avenue', 'sun'),
    set(985, 'apartment', 'The 158th Street apartment', 'dusk'),
    set(1302, 'lift', 'The elevator', 'night'),
    set(1316, 'mckee', 'Mr. McKee’s room', 'night'),
    set(1322, 'penn', 'Pennsylvania Station', 'blue'),
  ],
  [
    set(1329, 'party', 'Gatsby’s garden', 'blue'),
    set(1532, 'library', 'The Gothic library', 'night'),
    set(1589, 'meeting', 'The garden dance floor', 'night'),
    set(1752, 'singing', 'The great hall', 'night'),
    set(1847, 'ditch', 'The motor drive', 'night'),
    set(1946, 'bonds', 'The bond office', 'morning'),
    set(1962, 'club', 'The Yale Club', 'blue'),
    set(1970, 'avenue', 'Fifth Avenue', 'night'),
    set(1992, 'driving', 'A drive with Jordan', 'sun'),
  ],
  [
    set(2059, 'guests', 'A Sunday in West Egg', 'sun'),
    set(2139, 'rolls', 'The cream-colored car', 'morning'),
    set(2176, 'ride', 'The road to Manhattan', 'sun'),
    set(2319, 'bridge', 'Queensboro Bridge', 'sun'),
    set(2343, 'cellar', 'The 42nd Street cellar', 'sun'),
    set(2557, 'plazaTea', 'The Plaza tea garden', 'sun'),
    set(2562, 'roadster', 'Louisville, 1917', 'morning'),
    set(2615, 'bridal', 'The bridal suite', 'blue'),
    set(2645, 'coast', 'Santa Barbara', 'dusk'),
    set(2680, 'park', 'Central Park', 'blue'),
  ],
  [
    set(2764, 'invitation', 'A flood of light', 'night'),
    set(2865, 'preparations', 'Nick’s cottage in the rain', 'rain'),
    set(2919, 'arrival', 'The lilac trees', 'rain'),
    set(2945, 'tea', 'Tea at Nick’s', 'rain'),
    set(3017, 'kitchen', 'The kitchen', 'rain'),
    set(3041, 'garden', 'Under the trees', 'rain'),
    set(3067, 'reunion', 'Sunlight in the parlor', 'sun'),
    set(3135, 'tour', 'The gates of the mansion', 'sun'),
    set(3144, 'gallery', 'The state rooms', 'sun'),
    set(3168, 'shirts', 'Gatsby’s bedroom', 'rain'),
    set(3287, 'piano', 'The music room', 'blue'),
  ],
  [
    set(3337, 'reporter', 'Gatsby’s front door', 'morning'),
    set(3360, 'cody', 'Lake Superior', 'dusk'),
    set(3465, 'riders', 'The Sloanes’ visit', 'sun'),
    set(3564, 'steps', 'The front steps', 'dusk'),
    set(3588, 'dance', 'A second party', 'blue'),
    set(3721, 'departure', 'Waiting for the car', 'night'),
    set(3789, 'past', 'The deserted garden', 'night'),
    set(3843, 'kiss', 'An autumn night in Louisville', 'blue'),
  ],
  [
    set(3874, 'silent', 'The darkened mansion', 'night'),
    set(3930, 'train', 'The Long Island train', 'sun'),
    set(3953, 'salon', 'The Buchanan salon', 'sun'),
    set(4082, 'sound', 'The shaded veranda', 'sun'),
    set(4099, 'lunch', 'The dining room', 'sun'),
    set(4158, 'cars', 'Two cars in the drive', 'sun'),
    set(4230, 'pursuit', 'The motor road', 'sun'),
    set(4282, 'fuel', 'Wilson’s filling station', 'sun'),
    set(4372, 'astoria', 'The girders of Astoria', 'sun'),
    set(4407, 'plaza', 'The Plaza Hotel suite', 'sun'),
    set(4816, 'homeward', 'The return journey', 'dusk'),
    set(4833, 'upstairs', 'Above the garage', 'dusk'),
    set(4868, 'accident', 'The ash road at dusk', 'blue'),
    set(4889, 'crowd', 'Outside Wilson’s garage', 'night'),
    set(5052, 'vigil', 'The Buchanan lawn', 'night'),
    set(5183, 'eastKitchen', 'The kitchen table', 'night'),
    set(5194, 'watch', 'Among the dark trees', 'night'),
  ],
  [
    set(5215, 'sleepless', 'The sleepless house', 'night'),
    set(5256, 'fay', 'Daisy Fay’s house', 'dusk'),
    set(5319, 'parting', 'Their last afternoon', 'dusk'),
    set(5369, 'dawn', 'Dawn at the mansion', 'morning'),
    set(5394, 'louisville', 'The train from Louisville', 'dusk'),
    set(5420, 'goodbye', 'The last goodbye', 'morning'),
    set(5478, 'phone', 'The New York office', 'sun'),
    set(5526, 'wilson', 'The vigil at the garage', 'blue'),
    set(5699, 'walk', 'Port Roosevelt', 'morning'),
    set(5716, 'pool', 'The marble pool', 'sun'),
  ],
  [
    set(5766, 'reporters', 'The mansion grounds', 'rain'),
    set(5800, 'calls', 'The unanswered telephone', 'blue'),
    set(5899, 'father', 'Henry Gatz arrives', 'dusk'),
    set(6017, 'office', 'Wolfshiem’s office', 'rain'),
    set(6116, 'schedule', 'The boyhood journal', 'rain'),
    set(6198, 'cemetery', 'The cemetery', 'rain'),
    set(6236, 'winter', 'The train west', 'night'),
    set(6287, 'jordan', 'Jordan’s apartment', 'dusk'),
    set(6329, 'october', 'Fifth Avenue in October', 'dusk'),
    set(6382, 'empty', 'The empty mansion', 'night'),
    set(6405, 'beach', 'The last night on the Sound', 'night'),
  ],
]

export type GatsbySetting = (typeof settings)[number][number]
export type Setting = GatsbySetting | BoundVisit
