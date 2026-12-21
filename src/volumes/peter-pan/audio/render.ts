import { action, ticks } from './action'
import { calls, clap } from './calls'
import { Print, timber } from './ear'
import { homeNotes, homeBar } from './home'
import { barTime, playMusic, type TuneName } from './music'
import { creak, objects } from './objects'
import { piano } from './voices'
import { gust, wash, weather } from './weather'

export const effects = { ...objects, ...weather, ...calls, ...action }
export type Effect = keyof typeof effects
export type Part = TuneName | 'home' | 'return' | 'wind' | 'water' | 'ship' | 'clock' | 'ticking' | 'applause'
type Placement = { pan: number; peak: number; line: number }

export function effect(c: AudioContext, { sound, line, pan, peak }: Placement & { sound: Effect }) {
  const [length, play, cutoff = 10400] = effects[sound]
  const t = new Print(c, length, Math.round(100003 * line))
  play(t,pan)
  return t.finish(peak / 1000, cutoff)
}

// Work one measure at a time, including releases which cross the bar line.
// No persistent beds or sample cache; the quiet stretches really are quiet.
export function measure(part: Part) {
  switch (part) {
    case 'home': case 'return': return homeBar
    case 'wind': return 3.8
    case 'ship': case 'water': return 4.3
    case 'clock': case 'ticking': return 2
    case 'applause': return 2.4
    default: return barTime(part)
  }
}

export function render(c: AudioContext, { part, line, pan, peak }: Placement & { part: Part }, bar: number) {
  const seed = Math.round(line * 100003) + bar * 7919
  const duration = measure(part), level = peak / 1000
  const print = (release: number) => new Print(c,duration + release,seed)
  switch (part) {
    case 'clock':
    case 'ticking': {
      const t = print(0)
      ticks(t, pan, part === 'ticking')
      return t.finish(level,part === 'clock' ? 1340 : 4020,1.1)
    }
    case 'applause': {
      // Heard *through the roof* from separate, sleeping houses. Do not
      // put this sound in the burrow's reverb: it stops on a word in XIII.
      const t = print(.12)
      for (let j = 0; j < 27; j++) {
        const side = (t.dice() - .5) * 1.83, force = .37 + .63 * t.dice()
        const pulse = .28 + .23 * t.dice()
        const entrance = j ? t.dice() * (bar ? pulse : .035 * j) : 0
        for (let at = entrance; at < duration; at += pulse * (.88 + .24 * t.dice())) {
          clap(t,at,side,force)
          clap(t,at+.071,-side,.16*force)
        }
      }
      return t.finish(level,2780,2.3)
    }
    case 'wind': {
      const t = print(1.14)
      gust(t,0,pan,1,4.87)
      gust(t,.84,-pan,.48,2.4 + .81*t.dice())
      return t.finish(level,2170)
    }
    case 'ship':
    case 'water': {
      const t = print(1.28)
      const side = bar % 2 ? pan : -pan
      wash(t,0,side,1,3.1 + .41*t.dice())
      wash(t,1.78,-side,.87,3.7)
      if (part === 'ship') {
        creak(t,.28+t.dice(),pan,.79,126+27*t.dice())
        t.hit(2.23+t.dice(),-pan,.61,timber,196,.27)
        gust(t,1,pan,.52,4.3)
      }
      return t.finish(level,3720)
    }
    case 'home':
    case 'return': {
      const t = print(1.16)
      const notes = homeNotes(bar,part === 'return')
      for (const hand of ['left','right'] as const) {
        for (const { at,key,touch,length } of notes[hand]) {
          piano(t,at+t.dice()*.009,pan,key,touch*(.92+t.dice()*.11),length)
        }
      }
      return t.finish(level,2840,.88)
    }
    default: {
      const t = print(1.14)
      playMusic(t,part,bar,pan)
      return t.finish(level,4280,part === 'shanty' || part === 'jig' ? 2.12 : 1.24)
    }
  }
}
