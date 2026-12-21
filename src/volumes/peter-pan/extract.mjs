// node src/volumes/peter-pan/extract.mjs /path/to/pg16-images.html
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'

const { document } = parseHTML(readFileSync(process.argv[2], 'utf8'))
const meta = name => document.querySelector(`meta[name="${name}"]`)?.content
const text = el => el.textContent.replace(/\s+/gu, ' ').trim()
assert.equal(meta('dc.title'), 'Peter Pan')
assert.equal(meta('dc.creator'), 'Barrie, J. M. (James Matthew), 1860-1937')
assert.equal(meta('dc.rights'), 'Public domain in the USA.')
assert.equal(document.querySelector('link[rel="dcterms.isFormatOf"]')?.href, 'http://www.gutenberg.org/ebooks/16')
assert.match(text(document.querySelector('body > .letter')), /matches the 1911 original publication/)

// The songs are paragraphs in the printing, not captions or scene headings.
// The final centred printer's tailpiece isn't part of the narrator's last line.
const sections = Array.from(document.querySelectorAll('div.chapter'))
const contents = Array.from(document.querySelectorAll('table a'))
assert.equal(sections.length, 17)
assert.equal(contents.length, sections.length)
assert.equal(document.querySelectorAll('.chapter p.poem').length, 9)
const chapters = sections.map((chapter, i) => {
  const head = chapter.querySelector('h2')
  const id = `chap${String(i + 1).padStart(2, '0')}`
  assert.equal(head.querySelector('a').id, id)
  assert.equal(contents[i].getAttribute('href'), `#${id}`)
  assert.equal(text(head), text(contents[i]))
  head.remove()
  if (i === sections.length - 1) {
    const end = chapter.lastElementChild
    assert.ok(end.matches('p.center') && text(end) === 'THE END')
    end.remove()
  }
  const lines = Array.from(chapter.querySelectorAll('p'), text)
  assert.ok(lines.length && lines.every(Boolean) && lines.join(' ') === text(chapter), `Unaccounted text in ${id}`)
  return lines
})
assert.equal(createHash('sha256').update(JSON.stringify(chapters)).digest('hex'),
  '280512fcd895d723212a4bb799d8c85c02b6f956f8bfdb6255314ce0504605d1', 'Check the edition against the stage directions')
writeFileSync(new URL('./text.json', import.meta.url), JSON.stringify(chapters, null, 2) + '\n')
