// node src/volumes/peter-rabbit/extract.mjs /path/to/pg14838-images.html
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'

const { document } = parseHTML(readFileSync(process.argv[2], 'utf8'))
const meta = name => document.querySelector(`meta[name="${name}"]`)?.content
assert.equal(meta('dc.title'), 'The Tale of Peter Rabbit')
assert.equal(meta('dc.creator'), 'Potter, Beatrix, 1866-1943')
assert.equal(meta('dc.rights'), 'Public domain in the USA.')
assert.equal(document.querySelector('link[rel="dcterms.isFormatOf"]')?.href, 'http://www.gutenberg.org/ebooks/14838')
assert.equal(document.querySelectorAll('body > .fig img').length, 28)

// The second paragraph is a descending staircase of names. Join the four
// lines, retaining the commas, hyphen and the introduction's trailing dash.
// The title, illustrations, printer's colophon and THE END are not prose.
const tale = [...document.querySelectorAll('body > p')].map(p => p.textContent.trim().replace(/\s+/gu, ' '))
assert.equal(tale.length, 36)
assert.equal(tale[1], 'Flopsy, Mopsy, Cotton-tail, and Peter.')
assert.match(tale.at(-1), /blackberries for supper\.$/)
assert.equal(createHash('sha256').update(JSON.stringify([tale])).digest('hex'),
  '6b70266687f2932c97d50e2bc674974021f281450f3ff15663232ef8ee734b7d', 'Recheck the edition and phrase anchors')
writeFileSync(new URL('./text.json', import.meta.url), JSON.stringify([tale], null, 2) + '\n')
