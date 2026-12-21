import { lineAt } from '../contract'
import { settings } from './story'
import { ease, mix, phase } from './time'
import { flight } from './audio/flight'
import { island } from './audio/island'
import { parting } from './audio/parting'
import { returnHome } from './audio/return'
import type { PassageCue } from './audio/page'
import { effect, measure, render } from './audio/render'
import { space } from './audio/space'

export const sheets = [...flight, ...island, ...parting, ...returnHome]

type Playing = { cue: PassageCue; origin: number; next: number; level: number }
type Bookmark = { cue: PassageCue; time: number; offset: number }

/** The shared reader calls this in audio-only mode too. Contacts belong
 * to the text. Music keeps its own metre between two text anchors; it must
 * not change pitch or speed every time the narrator stretches a vowel. */
export function soundtrack(c: AudioContext, bed: GainNode, opening: number) {
  const chapter = Math.floor(opening / 10000)
  const visit = settings[chapter - 1].find(v => v.line === opening)!
  const end = lineAt(chapter,visit.end), sheet = sheets[chapter - 1]
  const cues = sheet.cues.filter(cue => cue.line >= opening && cue.line < end)
  const passages = sheet.music.filter(cue => cue.line < end && cue.end.line > opening)
  let room: ReturnType<typeof space> | undefined
  const stage = () => room ??= space(c,bed,visit.venue)
  let previous: { line: number; time: number; now: number } | undefined
  let active: Playing | undefined, paused: Bookmark | undefined, closed = false

  function hold() {
    if (active && previous) {
      paused = { cue:active.cue, time:previous.time, offset:Math.max(0,c.currentTime-active.origin) }
    }
    previous = active = undefined
    room?.stop()
    room = undefined
  }

  function conduct(line: number, time: number, now: number) {
    const cue = passages.find(m => line >= m.line && line < m.end.line)
    if (cue !== active?.cue) {
      room?.rest()
      active = undefined
    }
    if (!cue) {
      paused = undefined
      return
    }
    const duration = measure(cue.part), joining = !active
    if (!active) {
      const resume = paused?.cue === cue && Math.abs(time - paused.time) < .12
      const crossing = previous && previous.line < cue.line && time - cue.time < .21
      const offset = resume ? paused!.offset : crossing ? 0 : Math.max(0,time - cue.time)
      paused = undefined
      active = { cue, origin:now - offset, next:Math.floor(offset / duration), level:-1 }
    }
    const level = mix(cue.enter,cue.leave,ease(time,cue.time,cue.end.time))
    if (Math.abs(level - active.level) > .008) {
      active.level = level
      room?.distance(level)
    }
    // Skip expired measures on a late frame. Only one future downbeat
    // can be queued, and neither its attack nor its release survives a cut.
    active.next = Math.max(active.next, Math.floor((now - active.origin) / duration))
    const start = active.next * duration
    if (active.origin + start <= now + .86) {
      const bus = stage(), buffer = render(c,cue,active.next++)
      // Don't shave the hammer or the first tick off a cold start. Time
      // spent making the first print isn't part of the requested offset.
      if (joining) active.origin += c.currentTime - now + .006
      bus.play(buffer, active.origin + start, level, cue.part === 'applause')
    }
  }

  return {
    stop() {
      closed = true
      hold()
      paused = undefined
    },
    follow(line: number, playing: boolean) {
      if (closed) return
      if (!playing || c.state !== 'running' || !(line >= opening && line < end)) return hold()
      if (previous?.line === line) return
      const time = phase(chapter,line - chapter * 10000), now = c.currentTime
      if (previous) {
        const distance = time - previous.time
        if (distance < 0 && distance > -.04) return // sub-word jitter
        if (distance < 0 || distance > Math.min(3.5,.72 + 2.5 * (now - previous.now))) {
          hold() // also catch discontinuities without a paused preview
          paused = undefined
        } else {
          // An impact must actually be crossed. No replay on direct entry,
          // and no rolling a backlog of old sounds into the current word.
          const cue = cues.findLast(mark => mark.line <= line)
          if (cue && cue.line > previous.line && time - cue.time < .81) {
            stage().play(effect(c,cue))
          }
        }
      }
      conduct(line,time,now)
      previous = { line, time, now }
    },
  }
}
