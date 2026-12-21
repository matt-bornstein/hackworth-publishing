import { chapters } from './chapters'
import { settings, type Setting } from './settings'
import { readings } from './timeline'
import type { Timeline } from './score'
import type { SpokenTitle } from './voices'
import type { Chapter } from '../volumes/contract'

export type { Chapter }
export type Book = {
  id: SpokenTitle
  chapters: Chapter[]
  settings: Setting[][]
  // A large included text may be loaded when the binding opens. Await
  // this before cueing the first passage, including on a retry.
  prepare?: () => Promise<void>
  readings: Timeline
}

export const gatsby: Book = { id: 'gatsby', chapters, settings, readings }
