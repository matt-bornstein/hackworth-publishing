import text from './text.json' with { type: 'json' }

// The stage directions, lips, sounds and reader all address the same
// normalized UTF-16 string. Never infer an anchor from the recording speed.
export function at(chapter: number, n: number, phrase: string, occurrence = 1) {
  const line = text[chapter - 1]?.[n - 1]
  if (!line || !phrase || !Number.isInteger(occurrence) || occurrence < 1) {
    throw new Error(`Invalid mark ${chapter}:${n} “${phrase}” (${occurrence})`)
  }
  let offset = -1
  for (let i = 0; i < occurrence; i++) {
    offset = line.indexOf(phrase, offset + 1)
    if (offset < 0) throw new Error(`Missing mark ${chapter}:${n} “${phrase}” (${occurrence})`)
  }
  return n + offset / line.length
}

export const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v))
export const ramp = (v: number, a: number, b: number) => a === b ? Number(v >= a) : clamp((v - a) / (b - a))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const turn = (a: number, b: number, t: number) => a + Math.atan2(Math.sin(b-a), Math.cos(b-a)) * t
export function ease(v: number, a: number, b: number) {
  const t = ramp(v, a, b)
  return t * t * (3 - 2 * t)
}
export const hold = (v: number, a: number, b: number, c: number, d: number) => ease(v,a,b) * (1-ease(v,c,d))
export const peak = (v: number, a: number, b: number, c: number) => hold(v,a,b,b,c)

// Nominal breaths, local to one chapter. A short reply needs a little air
// of its own; conversely, a long paragraph can contain an entire crossing.
// Interpolate this measure *from* the reading, even for a backwards seek.
const starts = text.map(lines => {
  const offsets = [0]
  for (const line of lines) offsets.push(offsets.at(-1)! + Math.max(.84, line.length / 15.3))
  return offsets
})
export function phase(chapter: number, p: number) {
  const offsets = starts[chapter-1]
  if (p <= 1) return 0
  if (p >= offsets.length) return offsets.at(-1)!
  const i = Math.floor(p)
  return mix(offsets[i-1], offsets[i], p-i)
}
