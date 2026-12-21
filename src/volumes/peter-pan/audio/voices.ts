import { bronze, pitch, Print, tau, timber } from './ear'

// Tink's four-note retort *is* a word. Keep its intervals when she's
// shouting from a branch, behind the curtain, or whispering in XIII.
export const retort = [86, 90, 88, 81]

export function chime(t: Print, at: number, pan: number, keys: number[], pace = .122, drift = .04) {
  for (const [i, key] of keys.entries()) {
    const a = at + pace * i + t.dice() * .012, side = pan + i * drift
    const force = i === keys.length - 1 ? .87 : i % 2 ? .55 : 1
    t.rub(a, side, force * .42, .016, 900, 7200)
    t.hit(a + .001, side, force, bronze, pitch(key + .043 * t.dice()), .88 + .35 * t.dice())
  }
}

// Resonant bands for the mouth or pipe. These are open vowels, breaths
// and animal calls only. All *words* remain with the reader.
const colours = {
  hum:   [[290,75,1],[840,190,.25],[1760,380,.06]],
  crew:  [[540,150,1],[1040,240,.68],[2380,470,.24]],
  choir: [[470,160,1],[1210,280,.46],[2800,420,.12]],
  pipe:  [[710,590,1],[2180,420,.12]],
  bark:  [[380,160,1],[870,270,.79],[1640,415,.38]],
  howl:  [[615,220,1],[1100,340,.51],[2080,570,.21]],
  call:  [[790,230,1],[1580,310,.79],[2850,460,.45]],
  duck:  [[990,165,1],[1520,390,.78],[2680,370,.26]],
}
type Colour = keyof typeof colours

// A tiny band-limited wavetable per utterance. Limit harmonics at the
// *higher* end of a slide. Stopped reeds favour odd partials and sound
// mostly their fundamental; the glottal source has a much brighter edge.
function cycle(t: Print, colour: Colour, f: number, upper: number) {
  const data = new Float32Array(257)
  let power = 0
  for (let n = 1; n <= 72 && n * upper < Math.min(.42 * t.rate, 6200); n++) {
    let gain = .08
    for (const [center, width, weight] of colours[colour]) {
      gain += weight / (1 + ((n * f - center) / width) ** 2)
    }
    if (colour === 'pipe') gain *= n === 1 ? 1 : n % 2 === 1 ? .46 : .23
    gain /= n ** (colour === 'hum' ? 1.28 : .89)
    power += gain * gain
    const phase = .44 * t.dice() + Math.atan((n * f - 970) / 220)
    for (let j = 0; j < 256; j++) data[j] += gain * Math.sin(tau * j * n / 256 + phase)
  }
  const scale = .73 / Math.sqrt(power)
  for (let j = 0; j < 256; j++) data[j] *= scale
  data[256] = data[0]
  return data
}

export function sing(t: Print, at: number, pan: number, gain: number, colour: Colour,
  seconds: number, hz: number, end = hz) {
  const pipe = colour === 'pipe', dog = colour === 'bark'
  const wave = cycle(t, colour, (hz + end) / 2, Math.max(hz,end))
  const attack = Math.min(seconds * .19, pipe ? .028 : dog ? .009 : .086)
  const release = Math.min(seconds * .31, pipe ? .093 : dog ? .14 : .162)
  const speed = 256 / t.rate, rate = tau * (dog ? 31 : 4.6 + t.dice())
  const shake = dog ? .048 : pipe ? .0028 : .0057
  const noise = dog ? .26 : colour === 'duck' ? .095 : .011
  const settle = Math.exp(-1 / (t.rate * .024))
  let phase = 0, breath = 0, catchUp = pipe ? .016 : -.038
  t.put(at, pan, gain, seconds, i => {
    const s = i / t.rate, u = s / seconds
    const strength = Math.min(1, s / attack, (seconds - s) / release)
    const sine = Math.sin(rate * s) * Math.min(1, u * 2.8)
    const fundamental = hz + (end - hz) * u * (2 - u)
    const index = Math.floor(phase)
    const voice = wave[index] + (phase - index) * (wave[index + 1] - wave[index])
    breath += .27 * (t.dice() * 2 - 1 - breath)
    catchUp *= settle
    phase = (phase + speed * fundamental * (1 + catchUp + shake * sine + noise * breath)) % 256
    return (voice + breath * noise) * strength * (1 + sine * (dog ? .25 : .071) - .12 * u)
  })
  if (pipe) {
    // A tongue attack against the rim and the air which misses the bore.
    t.rub(at, pan, gain * .4, attack * 3, 820, 7400, .28)
    t.rub(at, pan, gain * .14, seconds, 760, 5380, .36)
    t.bend(at + .008, pan, gain * .18, attack * 2.3, hz * 2.04, hz * 2, .4)
  }
}

// Mrs Darling's domestic upright. Hammer, key thump, multiple strings
// on one bridge. String stiffness stretches the high partials; the unisons
// go out of phase as the note dies, leaving a much softer after-ring.
export function piano(t: Print, at: number, pan: number, key: number, force: number, sustain: number) {
  const hz = pitch(key), side = pan + (key - 60) / 192
  const stiffness = .00013 + .000002 * Math.abs(key - 56)
  t.rub(at, side, .19 * force, .026, 470, 5400)
  t.hit(at, side, .093 * force, timber, 95 + t.dice() * 12, .13)
  for (let h = 1; h <= 12 && h * hz < .44 * t.rate; h++) {
    const f = hz * h * Math.sqrt((1 + stiffness * h * h) / (1 + stiffness))
    const bridge = .88 + .36 / (1 + ((f - 465) / 80) ** 2)
    const weight = force * bridge * Math.sin(Math.PI * h / 8.2) / h ** 1.38
    const life = (key < 57 ? 4.2 : 3.1) / (1 + .17 * h)
    for (const cents of h < 4 ? [-1.4, .12, 1.6] : [0]) {
      t.partial(at + (cents + 1.4) * .00027, side, weight * (h < 4 ? .36 : 1),
        f * 2 ** (cents / 1200), life, sustain)
    }
  }
}
