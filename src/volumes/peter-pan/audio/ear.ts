// The studio works in seconds and metres, not frames. Each impression has
// its own noise stream: even the distribution of a spray of drops must be
// the same on a second hearing, independent of what played before it.
export function random(seed: number) {
  let state = seed | 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) | 0
    return (state >>> 0) / 4294967296
  }
}

export const tau = 2 * Math.PI
export const pitch = (key: number) => 440 * 2 ** ((key - 69) / 12)
export type Effects = Record<string, [seconds: number, render: (t: Print, pan: number) => void, cutoff?: number]>

// Resonant modes [multiple of nominal pitch, weight, relative T60].
// Different directions of grain in the board; split modes on the spun lip.
type Modes = [number, number, number][]
export const timber: Modes = [[1,1,1],[2.1,.59,.7],[2.75,.31,.9],[4.62,.26,.44],[7.84,.18,.28]]
export const skin: Modes = [[1,1,1],[1.59,.65,.79],[2.14,.5,.56],[2.30,.35,.51],[2.92,.12,.28]]
export const steel: Modes = [[1,.72,.72],[2.71,.6,1],[3.89,.31,.55],[5.16,.37,.6],[8.38,.22,.29]]
export const china: Modes = [[1,1,1],[1.008,.35,.9],[2.79,.49,.69],[4.81,.33,.42],[6.52,.2,.27]]
export const bronze: Modes = [[.5,.24,1],[1,.89,.86],[1.009,.46,.69],[1.19,.28,.74],
  [1.51,.18,.59],[2.01,.57,.54],[2.66,.23,.36],[3.76,.11,.23],[5.11,.08,.14]]

/** One short stereo print, made only when needed. Equal-power pan and a
 * fractional millisecond of head-shadow delay for each individual grain. */
export class Print {
  readonly rate: number
  readonly dice: () => number
  private readonly audio: AudioBuffer
  private readonly l: Float32Array
  private readonly r: Float32Array

  constructor(c: AudioContext, seconds: number, seed: number) {
    this.rate = c.sampleRate
    this.dice = random(seed)
    this.audio = c.createBuffer(2, Math.ceil(this.rate * seconds), this.rate)
    this.l = this.audio.getChannelData(0)
    this.r = this.audio.getChannelData(1)
  }

  private path(at: number, pan: number, force: number, seconds: number) {
    const side = Math.min(.96, Math.max(-.96, pan))
    const a = Math.round(at * this.rate), b = Math.round(side * .00061 * this.rate)
    const left = a + Math.max(b, 0), right = a - Math.min(b, 0)
    const l = force * Math.sqrt(.5 - .5 * side), r = force * Math.sqrt(.5 + .5 * side)
    const end = Math.min(Math.ceil(seconds * this.rate), this.l.length - Math.max(left, right))
    return { left, right, l, r, end }
  }

  put(at: number, pan: number, force: number, seconds: number, signal: (i: number) => number) {
    const {left,right,l,r,end} = this.path(at,pan,force,seconds)
    for (let i = 0; i < end; i++) {
      const sample = signal(i)
      this.l[left + i] += sample * l
      this.r[right + i] += sample * r
    }
  }

  // Two-pole recurrence with optional felt damper. For the hot paths
  // (hundreds of water drops or wire partials) keep the inner loop in
  // one place, with no function dispatch for each sample.
  partial(at: number, pan: number, force: number, hz: number, t60: number, damp = 0) {
    if (hz > this.rate * .45) return
    const duration = damp ? Math.min(t60, damp + .18) : t60
    const {left,right,l,r,end} = this.path(at,pan,force,duration)
    const angle = tau * hz / this.rate, loss = .001 ** (1 / (t60 * this.rate))
    const a = 2 * Math.cos(angle) * loss, b = loss * loss
    const length = Math.ceil(duration * this.rate)
    const attack = damp ? 1 / (.003 * this.rate) : 1, tail = damp ? 1 / (.18 * this.rate) : 1
    let x = 0, y = -Math.sin(angle)
    for (let i = 0; i < end; i++) {
      const next = x * a - y * b
      y = x
      x = next
      const sample = x * Math.min(1, (i + 1) * attack, (length - i) * tail)
      this.l[left + i] += sample * l
      this.r[right + i] += sample * r
    }
  }

  hit(at: number, pan: number, force: number, material: Modes, hz: number, t60: number) {
    for (const [ratio, weight, decay] of material) {
      this.partial(at,pan,weight*force,hz*ratio,t60*decay)
    }
  }

  // A changing pressure with a selectable attack point. Band limit *each*
  // grain, so silk, the tip of a nail and the wind can have quite different
  // spectra even in the same sound.
  rub(at: number, pan: number, force: number, seconds: number, lo: number, hi: number, crest = .09) {
    const fast = 1 - Math.exp(-tau * hi / this.rate), slow = 1 - Math.exp(-tau * lo / this.rate)
    const n = seconds * this.rate
    const {left,right,l,r,end} = this.path(at,pan,force / Math.sqrt(fast),seconds)
    let high = 0, low = 0
    for (let i = 0; i < end; i++) {
      high += fast * (this.dice() * 2 - 1 - high)
      low += slow * (high - low)
      const t = i / n
      const pressure = t < crest ? t / crest : (1 - t) / (1 - crest)
      const sample = (high - low) * pressure * pressure * (3 - 2 * pressure)
      this.l[left + i] += sample * l
      this.r[right + i] += sample * r
    }
  }

  // A short bird inflection, steam whistle or a pocket of air closing
  // over a drop. Phase follows the changing frequency, not the other way round.
  bend(at: number, pan: number, force: number, seconds: number, from: number, to: number, crest = .2) {
    const n = seconds * this.rate, step = tau / this.rate, increment = step * (to - from) / n
    const {left,right,l,r,end} = this.path(at,pan,force,seconds)
    let phase = 0
    for (let i = 0; i < end; i++) {
      const t = i / n
      phase += from * step + increment * i
      const gain = t < crest ? t / crest : (1 - t) / (1 - crest)
      const sample = Math.sin(phase) * gain * gain
      this.l[left + i] += sample * l
      this.r[right + i] += sample * r
    }
  }

  // High-pass below the useful sound, soften the top at a distance and
  // remove terminal clicks. Use a *common* reference across measures of
  // music so rests, diminuendos and weak upbeats don't come up in gain.
  finish(peak: number, cutoff: number, reference = 0) {
    const low = 1 - Math.exp(-tau * 26 / this.rate), high = 1 - Math.exp(-tau * cutoff / this.rate)
    let top = reference
    for (const data of [this.l, this.r]) {
      let rumble = 0, air = 0
      for (let i = 0; i < data.length; i++) {
        rumble += low * (data[i] - rumble)
        air += high * (data[i] - rumble - air)
        data[i] = air * Math.min(1, (data.length - 1 - i) / (.009 * this.rate))
        top = Math.max(top, Math.abs(data[i]))
      }
    }
    if (top) {
      const gain = peak / top
      for (let i = 0; i < this.l.length; i++) {
        this.l[i] *= gain
        this.r[i] *= gain
      }
    }
    return this.audio
  }
}
