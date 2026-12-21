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
