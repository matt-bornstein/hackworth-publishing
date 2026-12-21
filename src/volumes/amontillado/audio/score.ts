import { at } from '../phrasing'

// La maschera alla riva · original corrente in D minor, 3/4, A = 415.
// Six quavers to a measure; 0 continues the preceding bow, -1 is a rest.
// Two violins and bowed bass. Each strain repeats with divisions; the
// quayside reed doubles the answer, the hand drum marks the hemiolas.
type Part = [number, number, number, number, number, number]
const parts: [Part, Part, Part][] = [
  [[74,0,69,74,77,76],  [65,0,65,0,62,0],  [50,0,53,0,50,0]],
  [[74,0,70,67,73,0],   [70,69,67,70,64,67],[43,0,46,0,45,0]],
  [[74,76,77,0,81,77],  [65,0,69,0,72,0],  [50,0,48,0,53,0]],
  [[76,0,79,76,72,70],  [67,65,64,67,64,0],[48,0,0,0,52,0]],
  [[69,72,77,81,79,77], [65,0,69,0,70,0],  [53,0,53,52,50,0]],
  [[76,0,74,72,74,0],   [67,0,65,64,65,0], [48,0,0,0,46,0]],
  [[74,0,76,0,77,76],   [65,0,67,0,70,0],  [46,0,48,0,0,0]],
  [[77,0,0,0,-1,72],    [69,0,0,0,-1,65],  [53,0,48,0,53,0]],

  [[81,79,77,76,74,0],  [72,0,69,0,65,0],  [53,0,57,0,50,0]],
  [[79,77,76,74,72,0],  [70,0,67,0,64,0],  [55,0,55,53,52,0]],
  [[77,76,74,72,70,69], [62,0,65,0,67,0],  [46,0,46,48,43,0]],
  [[68,69,73,76,69,0],  [64,0,61,0,64,67], [45,0,45,0,49,0]],
  [[77,76,74,69,70,74], [65,0,69,0,67,0],  [50,0,53,0,55,0]],
  [[79,0,77,76,74,0],   [70,0,69,67,65,0], [46,0,0,0,45,0]],
  [[74,0,73,0,74,73],   [65,0,64,0,67,0],  [45,0,0,0,45,0]],
  [[74,0,0,0,-1,69],    [65,0,0,0,-1,64],  [50,0,45,0,38,0]],
]
export const quaver = .5 / 1.82, measure = 6 * quaver, trill = .078
export const strains = [
  { start: 4, fade: at(7,'Amontillado'), end: at(7,'losing'), first: 0, count: 32, level: .92 },
  { start: at(13,'Luchesi'), fade: 17, end: at(18,'vaults'), first: 16, count: 8, level: .56 },
  { start: at(22,'merely'), fade: at(23,'Putting'), end: at(23,'palazzo'), first: 24, count: 8, level: .74 },
]

// Both performers and synthesis read these same attacks, before the audio
// renderer adds the small timing and tuning differences of individual takes.
export type Note = { i: number; pitch: number; beats: number; accent: number; neighbour?: number }
export const bars = Array.from({ length: 32 }, (_, index) => {
  const bar = index % 8, repeat = index % 16 >= 8
  const lines = parts[(index >= 16 ? 8 : 0) + bar]
  const strong = (i: number) => bar === 5 ? i === 0 || i === 4 : bar === 6 ? i === 2 : i === 0
  const voices = Array.from({ length: 4 }, (_, player) => {
    const notes: Note[] = []
    if (player === 3 && !repeat && bar < 4) return notes
    const part = lines[player === 3 ? 1 : player]
    const length = player === 3 && bar % 4 === 3 ? 3 : 6 // the piper draws breath
    for (let i = 0; i < length; i++) {
      const pitch = part[i]
      if (pitch <= 0 || (i === 5 && index === 31)) continue
      let beats = 1
      while (i + beats < length && part[i + beats] === 0) beats++
      const ornament = player === 0 && repeat && beats > 1 && (bar === 6 || i === 0)
      const neighbour = ornament ? pitch + ([1, 4, 9].includes(pitch % 12) ? 1 : 2) : undefined
      notes.push({ i, pitch, beats, neighbour, accent: strong(i) ? 1.11 : i % 2 ? .76 : .92 })
    }
    return notes
  })
  const drum: { i: number; accent: number }[] = []
  for (const i of [0, 2, 4]) {
    if (strong(i) || (i === 4 && bar < 5)) drum.push({ i, accent: strong(i) ? .29 : .13 })
  }
  if (bar % 2 && bar < 5) drum.push({ i: 5, accent: .087 })
  return { voices, drum }
})
