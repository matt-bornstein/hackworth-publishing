import text from '../text.json' with { type: 'json' }
import { flight } from './flight'
import { island } from './island'
import { parting } from './parting'
import type { Part } from './parts'
import { returnHome } from './return'

const score = [...flight, ...island, ...parting, ...returnHome]

// All offsets are UTF-16 indices into the original paragraph. In
// particular don't strip quotes, expand abbreviations or reflow songs
// before taking the positions: scriptPosition includes those characters.
export interface Word {
  key: string
  start: number
  end: number
  accent: boolean
  after: string
}

export interface Line extends Pick<Part, 'who' | 'tone' | 'mimic'> {
  words: Word[]
  start: number
  end: number
}

function keyOf(word: string) {
  return word.toLowerCase().replaceAll('’', "'")
}

function phrase(part: Part, words: string, offset: number, where: string): Line {
  if (part.interruptAt) {
    const cut = words.indexOf(part.interruptAt)
    if (cut < 0) throw new Error(`Missing song break at ${where}`)
    words = words.slice(0, cut).trimEnd()
  }
  const accents = part.stress?.map(keyOf)
  // Keep apostrophes *inside* words. Single quotes around a speech
  // within a speech don't change the actor; o’ and wi’ are elisions.
  const tokens = Array.from(words.matchAll(/(?:o|wi)’(?=\s)|[\p{L}\d]+(?:[-’'][\p{L}\d]+)*/giu))
  const track = tokens.map(({0: word, index}, i) => {
    const key = keyOf(word)
    return {
      key, start:offset + index, end:offset + index + word.length,
      accent:accents?.includes(key) ?? false,
      after:words.slice(index + word.length, tokens[i+1]?.index),
    }
  })
  if (!track.length || accents?.some(key => !track.some(w => w.key === key))) {
    throw new Error(`Missing word or accent at ${where}`)
  }
  return {who:part.who, tone:part.tone, mimic:part.mimic, words:track, start:track[0].start, end:offset + words.length}
}

function paragraph(source: string, chapter: number, n: number) {
  const where = `${chapter + 1}:${n}`
  const parts = score[chapter][n] ?? []
  const quoted = Array.from(source.matchAll(/“([^“”]*)”/gu))
  const lines: Line[] = []
  let i = 0
  for (const part of parts) {
    if (part?.unquoted) {
      const start = source.indexOf(part.unquoted)
      if (start < 0 || start !== source.lastIndexOf(part.unquoted)) throw new Error(`Check cue at ${where}`)
      lines.push(phrase(part, part.unquoted, start, where))
    } else {
      const span = quoted[i++]
      if (!span) throw new Error(`Extra direction at ${where}`)
      if (part) lines.push(phrase(part, span[1], span.index + 1, where))
    }
  }
  if (i !== quoted.length || i * 2 !== (source.match(/[“”]/gu)?.length ?? 0)) {
    throw new Error(`Unassigned speech at ${where}`)
  }
  return {length:source.length, lines}
}

export const dialogue = text.map((chapter, c) => chapter.map((p, i) => paragraph(p, c, i+1)))
