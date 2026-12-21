import { checkElevenLabs, SpeechClips, VoiceError, type VoiceConnection } from './elevenlabs'
import type { Book } from './story/books'
import { spokenFraction, spokenOffset, wordMap, type Word } from './story/script-position'
import { voices, type VoiceProblem } from './story/voices'

type Playing = {
  buffer: AudioBuffer; first: number; end: number; starts: number[]; offset: number
  words?: (Word[] | undefined)[]
}
const sceneHoldMs = 3000

// A suspended context accepts start() but never advances its clock. Wait
// briefly for the play gesture to unlock it before using any credits.
async function resumeAudio(context: AudioContext) {
  let timer = 0
  try {
    await Promise.race([
      context.resume(),
      new Promise<void>(resolve => { timer = window.setTimeout(resolve, 1500) }),
    ])
    if (context.state !== 'running') throw new VoiceError('audio')
  } finally {
    window.clearTimeout(timer)
  }
}

// The passage index advances on ElevenLabs' actual character timestamps.
// A failed voice or a deliberately muted script uses the caption clock.
export class PassageReader {
  enabled = true
  preparing = false
  failure?: VoiceProblem
  readonly voice: string
  private book: Book
  private clips: SpeechClips
  private readings: Book['readings']
  private context?: AudioContext
  private connection?: Promise<VoiceConnection>
  private source?: AudioBufferSourceNode
  private clip?: Playing
  private started = 0
  private chapter = 0
  private position = 0
  private generation = 0
  private active = false
  private timer = 0
  private muted = false
  private heldFraction = 0
  private caption?: { started: number; duration: number }
  private cut?: { until: number; paused?: number }

  constructor(book: Book) {
    this.book = book
    this.voice = voices[book.id].name
    this.clips = new SpeechClips(book.id)
    this.readings = book.readings
  }

  get usingElevenLabs() { return !!this.source }
  get textOnly() { return !!this.failure && !this.clip }

  // Only completing a take or caption starts a scene break. The frame loop
  // decides whether to repeat or change sets; no timeout can outlive a seek.
  get sceneEnd() {
    if (!this.cut) return
    return this.cut.paused === undefined && performance.now() >= this.cut.until ? 'ready' : 'holding'
  }

  get time() {
    if (this.source && this.clip) {
      const seconds = this.source.context.currentTime - this.started
      const { starts, first, end } = this.clip
      while (this.position + 1 < end && starts[this.position + 1 - first] <= seconds) this.position++
    }
    return this.position
  }

  // Keep the existing integral caption and seek API. A performance also
  // needs the sub-caption position, including while paused or buffering.
  get fraction() {
    if (this.source && this.clip) {
      const { first, starts, words, buffer } = this.clip
      const i = this.position-first
      return spokenFraction(this.source.context.currentTime-this.started,starts[i],starts[i+1] ?? buffer.duration,words?.[i])
    }
    if (this.caption) return Math.min(1,(performance.now()-this.caption.started)/this.caption.duration)
    return this.heldFraction
  }

  private get track() { return this.book.readings[this.chapter] }

  cue(chapter: number, passage: number, restart = false) {
    this.hold()
    this.cut = undefined
    if (this.readings !== this.book.readings) {
      this.clips.clear()
      this.readings = this.book.readings
      restart = true
    }
    if (restart || this.chapter !== chapter) {
      this.connection = undefined
      this.failure = undefined
    }
    this.clip = undefined
    this.heldFraction = 0
    this.chapter = chapter
    this.position = Math.max(0, Math.min(this.track.end, Math.floor(passage)))
  }

  hold() {
    this.generation++
    if (this.cut) this.cut.paused ??= performance.now()
    this.active = false
    this.preparing = false
    window.clearTimeout(this.timer)
    this.position = this.time
    this.heldFraction = this.fraction
    this.caption = undefined
    if (this.source) {
      if (this.clip) this.clip.offset = this.source.context.currentTime - this.started
      this.source.onended = null
      this.source.stop()
      this.source.disconnect()
      this.source = undefined
    }
  }

  play(context?: AudioContext, muted = false) {
    if (!this.enabled || this.active) return
    if (this.cut) {
      // Resume only the remaining break. Even after it expires, the next
      // words must wait for an explicit cue from the newly prepared set.
      if (this.cut.paused !== undefined) {
        this.cut.until += performance.now() - this.cut.paused
        this.cut.paused = undefined
      }
      return
    }
    if (this.position >= this.track.end) return
    this.active = true
    if (this.context !== context || muted) this.clip = undefined
    this.muted = muted
    this.context = context
    this.read()
  }

  retry(context?: AudioContext) {
    if (!this.active || !this.enabled || !this.textOnly) return
    // Stop the caption timer and recheck the session at this exact passage.
    this.cue(this.chapter, this.position, true)
    this.play(context)
  }

  private advance(position: number) {
    const previous = this.track.setting(this.position)
    this.position = position
    this.heldFraction = 0
    this.caption = undefined
    if (position === this.track.end || previous !== this.track.setting(position)) {
      this.generation++
      this.active = false
      this.cut = { until: performance.now() + sceneHoldMs }
    } else this.read()
  }

  private async readTake(context: AudioContext, generation: number) {
    const track = this.track
    const current = () => generation === this.generation
    this.preparing = true
    try {
      if (context.state !== 'running') {
        await resumeAudio(context)
        if (!current()) return
      }
      if (!this.clip) {
        // Check on playback, never on opening the binding or a muted cue.
        // A pause, seek or exit during the check must not send text.
        const status = await (this.connection ??= checkElevenLabs())
        if (!current()) return
        if (status !== 'ready') throw new VoiceError(status)
        const take = await this.clips.get(track, this.position, current)
        const { first, end, mp3, starts } = take
        if (!current()) return
        // decodeAudioData takes ownership. Keep the compressed original for seeks.
        const buffer = await context.decodeAudioData(mp3.slice(0)).catch(() => undefined)
        if (!current()) return
        if (!buffer || starts[starts.length-1] >= buffer.duration) {
          this.clips.discard(track, this.position)
          throw new VoiceError('audio')
        }
        const words = take.words?.map((times,i) => {
          const limit = starts[i+1] ?? buffer.duration
          const [line,,text] = track.cues[first+i]
          if (times[0]>=starts[i] && times.at(-1)!<limit) {
            return wordMap(text,times,track.cues[first+i+1]?.[0]===line)
          }
        })
        const i = this.position-first
        const offset = spokenOffset(this.heldFraction,starts[i],starts[i+1] ?? buffer.duration,words?.[i])
        this.clip = { first, end, starts, words, buffer, offset }
      }
      const { buffer, offset, end } = this.clip
      const source = context.createBufferSource()
      source.buffer = buffer
      source.connect(context.destination)
      source.onended = () => {
        if (!current()) return
        window.clearTimeout(this.timer)
        source.disconnect()
        this.source = undefined
        this.clip = undefined
        this.advance(end)
      }
      this.started = context.currentTime - offset
      source.start(0, offset)
      this.source = source
      this.preparing = false

      // One take ahead, only while playing, never beyond a scene cut.
      if (!this.failure && end < track.end && track.setting(end) === track.setting(this.position)) {
        this.timer = window.setTimeout(() => {
          if (!current()) return
          void this.clips.get(track, end, current).catch(error => {
            if (current()) this.failure = error instanceof VoiceError ? error.problem : 'offline'
          })
        }, Math.max(0, buffer.duration - offset - 12) * 1000)
      }
    } catch (error) {
      if (!current()) return
      // Do not keep billing or retrying a failed service on every passage.
      this.failure = error instanceof VoiceError ? error.problem : 'audio'
      this.preparing = false
      this.clip = undefined
      this.read()
    }
  }

  private read() {
    const generation = ++this.generation
    // A failed look-ahead must not interrupt a paused, already decoded clip.
    if (!this.muted && this.context && (!this.failure || this.clip)) {
      void this.readTake(this.context, generation)
      return
    }
    if (!this.muted) this.failure ??= 'audio'
    const text = this.track.passage(this.position)[2]
    const duration = Math.max(2400, text.split(/\s+/).length * 360)
    this.caption = { started:performance.now()-duration*this.heldFraction, duration }
    this.timer = window.setTimeout(() => {
      if (this.generation !== generation || !this.active) return
      this.advance(this.position + 1)
    }, duration*(1-this.heldFraction))
  }
}
