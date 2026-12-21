// node src/volumes/leagues/extract.mjs /path/to/pg164-images.html
// Keep the paragraph divisions of the supplied Gutenberg #164 transcription.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'

const { document } = parseHTML(readFileSync(process.argv[2], 'utf8'))
const sections = document.querySelectorAll('div.chapter')
assert.equal(sections.length, 48)
const chapters = []
for (const [i, section] of sections.entries()) {
  const id = section.querySelector('h2 a').id
  if (i % 24 === 0) {
    assert.equal(id, i ? 'part02' : 'part01')
    continue
  }
  assert.equal(id, `chap${String(chapters.length + 1).padStart(2, '0')}`)
  section.querySelectorAll('h2,.fig,.caption').forEach(node => node.remove())
  section.querySelectorAll('br').forEach(br => br.replaceWith(' '))
  const paragraphs = [...section.querySelectorAll('p')].map(p => {
    const words = p.textContent.replace(/\s+/gu, ' ').trim()
    assert.ok(words.length)
    p.remove()
    return words
  })
  assert.ok(paragraphs.length && !section.textContent.trim(), id)
  chapters.push(paragraphs)
}
assert.equal(chapters.at(-1).at(-1), 'CAPTAIN NEMO AND MYSELF.')
writeFileSync(new URL('text.json', import.meta.url), JSON.stringify(chapters, null, 2) + '\n')
