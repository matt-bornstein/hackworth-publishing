import type { TestContext } from 'node:test'
import { narration } from '../server/narration'
import { approvedChapters } from '../server/narration-roots'
import { chapterProofs } from '../src/story/narration-proof'
import type { SpokenTitle } from '../src/story/voices'

// These provider tests need different simulated responses to identical text.
// Don't read or populate the local developer's recordings.
export function uncached(request: Request, key?: string) {
  return narration(request, key, (_id, generate) => generate())
}

// Approve a synthetic single-take chapter in this test's process only.
export async function fixtureTake(t: TestContext, book: SpokenTitle, text: string, offsets = [0]) {
  const { root, proof } = await chapterProofs(book, [{ text, offsets }])
  if (!approvedChapters.has(root)) {
    approvedChapters.add(root)
    t.after(() => { approvedChapters.delete(root) })
  }
  return { book, text, offsets, proof: proof(0) }
}
