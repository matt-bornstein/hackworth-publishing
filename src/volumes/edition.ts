import type { Group } from 'three'
import type { Book } from '../story/books'
import { spokenScore } from '../story/score'
import type { Stage } from '../world/stage'
import { lineAt, type Chapter, type VolumeVisit } from './contract'

type Note = { title: string; joke: string }
type Workshop<V extends VolumeVisit> = {
  build(s: Stage, visit: V): void
  curio(s: Stage, model: Group, visit: V): Note
}

// Bind the score and the set shop at the book boundary. Only this closure
// needs to know each novel's role, venue and beat types. Opening the shelf
// doesn't load any scenery.
export type BoundVisit = VolumeVisit & {
  load(): Promise<{
    build(s: Stage): void
    curio(s: Stage, model: Group): Note
  }>
}

type Script<V extends VolumeVisit> = {
  chapters: Chapter[]
  settings: V[][]
  paragraphCounts: number[]
}

export function edition<V extends VolumeVisit>(
  { chapters, settings: visits, paragraphCounts }: Script<V>,
  workshop: (visit: V) => Promise<Workshop<V>>,
  text: URL,
): Book {
  const id = visits[0][0].volume
  const settings = visits.map(scenes=>scenes.map((visit): BoundVisit => ({
    ...visit,
    async load() {
      const { build,curio } = await workshop(visit)
      return {
        build: s=>build(s,visit),
        curio: (s,root)=>curio(s,root,visit),
      }
    },
  })))
  const book: Book = { id, chapters, settings, readings: [] }
  // Opening the binding and jumping into a chapter share one request.
  // A temporary failure must not poison the retry or a different book.
  let pending: Promise<void> | undefined
  book.prepare = () => pending ??= fetch(text, { signal: AbortSignal.timeout?.(20000) })
    .then(async response => {
      if (!response.ok) throw new Error(`Could not load ${id}`)
      const copy: string[][] = await response.json()
      if (copy.length !== paragraphCounts.length || copy.some((lines, i) => lines.length !== paragraphCounts[i])) {
        throw new Error('The reading does not match this edition')
      }
      book.readings = spokenScore(settings, lineAt, copy)
    }).catch(error => {
      pending = undefined
      throw error
    })
  return book
}
