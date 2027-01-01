import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { lineAt } from '../../src/volumes/contract.ts'
import { sheets } from '../../src/volumes/peter-pan/audio.ts'
import { effect, measure, render, type Effect } from '../../src/volumes/peter-pan/audio/render.ts'
import { score as rabbitScore, sound as rabbitSound } from '../../src/volumes/peter-rabbit/audio.ts'
import { settings as rabbitVisits } from '../../src/volumes/peter-rabbit/story.ts'
import { cursor, twoMinutes, type Cut, type Edit, type Music } from './score.ts'

const rate = 48000
const samples = (seconds: number) => Math.round(seconds * rate)

// The app's instruments only need the sample allocator, not a real-time
// audio device. Let their notes ring across edits at their original tempo.
const studio = {
  sampleRate: rate,
  createBuffer(channels: number, length: number) {
    const data = Array.from({ length: channels }, () => new Float32Array(length))
    return { length, numberOfChannels: channels, getChannelData: (i: number) => data[i] }
  },
} as unknown as AudioContext

// Invert the same word clock as the camera. A sword clash may land
// between words or in a paragraph split over several caption cues.
function when(cut: Cut, line: number) {
  let start = 0, end = cut.seconds
  while (end - start > .0001) {
    const mid = (start + end) / 2
    if (cursor(cut, mid).line < line) start = mid
    else end = mid
  }
  return cut.start + end
}

// Potter's score uses fractional paragraphs. Take only the notes actually
// crossed in this excerpt: three different shots share the same tool-shed.
export function rabbitCues(cut: Cut) {
  const from = cursor(cut, 0).line, to = cursor(cut, cut.seconds).line
  return rabbitScore.flatMap(([paragraph, kind, hz]) => {
    const line = lineAt(1, paragraph)
    return line >= from && line <= to ? [{ at: when(cut, line), kind, hz }] : []
  })
}

function voice(cut: Cut, work: string) {
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', join(work, `${cut.key}.wav`),
    '-ar', String(rate), '-ac', '1', '-f', 'f32le', '-'], { maxBuffer: samples(11) * 4 })
  const data = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.length / 4)
  const rms = Math.sqrt(data.reduce((sum, v) => sum + v * v, 0) / data.length)
  if (!(rms > .0001) || Math.abs(data.length / rate - cut.duration) > .01) {
    throw new Error(`Silent or wrong length: ${cut.key}.wav`)
  }
  return data.map(v => v * .08 / rms)
}

export function mix(edit: Edit, work: string) {
  const stereo = new Float32Array(samples(twoMinutes) * 2)
  function play(sound: AudioBuffer, start: number, gain = 1, until = twoMinutes) {
    const at = samples(start)
    const length = Math.min(sound.length, samples(until) - at, stereo.length / 2 - at)
    for (let side = 0; side < 2; side++) {
      const channel = sound.getChannelData(sound.numberOfChannels === 1 ? 0 : side)
      for (let i = 0; i < length; i++) {
        stereo[2 * (at + i) + side] += gain * channel[i] * Math.min(1, (length - i) / samples(.08))
      }
    }
  }
  function music(start: number, parts: Music = [], until = twoMinutes) {
    for (const [part, bars, peak, first = 0] of parts) {
      for (let i = 0; i < bars && start + i * measure(part) < until; i++) {
        const sound = render(studio, { part, peak, line: start, pan: .07 }, first + i)
        play(sound, start + i * measure(part), 1, until)
      }
    }
  }
  function hit(start: number, sound: Effect, peak: number) {
    play(effect(studio, { sound, peak, pan: 0, line: start }), start)
  }

  music(0, edit.overture)
  hit(.96, 'cloth', 85)
  hit(2.38, 'cards', 87)
  hit(4.2, 'breeze', 87)
  hit(twoMinutes - 1.48, 'cloth', 80)
  hit(twoMinutes - .9, 'thud', 90)
  for (const cut of edit.shots) {
    music(cut.start, cut.music)
    if (edit.id === 'peter-rabbit') {
      const visit = rabbitVisits[cut.chapter][cut.setting]
      if (visit.ambience !== 'hall') {
        const air = rabbitSound(studio, 'air', 137 + visit.start)
        for (let t = 0; t < cut.seconds; t += air.length / rate) {
          play(air, cut.start + t, 1.2, cut.start + cut.seconds)
        }
      }
      for (const { at, kind, hz } of rabbitCues(cut)) {
        play(rabbitSound(studio, kind, hz), at, kind === 'knock' ? 2.2 : 3.7)
      }
    }
    if (edit.id !== 'peter-pan') continue
    const { cues, music: passages } = sheets[cut.chapter]
    const a = cursor(cut, 0).line, b = cursor(cut, cut.seconds).line
    for (const cue of cues) {
      if (cue.line > a && cue.line <= b) play(effect(studio, cue), when(cut, cue.line), 4)
    }
    for (const cue of passages) {
      if (cue.line > b || cue.end.line <= a) continue
      const start = when(cut, cue.line), end = when(cut, cue.end.line)
      music(start, [[cue.part, Math.ceil((end - start) / measure(cue.part)), cue.peak * 4]], end)
    }
  }

  // Duck the bed around each actual take, with a short attack and a
  // slower release. Keep the dry voice in the centre of the stereo image.
  for (const cut of edit.shots) {
    const data = voice(cut, work)
    const start = samples(cut.start + cut.lead)
    for (let i = -samples(.18); i < data.length + samples(.36); i++) {
      const gain = .51 + .49 * Math.max(0, -i / samples(.18), (i - data.length) / samples(.36))
      const pos = (start + i) * 2
      for (const j of [pos, pos + 1]) stereo[j] = stereo[j] * gain + (data[i] ?? 0)
    }
  }
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', String(rate), '-ac', '2', '-i', '-',
    '-af', `highpass=f=45,loudnorm=I=-15:TP=-1.8:LRA=8,afade=t=out:st=${twoMinutes - .6}:d=0.6`,
    '-ar', String(rate), '-c:a', 'pcm_s24le', join(work, 'mix.wav')], { input: Buffer.from(stereo.buffer) })
}
