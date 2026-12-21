// node src/volumes/amontillado/extract.mjs /path/to/pg1063-images.html
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'

const { document } = parseHTML(readFileSync(process.argv[2], 'utf8'))
const meta = name => document.querySelector(`meta[name="${name}"]`)?.content
assert.equal(meta('dc.title'), 'The Cask of Amontillado')
assert.equal(meta('dc.creator'), 'Poe, Edgar Allan, 1809-1849')
assert.equal(meta('dc.rights'), 'Public domain in the USA.')
assert.equal(document.querySelector('link[rel="dcterms.isFormatOf"]')?.href, 'http://www.gutenberg.org/ebooks/1063')

// Only the tale is made of direct body paragraphs. The byline, cover note
// and Gutenberg header and footer are separate. Keep even one-word replies.
const prose = [...document.querySelectorAll('body > p')].map(p => p.textContent.trim().replace(/\s+/gu, ' '))
assert.equal(prose.length, 89)
assert.ok(prose.every(Boolean))
assert.match(prose[0], /^The thousand injuries of Fortunato /)
assert.match(prose.at(-1), /In pace requiescat!$/)
const chapters = [prose]
assert.equal(createHash('sha256').update(JSON.stringify(chapters)).digest('hex'),
  '5943356e3c502847c26b2975562b866c5a8edf3b2f6116e5fa949d3ca9a58f1d', 'Check the edition against the cue sheet')
writeFileSync(new URL('./text.json', import.meta.url), JSON.stringify(chapters, null, 2) + '\n')
