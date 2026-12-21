import type { Venue } from '../story'
import { random, tau } from './ear'

// Early paths in extra metres travelled, then diffuse T60, high-frequency
// rolloff and return level. Close water and a remote bank at the lagoon;
// no ceiling above the deck; cloth, earth and roots below the forest.
type Space = [paths: number[], seconds: number, cutoff: number, returnLevel: number]
const spaces: Record<Venue, Space> = {
  nursery: [[2.6,4.2,6.1,7.7,11.5,17.4], .64, 3580, .125],
  garden:  [[4,11,24,39], .72, 2460, .054],
  london:  [[6,15,19,28,37,56], 1.23, 4020, .14],
  roofs:   [[7,26,54,97], 1.32, 3300, .059],
  wind:    [[18,33,87], .86, 1640, .038],
  island:  [[14,33,79,135,254,372], 2.77, 2770, .135],
  trail:   [[4,11,21,45,56], 1.07, 1950, .08],
  glade:   [[7,13,23,31,41,74], 1.29, 2540, .094],
  gulch:   [[8,17,27,63,122,201], 2.16, 4300, .16],
  canopy:  [[3,9,20,72], .92, 1650, .055],
  burrow:  [[1.6,3.8,4.9,7.5,11,19], .48, 1910, .111],
  lagoon:  [[1.3,16,28,49,82,103], 1.86, 4890, .141],
  ship:    [[1.9,6,11,16,28], .82, 3460, .109],
}

function impulse(c: AudioContext, place: Venue) {
  const [paths, time, cutoff, wet] = spaces[place], rate = c.sampleRate
  const room = c.createBuffer(2, Math.ceil(time * rate), rate)
  const dice = random(paths.length * 173 + cutoff)
  const wall = 1 - Math.exp(-tau * cutoff / rate), bass = 1 - Math.exp(-tau * 470 / rate)
  const onset = Math.round(rate * paths[1] / 343)
  const loss = .001 ** (1 / (room.length - onset))
  for (let i = 0; i < 2; i++) {
    const ear = room.getChannelData(i)
    let cloud = 0, dark = 0, energy = 0, decay = 1
    // The high bands decay twice as fast as the low. Independent late
    // fields, following a few sharply localised returns from real surfaces.
    for (let j = onset; j < ear.length; j++) {
      cloud += wall * (dice() - .5 - cloud)
      dark += bass * (cloud - dark)
      ear[j] = (dark + (cloud - dark) * decay) * decay * Math.min(1, (j - onset) / (rate * .024))
      energy += ear[j] ** 2
      decay *= loss
    }
    const scale = wet / Math.sqrt(energy)
    for (let j = onset; j < ear.length; j++) ear[j] *= scale
    for (const [k, metres] of paths.entries()) {
      const near = k % 2 === i
      const start = Math.round(rate * (metres / 343 + (near ? 0 : .00051)))
      let amount = wall * wet * (near ? 1.16 : .78) * .78 ** k
      for (let j = start; j < start + 36; j++) {
        ear[j] += amount
        amount *= 1 - wall
      }
    }
  }
  return room
}

type Line = { gain: GainNode; when: number; sustained: boolean; fading: boolean }

// Only the score enters this bus; narration never passes through it. A
// room belongs to exactly one uninterrupted stretch of the current visit.
export function space(c: AudioContext, bed: GainNode, venue: Venue) {
  const mix = c.createGain(), out = c.createGain(), walls = c.createConvolver?.()
  if (walls) {
    walls.normalize = false
    walls.channelCount = 1
    walls.channelCountMode = 'explicit'
    walls.buffer = impulse(c, venue)
    mix.connect(walls).connect(out)
  }
  mix.connect(out).connect(bed)

  const live = new Map<AudioBufferSourceNode, Line>()
  let closed = false

  function disconnect() {
    mix.disconnect()
    out.disconnect()
    if (walls) {
      walls.disconnect()
      walls.buffer = null
    }
  }

  function release(source: AudioBufferSourceNode) {
    const wire = live.get(source)
    if (!wire) return
    live.delete(source)
    source.onended = null
    source.disconnect()
    source.buffer = null
    wire.gain.disconnect()
    if (!live.size && closed) disconnect()
  }

  // A short de-click for anything actually sounding. Discard queued bars
  // immediately, even on devices whose clock is no longer advancing.
  function cut(all: boolean) {
    const now = c.currentTime, running = c.state === 'running'
    for (const [source, wire] of live) {
      if ((!all && !wire.sustained) || (wire.fading && running)) continue
      const fade = running && wire.when <= now
      wire.fading = true
      if (fade) wire.gain.gain.setTargetAtTime(0, now, .003)
      source.stop(now + (fade ? .021 : 0))
      if (!fade) release(source)
    }
  }

  return {
    play(buffer: AudioBuffer, downbeat?: number, level = 1, direct = false) {
      const now = c.currentTime, when = Math.max(now, downbeat ?? now)
      const offset = when - (downbeat ?? when)
      if (closed || offset >= buffer.duration) return
      const gain = c.createGain(), source = c.createBufferSource()
      const sustained = downbeat !== undefined
      live.set(source, { gain, sustained, when, fading: false })
      try {
        source.buffer = buffer
        source.onended = () => release(source)
        gain.gain.value = offset ? 0 : level
        if (offset) gain.gain.setTargetAtTime(level, when, .006)
        source.connect(gain).connect(direct ? out : mix)
        source.start(when, offset)
      } catch (error) {
        release(source) // start failed; there won't be an ended event
        throw error
      }
    },
    distance(value: number) {
      for (const wire of live.values()) {
        if (wire.sustained && !wire.fading) wire.gain.gain.setTargetAtTime(value, c.currentTime, .056)
      }
    },
    rest() { cut(false) },
    stop() {
      if (closed) return
      closed = true
      if (!live.size) return disconnect()
      if (c.state === 'running') out.gain.setTargetAtTime(0, c.currentTime, .003)
      cut(true)
    },
  }
}
