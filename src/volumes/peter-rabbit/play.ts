import type { Stage } from '../../world/stage'
import { clamp, mix } from '../../cast/interpolation'
import type { Visit } from './story'
import tale from './text.json' with { type: 'json' }

export { mix, ramp as u, ease, hold, peak as pulse, turn } from '../../cast/interpolation'

export interface Play {
  cues: [paragraph: number, direction: string][]
  sample(p: number, t: number): void
  finish?(p: number, t: number): void
}

/** Anchor to the words, including the space at a caption break. */
export function at(paragraph: number, phrase: string) {
  const prose = tale[0][paragraph - 1]
  const offset = prose.indexOf(phrase)
  if (offset < 0) throw new Error(`Missing mark in Peter Rabbit ${paragraph}: ${phrase}`)
  return Math.round((paragraph + offset / prose.length) * 1e9) / 1e9
}

// Share the four consonant attacks between the hoe blade and its sound.
export const scrapes = [at(27,'scr-r-ritch'),at(27,'scratch'),at(27,'scratch, scritch'),at(27,'scritch.')]

// A little under fifteen characters per second for breathing, fluttering
// and footfalls. This is a measure *of the text*, not a second clock.
const starts = [0]
for (const prose of tale[0]) starts.push(starts.at(-1)! + prose.length / 14.5)
export function phase(p: number) {
  const i = Math.floor(clamp(p, 1, tale[0].length))
  return mix(starts[i - 1], starts[i], clamp(p - i))
}

export function rehearse(s: Stage, v: Visit, build: (s: Stage, v: Visit) => Play) {
  // The shared actor loader registers pose and fitting callbacks while the
  // set loads. First place the principals, then solve the current joints,
  // then let props change hands. No preceding sample is required.
  const actors: ((t: number, line: number) => void)[] = []
  const details: typeof actors = []
  const script: Stage['script'] = {
    cues: [], actors, details,
    sample(line) {
      const p = clamp(Math.round((line - 10000) * 1e9) / 1e9, v.start, v.end)
      const t = phase(p)
      play.sample(p, t)
      for (const pose of actors) pose(t, line)
      for (const apply of details) apply(t, line)
      play.finish?.(p, t)
    },
  }
  s.script = script
  const play = build(s, v)
  script.cues = play.cues
}
