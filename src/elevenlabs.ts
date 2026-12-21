import { chapterProofs } from './story/narration-proof'
import type { Timeline } from './story/score'
import { maxTakeChars, maxTakeCues, voiceProblems, type SpokenTitle, type VoiceProblem } from './story/voices'

const endpoint = '/api/narration'
type Track = Timeline[number]

export type VoiceConnection = 'ready' | 'unconfigured' | 'session' | 'offline'

// A public reader gets a first-party, HttpOnly session during this check.
// No passage, proof or credits are involved until actual playback.
export async function checkElevenLabs(): Promise<VoiceConnection> {
  const abort = new AbortController()
  const timer = setTimeout(() => abort.abort(), 8000)
  try {
    const response = await fetch(endpoint, { credentials: 'same-origin', cache: 'no-store', signal: abort.signal })
    if (response.status === 401 || response.status === 403) return 'session'
    if (!response.ok) return 'offline'
    const status = await response.json()
    if (status.available !== true) return status.available === false ? 'unconfigured' : 'offline'
    return 'ready'
  } catch {
    return 'offline'
  } finally {
    clearTimeout(timer)
  }
}

export class VoiceError extends Error {
  readonly problem: VoiceProblem

  constructor(problem: VoiceProblem) {
    super(voiceProblems[problem].detail)
    this.problem = problem
  }
}

type Take = { first: number; end: number; text: string; offsets: number[] }
type Plan = { takes: Take[]; tree?: ReturnType<typeof chapterProofs> }
type Clip = { first: number; end: number; starts: number[]; mp3: ArrayBuffer; words?: number[][] }

// The recording only carries a flat list of seconds. Recover the row for
// each cue from its original words, or keep caption timing alone.
function wordRows(header: string | null, { text, offsets }: Take, starts: number[]) {
  if (!header) return
  let times: unknown
  try { times = JSON.parse(header) } catch { return }
  if (!Array.isArray(times)) return
  const rows: number[][] = []
  let at = 0
  for (const [i, offset] of offsets.entries()) {
    const count = text.slice(offset, offsets[i+1]).match(/\S+/gu)?.length
    // Only the very first word can follow a silent lead-in to its cue.
    if (!count || (i && times[at] !== starts[i])) return
    const row = times.slice(at, at + count)
    if (!row.every((n,j) => Number.isFinite(n) && n >= (row[j-1] ?? starts[i]) && n < (starts[i+1] ?? Infinity))) return
    rows.push(row)
    at += count
  }
  if (at === times.length) return rows
}

/** Synthesize related captions together so the reader doesn't pause in
 * the middle of each sentence. Partition from the start of the scene even
 * on a seek: revisiting a line should reuse the exact same recording. */
export function planTakes(track: Track) {
  const takes: Take[] = []
  const { changes, cues } = track
  for (const [i, cut] of changes.entries()) {
    const end = changes[i+1] ?? cues.length
    let at = cut
    while (at < end) {
      const first = at, target = at === cut ? 210 : 480
      let boundary = first, chars = 0
      while (at < end && at - first < maxTakeCues) {
        const [line,, phrase] = cues[at]
        chars += phrase.length + (at === first ? 0 : 1)
        if (chars > maxTakeChars && at > first) break
        at++
        if (line !== cues[at]?.[0] || /[.!?…—][’”"]?$/.test(phrase)) {
          boundary = at
          if (chars >= target) break
        }
      }
      // Backtrack to the last complete sentence if the next one won't fit.
      if (boundary > first && at < end) at = boundary
      const offsets: number[] = []
      let text = ''
      for (let j=first; j<at; j++) {
        if (j > first) text += cues[j-1][0] === cues[j][0] ? ' ' : '\n'
        offsets.push(text.length)
        text += cues[j][2]
      }
      takes.push({ first, end: at, text, offsets })
    }
  }
  return takes
}

async function generate(book: SpokenTitle, take: Take, proof: string[], signal: AbortSignal): Promise<Clip> {
  const { first, end, text, offsets } = take
  const response = await fetch(endpoint, {
    method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ book, text, offsets, proof }), cache: 'no-store', signal,
  }).catch(() => { throw new VoiceError('offline') })
  if (!response.ok) {
    const issue = response.headers.get('X-Narration-Error')
    if (issue && Object.hasOwn(voiceProblems, issue)) throw new VoiceError(issue as VoiceProblem)
    if (response.status === 401 || response.status === 403) throw new VoiceError('session')
    throw new VoiceError(response.status === 429 ? 'busy' : 'service')
  }
  if (!/^audio\/mpeg(?:;|$)/i.test(response.headers.get('content-type') ?? '')) throw new VoiceError('audio')
  let starts: unknown
  try { starts = JSON.parse(response.headers.get('x-passage-starts') ?? 'null') }
  catch { throw new VoiceError('timing') }
  if (!Array.isArray(starts) || starts.length !== offsets.length || starts[0] !== 0 ||
    !starts.every((n,i) => Number.isFinite(n) && (!i || n > starts[i-1]))) throw new VoiceError('timing')
  const mp3 = await response.arrayBuffer()
  if (!mp3.byteLength) throw new VoiceError('audio')
  const clip: Clip = { first, end, starts, mp3 }
  const words = wordRows(response.headers.get('X-Word-Starts'), take, starts)
  if (words) clip.words = words
  return clip
}

// Fast in-tab replay sits in front of the server's durable clip archive.
// Share an in-flight request if the listener pauses or seeks within it.
export class SpeechClips {
  private book: SpokenTitle
  private plans = new WeakMap<Track, Plan>()
  private cache = new Map<Take, Clip>()
  private pending = new Map<Take, { request: Promise<Clip>; abort: AbortController }>()
  private bytes = 0

  constructor(book: SpokenTitle) { this.book = book }

  clear() {
    for (const { abort } of this.pending.values()) abort.abort()
    this.plans = new WeakMap()
    this.cache.clear()
    this.pending.clear()
    this.bytes = 0
  }

  private takeFor(track: Track, passage: number) {
    let plan = this.plans.get(track)
    if (!plan) {
      plan = { takes: planTakes(track) }
      this.plans.set(track, plan)
    }
    const index = plan.takes.findIndex(t => t.first <= passage && passage < t.end)
    return { plan, index, take: plan.takes[index] }
  }

  // A corrupt response must not poison a reader-initiated retry. Leave
  // the other takes intact so a seek doesn't spend credits again.
  discard(track: Track, passage: number) {
    const { take } = this.takeFor(track, passage)
    if (!take) return
    this.bytes -= this.cache.get(take)?.mp3.byteLength ?? 0
    this.cache.delete(take)
  }

  async get(track: Track, passage: number, current?: () => boolean) {
    const { plan, index, take } = this.takeFor(track, passage)
    if (!take) throw new Error('Unknown passage')
    if (take.text.length > maxTakeChars) throw new VoiceError('service')
    // A mute, pause or seek can arrive while Web Crypto hashes the chapter.
    // Check the listener *after* hashing, then share any POST already sent.
    const tree = await (plan.tree ??= chapterProofs(this.book, plan.takes))
    if (plan !== this.plans.get(track) || (current && !current())) throw new VoiceError('offline')
    const cached = this.cache.get(take)
    if (cached) {
      this.cache.delete(take)
      this.cache.set(take, cached)
      return cached
    }
    const pending = this.pending.get(take)
    if (pending) return pending.request
    // A single controller covers timeout and source replacement, including
    // in browsers where AbortSignal.any isn't implemented.
    const abort = new AbortController()
    const timer = window.setTimeout(() => abort.abort(), 35_000)
    const request = generate(this.book, take, tree.proof(index), abort.signal)
    this.pending.set(take, { request, abort })
    try {
      const clip = await request
      if (!abort.signal.aborted) {
        this.cache.set(take, clip)
        this.bytes += clip.mp3.byteLength
        while (this.bytes > 32 * 1024 * 1024) {
          const [oldest, audio] = this.cache.entries().next().value!
          this.cache.delete(oldest)
          this.bytes -= audio.mp3.byteLength
        }
      }
      return clip
    } finally {
      window.clearTimeout(timer)
      if (this.pending.get(take)?.request === request) this.pending.delete(take)
    }
  }
}
