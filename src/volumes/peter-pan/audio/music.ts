import { pitch, Print, steel, timber } from './ear'
import { sing } from './voices'

// Original tunes. One row is one bar. Positive MIDI numbers attack, 0
// holds, -1 leaves a breath. The jump of a fifth and the little descending
// turn belong to Peter. The family puts the same notes in three time.
const family = [
  [62,0,69,0,66,64], [62,0,59,0,57,0],
  [64,0,69,0,67,66], [64,0,61,0,57,-1],
  [62,0,69,0,71,73], [74,0,71,0,69,66],
  [67,66,64,0,61,0], [62,0,0,0,-1,-1],
]
const pipes = [
  [74,0,81,78,76,0], [74,73,71,69,0,-1],
  [74,0,81,78,81,83], [85,81,76,78,0,-1],
  [81,78,76,74,0,71], [73,0,76,79,78,76],
  [74,81,78,76,0,73], [74,0,0,-1,69,73],
]
const whistle = [
  [79,83,81,79,76,0], [74,0,76,79,0,-1],
  [83,81,79,83,81,79], [81,0,86,79,0,-1],
]
// The ballads have the same common metre. The men close ranks on the
// long note at the end of each line. Hook hums the tune alone in XIV.
const plank = [
  [50,50,57,0,57,55,53,0], [52,50,48,50,0,0,-1,48],
  [50,53,55,0,53,52,50,48], [45,0,0,0,-1,45,48,49],
  [50,50,57,0,57,60,58,57], [55,0,53,52,0,0,-1,52],
  [50,53,57,0,55,53,52,49], [50,0,0,0,0,-1,-1,-1],
]
// Wendy calls through the soft bonnet of sleep; the boys answer down a
// third. Reharmonise the last two lines for the children and the roses.
const house = [
  [69,71,73,74,0,78,76,74], [73,0,69,0,71,73,74,-1],
  [71,73,74,76,0,79,78,76], [74,0,71,69,0,0,-1,-1],
  [69,71,73,74,0,78,76,74], [73,0,69,0,71,73,76,-1],
  [78,76,74,71,0,74,73,71], [69,0,73,74,0,0,-1,-1],
]
const shadows = [
  [74,0,81,77,76,75], [74,0,69,70,0,73],
  [74,76,77,81,0,82], [79,77,76,73,0,-1],
  [74,0,69,74,77,79], [81,0,77,74,73,70],
  [69,70,73,74,0,76], [74,0,0,-1,69,73],
]
// Little overlapping calls in D Dorian. At the turn of the moon the
// reply comes up underneath the exposed sixth and pulls it out of tune.
const lagoon = [
  [74,0,0,76,0,77,0,0], [81,0,0,0,0,79,77,0],
  [76,0,0,71,0,0,72,0], [69,0,0,0,0,0,-1,-1],
  [69,0,72,74,0,0,76,0], [77,0,0,81,0,0,83,0],
  [81,0,0,79,0,77,76,0], [74,0,0,0,0,-1,-1,-1],
]
type Tune = [quaver: number, bars: number[][]]
const tunes = {
  lullaby: [.422, family], dance: [.231, family], musicBox: [.323, family],
  pipes: [.197, pipes], lonely: [.298, pipes], whistle: [.156, whistle],
  shanty: [.173, plank], duet: [.188, plank], hum: [.266, plank], jig: [.141, plank],
  wendy: [.239, house], answer: [.21, house], roses: [.213, house], shadows: [.202, shadows],
  sirens: [.379, lagoon], moon: [.478, lagoon],
} satisfies Record<string, Tune>
export type TuneName = keyof typeof tunes

export function barTime(name: TuneName) {
  const [duration, bars] = tunes[name]
  return duration * bars[0].length
}

function string(t: Print, at: number, p: number, gain: number, key: number) {
  const hz = pitch(key)
  // The little box and the lower plucked strings share the hammer,
  // but not the material of the tooth.
  t.hit(at,p,gain,[[1,1,1],[2.001,.38,.61],[3.013,.21,.48],[4.037,.16,.31]],hz,1.23)
  t.rub(at,p,.28*gain,.036,410,3570)
}

function harmony(t: Print, at: number, p: number, beat: number, key: number, force: number, seconds: number) {
  // A few voices, not parallel perfectly tuned oscillators. The bass
  // sings on the beat; the second singer is always a hair behind.
  sing(t,at,p,force,'crew',seconds,pitch(key-.064))
  sing(t,at+.019,p+.13,force*.69,'crew',seconds,pitch(key+.083))
  if (beat % 2 === 0) sing(t,at+.043,p-.15,force*.58,'hum',seconds,pitch(key-12))
}

export function playMusic(t: Print, name: TuneName, index: number, p: number) {
  const [pulse, bars] = tunes[name], i = (index + (name === 'roses' ? 4 : 0)) % bars.length
  const notes = bars[i]
  for (const [j,key] of notes.entries()) {
    if (key <= 0) continue
    let sustain = 1
    while (notes[j+sustain] === 0) sustain++
    const at = j * pulse + .009 * t.dice(), seconds = sustain * pulse
    const force = (j === 0 ? 1 : j % 2 ? .73 : .92) * (.94 + .12 * t.dice())
    switch (name) {
      case 'musicBox':
        string(t,at,p,force*.9,key+12)
        t.hit(at+.001,p,force*.16,steel,pitch(key+12),.216)
        break
      case 'lullaby':
      case 'dance':
        sing(t,at,p,force,'hum',seconds*1.03,pitch(key))
        if (name === 'dance') string(t,at+.015,p-.19,force*.62,key+12)
        break
      case 'whistle':
      case 'pipes':
      case 'lonely': {
        const echo = name === 'lonely'
        const pan = p + .11 * Math.sin(.57 * (index*6+j))
        const length = seconds * (echo ? .95 : .85)
        if (j === 0 && sustain > 1 && index % 2 === 0) {
          sing(t,at,pan,force*.67,'pipe',.062,pitch(key+2))
          sing(t,at+.057,pan,force,'pipe',length-.057,pitch(key))
        } else sing(t,at,pan,force,'pipe',length,pitch(key))
        break
      }
      case 'shanty':
      case 'jig':
      case 'duet':
        harmony(t,at,p,j,key,force*.78,seconds*.89)
        if (name !== 'duet') sing(t,at+.027,p-.31,force*.47,'crew',seconds*.94,pitch(key+12.14))
        break
      case 'hum':
        sing(t,at,p,force,'hum',seconds*.99,pitch(key))
        break
      case 'wendy':
      case 'answer':
      case 'roses':
      case 'shadows':
        sing(t,at,p,force,'choir',seconds,pitch(key))
        if (name !== 'wendy') {
          const third = name === 'shadows' ? 0 : [69,74,76,79].includes(key) ? 3 : 4
          sing(t,at+.021,-p-.17,force*.71,'choir',seconds*.86,pitch(key-third-.13))
          sing(t,at+.046,p+.28,force*.63,'hum',seconds*.96,pitch(key-11.94))
        }
        break
      case 'sirens':
      case 'moon': {
        const high = name === 'moon'
        const side = i % 2 ? -p : p
        const hz = pitch(key)
        sing(t,at,side,force,'choir',seconds+.08,hz*.951,hz*1.012)
        sing(t,at+.117,-side,force*.59,'choir',seconds+.16,hz*.668,hz*.666)
        if (high) sing(t,at+.43,-side*.57,force*.49,'choir',seconds+.19,hz*1.17,hz*1.27)
        break
      }
    }
  }
  if (name === 'dance' || name === 'lullaby' || name === 'musicBox') {
    const root = [50,47,52,45,50,47,45,50][i]
    string(t,0,p-.27,.57,root)
    string(t,2*pulse,p-.06,.34,root+7)
    if (name === 'dance') string(t,4*pulse,p-.13,.42,root+12)
  }
  if (name === 'jig' || name === 'shadows') {
    for (const j of [0,notes.length/2]) {
      t.hit(j*pulse,-p,.46,timber,99,.198)
      t.rub(j*pulse+.023,-p,.45,.075,263,1824)
    }
  }
}
