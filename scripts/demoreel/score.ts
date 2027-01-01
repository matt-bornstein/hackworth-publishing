import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { collection } from '../../src/collection.ts'
import { scriptPosition } from '../../src/story/script-position.ts'
import { spokenScore, type Timeline } from '../../src/story/score.ts'
import { division, lineAt } from '../../src/volumes/contract.ts'
import { measure, type Part } from '../../src/volumes/peter-pan/audio/render.ts'
import { printed } from '../../src/volumes/scores.ts'

export const frame = { width: 1920, height: 1080 } as const
export const fps = 24
export const bookend = 5 // seconds each for the opening and closing binding
export const twoMinutes = 120
const number = (n: number) => String(n).padStart(2, '0')

export type View = [x: number, y: number, z: number, lookX: number, lookY: number, lookZ: number, fov: number]
export type Music = [part: Part, bars: number, peak: number, firstBar?: number][]
type Shot = { visit: string; pages: string[]; camera?: View[]; gamma?: number; music?: Music; native?: boolean }
export type Sheet = { book: string; shots: Shot[]; overture?: Music }
export type Recording = { quote: string; starts: number[]; duration: number }

export function edition(slug: string) {
  const editions = collection(() => {}, () => {})
  const index = editions.findIndex(e => e.book.id === slug)
  if (index < 0) throw new Error(`Unknown book: ${slug}`)
  const { title, author, book } = editions[index]
  const id = book.id
  const readings = id === 'gatsby' ? book.readings :
    spokenScore(book.settings, lineAt, JSON.parse(readFileSync(printed[id], 'utf8')))
  return { id, index, title, author, book, readings }
}

// Match contiguous whole words WITHIN the specified visit. In particular,
// conversation may cross captions or paragraphs, but never a set change.
function locate(track: Timeline[number], setting: number, shot: Shot) {
  const cues = track.cues.slice(track.changes[setting], track.changes[setting + 1])
  const words = cues.flatMap(([line, passage, text]) => {
    const length = text.length + Number(track.cues[passage + 1]?.[0] === line)
    return Array.from(text.matchAll(/\S+/g), ({ 0: word, index }) => ({
      passage, word, from: index / length, to: (index + word.length) / length,
    }))
  })
  if (!shot.pages?.length || shot.pages.some(page =>
    page.split('\n').length > 2 || page.split('\n').some(line => !line.trim()))) {
    throw new Error(`${shot.visit}: give each caption one or two nonempty lines`)
  }
  const quote = shot.pages.flatMap(text => text.trim().split(/\s+/))
  const matches = words.flatMap((_, i) =>
    quote.every((word, j) => words[i + j]?.word === word) ? [i] : [])
  if (!quote.length || matches.length !== 1) {
    throw new Error(`${shot.visit}: expected one match, found ${matches.length} for ${quote.join(' ')}`)
  }
  return { track, quote: quote.join(' '), words: words.slice(matches[0], matches[0] + quote.length) }
}

// Check the optional backing tracks before committing to a long capture.
function checkMusic(parts: Music = []) {
  for (const [part, bars, peak, first = 0] of parts) {
    try {
      measure(part)
    } catch {
      throw new Error(`Unknown music part: ${part}`)
    }
    if (!Number.isInteger(bars) || bars < 1 || !Number.isInteger(first) || first < 0 ||
        !Number.isFinite(peak) || peak <= 0 || peak > 1000) {
      throw new Error(`${part}: expected [part, bar count, peak (0–1000), optional starting bar]`)
    }
  }
}

export function resolveSheet(sheet: Sheet) {
  const { id, index, title, author, book, readings } = edition(sheet.book)
  checkMusic(sheet.overture)
  const shots = sheet.shots.map(shot => {
    const chapter = book.settings.findIndex(list => list.some(s => s.id === shot.visit))
    if (chapter === -1) throw new Error(`Unknown visit for ${id}: ${shot.visit}`)
    const setting = book.settings[chapter].findIndex(s => s.id === shot.visit)
    const scene = book.settings[chapter][setting]
    if (shot.camera?.some(v => v.length !== 7 || !v.every(Number.isFinite) || v[6] <= 0 || v[6] >= 180)) {
      throw new Error(`${shot.visit}: expected [x,y,z,lookX,lookY,lookZ,fov]`)
    }
    if (shot.gamma !== undefined && !(Number.isFinite(shot.gamma) && shot.gamma >= .5 && shot.gamma <= 2)) {
      throw new Error(`${shot.visit}: choose a gamma between 0.5 and 2`)
    }
    checkMusic(shot.music)
    return {
      ...shot, chapter, setting, scene, heading: division(book.chapters[chapter]),
      ...locate(readings[chapter], setting, shot),
    }
  })
  if (shots[0]?.chapter !== 0 || shots[0].words[0].passage !== 0 || shots[0].words[0].from !== 0) {
    throw new Error('Start with the opening words of the book')
  }
  return { id, index, title, author, overture: sheet.overture, shots }
}

// Spend spare frames on breathing room, never trim the recording or
// accelerate a long line. Round on the capture grid so cuts stay exact.
export function lengths(durations: number[], rate: number) {
  if (!Number.isInteger(rate) || rate < 1 || fps % rate !== 0) throw new Error(`Choose a divisor of ${fps} fps`)
  if (durations.some(t => !Number.isFinite(t) || t <= 0)) throw new Error('Invalid take duration')
  const budget = (twoMinutes - 2 * bookend) * rate
  const frames = durations.map(t => Math.max(5 * rate, Math.ceil((t + .4) * rate)))
  let spare = budget - frames.reduce((sum, n) => sum + n, 0)
  if (spare < 0 || frames.some(n => n > 10 * rate)) throw new Error('Shorten the reading; a take or the reel is too long')
  const silence = budget / rate - durations.reduce((sum, t) => sum + t, 0)
  if (silence > durations.length * 1.9 || budget > durations.length * rate * 10) {
    throw new Error('Add more material to fill the two minutes')
  }
  while (spare-- > 0) {
    const gaps = frames.map((n, i) => n < 10 * rate ? n - durations[i] * rate : Infinity)
    frames[gaps.indexOf(Math.min(...gaps))]++
  }
  return frames.map(n => n / rate)
}

export function timeShots(sheet: ReturnType<typeof resolveSheet>, audio: Recording[], rate: number) {
  if (sheet.shots.length !== audio.length) throw new Error('Record one take per shot')
  const seconds = lengths(audio.map(a => a.duration), rate)
  let start = bookend
  const shots = sheet.shots.map((shot, i) => {
    const { quote, starts, duration } = audio[i]
    if (quote !== shot.quote || starts.length !== shot.words.length ||
        starts.some((t, j) => !Number.isFinite(t) || t < 0 || t >= duration || t <= starts[j - 1])) {
      throw new Error(`Check the recording and word starts for ${shot.visit}`)
    }
    const lead = (seconds[i] - duration) * (i === 0 ? .5 : .34)
    const words = shot.words.map((w, j) => ({ ...w, at: starts[j] + lead }))
    // Give fast action native frames without moving any edit point.
    const cut = { ...shot, words, start, lead, duration, seconds: seconds[i], key: number(i + 1),
      rate: shot.native ? fps : rate }
    start += seconds[i]
    return cut
  })
  return { ...sheet, shots, rate }
}

export type Cut = ReturnType<typeof timeShots>['shots'][number]
export type Edit = ReturnType<typeof timeShots>

export function cursor(cut: Cut, seconds: number) {
  const index = Math.max(0, cut.words.findLastIndex(w => w.at <= seconds))
  const word = cut.words[index], next = cut.words[index + 1]
  const end = next?.at ?? cut.lead + cut.duration
  const to = next ? (next.passage === word.passage ? next.from : 1) : word.to
  const u = Math.max(0, Math.min(1, (seconds - word.at) / (end - word.at)))
  return scriptPosition(cut.track, word.passage, word.from + u * (to - word.from))
}

export function readSheet(path: string) {
  return resolveSheet(JSON.parse(readFileSync(path, 'utf8')))
}

export function readEdit(path: string, work: string) {
  const sheet = readSheet(path)
  const audio = JSON.parse(readFileSync(join(work, 'voice.json'), 'utf8'))
  return timeShots(sheet, audio, Number(process.env.REEL_FPS ?? fps))
}
