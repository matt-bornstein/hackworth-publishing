import type { Setting } from './story/settings'
import type { Book } from './story/books'
import { PassageReader } from './speech'
import { soundscape } from './volumes/soundscape'

// Each title has its own playback position and in-tab clip cache.
const players = new WeakMap<Book, PassageReader>()

export function playerFor(book: Book) {
  let player = players.get(book)
  if (!player) {
    player = new PassageReader(book)
    players.set(book, player)
  }
  return player
}

// Soft, locally synthesized foley. Only a scripted bed follows the reading.
export class Sound {
  enabled = true
  private ctx?: AudioContext
  private bed?: GainNode
  private master?: GainNode
  private noise?: AudioBuffer
  private music = 0

  // Generated narration shares the context unlocked by the chapter gesture.
  // It has its own pause/seek lifecycle, independent of the ambient bed.
  get context() { return this.ctx }

  unlock() {
    if (!this.enabled || !window.AudioContext) return
    if (this.ctx) {
      if (this.ctx.state !== 'running') void this.ctx.resume().catch(() => {})
      return
    }
    // An unavailable Web Audio context must not block the page turn or captions.
    try { this.ctx = new AudioContext() }
    catch { return }
    const c = this.ctx
    this.master = c.createGain()
    this.master.connect(c.destination)
    this.noise = c.createBuffer(1, c.sampleRate * 4, c.sampleRate)
    const data = this.noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }

  toggle() {
    this.enabled = !this.enabled
    if (!this.enabled && this.stopSources?.follow) this.silence()
    this.unlock()
    if (this.ctx) this.master!.gain.setTargetAtTime(Number(this.enabled), this.ctx.currentTime, .032)
  }

  follow(line: number, playing: boolean): void {
    this.stopSources?.follow?.(line, playing && this.enabled)
  }

  flip() {
    this.unlock()
    const c = this.ctx
    if (!c || !this.enabled) return
    const start = c.currentTime
    const source = c.createBufferSource()
    source.buffer = this.noise!
    const eq = c.createBiquadFilter()
    eq.type = 'bandpass'
    eq.frequency.setValueAtTime(960, start)
    eq.frequency.exponentialRampToValueAtTime(3800, start + .37)
    eq.frequency.exponentialRampToValueAtTime(510, start + .623)
    const env = c.createGain()
    env.gain.setValueCurveAtTime([0,.027,.012,.08,.12,.044,.075,.027,.001,0], start, .72)
    source.connect(eq).connect(env).connect(this.master!)
    source.start(start, Math.random())
    source.stop(start + .73)
  }

  silence() {
    this.stopSources?.()
    this.stopSources = undefined
    if (this.bed && this.ctx) {
      const bed = this.bed
      bed.gain.setTargetAtTime(0, this.ctx.currentTime, .063)
      window.setTimeout(() => bed.disconnect(), 450)
      this.bed = undefined
    }
    clearInterval(this.music)
  }

  ambient(setting: Setting, music: boolean, inside: boolean) {
    this.silence()
    const c = this.ctx
    if (!c || !this.enabled || !this.noise) return
    const bed = this.bed = c.createGain()
    bed.gain.value = 0
    bed.gain.setTargetAtTime(1, c.currentTime, .41)
    bed.connect(this.master!)
    if ('volume' in setting) {
      this.stopSources = soundscape(c,this.noise,bed,setting,inside,music)
      return
    }
    const src = c.createBufferSource()
    src.buffer = this.noise!
    src.loop = true
    const filter = c.createBiquadFilter()
    const rain = setting.light === 'rain'
    filter.frequency.value = rain ? 2150 : 408
    const wind = c.createGain()
    wind.gain.value = inside ? .016 : rain ? .041 : .052
    const lfo = c.createOscillator()
    lfo.frequency.value = .165
    const amplitude = c.createGain()
    amplitude.gain.value = 163
    lfo.connect(amplitude).connect(filter.frequency)
    src.connect(filter).connect(wind).connect(bed)
    lfo.start()
    src.start()
    // Retain only the sources for this particular room.
    this.stopSources = () => {
      src.stop(c.currentTime + .37)
      lfo.stop(c.currentTime + .37)
    }
    if (!music) return
    let bar = 0
    const changes = [[46,53,57,60,62],[43,53,56,59,64],[48,52,55,58,62],[41,51,55,57,62]]
    const playBar = () => {
      if (c.state !== 'running') return
      const chord = changes[bar++ % changes.length]
      const strike = (key: number, delay: number, volume: number) => {
        const osc = c.createOscillator(), envelope = c.createGain()
        osc.type = 'triangle'
        const t = c.currentTime + delay
        osc.frequency.value = 440 * 2 ** ((key - 69) / 12)
        envelope.gain.setValueAtTime(0, t)
        envelope.gain.linearRampToValueAtTime(volume, t + .012)
        envelope.gain.exponentialRampToValueAtTime(.00001, t + .79)
        osc.connect(envelope).connect(bed)
        osc.start(t)
        osc.stop(t + .86)
      }
      strike(chord[0] - 12, 0, .042)
      strike(chord[0] - 5, .93, .032)
      for (const key of chord.slice(1)) {
        strike(key, .437, .01)
        strike(key, 1.382, .009)
      }
      strike(chord[2 + bar % 3] + 12, .299, .01)
      strike(chord[4 - bar % 3] + 12, .76, .008)
    }
    playBar()
    this.music = window.setInterval(playBar, 1860)
  }

  private stopSources?: ReturnType<typeof soundscape>
}
