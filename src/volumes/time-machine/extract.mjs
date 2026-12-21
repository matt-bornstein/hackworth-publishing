// Rebuild from the local Gutenberg #35 HTML edition. No network access.
// node src/volumes/time-machine/extract.mjs /path/to/pg35-images.html
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'

const { document } = parseHTML(readFileSync(process.argv[2], 'utf8'))
const clean = node => node.textContent.replace(/\s+/g, ' ').trim()
assert.equal(document.querySelector('meta[name="dc.title"]')?.content, 'The Time Machine')
const sections = [...document.querySelectorAll('div.chapter')]
assert.equal(sections.length, 17)
const paragraphs = sections.map((chapter, i) => {
  const header = chapter.querySelector('h2')
  assert.equal(header.querySelector('a').id, `chap${String(i + 1).padStart(2, '0')}`)
  header.remove()
  const lines = [...chapter.querySelectorAll('p')].map(clean)
  assert(lines.length && lines.every(Boolean))
  // Guard against new verse blocks, captions, notes or omitted prose.
  // The source has a stray &gt; just outside the fourth chapter heading.
  assert(lines.join(' ') === (i === 3 ? clean(chapter).replace(/^> /, '') : clean(chapter)))
  return lines
})
writeFileSync(new URL('./text.json', import.meta.url), JSON.stringify(paragraphs, null, 2) + '\n')
