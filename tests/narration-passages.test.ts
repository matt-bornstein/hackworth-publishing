import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { approvedChapters } from '../server/narration-roots'
import { planTakes } from '../src/elevenlabs'
import { gatsby } from '../src/story/books'
import { chapterProofs, passageRoot } from '../src/story/narration-proof'
import { volumes } from '../src/volumes/library'
import { printed } from '../src/volumes/scores'

test('the narration allowlist covers exactly the 90 bundled divisions and every take verifies offline', async t => {
  t.mock.method(globalThis, 'fetch', async (url: URL) => {
    assert.ok(Object.values(printed).includes(url), 'Only bundled transcriptions may be loaded')
    return new Response(readFileSync(url))
  })
  const books = [gatsby, ...volumes.map(v => v.book)]
  assert.equal(approvedChapters.size, 90)
  assert.equal(books.reduce((total, book) => total + book.chapters.length, 0), approvedChapters.size)
  const checked = new Set<string>()
  let total = 0
  for (const book of books) {
    await book.prepare?.()
    assert.equal(book.readings.length, book.chapters.length, book.id)
    for (const [chapter, track] of book.readings.entries()) {
      const takes = planTakes(track)
      if (book.id === 'amontillado') assert.equal(takes.length, 31)
      const tree = await chapterProofs(book.id, takes)
      const label = `${book.id}, chapter ${chapter + 1}`
      assert.ok(approvedChapters.has(tree.root), `Refresh the narration roots for ${label}`)
      checked.add(tree.root)
      await Promise.all(takes.map(async ({ text, offsets }, index) => {
        const proof = tree.proof(index)
        assert.ok(Buffer.byteLength(JSON.stringify({ book: book.id, text, offsets, proof })) <= 6144, label)
        assert.equal(await passageRoot(book.id, { text, offsets }, proof), tree.root, `${label}, take ${index + 1}`)
      }))
      total += takes.length
    }
  }
  assert.deepEqual(checked, approvedChapters)
  assert.equal(total, 2862)
  t.diagnostic(`${checked.size} chapter readings, ${total} verified takes`)
})
