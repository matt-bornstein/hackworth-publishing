import type { Timeline } from './score'

type Reading = Timeline[number]
type Span = { start: number; length: number; paragraph: { start: number; length: number } }
const spans = new WeakMap<Reading, Span[]>()

// spokenScore splits paragraphs into captions at word boundaries. Restore
// the missing single space, even across different MP3 takes. Index offsets
// without duplicating the chapter text.
function index(track: Reading) {
  let at = 0, paragraph = {start:0,length:0}
  const result = track.cues.map(([line,,text], i) => {
    if (line !== track.cues[i-1]?.[0]) paragraph = {start:at,length:0}
    const length = text.length + Number(track.cues[i+1]?.[0] === line)
    const span = {start:at,length,paragraph}
    paragraph.length += length
    at += length
    return span
  })
  spans.set(track,result)
  return result
}

/** Project an exact location within a caption onto the script's paragraph
 * axis. Reserve integer boundaries for the next paragraph's first word. */
export function scriptPosition(track: Reading, passage: number, fraction = 0) {
  const i = Math.min(passage,track.cues.length-1)
  const { start, length, paragraph } = (spans.get(track) ?? index(track))[i]
  const characters = start + length*(passage >= track.end ? 1 : fraction)
  const u = Math.min(.9999999,(characters-paragraph.start)/paragraph.length)
  return { line:track.cues[i][0]+u, characters }
}

export type Word = { at: number; fraction: number }

export function wordMap(text: string, starts?: number[], continues = false) {
  if (!starts?.length) return
  const length = text.length + Number(continues)
  const words = Array.from(text.matchAll(/\S+/g),({ index },i) => ({at:starts[i],fraction:index/length}))
  if (words.length === starts.length) return words
}

// Legacy cached audio has caption starts but no word table. Interpolate
// within that real audio interval without fetching a new recording.
export function spokenFraction(seconds: number, start: number, end: number, words?: Word[]) {
  const i = words?.findLastIndex(w => w.at<=seconds) ?? -1
  const a = words?.[i], b = words?.[i+1]
  const from = a?.fraction ?? 0, to = b?.fraction ?? 1
  const low = a?.at ?? start, high = b?.at ?? end
  const u = high > low ? Math.min(1,Math.max(0,(seconds-low)/(high-low))) : 0
  return from+(to-from)*u
}

/** Switch from silent reading to speech without jumping back a caption. */
export function spokenOffset(fraction: number, start: number, end: number, words?: Word[]) {
  if (!fraction) return start
  const i = words?.findLastIndex(w => w.fraction<=fraction) ?? -1
  const a = words?.[i], b = words?.[i+1]
  const from = a?.fraction ?? 0, to = b?.fraction ?? 1
  const low = a?.at ?? start, high = b?.at ?? end
  return low + (high-low) * (fraction-from)/(to-from)
}
