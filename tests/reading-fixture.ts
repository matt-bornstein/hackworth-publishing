import { readFileSync } from 'node:fs'
import { spokenScore } from '../src/story/score'
import { lineAt } from '../src/volumes/contract'
import { printed, scores } from '../src/volumes/scores'

export function paragraphs(id: keyof typeof printed): string[][] {
  return JSON.parse(readFileSync(printed[id], 'utf8'))
}

export function includedReading(id: keyof typeof printed) {
  return spokenScore(scores[id].settings, lineAt, paragraphs(id))
}
