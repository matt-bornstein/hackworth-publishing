import assert from 'node:assert/strict'
import { test } from 'node:test'
import text from '../src/volumes/peter-pan/text.json' with { type: 'json' }
import { articulation, speaking } from '../src/volumes/peter-pan/voice'
import { dialogue } from '../src/volumes/peter-pan/voice/dialogue'
import { diction } from '../src/volumes/peter-pan/voice/diction'
import { inflection } from '../src/volumes/peter-pan/voice/parts'

const voices = Object.keys(inflection)
const lost = ['tootles', 'nibs', 'curly', 'slightly', 'twin1', 'twin2']
const boys = [...lost, 'john', 'michael']
const hands = ['giant', 'smee', 'cookson', 'mullins', 'noodler', 'sailor', 'sailor2']
const deck = [...hands, 'starkey', 'cecco', 'bill']
const march = [...deck, 'teynte', 'alf', 'foggerty', 'turley', 'scourie']

// Independent inventory: paragraphs containing performed words, printed
// double quotations, spoken spans, words, words counting each singer.
const counts = [
  [21,26,26,329,329], [78,112,108,861,861], [143,198,199,1282,1284],
  [90,107,104,737,757], [49,74,75,699,1581], [94,148,148,811,1277],
  [2,7,4,30,30], [104,131,129,603,712], [9,12,12,77,77], [75,101,100,628,652],
  [103,135,134,882,993], [4,5,6,33,61], [26,30,30,127,127], [36,58,50,360,378],
  [63,90,86,486,800], [42,70,59,399,399], [130,158,157,1103,1133],
]

// chapter : paragraph : pair, all one-based. Every other quotation has
// performers, with the stated interruption of the third pirate song.
const notSpoken = new Set([
  '2:4:1', '2:5:1', '2:13:1', '2:16:1', '2:17:1', // the shadow, hypotheticals, Nana's eyes
  '4:12:2', '4:121:1', '4:129:1', // game, echo, gesture
  '7:11:1', '7:11:2', '7:11:3', // slates
  '8:154:1', '8:163:1', '10:9:1', '11:69:2', // kite, heartbeat, rule, thought
  '14:9:1', '14:11:1', '14:13:1', '14:22:1', '14:26:1', '14:27:1', '14:55:1', '14:73:1',
  '15:3:1', '15:5:1', '15:45:1', '15:57:1', '15:100:1', // oath, boast, count, oath, watch
  '16:5:1', '16:7:1', '16:8:1', '16:9:1', '16:10:1', '16:11:1', '16:18:1',
  '16:42:1', '16:42:2', '16:44:1', '16:44:2', '17:117:2',
])
const unquoted: Record<string, string> = {
  '2:79':'one, two, three', '3:176':'Heavenly', '5:39':'Peter',
  '12:15':'Which side had won?', '15:69':'five—six—seven—eight—nine—ten—eleven',
}

test('Barrie · reconcile all 1,653 paragraphs with the print, including all silent quotations', () => {
  const vocabulary = new Set<string>(), actors = new Set<string>()
  const silent = new Set<string>()
  assert.equal(text.flat().length, 1653)
  assert.equal(dialogue.length, counts.length)
  for (const [c, paragraphs] of text.entries()) {
    let quoteCount = 0, words = 0, performed = 0, spans = 0, rows = 0
    for (const [i, paragraph] of paragraphs.entries()) {
      const id = `${c+1}:${i+1}`, row = dialogue[c][i]
      assert.equal(row.length, paragraph.length)
      const expected: [number, number][] = []
      let q = 0
      for (const {index, 0: quote} of paragraph.matchAll(/“.*?”/gu)) {
        const pair = `${id}:${++q}`
        if (notSpoken.has(pair)) silent.add(pair)
        else {
          const end = id === '5:60' ? paragraph.indexOf(' when you') : index + quote.length - 1
          expected.push([index + quote.search(/[\p{L}\d]/u), end])
        }
      }
      quoteCount += q
      const other = unquoted[id]
      if (other) {
        const start = paragraph.indexOf(other)
        assert.notEqual(start, -1)
        expected.push([start, start + other.length])
      }
      assert.deepEqual(row.lines.map(l => [l.start, l.end]), expected, id)
      if (expected.length) rows++
      spans += expected.length
      for (const line of row.lines) {
        assert.ok(line.who.length && new Set(line.who).size === line.who.length, id)
        for (const actor of line.who) actors.add(actor)
        const written = paragraph.slice(line.start, line.end)
        // Neither nested speech nor an em dash can swallow the next word.
        const matches = [...written.matchAll(/[\p{L}\d]+(?:[-’][\p{L}\d]+)*/gu)]
        assert.deepEqual(line.words.map(w => w.start), matches.map(m => line.start + m.index), id)
        for (const word of line.words) {
          const key = paragraph.slice(word.start, word.end).toLowerCase().replaceAll('’', "'")
          assert.equal(key, word.key)
          vocabulary.add(key)
          words++
          performed += line.who.length
        }
      }

      // No one borrows a word from an attribution, even if the same
      // speaker resumes after it. Inspect all non-dialogue characters.
      for (let k = 0; k < paragraph.length; k++) {
        if (expected.some(([a,b]) => k >= a && k < b)) continue
        const p = i+1 + (k+.5)/paragraph.length
        for (const actor of voices) {
          if (speaking(c+1, p, actor) || articulation(c+1, p, actor).some(v => v !== 0)) {
            assert.fail(`${id} offset ${k}: ${actor} mouths narrative text`)
          }
        }
      }
    }
    assert.deepEqual([rows, quoteCount, spans, words, performed], counts[c], `Chapter ${c+1}`)
  }
  assert.deepEqual(silent, notSpoken)
  assert.deepEqual(vocabulary, new Set(Object.keys(diction)))
  assert.equal(vocabulary.size, 1408)
  assert.deepEqual(actors, new Set(voices))
  assert.equal(actors.size, 40)
})

function cast(c: number, n: number, phrase: string, ...people: string[]) {
  const row = text[c-1][n-1]
  const at = row.indexOf(phrase)
  assert.ok(at >= 0 && at === row.lastIndexOf(phrase), `${c}:${n} ambiguous cue: ${phrase}`)
  const p = n + (at + phrase.length / 2) / row.length
  const found = voices.filter(actor => speaking(c, p, actor))
  assert.deepEqual(new Set(found), new Set(people), `${c}:${n} ${phrase}`)
}

test('Barrie · attributions change inside paragraphs, not inside recited quotations', () => {
  cast(1,1,'remain like this','mary')
  cast(1,9,'dot and carry child','george')
  cast(2,23,'you are now a mother','john')
  cast(2,41,'How did you get to know me','mary')
  cast(2,79,'one, two, three','wendy')
  cast(2,80,'O father','wendy')
  cast(2,81,'O father','george')
  cast(2,104,'Now, Peter','star')
  cast(3,42,'ironed it','wendy')
  cast(3,42,'cleverness','peter')
  cast(3,54,'shall I give you a kiss','peter')
  cast(3,54,'If you please','wendy')
  cast(3,64,'I don’t believe','peter')
  cast(3,74,'hardly ever','peter')
  cast(3,74,'O the lovely','wendy')
  cast(3,80,'silly ass','tink')
  cast(3,80,'pots and kettles','peter')
  cast(3,143,'If you like','peter')
  cast(3,143,'Wake up','wendy')
  cast(3,148,'suspicious brute','liza')
  cast(3,156,'topping','john','michael')
  cast(4,30,'I’m Wendy','peter')
  cast(4,106,'away at once','john','michael','wendy')
  cast(5,39,'Peter','hook')
  cast(5,52,'chimney','hook','smee')
  cast(5,70,'What would Peter do', ...lost.filter(x => x !== 'nibs'))
  cast(5,77,'Poor Wendy','nibs')
  cast(6,26,'Ah me','twin1')
  cast(6,26,'mournful day','twin2')
  cast(6,39,'Poor Tootles','nibs')
  cast(7,16,'what are you, Tootles','peter')
  cast(7,16,'what are you, Nibs','tootles')
  cast(7,16,'what are you Twin','nibs')
})

test('Barrie · a false captain, a speaking bird, a borrowed cloak, three generations', () => {
  cast(8,24,'Ahoy there','peter')
  cast(8,25,'The captain','smee','starkey')
  cast(8,32,'plunge my hook','peter')
  cast(8,36,'Boat ahoy','hook')
  cast(8,82,'I am James Hook','peter')
  cast(8,86,'only a codfish','peter')
  cast(8,87,'A codfish','hook')
  cast(8,138,'Help, help','peter')
  cast(9,6,'and—then—you','never')
  cast(9,10,'What—are—you','peter')
  cast(9,16,'Shut up','never')
  cast(9,17,'Shut up','peter')
  cast(10,4,'Me Tiger Lily','lily')
  cast(10,6,'How-do','lily','panther','guard','guard2','guard3','guard4')
  cast(10,20,'We complain','twin1','twin2')
  cast(10,92,'glories','peter')
  cast(10,94,'silly ass','tink')
  cast(11,52,'See, dear brothers','wendy')
  cast(11,66,'let us go home','john','michael')
  cast(11,69,'At once','wendy')
  cast(12,15,'Which side',...boys)
  cast(12,18,'never hear','smee')
  cast(13,31,'never guess','tink')
  cast(13,31,'Out with it','peter')
  cast(13,69,'Hook or me','peter')
  cast(14,10,'that glittering bauble','hook')
  cast(14,48,'Down with the King','hook')
  cast(14,60,'English gentlemen','wendy')
  cast(15,52,'wickedest man','sailor')
  cast(15,53,'a hook','cookson')
  cast(15,53,'ship’s doomed',...hands)
  cast(15,64,'missy','mullins')
  cast(15,65,'There’s one','peter')
  cast(15,69,'Down, boys','peter')
  cast(15,69,'seven—eight','slightly')
  cast(15,97,'Bad form','hook')
  cast(16,42,'You will never','peter')
  cast(16,75,'Mother','wendy')
  cast(16,77,'Mother','john')
  cast(16,79,'Mother','michael')
  cast(17,103,'always be waiting','wendy')
  cast(17,117,'Hullo, Peter','wendy')
  cast(17,149,'why are you crying','jane')
  cast(17,160,'no one knows','wendy')
  cast(17,168,'she tells him stories')
})

test('Barrie · nine songs, including the interrupted duet and the dwindling crew', () => {
  assert.equal(dialogue.flat().flatMap(r => r.lines).filter(l => l.tone === 'song').length, 9)
  cast(5,10,'Avast',...march,'skylights')
  cast(5,27,'Davy Jones',...march)
  cast(5,60,'upon your bones','hook','smee')
  cast(5,60,'shaken claws')
  cast(6,100,'I wish','wendy')
  cast(6,102,'built the little walls',...boys)
  cast(6,104,'Gay windows','wendy')
  cast(6,110,'made before',...boys)
  cast(15,12,'Davy Jones','hook')
  cast(15,18,'the scratching cat','hook','cecco','starkey',...hands)
  cast(15,25,'Jukes dead','starkey',...hands)
  for (const who of ['jones', 'narrator', 'nana', 'margaret', 'toString']) {
    assert.equal(speaking(5, 27.86, who), false)
    assert.deepEqual(articulation(5, 27.86, who), [0,0,0])
  }
})
