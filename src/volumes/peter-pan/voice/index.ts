import { dialogue, type Line } from './dialogue'
import { inflection } from './parts'
import { type Mouth, shapeLine } from './sounds'

// Only pronunciation curves are memoised. No last frame, active speaker
// or audio clock survives a seek. The same curve can serve a whole chorus.
const curves = new WeakMap<Line, ReturnType<typeof shapeLine>>()

function cue(chapter: number, p: number, who: string) {
  const n = Math.floor(p)
  const row = dialogue[chapter - 1]?.[n - 1]
  if (!row?.lines.length) return
  const t = (p - n) * row.length
  // Subtracting a six-digit chapter prefix introduces a few ulps of
  // error. Preserve exact word boundaries on caption jumps.
  const at = Math.abs(t - Math.round(t)) < 1e-7 ? Math.round(t) : t
  for (const line of row.lines) {
    if (at < line.start) break
    if (at >= line.end) continue
    const speaker = line.who.find(name => name === who)
    if (speaker) return {line, at, speaker}
  }
}

/** True for the actor's turn, including seals and pauses within a line,
 * never an intervening narrative attribution. Both axes are one-based. */
export function speaking(chapter: number, p: number, who: string): boolean {
  return cue(chapter, p, who) !== undefined
}

function ease(t: number, bias: number) {
  const u = t + bias * t * (1 - t)
  return u * u * (3 - 2 * u)
}

/** p is local paragraph number + fractional UTF-16 position, as in
 * scriptPosition. Apply to speak, round and (additively) smile. */
export function articulation(chapter: number, p: number, who: string): Mouth {
  const hit = cue(chapter, p, who)
  if (!hit) return [0, 0, 0]
  const {line, at, speaker} = hit
  let stops = curves.get(line)
  if (!stops) {
    stops = shapeLine(line)
    curves.set(line, stops)
  }
  let lo = 0, hi = stops.length - 1
  if (at >= stops[hi].at) return [0, 0, 0]
  while (hi - lo > 1) {
    const mid = (lo + hi) >>> 1
    if (stops[mid].at <= at) lo = mid
    else hi = mid
  }
  const a = stops[lo], b = stops[hi]
  const t = (at - a.at) / (b.at - a.at)
  const [open, purse, stretch, bias] = inflection[line.mimic ?? speaker]
  // The lip ring gets to a rounded vowel ahead of the jaw. Ease both
  // ways into a hold so a seek onto a consonant never reopens the mouth.
  const u = ease(t, bias)
  const v = ease(t, bias + (b.mouth[1] > a.mouth[1] ? .41 : -.09))
  const jaw = a.mouth[0] + (b.mouth[0] - a.mouth[0]) * u
  const round = a.mouth[1] + (b.mouth[1] - a.mouth[1]) * v
  const spread = a.mouth[2] + (b.mouth[2] - a.mouth[2]) * u
  return [Math.min(1, jaw * open), Math.min(1, round * purse), spread * stretch]
}
