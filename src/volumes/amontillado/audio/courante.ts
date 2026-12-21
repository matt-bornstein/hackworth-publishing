import { phase } from '../phrasing'
import { Take, type chamber } from './acoustics'
import { tambourine } from './foley'
import { bars, measure, quaver, strains, trill } from './score'

const tau = Math.PI * 2

// Synthesize one cycle of bridge force. Finite bow width cuts notches in
// the string spectrum; the air cavity, body modes and bridge hill weight
// the remaining partials. Vary the point of contact with each bow change.
function bridge(t: Take, player: number, hz: number) {
  const wave = new Float32Array(257)
  const body = [1, .94, .37, 1][player], reed = player === 3
  const width = .067 + .046 * t.dice()
  let energy = 0
  for (let n = 1; n < 128 && n * hz < Math.min(9300, t.rate * .44); n++) {
    const f = n * hz / body
    const resonance = (at: number, span: number) => 1 / (1 + ((f - at) / span) ** 2)
    const shell = reed ? .32 + 1.68 * resonance(1370, 520)
      : .44 + .65 * resonance(281, 38) + resonance(465, 74) +
        .81 * resonance(554, 67) + .57 * resonance(975, 195) + .94 * resonance(2560, 740)
    const area = Math.PI * width * n
    const partial = shell * (reed ? Math.sin(area) * 2 : Math.sin(area) / area) / n ** .81
    energy += .5 * partial * partial
    const shift = .36 * Math.atan((f - 542) / 74) + .13 * t.dice()
    for (let j = 0; j < 256; j++) wave[j] += partial * Math.sin(tau * j * n / 256 + shift)
  }
  const gain = .46 / Math.sqrt(energy)
  for (let j = 0; j < 256; j++) wave[j] *= gain
  wave[256] = wave[0]
  return wave
}

function note(t: Take, player: number, midi: number, at: number, seconds: number, accent: number) {
  const reed = player === 3, bass = player === 2
  const hz = 415 * 2 ** ((midi - 69 + .067 * (t.dice() - .5)) / 12)
  const wave = bridge(t, player, hz)
  const speed = 256 * hz / t.rate, vibrato = tau * (4.8 + t.dice())
  const attack = (bass ? .035 : .014) + .018 * t.dice()
  const sustain = seconds * (reed ? .96 : .84 + .12 * t.dice())
  const tail = bass ? .113 : .066
  const level = accent * [.79, .49, .76, .27][player]
  let position = 0, grain = 0, slip = -.008
  const settle = Math.exp(-1 / (.022 * t.rate))
  t.add(at, [.25, .41, .16, .51][player], level, sustain + tail, i => {
    const s = i / t.rate
    const bow = Math.min(1, s / attack, (sustain + tail - s) / tail)
    const motion = Math.sin(vibrato * s) * Math.min(1, s * 3.5)
    const noise = t.dice() - .5
    grain += .33 * (noise - grain)
    slip *= settle
    const index = Math.floor(position)
    const x = wave[index] + (position - index) * (wave[index + 1] - wave[index])
    position = (position + speed * (1 + slip + .0028 * motion + .005 * grain)) % 256
    const rosin = grain * (reed ? .09 : .14 - 61 * slip)
    return (x + rosin) * bow * (1 + .045 * motion - .13 * s / sustain)
  })
}

/** Render just one measure plus its releases, not a score-sized sample
 * library. The next bar can be queued on the audio clock before this ends. */
function playBar(c: AudioContext, index: number) {
  const t = new Take(c, measure + .14, 1778 + index * 991)
  const { voices, drum } = bars[index]
  for (const [player, part] of voices.entries()) {
    for (const { i, pitch, beats, accent, neighbour } of part) {
      const time = quaver * i + t.dice() * .013 + (i % 2 ? .008 : 0)
      const force = accent * (.91 + .14 * t.dice())
      if (neighbour) {
        // A short upper-note trill resolving on the written note.
        for (let j = 0; j < 3; j++) {
          note(t, player, j === 1 ? pitch : neighbour, time + j * trill, trill, force * .87)
        }
        note(t, player, pitch, time + 3 * trill, beats * quaver - 3 * trill, force)
      } else note(t, player, pitch, time, beats * quaver, force)
    }
  }
  for (const { i, accent } of drum) {
    tambourine(t, i === 5 ? i * quaver : i * quaver + .013 + .012 * t.dice(), accent)
  }
  return t.finish(.056, 4920, 2.18)
}

// Listen through the bustle in three glimpses. Leave the repeated cries of
// "Amontillado!" alone. Once in earshot, the players keep their own tempo;
// a stretched word or changing frame rate mustn't bend their pitch.
export function courante(c: AudioContext) {
  let strain: typeof strains[number] | undefined
  let origin: number | undefined
  let last = 0, paused = 0, next = 0, level = -1
  return {
    hold() {
      if (origin !== undefined) paused = Math.max(0, c.currentTime - origin)
      origin = undefined
    },
    follow(p: number, room: () => ReturnType<typeof chamber>) {
      const part = strains.find(a => p >= a.start && p < a.end)
      if (!part) {
        if (strain && origin !== undefined) room().distance(0)
        strain = origin = undefined
        return
      }
      const cursor = phase(p)
      if (part !== strain || origin === undefined) {
        const offset = part === strain && Math.abs(cursor - last) < .24 ? paused : cursor - phase(part.start)
        origin = c.currentTime + .035 - offset
        next = 0
        strain = part
        level = -1
      }
      last = cursor
      const gain = part.level * Math.min(1, (part.end - p) / (part.end - part.fade))
      if (Math.abs(level - gain) > .01) {
        level = gain
        room().distance(level)
      }
      // A dropped frame can skip whole measures. Never render expired bars.
      next = Math.max(next, Math.floor((c.currentTime - origin) / measure))
      const downbeat = origin + next * measure
      if (next < part.count && downbeat <= c.currentTime + 1.2) {
        room().play(playBar(c, part.first + next), downbeat)
        next++
      }
    },
  }
}
