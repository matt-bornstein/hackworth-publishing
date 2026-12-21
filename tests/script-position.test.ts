import assert from 'node:assert/strict'
import { test } from 'node:test'
import { collection } from '../src/collection'
import { spokenScore } from '../src/story/score'
import { scriptPosition, spokenFraction, spokenOffset, wordMap } from '../src/story/script-position'
import { lineAt } from '../src/volumes/contract'
import { paragraphs } from './reading-fixture'

test('every visit and caption maps to its full source line and chapter character position', t => {
  t.mock.method(globalThis, 'fetch', () => assert.fail('Text positions must be computed locally'))
  let chapters = 0, visits = 0, captions = 0
  for (const { book } of collection(() => {}, () => {})) {
    const copy = book.id === 'gatsby' ? undefined : paragraphs(book.id)
    const tracks = copy ? spokenScore(book.settings, lineAt, copy) : book.readings
    for (const [c, track] of tracks.entries()) {
      // Compare numeric offsets only. A failed assertion must never log prose.
      const widths = new Map<number, number>()
      if (copy) {
        copy[c].forEach((p, i) => widths.set(lineAt(c + 1, i + 1), p.trim().replace(/\s+/g, ' ').length))
      } else {
        // Gatsby's transcription already contains split cues with sparse IDs.
        for (const [line,,text] of track.cues) {
          const before = widths.get(line)
          widths.set(line, (before ? before + 1 : 0) + text.length)
        }
      }
      let chapterChars = 0, paragraphChars = 0
      for (const [line, i, text] of track.cues) {
        const continues = track.cues[i + 1]?.[0] === line
        const length = text.length + Number(continues)
        const middle = scriptPosition(track, i, .5)
        assert.equal(middle.characters, chapterChars + length / 2)
        assert.equal(middle.line, line + (paragraphChars + length / 2) / widths.get(line)!)
        chapterChars += length
        paragraphChars += length
        if (!continues) {
          assert.equal(paragraphChars, widths.get(line))
          paragraphChars = 0
        }
      }
      const end = scriptPosition(track, track.end)
      assert.equal(end.characters, chapterChars)
      assert.deepEqual(end, scriptPosition(track, track.end - 1, 1))
      assert.equal(Math.floor(end.line), track.cues.at(-1)![0])
      for (const [i, cut] of [...track.changes.entries()].reverse()) {
        const entry = scriptPosition(track, cut)
        assert.equal(entry.line, book.settings[c][i].line)
        if (!cut) continue
        const held = scriptPosition(track, cut - 1, 1)
        assert.equal(held.characters, entry.characters)
        assert.equal(Math.floor(held.line), track.cues[cut - 1][0])
        assert.ok(held.line < entry.line)
      }
      chapters++
      visits += track.changes.length
      captions += track.cues.length
    }
  }
  assert.equal(chapters, 90)
  assert.equal(visits, 661)
  assert.equal(captions, 14299)
  t.diagnostic(`${chapters} chapters, ${visits} visits, ${captions} captions`)
})

test('a script cue within a paragraph spans multiple captions including punctuation, spaces and UTF-16', () => {
  const prose = `At the station ${'several long carriages '.repeat(23)}roll past. 🧳 Down goes the signal.`
  const [track] = spokenScore([[{line:10001,title:'Platform'},{line:10002,title:'Tunnel'}]],
    lineAt,[[prose,'A whistle.']])
  const last = track.changes[1]-1
  assert.ok(last>=3)
  for (let i=0; i<=last; ++i) {
    const text = track.cues[i][2]
    const before = track.cues.slice(0,i).map(cue=>cue[2]+' ').join('').length
    const words = Array.from(text.matchAll(/\S+/g))
    const starts = words.map((_,j)=>j*j/3)
    const map = wordMap(text,starts,i<last)
    for (const [j,word] of words.entries()) {
      const u = spokenFraction(starts[j],0,starts.at(-1)!+1,map)
      const p = scriptPosition(track,i,u)
      assert.equal(p.characters,before+word.index)
      assert.equal(p.line,10001+(before+word.index)/prose.length)
    }
    if (i<last) assert.deepEqual(scriptPosition(track,i,1),scriptPosition(track,i+1))
  }
  assert.deepEqual(scriptPosition(track,last+1),{line:10002,characters:prose.length})
  assert.ok(scriptPosition(track,track.end).line > 10002.999)
})

test('within a take, uneven word timestamps drive both motion and resuming from mute', () => {
  const words = wordMap('First jump then land.',[3.1,4.9,5.25,9])
  assert.equal(spokenFraction(3.01,3,10,words),0)
  assert.equal(spokenFraction(4.9,3,10,words),6/21)
  assert.equal(spokenFraction(9,3,10,words),16/21)
  for (const t of [3.5,4.93,5.24,5.25,8.7,9.17,9.98]) {
    assert.ok(Math.abs(spokenOffset(spokenFraction(t,3,10,words),3,10,words)-t)<1e-9)
  }
  assert.equal(wordMap('Missing timing',[0]),undefined)
  assert.equal(spokenFraction(4,3,10),1/7)
  assert.equal(spokenOffset(.5,3,10),6.5)
})
