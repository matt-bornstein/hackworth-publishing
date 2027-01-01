import type { VolumeId, VolumeVisit } from './contract'

// Cutoff in Hz, depth of sweep, period of the gust / swell, and level.
const air = {
  sea:    [920, 665, 8.9, .052],
  garden: [1400, 352, 13, .024],
  street: [637, 286, 6.4, .042],
  wind:   [630, 430, 11, .048],
  engine: [208, 25, 4.8, .029],
  space:  [349, 94, 17, .009],
  hall:   [487, 31, 12, .016],
  depths: [316, 162, 10.5, .047],
} satisfies Record<VolumeVisit['ambience'],number[]>

// Small original figures for the rooms where music is actually heard.
// Voices, audio clocks and the on/off switch belong to the shared player.
type Phrase = [seconds: number, root: number, steps: number[], wave: OscillatorType]
const themes: Record<Exclude<VolumeId,'amontillado' | 'peter-pan' | 'peter-rabbit'>,Phrase> = {
  leagues: [7.7, 48, [0,7,12,15,19,17,14,7], 'sine'],
  'time-machine': [6.4, 52, [0,12,7,16,14,11,7,4], 'triangle'],
}

type StopSources = (() => void) & { follow?(line: number, playing: boolean): void }
type Track = { follow(line: number, playing: boolean): void; stop(): void }
type Production = { soundtrack(c: AudioContext, bed: GainNode, opening: number): Track }

// Keep the instrument shop out of the shelf and the stage out of audio-only
// playback. While the chunk loads, retain one position, never a queue of hits.
function theatre(c: AudioContext, bed: GainNode, opening: number, production: Promise<Production>): StopSources {
  let track: Track | undefined
  let closed = false, line = opening, playing = false
  function stop() {
    closed = true
    track?.stop()
    track = undefined
  }
  stop.follow = (at: number, active: boolean) => {
    line = at
    playing = active
    // A device or buffer allocation failure must not break the paint loop.
    try { track?.follow(line, playing) }
    catch { stop() }
  }
  void production.then(({ soundtrack }) => {
    if (closed) return
    track = soundtrack(c, bed, opening)
    track.follow(line, playing)
  }).catch(stop) // Optional sound must never interrupt the reading.
  return stop
}

export function soundscape(c: AudioContext, noise: AudioBuffer, bed: GainNode,
  visit: VolumeVisit, inside: boolean, music: boolean): StopSources {
  const { ambience,volume } = visit
  if (volume === 'amontillado') return theatre(c, bed, visit.line, import('./amontillado/audio'))
  if (volume === 'peter-pan') return theatre(c, bed, visit.line, import('./peter-pan/audio'))
  if (volume === 'peter-rabbit') return theatre(c, bed, visit.line, import('./peter-rabbit/audio'))
  const submerged = visit.horizon==='underwater'
  const rain = visit.light==='rain' && !submerged
  const [pitch,sweep,period,level] = air[ambience]
  const source = c.createBufferSource(), wind = c.createBiquadFilter()
  const volumeKnob = c.createGain(), modulation = c.createOscillator(), depth = c.createGain()
  source.buffer = noise
  source.loop = true
  wind.type = ambience==='engine' || ambience==='space' ? 'bandpass' : 'lowpass'
  wind.frequency.value = rain ? 2100 : pitch
  volumeKnob.gain.value = (rain ? .047 : level) * (inside && ambience!=='hall' ? .54:1)
  depth.gain.value = rain ? 166 : sweep
  modulation.frequency.value = 1/period
  modulation.connect(depth).connect(wind.frequency)
  source.connect(wind).connect(volumeKnob).connect(bed)
  modulation.start()
  source.start()

  function note(hz: number, at: number, duration: number, peak: number, wave: OscillatorType='sine', attack=.02) {
    const voice=c.createOscillator(), env=c.createGain(), start=c.currentTime+at
    voice.type=wave
    voice.frequency.value=hz
    env.gain.setValueAtTime(0,start)
    env.gain.linearRampToValueAtTime(peak,start+attack)
    env.gain.exponentialRampToValueAtTime(.00001,start+duration)
    voice.connect(env).connect(bed)
    voice.start(start)
    voice.stop(start+duration+.01)
  }

  const [seconds,root,steps,wave] = themes[volume]
  let measure = 0
  const musicBox = () => {
    if (c.state!=='running') return
    const base = root+[0,-5,-2,0][measure++%4]
    // The throb of a hull or the two escapement clicks in Richmond.
    // Keep the bed below the reading.
    if (ambience==='engine') {
      note(49.5,0,seconds,.016,'sine',.56)
      note(99.6,0,seconds,.008,'sine',1.1)
    } else if (volume==='time-machine' && ambience==='hall') {
      for (let i=0;i<8;i++) note(i%2 ? 812 : 697,i*.8,.076,.008,'triangle',.002)
    } else if (ambience==='depths') {
      note(87,1.1,2.28,.012,'sine',.81)
      note(174.2,1.24,1.71,.006,'sine',.47)
    }
    if (!music) return
    const slow = seconds>6.5
    steps.forEach((step,i)=>{
      const hz=440*2**((base+step-69)/12), at=seconds*i/steps.length
      note(hz,at,slow?2.6:1.13,.012,wave,slow?.17:.018)
      if (i%2===0) note(hz/2,at,1.93,.008)
    })
  }
  musicBox()
  const interval=window.setInterval(musicBox,seconds*1000)
  return () => {
    window.clearInterval(interval)
    source.stop(c.currentTime+.37)
    modulation.stop(c.currentTime+.37)
  }
}
