// "Home, Sweet Home" — Henry R. Bishop, Clari, or the Maid of Milan
// (1823). Instrumental variations on the public-domain air, transposed
// to C for the white keys of the day-nursery upright. The pickup to
// “Mid pleasures and palaces” is part of the tune, not a repeated bass.
// Quavers from the pickup; a zero lets the last key ring.
const melody = [
  [67,0,72,0,74,0,76,77],
  [74,0,76,0,72,0,0,72],
  [77,0,76,0,74,0,72,0],
  [74,0,0,0,0,0,0,0],
  [67,0,72,0,74,0,76,77],
  [74,0,76,0,72,0,0,72],
  [77,0,76,0,74,0,71,0],
  [72,0,0,0,0,0,0,0],
]

// Original accompaniment. A quiet answering figure from the left hand
// in the long rests, three rising appeals, a minor-coloured return, then
// the plain tune again. Re-enter at the answering strain on "playing again".
const replies = [
  [76,0,79,0,0,0,0,76],
  [74,0,79,0,0,0,0,74],
  [72,0,79,0,77,0,76,0],
  [74,0,0,0,0,0,0,0],
  [72,0,69,0,72,0,76,0],
  [74,0,71,0,74,0,77,0],
  [76,0,74,0,72,0,71,0],
  [72,0,0,0,0,0,0,0],
]
const chords = [
  [48,55,64,60], [47,55,62,60], [41,53,60,57], [43,55,59,62],
  [48,55,64,60], [45,52,60,57], [41,53,55,59], [48,55,64,60],
  [48,55,60,64], [47,55,59,62], [45,52,60,64], [43,50,59,65],
  [41,53,57,60], [43,50,59,62], [43,55,59,65], [48,55,60,64],
]

const pulse = 30 / 76
export const homeBar = pulse * 8

type Stroke = { at: number; key: number; touch: number; length: number }

// Pure score shared with the hands in return/piano.ts. Looking at the
// keyboard in silent mode should not load the synthesizer.
export function homeNotes(index: number, reprise: boolean) {
  const bar = (index + (reprise ? 8 : 0)) % 16
  const notes = bar < 8 ? melody[bar] : replies[bar - 8]
  const soft = (index % 32 >= 16) !== reprise
  const right: Stroke[] = [], left: Stroke[] = []
  for (const [i,key] of notes.entries()) {
    if (!key) continue
    let length = 1
    while (notes[i+length] === 0) length++
    const weight = i === 2 ? 1.14 : i % 2 ? .78 : .99
    right.push({ at:pulse*i, key, touch:weight * (soft ? .81 : 1), length:length*pulse+.24 })
  }
  for (const [i,key] of chords[bar].entries()) {
    if (index === 0 && i === 0) continue
    const roll = soft && i === 3 ? .47 : 0
    left.push({ at:pulse*(2*i+roll)+.022, key, touch:i === 0 ? .54 : .38, length:i === 0 ? 1.82 : .98 })
  }
  return { left, right }
}
