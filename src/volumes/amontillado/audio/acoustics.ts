import type { Beat } from '../story'

// Each contact has its own noise stream. Arriving by a seek must not change
// which bells ring or how the broken neck scatters.
export function random(seed: number) {
  let state = seed || 1
  return () => {
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return (state >>> 0) / 0x100000000
  }
}

/** A short, two-ear recording. Place individual grains, reflections and
 * instruments, including arrival time at the far ear, before mixing down. */
export class Take {
  readonly rate: number
  readonly dice: () => number
  private buffer: AudioBuffer
  private left: Float32Array
  private right: Float32Array

  constructor(c: AudioContext, seconds: number, seed: number) {
    this.rate = c.sampleRate
    this.dice = random(seed)
    this.buffer = c.createBuffer(2, Math.ceil(seconds * this.rate), this.rate)
    this.left = this.buffer.getChannelData(0)
    this.right = this.buffer.getChannelData(1)
  }

  add(at: number, pan: number, level: number, duration: number, sample: (i: number) => number) {
    const side = Math.max(-1, Math.min(1, pan))
    const time = Math.round(at * this.rate), shift = Math.round(side * this.rate * .00057)
    const l = time + Math.max(0, shift), r = time - Math.min(0, shift)
    const a = level * Math.sqrt(.5 - .5 * side), b = level * Math.sqrt(.5 + .5 * side)
    const n = Math.min(Math.ceil(duration * this.rate), this.left.length - Math.max(l, r))
    for (let i = 0; i < n; i++) {
      const x = sample(i)
      this.left[l + i] += a * x
      this.right[r + i] += b * x
    }
  }

  // Give impacts individual peaks, but keep a common reference across all
  // measures of the dance so a quiet reply stays quiet.
  finish(peak: number, cutoff: number, reference = 0) {
    const lowPass = 1 - Math.exp(-2 * Math.PI * cutoff / this.rate)
    const edge = .018 * this.rate
    let max = 0
    for (const data of [this.left, this.right]) {
      let y = 0
      for (let i = 0; i < data.length; i++) {
        y += lowPass * (data[i] - y)
        data[i] = y * Math.min(1, (data.length - 1 - i) / edge)
        max = Math.max(max, Math.abs(data[i]))
      }
    }
    if (max) {
      const scale = peak / Math.max(max, reference)
      for (const data of [this.left, this.right]) {
        for (let i = 0; i < data.length; i++) data[i] *= scale
      }
    }
    return this.buffer
  }
}

// First lateral return (ms), low-band RT60, diffuse energy, upper corner.
// The broad galleries give way to a very short slap off the niche. Fresh
// mortar, then the screen of bones, absorb much of the high return.
const reflections: Record<Beat, [number, number, number, number]> = {
  vow:      [11, .71, .10, 3800],
  carnival: [46, .95, .08, 2600],
  descent:  [24, 2.08, .29, 5200],
  nitre:    [22, 2.36, .32, 3750],
  arms:     [31, 2.72, .34, 3280],
  sign:     [14, 1.98, .28, 3020],
  trap:     [9, 1.62, .25, 3300],
  wall:     [8, 1.44, .21, 2620],
  midnight: [8, 1.22, .16, 1860],
}

function impulse(c: AudioContext, beat: Beat) {
  const [lag, decay, wet, cutoff] = reflections[beat]
  const sr = c.sampleRate, first = lag * sr / 1000
  const buffer = c.createBuffer(2, Math.ceil(sr * decay), sr)
  const roll = 1 - Math.exp(-2 * Math.PI * cutoff / sr)
  const dark = 1 - Math.exp(-2 * Math.PI * 610 / sr)
  const loss = .001 ** (1 / buffer.length)
  const dice = random(1853 * lag)
  for (let ear = 0; ear < 2; ear++) {
    const data = buffer.getChannelData(ear)
    // Dense late field. Above 610 Hz energy dies out faster in the damp.
    let top = 0, low = 0, envelope = 1, energy = 0
    const onset = Math.round(first * 1.38)
    for (let i = onset; i < data.length; i++) {
      top += roll * (dice() - .5 - top)
      low += dark * (top - low)
      const y = envelope * (low + (top - low) * envelope)
      data[i] = y * Math.min(1, (i - onset) / (.046 * sr))
      energy += data[i] ** 2
      envelope *= loss
    }
    const scale = wet / Math.sqrt(energy)
    for (let i = onset; i < data.length; i++) data[i] *= scale
    // Unequal wall / floor / arch paths avoid a pitched train of echoes.
    for (const [j, distance] of [1, 1.61, 2.39, 3.17, 4.64, 5.81].entries()) {
      const side = j % 2 === ear ? 1 : -1
      const tap = Math.round(first * distance + sr * .00031 * side)
      let a = wet * (side > 0 ? .93 : .68) * .77 ** j * roll
      for (let i = tap; i < tap + 28; i++) {
        data[i] += a
        a *= 1 - roll
      }
    }
  }
  return buffer
}

// One room per uninterrupted run. A new run never inherits pending sources
// or convolution tails, even on an immediate rewind into the same setting.
export function chamber(c: AudioContext, bed: GainNode, beat: Beat) {
  const dry = c.createGain(), out = c.createGain()
  const music = beat === 'carnival' ? c.createGain() : undefined
  if (music) {
    music.gain.value = 0
    music.connect(dry)
  }
  dry.connect(out)
  const walls = c.createConvolver?.()
  if (walls) {
    walls.normalize = false
    walls.channelCount = 1
    walls.channelCountMode = 'explicit'
    walls.buffer = impulse(c, beat)
    dry.connect(walls)
    walls.connect(out)
  }
  out.connect(bed)

  const live = new Map<AudioBufferSourceNode, number>()
  let closing = false
  function disconnect() {
    dry.disconnect()
    music?.disconnect()
    if (walls) {
      walls.disconnect()
      walls.buffer = null
    }
    out.disconnect()
  }
  function release(source: AudioBufferSourceNode) {
    if (!live.delete(source)) return
    source.onended = null
    source.disconnect()
    source.buffer = null
    if (closing && !live.size) disconnect()
  }
  return {
    play(buffer: AudioBuffer, downbeat?: number) {
      const now = c.currentTime
      const offset = downbeat === undefined ? 0 : Math.max(0, now - downbeat)
      if (closing || offset >= buffer.duration) return
      const source = c.createBufferSource()
      source.buffer = buffer
      source.connect(downbeat === undefined ? dry : music!)
      const when = Math.max(now, downbeat ?? now)
      live.set(source, when)
      source.onended = () => release(source)
      try { source.start(when, offset) }
      catch (error) {
        release(source) // an unstarted source cannot be stopped or emit ended
        throw error
      }
    },
    distance(level: number) {
      music?.gain.setTargetAtTime(level, c.currentTime, .13)
    },
    stop() {
      if (closing) return
      closing = true
      if (!live.size) return disconnect()
      // Only sounding sources need a short de-click. Never leave a queued
      // measure or a suspended device waiting for an audio clock callback.
      const now = c.currentTime, running = c.state === 'running'
      if (running) out.gain.setTargetAtTime(0, now, .004)
      for (const [source, when] of live) {
        const fade = running && when <= now
        source.stop(now + (fade ? .03 : 0))
        if (!fade) release(source)
      }
    },
  }
}
