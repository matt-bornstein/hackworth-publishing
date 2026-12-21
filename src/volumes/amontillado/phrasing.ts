import paragraphs from './text.json' with { type: 'json' }

const [text] = paragraphs
export const clamp = (n: number, lo = 0, hi = 1) => Math.max(lo, Math.min(n, hi))
export const mix = (a: number, b: number, u: number) => a + (b - a) * u
export const ramp = (p: number, a: number, b: number) => a === b ? Number(p >= a) : clamp((p - a) / (b - a))
export function ease(p: number, a: number, b: number) {
  const u = ramp(p, a, b)
  return u * u * (3 - 2 * u)
}
export const hold = (p: number, a: number, b: number, c: number, d: number) => ease(p, a, b) * (1 - ease(p, c, d))
export const peak = (p: number, a: number, b: number, c: number) => hold(p, a, b, b, c)
export const turn = (a: number, b: number, t: number) => a + Math.atan2(Math.sin(b-a), Math.cos(b-a)) * t

/** Resolve a cue from a word in this edition, in the same UTF-16
 * coordinates as scriptPosition. Keep repeated words distinct. */
export function at(n: number, phrase: string, occurrence = 1) {
  const line = text[n - 1]
  let i = -1
  for (let j = 0; j < occurrence; j++) {
    i = line.indexOf(phrase, i + 1)
    if (i === -1) throw new Error(`Missing cue in paragraph ${n}: ${phrase} (${occurrence})`)
  }
  return n + i / line.length
}

// A continuous measure of the beats spent on a passage, not a second
// playback clock. Very short answers each get a breath. The same backwards
// seek must restore the same wind in the cloak and the same eyelids.
const lengths = text.map(p => Math.max(1.1, p.length / 15.3))
const marks = [0]
for (const n of lengths) marks.push(marks.at(-1)! + n)
export function phase(p: number) {
  const i = Math.floor(p) - 1
  return i >= text.length ? marks[text.length] : marks[i] + lengths[i] * (p - i - 1)
}

// Only the quoted clauses come out of a character's mouth. In particular,
// even when the voice is Montresor's, the narration is not spoken in the room.
const montresor = new Set([5,7,9,11,13,15,17,19,21,28,31,35,37,39,42,45,47,49,52,57,59,61,63,65,67,70,72,74,80,82,84,86,88])
const fortunato = new Set([6,8,10,12,14,16,18,20,22,27,30,32,34,36,41,44,46,48,50,53,56,58,60,62,64,66,71,73,79,81,83])

// Adjacent mouth targets overlap; full closures at labials matter more than
// raw jaw amplitude. Actual word starts, when available, drive p upstream.
type Mouth = [jaw: number, round: number, spread: number]
function shape(c: string): Mouth {
  if (/[bmp]/.test(c)) return [0, .025, 0]
  if (/[fv]/.test(c)) return [.09, .055, .14]
  if (/[ouw]/.test(c)) return [.39, .68, -.11]
  if (/[ae]/.test(c)) return [c === 'a' ? .62 : .4, .06, .115]
  if (/[iy]/.test(c)) return [.19, .04, .17]
  if (/[lr]/.test(c)) return [.29, .21, 0]
  if (/[shjtcz]/.test(c)) return [.12, .095, .07]
  return /[a-z]/.test(c) ? [.18, .07, .01] : [0, 0, 0]
}

const mouths = text.map((line, index) => {
  const n = index + 1
  if (!montresor.has(n) && !fortunato.has(n)) return
  const syllables: Mouth[] = []
  let speaking = false
  for (const c of line.toLowerCase()) {
    if (c === '"') speaking = !speaking
    syllables.push(speaking ? shape(c) : [0,0,0])
  }
  return { speaker: montresor.has(n) ? 'Montresor' : 'Fortunato', syllables }
})

export function articulation(p: number, speaker: string): Mouth {
  const n = Math.floor(p), score = mouths[n-1]
  if (score?.speaker !== speaker) return [0,0,0]
  const { syllables } = score
  const t = (p-n)*syllables.length, i = Math.floor(t)
  const prev = syllables[i-1] ?? [0,0,0], current = syllables[i], next = syllables[i+1] ?? [0,0,0]
  const anticipation = ease(t-i, .11, 1)
  const jaw = mix(current[0], next[0], anticipation)
  return [jaw === 0 ? 0 : .93*jaw + .07*prev[0],
    mix(current[1],next[1],anticipation)*.87+prev[1]*.13, mix(current[2],next[2],anticipation)]
}
