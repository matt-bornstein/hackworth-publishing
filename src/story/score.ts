// Line IDs locate the action in the source. A cue's chapter-relative index
// is the seek position; actual seconds come from the synthesized clip.
export type Caption = [line: number, text: string]
export type Cue = [line: number, index: number, text: string]

function lastAtOrBefore(times: number[], time: number) {
  let low = 0, high = times.length
  while (low + 1 < high) {
    const mid = (low + high) >>> 1
    if (times[mid] <= time) low = mid
    else high = mid
  }
  return low
}

export function score(
  chapters: readonly Caption[][],
  visits: readonly (readonly { line: number; title: string }[])[],
) {
  if (chapters.length !== visits.length) throw new Error('Reading and chapter counts differ')
  return chapters.map((captions, chapter) => {
    const cues = captions.map(([line,text], i): Cue => [line,i,text])
    const changes = visits[chapter].map(visit => {
      const first = cues.findIndex(cue => cue[0] === visit.line)
      if (first < 0) throw new Error(`Missing text for ${visit.title}`)
      return first
    })
    if (!cues.length || changes[0] !== 0 || changes.some((at, i) => i && at <= changes[i-1])) {
      throw new Error(`Invalid setting order in chapter ${chapter + 1}`)
    }
    return {
      cues, changes, start: 0, end: cues.length,
      passage: (index: number) => cues[Math.max(0,Math.min(cues.length-1,Math.floor(index)))],
      setting: (index: number) => lastAtOrBefore(changes, index),
    }
  })
}

export type Timeline = ReturnType<typeof score>

// A setting contributes only its paragraph number and navigation title.
// The book's actual paragraphs are the sole source of captions and speech.
export function spokenScore(
  settings: readonly (readonly { line: number; title: string }[])[],
  lineAt: (chapter: number, paragraph: number) => number,
  copy: string[][],
) {
  if (copy.length !== settings.length) throw new Error('Incomplete edition')
  return score(copy.map((paragraphs, chapter) => {
    const captions: Caption[] = []
    paragraphs.forEach((text, i) => {
      const line = lineAt(chapter + 1, i + 1)
      if (!text?.trim()) throw new Error(`Missing reading at ${line}`)
      let phrase = ''
      for (const word of text.trim().split(/\s+/)) {
        if (phrase && (phrase.length + word.length >= 144 || (phrase.length > 60 && /[.!?;:][”’]?$/u.test(phrase)))) {
          captions.push([line, phrase])
          phrase = ''
        }
        phrase += (phrase ? ' ' : '') + word
      }
      captions.push([line, phrase])
    })
    return captions
  }), settings)
}
